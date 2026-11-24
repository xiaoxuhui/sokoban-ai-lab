const fs=require('fs'),path=require('path'),cp=require('child_process');
const dist=path.resolve(__dirname,'../dist'),output=path.resolve(process.env.QA_OUTPUT_DIR||'D:/soft/box-progress-qa');fs.mkdirSync(output,{recursive:true});
const read=f=>fs.readFileSync(path.join(dist,f),'utf8'),script=s=>'<script>'+s.replace(/<\/script/gi,'<\\/script')+'</script>';
const files=[...read('box-intro.html').matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]);
const boot=`const qaStore=JSON.parse(window.name||'null')||{'sokoban-lab-box-intro-v1':JSON.stringify({revision:7,active:0,complete:[true]}),'unrelated-custom-maps':'keep'};
Object.defineProperty(window,'localStorage',{value:{getItem:k=>qaStore[k]??null,setItem:(k,v)=>{if(window.qaBlockStorage)throw new DOMException('full','QuotaExceededError');qaStore[k]=String(v);window.name=JSON.stringify(qaStore);},removeItem:k=>{delete qaStore[k];window.name=JSON.stringify(qaStore);}}});
Object.defineProperty(window,'sessionStorage',{value:{getItem:()=>null,setItem:()=>{}}});`;
let html=read('box-intro.html').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<link[^>]*rel="stylesheet"[^>]*>/gi,'');
html=html.replace('</head>','<style>'+read('style.css')+read('box-intro.css')+'</style></head>');
html=html.replace('</body>',()=>script(boot)+files.map(f=>script(read(f))).join('')+script("document.documentElement.dataset.qaReady='true';")+'</body>');
const file=path.join(output,'progress.html');fs.writeFileSync(file,html);
const browser=cp.spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--disable-gpu','--no-first-run','--disable-background-networking','--disable-extensions','--host-resolver-rules=MAP * ~NOTFOUND','--hide-scrollbars','--remote-debugging-pipe','--user-data-dir='+path.join(output,'chrome-'+process.pid)],{windowsHide:true,stdio:['ignore','ignore','pipe','pipe','pipe']});
const pending=new Map();let serial=0,buffer='';browser.stderr.on('data',()=>{});browser.stdio[4].setEncoding('utf8');browser.stdio[4].on('data',chunk=>{buffer+=chunk;let p;while((p=buffer.indexOf('\0'))>=0){const item=JSON.parse(buffer.slice(0,p));buffer=buffer.slice(p+1);if(pending.has(item.id)){const h=pending.get(item.id);pending.delete(item.id);item.error?h.reject(Error(JSON.stringify(item.error))):h.resolve(item.result);}}});
const send=(method,params={},sessionId)=>new Promise((resolve,reject)=>{const id=++serial;pending.set(id,{resolve,reject});browser.stdio[3].write(JSON.stringify({id,method,params,...(sessionId?{sessionId}:{})})+'\0');});
const wait=ms=>new Promise(r=>setTimeout(r,ms));let session;
const evaluate=async expression=>{const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true},session);if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||JSON.stringify(r.exceptionDetails));return r.result.value;};
async function ready(){for(let i=0;i<150;i++){if(await evaluate("document.documentElement.dataset.qaReady==='true'"))return;await wait(30);}throw Error('App did not start');}
const hooks=`window.qaAssert=(value,message)=>{if(!value)throw Error(message);};window.qaExport=async()=>{const original=URL.createObjectURL;URL.createObjectURL=blob=>{window.qaBlob=blob;return original(blob);};const click=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.download){window.qaFilename=this.download;return;}click.call(this);};document.querySelector('#intro-progress-export').click();URL.createObjectURL=original;HTMLAnchorElement.prototype.click=click;return JSON.parse(await window.qaBlob.text());};window.qaImport=async value=>{const file=new File([typeof value==='string'?value:JSON.stringify(value)],'backup.json',{type:'application/json'}),d=new DataTransfer();d.items.add(file);const input=document.querySelector('#intro-progress-file');input.files=d.files;input.dispatchEvent(new Event('change'));for(let i=0;i<100;i++){if(!document.querySelector('#intro-progress-import').disabled)return;await new Promise(r=>setTimeout(r,10));}throw Error('Import did not complete');};`;
const timer=setTimeout(()=>{console.error('Progress QA timeout');browser.kill();process.exit(1);},90000);
(async()=>{try{
 const {targetId}=await send('Target.createTarget',{url:'about:blank'});({sessionId:session}=await send('Target.attachToTarget',{targetId,flatten:true}));
 await send('Emulation.setDeviceMetricsOverride',{width:390,height:1100,deviceScaleFactor:1,mobile:false},session);await send('Page.navigate',{url:'file:///'+file.replace(/\\/g,'/')},session);await ready();await evaluate(hooks);
 await evaluate(`(async()=>{
 qaAssert(complete[0]===true,'Legacy completion lost');qaAssert(state===map.initial,'Legacy save should start normally');
 document.querySelector('#intro-progress').open=true;complete[5]=true;move(0);window.qaSavedPositions=JSON.stringify(state.positions);window.qaBackup=await qaExport();
 qaAssert(qaBackup.checkpoint.state.moves===1,'Export missed current move');qaAssert(qaFilename.endsWith('.json'),'No JSON download name');
 complete[8]=true;move(0);await qaImport(qaBackup);
 qaAssert(state.moves===1&&JSON.stringify(state.positions)===qaSavedPositions,'Import did not restore board');qaAssert(complete[0]&&complete[5]&&complete[8],'Import failed to merge completions');
 qaAssert(document.querySelector('#intro-progress-status').textContent.includes('导入成功'),'Import feedback missing');
 })()`);
 await send('Page.reload',{},session);await ready();await evaluate(hooks);
 await evaluate(`(async()=>{
 qaAssert(state.moves===1&&complete[0]&&complete[5]&&complete[8],'Reload lost imported progress');
 document.querySelector('#intro-progress').open=true;const before=JSON.stringify({state,active,complete}),stored=localStorage.getItem(storageKey);
 await qaImport('not json');qaAssert(JSON.stringify({state,active,complete})===before&&localStorage.getItem(storageKey)===stored,'Bad JSON overwrote progress');
 const corrupted=await qaExport();corrupted.checkpoint.state.positions[0]=[999,0,0];await qaImport(corrupted);
 qaAssert(JSON.stringify({state,active,complete})===before&&localStorage.getItem(storageKey)===stored,'Corrupt board overwrote progress');
 qaBlockStorage=true;await qaImport(await qaExport());qaBlockStorage=false;
 qaAssert(document.querySelector('#intro-progress-status').textContent.includes('未能保存'),'Storage failure not reported');qaAssert(JSON.stringify({state,active,complete})===before,'Failed save changed board');
 document.querySelector('#intro-progress-delete').click();qaAssert(!document.querySelector('#intro-progress-confirm').hidden,'Delete confirmation missing');document.querySelector('#intro-progress-cancel').click();
 qaAssert(JSON.stringify({state,active,complete})===before,'Cancel deleted progress');
 })()`);
 await evaluate(`(async()=>{
 const chapter=chapters.find(c=>c.id==='flip');openLevel(chapter.start+2);const route=${JSON.stringify(require('../tests/fixtures/box-campaign-routes.json').flip[2].route)};
 for(const d of route){applyState(step(map,state,'URDL'.indexOf(d)));clearRoomMotion();clearBoxMotion();if(playerViews.get(state))break;}
 qaAssert(Boolean(playerViews.get(state)),'Mirror crossing was not exercised');const backup=await qaExport(),position=JSON.stringify(state.positions);openLevel(0);await qaImport(backup);
 qaAssert(active===chapter.start+2&&JSON.stringify(state.positions)===position&&viewFlipped(),'Import lost mirrored orientation');
 const possession=chapters.find(c=>c.id==='possess');openLevel(possession.start);const route2=${JSON.stringify(require('../tests/fixtures/box-possess-routes.json')[0])};
 for(const d of route2){applyState(step(map,state,'URDL'.indexOf(d)));clearRoomMotion();clearBoxMotion();if(state.possession)break;}
 qaAssert(Boolean(state.possession),'Possession not exercised');const owned=await qaExport(),players=JSON.stringify(state.players);openLevel(0);await qaImport(owned);qaAssert(JSON.stringify(state.players)===players,'Import lost possessed player');
 document.querySelector('#intro-progress-delete').click();document.querySelector('#intro-progress-clear').click();
 qaAssert(active===0&&!complete.some(Boolean)&&state===map.initial,'Delete did not reset all progress');qaAssert(localStorage.getItem('unrelated-custom-maps')==='keep','Delete touched unrelated data');
 })()`);
 await send('Page.reload',{},session);await ready();
 const result=await evaluate(`(()=>{if(active!==0||complete.some(Boolean)||state.moves!==0)throw Error('Deleted progress returned on reload');document.querySelector('#intro-progress').open=true;if(document.documentElement.scrollWidth>innerWidth)throw Error('Mobile layout overflow');return{width:innerWidth,checks:['legacy save','JSON download','merge and restore','reload persistence','invalid file atomicity','storage failure','cancel deletion','mirror orientation','possession control','delete all','unrelated data preserved','delete persists']};})()`);
 const shot=await send('Page.captureScreenshot',{format:'png'},session);fs.writeFileSync(path.join(output,'progress-390.png'),Buffer.from(shot.data,'base64'));fs.writeFileSync(path.join(output,'result.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}finally{clearTimeout(timer);browser.kill();}})().catch(e=>{console.error(e);process.exitCode=1;browser.kill();});
