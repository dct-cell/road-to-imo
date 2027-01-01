
const memoryKey=()=>STORE+':seen:'+INFO.fp;
let priorSelections=null;
function localDeck(){
 if(priorSelections)return priorSelections;
 let v=[];try{v=JSON.parse(readLocal(memoryKey())||readLocal(STORE+':seen:32e9ec485176')||readLocal(STORE+':seen:4b76bdab245c')||readLocal(STORE+':seen:fcc1e3b53d83')||readLocal(STORE+':seen:0e9103e96dee')||(INFO.bridge&&readLocal(STORE+':seen:'+INFO.bridge))||'[]')}catch{}
 priorSelections=new Set(Array.isArray(v)?v.filter(k=>registry.has(k)).slice(-1800):[]);
 return priorSelections
}
function recordHand(items){
 const seen=localDeck();
 for(let x of items){seen.delete(x.id);seen.add(x.id)}
 if(seen.size>1800)priorSelections=new Set([...seen].slice(-1800));
 storeLocal(memoryKey(),JSON.stringify([...priorSelections]))
}
function drillPool(p,kind,topic=''){
 let e={practice:true,drill:true,train:true,level:clamp(Math.floor(p.grade/3),1,4),n:'专题训练',m:1,sub:p.subject,papers:['60|1'+kind+'7']};
 let scope=scopeAt(p,e,0,0);
 return candidates(p,e,{kind},scope).filter(x=>x.sub===p.subject&&(!topic||x.tags.includes(topic)))
}


function varyActivity(pool,seen=[],inPaper=[]){
 if(pool.length<=1||!pool.some(a=>a.clan))return pool;
 const trim=new Set([...inPaper].map(k=>registry.get(k)?.clan).filter(Boolean));
 let choices=pool.filter(x=>!trim.has(x.clan));if(!choices.length)choices=pool;
 let families=[...seen].slice(-14).reverse().map(k=>registry.get(k)?.clan).filter(Boolean);
 for(let length of [7,3,1]){
  const window=new Set(families.slice(0,length));
  const fresh=choices.filter(v=>!window.has(v.clan));if(fresh.length)return fresh
 }
 return choices
}
