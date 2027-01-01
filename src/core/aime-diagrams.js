// AIME has two clocks but a single five-question subject mix.
function planAimeDiagrams(c,e,plan,history,used,rng){
 if(!e||e.drill||e.practice||e.revisit||!/^AIME\b/.test(e.n)||e.papers?.length!==2||
    plan?.length!==2||plan[0]?.items?.length!==3||plan[1]?.items?.length!==2)return null;
 const slots=[],maps=[new Map(),new Map()];
 for(let p=0;p<2;p++){
  const original=parsePaper(e.papers[p]).items;
  for(const [index,item] of plan[p].items.entries()){
   const seat=item.seat;
   if(item.kind!=='q'||!Number.isInteger(seat)||original[seat]?.kind!=='q')return null;
   const profile=seatProfile(c,e,p,seat);
   if(profile.code!=='AIME'||profile.sub)return null;
   const samples=profile.subjects||[];
   const chance=samples.length?samples.filter(k=>k==='G').length/samples.length:0;
   if(chance)slots.push({p,index,seat,profile,chance});
  }
 }
 // A uniform random starting fraction gives each slot its historical chance.
 // The event total rounds either up or down from the sum of all five chances.
 const selected=[],rest=[];
 let carry=rng();
 for(const slot of shuffle(slots,rng)){
  carry+=slot.chance;
  if(carry>=1){carry--;selected.push(slot)}
  else rest.push(slot);
 }
 const quota=selected.length;
 if(!quota)return maps;
 const past=new Set(history||[]),prior=typeof localDeck==='function'?localDeck():new Set();
 for(const s of slots){
  const scope=scopeAt(c,e,s.p,s.seat),v=s.profile;
  s.pool=ContestPool.diagrams(diagramPool.filter(m=>!past.has(m.id)&&!used?.has(m.id)&&
    Math.abs(m.r-v.target)<=245&&inBounds(m,scope,c,v.kind,false)&&formOK(m,v)),v,past)
   .map(m=>({m,cost:Math.abs(m.r-v.target)/245-rng()*1.35+(prior.has(m.id)?2:0)-(m.series===v.code ? .45 : 0)}))
   .sort((a,b)=>a.cost-b.cost).map(x=>x.m);
 }
 // Harder slots can have only one eligible diagram. Preserve them by moving
 // an earlier reservation to a different eligible question if necessary.
 const claimed=new Map();
 function allocate(slot,visited){
  for(const m of slot.pool){
   if(visited.has(m.id))continue;
   visited.add(m.id);
   const earlier=claimed.get(m.id);
   if(!earlier||allocate(earlier.slot,visited)){
    claimed.set(m.id,{slot,m});return true
   }
  }
  return false
 }
 selected.sort((a,b)=>a.pool.length-b.pool.length);
 for(const slot of selected)allocate(slot,new Set());
 if(claimed.size<quota){
  for(const slot of rest)slot.priority=Math.log(Math.max(1e-9,rng()))/slot.chance;
  rest.sort((a,b)=>b.priority-a.priority);
  for(const slot of rest){
   if(claimed.size>=quota)break;
   allocate(slot,new Set())
  }
 }
 for(const {slot,m} of claimed.values())maps[slot.p].set(slot.index,m);
 return maps
}
