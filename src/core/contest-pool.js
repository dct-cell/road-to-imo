// Selection restrictions apply to new contests only. Keep old IDs readable.
const ContestPool=(()=>{
 const official=e=>!e.practice&&!e.drill&&!e.revisit;
 const original=x=>x.year>=2000&&!x.mock;
 const exam=x=>!x.practiceOnly&&x.year>0&&x.group!=='young'&&!['Elements','MathWorld'].includes(x.series)&&!x.archive&&!x.curated;
 function match(x,profile,strict=false){
   const s=profile.code,n=profile.slot;
   const also=(typeof EXTRA_SLOTS!=='undefined'&&EXTRA_SLOTS[x.id])||[];
   if(s==='CML_REG'&&profile.stageKey&&x.stageKey&&x.stageKey!==profile.stageKey)return false;
   if(!strict)return x.series===s||also.some(([series])=>series===s);
   const seat=v=>s==='COMC'&&/^[ABC]\d+$/.test(v)?Number(v.slice(1))+(v[0]==='B'?4:0):Number(v);
   // Prefer documented ordinal slots over a source's bank-internal printed number.
   const mapped=also.filter(([series])=>series===s);
   if(mapped.length)return mapped.some(([,slot])=>seat(slot)===n);
   return x.series===s&&seat(s==='COMC'&&x.slot!=null?x.slot:x.num)===n;
 }
 function prefer(list,profile,history){
   if(!list.length||!profile?.code)return list;
   const real=list.filter(original);
   if(!real.length)return list;
   const native=real.filter(x=>match(x,profile));
   if(!native.length)return real;
// In seatEngine.profile, append stageKey:z.key to the non-school return value.
// Load the short-card ID map as STAGE_TARGETS in the game's DATA.
// In ContestPool.prefer place this block before the existing const fit line.
if(profile.stageKey?.startsWith('p:'+profile.code+'/')&&typeof STAGE_TARGETS!=='undefined'){
 const sameStageAndNumber=native.filter(x=>!history.has(x.id)&&STAGE_TARGETS[x.id]?.includes(profile.stageKey)&&match(x,profile,true));
 if(sameStageAndNumber.length)return sameStageAndNumber;
}

   const fit=native.filter(x=>match(x,profile,true));
   const fresh=fit.filter(x=>!history.has(x.id));
   if(fresh.length)return fresh;
   const remaining=native.filter(x=>!history.has(x.id));
   if(remaining.length)return remaining;
   if(['CML_REG','CML1','CML2','IMO','MPfG','MPfGO','AMC10','AMC12','AMC8','AIME'].includes(profile.code))return fit.length?fit:native;
   return real.some(x=>!history.has(x.id))?real:native
 }
 // 先照原来的规则选，再从里面挑提问具体的题。这一题号没有，就用同一赛事别的题号，都没有才用笼统的。
 function choose(list,profile,history){
   const first=prefer(list,profile,history),clear=first.filter(x=>!x.filler);
   if(clear.length)return clear;
   const own=list.filter(x=>original(x)&&match(x,profile)&&!x.filler&&!history.has(x.id));
   return own.length?own:first
 }
 function diagrams(list,profile,history){
   return prefer(list.filter(x=>exam(x)&&!history.has(x.id)),profile,history)
 }
 return {official,exam,original,prefer,choose,match,diagrams}
})();
