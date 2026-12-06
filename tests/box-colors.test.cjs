'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const B=require('../dist/box-rooms.js'),dist=path.join(__dirname,'../dist');
const html=fs.readFileSync(path.join(dist,'box-intro.html'),'utf8'),scripts=[...html.matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]);
const prefix=fs.readFileSync(path.join(dist,'box-intro.js'),'utf8').split('const $ = id =>')[0];
function load(withPalette){
 const context=vm.createContext({BoxRooms:B});
 for(const file of scripts)if(file==='box-levels.js'||/^box-.*-levels\.js$/.test(file)||(withPalette&&file==='box-color-data.js'))vm.runInContext(fs.readFileSync(path.join(dist,file),'utf8'),context);
 vm.runInContext(prefix+';globalThis.catalog=chapters;',context);return JSON.parse(JSON.stringify(context.catalog));
}
const approved=load(false),chapters=load(true);
for(const[ci,chapter]of chapters.entries())for(const[index,level]of chapter.levels.entries())test(`${chapter.title} ${index+1}: complete room and body display palette`,()=>{
 const previous=approved[ci].levels[index],map=B.compile(level);
 for(const room of map.rooms){
  assert.match(room.color,/^#[0-9a-f]{6}$/);
  if(!level.native&&!['cycle','player','possess','wall'].includes(chapter.id)&&!(chapter.id==='transfer'&&index===26))assert.equal(room.color,previous.colors?.[room.name]??(room.name==='root'?chapter.color:'#79aedc'),'Preserve visually matching room palettes');
 }
 assert.match(map.playerColor,/^#[0-9a-f]{6}$/);
 assert.equal(map.pieceColors.length,map.initial.positions.length);
 for(const[entity,color]of map.pieceColors.entries()){if(map.walls[entity])continue;assert.match(color,/^#[0-9a-f]{6}$/);if(map.inside[entity]>=0)assert.equal(color,map.rooms[map.inside[entity]].color);}
});
test('Default gray, pink and red remain the approved display colors',()=>{
 const intro=B.compile(chapters.find(c=>c.id==='intro').levels[0]);assert.equal(intro.rooms[0].color,'#cbcbce');assert.equal(intro.playerColor,'#cf197a');assert.equal(intro.pieceColors[0],'#cf197a');
 const flip=B.compile(chapters.find(c=>c.id==='flip').levels[0]);assert.equal(flip.playerColor,'#d250be');assert.equal(flip.pieceColors[0],'#d250be');assert.equal(flip.rooms[0].color,'#786efa');
 const reference=B.compile(chapters.find(c=>c.id==='reference').levels[0]);assert.equal(reference.playerColor,'#c53d3a');
 const player=B.compile(chapters.find(c=>c.id==='player').levels[0]);assert.equal(player.rooms[0].color,'#96b4dc');assert.equal(player.playerColor,'#c83c78');
});

test('Possess 11: original warm gray outer walls, green empty room, red idle and lavender active rooms',()=>{
 const map=B.compile(chapters.find(c=>c.id==='possess').levels[10]);
 assert.equal(map.rooms.find(r=>r.name==='c').color,'#90aa36');
 const right=map.initial.positions.findIndex(([room,x,y])=>room===0&&x===4&&y===2);
 assert.equal(map.pieceColors[right],'#90aa36');
 assert.equal(map.rooms[0].color,'#bdb7a1');
 assert.equal(map.rooms.find(r=>r.name==='b').color,'#c878e4');
 assert.equal(map.rooms.find(r=>r.name==='a').color,'#b3006b');
});

const level=(chapter,n)=>B.compile(chapters.find(c=>c.id===chapter).levels[n-1]);
test('Chapter role colors and individual challenge exceptions match the visual comparison',()=>{
 for(const[ch,n,player]of[['center',1,'#8246dc'],['cycle',1,'#8246dc'],['transfer',1,'#c83c3c'],['transfer',27,'#36f4e5'],['open',1,'#f06432'],['open',9,'#c83c78'],['open',10,'#c83c78'],['open',12,'#c83c78'],['reference',7,'#cf197a'],['reference',10,'#c53d3a'],['wall',1,'#c83c3c']])assert.equal(level(ch,n).playerColor,player,ch+' '+n);
 for(const[ch,n,color]of[['center',1,'#e15a28'],['cycle',1,'#d25b40'],['player',1,'#32b4d8'],['wall',3,'#f0c83c'],['open',9,'#32aae6']]){
  const map=level(ch,n),box=map.initial.positions.findIndex((_,id)=>map.inside[id]<0&&!map.walls[id]&&!map.players.includes(id));assert.ok(box>=0);assert.equal(map.pieceColors[box],color,ch+' '+n);
 }
 assert.equal(level('cycle',1).rooms[0].color,'#6b9b2c');
 assert.equal(level('player',15).rooms[0].color,'#ed9448');
 assert.equal(level('wall',1).rooms[0].color,'#5a8cdc');
 assert.equal(level('wall',10).rooms[0].color,'#3296be');
 const wall2=level('wall',2),wall6=level('wall',6);
 const inactive=map=>map.initial.positions.findIndex((_,id)=>map.possessable[id]&&!map.walls[id]&&!map.players.includes(id));
 assert.equal(wall2.pieceColors[inactive(wall2)],'#c83c3c','A former red player stays red when control moves to a wall');
 assert.equal(wall6.pieceColors[inactive(wall6)],'#f0c83c','An ordinary possessable yellow box retains its own base color');
 assert.equal(level('transfer',27).rooms.find(r=>r.name==='a').color,'#d326ba');
 const rainbow=level('cycle',12);assert.equal(new Set(rainbow.rooms.map(r=>r.color)).size,8);
 assert.equal(rainbow.rooms.find(r=>r.name==='g').color,'#ff3433');assert.equal(rainbow.rooms.find(r=>r.name==='a').color,'#e166ff');
});

test('Possession recolors the room and all its shells when control changes without movement, then restores on undo',()=>{
 const map=level('possess',11),context=vm.createContext({map,state:map.initial,chapters:[],roomHasPreview:()=>true});
 const source=fs.readFileSync(path.join(dist,'box-intro.js'),'utf8');
 vm.runInContext('function playerIds(){return state.players??map.players;}'+source.slice(source.indexOf('function roomColor('),source.indexOf('function cloneColor('))+source.slice(source.indexOf('function floorColor('),source.indexOf('function drawTargetOutline('))+';globalThis.colors=()=>({rooms:map.rooms.map((_,id)=>roomColor(id)),pieces:map.initial.positions.map((_,id)=>pieceColor(id)),floors:map.rooms.map((_,id)=>floorColor(id))});',context);
 const a=map.rooms.findIndex(r=>r.name==='a'),b=map.rooms.findIndex(r=>r.name==='b'),before=context.colors();
 assert.equal(before.rooms[a],'#b3006b');assert.equal(before.rooms[b],'#c878e4');
 context.state={...map.initial,players:[map.rooms[a].owner],activePlayer:map.rooms[a].owner};
 const after=context.colors();assert.equal(after.rooms[a],'#c878e4');assert.equal(after.rooms[b],'#b3006b');
 assert.equal(after.pieces[map.rooms[a].owner],'#c878e4');assert.ok(after.floors[a].includes('#c878e4'));
 context.state=map.initial;assert.deepEqual(context.colors(),before);
 // Shared room previews follow whichever possessable shell now carries the player.
 const clone=map.initial.positions.length;map.inside.push(a);map.possessable.push(true);map.walls.push(false);
 context.state={...map.initial,players:[clone]};assert.equal(context.colors().rooms[a],'#c878e4');
});

test('Possess 7: preserve the green inactive box, recolor at input 15, and restore green on undo',()=>{
 const map=level('possess',7),context=vm.createContext({map,state:map.initial,chapters:[],roomHasPreview:()=>true});
 const source=fs.readFileSync(path.join(dist,'box-intro.js'),'utf8');
 vm.runInContext('function playerIds(){return state.players??map.players;}'+source.slice(source.indexOf('function roomColor('),source.indexOf('function cloneColor('))+';globalThis.colors=()=>({room:roomColor(1),box:pieceColor(map.rooms[1].owner),former:pieceColor(0)});',context);
 const route=require('./fixtures/box-possess-routes.json')[6],history=[];
 assert.equal(context.colors().room,'#90aa36');assert.equal(context.colors().box,'#90aa36');
 for(const[i,d]of [...route].entries()){
  history.push(context.state);context.state=B.step(map,context.state,'URDL'.indexOf(d));
  assert.notEqual(context.state,history.at(-1),'Every input should execute');
  if(i<14){assert.equal(context.colors().room,'#90aa36');assert.equal(context.colors().box,'#90aa36');}
  if(i===14){assert.deepEqual(context.state.possession,{from:0,to:map.rooms[1].owner});assert.equal(context.colors().room,'#c878e4');assert.equal(context.colors().box,'#c878e4');assert.equal(context.colors().former,'#b3006b');}
 }
 assert.equal(B.won(map,context.state),true);assert.equal(context.state.moves,20);
 context.state=history[14];assert.equal(context.colors().room,'#90aa36');assert.equal(context.colors().box,'#90aa36');
});
