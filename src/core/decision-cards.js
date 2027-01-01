// Version the deal on the question, not on the player. Existing exams keep the
// exact option indices used by their saved drafts and previous papers.
const DecisionCards=(()=>{
 const hard=m=>m.kind==='p'?m.d>=4.5:m.kind==='q'&&m.r>=2400;
 const modern=a=>a?.flow===31||a?.flow===32||a?.flow===33||a?.flow===34||a?.flow===35;
 function perk(p,e,seed,paper,seat){
    if(Cast.index(p)!==12||p.lab||p.id!=='CHN'||!ContestPool.official(e)||e.side||e.n!=='CMO 冬令营'||e.papers?.length!==2)return '';
    const n=paper*3+seat+1,toss=seedRand(seed^0x33a411ef);
    const trap=[1,2,4,5][Math.floor(toss()*4)],detour=toss()<.80;
    if(n===trap&&detour)return 'detour';
    const odds=[toss(),toss()];
    return (n===3||n===6)&&odds[paper]<.70?'break':''
 }
 function message(a){
    if(!a?.perk)return '';
    return a.perk==='detour'?t('绕个远路 · 留意貌似可行的起点','The Long Way Round · Watch for false starts'):
    t('压轴破局 · 有多种解法时优先给出备选','Endgame · Look for alternative valid approaches')
 }
 const panel=a=>a?.perk?note(esc(message(a)),a.perk==='detour'?'cream':'mint'):'';
 const refreshed=new WeakMap(),updated=new WeakMap(),revised=new WeakMap(),classic=new WeakMap();
 function prepare(source,a){
   if(!modern(a)||registry.get(a.id)?.restoreOnly||registry.get(a.id)?.curated)return source;
   if(a.flow===35)return Study35.apply(registry.get(a.id),prepare(source,{...a,flow:34}));
   // New paired synthetic paths already include their own checkpoints,
   // bilingual proofs and openings. Never run legacy cloze conversions on them.
   if(registry.get(a.id)?.syntheticPack)return source;
   if(a.flow===31&&typeof CardBridge31!=='undefined'){
      const older=CardBridge31.restore(registry.get(a.id),source);
      if(older)return older
   }
   const enriched=a.flow===31?classic:a.flow===33?updated:a.flow===34?refreshed:revised;
   if(enriched.has(source))return enriched.get(source);
   const meta=registry.get(a.id);
   let rec=source;
   // Old saves store option indices. Prepare newer paths only for unopened papers.
   const workshop=a.flow===34?CardFile.table('workshop34',a.id)||CardFile.table('workshop33',a.id):a.flow===33?CardFile.table('workshop33',a.id):null;
   if(workshop){
      rec={...source,open:workshop.open,zh:{...source.zh,...workshop.zh},en:{...source.en,...workshop.en}};
      if(workshop.direct)rec.direct=true
   }else if(a.flow!==31&&typeof ShortOverrides!=='undefined'&&ShortOverrides[a.id]){
      rec={...source,...ShortOverrides[a.id],direct:true,open:undefined}
   }
   else if(meta.direct){rec=ReasonPatterns.objective(source)}
   else if(a.id==='8579fa0771d5f31909')rec=GroupFactors.make(source);
   else if(CardFile.table('reasoned',a.id)){
      const v=CardFile.table('reasoned',a.id);
      rec={...source,open:v.open,zh:{...source.zh,...v.zh},en:{...source.en,...v.en}}
   }else{
      if(typeof HardChoices!=='undefined'&&hard(meta))rec=HardChoices.enrich(meta,clone(source));
      if(typeof ProofCoach!=='undefined')rec=ProofCoach.adapt(rec,meta)
   }
   if(a.flow===33)rec=GeometryChoices.merge(meta,rec);
   if(a.flow===34)rec=GeoStudy.merge(meta,rec);
   enriched.set(source,rec);return rec
 }

 function count(a,truths,foils,seed,isOpening=false){
   const f=a.lens,special=hard(registry.get(a.id)),boost=a.perk==='break',trap=a.perk==='detour';
   const large=special||trap||boost;
   const total=large?(trap?6:boost?5:seedRand(seed^0x73bc204)()<.5?5:6):isOpening?(f.correct===3||f.score<55?4:3):4;
   const size=Math.min(total,truths+foils);
   const wanted=Math.max(1,f.correct+(boost?1:0)-(trap?1:0));
   const ceiling=large?(boost?4:3):isOpening?3:2;
   const good=Math.min(truths,Math.max(1,size-1),Math.max(size-foils,Math.min(ceiling,wanted)));
   return {good,bad:size-good}
 }
 function layout(a,step,rn,j,r,ok,bad){
   const n=count(a,ok.length,bad.length,a.key^(rn+91)*423413^(j+5)*71);
   const yes=[],no=[];
   // If options concern separate assertions, give each shown true statement
   // a plausible competing choice about the same assertion when possible.
   for(const i of ok){
     if(yes.length>=n.good)break;
     const candidate=step.loc?bad.findIndex(x=>step.loc[i]===step.loc[x]):-1;
     if(candidate>=0&&no.length<n.bad)no.push(...bad.splice(candidate,1));
     yes.push(i)
   }
   const ids=shuffle([...yes,...no,...bad.slice(0,n.bad-no.length)],r);
   if(a.trick?.kind==='spark'&&a.trick.route===rn&&a.trick.step===j)return brighten(ids,step,a.key);
   return ids
 }
 function uses(a,step){return modern(a)&&!step.method&&!step.multi&&!step.final&&(step.decision||a.perk||hard(registry.get(a.id)))}
 function feedback(s,x,practicing=false){
   const why=x&&!right(s,x)?x.map(i=>s.feedback?.[i]).filter(Boolean):[];
   return (why.length?'<div class="reasonMiss">'+why.map(math).join('<br>')+'</div>':'')+math(practicing&&s.practiceWhy?s.practiceWhy:s.why)
 }
 return {prepare,modern,layout,uses,perk,panel,count,hard,feedback}
})();
