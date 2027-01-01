/* road-card-pending-v1 */


if(typeof PRIZE_TOPICS!=='undefined')for(const m of CATALOG){
 const t=PRIZE_TOPICS[m.id];if(t)Object.assign(m,{sub:t.sub,tags:t.tags,min:t.min,series:'MPfG'});
 if(m.series==='Math Prize Olympiad')m.series='MPfGO'
}
const registry=new Map(CATALOG.map(row=>[row.id,row])),visited=new Map(),inflight=new Map();
// Retired questions are reachable solely by IDs already present in an old save.
const archiveBase=PACK_COUNT;
if(typeof ARCHIVE31!=='undefined')for(const item of ARCHIVE31.index){
 if(registry.has(item.id))continue;
 registry.set(item.id,{...item,b:archiveBase+item.b,archive:true,restoreOnly:true})
}
async function unpack(ix){
 if(visited.has(ix))return visited.get(ix);
 if(inflight.has(ix))return inflight.get(ix);
 const task=(async()=>{
  const bytes=Files.bytes(ix);let items;
  if(typeof DecompressionStream==='function'){
   let stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
   items=JSON.parse(await new Response(stream).text())
  }else{items=JSON.parse(new TextDecoder().decode(fflate.gunzipSync(bytes)))}
  if(!Array.isArray(items))throw Error('Invalid lesson block');
  visited.set(ix,items);
  if(visited.size>16)visited.delete(visited.keys().next().value);
  return items
 })();
 inflight.set(ix,task);try{return await task}finally{inflight.delete(ix)}
}
async function lesson(id){let meta=registry.get(id);if(!meta)throw Error(t('本版本找不到这道题。','This question is not available in this version.'));await Files.hold([id]);const item=(await unpack(meta.b))[meta.j];if(item?.id!==id)throw Object.assign(Error(t('题目对不上，请刷新页面。','This problem does not match. Please refresh.')),{kind:'stale'});return prepareText(item,meta)}
let activeCards=new Map(),paperDraft=[],renderWait=0;
function clearPendingCards(a){
 if(a.pendingCards){
  delete a.pendingCards[a.path];
  if(!Object.keys(a.pendingCards).length)delete a.pendingCards;
 }
 paperDraft=[];
}
function keepPendingCards(a){
 if(!paperDraft.length){clearPendingCards(a);return}
 (a.pendingCards??={})[a.path]={step:written(a).length,values:[...paperDraft]};
}
function restorePendingCards(){
 paperDraft=[];
 if(game?.phase!=='exam'||!game.ex||currentPaper().closed)return;
 const a=currentQ();
 if(!a||a.path<0||a.writing)return;
 const kept=a.pendingCards?.[a.path];
 if(kept&&kept.step===written(a).length)paperDraft=[...kept.values];
}
function pendingCardsWarning(b){
 const items=[];
 for(const [j,q] of b.qs.entries())for(const [path,pick] of Object.entries(q.pendingCards||{})){
  const label=currentText(q)?.routes?.[+path]?.move?letterFor(q,+path):String(+path+1);
  items.push(t('第 '+(j+1)+' 题 · 路线 '+label+' · 第 '+(pick.step+1)+' 步','Problem '+(j+1)+' · Route '+label+' · Step '+(pick.step+1)));
 }
 if(!items.length)return '';
 return note(t('还有未确认的选择。交卷会丢弃这些选择，只按当前路线中已确认的步骤计分。','You have unconfirmed choices. Submitting discards them. Only confirmed steps on each selected route count.')+'<br>'+items.map(x=>esc(x)).join('<br>'),'cream');
}

const currentPaper=()=>game.ex.papers[game.ex.pi], currentQ=()=>currentPaper().qs[currentPaper().focus],
 currentRecord=a=>activeCards.get(a.id),currentText=a=>currentRecord(a)?.[lang()],currentMeta=a=>registry.get(a.id);
async function hydrate(){
 if(!game?.ex)return;const loadVersion=++renderWait,keys=currentPaper().qs,cards=new Map();
 await Promise.all(keys.map(async q=>cards.set(q.id,adaptLesson(await lesson(q.id),q))));
 if(renderWait===loadVersion){activeCards=cards;
   for(const a of keys)if(!a.easy&&cards.get(a.id)?.direct&&a.path===-1&&!a.writing&&!cards.get(a.id).open)a.path=0
 }
}


const tagDictionary={
 ARITH:['四则与比','Arithmetic and ratios'],PATTERN:['规律','Patterns'],WORD:['应用题','Word problems'],LOGIC:['逻辑','Logic'],SHAPE:['图形','Shapes'],COUNT:['基础计数','Counting'],DIV:['整除与余数','Division and remainders'],
 EQ:['方程与变形','Equations'],FUNC:['函数','Functions'],INEQ:['不等式','Inequalities'],POLY:['多项式','Polynomials'],SEQ:['数列','Sequences'],FE:['函数方程','Functional equations'],TRIG:['三角函数','Trigonometry'],COMPLEX:['复数','Complex numbers'],LOG:['指数与对数','Exponents and logs'],
 EUCLID:['平面几何','Euclidean geometry'],COORD:['解析几何','Analytic geometry'],VECTOR:['向量','Vectors'],SOLID:['立体几何','Solid geometry'],TRANS:['几何变换','Transformations'],
 NT:['初等数论','Number theory'],MOD:['同余','Congruences'],DIO:['不定方程','Diophantine equations'],COMB:['组合论证','Combinatorial arguments'],GRAPH:['图论','Graph theory'],PROB:['概率统计','Probability'],GAME:['博弈','Games'],INV:['不变量','Invariants'],
 CALC:['微积分与极限','Calculus and limits'],LINEAR:['线性代数','Linear algebra'],ABSTRACT:['抽象代数','Abstract algebra'],ANALYSIS:['高等分析','Advanced analysis']
};
const tagTitle=k=>tagDictionary[k]?.[+EN]||k;
const quickKind=s=>s==='q'||s==='v';
const typeName=k=>quickKind(k)?t('短答','Short answer'):t('证明','Proof');
const classKey=a=>a.kind==='c'||a.kind==='v'||a.tags?.includes('CALC')?'D':a.sub;
function scopeAt(c,e,p,i){
 if(e.revisit)return {pool:'revisit',subjects:FIELDS,allow:Object.keys(tagDictionary),deny:[],zh:'重新阅读记录中的错题。',en:'Revisit a problem in your notebook.'};
 if(typeof scopeFor==='function')return scopeFor(c,e,p,i);
 return {pool:e.practice&&c.grade<=6?'primary':'highschool',subjects:FIELDS,allow:Object.keys(tagDictionary),deny:['LINEAR','ANALYSIS','ABSTRACT'],zh:'按本场范围练习。',en:'Practice in this event’s syllabus.'}
}
function inBounds(a,scope,c,kind,young){
 if(a.kind!==(quickKind(kind)?'q':'p'))return false;
 if(scope.subjects?.length&&!scope.subjects.includes(a.sub))return false;
 if(a.tags?.some(k=>scope.deny?.includes(k)||scope.allow?.length&&!scope.allow.includes(k)))return false;
 if(!!a.tags.includes('CALC')!==(kind==='c'||kind==='v'||scope.pool==='calculus'))return false;
 if(young)return a.group==='young'&&a.min<=c.grade&&a.max>=c.grade;
 if(a.group==='young')return false;
 return true
}


const poolCache=new Map();
function candidates(c,e,spec,scope){
 const young=!!(e.practice&&c.grade<=6);
 let key=[+ContestPool.official(e),e.drill?"d"+c.grade:0,e.schoolKey||"",spec.kind,scope.pool,young?c.grade:0,scope.subjects?.join(''),scope.allow?.join('_'),scope.deny?.join('_')].join('|');
 if(poolCache.has(key))return poolCache.get(key);
 let list=CATALOG.filter(a=>(!ContestPool.official(e)||ContestPool.exam(a))&&inBounds(a,scope,c,spec.kind,young)&&(!e.drill||e.revisit||a.min<=c.grade));
 if(young&&e.schoolKey&&!e.drill&&typeof SCHOOL_MAP!=='undefined'&&SCHOOL_MAP[e.schoolKey]){
  const accepted=new Set(SCHOOL_MAP[e.schoolKey].ids);
  list=list.filter(x=>accepted.has(x.aid))
 }
 poolCache.set(key,list);return list
}
// Only refine the first Grade 1 school question. These aid values are on
// SCHOOL_MAP['1-3']; never append a question to the eligible list. Some other
// cards tagged ARITH actually ask for the number of valid combinations.
const firstAdditionCore=new Set([
 'yem1-2-1p1','yem1-2-1p3','yem1-2-1h4', // combine three small groups
 'yk1212-11','yext-gauss7-2024-1','yext-gauss7-2024-2' // 10+1+1, 2+0+2+4, 5+2
]);
const firstAdditionPractice=new Set([
 'yk1212-4','ypg001','yp1lab062', // two words, two rows, drum beats
 'yp1lab106','yp1lab107','yp1lab109', // add a row of stamp counts
 'yp1lab073','yp1lab095' // add the amount from each bag or round
]);
function preferFirstAddition(c,e,profile,valid,history,slot){
 if(c.grade!==1||!e.practice||e.schoolKey!=='1-3'||e.drill||e.revisit||
    profile.kind!=='q'||profile.code!=='School'||slot!==0)return valid;
 // Subject, eligibility, shape, question type, and used-ID filters run first.
 // The 245-unit tolerance is the existing objective-question difficulty band.
 const matched=valid.filter(a=>a.group==='young'&&a.grade===1&&
   Math.abs(a.r-profile.target)<=245&&
   (firstAdditionCore.has(a.aid)||firstAdditionPractice.has(a.aid)));
 if(!matched.length)return valid;
 const unseen=matched.filter(a=>!history.has(a.id));
 const current=unseen.length?unseen:matched;
 const previous=typeof localDeck==='function'?localDeck():null;
 const untouched=previous?current.filter(a=>!previous.has(a.id)):current;
 const pool=untouched.length?untouched:current;
 const core=pool.filter(a=>firstAdditionCore.has(a.aid));
 return core.length?core:pool;
}


function pickSeat(c,e,profile,scope,used,history,prefer,subjects,yearUse,random,reserves=null,slot=-1){
 const all=candidates(c,e,profile,scope).filter(a=>formOK(a,profile));
 let valid=all.filter(x=>!used.has(x.id));
 if(reserves&&quickKind(profile.kind)&&!profile.sub){
   const hold=reserves.get(slot);
   if(hold&&valid.some(x=>x.id===hold.id))valid=[hold];
   else if(valid.some(x=>x.sub!=='G'&&Math.abs(x.r-profile.target)<=245))valid=valid.filter(x=>x.sub!=='G')
 }
 if(e.drill&&e.drillTopic)valid=valid.filter(x=>x.tags.includes(e.drillTopic));
 if(e.drill&&e.drillSub)valid=valid.filter(x=>x.sub===e.drillSub);
 if(e.drill&&!(e.practice&&c.grade<=6)){const best=freshCurated(valid,history).filter(x=>!e.mixed||!subjects[x.sub]);if(best.length)valid=best}
 if(!valid.length)throw new Error(t(`本场没有足够的考纲内题目，请换一个专题或年级。`,`No unused problem fits this syllabus. Choose another topic or grade.`));
 const q=quickKind(profile.kind),young=e.practice&&c.grade<=6;
 let delta=x=>Math.abs((q?x.r:x.d)-profile.target)/(q?245:.5);
 const localSeries=!young&&!e.drill&&!e.practice&&![...used].some(id=>registry.get(id)?.series===profile.code);
 const weight=(x)=>{
  let d=delta(x),subPenalty=prefer&&x.sub!==prefer?(profile.sub?5.5:e.drill?4:1.05):0;
  if(young)d=.35*Math.abs(c.grade-x.grade)+(e.drill&&x.grade===c.grade?-.2:0);
  if(!young&&e.practice&&x.min>c.grade+1)d+=3*(x.min-c.grade);
  let same=x.series===profile.code;
  const sourceCount=yearUse[x.series+':'+x.year]||0;
  let rank=Number(x.top||0)/10;
  let variety=(subjects[x.sub]||0)*(e.mixed?6:.31);
  return d+subPenalty+variety+Math.min(.9,sourceCount*.35)-(same?(localSeries&&d<=.4?1.2:.52):0)-rank*.3+(history.has(x.id)?3.1:0)+(x.filler&&!ContestPool.official(e)?2.4:0)-(x.checked?.4:0)-random()*1.6;
 };
 if(profile.sub&&valid.some(x=>x.sub===profile.sub))valid=valid.filter(x=>x.sub===profile.sub);
 else if(prefer&&e.drill&&valid.some(x=>x.sub===prefer))valid=valid.filter(x=>x.sub===prefer);
 if(young)valid=preferFirstAddition(c,e,profile,valid,history,slot);
 let pool=valid,match=young?'grade':'broad';
 if(!young){
  let a=valid.filter(x=>delta(x)<=1);
  if(a.length){pool=a;match='target'}
  else{let best=valid.reduce((n,x)=>Math.min(n,delta(x)),Infinity);pool=valid.filter(x=>delta(x)<=best+.55)}
 }
 const atLevel=pool;
 if(ContestPool.official(e))pool=ContestPool.prefer(pool,profile,history);
 const unseen=pool.filter(x=>!history.has(x.id));
 if(unseen.length)pool=unseen;
 else if((young||e.drill)&&valid.some(x=>!history.has(x.id)))pool=valid.filter(x=>!history.has(x.id));
 if(young&&e.drill&&c.agenda){
   for(let pending of c.agenda.filter(y=>y.openGrade===c.grade&&!y.status&&y.schoolKey)){
    const book=SCHOOL_MAP[pending.schoolKey]?.ids||[],reserve=new Set(book);
    const rest=pool.filter(x=>!reserve.has(x.aid));
    if(rest.length&&pool.some(x=>reserve.has(x.aid)))pool=rest
   }
 }
 if(typeof localDeck==='function'){
  const older=localDeck(),untouched=pool.filter(x=>!older.has(x.id));
  if(untouched.length)pool=untouched
 }
 if(young&&typeof varyActivity==='function')pool=varyActivity(pool,history.size?history:localDeck(),used);
 let top=Infinity,pick,geoTop=Infinity,geoPick;
 for(let x of pool){
   const w=weight(x);if(w<top){top=w;pick=x}
   if(!q&&x.sub==='G'&&GeoStudy.available(x)&&w<geoTop){geoTop=w;geoPick=x}
 }
 // The candidates have already passed the syllabus, slot and difficulty filters.
 // Prefer a synthetic solution only within that same pool and subject.
 if(geoPick&&pick?.sub==='G'&&!GeoStudy.available(pick))pick=geoPick;
 // On a repeat, look beyond the original problem number without
 // changing the contest, subject, stage, target band or RNG stream.
 if(!q&&!c.lab&&ContestPool.official(e)&&pick?.sub==='G'&&GeoStudy.available(pick)){
   const seen=localDeck(),seenBefore=x=>history.has(x.id)||seen.has(x.id);
   if(seenBefore(pick)){
     const original=pick;
     const sameStage=typeof STAGE_TARGETS!=='undefined'&&STAGE_TARGETS[original.id]?.includes(profile.stageKey);
     const rank=x=>delta(x)+(ContestPool.match(x,profile,true)?0:1.1)+(yearUse[x.series+':'+x.year]||0)*.25;
     let best=Infinity;
     for(const x of atLevel){
       if(x.sub!=='G'||x.series!==original.series||seenBefore(x)||!GeoStudy.available(x))continue;
       if(ContestPool.original(original)&&!ContestPool.original(x))continue;
       if(sameStage&&!STAGE_TARGETS[x.id]?.includes(profile.stageKey))continue;
       if(x.stageKey!==original.stageKey||x.division!==original.division)continue;
       const n=rank(x);
       if(n<best){pick=x;best=n}
     }
   }
 }
 if(!pick)throw Error(t('未找到合格题目。','No problem met the requirements.'));
 used.add(pick.id);subjects[pick.sub]=(subjects[pick.sub]||0)+1;
 const y=pick.series+':'+pick.year;yearUse[y]=(yearUse[y]||0)+1;
 return {pick,match}
}
// Scale the first compact AIME section to its three sampled items.
// Keep the sampled positions, independent clocks and actual scoring intact.
function fitCompactAime(e,plan,papers){
 if(e.n!=='AIME'||e.drill||e.revisit||papers.length!==2||!plan.every(s=>s.compact))return;
 const b=papers[0];
 if(b.qs.length!==3||papers[1].qs.length!==2||!papers.every(s=>s.qs.every(a=>a.kind==='q')))return;
 // A perfect direct route must fit all three opening items. The later paper
 // still rewards judicious pacing and avoiding a false start.
 const excess=sum(b.qs,a=>a.cost)-b.mins;
 for(let step=0;step<excess;step++){
  const slow=b.qs.reduce((u,v)=>v.cost>u.cost?v:u);
  slow.cost--;
  slow.lens.costFactor=Math.max(.6,Math.min(slow.lens.costFactor,Math.round(100*slow.cost*b.qs.length/b.mins)/100))
 }
}
function rollPaper(player,e,seed,history=[]){
 let c={...player,grade:e.openGrade||player.grade},rng=seedRand(seed),used=new Set(),past=new Set(history),series={};
 const plan=eventPlan(e,seed),joint=planAimeDiagrams(c,e,plan,past,used,rng);
 const papers=plan.map((spec,p)=>{
  let subjects={},league=leagueSubjects(c,e,p,rng),reserved=joint?.[p]??reserveDiagrams(c,e,p,spec,past,used,rng);
  const qs=spec.items.map(({kind,points,seat},i)=>{
    const only=e.revisit||e.set?.[i];
    let pr=only?{quality:'school',code:'',kind,slot:1,target:0,n:0,years:0,subjects:[]}:seatProfile(c,e,p,seat);
    if(league)pr={...pr,sub:league[seat]};
    if(e.drill)pr.target=e.drillTarget??pr.target;
    const scope=scopeAt(c,e,p,seat);
    let prefer=pr.sub||e.drillSub||(pr.subjects?.length?pr.subjects[Math.floor(rng()*pr.subjects.length)]:null);
    let {pick:meta,match}=only?{pick:registry.get(only),match:'review'}:pickSeat(c,e,pr,scope,used,past,prefer,subjects,series,rng,reserved,i);
    if(!meta)throw Error(t('当前版本找不到这道题。','This question is unavailable in this edition.'));
    if(only)pr.code=reviewKeypadCode(meta);
    const lens=readinessFor(player,meta,kind,rng);
    // Only newly seated, timed proofs use the practice adjustment.
    // Keep the original question draw, score, answer cards and paper clock.
    if(!player.lab&&!e.practice&&!e.drill&&!e.revisit&&!quickKind(kind)){
      const s=player.sessions||{};
      const work=(s.study||0)+(s.peer||0)+(s.mock||0)+.5*(s.video||0)
        +2*(s.online||0)+2*(s.letter||0)+3*(s.coach||0);
      const skill=Growth.skill(player,meta.sub,kind);
      const foundation=clamp((skill-35)/50,0,1);
      // Prior mastery counts even in a short career. Free study can
      // reach the same practice ceiling as a guided programme.
      const ready=Math.max(.7*Math.min(1,work/24)+.3*foundation,clamp((skill-75)/20,0,1));
      const cost=WorldStage.world(e)
        ? .55*lens.costFactor+.45*(1.55-.60*ready)
        :.6*lens.costFactor+.4*(1.11-.25*ready);
      lens.costFactor=Math.round(100*clamp(cost,.6,1.35))/100
    }
    const perk=DecisionCards.perk(player,e,seed,p,seat);
    return {id:meta.id,kind,points,lens,flow:Study35.active?35:34,...(player.easy?{easy:true}:{}),...(perk?{perk}:{}),digits:digitsFor(pr),key:Math.floor(rng()*2000000000),roll:{target:pr.target,quality:pr.quality,years:pr.years,n:pr.n,slot:pr.slot,match,code:pr.code},path:-1,answers:{},explored:{},paid:0}
  });
  const totalWeight=sum(qs,a=>quickKind(a.kind)?1:2.6);
  for(let [slot,a] of qs.entries()){
   const exact=spec.mins*(quickKind(a.kind)?1:2.6)*a.lens.costFactor/totalWeight;
   // A fixed stagger avoids cumulative rounding penalties on neighboring questions.
   const phase=((2*slot+1)*.5/qs.length+seedRand((seed^p^90751)|0)())%1;
   a.cost=Math.max(1,Math.floor(exact+phase+1e-9));
   if(a.easy){
     a.cost=Math.min(spec.mins,a.cost);
     if(!slot&&Legacy.held(player,8))a.cost=Math.max(1,Math.round(.9*a.cost))
   }
  }
  return {mins:spec.mins,total:spec.total,ideas:inspiration(player,qs.length),spent:0,focus:0,qs,closed:false}
 });
 fitCompactAime(e,plan,papers);
 return {papers,pi:0,...(plan.some(s=>s.compact)?{sample:leagueFirstFormat(e)?2:1}:{}),event:clone(e),train:!!e.practice||!!e.drill,max:sum(papers,p=>p.total),seed,score:0}
}


function layoutStep(a,step,routeNo,j){
 const f=a.lens,r=seedRand((a.key^((routeNo+2)*22491)^(j+17)*119281)|0);
 const all=numbers(step.options.length),ok=shuffle(step.ok,r),bad=shuffle(all.filter(i=>!step.ok.includes(i)),r);
 if(step.final){
  if(step.digits||step.keepOrder)return all;
  const rng=seedRand(a.key^2293781);
  if(step.rotate&&ok.length===1){
    const foes=shuffle(all.filter(i=>!ok.includes(i)),rng);
    return shuffle([...ok,...foes.slice(0,4)],rng)
  }
  return shuffle(all,rng)
 }
 if(step.multi)return shuffle(all,r);
 if(DecisionCards.uses(a,step))return DecisionCards.layout(a,step,routeNo,j,r,ok,bad);
 if(step.draw!==undefined&&typeof STOCK!=='undefined'){
   let tier=f.correct>=3?5:f.correct===2?(f.slots>=5?3:f.slots<=3?6:4):f.slots>=7?0:f.slots===6?1:2;
   const stock=STOCK[step.draw]?.[tier];
   if(!stock?.length)throw Error('Missing prepared options');
   const base=[...stock[Math.floor(r()*stock.length)]].map(x=>parseInt(x,36));
   let ids=shuffle(base,r);
   const buff=a.trick;
   if(buff?.kind==='spark'&&buff.route===routeNo&&buff.step===j)ids=brighten(ids,step,a.key);
   return ids
 }
 let n=Math.min(ok.length,Math.max(1,f.correct));
 let yes=ok.slice(0,n);
 let count=Math.min(f.slots,yes.length+bad.length);
 if(ok.length>1)count=Math.min(step.options.length,Math.max(count,Math.min(6,yes.length+3)));
 let loc=step.loc;
 let no=[];
 if(loc)for(let q of shuffle(yes,r)){
   let ix=bad.findIndex(b=>loc[b]===loc[q]);
   if(ix>=0)no.push(...bad.splice(ix,1))
 }
 no.push(...bad);
 return shuffle([...yes,...no.slice(0,Math.max(1,count-n))],r)
}
const right=(s,choice)=>!!choice?.length&&(s.multi?new Set(choice).size===choice.length&&choice.length===s.ok.length&&choice.every(k=>s.ok.includes(k)):choice.length===1&&s.ok.includes(choice[0]));
const currentRoute=a=>currentText(a).routes[a.path];
const written=a=>a.answers[a.path]||[];
const nextItem=a=>a.easy?undefined:currentRoute(a)?.steps[written(a).length];
const finished=a=>a.path>=0&&!!currentRoute(a)&&(a.easy||!currentRoute(a).dead&&!nextItem(a));
function chargeStep(total,count,step,key){
 if(!count)return 0;
 const offset=(key>>>0)%count;
 return Math.floor(total/count)+Number((step+offset)%count<total%count)
}
function costToExplore(a,k=written(a).length){
 if(a.easy||game.ex.train)return 0;
 const st=currentRoute(a)?.steps;
 if(!st||!st[k]||a.explored[a.path+':'+k])return 0;
 const timers=st.filter(z=>!z.method);
 if(st[k].method||!timers.length)return 0;
 const n=st.slice(0,k).filter(z=>!z.method).length;
 const remainingCost=a.cost-(currentRoute(a).move?entryMinutes(a):0);
 const cost=chargeStep(remainingCost,timers.length,n,a.key);
 return a.trick?.kind==='pace'&&a.trick.route===a.path&&a.trick.step===k?Math.ceil(cost/2):cost
}
// Entry time is already paid on a selected route. Replay and pace use
// the same per-step charges as commitChoice, including zero-cost steps.
function minutesToFinish(a){
 if(game.ex.train)return 0;
 if(a.easy)return a.path<0?a.cost:0;
 const route=currentRoute(a);
 if(!route)return a.cost;
 let due=0;
 for(let i=written(a).length;i<route.steps.length;i++)due+=costToExplore(a,i);
 return due
}
function scoreAnswer(a,ex=game.ex){
 const max=a.points;
 const r=currentRoute(a),xs=written(a);
 if(a.easy)return Easy.award(a,r,ex.event);
 if(!xs.length||!r||(quickKind(a.kind)&&!xs[r.steps.length-1]?.length))return blankCredit(ex.event,a.points);
 if(r.dead)return 0;
 if(quickKind(a.kind))return right(r.steps.at(-1),xs[r.steps.length-1])?max:0;
 const tasks=r.steps.filter(v=>!v.method),w=tasks.length;
 let hits=0;
 for(let i=0;i<r.steps.length;i++){
  if(r.steps[i].method)continue;
  if(!right(r.steps[i],xs[i]))break;
  hits++;
 }
 if(!w)return 0;
 const slices=max===21?7:max;
 const earned=hits===w?max:Math.floor(hits*slices/w)*max/slices;
 return earned+(HalfCredit.allowed(game,ex)?HalfCredit.extra(a,r):0)
}
async function beginPaper(event,opts={}){
 const p=game,old=ui;
 let ex=opts.preview||rollPaper(p,event,event.seed??randi(2147483647),p.seen);
 await Files.hold(ex.papers[ex.pi||0].qs.map(a=>a.id));
 ex.returnPhase=p.phase;
 if(!closedCareerReview(ex))invalidateTrainingPlan(p);
 paperDraft=[];p.ex=ex;ui='life';
 try{await hydrate()}catch(e){p.ex=null;ui=old;throw e}
 p.phase='exam';p.aid={};
 if(!closedCareerReview(ex)){
  const hand=ex.papers.flatMap(piece=>piece.qs);
  recordHand(hand);p.seen=[...new Set([...p.seen,...hand.map(a=>a.id)])].slice(-3000)
 }
 refresh()
}
function commitChoice(){
 const a=currentQ(),r=currentRoute(a),s=nextItem(a),p=currentPaper(),k=written(a).length,c=costToExplore(a);
 if(!s||a.writing||!paperDraft.length||p.closed||c>p.mins-p.spent)return;
 const visible=layoutStep(a,s,a.path,k);
 if(s.digits&&(paperDraft.length!==s.digits||paperDraft.some(x=>!Number.isInteger(x)||x<0||x>9)))return;
 const confirmed=s.digits?[Number(paperDraft.join(""))]:[...paperDraft];
 if(confirmed.some(i=>!visible.includes(i)))return;
 a.explored[a.path+':'+k]=true;p.spent+=c;a.paid+=c;
 (a.answers[a.path]??=[]).push(confirmed);clearPendingCards(a);refresh(false);
 Sheet.focus()
}


function outcome(ex,p){
 if(WorldStage.special(ex.event))return WorldStage.settle(ex,p);
 const e=ex.event,c=cohort(e,p),pct=100*ex.score/ex.max;
 const w=e.weight||((e.side==='score'||e.final)?1:0);c.marks.push({n:e.n,enName:e.enName,pct:typeof selectionCredit==='function'?selectionCredit(e,pct):pct,w});
 const jgmo=japanGirlsRule(p,e,c);
 let weighted=c.marks.filter(x=>x.w);
 if(jgmo?.eligible)weighted=[{...jgmo.q,w:12},{...c.marks.at(-1),w:40}];
 let val=e.final||jgmo?.eligible?sum(weighted,x=>x.pct*x.w)/sum(weighted,x=>x.w):jgmo?0:pct;
 let pass=val+1e-7>=e.line,status='done',rank=null;
 if(e.practice)status='school';
 else if(e.direct){if(pass)c.direct=true;status=pass?'direct':'played'}
 else if(e.side==='girls'){c.egmo=pass;if(pass)p.wins.push('EGMO');status=pass?'egmo':'egmonot';rank=selectionTable(e,val,e.line,4)}
 else if(e.side==='egmo')status='played';
 else if(e.side==='invite')status='played';
 else if(e.side==='score')status='weighted';
 else{
  c.last=val;
  if(e.n==='全国高中数学联赛'&&c.direct&&!pass){status='direct';pass=true}
  if(!pass)c.out=true;
  if(e.final){
   rank=selectionTable(e,val,e.line,6);p.cup=pass?e.coh:p.cup;c.team=pass;status=pass?'team':'cut'
  }else if(status!=='direct')status=!pass?'cut':e.line>0?'next':'played'
 }
 return {pct,val,pass,status,rank,weights:(e.final||jgmo?.eligible)?weighted:null}
}
const resultName=key=>WorldStage.label(key)||({
 team:t('入选 IMO 代表队','You made the IMO team'),school:t('完成校内挑战','School challenge complete'),direct:t('获得冬令营席位','CMO place secured'),
 played:t('完成比赛','Event complete'),next:t('晋级下一轮','Through to the next round'),egmo:t('入选 EGMO 代表队','EGMO team selected'),egmonot:t('未获 EGMO 席位','No EGMO place this time'),cut:t('本届主赛止步','Main selection ends here'),
 done:t('已完成','Completed'),weighted:t('成绩计入终选','Score saved for team selection'),lab:t('独立练习完成','Practice complete'),study:t('完成练习','Drill complete')
})[key]||'';
function settle(){
 const p=game,ex=p.ex,b=currentPaper();
 if(b.closed)return;
 for(const q of b.qs)delete q.pendingCards;
 paperDraft=[];
 const e=ex.event;
 const archive=closedCareerReview(ex);
 const repeat=!!e.revisit&&pendingMastery(p,e.revisit);
 for(let a of b.qs){
  if(a.doubt!=null&&!written(a)[a.doubt]?.length)delete a.doubt;
  const s=scoreAnswer(a);a.mark=s;
  // Post-career practice grades the temporary paper only. A delayed check
  // may teach a tag, but cannot farm solves, streaks or subject growth.
  if(archive)continue;
  trackMistake(p,a,ex);
  if(s<a.points){
   if(!p.misses.includes(a.id))p.misses.push(a.id);
   if(!repeat)p.streak=0
  }else{
   if(!repeat){p.solved++;p.streak++;Trophies.streak(p)}
   if(!pendingMastery(p,a.id))p.misses=p.misses.filter(x=>x!==a.id)
  }
  if(!repeat&&a.path>=0&&(a.easy||written(a).length))p.learned++
 }
 b.score=dec(sum(b.qs,a=>a.mark));b.closed=true;ex.score=dec(ex.score+b.score);
 if(!archive&&!repeat)Trophies.paper(p,b,ex);
 if(ex.pi===ex.papers.length-1){
  HomeCourt.settle(p,ex);
  let rv=ex.score*100/ex.max;
  ex.result=p.lab||e.drill?{status:p.lab?'lab':'study',pct:rv,val:rv,pass:true}:outcome(ex,p);
  if(!p.lab&&!archive){
   const partialRetry=e.drill&&e.revisit&&ex.score<ex.max;
   const sign=repeat?0:rv<50?-2:partialRetry?0:rv>=80?4:2;
   const bonus=rv>=70&&optionalContest(p,e);
   p.showDelta=Growth.apply(p,{confidence:sign,...(bonus?{cash:1}:{}),energy:e.drill?-3:e.practice?-2:-4, [currentMeta(b.qs[0]).sub]:rv>=70&&!partialRetry&&!repeat?1:0});
   p.banner=onBoth(()=>`${titleOf(e)}　${ex.score}/${ex.max} · ${resultName(ex.result.status)}${WorldStage.isMain(e)?' · '+WorldStage.detail(e,ex):''}${ex.homeBonus!=null?' · '+HomeCourt.line(ex):''}`);
   if(!e.drill)Memories.saveResult(p,e,ex.result.status);
   if(!e.drill)p.record.unshift({grade:p.grade,name:pair(e.n,e.enName),pct:dec(rv),status:ex.result.status,score:ex.score,max:ex.max,when:e.when||0,...(ex.homeBonus!=null?{homeBonus:ex.homeBonus}:{})});
   logPair(p.banner,p.showDelta)
  }
 }
 b.focus=Math.max(0,b.qs.findIndex(x=>x.mark<x.points));p.phase='report';paperDraft=[];refresh()
}
async function advancePaper(){
 let p=game,ex=p.ex;
 if(ex.pi+1<ex.papers.length)await Files.hold(ex.papers[ex.pi+1].qs.map(a=>a.id));
 if(!closedCareerReview(ex))invalidateTrainingPlan(p);
 if(ex.pi+1<ex.papers.length){
  ex.pi++;p.phase='exam';paperDraft=[];p.aid={};await hydrate();refresh();return
 }
 activeCards.clear();p.ex=null;
 if(p.lab){ui=ex.event.mixed||ex.event.daily?'start':'lab';game=null;lab.preview=null;refresh();return}
 if(ex.event.drill){p.phase=ex.returnPhase;refresh();return}
 nextEvent(ex.result.status)
}



// A saved miss identifies the original problem, not the simulated exam slot.
// Only these original short-answer formats specify a fixed-width keypad.
function reviewKeypadCode(m){
 if(m?.kind!=='q')return '';
 if(m.series==='AIME'&&(m.form==='00'||m.form==='000'))return 'AIME';
 return m.series==='IOQM'&&m.form==='00'?'IOQM':''
}
function digitsFor(pr){
 if(pr.code==='SAMO'&&pr.samoRound===2||pr.code==='AIME'||pr.code==='UK_SMC'&&pr.slot>=23)return 3;
 return pr.code==='IOQM'?2:0
}
function formOK(meta,profile){
 const exactLevel=profile.division&&['OBM','Jacob Palis Junior'].includes(meta.series);
 if(exactLevel&&meta.division!==profile.division&&!meta.divisions?.includes(profile.division))return false;
 if(!exactLevel&&(profile.division===1&&meta.min>8||profile.division===2&&meta.min>10))return false;
 if(!quickKind(profile.kind))return true;
 if(profile.code==='CML_REG'&&profile.stageKey?.endsWith('/广东')&&meta.tags.some(x=>x==='PROB'||x==='FE')&&meta.province!=='广东')return false;
 const digits=digitsFor(profile);
 if(digits)return meta.form==='00'||digits===3&&meta.form==='000';
 if(['AMC10','AMC12','UK_SMC','SAMO','Jacob Palis Junior'].includes(profile.code))return meta.form==='choice';
 if(['MPfG','CML1','CML_REG','CNMO','KMO','JMO','JJMO','COMC','HK_IMOP','SMO'].includes(profile.code))return meta.form!=='choice';
 return true
}
const digitSets={};
const editedLessons=new WeakSet();
function prepareText(source,meta=registry.get(source.id)){
 if(!source||!meta||editedLessons.has(source)||meta.direct||meta.curated||meta.restoreOnly||meta.syntheticPack)return source;
 if(meta.previousTags)meta={...meta,tags:meta.previousTags};
 source.zh.text=source.zh.text.replace(/^> 原文缺失。[^\n]{0,80}受评题面。\s*/, '');
 if(meta.group==='young'){
   clarifyCardSteps(source,meta);
   if(meta.grade<=2)improveEarlyEnglish(source,meta);
   else if(meta.grade<=4)improveMiddleEnglish(source,meta);
   else improveLaterEnglish(source,meta)
 }else if(meta.group==='proof'){
   if(meta.sub==='A')improveAlgebraEnglish(source,meta);
   else if(meta.sub==='G')improveGeoEnglish(source,meta);
   else if(meta.sub==='C')improveComboEnglish(source,meta);
   else if(meta.sub==='N')improveNTEnglish(source,meta);
 }else improveShortEnglish(source,meta);
 clarifyReviewedItems(source,meta);
 improveBank(source,meta);
 improveAmericas(source,meta);
 improveEuropeanOpenings(source,meta);
 improveAsianOpenings(source,meta);
 improveChina(source,meta);
 improveAsks(source,meta);
 reviseSample(source,meta);
 reviewEnglishRun(source,meta);
 improveYoungFinal(source,meta);
 improveSampledSMC(source);
 improveFinalBank(source);
 improveMatrixDraft(source);
 repairDisplayCards(source);
 // Language-only revisions preserve every index and the saved route layout.
 editedLessons.add(source);
 return source
}
function adaptLesson(source,a){
 source=DecisionCards.prepare(prepareText(source),a);
 if(a?.easy)return Easy.deal(source,a);
 if(!a?.digits)return dealOpenings(source,a);
 const d=a.digits;
 if(d!==2&&d!==3)throw Error('Digit format');
 const options=digitSets[d]??=Array.from({length:10**d},(_,i)=>String(i).padStart(d,'0'));
 const rec={...source};
 for(let l of ['zh','en']){
  let x=source[l];
  rec[l]={...x,routes:x.routes.map(r=>{
   const s=r.steps.at(-1),v=String(s.integer??s.options[s.ok[0]]);
   if(!/^\d{1,3}$/.test(v)||Number(v)>=10**d||s.ok.length!==1)throw Error('Answer outside contest range');
   const ask=l==='zh'?`请依次选择 ${d} 位数字。位数不足时在前面补 0。`:`Choose ${d} digits in order. Include leading zeroes.`;
   let step={...s,options,digits:d,ok:[Number(v)],ask:ask+(s.degrees?(l==='zh'?'只填度数。':' Use degrees.'):''),final:true,multi:false,why:s.why};
   return {...r,steps:[...r.steps.slice(0,-1),step]}
  })}
 }
 return dealOpenings(rec,a)
}


// Draw a subject permutation without reusing a slot from the same year.
function leagueSubjects(c,e,p,random){
 if(p!==1||!(e.n==='全国高中数学联赛'||/^中国北方数学夏令营/.test(e.n))||parsePaper(e.papers[p]).items.length!==4)return null;
 const weights=numbers(4).map(j=>seatProfile(c,e,p,j).subjects||[]);
 let options=[],total=0;
 function extend(line,rest,w){
  if(!rest.length){total+=w;options.push({line,upto:total});return}
  let trend=weights[line.length];
  for(let sub of rest){
   let f=trend.filter(k=>k===sub).length;
   if(!f&&trend.length)continue;
   extend([...line,sub],rest.filter(x=>x!==sub),w*Math.max(1,f))
  }
 }
 extend([],FIELDS,1);
 if(!total)return shuffle(FIELDS,random);
 let x=random()*total;
 return options.find(o=>o.upto>x)?.line||options[0].line
}



// Spread a short supply of eligible diagrams over successive draws.
const diagramPool=CATALOG.filter(x=>x.kind==='q'&&x.group==='short'&&x.sub==='G');
function reserveDiagrams(c,e,p,spec,history,used,rng){
 if(e.drill||e.practice||e.revisit||spec.items.length<5)return null;
 const first=seatProfile(c,e,p,spec.items[0].seat??0);
 if(!['IOQM','UK_SMC','SAMO','AMC10','AMC12','AIME','Jacob Palis Junior','COMC','HK_IMOP'].includes(first.code))return null;
 const slots=[],eligible=new Set();
 let target=0;
 for(let i=0;i<spec.items.length;i++){
  const seat=spec.items[i].seat??i;
  const v=i===0?first:seatProfile(c,e,p,seat);
  if(!quickKind(v.kind)||v.sub||!v.subjects?.includes('G'))continue;
  const chance=v.subjects.filter(t=>t==='G').length/v.subjects.length;
  target+=chance;
  const sc=scopeAt(c,e,p,seat),pool=diagramPool.filter(m=>!used.has(m.id)&&Math.abs(m.r-v.target)<=245&&inBounds(m,sc,c,v.kind,false)&&formOK(m,v));
  for(let m of pool)eligible.add(m.id);
  let fresh=ContestPool.diagrams(pool,v,history);
  if(!fresh.length)continue;
  const priority=Math.log(Math.max(1e-8,rng()))/chance-.22*Math.log(fresh.length);
  slots.push({i,v,priority,fresh})
 }
 if(!slots.length||!eligible.size||!target)return null;
 let distinct=eligible.size,seen=[...eligible].filter(id=>history.has(id)).length;
 const lo=Math.floor(distinct/8),upper=lo+1;
 const cap=Math.max(1,lo+Number(seen<(distinct%8)*upper));
 let max=Math.max(1,Math.min(cap,Math.floor(target+rng())));
 if(first.code==='AIME'&&e.papers.length===2)max=Math.min(max,Math.max(1,Math.round(cap*.6)));

 const protectedSlots=new Map(),claimed=new Set(),prior=typeof localDeck==='function'?localDeck():new Set();
 slots.sort((a,b)=>b.priority-a.priority);
 for(let slot of slots){
  if(protectedSlots.size>=max)break;
  const candidates=slot.fresh.filter(x=>!claimed.has(x.id));
  if(!candidates.length)continue;
  let best=null,cost=Infinity;
  for(let x of candidates){
   const w=Math.abs(x.r-slot.v.target)/245-rng()*1.35+(prior.has(x.id)?2:0)-(x.series===slot.v.code ? .45:0);
   if(w<cost){best=x;cost=w}
  }
  protectedSlots.set(slot.i,best);claimed.add(best.id)
 }
 return protectedSlots.size?protectedSlots:null
}
