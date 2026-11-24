'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const script=fs.readFileSync(__dirname+'/../dist/save-preservation.js','utf8'),key='sokoban-lab-box-intro-v1',archiveKey='sokoban-lab-preserved-saves-v1';
const record=complete=>JSON.stringify({revision:7,active:0,complete});
function browser(seed){
 class Storage{constructor(seed={}){this.data=new Map(Object.entries(seed));}get length(){return this.data.size;}key(i){return [...this.data.keys()][i]??null;}getItem(k){return this.data.get(k)??null;}setItem(k,v){if(this.fail)throw Error('quota');this.data.set(String(k),String(v));}removeItem(k){this.data.delete(k);}clear(){this.data.clear();}}
 const storage=new Storage(seed),timers=[],downloads=[];
 const node=()=>({style:{},append(){},prepend(){},setAttribute(){},addEventListener(){},click(){},remove(){}});
 const context=vm.createContext({Storage,localStorage:storage,sessionStorage:new Storage(),document:{body:node(),querySelector:()=>node(),createElement:node},Blob,URL:{createObjectURL:b=>{downloads.push(b);return'blob:test';},revokeObjectURL(){}},setTimeout:fn=>timers.push(fn)});
 vm.runInContext('window=globalThis;',context);vm.runInContext(script,context);return{storage,timers,downloads,context};
}
test('Existing saves are retained before initialization, exported, and protected against stale writes and deletion',async()=>{
 const old=record([true,false,true]),map='{"levels":[{"name":"my map","code":"custom"}]}',b=browser({[key]:old,'sokoban-lab-levels-v1':map});
 assert.equal(b.storage.getItem(key),old);assert.ok(JSON.parse(b.storage.getItem(archiveKey)).items[key].includes(old));
 b.storage.setItem(key,record([false,true]));assert.deepEqual(JSON.parse(b.storage.getItem(key)).complete,[true,true,true]);
 b.storage.removeItem(key);b.storage.clear();assert.ok(b.storage.getItem(key));assert.equal(b.storage.getItem('sokoban-lab-levels-v1'),map);
 b.timers.shift()();const backup=JSON.parse(await b.downloads[0].text());assert.equal(backup.data['sokoban-lab-levels-v1'],map);assert.equal(backup.kind,'sokoban-lab-emergency-backup');assert.deepEqual(JSON.parse(backup.data[key]).complete,[true,true,true]);
});
test('Missing primary records recover from retained copies and completion sets are merged',()=>{
 const b=browser({[archiveKey]:JSON.stringify({version:1,items:{[key]:[record([true]),record([false,true])],'sokoban-lab-levels-v1':['old map','new map']}})});
 assert.deepEqual(JSON.parse(b.storage.getItem(key)).complete,[true,true]);assert.equal(b.storage.getItem('sokoban-lab-levels-v1'),'new map');
});
test('Archiving failure retains the original instead of overwriting it',()=>{
 const b=browser({'sokoban-lab-levels-v1':'original'});b.storage.fail=true;
 assert.throws(()=>b.storage.setItem('sokoban-lab-levels-v1','replacement'));assert.equal(b.storage.getItem('sokoban-lab-levels-v1'),'original');
});

test('Deletion needs an export ticket, refuses changed progress and leaves other saves intact',()=>{
 const b=browser({[key]:record([true]),'sokoban-lab-levels-v1':'my maps'}),api=b.context.SavePreservation;
 assert.throws(()=>api.deleteExportedProgress({}));assert.ok(JSON.parse(b.storage.getItem(key)).complete[0]);
 const expired=api.prepareProgressDeletion();b.storage.setItem(key,record([true,true]));assert.throws(()=>api.deleteExportedProgress(expired.ticket));
 const exported=api.prepareProgressDeletion();assert.ok(JSON.parse(exported.backup.data[key]).complete[1]);
 const epoch=api.deleteExportedProgress(exported.ticket);assert.equal(epoch,1);assert.equal(JSON.parse(b.storage.getItem(key)).complete.length,0);
 assert.equal(b.storage.getItem('sokoban-lab-levels-v1'),'my maps');assert.equal(JSON.parse(b.storage.getItem(archiveKey)).items[key],undefined);
 b.storage.setItem(key,record([true,true]));assert.equal(JSON.parse(b.storage.getItem(key)).complete.length,0,'A stale page must not resurrect deleted progress');
 const fresh=browser(Object.fromEntries(b.storage.data));assert.equal(JSON.parse(fresh.storage.getItem(key)).complete.length,0,'Reload must not auto-restore deleted history');
 assert.throws(()=>api.deleteExportedProgress(exported.ticket));
});
