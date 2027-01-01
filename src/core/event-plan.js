// Keep e.papers as the real format. Selection, duration and grading use the
// plan, while difficulty, syllabus, keypad type and division use original slots.
const objectiveLimit=5;
function originalSpecs(e){
 return e.papers.map(text=>{
   const raw=parsePaper(text);
   return {...raw,items:raw.items.map((item,seat)=>({...item,seat,units:1})),original:raw.items.length,
     objective:raw.items.filter(v=>quickKind(v.kind)).length,compact:false}
 })
}
// Keep unrelated papers on their own limits even when they have eight
// short answers. Guangdong's ten-fill-in qualifier is a separate format.
function leagueFirstFormat(e){
 if(!e?.papers?.length||e.drill||e.revisit)return false;
 const named=['全国高中数学联赛','CML1','中国北方数学夏令营 · 联赛演练','芜湖校内推荐选拔','天津区级选拔演练'];
 if(!named.includes(e.n)&&!['CML1','CML_REG','CNMO'].includes(e.code))return false;
 const a=parsePaper(e.papers[0]).items;
 return a.length===11&&a.slice(0,8).every(q=>q.kind==='q'&&q.points===8)&&
   a.slice(8).every((q,i)=>q.kind==='p'&&q.points===(i?20:16))&&
   !e.papers.slice(1).some(s=>parsePaper(s).items.some(q=>quickKind(q.kind)))
}
// Version 1 must replay the old RNG calls, five equal weights and time
// limit unchanged for in-progress exams. Unsampled saves use originalSpecs.
function eventPlan(e,seed=e.seed??0,sample=2){
 const specs=originalSpecs(e),size=sum(specs,b=>b.objective);
 if(size<=objectiveLimit||e.drill||e.revisit)return specs;
 const rng=seedRand((Number(seed)^0x431cbb93)>>>0);
 const weight=i=>quickKind(i.kind)?1:2.6;
 if(sample===2&&leagueFirstFormat(e)){
  const first=specs[0];
  // Split the 64 fill-in points as evenly as possible in whole marks.
  // The last band receives the remainder. Never renumber the written slots.
  const fills=leagueFillBands.map(([lo,hi],i)=>{
   const q=first.items[lo-1+Math.floor(rng()*(hi-lo+1))];
   const points=i===2?22:21;
   return {...q,points,units:points/q.points}
  });
  const items=[...fills,...first.items.slice(8)];
  const mins=Math.max(1,Math.round(first.mins*sum(items,weight)/sum(first.items,weight)));
  specs[0]={...first,items,mins,objective:fills.length,compact:true};
  return specs
 }
 const counts=specs.map(b=>b.objective);
 // Give each original objective paper one place, then fill by largest deficit.
 const quotas=counts.map(n=>+(n>0));
 if(sum(quotas)>objectiveLimit)throw Error('Too many separate objective papers');
 while(sum(quotas)<objectiveLimit){
   let target=-1,best=-Infinity;
   for(let i=0;i<counts.length;i++)if(quotas[i]<counts[i]){
    const missing=objectiveLimit*counts[i]/size-quotas[i];
    if(missing>best){target=i;best=missing}
   }
   quotas[target]++
 }
 const simple=specs.flatMap(s=>s.items.filter(q=>quickKind(q.kind)));
 const uniform=simple.every(q=>q.points===simple[0].points);
 const unitPoints=dec(sum(simple,x=>x.points)/objectiveLimit);
 return specs.map((b,j)=>{
  if(!counts[j])return b;
  const all=b.items.filter(a=>quickKind(a.kind));
  const picked=b.items.filter(a=>!quickKind(a.kind)),k=quotas[j];
  // Reserve one band for the distinct response format or calculus track.
  // Split all remaining slots independently, including the ordinary tail.
  const special=x=>x.kind==='v'||(/高级数学挑战赛 SMC/.test(e.n)&&x.seat>=22);
  const rare=all.filter(special),isolate=k>1&&rare.length>0&&rare.length<all.length;
  const regular=isolate?all.filter(x=>!special(x)):all;
  const kRegular=isolate?k-1:k;
  for(let i=0;i<k;i++){
   const band=i===kRegular?rare:regular.slice(Math.round(i*regular.length/kRegular),Math.round((i+1)*regular.length/kRegular));
   const seat=band[Math.floor(rng()*band.length)];
   // Uniform papers reweight all sampled questions equally. On tiered
   // papers the original points represented by a band stay in that band.
   picked.push({...seat,points:uniform?unitPoints:sum(band,v=>v.points),units:uniform?size/objectiveLimit:band.length})
  }
  picked.sort((a,b)=>a.seat-b.seat);
  const mins=Math.max(1,Math.round(b.mins*sum(picked,weight)/sum(b.items,weight)));
  return {items:picked,mins,total:dec(sum(picked,v=>v.points)),original:b.items.length,objective:k,compact:true}
 })
}
function blankCredit(e,points){
 return /AMC 10\/12/.test(e.n)?points/4:/高级数学挑战赛 SMC/.test(e.n)?points/5:0
}
function compactInfo(e){
 const raw=originalSpecs(e),plan=eventPlan(e);
 return {compact:plan.some(p=>p.compact),from:sum(raw,s=>s.objective),to:sum(plan,s=>s.objective),
   written:sum(raw,s=>s.items.length-s.objective),originalMinutes:sum(raw,s=>s.mins),minutes:sum(plan,s=>s.mins)}
}

function planExplanation(e,brief=false){
 const s=compactInfo(e);
 if(!s.compact)return '';
 if(leagueFirstFormat(e)){
  const label=t('一试填空 8 选 3 · 3 道解答题全保留','Paper 1 · 3 of 8 fill-ins and all 3 written problems');
  if(brief)return tag(label);
  const minutes=parsePaper(e.papers[0]).mins+s.minutes-s.originalMinutes;
  const detail=t(
   `按近五年的题位难度，从原卷第 1–2、3–6、7–8 题各抽 1 道，依次计 21、21、22 分。一试共 120 分，限时 ${minutes} 分钟。`,
   `Using five years of difficulty data, the game draws one fill-in from each group of original positions (1–2, 3–6 and 7–8). They are worth 21, 21 and 22 points. Paper 1 is worth 120 points in ${minutes} minutes.`);
  const later=e.papers.length>1?t('二试的题数、分值和时长不变。',' Paper 2 keeps its full length, scoring and time limit.'):'';
  return note(`<b>${label}</b><p class="small">${detail}${later}</p>`,'mint')
 }
 const label=t(`客观题 ${s.from} 选 ${s.to}`,`${s.to} of ${s.from} objective problems`);
 const retained=s.written?t(` · 书面题 ${s.written} 道全保留`,` · All ${s.written} written problems`):'';
 if(brief)return tag(label+retained);
 const guide=t('按原卷由易到难分段抽取，客观题分值折算，卷面总分不变。','Problems are sampled across the original difficulty range. Objective scores are rescaled to preserve the total.');
 return note(`<b>${label+retained}</b><p class="small">${guide}${t(`本场用时由 ${s.originalMinutes} 分钟调整为 ${s.minutes} 分钟。`,` The time limit changes from ${s.originalMinutes} to ${s.minutes} minutes.`)}</p>`,'mint')
}
function questionWeight(ex,b){
 if(!ex.sample)return '';
 const sample=b.qs.filter(a=>quickKind(a.kind));if(!sample.length)return '';
 if(ex.sample===2&&leagueFirstFormat(ex.event))return hint(t(
  '填空题依次计 21、21、22 分，共 64 分。','The three fill-ins are worth 21, 21 and 22 points, for a total of 64.'));
 const points=sample.map(a=>a.points),same=points.every(v=>v===points[0]),value=points[0];
 const count=t(`精选 ${sample.length} 题`,`${sample.length} selected`);
 const blank=blankCredit(ex.event,value);
 const mark=same?t(`每题 ${value} 分`,`${value} pts each`):t('各题分值见题头','See each problem for its weight');
 const other=blank?t(`，空题 ${blank} 分，答错 0 分。`,`, ${blank} for a blank and 0 for an incorrect response.`):'';
 return hint(t('客观题 · ','Objective · ')+count+' · '+mark+other)
}
// Only the career briefing can omit a non-qualifying event. The invitation
// threshold (min) is an entry condition, not a reward earned by that event.
function optionalContest(p,e){
 if(!p||p.lab||!e||!e.papers?.length||e.drill||e.revisit||e.direct||e.final||e.weight||e.from?.length||e.pass>0||e.line>0)return false;
 if(!(e.side==='trial'&&e.practice||e.side==='invite'||p.id==='IRL'&&e.n==='IrMO 校内首轮'))return false;
 return !(p.agenda||[]).some(other=>other.coh===e.coh&&(other.from?.includes(e.n)||other.reuse&&e.n.includes(other.reuse)))
}
function beforeCompetition(p){
 return !!p&&p===game&&ui==='life'&&!p.lab&&!p.ex&&!p.pending&&p.phase==='event'&&!!curr()&&!curr().status&&due(curr())
}
function skipToken(p,e){return [p.sid,p.pos,e.coh,e.seed,e.order].join('-')}
function skipRequest(p){
 if(!beforeCompetition(p))return;
 const e=curr();
 if(!optionalContest(p,e))return;
 ask(t('跳过本场比赛？','Skip this event?'),
   head(esc(titleOf(e)),tag(eDate(e),'gray'))+
   note(t('跳过后不记成绩，不消耗精力，也没有学科提升、课程预算或成就进度。之后不能补考。','This skips the event permanently. No score, energy cost, skill gain, credits or achievement progress.'),'cream')+
   `<p>${t('这场比赛不影响后续参赛资格。','Skipping will not change your eligibility for later rounds.')}</p>`,
   'confirmSkip:'+skipToken(p,e),t('确认跳过','Skip event'))
}
function skipConfirmed(p,token){
 if(!beforeCompetition(p)||!optionalContest(p,curr())||token!==skipToken(p,curr()))return;
 const e=curr();
 p.banner=onBoth(()=>t(`已跳过「${titleOf(e)}」。本场不计成绩，也没有奖励。`,`Skipped ${titleOf(e)}. No score or rewards.`));
 p.showDelta=null;logPair(p.banner);nextEvent('skipped')
}
function eventRewardOffer(p){
 const credits=p.cash>=12?t('当前课程预算已满。',' Your course credits are already at the cap.'):'';
 return `<div class="optionalOffer">${head(t('参赛奖励','Event reward'),tag(t('可选','Optional'),'ok'))}
 <p>${t('总分达到 70%，课程预算和末卷首题所属学科各加 1 点，均不超过上限。','Score at least 70% overall to earn 1 course credit and 1 point in the subject of the first problem on the last paper. Both rewards are capped.')}${credits}</p>
 ${btn('skipEvent',t('跳过本场比赛','Skip this event'),'wide mini')}
 ${hint(t('不影响参赛资格。跳过没有奖励。','No rewards if skipped. Eligibility is unchanged.'))}</div>`
}
function optionalRewardNotice(p,ex){
 if(!ex.result||!optionalContest(p,ex.event)||ex.pi!==ex.papers.length-1)return '';
 if(ex.result.pct<70)return note(t('本场未达到 70% 的奖励线。','The 70% reward threshold was not reached.'),'cream');
 const subject=currentMeta(ex.papers.at(-1).qs[0]).sub;
 const got=p.showDelta||{},up=got[subject]||0,paid=got.cash||0;
 const text=[up?topicName(subject)+' +1':t('学科能力已满','Subject at maximum'),paid?t('课程预算 +1','Course credits +1'):t('课程预算已满','Credits at maximum')].join(' · ');
 return note(t('参赛奖励 · ','Event reward · ')+esc(text),'mint')
}
