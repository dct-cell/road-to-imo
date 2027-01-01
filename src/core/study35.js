// Issued papers keep their flow. A new block describes only the changed
// fields of its source lessons, in the same catalogue order as PACKS.
// No text from a save is interpreted as a correction or a new answer key.
const Study35=(()=>{
 const active=true,applied=new WeakMap();
 function apply(meta,base){
   if(!active||!meta||meta.restoreOnly)return base;
   if(applied.has(base))return applied.get(base);
   const patch=CardFile.study(meta.b)?.[meta.j];
   if(patch==null)return base;
   if(patch.id!==meta.id||base.id!==meta.id)throw Error('Wrong study block');
   const value={...base};
   // A few legacy cards have an undefined open property before serialization.
   // Match the persisted order when inserting their first actual opener.
   if(base.open===undefined)delete value.open;
   if(patch.open)value.open=patch.open;
   for(const k of ['zh','en']){
     const part=patch[k]||{};
     value[k]={...base[k],...part};
     // Reuse the original final answer and keypad without regenerating any digits.
     if(part.routes&&meta.kind==='q')value[k].routes=part.routes.map(r=>{
       const last=r.steps.at(-1);
       if(last?.answerFrom==null)return r;
       const tail=base[k].routes[last.answerFrom]?.steps.at(-1);
       if(!tail?.final)throw Error('Unknown final answer');
       return {...r,steps:[...r.steps.slice(0,-1),tail]}
     })
   }
   applied.set(base,value);
   return value
 }
 function arrange(a,card,pool,count){
   GeoStudy.prioritize(pool,card,count);
   if(count<=1||pool.length<2)return;
   // Prefer different lines of reasoning before showing another valid
   // starting observation for an already represented solution.
   const represented=new Set();
   for(let j=0;j<count;j++){
     if(represented.has(pool[j].i)){
       const k=pool.findIndex((v,n)=>n>j&&!represented.has(v.i));
       if(k>=0)[pool[j],pool[k]]=[pool[k],pool[j]]
     }
     represented.add(pool[j].i)
   }
 }
 function review(a,q){
   const list=[],seen=new Set();
   const order=numbers(q.routes.length).sort((i,j)=>Number(j===a.path)-Number(i===a.path)||Number(!!a.answers[j]?.length)-Number(!!a.answers[i]?.length));
   for(const i of order){
     const r=q.routes[i];
     if(r.dead&&!a.answers[i]?.length)continue;
     const key=r.original??i;
     if(!seen.has(key)||a.answers[i]?.length||i===a.path)list.push({r,i});
     if(!r.dead)seen.add(key)
   }
   if(q.solutions)for(let j=0;j<q.solutions.length;j++)if(!seen.has(j))list.push({r:q.solutions[j],i:-2-j});
   return list
 }
 return {active,apply,arrange,review}
})();
