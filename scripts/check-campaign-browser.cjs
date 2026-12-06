const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),os=require('node:os');
const base=path.join(__dirname,'../dist/')+path.sep;
const output=path.resolve(process.env.QA_OUTPUT_DIR||path.join(os.tmpdir(),'sokoban-campaign-qa'));
fs.mkdirSync(output,{recursive:true});
const chrome=process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe';
const read=f=>fs.readFileSync(base+f,'utf8'),script=s=>'<script>'+s.replace(/<\/script/gi,'<\\/script')+'</script>';
const fixture=require('../tests/fixtures/box-campaign-routes.json'),routes=[];
for(const [chapter,entries]of Object.entries(fixture))for(const [i,entry]of entries.entries())routes.push({chapter,n:i+1,index:routes.length,solved:true,...entry});
const boot="const qaStore={};Object.defineProperty(window,'localStorage',{value:{getItem:k=>qaStore[k]??null,setItem:(k,v)=>qaStore[k]=v,removeItem:k=>delete qaStore[k]}});Object.defineProperty(window,'sessionStorage',{value:{getItem:k=>qaStore[k]??null,setItem:(k,v)=>qaStore[k]=v,removeItem:k=>delete qaStore[k]}});window.addEventListener('error',e=>document.documentElement.setAttribute('data-qa-result',JSON.stringify({error:e.message,at:e.lineno})));";
const files=['box-infinite.js','box-rooms.js','box-levels.js','box-clone-levels.js','box-transfer-levels.js','box-open-levels.js','box-flip-levels.js','box-cycle-levels.js','box-player-levels.js','box-possess-levels.js','box-wall-levels.js','box-infinite-levels.js','box-color-data.js','box-portals.js','route-input.js','box-progress.js','box-intro.js'];
let template=read('box-intro.html').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<link[^>]*rel="stylesheet"[^>]*>/gi,'');
template=template.replace('</head>','<style>'+read('style.css')+read('box-intro.css')+'</style></head>');
async function runBrowser(file,width,chapter){
 const browser=cp.spawn(chrome,['--headless=new','--disable-gpu','--no-first-run','--disable-background-networking','--disable-extensions','--host-resolver-rules=MAP * ~NOTFOUND','--hide-scrollbars','--remote-debugging-pipe','--user-data-dir='+path.join(output,'chrome-'+process.pid)],{windowsHide:true,stdio:['ignore','ignore','pipe','pipe','pipe']});
 const pending=new Map();let serial=0,buffer='',errors='';browser.stderr.on('data',chunk=>errors+=chunk);
 browser.stdio[4].setEncoding('utf8');
 const rejectPending=error=>{for(const handler of pending.values())handler.reject(error);pending.clear();};
 browser.on('error',rejectPending);
 browser.on('exit',()=>rejectPending(Error('Chrome exited before completing the check')));
 browser.stdio[4].on('data',chunk=>{buffer+=chunk;let p;while((p=buffer.indexOf('\0'))>=0){const item=JSON.parse(buffer.slice(0,p));buffer=buffer.slice(p+1);if(item.id&&pending.has(item.id)){const handler=pending.get(item.id);pending.delete(item.id);item.error?handler.reject(Error(JSON.stringify(item.error))):handler.resolve(item.result);}}});
 const send=(method,params={},sessionId)=>new Promise((resolve,reject)=>{const id=++serial;pending.set(id,{resolve,reject});browser.stdio[3].write(JSON.stringify({id,method,params,...(sessionId?{sessionId}:{})})+'\0');});
 const timer=setTimeout(()=>{rejectPending(Error('Chrome check timed out'));browser.kill();},120000);
 try{
  const {targetId}=await send('Target.createTarget',{url:'about:blank'}),{sessionId}=await send('Target.attachToTarget',{targetId,flatten:true});
  await send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:false},sessionId);
  await send('Page.navigate',{url:'file:///'+file},sessionId);
  let result;
  for(let i=0;i<1200;i++){
   await new Promise(r=>setTimeout(r,75));
   const response=await send('Runtime.evaluate',{expression:'({result:document.documentElement.getAttribute("data-qa-result"),capture:document.documentElement.getAttribute("data-qa-capture")})',returnByValue:true},sessionId);
   if(response.result.value.capture){
    const capture=JSON.parse(response.result.value.capture),shot=await send('Page.captureScreenshot',{format:'png',clip:capture.clip},sessionId);
    fs.writeFileSync(path.join(output,capture.name+'-'+width+'.png'),Buffer.from(shot.data,'base64'));
    await send('Runtime.evaluate',{expression:'document.documentElement.removeAttribute("data-qa-capture")'},sessionId);
   }
   if(response.result.value.result){result=JSON.parse(response.result.value.result);break;}
  }
  if(!result)throw Error('No result '+errors.slice(-200));
  const shot=await send('Page.captureScreenshot',{format:'png'},sessionId);fs.writeFileSync(output.replace(/\\/g,'/')+'/all-campaign-'+width+'-'+chapter+'.png',Buffer.from(shot.data,'base64'));
  return result;
 }finally{clearTimeout(timer);browser.kill();}
}
(async()=>{
const all=[];const width=Number(process.argv[2]||1100),only=process.argv[3],onlyLevel=Number(process.argv[4]),layoutOnly=process.env.QA_LAYOUT_ONLY==='1';
for(const chapter of [...new Set(routes.map(r=>r.chapter))].filter(ch=>!only||ch===only)){
 const selected=routes.filter(r=>r.chapter===chapter&&(!onlyLevel||r.n===onlyLevel));
 if(!selected.length)throw Error('No matching level');
 const qa=`setTimeout(async()=>{
 const entries=${JSON.stringify(selected)},results=[],wait=ms=>new Promise(r=>setTimeout(r,ms));
 for(const entry of entries){const result={chapter:entry.chapter,n:entry.n,steps:0,issues:[]};try{
  openLevel(entry.index);await wait(25);
  if($('intro-chapter').options.length!==chapters.length||Number($('intro-chapter').value)!==chapterIndex)throw Error('Chapter selector does not expose every chapter');
  if(document.querySelector('#intro-player-options,#intro-player-mode,#intro-active-player'))throw Error('Player switching must only exist in classic mode');
  if(document.querySelector('.route-help').textContent.includes('P1'))throw Error('Nested route help still offers player selection');
  if(map.players.length>1){
   const before=state;document.querySelector('#route-input textarea').value='P2';document.querySelector('.route-load').click();
   if(!document.querySelector('.route-next').disabled||state!==before||!document.querySelector('.route-status').textContent.includes('同步'))throw Error('Nested route accepted a player-selection command');
  }
  if(levelButtons.length!==${routes.filter(r=>r.chapter===chapter).length})throw Error('Level buttons missing');
  const checkTerrain=async()=>{
   const roomId=inspectedRoom??state.positions[state.activePlayer??playerIds()[0]][0],room=map.rooms[roomId];
   const source=board.style.backgroundImage.slice(5,-2);if(!source)throw Error('Wall terrain missing');
   const image=new Image();image.src=source;await image.decode();
   if(image.naturalWidth!==room.width||image.naturalHeight!==room.height)throw Error('Previous level wall dimensions retained');
   const canvas=document.createElement('canvas');canvas.width=room.width;canvas.height=room.height;const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);const pixels=ctx.getImageData(0,0,room.width,room.height).data;
   ctx.fillStyle=roomColor(roomId);ctx.fillRect(0,0,1,1);const color=ctx.getImageData(0,0,1,1).data;
   for(let cell=0;cell<room.tiles.length;cell++){
    const x=cell%room.width,y=Math.floor(cell/room.width),column=viewFlipped()?room.width-1-x:x;
    const expected=room.tiles[cell]==='#'||state.positions.some(([r,px,py],entity)=>r===roomId&&px===x&&py===y&&map.walls[entity]&&!hiddenBoxes.has(entity));
    if((pixels[(y*room.width+column)*4+3]>0)!==expected)throw Error('Wall picture disagrees with current map at '+roomId+','+x+','+y);
    if(expected&&[0,1,2].some(channel=>pixels[(y*room.width+column)*4+channel]!==color[channel]))throw Error('Wall color retained from another room');
   }
  };
  await checkTerrain();
  const checkColors=()=>{
   const viewed=inspectedRoom??state.positions[state.activePlayer??playerIds()[0]][0],room=map.rooms[viewed];
   const colorBytes=value=>{const canvas=document.createElement('canvas');canvas.width=canvas.height=1;const ctx=canvas.getContext('2d');ctx.fillStyle=value;ctx.fillRect(0,0,1,1);return [...ctx.getImageData(0,0,1,1).data].slice(0,3);};
   const expected=globalThis.BoxCampaignColors[entry.chapter]?.[entry.n-1]??{colors:Object.fromEntries(map.rooms.map(r=>[r.name,r.color]))};
   if(room.color!==expected.colors[room.name])throw Error('Room lost original palette');
   if(board.style.getPropertyValue('--room-color')!==roomColor(viewed))throw Error('Room wall CSS retained previous control color');
   if(board.style.getPropertyValue('--room-floor')!==floorColor(viewed))throw Error('Room floor CSS retained previous color');
   for(const[entity,[r,x,y]]of state.positions.entries()){
    if(r!==viewed||map.walls[entity])continue;
    const cell=board.children[y*room.width+x],body=cell.querySelector('.room-box,.crate,.player'),wanted=pieceColor(entity);
    if(!body)continue;
    if(colorBytes(getComputedStyle(body).backgroundColor).join()!==colorBytes(wanted).join())throw Error('CSS overrides body color for '+entity);
    if(map.clones[entity]&&(!body.querySelector('.clone-tint')||getComputedStyle(body.querySelector('canvas')).filter!=='none'))throw Error('Clone uses inconsistent tint');
    if(!roomHasPreview(map.inside[entity])){
     const sprite=boxSprite(entity),pixel=sprite.getContext('2d').getImageData(Math.floor(sprite.width*.5),Math.floor(sprite.height*.72),1,1).data;
     if(colorBytes(wanted).some((v,c)=>Math.abs(v-pixel[c])>1))throw Error('Animation uses wrong body color '+entity);
    }
   }
   const flat=document.createElement('canvas');drawRoomMap(flat,viewed,20,false,false);const ctx=flat.getContext('2d');
   for(const[entity,[r,x,y]]of state.positions.entries())if(r===viewed&&!infiniteLabel(entity)){const wanted=colorBytes(pieceColor(entity)).map(v=>map.clones[entity]?Math.round(v*.78+255*.22):v),pixel=ctx.getImageData(x*20+10,y*20+14,1,1).data;if(wanted.some((v,c)=>Math.abs(v-pixel[c])>1))throw Error('Nested preview uses wrong body color '+entity);}
  };
  checkColors();
  const checkPossessSeven=()=>{
   if(entry.chapter!=='possess'||entry.n!==7)return;
   const room=map.rooms.findIndex(r=>r.name==='a'),entity=map.rooms[room].owner,controlled=playerIds().includes(entity);
   const wanted=controlled?'#c878e4':'#90aa36';
   if(roomColor(room)!==wanted||pieceColor(entity)!==wanted)throw Error('Possess 7 green room lost its original color');
   const [r,x,y]=state.positions[entity],viewed=inspectedRoom??state.positions[state.activePlayer??playerIds()[0]][0];
   if(r===viewed){const body=board.children[y*map.rooms[r].width+x].querySelector('.room-box');
    if(!body||getComputedStyle(body).backgroundColor!==(controlled?'rgb(200, 120, 228)':'rgb(144, 170, 54)'))throw Error('Possess 7 rendered shell has wrong color');}
  };
  const capturePossessSeven=async name=>{
   if(entry.chapter!=='possess'||entry.n!==7)return;
   clearRoomMotion();clearBoxMotion();render();checkPossessSeven();
   board.scrollIntoView({block:'center'});await wait(30);
   const rect=board.getBoundingClientRect();
   document.documentElement.setAttribute('data-qa-capture',JSON.stringify({name:'possess7-'+name,clip:{x:rect.left+scrollX,y:rect.top+scrollY,width:rect.width,height:rect.height,scale:1}}));
   while(document.documentElement.hasAttribute('data-qa-capture'))await wait(25);
  };
  checkPossessSeven();await capturePossessSeven('start');
  if(entry.chapter==='possess'&&entry.n===11){
   const original=state,a=map.rooms.findIndex(r=>r.name==='a'),b=map.rooms.findIndex(r=>r.name==='b');
   inspectRoom(a);clearRoomMotion();clearBoxMotion();render();
   if(roomColor(a)!=='#b3006b'||roomColor(b)!=='#c878e4')throw Error('Initial possession room colors wrong');
   state={...state,players:[map.rooms[a].owner],activePlayer:map.rooms[a].owner};render();
   if(roomColor(a)!=='#c878e4'||roomColor(b)!=='#b3006b')throw Error('Ownership did not recolor shared interiors');
   await checkTerrain();checkColors();
   inspectedRoom=null;setTextView(true);render();
   if(textMaps.children[a].style.getPropertyValue('--text-room-color')!=='#c878e4')throw Error('Text map retained old control color');
   state=original;render();
   if(textMaps.children[a].style.getPropertyValue('--text-room-color')!=='#b3006b')throw Error('Text map did not restore on undo');
   setTextView(false);inspectedRoom=null;render();clearRoomMotion();clearBoxMotion();await checkTerrain();checkColors();
  }
  const checkSolidPlayer=()=>{
   if(entry.chapter!=='possess'||![6,10].includes(entry.n))return;
   const [r,x,y]=state.positions[0],visible=inspectedRoom??state.positions[state.activePlayer??playerIds()[0]][0];
   if(r!==visible)return;
   const cell=board.children[y*map.rooms[r].width+x];
   if(cell.querySelector('button.room-box,canvas'))throw Error('Sealed player exposes a hollow room');
   if(!cell.querySelector(playerIds().includes(0)?'.player':'.crate.possessable-piece'))throw Error('Solid body or control marker missing');
  };
  checkSolidPlayer();
  const checkLayout=()=>{
   if(document.documentElement.scrollWidth>innerWidth+1)throw Error('Page exceeds viewport');
   if(textView)return;
   const outer=stage.getBoundingClientRect(),inner=board.getBoundingClientRect();
   if(inner.width>outer.width+2||inner.height>outer.height+2)throw Error('Board overflows stage '+inner.width+'x'+inner.height+' / '+outer.width+'x'+outer.height);
   for(const canvas of board.querySelectorAll('.room-box canvas')){const c=canvas.getBoundingClientRect(),p=canvas.parentElement.getBoundingClientRect();if(c.width>p.width+2||c.height>p.height+2)throw Error('Preview overflows room '+Math.round(c.width)+'x'+Math.round(c.height)+' / '+Math.round(p.width)+'x'+Math.round(p.height));}
  };
  try{checkLayout();}catch(e){result.issues.push(e.message);}
  // Every interior is opened through its displayed room button, then returned.
  const roomButtons=[...board.querySelectorAll('button.room-box')];
  for(const shell of roomButtons.map(b=>Number(b.dataset.shell))){
   const button=board.querySelector('button[data-shell="'+shell+'"]');if(!button)throw Error('Room preview missing');
   const child=map.inside[shell],playerRoom=state.positions[state.activePlayer??playerIds()[0]][0];
   button.click();if(inspectedRoom===null&&child!==playerRoom)throw Error('Room click did not inspect');await wait(15);clearRoomMotion();clearBoxMotion();render();checkLayout();await checkTerrain();checkColors();
   $('intro-return').click();if(inspectedRoom!==null)throw Error('Return to player failed');clearRoomMotion();render();await checkTerrain();checkColors();
  }
  if(${layoutOnly}){result.displayChecked=true;results.push(result);continue;}
  if(!entry.solved){result.unsolved=true;results.push(result);continue;}
  let sim=state,visual='';
  for(const d of entry.route){const direction='URDL'.indexOf(d),v=Boolean(playerViews.get(sim))&&direction%2?direction^2:direction;visual+='WDSA'[v];const next=step(map,sim,direction);if(next===sim)throw Error('Reference route blocked');playerViews.set(next,viewAfterCrossings(sim,next));sim=next;}
  BoxRooms.sync(map,state);
  const input=$('route-input').querySelector('textarea'),load=$('route-input').querySelector('.route-load'),next=$('route-input').querySelector('.route-next');
  input.value=visual;load.click();
  let animated=false;
  for(let i=0;i<entry.route.length;i++){
   const before=state;if(next.disabled)throw Error('Single-step stopped early '+i);next.click();if(state===before)throw Error('Single-step did not execute '+i+' '+$('route-input').querySelector('.route-status').textContent);result.steps++;
   if(!animated&&(state.crossings?.length||state.transfers?.length)){await wait(280);animated=true;}
   clearRoomMotion();clearBoxMotion();
   if(map.nativeSource){
    render();checkColors();await checkTerrain();
    if(state.native.cells.length!==before.native.cells.length){
     const current=JSON.stringify(state);$('intro-undo').click();clearRoomMotion();clearBoxMotion();render();
     if(JSON.stringify(state.native)!==JSON.stringify(before.native))throw Error('Undo did not remove generated infinite rooms');
     await checkTerrain();checkColors();
     $('intro-redo').click();clearRoomMotion();clearBoxMotion();render();
     if(JSON.stringify(state)!==current)throw Error('Redo did not restore generated infinite rooms');
    }
    const checkpoint={state:BoxProgress.snapshot(map,state),mirrored:Boolean(playerViews.get(state))};
    const restored=BoxProgress.restore(map,JSON.parse(JSON.stringify(checkpoint)));
    if(JSON.stringify(restored.native)!==JSON.stringify(state.native))throw Error('Infinite checkpoint lost dynamic rooms');
    BoxRooms.sync(map,state);
    if(!document.querySelector('#intro-convert').hidden)throw Error('Infinite chapter offers unsupported portal conversion');
   }
   checkPossessSeven();
   if(entry.chapter==='possess'&&entry.n===7){
    if(i===13)await capturePossessSeven('step14');
    if(i===14){
     if(state.possession?.from!==0||state.possession?.to!==map.rooms.find(r=>r.name==='a').owner)throw Error('Possess 7 possession must occur on input 15');
     await capturePossessSeven('step15');
     const saved=state;$('intro-undo').click();clearRoomMotion();clearBoxMotion();render();checkPossessSeven();await capturePossessSeven('undo14');
     $('intro-redo').click();clearRoomMotion();clearBoxMotion();render();checkPossessSeven();
     if(JSON.stringify(state)!==JSON.stringify(saved))throw Error('Possess 7 redo did not restore the possession');
    }
   }
   checkSolidPlayer();
  }
  if(!won(map,state))throw Error('Route did not win in UI');
  await capturePossessSeven('won20');
  if(JSON.stringify(state.positions)!==JSON.stringify(sim.positions))throw Error('UI and rules diverged');
  const saved=JSON.stringify(state);$('intro-undo').click();if(JSON.stringify(state)===saved)throw Error('Undo failed');$('intro-redo').click();if(JSON.stringify(state)!==saved)throw Error('Redo failed');clearRoomMotion();clearBoxMotion();render();
  try{checkLayout();}catch(e){if(!result.issues.includes(e.message))result.issues.push(e.message);}
  await checkTerrain();
  checkColors();
  if(!$('intro-next').disabled&&entry.index<levels.length-1){$('intro-next').click();if(active!==entry.index+1)throw Error('Next level failed');}
  openLevel(entry.index);$('intro-reset').click();if(state!==map.initial)throw Error('Reset failed');
  result.won=true;result.animation=animated;
 }catch(e){result.error=e.stack||e.message||String(e);}results.push(result);}
 document.documentElement.setAttribute('data-qa-result',JSON.stringify({width:${width},viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,mainWidth:document.querySelector('main').getBoundingClientRect().width,results}));
},100);`;
 const html=template.replace('</body>',()=>script(boot)+files.map(f=>script(read(f))).join('')+script(qa)+'</body>');
 const file=output.replace(/\\/g,'/')+'/all-campaign-'+width+'-'+chapter+'.html';fs.writeFileSync(file,html);
 let result;try{result=await runBrowser(file,width,chapter);}catch(e){result={chapter,error:e.message};}
 all.push(result);if(result.error||result.results?.some(r=>r.error||r.issues.length||r.unsolved||(!r.won&&!r.displayChecked)))process.exitCode=1;fs.writeFileSync(output.replace(/\\/g,'/')+'/all-campaign-ui-results-'+width+(only?'-'+only:'')+'.json',JSON.stringify(all,null,2));
 console.log(JSON.stringify({chapter,width,viewport:result.viewport,scrollWidth:result.scrollWidth,won:result.results?.filter(r=>r.won).length,displayChecked:result.results?.filter(r=>r.displayChecked).length,count:result.results?.length,issues:result.results?.filter(r=>r.error||r.issues.length||r.unsolved),error:result.error}));
}
})().catch(e=>{console.error(e);process.exitCode=1;});
