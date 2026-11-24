(function () {
  'use strict';
  const progressKey = 'sokoban-lab-box-intro-v1';
  const archiveKey = 'sokoban-lab-preserved-saves-v1';
  const generationKey = 'sokoban-progress-generation-v1';
  const isSave = key => typeof key === 'string' && key.startsWith('sokoban-lab-') && key !== archiveKey;
  let storage, originalSet, originalGet, originalRemove, originalClear;
  try {
    storage = window.localStorage;
    originalSet = Storage.prototype.setItem;
    originalGet = Storage.prototype.getItem;
    originalRemove = Storage.prototype.removeItem;
    originalClear = Storage.prototype.clear;
  } catch { return; }
  const read = key => originalGet.call(storage, key);
  const write = (key, value) => originalSet.call(storage, key, value);
  const generation = text => { try { const value = JSON.parse(text)?.generation; return Number.isSafeInteger(value) && value >= 0 ? value : 0; } catch { return 0; } };
  const currentGeneration = () => Number(read(generationKey)) || 0;
  const emptyProgress = value => JSON.stringify({ revision: 7, active: 0, complete: [], checkpoint: null, generation: value });
  if (currentGeneration() > generation(read(progressKey))) write(progressKey, emptyProgress(currentGeneration()));
  let archive;
  try { archive = JSON.parse(read(archiveKey)); } catch { /* Keep unreadable raw data intact. */ }
  if (!archive || archive.version !== 1 || !archive.items || typeof archive.items !== 'object') archive = { version: 1, items: {} };

  function preserve(key, value) {
    if (!isSave(key) || value === null) return;
    if (key === progressKey && generation(value) < currentGeneration()) return;
    try {
      const latest = JSON.parse(read(archiveKey));
      if (latest?.version === 1 && latest.items && typeof latest.items === 'object') archive = latest;
    } catch { /* The last readable archive remains usable. */ }
    const previous = Array.isArray(archive.items[key]) ? archive.items[key].filter(value => typeof value === 'string') : [];
    if (previous.includes(value)) return;
    // Keep the first captured save as well as the two most recent distinct versions.
    const versions = previous.length ? [previous[0], ...previous.slice(1), value] : [value];
    const next = versions.length > 3 ? [versions[0], ...versions.slice(-2)] : versions;
    const updated = { ...archive, updatedAt: new Date().toISOString(), items: { ...archive.items, [key]: next } };
    write(archiveKey, JSON.stringify(updated));
    archive = updated;
  }

  function mergeProgress(oldText, newText) {
    try {
      const old = JSON.parse(oldText), next = JSON.parse(newText);
      if (generation(oldText) > generation(newText)) return oldText;
      if (generation(oldText) < generation(newText)) return newText;
      if (old?.revision === next?.revision && Array.isArray(old?.complete) && Array.isArray(next?.complete)) {
        next.complete = Array.from({ length: Math.max(old.complete.length, next.complete.length) }, (_, i) => Boolean(old.complete[i] || next.complete[i]));
        return JSON.stringify(next);
      }
    } catch { /* Raw versions are still preserved. */ }
    return newText;
  }

  // Capture every existing save before either application is allowed to initialize.
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (isSave(key)) try { preserve(key, read(key)); } catch { /* Keep the original if storage is full. */ }
  }
  // Restore completion records still present in this browser's retained versions.
  for (const [key, versions] of Object.entries(archive.items)) {
    if (isSave(key) && Array.isArray(versions) && versions.length && read(key) === null && (key !== progressKey || currentGeneration() === 0)) {
      try { write(key, versions.at(-1)); } catch { /* The retained copy can still be exported. */ }
    }
  }
  let recovered = read(progressKey);
  for (const previous of Array.isArray(archive.items[progressKey]) ? archive.items[progressKey] : []) if (generation(previous) === currentGeneration()) recovered = mergeProgress(previous, recovered);
  if (recovered !== null && recovered !== read(progressKey)) try { write(progressKey, recovered); } catch { /* The archive remains available. */ }

  Storage.prototype.setItem = function (key, value) {
    if (this !== storage || !isSave(String(key))) return originalSet.call(this, key, value);
    const name = String(key), old = read(name);
    if (name === progressKey && generation(String(value)) < currentGeneration()) return;
    // If archiving fails, retain the old save instead of silently replacing it.
    preserve(name, old);
    const next = name === progressKey ? mergeProgress(old, String(value)) : String(value);
    preserve(name, next);
    return originalSet.call(this, name, next);
  };
  Storage.prototype.removeItem = function (key) {
    if (this === storage && isSave(String(key))) { preserve(String(key), read(String(key))); return; }
    return originalRemove.call(this, key);
  };
  Storage.prototype.clear = function () {
    if (this !== storage) return originalClear.call(this);
    const keys = Array.from({ length: storage.length }, (_, i) => storage.key(i));
    for (const key of keys) if (!isSave(key) && key !== archiveKey) originalRemove.call(storage, key);
  };

  function backup() {
    const data = {};
    for (let i = 0; i < storage.length; i++) {
      const key = storage.key(i);
      if (isSave(key)) data[key] = read(key);
    }
    return { kind: 'sokoban-lab-emergency-backup', version: 1, exportedAt: new Date().toISOString(), data, preserved: archive.items };
  }

  const deletionTickets = new WeakMap();
  function prepareProgressDeletion() {
    const contents = backup(), ticket = {};
    deletionTickets.set(ticket, { progress: read(progressKey), history: JSON.stringify(contents.preserved[progressKey] ?? []) });
    return { ticket, backup: contents };
  }
  function deleteExportedProgress(ticket) {
    const exported = ticket && deletionTickets.get(ticket);
    if (!exported) throw Error('请先导出备份，再确认删除。');
    const latest = JSON.parse(read(archiveKey) || '{"version":1,"items":{}}');
    if (exported.progress !== read(progressKey) || exported.history !== JSON.stringify(latest.items?.[progressKey] ?? [])) throw Error('导出后进度已变化，请重新导出再删除。');
    const nextGeneration = currentGeneration() + 1;
    const { [progressKey]: removed, ...remaining } = latest.items ?? {};
    // Do not remove any record until both retained-history and reset writes can succeed.
    const oldArchive = read(archiveKey), oldProgress = read(progressKey), oldGeneration = read(generationKey);
    try {
      write(archiveKey, JSON.stringify({ ...latest, items: remaining }));
      write(progressKey, emptyProgress(nextGeneration));
      write(generationKey, String(nextGeneration));
    } catch (error) {
      try { if (oldArchive !== null) write(archiveKey, oldArchive); if (oldProgress !== null) write(progressKey, oldProgress); if (oldGeneration !== null) write(generationKey, oldGeneration); } catch { /* Keep the exported backup available. */ }
      throw Error('浏览器未能完成删除，现有备份仍可保留。');
    }
    archive = { ...latest, items: remaining };
    deletionTickets.delete(ticket);
    return nextGeneration;
  }

  const panel = document.createElement('aside');
  panel.setAttribute('aria-label', '存档保留与备份');
  panel.style.cssText = 'margin:12px auto;padding:12px;max-width:1100px;border:1px solid #53705c;border-radius:8px;font:14px/1.5 sans-serif;color:#d8e8dc;background:#17251d;';
  const note = document.createElement('span');
  note.textContent = '已开启存档保留。备份仅保存在你自己的浏览器和设备上。';
  const button = document.createElement('button');
  button.className = 'outline';
  button.type = 'button'; button.textContent = '导出当前全部存档';
  button.style.cssText = 'margin:6px 0 0 12px;min-height:36px;padding:6px 12px;';
  const download = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(backup(), null, 2)], { type: 'application/json' }));
    const link = document.createElement('a'); link.href = url;
    link.download = 'sokoban-saves-backup-' + new Date().toISOString().replace(/[:.]/g, '-') + '.json';
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    note.textContent = '已生成存档备份。若浏览器拦截自动下载，请点“导出当前全部存档”。';
  };
  button.addEventListener('click', download);
  const copy = document.createElement('button'), text = document.createElement('textarea');
  copy.className = 'outline';
  copy.type = 'button'; copy.textContent = '复制备份文本'; copy.style.cssText = button.style.cssText;
  text.hidden = true; text.readOnly = true; text.setAttribute('aria-label', '当前全部存档备份文本');
  text.style.cssText = 'width:100%;height:160px;margin-top:8px;box-sizing:border-box;';
  copy.addEventListener('click', () => {
    text.value = JSON.stringify(backup(), null, 2); text.hidden = false; text.focus(); text.select();
    note.textContent = '备份文本已选中，可复制并保存为 JSON 文件。';
  });
  panel.append(note, button, copy, text);
  const guide = document.createElement('details');
  guide.open = true; guide.id = 'save-recovery-guide'; guide.style.cssText = 'margin-top:12px;';
  const title = document.createElement('summary');
  title.textContent = '刷新与存档恢复教程'; title.style.cssText = 'cursor:pointer;font-weight:600;';
  guide.append(title);
  const steps = document.createElement('ol'); steps.style.cssText = 'padding-left:22px;margin:10px 0;';
  for (const instruction of [
    '保留原有标签页，在同一个浏览器、同一个浏览器个人资料中打开原网址的新标签页。',
    '点击普通刷新按钮，或按 Ctrl+R；电脑需要重新加载新版时可按 Ctrl+F5。手机使用浏览器菜单中的刷新。不要选择清除网站数据。',
    '看到本教程即已加载恢复入口。先点“导出当前全部存档”或“复制备份文本”留存现有记录。',
    '进入套箱模式，点“检查可恢复存档”，再点“合并恢复通关记录”。恢复会保留当前进度。',
    '已有下载文件时，在套箱模式的“进度管理”中点“导入进度”。备份文件名以 sokoban-box-progress 或 sokoban-saves-backup 开头，格式为 JSON。',
    '若仍未找到，请检查原来的浏览器、个人资料、旧标签页和下载文件夹。记录没有显示，不一定已经被删除。',
    '完全无法恢复时，打开套箱模式的“进度管理”，在“设置默认进度”中选择已通关至哪个章节，再点“应用默认进度”。这会补上通关标记并保留已有记录。'
  ]) {
    const item = document.createElement('li'); item.textContent = instruction; item.style.cssText = 'margin:6px 0;'; steps.append(item);
  }
  const scan = document.createElement('button'), restoreButton = document.createElement('button'), link = document.createElement('a'), result = document.createElement('p');
  scan.className = restoreButton.className = 'outline';
  scan.type = restoreButton.type = 'button'; scan.id = 'save-recovery-scan'; restoreButton.id = 'save-recovery-restore';
  scan.textContent = '检查可恢复存档'; restoreButton.textContent = '合并恢复通关记录';
  scan.style.cssText = restoreButton.style.cssText = button.style.cssText;
  restoreButton.disabled = true;
  link.href = 'box-intro.html?recovery=1'; link.textContent = '打开套箱模式恢复'; link.style.cssText = 'margin-left:12px;';
  result.id = 'save-recovery-status'; result.setAttribute('role', 'status'); result.style.cssText = 'margin:8px 0;';
  const presetLink = document.createElement('a'); presetLink.href = 'box-intro.html?recovery=1#intro-progress-preset';
  presetLink.textContent = '无法恢复？设置默认进度'; presetLink.style.cssText = 'display:block;margin:8px 0;';
  let progressRecovery;
  function recoveryRecords() {
    let retained;
    try { retained = JSON.parse(read(archiveKey))?.items?.[progressKey]; } catch { /* Current record remains available. */ }
    return [...new Set([read(progressKey), ...(Array.isArray(retained) ? retained : [])].filter(value => typeof value === 'string' && generation(value) === currentGeneration()))];
  }
  const inspect = () => {
    const records = recoveryRecords().flatMap(text => {
      try { const saved = JSON.parse(text); return [2,3,4,5,6,7].includes(saved?.revision) && Array.isArray(saved.complete) ? [saved] : []; } catch { return []; }
    });
    const count = Math.max(0, ...records.map(record => record.complete.filter(Boolean).length));
    result.textContent = count > 0 ? '找到 ' + records.length + ' 份可读取的套箱进度记录，单份最多有 ' + count + ' 关已通关。可合并全部找到的通关记录。' :
      '未找到包含已通关记录的副本。请检查旧标签页或下载备份；完全无法恢复时，可按原来的游玩位置设置默认进度。';
    restoreButton.disabled = !progressRecovery || !records.length || count === 0;
  };
  scan.addEventListener('click', inspect);
  restoreButton.addEventListener('click', () => {
    if (!progressRecovery) return;
    try {
      const count = progressRecovery(recoveryRecords());
      result.textContent = count > 0 ? '恢复完成，当前共有 ' + count + ' 关已通关，原有记录已保留。' :
        '未找到可恢复的已通关记录。可按原来的游玩位置设置“已通关至某章节”的默认进度。';
    }
    catch (error) { result.textContent = error.message || '恢复未完成，现有记录已保留。'; }
  });
  guide.append(steps, scan, restoreButton, link, result, presetLink); panel.append(guide);
  (document.querySelector('main') ?? document.body).prepend(panel);
  const once = 'sokoban-preservation-auto-export-20261124';
  setTimeout(() => {
    try { if (Object.keys(backup().data).length && !sessionStorage.getItem(once)) { sessionStorage.setItem(once, '1'); download(); } } catch { /* Manual export remains available. */ }
  }, 0);
  window.SavePreservation = { backup, mergeProgress, recoveryRecords, prepareProgressDeletion, deleteExportedProgress,
    registerProgressRecovery(callback) { progressRecovery = callback; link.hidden = true; inspect(); } };
})();
