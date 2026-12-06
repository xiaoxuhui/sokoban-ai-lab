(function(root){
  'use strict';
  // Infinite transfers use exact entry fractions. Repeated rooms alone do not
  // imply an infinite entry: the direction and entry point must also repeat.
  const dirs=[[0,1],[1,0],[0,-1],[-1,0]];
  const gcd=(a,b)=>{a=a<0n?-a:a;while(b){[a,b]=[b,a%b];}return a||1n;};
  function fraction(n,d=1n){n=BigInt(n);d=BigInt(d);const g=gcd(n,d);return[n/g,d/g];}
  const half=()=>[1n,2n], key=p=>p[0]+'/'+p[1];
  const add=(p,n)=>fraction(p[0]+BigInt(n)*p[1],p[1]);
  const divide=(p,n)=>fraction(p[0],p[1]*BigInt(n));
  const multiply=(p,n)=>fraction(p[0]*BigInt(n),p[1]);
  const complement=p=>fraction(p[1]-p[0],p[1]);
  const copyMove=m=>({...m,events:m.events.slice()});
  function hsv(h,s,v){const t=h*6,c=v*s,x=c*(1-Math.abs(t%2-1)),m=v-c,r=t<1?[c,x,0]:t<2?[x,c,0]:t<3?[0,c,x]:t<4?[0,x,c]:t<5?[x,0,c]:[c,0,x];return '#'+r.map(n=>Math.round((n+m)*255).toString(16).padStart(2,'0')).join('');}
  function parse(source){
    const cells=[],players=[],goals=[],stack=[],entries=[];
    const space=()=>{const id=cells.length;cells.push({id,type:'block',parent:-1,x:0,y:0,no:Math.max(-1,...cells.filter(c=>c.type==='block').map(c=>c.no))+1,width:7,height:7,color:'#808080',filled:false,space:true,flip:false,possessable:false});return id;};
    for(const line of source.split(/\r?\n/)){
      const p=line.trim().split(/\s+/),type=p[0];if(!['Block','Ref','Wall','Floor'].includes(type))continue;
      const depth=line.match(/^\t*/)[0].length;stack.length=depth;
      const parent=stack.at(-1)??-1,id=cells.length,n=i=>Number(p[i]);let cell,order;
      if(type==='Block'){
        const floating=n(15)===1,host=floating?space():parent;
        cell={id:cells.length,type:'block',parent:host,x:floating?3:n(1),y:floating?3:n(2),no:n(3),width:n(4),height:n(5),color:hsv(n(6),n(7),n(8)),filled:n(10)===1,space:false,possessable:n(12)===1,flip:n(14)===1};
        if(n(11))order=n(13);stack.push(cell.id);
      }else if(type==='Ref'){
        const floating=n(14)===1,host=floating?space():parent;
        cell={id:cells.length,type:'ref',parent:host,x:floating?3:n(1),y:floating?3:n(2),target:n(3),exit:n(4)===1&&n(5)!==1,infExit:n(5)===1?n(6):null,possessable:n(11)===1,flip:n(13)===1};
        if(n(7))entries.push({target:n(3),source:n(9),degree:n(8)});
        if(n(10))order=n(12);
      }else if(type==='Wall'){
        cell={id,type:'wall',parent,x:n(1),y:n(2),possessable:n(4)===1,flip:false};if(n(3))order=n(5);
      }else{if(p[3]==='Button'||p[3]==='PlayerButton')goals.push({parent,x:n(1),y:n(2),player:p[3]==='PlayerButton'});continue;}
      cells.push(cell);if(order!==undefined)players.push([order,cell.id]);
    }
    for(const e of entries){const block=cells.find(c=>c.type==='block'&&!c.space&&c.no===e.target);if(!block)throw Error('无限入口绑定不存在');block.infEnter=[e.source,e.degree];}
    return {cells,players:players.sort((a,b)=>a[0]-b[0]).map(p=>p[1]),goals};
  }
  function exitFor(cells,block){return block.space?null:cells.find(c=>c.type==='ref'&&c.exit&&c.target===block.no)??(block.parent>=0?block:null);}
  function worldStep(world,direction){
    const cells=world.cells.slice(),players=world.players.slice(),allEvents=[];let changed=false,pushed=false;
    const blockByNo=no=>cells.find(c=>c.type==='block'&&!c.space&&c.no===no);
    function addSpace(){const id=cells.length;cells.push({id,type:'block',parent:-1,x:0,y:0,no:Math.max(-1,...cells.filter(c=>c.type==='block').map(c=>c.no))+1,width:7,height:7,color:'#808080',filled:false,space:true,possessable:false,flip:false});return id;}
    function infiniteExit(no,degree){let ref=cells.find(c=>c.type==='ref'&&c.target===no&&c.infExit===degree);if(ref)return ref;const parent=addSpace();ref={id:cells.length,type:'ref',parent,x:3,y:3,target:no,exit:false,infExit:degree,possessable:false,flip:false};cells.push(ref);return ref;}
    function infiniteEnter(no,degree){let block=cells.find(c=>c.type==='block'&&c.infEnter?.[0]===no&&c.infEnter[1]===degree);if(block)return block;const parent=addSpace();block={id:cells.length,type:'block',parent,x:3,y:3,no:Math.max(-1,...cells.filter(c=>c.type==='block').map(c=>c.no))+1,width:5,height:5,color:blockByNo(no).color,filled:false,space:false,possessable:false,flip:false,infEnter:[no,degree]};cells.push(block);return block;}
    for(let playerIndex=0;playerIndex<players.length;playerIndex++){
      const player=players[playerIndex],stack=[],cacheStack=[];let moveIndex=0,cache={exit:[],enter:[]};
      function remember(kind,state){const list=cache[kind],i=list.findIndex(s=>s.no===state.no&&s.dir===state.dir&&(kind==='exit'||key(s.point)===key(state.point)));if(i<0){list.push(state);return null;}list.length=i+1;return list[i];}
      function pop(){stack.pop();cache=cacheStack.pop();}
      function tryMove(id,dir){
        const cycle=stack.findIndex(m=>m.id===id);
        if(cycle>=0){if(cycle>=moveIndex&&stack[cycle].dir===dir){moveIndex=cycle;return true;}return false;}
        const c=cells[id],m={id,parent:c.parent,x:c.x,y:c.y,dir,flip:c.flip,events:[]};
        stack.push(m);cacheStack.push(cache);cache={exit:[],enter:[]};
        if(c.parent>=0&&tryExit(m,half()))return true;
        pop();return false;
      }
      function tryExit(original,point){
        const m=copyMove(original),[dx,dy]=dirs[m.dir];m.x+=dx;m.y+=dy;
        const block=cells[m.parent];
        if(m.x>=0&&m.y>=0&&m.x<block.width&&m.y<block.height)return interactAt(m,point);
        let exit=exitFor(cells,block);if(!exit)return false;
        point=divide(add(point,dx?m.y:m.x),dx?block.height:block.width);
        const no=exit.type==='block'?exit.no:exit.target;
        const repeated=remember('exit',{no,dir:m.dir,point,degree:0,flip:m.flip});
        if(repeated){exit=infiniteExit(no,repeated.degree++);point=repeated.point;m.flip=repeated.flip;}
        m.events.push({direction:'out',owner:exit.id,room:block.id,host:[exit.parent,exit.x,exit.y],flipped:exit.flip,infinite:Boolean(repeated)});
        if(exit.flip){if(dx)m.dir^=2;else point=complement(point);m.flip=!m.flip;}
        m.parent=exit.parent;m.x=exit.x;m.y=exit.y;
        return tryExit(m,point);
      }
      function update(m){Object.assign(stack.at(-1),{parent:m.parent,x:m.x,y:m.y,flip:m.flip,events:m.events});}
      function interactAt(m,point){const target=cells.find(c=>c.parent===m.parent&&c.x===m.x&&c.y===m.y);if(!target){update(m);return true;}return interact(m,target,point);}
      function enter(original,target,point){
        if(target.type==='wall'||cells[target.parent]?.space||target.infExit!=null)return false;
        let block=target.type==='block'?target:blockByNo(target.target);if(!block||block.filled)return false;
        const m=copyMove(original);
        if(target.flip){if(m.dir%2)m.dir^=2;else point=complement(point);}
        const repeated=remember('enter',{no:block.no,dir:m.dir,point,degree:0,flip:m.flip});
        if(repeated){block=infiniteEnter(repeated.no,repeated.degree++);point=half();repeated.point=half();m.flip=repeated.flip;}
        else if(target.flip)m.flip=!m.flip;
        const scaled=multiply(point,m.dir%2?block.height:block.width),coord=Number(scaled[0]/scaled[1]);
        point=add(scaled,-coord);
        m.parent=block.id;m.x=m.dir===1?0:m.dir===3?block.width-1:coord;m.y=m.dir===0?0:m.dir===2?block.height-1:coord;
        m.events.push({direction:'in',owner:target.id,room:block.id,host:[target.parent,target.x,target.y],flipped:target.flip,infinite:Boolean(repeated)});
        return interactAt(m,point);
      }
      function interact(m,target,point){
        update(m);
        if(target.type==='wall'){
          const cycle=stack.findIndex(s=>s.id===target.id);
          if(cycle>=moveIndex&&cycle>=0&&stack[cycle].dir===m.dir){moveIndex=cycle;return true;}
        }else if(tryMove(target.id,m.dir))return true;
        if(!stack.slice(moveIndex).some(s=>s.id===target.id)&&enter(m,target,point))return true;
        if(target.type!=='wall'&&!stack.some(s=>s.id===target.id)){
          update(m);
          const eaten={id:target.id,parent:target.parent,x:target.x,y:target.y,dir:m.dir^2,flip:target.flip,events:[]};
          stack.push(eaten);cacheStack.push(cache);cache={exit:[],enter:[]};
          if(m.flip!==cells[m.id].flip){if(eaten.dir%2)eaten.dir^=2;eaten.flip=!eaten.flip;}
          if(enter(eaten,cells[m.id],half()))return true;pop();
        }
        if(m.id===player&&target.possessable&&!players.includes(target.id)){players[playerIndex]=target.id;moveIndex=stack.length;return true;}
        return false;
      }
      if(tryMove(player,direction)){
        const moves=stack.slice(moveIndex);changed=changed||players[playerIndex]!==player||moves.some(m=>{const c=cells[m.id];return c.parent!==m.parent||c.x!==m.x||c.y!==m.y||c.flip!==m.flip;});
        for(const m of moves){const c=cells[m.id];pushed=pushed||(m.id!==player&&(c.parent!==m.parent||c.x!==m.x||c.y!==m.y));cells[m.id]={...c,parent:m.parent,x:m.x,y:m.y,flip:m.flip};allEvents.push(...m.events.map(e=>({...e,entity:m.id})));}
      }
    }
    return {world:{cells,players,goals:world.goals},changed,pushed,events:allEvents};
  }
  function sync(map,state){
    if(map._nativeState===state)return;map._nativeState=state;
    const displayColor=color=>map.displayPalette[color]??color;
    const world=state.native,cells=world.cells,blocks=cells.filter(c=>c.type==='block'&&!c.filled);
    const roomIds=new Map(blocks.map((c,i)=>[c.id,i]));
    const renderable=c=>c.parent>=0&&(c.type!=='wall'||c.possessable||world.players.includes(c.id));
    const ids=[...map.nativeEntityIds,...cells.filter(c=>renderable(c)&&!map.nativeEntityIds.includes(c.id)).map(c=>c.id)];
    const entityIds=new Map(ids.map((id,i)=>[id,i]));
    const position=c=>[roomIds.get(c.parent),c.x,cells[c.parent].height-1-c.y];
    const blockByNo=no=>cells.find(c=>c.type==='block'&&!c.space&&c.no===no);
    map.rooms=blocks.map(c=>{
      const tiles=Array(c.width*c.height).fill(' ');
      for(const wall of cells)if(wall.type==='wall'&&wall.parent===c.id&&!entityIds.has(wall.id))tiles[(c.height-1-wall.y)*c.width+wall.x]='#';
      const exit=exitFor(cells,c),owner=exit?entityIds.get(exit.id)??-1:-1;
      return {name:c.id===map.nativeRoot?'root':c.space?'空间 '+c.id:c.infEnter?'ε'+(c.infEnter[1]||'')+' '+c.no:'箱 '+c.no,nativeId:c.id,width:c.width,height:c.height,tiles:tiles.join(''),owner,color:c.space?c.color:displayColor(c.color),void:c.space,infiniteEnter:c.infEnter};
    });
    map.inside=ids.map(id=>{const c=cells[id],b=c.type==='block'?c:c.type==='ref'?blockByNo(c.target):null;return b&&!b.filled?roomIds.get(b.id):-1;});
    map.clones=ids.map(id=>cells[id].type==='ref'&&!cells[id].exit&&cells[id].infExit==null);
    map.infiniteExits=ids.map(id=>cells[id].type==='ref'?cells[id].infExit:null);
    map.infiniteEnters=ids.map(id=>{const c=cells[id],block=c.type==='block'?c:c.type==='ref'?blockByNo(c.target):null;return block?.infEnter??null;});
    map.flipped=ids.map(id=>Boolean(cells[id].flip));map.walls=ids.map(id=>cells[id].type==='wall');map.possessable=ids.map(id=>Boolean(cells[id].possessable));
    map.pieceColors=ids.map(id=>{const c=cells[id],b=c.type==='ref'?blockByNo(c.target):c;return displayColor(b.color??map.rooms[roomIds.get(c.parent)].color);});
    map.players=map.initialPlayers.map(id=>entityIds.get(id));
    map.goals=world.goals.filter(g=>!g.player).map(position);map.finishes=world.goals.filter(g=>g.player).map(position);map.finish=map.finishes[0];
    map._nativeIds={roomIds,entityIds,ids,position};
  }
  function project(map,native,moves,pushes,events=[]){
    const state={native,moves,pushes,positions:[],flipped:[],players:[]};sync(map,state);
    const {ids,entityIds,roomIds,position}=map._nativeIds;
    state.positions=ids.map(id=>position(native.cells[id]));state.flipped=ids.map(id=>Boolean(native.cells[id].flip));state.players=native.players.map(id=>entityIds.get(id));state.activePlayer=state.players[0];
    const convert=e=>({...e,entity:entityIds.get(e.entity),owner:entityIds.get(e.owner),room:roomIds.get(e.room),host:position({parent:e.host[0],x:e.host[1],y:e.host[2]})});
    state.crossings=events.filter(e=>e.entity===native.players[0]).map(convert);
    state.transfers=events.filter(e=>e.entity!==native.players[0]).map(convert);
    return state;
  }
  function compile(level){
    const native=parse(level.native),primary=native.players[0];if(primary===undefined)throw Error('无限关卡缺少玩家');
    const nativeEntityIds=[primary,...native.cells.filter(c=>c.id!==primary&&c.parent>=0&&(c.type!=='wall'||c.possessable||native.players.includes(c.id))).map(c=>c.id)];
    const map={nativeSource:level.native,displayPalette:level.displayPalette??{},nativeRoot:native.cells.find(c=>c.type==='block'&&!c.space&&c.parent<0).id,nativeEntityIds,initialPlayers:native.players.slice(),eat:true,allowCycles:true,transfer:true,portalConversion:false,compressedRooms:Boolean(level.compressedRooms),possessionEnabled:true,playerColor:level.playerColor??'#b3006b',possessColor:null,conversionReason:'无限空间与多重无限层级目前只能在套箱模式游玩。'};
    map.initial=project(map,native,0,0);return map;
  }
  function step(map,state,direction){if(!dirs[direction])return state;const result=worldStep(state.native,direction);if(!result.changed){sync(map,state);return state;}return project(map,result.world,state.moves+1,state.pushes+Number(result.pushed),result.events);}
  function restore(map,saved){
    const fail=()=>{throw Error('备份中的无限空间局面无效，未导入。');};
    const native=saved?.native,base=map.initial.native;
    if(!native||!Array.isArray(native.cells)||native.cells.length<base.cells.length||native.cells.length>base.cells.length+4096||!Array.isArray(native.players)||native.players.length!==base.players.length||new Set(native.players).size!==native.players.length||!Number.isSafeInteger(saved.moves)||saved.moves<0||!Number.isSafeInteger(saved.pushes)||saved.pushes<0)fail();
    const attrs=c=>JSON.stringify(Object.fromEntries(Object.entries(c).filter(([k])=>!['parent','x','y','flip'].includes(k)).sort(([a],[b])=>a.localeCompare(b))));
    for(const [id,c]of native.cells.entries()){
      if(!c||c.id!==id||!['block','ref','wall'].includes(c.type)||![c.parent,c.x,c.y].every(Number.isSafeInteger)||typeof c.flip!=='boolean')fail();
      if(id<base.cells.length){if(attrs(c)!==attrs(base.cells[id]))fail();if(c.type==='wall'&&!c.possessable&&!base.players.includes(id)&&['parent','x','y'].some(k=>c[k]!==base.cells[id][k]))fail();}
      else if(c.type==='block'){
        if(c.filled||c.possessable||!/^#[0-9a-f]{6}$/.test(c.color)||!Number.isSafeInteger(c.no))fail();
        if(c.space){if(c.width!==7||c.height!==7||c.parent!==-1||c.x!==0||c.y!==0)fail();}
        else if(c.width!==5||c.height!==5||!Array.isArray(c.infEnter)||c.infEnter.length!==2||!c.infEnter.every(n=>Number.isSafeInteger(n)&&n>=0))fail();
      }else if(c.type!=='ref'||c.exit||c.possessable||!Number.isSafeInteger(c.infExit)||c.infExit<0)fail();
      if(c.parent>=0){const parent=native.cells[c.parent];if(parent?.type!=='block'||parent.filled||c.x<0||c.y<0||c.x>=parent.width||c.y>=parent.height)fail();}
      else if(!c.space&&id!==map.nativeRoot)fail();
      if(c.type==='ref'&&!native.cells.some(b=>b.type==='block'&&!b.space&&b.no===c.target))fail();
    }
    const positions=native.cells.filter(c=>c.parent>=0).map(c=>[c.parent,c.x,c.y].join());if(new Set(positions).size!==positions.length)fail();
    if(native.players.some(id=>!Number.isInteger(id)||!native.cells[id]||(!base.players.includes(id)&&!native.cells[id].possessable)))fail();
    const restored=project(map,{cells:native.cells,players:native.players,goals:base.goals},saved.moves,saved.pushes);
    if(JSON.stringify(restored.positions)!==JSON.stringify(saved.positions)||JSON.stringify(restored.flipped)!==JSON.stringify(saved.flipped)||JSON.stringify(restored.players)!==JSON.stringify(saved.players)||restored.activePlayer!==saved.activePlayer){sync(map,map.initial);fail();}
    return JSON.stringify(restored.native)===JSON.stringify(base)&&saved.moves===0&&saved.pushes===0?map.initial:restored;
  }
  const api={compile,step,sync,parse,worldStep,project,restore};
  if(typeof module==='object')module.exports=api;else root.BoxInfinite=api;
})(globalThis);
