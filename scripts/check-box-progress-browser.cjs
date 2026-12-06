const fs=require('fs'),path=require('path'),cp=require('child_process');
const dist=path.resolve(__dirname,'../dist'),output=path.resolve(process.env.QA_OUTPUT_DIR||'D:/soft/box-progress-qa');fs.mkdirSync(output,{recursive:true});
const read=f=>fs.readFileSync(path.join(dist,f),'utf8'),script=s=>'<script>'+s.replace(/<\/script/gi,'<\\/script')+'</script>';
const files=[...read('box-intro.html').matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]);
const boot=`if(!window.name){localStorage.clear();localStorage.setItem('sokoban-lab-box-intro-v1',JSON.stringify({revision:7,active:0,complete:[true]}));localStorage.setItem('unrelated-custom-maps','keep');window.name='initialized';}
const qaNativeSet=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(window.qaBlockStorage)throw new DOMException('full','QuotaExceededError');return qaNativeSet.call(this,k,v);};
const qaNativeClick=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(!this.download)return qaNativeClick.call(this);};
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
async function ready(){for(let i=0;i<150;i++){if(await evaluate("document.documentElement?.dataset.qaReady==='true'"))return;await wait(30);}throw Error('App did not start');}
const hooks=`window.qaAssert=(value,message)=>{if(!value)throw Error(message);};window.qaExport=async()=>{const original=URL.createObjectURL;URL.createObjectURL=blob=>{window.qaBlob=blob;return original(blob);};const click=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.download){window.qaFilename=this.download;return;}click.call(this);};document.querySelector('#intro-progress-export').click();URL.createObjectURL=original;HTMLAnchorElement.prototype.click=click;return JSON.parse(await window.qaBlob.text());};window.qaImport=async value=>{const file=new File([typeof value==='string'?value:JSON.stringify(value)],'backup.json',{type:'application/json'}),d=new DataTransfer();d.items.add(file);const input=document.querySelector('#intro-progress-file');input.files=d.files;input.dispatchEvent(new Event('change'));for(let i=0;i<100;i++){if(!document.querySelector('#intro-progress-import').disabled)return;await new Promise(r=>setTimeout(r,10));}throw Error('Import did not complete');};`;
const timer=setTimeout(()=>{console.error('Progress QA timeout');browser.kill();process.exit(1);},90000);
(async()=>{try{
 const {targetId}=await send('Target.createTarget',{url:'about:blank'});({sessionId:session}=await send('Target.attachToTarget',{targetId,flatten:true}));
 await send('Emulation.setDeviceMetricsOverride',{width:390,height:1100,deviceScaleFactor:1,mobile:false},session);await send('Page.navigate',{url:'file:///'+file.replace(/\\/g,'/')},session);await ready();await evaluate(hooks);
 await evaluate(`(async()=>{
 qaAssert(complete[0]===true,'Legacy completion lost');qaAssert(state===map.initial,'Legacy save should start normally');
 qaAssert(document.querySelector('#save-recovery-guide').textContent.includes('Ctrl+F5'),'Refresh tutorial missing');
 const archiveKey='sokoban-lab-preserved-saves-v1',retained=JSON.parse(localStorage.getItem(archiveKey)),missing=Array(levels.length).fill(false);missing[20]=true;
 retained.items[storageKey].push(JSON.stringify({revision:7,active:0,complete:missing}));localStorage.setItem(archiveKey,JSON.stringify(retained));
 document.querySelector('#save-recovery-scan').click();qaAssert(!document.querySelector('#save-recovery-restore').disabled,'Recovery action unavailable');
 document.querySelector('#save-recovery-restore').click();qaAssert(complete[20]===true&&complete[0]===true,'Recovery did not merge retained completions');
 qaAssert(document.querySelector('#save-recovery-status').textContent.includes('恢复完成'),'Recovery result not shown');
 document.querySelector('#intro-progress').open=true;complete[5]=true;move(0);window.qaSavedPositions=JSON.stringify(state.positions);window.qaBackup=await qaExport();
 qaAssert(qaBackup.checkpoint.state.moves===1,'Export missed current move');qaAssert(qaFilename.endsWith('.json'),'No JSON download name');
 complete[8]=true;move(0);await qaImport(qaBackup);
 qaAssert(state.moves===1&&JSON.stringify(state.positions)===qaSavedPositions,'Import did not restore board');qaAssert(complete[0]&&complete[5]&&complete[8],'Import failed to merge completions');
 qaAssert(document.querySelector('#intro-progress-status').textContent.includes('导入成功'),'Import feedback missing');
 await qaImport(SavePreservation.backup());qaAssert(complete[20]===true&&state.moves===1,'All-save backup could not be imported');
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
 qaAssert(document.querySelector('#intro-progress-delete').textContent==='导出并删除','Export-and-delete entry missing');
 document.querySelector('#intro-progress-clear').click();qaAssert(JSON.stringify({state,active,complete})===before,'Deletion changed protected records');
 })()`);
 await evaluate(`(async()=>{
 const chapter=chapters.find(c=>c.id==='flip');openLevel(chapter.start+2);const route=${JSON.stringify(require('../tests/fixtures/box-campaign-routes.json').flip[2].route)};
 for(const d of route){applyState(step(map,state,'URDL'.indexOf(d)));clearRoomMotion();clearBoxMotion();if(playerViews.get(state))break;}
 qaAssert(Boolean(playerViews.get(state)),'Mirror crossing was not exercised');const backup=await qaExport(),position=JSON.stringify(state.positions);openLevel(0);await qaImport(backup);
 qaAssert(active===chapter.start+2&&JSON.stringify(state.positions)===position&&viewFlipped(),'Import lost mirrored orientation');
 const possession=chapters.find(c=>c.id==='possess');openLevel(possession.start);const route2=${JSON.stringify(require('../tests/fixtures/box-possess-routes.json')[0])};
 for(const d of route2){applyState(step(map,state,'URDL'.indexOf(d)));clearRoomMotion();clearBoxMotion();if(state.possession)break;}
 qaAssert(Boolean(state.possession),'Possession not exercised');const owned=await qaExport(),players=JSON.stringify(state.players);openLevel(0);await qaImport(owned);qaAssert(JSON.stringify(state.players)===players,'Import lost possessed player');
 const current=JSON.stringify({active,state,complete});document.querySelector('#intro-progress-clear').click();qaAssert(JSON.stringify({active,state,complete})===current,'Delete cleared retained data');
 const stale=JSON.parse(localStorage.getItem(storageKey));stale.complete=[];localStorage.setItem(storageKey,JSON.stringify(stale));qaAssert(JSON.parse(localStorage.getItem(storageKey)).complete.some(Boolean),'Stale tab erased completion');
 localStorage.removeItem(storageKey);qaAssert(localStorage.getItem(storageKey)!==null,'Protected record removed');qaAssert(localStorage.getItem('unrelated-custom-maps')==='keep','Protection touched unrelated data');
 const emergency=SavePreservation.backup();qaAssert(emergency.data[storageKey]&&emergency.preserved[storageKey].length,'Emergency export missed current save or retained versions');
 window.qaExpectedActive=active;saveProgress();
 SavePreservation.registerProgressRecovery(()=>0);document.querySelector('#save-recovery-restore').click();qaAssert(!document.querySelector('#save-recovery-status').textContent.includes('恢复完成'),'Zero records incorrectly reported successful recovery');
 complete[248]=true;saveProgress();const chooser=document.querySelector('#intro-preset-chapter');qaAssert(chooser.options.length===chapters.length+1,'Chapter preset options missing');
 chooser.value='empty';chooser.dispatchEvent(new Event('change'));qaAssert(document.querySelector('#intro-preset-status').textContent.includes('41'),'Preset preview count wrong');
 document.querySelector('#intro-preset-apply').click();qaAssert(active===41&&complete.slice(0,41).every(Boolean)&&complete[248]&&!complete[41],'Preset failed to preserve records and resume next chapter');
 })()`);
 await send('Page.reload',{},session);await ready();
 await evaluate(hooks);
 await evaluate(`(()=>{
 qaAssert(complete[0]&&complete[5]&&complete[8]&&complete[248]&&active===41,'Protected completions or preset lost on reload');
 const before=JSON.stringify({state,active,complete}),nativeURL=URL.createObjectURL;
 URL.createObjectURL=()=>{throw Error('export failed');};document.querySelector('#intro-progress-delete').click();URL.createObjectURL=nativeURL;
 qaAssert(document.querySelector('#intro-progress-clear').disabled&&JSON.stringify({state,active,complete})===before,'Export failure enabled deletion');
 document.querySelector('#intro-progress-delete').click();qaAssert(!document.querySelector('#intro-progress-confirm').hidden&&document.querySelector('#intro-progress-clear').disabled,'Delete allowed without backup confirmation');
 document.querySelector('#intro-progress-cancel').click();qaAssert(JSON.stringify({state,active,complete})===before,'Cancel deleted progress');
 document.querySelector('#intro-progress-delete').click();const checkbox=document.querySelector('#intro-progress-backup-saved');checkbox.checked=true;checkbox.dispatchEvent(new Event('change'));
 move(0);document.querySelector('#intro-progress-clear').click();qaAssert(complete.some(Boolean),'Changed progress was deleted without re-export');
 document.querySelector('#intro-progress-delete').click();checkbox.checked=true;checkbox.dispatchEvent(new Event('change'));document.querySelector('#intro-progress-clear').click();
 qaAssert(active===0&&!complete.some(Boolean)&&state===map.initial,'Confirmed export-and-delete did not clear progress');
 qaAssert(localStorage.getItem('unrelated-custom-maps')==='keep','Deletion touched unrelated data');
 window.qaDeletedEpoch=Number(localStorage.getItem('sokoban-progress-generation-v1'));qaAssert(qaDeletedEpoch>0,'Deletion epoch missing');
 })()`);
 await send('Page.reload',{},session);await ready();
 const result=await evaluate(`(()=>{if(active!==0||complete.some(Boolean)||state.moves!==0)throw Error('Deleted progress resurrected after reload');document.querySelector('#intro-progress').open=true;document.querySelector('#save-recovery-guide').open=false;document.querySelector('#intro-progress').scrollIntoView({block:'start'});if(document.documentElement.scrollWidth>innerWidth)throw Error('Mobile layout overflow');return{width:innerWidth,checks:['JSON export','backup import','history recovery','chapter preset','export failure retains progress','cancel retains progress','confirmation required','changed progress refuses deletion','export-and-delete','deleted history stays cleared on reload','unrelated data preserved']};})()`);
 await evaluate(hooks);
 const infiniteRoute=require('../tests/fixtures/box-campaign-routes.json').infiniteExit[0].route;
 const infiniteBackup=await evaluate(`(async()=>{
  openLevel(chapters.find(c=>c.id==='infiniteExit').start);const route=${JSON.stringify(infiniteRoute)};
  for(const d of route){applyState(step(map,state,'URDL'.indexOf(d)));clearRoomMotion();clearBoxMotion();if(state.native.cells.length>map.initial.native.cells.length)break;}
  qaAssert(state.native.cells.length>map.initial.native.cells.length,'Dynamic infinite room was not exercised');saveProgress();return await qaExport();
 })()`);
 await send('Page.reload',{},session);await ready();await evaluate(hooks);
 await evaluate(`(async()=>{
  const backup=${JSON.stringify(infiniteBackup)};
  qaAssert(JSON.stringify(state.native)===JSON.stringify(backup.checkpoint.state.native),'Reload lost generated infinite rooms');
  openLevel(0);await qaImport(backup);qaAssert(JSON.stringify(state.native)===JSON.stringify(backup.checkpoint.state.native),'Export/import lost generated infinite rooms');
  const remaining=${JSON.stringify(infiniteRoute.slice(infiniteBackup.checkpoint.state.moves))};
  for(const d of remaining){applyState(step(map,state,'URDL'.indexOf(d)));clearRoomMotion();clearBoxMotion();}
  qaAssert(won(map,state),'Infinite checkpoint could not continue to a win');
 })()`);
 result.checks.push('infinite dynamic-world reload','infinite export/import and continuation');
 const shot=await send('Page.captureScreenshot',{format:'png'},session);fs.writeFileSync(path.join(output,'progress-390.png'),Buffer.from(shot.data,'base64'));fs.writeFileSync(path.join(output,'result.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}finally{clearTimeout(timer);browser.kill();}})().catch(e=>{console.error(e);process.exitCode=1;browser.kill();});
