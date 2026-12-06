'use strict';
const fs=require('node:fs'),path=require('node:path'),B=require('../dist/box-infinite.js');
const order=JSON.parse(fs.readFileSync(process.argv[2]||'D:/soft/infinite-chapter-order.json','utf8'));
const names={infiniteExit:'无限退出',infiniteEnter:'无限进入',multiInfinite:'多重无限'};
const repo=path.join(__dirname,'..'),fixturePath=path.join(repo,'tests/fixtures/box-campaign-routes.json');
const routes=JSON.parse(fs.readFileSync(fixturePath,'utf8')),chapters={};
for(const[id,entries]of Object.entries(order.chapters)){
  chapters[id]=entries.map(entry=>{
    const native=fs.readFileSync(entry.levelFile,'utf8').replace(/\r\n/g,'\n');
    // The native blue slot is orange in the Infinite Exit display theme.
    // Keep raw native colors intact so existing midgame saves remain valid.
    const displayPalette=id==='infiniteExit'?{'#3385ff':'#ed9448'}:{};
    const map=B.compile({native,displayPalette}),rooms=map.rooms;
    return {title:names[id]+' '+entry.n,hint:id==='infiniteExit'?'遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。':id==='infiniteEnter'?'遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。':'∞ 与 ε 可以有多重层级。同一循环重复进出时，会对应不同层级的无限方块。',
      sourceFile:entry.file,challenge:entry.challenge,native,displayPalette,
      rows:Array.from({length:rooms[0].height},(_,y)=>rooms[0].tiles.slice(y*rooms[0].width,(y+1)*rooms[0].width)),rooms:{},
      colors:Object.fromEntries(rooms.map(r=>[r.name,r.color])),playerColor:map.pieceColors[0],
      sourceUrl:order.source,portalConversion:false};
  });
  routes[id]=entries.map(entry=>({route:entry.route,sourceFile:entry.file,source:order.source}));
}
fs.writeFileSync(path.join(repo,'dist/box-infinite-levels.js'),"'use strict';\n// Original vanilla files; numbered by exact, unique solution matches.\n// "+order.source+'\n// '+order.nativeSource+'\nObject.assign(BoxCampaign, '+JSON.stringify(chapters,null,2)+');\n');
fs.writeFileSync(fixturePath,JSON.stringify(routes,null,2)+'\n');
const provenance={source:order.source,nativeSource:order.nativeSource,method:order.method,chapters:Object.fromEntries(Object.entries(order.chapters).map(([id,entries])=>[id,entries.map(({n,file,challenge,route})=>({n,file,challenge,inputs:route.length}))]))};
fs.writeFileSync(path.join(repo,'docs/infinite-chapter-sources.json'),JSON.stringify(provenance,null,2)+'\n');
console.log(Object.fromEntries(Object.entries(chapters).map(([id,ls])=>[id,ls.length])));

