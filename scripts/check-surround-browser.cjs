'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const dist=path.resolve(__dirname,'../dist'),baseline=process.argv.includes('--baseline');
const output=path.resolve(process.env.QA_OUTPUT_DIR||'D:/soft/surround-qa');fs.mkdirSync(output,{recursive:true});
const read=f=>baseline?cp.execFileSync('git',['show','HEAD:dist/'+f],{cwd:path.join(dist,'..'),encoding:'utf8'}):fs.readFileSync(path.join(dist,f),'utf8');
const script=s=>'<script>'+s.replace(/<\/script/gi,'<\\/script')+'</script>';
const files=[...read('box-intro.html').matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]);
let html=read('box-intro.html').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<link[^>]*rel="stylesheet"[^>]*>/gi,'');
html=html.replace('</head>','<style>'+read('style.css')+read('box-intro.css')+'</style></head>');
html=html.replace('</body>',()=>files.map(f=>script(read(f))).join('')+script("document.documentElement.dataset.qaReady='true';")+'</body>');
const file=path.join(output,'app.html');fs.writeFileSync(file,html);
const browser=cp.spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--disable-gpu','--no-first-run','--disable-background-networking','--disable-extensions','--host-resolver-rules=MAP * ~NOTFOUND','--hide-scrollbars','--remote-debugging-pipe','--user-data-dir='+path.join(output,'chrome-'+process.pid)],{windowsHide:true,stdio:['ignore','ignore','pipe','pipe','pipe']});
const pending=new Map();let serial=0,buffer='',session;
browser.stderr.on('data',()=>{});browser.stdio[4].setEncoding('utf8');browser.stdio[4].on('data',chunk=>{buffer+=chunk;let p;while((p=buffer.indexOf('\0'))>=0){const item=JSON.parse(buffer.slice(0,p));buffer=buffer.slice(p+1);if(pending.has(item.id)){const h=pending.get(item.id);pending.delete(item.id);item.error?h.reject(Error(JSON.stringify(item.error))):h.resolve(item.result);}}});
const send=(method,params={},sessionId=session)=>new Promise((resolve,reject)=>{const id=++serial;pending.set(id,{resolve,reject});browser.stdio[3].write(JSON.stringify({id,method,params,...(sessionId?{sessionId}:{})})+'\0');});
const evaluate=async expression=>{const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||JSON.stringify(r.exceptionDetails));return r.result.value;};
const wait=ms=>new Promise(r=>setTimeout(r,ms)),routes=require('../tests/fixtures/box-campaign-routes.json').infiniteExit;
const timer=setTimeout(()=>{browser.kill();process.exit(1);},90000);
async function capture(name){
 await wait(200);
 const clip=await evaluate(`(async()=>{stage.scrollIntoView({block:'center'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const r=stage.getBoundingClientRect();return{x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height,scale:1};})()`);
 const shot=await send('Page.captureScreenshot',{format:'png',clip,captureBeyondViewport:true});fs.writeFileSync(path.join(output,name+'.png'),Buffer.from(shot.data,'base64'));
 return evaluate(`(async()=>{const image=new Image();image.src=${JSON.stringify('data:image/png;base64,')}+${JSON.stringify(shot.data)};await image.decode();const canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height;const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);return [...ctx.getImageData(canvas.width-4,Math.floor(canvas.height/2),1,1).data];})()`);
}
(async()=>{try{
 const {targetId}=await send('Target.createTarget',{url:'about:blank'});({sessionId:session}=await send('Target.attachToTarget',{targetId,flatten:true}));
 await send('Emulation.setDeviceMetricsOverride',{width:Number(process.env.QA_WIDTH||1100),height:1000,deviceScaleFactor:1,mobile:false});await send('Page.navigate',{url:'file:///'+file.replace(/\\/g,'/')});
 for(let i=0;i<150;i++){if(await evaluate("document.documentElement?.dataset.qaReady==='true'"))break;await wait(30);}
 if(process.argv.includes('--edge')){
  await evaluate(`(()=>{openLevel(chapters.find(c=>c.id==='infiniteExit').start);const input=$('route-input').querySelector('textarea');input.value=${JSON.stringify([...routes[0].route].map(d=>'WDSA'['URDL'.indexOf(d)]).join(''))};$('route-input').querySelector('.route-load').click();})()`);
  const pixels={};
  for(let i=1;i<=21;i++){
   await evaluate(`(()=>{$('route-input').querySelector('.route-next').click();clearRoomMotion();clearBoxMotion();render();})()`);
   if(i>=19)pixels[i]=await capture('push-step-'+i);
  }
  await evaluate("$('intro-undo').click();clearRoomMotion();clearBoxMotion();render();");
  pixels.undo=await capture('undo-to-edge');
  const result=await evaluate(`(()=>{const outside=stage.querySelector('.intro-surround');return{moves:state.moves,shell:state.positions[map.rooms[0].owner],background:stage.style.getPropertyValue('--surround-color'),rightCanvasPixel:[...outside.getContext('2d').getImageData(outside.width-2,Math.floor(outside.height/2),1,1).data],positions:state.positions};})()`);
  result.screenshotRightPixels=pixels;
  fs.writeFileSync(path.join(output,'edge-result.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
  if(!baseline&&(![20,21,'undo'].every(phase=>pixels[phase].join()===([9,11,16,255]).join())||result.background!=='#090b10'))throw Error('Pushing to the edge still paints a wall over infinite outside space');
  return;
 }
 const results=[];
 for(const [index,entry]of routes.entries()){
  const prepared=await evaluate(`(()=>{openLevel(chapters.find(c=>c.id==='infiniteExit').start+${index});for(const d of ${JSON.stringify(entry.route)}){applyState(step(map,state,'URDL'.indexOf(d)));clearRoomMotion();clearBoxMotion();}render();return{won:won(map,state),spaces:map.rooms.flatMap((r,id)=>r.void?[id]:[]),exits:map.infiniteExits.flatMap((degree,entity)=>degree!=null?[entity]:[])};})()`);
  if(!prepared.won)throw Error('Route failed '+(index+1));
  const result={n:index+1,spaces:prepared.spaces.length,exits:prepared.exits.length,issues:[]};
  for(const room of prepared.spaces){
   const sample=await evaluate(`(()=>{inspectRoom(${room});clearRoomMotion();clearBoxMotion();render();return{background:stage.style.getPropertyValue('--surround-color'),floor:floorColor(${room}),outsideHidden:stage.querySelector('.intro-surround').hidden};})()`);
   if(room===prepared.spaces[0])await capture('infiniteExit-'+(index+1)+'-space');
   if(sample.background!==sample.floor||!sample.outsideHidden)result.issues.push('Infinite space rendered as wall '+room);
  }
  for(const entity of prepared.exits){
   const sample=await evaluate(`(()=>{inspectRoom(state.positions[${entity}][0]);clearRoomMotion();clearBoxMotion();render();const child=map.inside[${entity}],host=state.positions[${entity}][0],before=JSON.stringify(state);board.querySelector('button[data-shell="${entity}"]').click();clearRoomMotion();clearBoxMotion();render();const actual=typeof visualOwner==='function'?visualOwner(child):map.rooms[child].owner;return{owner:actual,child,host,inspection:inspectedRoom,background:stage.style.getPropertyValue('--surround-color'),space:map.rooms[host].void,expected:map.rooms[host].void?floorColor(host):null,unchanged:before===JSON.stringify(state)};})()`);
   if(entity===prepared.exits[0])await capture('infiniteExit-'+(index+1)+'-through-exit');
   if(sample.owner!==entity||sample.inspection!==sample.child||!sample.unchanged)result.issues.push('Viewed the canonical exit instead of chosen infinity shell '+entity);
   if(sample.space&&sample.background!==sample.expected)result.issues.push('Infinity shell outside uses wall backdrop '+entity);
  }
  results.push(result);
 }
 fs.writeFileSync(path.join(output,'results.json'),JSON.stringify({baseline,results},null,2));
 const issues=results.filter(r=>r.issues.length);console.log(JSON.stringify({baseline,levels:results.length,spaces:results.reduce((n,r)=>n+r.spaces,0),exits:results.reduce((n,r)=>n+r.exits,0),issues}));if(!baseline&&issues.length)process.exitCode=1;
}finally{clearTimeout(timer);browser.kill();}})().catch(e=>{console.error(e);process.exitCode=1;browser.kill();});
