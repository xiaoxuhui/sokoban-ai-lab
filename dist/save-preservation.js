(function () {
  'use strict';
  const progressKey = 'sokoban-lab-box-intro-v1';
  const archiveKey = 'sokoban-lab-preserved-saves-v1';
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
  let archive;
  try { archive = JSON.parse(read(archiveKey)); } catch { /* Keep unreadable raw data intact. */ }
  if (!archive || archive.version !== 1 || !archive.items || typeof archive.items !== 'object') archive = { version: 1, items: {} };

  function preserve(key, value) {
    if (!isSave(key) || value === null) return;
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
    if (isSave(key) && Array.isArray(versions) && versions.length && read(key) === null) {
      try { write(key, versions.at(-1)); } catch { /* The retained copy can still be exported. */ }
    }
  }
  let recovered = read(progressKey);
  for (const previous of Array.isArray(archive.items[progressKey]) ? archive.items[progressKey] : []) recovered = mergeProgress(previous, recovered);
  if (recovered !== null && recovered !== read(progressKey)) try { write(progressKey, recovered); } catch { /* The archive remains available. */ }

  Storage.prototype.setItem = function (key, value) {
    if (this !== storage || !isSave(String(key))) return originalSet.call(this, key, value);
    const name = String(key), old = read(name);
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

  const panel = document.createElement('aside');
  panel.setAttribute('aria-label', '存档保留与备份');
  panel.style.cssText = 'margin:12px auto;padding:12px;max-width:1100px;border:1px solid #53705c;border-radius:8px;font:14px/1.5 sans-serif;color:#d8e8dc;background:#17251d;';
  const note = document.createElement('span');
  note.textContent = '已开启存档保留。备份仅保存在你自己的浏览器和设备上。';
  const button = document.createElement('button');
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
  copy.type = 'button'; copy.textContent = '复制备份文本'; copy.style.cssText = button.style.cssText;
  text.hidden = true; text.readOnly = true; text.setAttribute('aria-label', '当前全部存档备份文本');
  text.style.cssText = 'width:100%;height:160px;margin-top:8px;box-sizing:border-box;';
  copy.addEventListener('click', () => {
    text.value = JSON.stringify(backup(), null, 2); text.hidden = false; text.focus(); text.select();
    note.textContent = '备份文本已选中，可复制并保存为 JSON 文件。';
  });
  panel.append(note, button, copy, text);
  (document.querySelector('main') ?? document.body).prepend(panel);
  const once = 'sokoban-preservation-auto-export-20261124';
  setTimeout(() => {
    try { if (Object.keys(backup().data).length && !sessionStorage.getItem(once)) { sessionStorage.setItem(once, '1'); download(); } } catch { /* Manual export remains available. */ }
  }, 0);
  window.SavePreservation = { backup, mergeProgress };
})();
