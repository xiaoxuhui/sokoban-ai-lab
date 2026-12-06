(function (root) {
  'use strict';

  function catalog(chapters) {
    return chapters.flatMap(chapter => chapter.levels.map(level => {
      // Use puzzle identity rather than the displayed number, which can change.
      const shape = JSON.stringify([level.rows, level.rooms, level.clones, level.players,
        level.finish, level.finishRoom, level.finishes, level.boxGoals, level.flipped,
        level.wallPieces, level.possessables]);
      let hash = 2166136261;
      for (let i = 0; i < shape.length; i++) hash = Math.imul(hash ^ shape.charCodeAt(i), 16777619);
      return { key: chapter.id + '/' + (level.sourceFile ?? 'layout-' + (hash >>> 0).toString(16)), level };
    }));
  }

  function snapshot(map, state) {
    return {
      positions: state.positions.map(position => position.slice()),
      flipped: (state.flipped ?? map.flipped).slice(),
      moves: state.moves, pushes: state.pushes,
      ...(map.nativeSource ? { native: JSON.parse(JSON.stringify(state.native)) } : {}),
      ...(map.possessionEnabled ? { players: (state.players ?? map.players).slice(), activePlayer: state.activePlayer ?? map.players[0] } : {}),
    };
  }

  function restore(map, checkpoint) {
    const saved = checkpoint?.state;
    const fail = () => { throw Error('备份中的棋盘局面无效，未导入。'); };
    if (map.nativeSource) {
      if (typeof checkpoint.mirrored !== 'boolean') fail();
      return (typeof module === 'object' ? require('./box-infinite.js') : root.BoxInfinite).restore(map, saved);
    }
    if (!saved || !Array.isArray(saved.positions) || saved.positions.length !== map.initial.positions.length ||
      !Array.isArray(saved.flipped) || saved.flipped.length !== map.flipped.length || saved.flipped.some(v => typeof v !== 'boolean') ||
      !Number.isSafeInteger(saved.moves) || saved.moves < 0 || !Number.isSafeInteger(saved.pushes) || saved.pushes < 0 ||
      typeof checkpoint.mirrored !== 'boolean') fail();
    const occupied = new Set();
    for (const position of saved.positions) {
      if (!Array.isArray(position) || position.length !== 3 || !position.every(Number.isSafeInteger)) fail();
      const [id, x, y] = position, room = map.rooms[id], key = position.join(',');
      if (!room || x < 0 || y < 0 || x >= room.width || y >= room.height || room.tiles[y * room.width + x] === '#' || occupied.has(key)) fail();
      occupied.add(key);
    }
    if (map.possessionEnabled && (!Array.isArray(saved.players) || saved.players.length !== map.players.length ||
      new Set(saved.players).size !== saved.players.length || saved.players.some(id => !Number.isInteger(id) || !saved.positions[id] || (!map.players.includes(id) && !map.possessable[id])) ||
      !saved.players.includes(saved.activePlayer))) fail();
    const result = snapshot(map, saved);
    return JSON.stringify(result) === JSON.stringify(snapshot(map, map.initial)) ? map.initial : result;
  }

  function encode(chapters, active, complete, map, state, mirrored) {
    const entries = catalog(chapters);
    return {
      kind: 'sokoban-box-progress', version: 1, exportedAt: new Date().toISOString(),
      active: entries[active].key,
      completed: entries.flatMap((entry, index) => complete[index] ? [entry.key] : []),
      checkpoint: { level: entries[active].key, state: snapshot(map, state), mirrored: Boolean(mirrored) },
    };
  }

  function legacy(chapters, text) {
    let saved;
    try { saved = typeof text === 'string' ? JSON.parse(text) : text; } catch { return null; }
    if (![2, 3, 4, 5, 6, 7].includes(saved?.revision) || !Array.isArray(saved.complete)) return null;
    const entries = catalog(chapters), complete = entries.map((_, i) => Boolean(saved.complete[i]));
    let active = Number.isInteger(saved.active) && entries[saved.active] ? saved.active : 0;
    const swap = (chapter, a, b) => {
      const start = chapters.slice(0, chapters.findIndex(c => c.id === chapter)).reduce((sum, c) => sum + c.levels.length, 0);
      const left = start + a - 1, right = start + b - 1;
      [complete[left], complete[right]] = [complete[right], complete[left]];
      if (active === left) active = right; else if (active === right) active = left;
    };
    // Match the historical corrections already applied by the page loader.
    if (saved.revision === 2) swap('reference', 7, 10);
    if ([2, 3].includes(saved.revision)) swap('swap', 3, 4);
    if ([2, 3, 4, 5].includes(saved.revision)) swap('flip', 15, 16);
    if (saved.revision === 6) swap('cycle', 9, 10);
    return { active, complete, checkpoint: saved.revision === 7 ? saved.checkpoint ?? null : null };
  }

  function recover(chapters, texts) {
    const records = texts.map(text => legacy(chapters, text)).filter(Boolean);
    if (!records.length) throw Error('没有找到可读取的旧进度。可继续查找下载文件或旧标签页。');
    return { ...records[0], complete: catalog(chapters).map((_, i) => records.some(record => record.complete[i])) };
  }

  function preset(chapters, chapterId, complete) {
    const index = chapters.findIndex(chapter => chapter.id === chapterId);
    if (index < 0) throw Error('请先选择已通关到哪个章节。');
    const count = chapters.slice(0, index + 1).reduce((sum, chapter) => sum + chapter.levels.length, 0);
    return { complete: catalog(chapters).map((_, i) => i < count || Boolean(complete[i])),
      count, nextActive: index + 1 < chapters.length ? count : null };
  }

  function decode(text, chapters, compile) {
    let backup;
    try { backup = JSON.parse(text); } catch { throw Error('无法读取进度文件，请选择导出的 JSON 备份。'); }
    if (backup?.kind === 'sokoban-lab-emergency-backup' && backup.version === 1) {
      const key = 'sokoban-lab-box-intro-v1';
      const retained = backup.preserved?.[key];
      const texts = [backup.data?.[key], ...(Array.isArray(retained) ? retained : [])].filter(value => typeof value === 'string');
      const found = recover(chapters, texts), entries = catalog(chapters);
      backup = { kind: 'sokoban-box-progress', version: 1, active: entries[found.active].key,
        completed: entries.flatMap((entry, i) => found.complete[i] ? [entry.key] : []), checkpoint: found.checkpoint };
    }
    if (backup?.kind !== 'sokoban-box-progress' || backup.version !== 1 || !Array.isArray(backup.completed)) {
      throw Error('这不是支持的套箱进度备份。');
    }
    const entries = catalog(chapters), byKey = new Map(entries.map((entry, i) => [entry.key, i]));
    if (!byKey.has(backup.active) || backup.completed.some(key => typeof key !== 'string' || !byKey.has(key))) {
      throw Error('备份包含当前版本无法识别的关卡，未导入。');
    }
    const active = byKey.get(backup.active), completed = new Set(backup.completed);
    if (backup.checkpoint && backup.checkpoint.level !== backup.active) throw Error('备份中的关卡和局面不匹配，未导入。');
    const checkpoint = backup.checkpoint ? {
      level: backup.active,
      state: restore(compile(entries[active].level), backup.checkpoint),
      mirrored: backup.checkpoint.mirrored,
    } : null;
    return { active, complete: entries.map(entry => completed.has(entry.key)), checkpoint };
  }

  const api = { catalog, snapshot, restore, encode, decode, legacy, recover, preset };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.BoxProgress = api;
})(globalThis);
