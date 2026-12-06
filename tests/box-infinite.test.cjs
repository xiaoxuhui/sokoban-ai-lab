'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const B=require('../dist/box-rooms.js'),P=require('../dist/box-progress.js'),I=require('../dist/box-infinite.js');
const context=vm.createContext({BoxRooms:B});
for(const m of fs.readFileSync(__dirname+'/../dist/box-intro.html','utf8').matchAll(/<script src="([^"?]+)/g))if(m[1]==='box-levels.js'||m[1]==='box-color-data.js'||/^box-.*-levels\.js$/.test(m[1]))vm.runInContext(fs.readFileSync(__dirname+'/../dist/'+m[1],'utf8'),context);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/box-intro.js','utf8').split('const $ = id =>')[0]+';globalThis.catalog=chapters;',context);
const chapters=JSON.parse(JSON.stringify(context.catalog)),routes=require('./fixtures/box-campaign-routes.json');
for(const id of ['infiniteExit','infiniteEnter','multiInfinite']){
 const chapter=chapters.find(c=>c.id===id);
 for(const [index,level]of chapter.levels.entries())test(`${chapter.title} ${index+1}: dynamic-world backup, fresh compile, continuation and undo`,()=>{
  const map=B.compile(level),route=routes[id][index].route;let state=map.initial,checkpoint,cut=0;
  for(const [i,d]of [...route].entries()){
   const next=B.step(map,state,'URDL'.indexOf(d));
   if(!checkpoint&&(next.native.cells.length!==state.native.cells.length||i===Math.floor(route.length/2))){checkpoint=JSON.parse(JSON.stringify({state:P.snapshot(map,next),mirrored:false}));cut=i+1;}
   state=next;
  }
  const fresh=B.compile(level),restored=P.restore(fresh,checkpoint);
  assert.deepEqual(restored.native,checkpoint.state.native,'Checkpoint must preserve generated rooms and infinity degrees');
  assert.notEqual(restored,fresh.initial);
  let replay=restored;
  for(const d of route.slice(cut))replay=B.step(fresh,replay,'URDL'.indexOf(d));
  assert.equal(B.won(fresh,replay),true);
  B.sync(fresh,fresh.initial);assert.equal(fresh.rooms.length,B.compile(level).rooms.length);
  B.sync(fresh,replay);assert.equal(B.won(fresh,replay),true);
  assert.equal(fresh.portalConversion,false);
 });
}
test('Infinite backups reject rewritten goals, dimensions, base walls, overlaps and invalid players',()=>{
 const level=chapters.find(c=>c.id==='infiniteEnter').levels[0],map=B.compile(level);let state=map.initial;
 for(const d of routes.infiniteEnter[0].route.slice(0,20))state=B.step(map,state,'URDL'.indexOf(d));
 const good={state:P.snapshot(map,state),mirrored:false};
 for(const corrupt of [c=>c.state.native.cells[0].width++,c=>{const wall=c.state.native.cells.find(x=>x.type==='wall');wall.x++;},c=>c.state.native.players[0]=999999,c=>c.state.positions[0][1]++]){
  const c=JSON.parse(JSON.stringify(good));corrupt(c);assert.throws(()=>P.restore(B.compile(level),c));
 }
 const c=JSON.parse(JSON.stringify(good));c.state.native.goals=[];
 const restored=P.restore(B.compile(level),c);assert.deepEqual(restored.native.goals,map.initial.native.goals,'A backup cannot erase required goals');
});
test('Automatic space numbers never hide a later original block with the same number',()=>{
 const level=chapters.find(c=>c.id==='infiniteEnter').levels[0],world=I.parse(level.native);
 assert.ok(world.cells.some(c=>c.space&&world.cells.some(b=>b.type==='block'&&!b.space&&b.no===c.no)));
 const map=B.compile(level);let state=map.initial;for(const d of routes.infiniteEnter[0].route)state=B.step(map,state,'URDL'.indexOf(d));assert.equal(B.won(map,state),true);
});

test('Infinite Exit uses its requested orange theme in rooms and infinity shells, including older blue-native saves',()=>{
 const chapter=chapters.find(c=>c.id==='infiniteExit');
 for(const level of chapter.levels){
  const map=B.compile(level);
  for(const room of map.rooms){const native=map.initial.native.cells[room.nativeId];if(native.color==='#3385ff'&&!native.space)assert.equal(room.color,'#ed9448');}
  for(const [entity,child]of map.inside.entries())if(child>=0&&map.initial.native.cells[map.rooms[child].nativeId].color==='#3385ff')assert.equal(map.pieceColors[entity],'#ed9448');
 }
 const level=chapter.levels[0],old=B.compile({...level,displayPalette:{}});let state=old.initial;
 for(const d of routes.infiniteExit[0].route.slice(0,6))state=B.step(old,state,'URDL'.indexOf(d));
 const fresh=B.compile(level),restored=P.restore(fresh,JSON.parse(JSON.stringify({state:P.snapshot(old,state),mirrored:false})));
 assert.deepEqual(restored.native,state.native,'Changing a theme must not rewrite saved simulation colors');
 assert.equal(fresh.rooms[0].color,'#ed9448');
 const other=B.compile(chapters.find(c=>c.id==='multiInfinite').levels[0]);assert.equal(other.rooms[0].color,'#3385ff');
});
