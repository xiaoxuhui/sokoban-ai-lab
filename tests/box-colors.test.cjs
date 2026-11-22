'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const B=require('../dist/box-rooms.js'),context=vm.createContext({BoxRooms:B}),dist=path.join(__dirname,'../dist');
const html=fs.readFileSync(path.join(dist,'box-intro.html'),'utf8');
for(const match of html.matchAll(/<script src="([^"?]+)/g))if(match[1]==='box-levels.js'||match[1]==='box-color-data.js'||/^box-.*-levels\.js$/.test(match[1]))vm.runInContext(fs.readFileSync(path.join(dist,match[1]),'utf8'),context);
vm.runInContext(fs.readFileSync(path.join(dist,'box-intro.js'),'utf8').split('const $ = id =>')[0]+';globalThis.catalog=chapters;',context);
const chapters=JSON.parse(JSON.stringify(context.catalog)),sources=require('./fixtures/box-source-colors.json');
function rgb([h,s,v]){
 const channel=n=>{const k=(n+h*6)%6;return Math.round(255*(v-v*s*Math.max(0,Math.min(k,4-k,1))));};
 return '#'+[5,3,1].map(n=>channel(n).toString(16).padStart(2,'0')).join('');
}
for(const chapter of chapters)for(const[index,level]of chapter.levels.entries())test(`${chapter.title} ${index+1}: original room HSV and every body's own color`,()=>{
 const source=sources.find(s=>s.chapter===chapter.id&&s.n===index+1),map=B.compile(level);assert.ok(source);
 for(const room of map.rooms){assert.match(room.color,/^#[0-9a-f]{6}$/);if(room.void)assert.equal(room.color,'#000000');else{const original=source.rooms[room.name];assert.ok(original,room.name);assert.equal(room.color,rgb(original.hsv));}}
 assert.equal(map.pieceColors.length,map.initial.positions.length);
 for(const[entity,color]of map.pieceColors.entries()){if(map.walls[entity])continue;assert.match(color,/^#[0-9a-f]{6}$/);if(map.inside[entity]>=0)assert.equal(color,map.rooms[map.inside[entity]].color);}
});
test('Flip 7 and 8 keep their distinct original room palettes',()=>{
 const flip=chapters.find(c=>c.id==='flip').levels;
 assert.deepEqual(flip[6].colors,{root:'#3385ff',a:'#33ff85',b:'#ffad33',c:'#ffad33',d:'#ffad33'});
 assert.deepEqual(flip[7].colors,{root:'#cccccc',a:'#ffad33',b:'#3385ff',c:'#ffad33',d:'#33ff85'});
});
