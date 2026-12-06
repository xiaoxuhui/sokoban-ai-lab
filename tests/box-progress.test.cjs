'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const B=require('../dist/box-rooms.js'),P=require('../dist/box-progress.js');
const context=vm.createContext({BoxRooms:B});
for(const m of fs.readFileSync(__dirname+'/../dist/box-intro.html','utf8').matchAll(/<script src="([^"?]+)/g))if(m[1]==='box-levels.js'||m[1]==='box-color-data.js'||/^box-.*-levels\.js$/.test(m[1]))vm.runInContext(fs.readFileSync(__dirname+'/../dist/'+m[1],'utf8'),context);
vm.runInContext(fs.readFileSync(__dirname+'/../dist/box-intro.js','utf8').split('const $ = id =>')[0]+';globalThis.catalog=chapters;',context);
const chapters=JSON.parse(JSON.stringify(context.catalog)),entries=P.catalog(chapters);

test('All campaign backups identify puzzles uniquely, independent of displayed order and colors',()=>{
 assert.equal(entries.length,298);assert.equal(new Set(entries.map(e=>e.key)).size,298);
 const edited=JSON.parse(JSON.stringify(chapters));edited[0].levels[0].title='改名';edited[0].levels[0].colors={root:'#ffffff'};
 assert.equal(P.catalog(edited)[0].key,entries[0].key);
 const reordered=JSON.parse(JSON.stringify(chapters)),before=P.catalog(reordered[0]?[reordered[0]]:[]).map(e=>e.key);
 reordered[0].levels.reverse();assert.deepEqual(P.catalog([reordered[0]]).map(e=>e.key),before.reverse());
});

test('A midgame backup restores the puzzle and completion records after level order changes',()=>{
 const map=B.compile(entries[0].level),state=B.step(map,map.initial,0),done=entries.map((_,i)=>[0,5,248].includes(i));
 const encoded=P.encode(chapters,0,done,map,state,false),reordered=JSON.parse(JSON.stringify(chapters));reordered[0].levels.reverse();
 const restored=P.decode(JSON.stringify(encoded),reordered,B.compile);
 assert.equal(restored.active,8);assert.equal(restored.complete.filter(Boolean).length,3);
 assert.deepEqual(restored.checkpoint.state.positions,state.positions);assert.equal(restored.checkpoint.state.moves,1);
 assert.equal(restored.complete[8],true);assert.equal(restored.complete[3],true);
});

test('Backups preserve possession control and mirrored view without storing animation objects',()=>{
 const chapter=chapters.find(c=>c.id==='possess'),active=chapters.slice(0,chapters.indexOf(chapter)).reduce((n,c)=>n+c.levels.length,0);
 const map=B.compile(entries[active].level),route=require('./fixtures/box-possess-routes.json')[0];let state=map.initial;
 for(const d of route){state=B.step(map,state,'URDL'.indexOf(d));if(state.possession)break;}
 assert.ok(state.possession);
 const backup=P.encode(chapters,active,[],map,state,true),decoded=P.decode(JSON.stringify(backup),chapters,B.compile);
 assert.deepEqual(decoded.checkpoint.state.players,state.players);assert.equal(decoded.checkpoint.state.activePlayer,state.activePlayer);
 assert.equal(decoded.checkpoint.mirrored,true);assert.equal(decoded.checkpoint.state.crossings,undefined);
 assert.deepEqual(decoded.checkpoint.state.positions,state.positions);
});

test('Invalid or unrelated files and corrupt checkpoints are rejected before any progress changes',()=>{
 const map=B.compile(entries[0].level),backup=P.encode(chapters,0,[true],map,map.initial,false);
 for(const text of ['{','null','{"version":1,"tiles":[]}',JSON.stringify({...backup,version:99}),JSON.stringify({...backup,completed:['missing/puzzle']})])assert.throws(()=>P.decode(text,chapters,B.compile));
 for(const corrupt of [b=>b.checkpoint.state.positions[0]=[999,0,0],b=>b.checkpoint.state.positions[0]=b.checkpoint.state.positions[1].slice(),b=>b.checkpoint.state.moves=-1,b=>b.checkpoint.state.flipped[0]='true',b=>b.checkpoint.level='wrong']){
  const altered=JSON.parse(JSON.stringify(backup));corrupt(altered);assert.throws(()=>P.decode(JSON.stringify(altered),chapters,B.compile));
 }
 assert.equal(backup.completed.length,1);assert.deepEqual(backup.checkpoint.state.positions,map.initial.positions);
});

test('Emergency all-save files merge retained completion records and keep the current checkpoint',()=>{
 const map=B.compile(entries[0].level),state=B.step(map,map.initial,0),key='sokoban-lab-box-intro-v1';
 const current={revision:7,active:0,complete:[true],checkpoint:{level:entries[0].key,state:P.snapshot(map,state),mirrored:false}};
 const backup={kind:'sokoban-lab-emergency-backup',version:1,data:{[key]:JSON.stringify(current)},preserved:{[key]:[JSON.stringify({revision:7,active:0,complete:[false,true]})]}};
 const restored=P.decode(JSON.stringify(backup),chapters,B.compile);
 assert.equal(restored.complete[0],true);assert.equal(restored.complete[1],true);assert.equal(restored.checkpoint.state.moves,1);
});

test('History recovery respects previous level-number corrections and never loses current completion flags',()=>{
 const cycleStart=chapters.slice(0,chapters.findIndex(c=>c.id==='cycle')).reduce((n,c)=>n+c.levels.length,0);
 const older=Array(entries.length).fill(false);older[cycleStart+8]=true;
 const current=Array(entries.length).fill(false);current[0]=true;
 const restored=P.recover(chapters,[JSON.stringify({revision:7,complete:current}),JSON.stringify({revision:6,complete:older})]);
 assert.equal(restored.complete[0],true);assert.equal(restored.complete[cycleStart+9],true);assert.equal(restored.complete[cycleStart+8],false);
 assert.throws(()=>P.recover(chapters,['invalid','{}']));
});

test('Default chapter progress includes the selected chapter and preserves later completed levels',()=>{
 const before=Array(249).fill(false);before[248]=true;
 const intro=P.preset(chapters,'intro',before);assert.equal(intro.count,9);assert.equal(intro.nextActive,9);
 assert.equal(intro.complete.filter(Boolean).length,10);assert.equal(intro.complete[248],true);assert.equal(intro.complete[9],false);
 const empty=P.preset(chapters,'empty',[]);assert.equal(empty.count,41);assert.equal(empty.nextActive,41);assert.ok(empty.complete.slice(0,41).every(Boolean));assert.equal(empty.complete[41],false);
 const wall=P.preset(chapters,'wall',[]);assert.equal(wall.count,249);assert.equal(wall.nextActive,249);
 const all=P.preset(chapters,'multiInfinite',[]);assert.equal(all.count,298);assert.equal(all.nextActive,null);assert.ok(all.complete.every(Boolean));
 assert.equal(before.filter(Boolean).length,1);assert.throws(()=>P.preset(chapters,'',before));assert.throws(()=>P.preset(chapters,'missing',before));
});
