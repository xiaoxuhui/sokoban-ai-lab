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
for(const[ci,chapter]of chapters.entries())for(const[index,level]of chapter.levels.entries())test(`${chapter.title} ${index+1}: preserve established room colors and complete body palette`,()=>{
 const previous=approved[ci].levels[index],map=B.compile(level);
 for(const room of map.rooms){assert.equal(room.color,previous.colors?.[room.name]??(room.name==='root'?chapter.color:'#79aedc'),'A raw source hue must not override the existing display palette');}
 assert.match(map.playerColor,/^#[0-9a-f]{6}$/);
 assert.equal(map.pieceColors.length,map.initial.positions.length);
 for(const[entity,color]of map.pieceColors.entries()){if(map.walls[entity])continue;assert.match(color,/^#[0-9a-f]{6}$/);if(map.inside[entity]>=0)assert.equal(color,map.rooms[map.inside[entity]].color);}
});
test('Default gray, pink and red remain the approved display colors',()=>{
 const intro=B.compile(chapters.find(c=>c.id==='intro').levels[0]);assert.equal(intro.rooms[0].color,'#cbcbce');assert.equal(intro.playerColor,'#cf197a');assert.equal(intro.pieceColors[0],'#cf197a');
 const flip=B.compile(chapters.find(c=>c.id==='flip').levels[0]);assert.equal(flip.playerColor,'#d250be');assert.equal(flip.pieceColors[0],'#d250be');assert.equal(flip.rooms[0].color,'#786efa');
 const reference=B.compile(chapters.find(c=>c.id==='reference').levels[0]);assert.equal(reference.playerColor,'#c53d3a');
 const player=B.compile(chapters.find(c=>c.id==='player').levels[0]);assert.equal(player.rooms[0].color,'#cbcbce');assert.equal(player.playerColor,'#cf197a');
});

test('Possess 11: the upper-right empty room is green while the player and outer walls retain their colors',()=>{
 // transfer_possess: the upper-right block uses the green hue family (0.4).
 const map=B.compile(chapters.find(c=>c.id==='possess').levels[10]);
 assert.equal(map.rooms.find(r=>r.name==='c').color,'#5abea0');
 const right=map.initial.positions.findIndex(([room,x,y])=>room===0&&x===4&&y===2);
 assert.equal(map.pieceColors[right],'#5abea0');
 assert.equal(map.rooms[0].color,'#cbcbce');
 assert.equal(map.rooms.find(r=>r.name==='b').color,'#cf197a');
});
