/* road-card-pending-v1 */

// Check a save entirely in isolation before switching careers or writing a slot.
const saveName=i=>{
 if(!Number.isInteger(i)||i<0||i>3)throw Error(t('无效存档位置。','Unknown save slot.'));
 return STORE+':slot'+i
}
const SaveSafety=(()=>{
 const stripped=new WeakSet(),renewed=new WeakMap(),expiredReview=new WeakSet(),phases=['plan','event','exam','report','year','end'];
 const actions=['study','peer','mock','rest','video','online','letter','coach'];
 const attributes=[...FIELDS,'logic','writing','focus','speed','memory','energy','creativity','confidence','bond'];
 const unknownKeys=new Set(['__proto__','prototype','constructor']);
 const pool=new Map(),maxChars=6500000;
 const bad=()=>{throw Error(t('存档数据不完整或与当前题卡不一致，已保留原进度。','This save is incomplete or does not match the cards. Your progress is unchanged.'))};
 const test=v=>{if(!v)bad()};
 const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const real=(x,min=0,max=100)=>Number.isFinite(x)&&x>=min&&x<=max;
 const whole=(x,min=0,max=100)=>Number.isSafeInteger(x)&&real(x,min,max);
 const str=(x,max=4096,empty=false)=>typeof x==='string'&&x.length<=max&&(empty||x.trim().length>0);
 const bool=x=>typeof x==='boolean';
 const pair=(x,limit=2200)=>obj(x)&&str(x.zh,limit)&&str(x.en,limit);
 const idx=k=>typeof k==='string'&&/^(0|[1-9]\d{0,6})$/.test(k);
 const list=(x,max)=>Array.isArray(x)&&x.length<=max;
 const unique=x=>new Set(x).size===x.length;
 const validID=k=>typeof k==='string'&&registry.has(k);
 const tagSet=new Set([...Object.keys(tagDictionary),...CATALOG.flatMap(z=>z.tags||[])]);
 const knownTag=k=>typeof k==='string'&&tagSet.has(k);
 const phasesDone=['school','lab','direct','study','done','played','weighted','next','cut','team','skipped','notInvited','in','out','camp','egmo','egmonot','mpInvite','mpOlympiad','mpDone','imoGold','imoSilver','imoBronze','imoHonour','imoFinish','imoPerfect'];
 const safeText=x=>!(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u202a-\u202e\u2066-\u2069\ufffd]|<\s*(?:!DOCTYPE\b|!--|\/[a-z][a-z0-9_.:-]*\s*>|(?:script|svg|html|object|iframe|meta|link|head|style|img|textarea|button|input|form|dialog|embed|base|audio|video|math|table|span|div|body|section|main|canvas|template|details|marquee|picture|source)\b[^<>]*>|[a-z][a-z0-9_.:-]*\s+[a-z][^<>=]*=[^<>]*>)|(?:^|\s)(?:javascript|vbscript)\s*:|data\s*:\s*(?:text\/html|image\/svg\+xml)|\bon(?:error|load|click|focus|mouseover|pointerdown)\s*=/iu.test(x));
 function tree(root){
  const queue=[[root,0]];let count=0;
  while(queue.length){
   const [v,d]=queue.pop();if(++count>300000||d>30)bad();
   if(typeof v==='number'){test(Number.isFinite(v)&&Math.abs(v)<=Number.MAX_SAFE_INTEGER);continue}
   if(typeof v==='string'){test(v.length<=30000&&safeText(v));continue}
   if(v===null||bool(v))continue;
   test(obj(v)||Array.isArray(v));
   const entries=Object.entries(v);test(entries.length<=20000);
   for(const [k,a] of entries){
    test(k.length<=128&&!unknownKeys.has(k)&&safeText(k));
    queue.push([a,d+1])
   }
  }
 }
 function fields(x,allowed){
  test(obj(x));
  const permitted=new Set(allowed.split(' '));
  for(const k of Object.keys(x))if(!permitted.has(k))bad();
 }
 // The game already embeds all gzip blocks and the pako fallback. Load only
 // referenced blocks synchronously so both file-picker and slot validation
 // can refuse bad options before displaying a confirmation.
 function cardFor(id){
  const m=registry.get(id);test(m);
  let block=visited.get(m.b)||pool.get(m.b);
  if(!block){
   block=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(fflate.gunzipSync(Files.bytes(m.b))));
   test(Array.isArray(block));pool.set(m.b,block);
   if(pool.size>8)pool.delete(pool.keys().next().value)
  }
  const q=block[m.j];test(q?.id===id&&q.zh?.routes?.length&&q.zh.routes.length===q.en?.routes?.length);
  return q
 }
 const within=(x,low,high)=>x==null||whole(x,low,high);
 function counters(table,valid,limit){
  if(table===undefined)return;
  test(obj(table));
  for(const [k,v] of Object.entries(table))test(valid(k)&&whole(v,0,limit))
 }
 function learning(p){
  counters(p.sessions,k=>actions.includes(k),96);
  counters(p.tutoring,k=>FIELDS.includes(k),96);
  if(p.sessions){
   const sum=Object.values(p.sessions).reduce((x,y)=>x+y,0);
   test(sum<=8*(p.grade-1)+2*p.term)
  }
  if(p.tutoring&&p.sessions){
   const n=Object.values(p.tutoring).reduce((x,y)=>x+y,0);
   test(n<=['peer','online','letter','video','coach'].reduce((s,k)=>s+(p.sessions[k]||0),0))
  }
  if(p.mastered!==undefined){
   test(obj(p.mastered));
   for(const [k,v] of Object.entries(p.mastered))test(knownTag(k)&&v===true)
  }
  if(p.reviewAt!==undefined){
   test(obj(p.reviewAt));const misses=new Set(p.misses);
   for(const [k,v] of Object.entries(p.reviewAt))test(validID(k)&&misses.has(k)&&whole(v,1,4*(p.grade-1)+p.term+1))
  }
 }
 function progress(p){
  test(list(p.logs,260)&&list(p.record,1200)&&list(p.misses,CATALOG.length)&&list(p.seen,3000));
  test(p.misses.every(validID)&&p.seen.every(validID)&&unique(p.misses)&&unique(p.seen));
  const delta=d=>{test(obj(d));for(const [k,v] of Object.entries(d))test([...attributes,'cash','age','grade'].includes(k)&&whole(v,-100,100))};
  if(p.showDelta!=null)delta(p.showDelta);
  if(p.banner!=null)test(pair(p.banner));
  if(p.lastAction!=null)test(actions.includes(p.lastAction));
  for(const l of p.logs){
   // The welcome entry is logged immediately before the first term starts.
   test(obj(l)&&whole(l.grade,1,p.grade)&&whole(l.term,l.grade===1?0:1,4)&&pair(l.msg));
   if(l.delta!=null)delta(l.delta)
  }
  for(const r of p.record){
   test(obj(r)&&whole(r.grade,1,p.grade)&&pair(r.name)&&real(r.pct)&&phasesDone.includes(r.status));
   test(real(r.max,1,100000)&&real(r.score,0,r.max)&&whole(r.when,0,240)&&Math.abs(r.pct-r.score*100/r.max)<=.051)
  }
  const scenes=new Set(SCENES.map(v=>v.id)),flags=new Set(SCENES.flatMap(e=>e.choices.map(v=>v.set).filter(Boolean)));
  test(list(p.storyIds,SCENES.length)&&unique(p.storyIds)&&p.storyIds.every(k=>scenes.has(k)));
  test(p.pending==null||scenes.has(p.pending)&&!p.storyIds.includes(p.pending));
  test(list(p.flags,SCENES.length*4)&&unique(p.flags)&&p.flags.every(k=>flags.has(k)));
  test(list(p.wins,100)&&p.wins.every(n=>typeof n==='string'&&n.length<=48));
  test(p.revision==null||list(p.revision,5000));
  if(p.cup!=null)test(whole(p.cup,1,13));
  if(p.aid!=null){
    const v=p.aid;fields(v,'u h path');
    if(Object.keys(v).length){
     test(str(v.u,100)&&whole(v.h,0,2)&&list(v.path,60));
     for(const t of v.path)test(list(t,16)&&t.length&&t.every(n=>whole(n,0,0x3fffffff)))
    }
  }
 }
 function schedule(p){
  test(list(p.agenda,550)&&whole(p.pos,0,p.agenda.length)&&obj(p.cohorts));
  const templates=new Map(),orders=new Set();
  const checkMark=m=>test(obj(m)&&str(m.n,200)&&str(m.enName,240)&&real(m.pct)&&real(m.w,0,100));
  for(const [k,c] of Object.entries(p.cohorts)){
   test(idx(k)&&whole(+k,1,13)&&obj(c)&&list(c.marks,100)&&real(c.last));
   for(const s of ['out','direct','team','egmo','egmoSet'])test(bool(c[s]));
   c.marks.forEach(checkMark)
  }
  for(const e of p.agenda){
   test(obj(e)&&str(e.n,200)&&str(e.enName,240)&&str(e.desc,5000,true)&&str(e.enDesc,5000,true));
   test(whole(e.m,1,12)&&whole(e.at,1,48)&&whole(e.coh,1,13)&&whole(e.openGrade,1,p.grade));
   test(e.coh===e.openGrade+(e.cohortOffset||0)&&whole(e.seed,0,2147483647)&&whole(e.order,0,p.agenda.length-1)&&real(e.line));
   test(e.when===(e.openGrade-1)*12+e.at&&whole(e.when,1,240)&&whole(e.level,1,5));
   test(!orders.has(e.order));orders.add(e.order);
   const history=p.id==='CHN'&&!!Cast.of(p)&&!p.girl&&Cast.girlsEvent(e)&&p.stats?.priorDivision>=e.openGrade&&
     (!!e.status||p.agenda[p.pos]===e&&p.ex?.event?.seed===e.seed);
   const key=e.openGrade+(history?100:0);
   if(!templates.has(key))templates.set(key,buildSchedule({id:p.id,grade:e.openGrade,girl:p.girl||history,jr:p.jr,prov:p.prov}));
   const match=templates.get(key).find(v=>v.n===e.n&&v.m===e.m&&v.at===e.at&&v.level===e.level&&v.side===e.side&&
     !!v.practice===!!e.practice&&!!v.final===!!e.final&&v.cohortOffset===e.cohortOffset&&JSON.stringify(v.papers)===JSON.stringify(e.papers));
   test(match);
   for(const k of ['pass','min','weight','direct','reuse','subjects','from','fromWeights','schoolKey'])test(JSON.stringify(e[k])===JSON.stringify(match[k]));
   // Never offer an imported description as a new instruction or lesson.
   e.desc=match.desc;e.enDesc=match.enDesc;e.enName=match.enName;
   test(e.line===simulation(e,{...p,grade:e.openGrade}));
   if(e.pass!=null)test(real(e.pass));if(e.min!=null)test(real(e.min));
   if(e.weight!=null)test(real(e.weight,0,100));
   if(e.side!=null)test(['trial','camp','girls','egmo','invite','score','imo','prize','prizeProof'].includes(e.side));
   if(e.status!=null)test(phasesDone.includes(e.status));
   if(e.from!=null)test(list(e.from,20)&&e.from.every(v=>str(v,200)));
   if(e.fromWeights!=null)test(list(e.fromWeights,20)&&e.fromWeights.length===e.from?.length&&e.fromWeights.every(x=>real(x,0,100)));
   if(e.subjects!=null)test(list(e.subjects,100)&&e.subjects.every(k=>k===null||FIELDS.includes(k)));
   if(e.side==='girls'&&!e.papers?.length)test(e.from?.length);
   test(list(e.papers,36)&&e.papers.every(validPaper));
  }
  if(p.phase==='event')test(p.agenda[p.pos]&&!p.agenda[p.pos].status)
 }
 function validPaper(s){
  if(!str(s,600)||!/^\d{1,5}\|(?:\d{1,3}[pqcv]\d{1,3} ?)+$/.test(s))return false;
  const n=parsePaper(s);
  return whole(n.mins,1,10000)&&n.items.length>0&&n.items.length<=100&&n.items.every(x=>whole(x.points,1,999))
 }
 const reviewTextKeys=['recognized','pivot','next','reply'];
 function reviewShape(f,allowLocal=false,limit=4000){
  if(!obj(f)||!['complete','incorrect','partial','unclear','gap'].includes(f.verdict))return false;
  if(!reviewTextKeys.every(k=>Object.hasOwn(f,k)&&str(f[k],limit)&&safeText(f[k])))return false;
  const local=allowLocal&&f.local===true;
  if(!Object.keys(f).every(k=>reviewTextKeys.includes(k)||k==='verdict'||k==='percent'||allowLocal&&k==='local'))return false;
  if(local)return (f.verdict==='incorrect'&&(f.percent===undefined||whole(f.percent,0,99)))||(f.verdict==='complete'&&f.percent===100);
  if(f.local!==undefined&&f.local!==false)return false;
  return whole(f.percent,0,100)&&(f.verdict==='complete')===(f.percent===100)
 }
 function privateParts(p){
  let removed=false;
  function strip(obj,keys){
   for(const k of keys)if(Object.hasOwn(obj,k)){
    if(obj[k]!==undefined&&obj[k]!==null&&obj[k]!==false&&obj[k]!=='')removed=true;
    delete obj[k]
   }
  }
  if(!FULL)strip(p,['aiMessage','storyDraft','aiDraft','privateNotes','storyReply']);
  else if(p.aiMessage!=null){
   const m=p.aiMessage;fields(m,'story choices lang');
   test(str(m.story,1800)&&['zh','en'].includes(m.lang)&&list(m.choices,8));
   for(const c of m.choices)test(obj(c)&&actions.includes(c.action)&&str(c.label,250))
  }
  if(Array.isArray(p.ex?.papers))for(const b of p.ex.papers)if(Array.isArray(b?.qs))for(const a of b.qs)if(obj(a)){
   if(!FULL){
    strip(a,['writing','attempt','feedback','feedbackLang','draft','writeCost','privateNotes','feedbackDraft'])
   }else{
    if(a.writing!=null)test(bool(a.writing));
    if(a.attempt!=null)test(str(a.attempt,5999,true));
    if(a.feedbackLang!=null)test(['zh','en'].includes(a.feedbackLang));
    if(a.feedback!=null){
     const f=a.feedback;
     test(str(a.attempt,5999)&&['en','zh'].includes(a.feedbackLang));
     if(!reviewShape(f,true)){
      // Older model responses could exceed the per-field limit. Recover only
      // otherwise valid feedback. The attempt, card choices and score stay intact.
      test(f?.local!==true&&reviewShape(f,false,30000)&&reviewTextKeys.some(k=>f[k].length>4000));
      delete a.feedback;delete a.feedbackLang;expiredReview.add(p)
     }
    }
   }
  }
  if(removed)stripped.add(p)
 }
 function stepCost(a,r,k){
  const n=r.steps.filter(s=>!s.method).length;if(!n||r.steps[k].method)return 0;
  const i=r.steps.slice(0,k).filter(s=>!s.method).length;
  const c=a.cost-(r.move?entryMinutes(a):0);return chargeStep(c,n,i,a.key)
 }
 function trick(p,x,a,m,rs){
  const z=a.trick;if(z==null)return;
  fields(z,'kind route step id minutes answer');
  test(['spark','pace','recall'].includes(z.kind)&&whole(z.route,0,rs.length-1));
  const r=rs[z.route];test(whole(z.step,0,r.steps.length-1));
  const step=r.steps[z.step];
  if(z.kind==='recall'){
   const memo=typeof RECALL==='undefined'?null:RECALL.find(v=>v.id===z.id);
   test(!!memo&&memo.min<=p.grade&&m.tags.includes(memo.tag)&&(p.tutoring?.[m.sub]||p.mastered?.[memo.tag]));
   if(z.answer!=null)test(whole(z.answer,0,memo.zh.options.length-1)&&z.answer<memo.en.options.length);
   test(z.minutes==null)
  }else if(z.kind==='pace'){
   test(!x.train&&whole(z.minutes,1,a.cost)&&z.minutes===Math.floor(stepCost(a,r,z.step)/2)&&z.id==null&&z.answer==null)
  }else{
   test(!step.multi&&!step.final&&(step.draw!=null||DecisionCards.uses(a,step))&&z.minutes==null&&z.id==null&&z.answer==null);
   const old=layoutStep({...a,trick:null},step,z.route,z.step),ids=layoutStep(a,step,z.route,z.step);
   test(ids.length<old.length||ids.some(i=>!old.includes(i)))
  }
 }
 function inspectQuestion(p,x,b,a,slot,paperNo,questionNo){
  fields(a,'id kind points lens key roll path answers explored paid cost mark tried ruledOut trick learnedTag retried usedHint writing attempt feedback feedbackLang writeCost digits pendingCards doubt flow perk easy changes');
  test(validID(a.id)&&a.kind===slot.kind&&a.points===slot.points);
  const m=registry.get(a.id);
  test(m.kind===(quickKind(a.kind)?'q':'p'));
  test(whole(a.key,0,1999999999)&&whole(a.cost,1,2*b.mins+1)&&whole(a.paid,0,b.mins));
  if(a.usedHint!==undefined)test(bool(a.usedHint));
  if(a.retried!==undefined)test(bool(a.retried));
  if(a.learnedTag!=null)test(m.tags.includes(a.learnedTag)&&p.mastered?.[a.learnedTag]===true);
  test(a.flow===cardFlow(a.id));
  test(p.easy?a.easy===true:a.easy===undefined);
  test(a.perk===(DecisionCards.perk(p,x.event,x.seed,paperNo,questionNo)||undefined));
  const f=a.lens;fields(f,'score correct slots costFactor lucky recalled');
  test(whole(f.score,0,100)&&whole(f.correct,1,3)&&whole(f.slots,3,7)&&real(f.costFactor,.6,1.35)&&bool(f.lucky));
  if(f.recalled!=null)test(m.tags.includes(f.recalled)&&p.mastered?.[f.recalled]===true);
  if(a.roll!=null){
   const h=a.roll;fields(h,'target quality years n slot match code kind');
   test(real(h.target,0,20000)&&within(h.n,0,50000)&&within(h.slot,0,10000)&&within(h.years,0,3000));
   for(const k of ['code','quality','match'])if(h[k]!=null)test(str(h[k],150,true))
   // Legacy notebook saves used choices (empty code and zero digits).
   // Preserve their option indices. A keypad requires the actual source format.
   const pr=x.event.revisit?{code:h.code===''?'':reviewKeypadCode(m),slot:1,kind:a.kind}:seatProfile({...p,grade:x.event.openGrade||p.grade},x.event,paperNo,questionNo);
   test(h.code===pr.code&&h.slot===pr.slot&&(!h.kind||h.kind===a.kind));
   const digits=typeof digitsFor==='function'?digitsFor({...pr,kind:a.kind}):0;
   test([0,2,3].includes(a.digits??0)&&(a.digits??0)===(digits??0));
   if(!x.event.revisit&&typeof formOK==='function')test(formOK(m,pr))
  }else bad();
  const record=adaptLesson(cardFor(a.id),a),rs=record.zh.routes;
  test(whole(a.path,-1,rs.length-1)&&obj(a.answers)&&obj(a.explored));
  if(a.easy){
   test(!Object.keys(a.answers).length&&!Object.keys(a.explored).length);
   test(['pendingCards','trick','attempt','writing','feedback','feedbackLang','writeCost','doubt','tried','ruledOut','usedHint'].every(k=>a[k]===undefined));
   test(a.changes===undefined||a.path>=0&&whole(a.changes,1,999999));
   test(a.retried===(a.changes?true:undefined));
   test(a.paid===(x.train||a.path<0?0:(1+(a.changes||0))*a.cost));
   test(a.path<0||!!rs[a.path].move);
   test(b.closed?a.mark===Easy.award(a,rs[a.path],x.event):a.mark==null);
   return
  }
  test(a.changes===undefined);
  if(a.ruledOut!==undefined)test(list(a.ruledOut,rs.length)&&unique(a.ruledOut)&&a.ruledOut.every(j=>whole(j,0,rs.length-1)&&rs[j].move&&j!==a.path));
  if(a.path===-1&&!a.ruledOut)test(!Object.keys(a.answers).length&&!Object.keys(a.explored).length&&!a.trick);
  if(a.doubt!==undefined){
    const r=rs[a.path];
    test(HalfCredit.allowed(p,x)&&paperNo<=x.pi&&r&&!r.dead&&whole(a.doubt,0,r.steps.length-1)&&HalfCredit.value(a,r,a.doubt)>0);
    test(a.doubt<=(a.answers[a.path]?.length||0)-(b.closed?1:0))
  }
  trick(p,x,a,m,rs);
  for(const [k,answers] of Object.entries(a.answers)){
   test(idx(k)&&+k<rs.length);
   const r=rs[+k];test(list(answers,r.steps.length));
   for(const [j,choices] of answers.entries()){
    const s=r.steps[j],other=record.en.routes[+k]?.steps?.[j];
    test(!!s&&!!other&&list(choices,s.options.length)&&choices.length>0&&unique(choices));
    test(s.order?choices.length===s.options.length:s.multi===true||choices.length===1);
    const visible=layoutStep(a,s,+k,j);
    test(choices.every(i=>whole(i,0,s.options.length-1)&&i<other.options.length&&visible.includes(i)));
    test(a.explored[k+':'+j]===true)
   }
  }
  if(a.pendingCards!==undefined){
   test(!b.closed&&paperNo===x.pi&&p.phase==='exam'&&obj(a.pendingCards));
   const pending=Object.entries(a.pendingCards);
   test(pending.length>0&&pending.length<=rs.length);
   if(a.path<0)test(Array.isArray(a.ruledOut));
   for(const [k,d] of pending){
    test(idx(k)&&+k<rs.length);
    const route=rs[+k];
    test(route&&!route.dead&&(!route.move||Array.isArray(a.tried)&&a.tried.includes(+k)));
    fields(d,'step values');
    test(whole(d.step,0,route.steps.length-1)&&d.step===(a.answers[k]?.length??0));
    const step=route.steps[d.step],other=record.en.routes[+k]?.steps?.[d.step],values=d.values;
    test(!!step&&!!other&&step.options.length===other.options.length&&!!step.multi===!!other.multi&&!!step.order===!!other.order);
    if(step.digits){
     const count=step.digits;
     const nativePad=!a.digits&&record.direct===true&&Number.isInteger(step.integer)&&step.integer===other.integer&&
       step.integer>=0&&step.integer<10**count&&step.options.length===10**count&&step.options[step.integer]===String(step.integer).padStart(count,'0');
     test(step.final&&count===other.digits&&(count===2||count===3)&&(count===a.digits||nativePad));
     test(list(values,count)&&values.length>0&&values.every(v=>whole(v,0,9)));
     if(values.length===count)test(layoutStep(a,step,+k,d.step).includes(Number(values.join(''))));
    }else{
     const visible=layoutStep(a,step,+k,d.step);
     test(list(values,visible.length)&&values.length>0&&(step.multi||values.length===1)&&unique(values));
     test(values.every(v=>whole(v,0,step.options.length-1)&&visible.includes(v)));
    }
   }
  }
  if(a.tried!=null)test(list(a.tried,rs.length)&&unique(a.tried)&&a.tried.every(j=>whole(j,0,rs.length-1)&&!!rs[j].move));
  if(a.path>=0&&rs[a.path].move)test(a.tried?.includes(a.path));
  for(let k of Object.keys(a.answers))if(rs[+k]?.move)test(a.tried?.includes(+k));
  let paid=x.train?0:entryMinutes(a)*(a.tried?.length||0);
  for(const [key,used] of Object.entries(a.explored)){
   test(/^(0|[1-9]\d*):(0|[1-9]\d*)$/.test(key)&&used===true);
   const [i,j]=key.split(':').map(Number),r=rs[i];test(r&&r.steps[j]);
   if(!x.train){
    let price=stepCost(a,r,j);
    if(a.trick?.kind==='pace'&&a.trick.route===i&&a.trick.step===j)price=Math.ceil(price/2);
    paid+=price
   }
  }
  test(paid===a.paid);
  if(b.closed){
   test(real(a.mark,0,a.points));
   const r=rs[a.path],ans=written(a);
   let award=0;
   if(!ans.length||!r||(quickKind(a.kind)&&!ans[r.steps.length-1]?.length)){
    award=blankCredit(x.event,a.points)
   }else if(r.dead)award=0;
   else if(quickKind(a.kind))award=right(r.steps.at(-1),ans[r.steps.length-1])?a.points:0;
   else{
    const w=r.steps.filter(s=>!s.method).length;
    let hits=0;
    for(const [i,st] of r.steps.entries()){
     if(st.method)continue;
     if(!right(st,ans[i]))break;
     hits++
    }
    const pieces=a.points===21?7:a.points;
    award=!w?0:hits===w?a.points:Math.floor(hits*pieces/w)*a.points/pieces
   }
   if(a.doubt!=null)award+=HalfCredit.extra(a,r);
   test(Math.abs(a.mark-award)<1e-7)
  }else test(a.mark==null)
 }
 // 存档按题卡的步骤记选项。题卡后来换过步骤的，那一题从头做，用掉的时间退回。
 // 换过的题在已经交了的卷子里，或者存档来自 3.3.0 及以前，就整场重考。
 function renew(p){
  const x=p.ex,e=x?.event;
  if(!['exam','report'].includes(p.phase)||!Array.isArray(x?.papers)||!obj(e)||x.papers.every(b=>list(b?.qs,100)&&b.qs.every(a=>a&&a.flow===cardFlow(a.id))))return;
  const stale=x.papers.flatMap((b,i)=>(list(b?.qs,100)&&b.qs||[]).filter(a=>a?.flow!==cardFlow(a?.id)).map(a=>({a,b,i})));
  if(p.phase==='exam'&&!e.drill&&stale.every(({a,i})=>obj(a)&&whole(a.flow,35,99)&&i>=x.pi)){
   const opened=stale.some(({a})=>a.path>=0);
   for(const {a,b} of stale){
    if(whole(a.paid,0,b.mins)&&real(b.spent))b.spent-=a.paid;
    for(const k of ['pendingCards','trick','attempt','writing','feedback','feedbackLang','writeCost','doubt','tried','ruledOut','usedHint','changes','retried','learnedTag'])delete a[k];
    Object.assign(a,{path:-1,answers:{},explored:{},paid:0,flow:cardFlow(a.id)})
   }
   renewed.set(p,opened?'some':'');return
  }
  test(['event','plan','year','end'].includes(x.returnPhase));
  if(e.drill){
   if(p.phase==='exam'&&!e.revisit&&p.left<2)p.left++;
   p.phase=x.returnPhase
  }else{
   // 已经出了成绩、还停在讲评页的，把这一条成绩收回，免得记两次。
   if(x.result&&p.record?.[0]?.when===(e.when||0)&&p.record[0].name?.zh===e.n)p.record.shift();
   p.phase='event'
  }
  p.ex=null;renewed.set(p,'all')
 }
 function exam(p){
  if(!['exam','report'].includes(p.phase)){p.ex=null;return}
  const x=p.ex;fields(x,'papers pi event train max seed score returnPhase result sample homeBonus');
  test(x.sample===undefined||x.sample===1||x.sample===2);
  const e=x.event;
  test(obj(e)&&str(e.n,200)&&str(e.enName,240)&&list(e.papers,36)&&e.papers.length>0&&e.papers.every(validPaper));
  test(list(x.papers,36)&&x.papers.length===e.papers.length&&whole(x.pi,0,x.papers.length-1));
  test(bool(x.train)&&x.train===!!(e.practice||e.drill)&&whole(x.seed,0,2147483647));
  test(['event','plan','year','end'].includes(x.returnPhase));
  if(!e.drill){
   const scheduled=p.agenda[p.pos];
   test(scheduled&&!scheduled.status&&e.n===scheduled.n&&e.coh===scheduled.coh&&e.seed===scheduled.seed&&e.when===scheduled.when&&JSON.stringify(e.papers)===JSON.stringify(scheduled.papers));
   test(x.returnPhase==='event'&&x.train===!!scheduled.practice&&x.seed===scheduled.seed);
   // Use saved scheduling history, not alternate attributes supplied by ex.
   x.event=clone(scheduled)
  }else{
   test(e.practice===true&&x.papers.length===1&&parsePaper(e.papers[0]).items.length===1);
   if(e.revisit)test(validID(e.revisit)&&e.revisit===x.papers[0]?.qs?.[0]?.id)
  }
  // Keep in-progress papers from 2.1 intact. A new sampled paper must
  // reproduce the same slots, weights, order and keyboard formats.
  if(x.sample===2)test(leagueFirstFormat(x.event));
  const plan=x.sample!=null?eventPlan(x.event,x.seed,x.sample):originalSpecs(x.event);
  test(!x.sample||plan.some(s=>s.compact));
  const ids=new Set();
  for(const [i,b] of x.papers.entries()){
   fields(b,'mins total ideas spent focus qs closed score');
   const spec=plan[i];
   test(b.mins===spec.mins&&b.total===spec.total&&whole(b.spent,0,b.mins)&&list(b.qs,100)&&b.qs.length===spec.items.length);
   test(whole(b.focus,0,b.qs.length-1)&&b.closed===(i<x.pi||i===x.pi&&p.phase==='report'));
   if(b.ideas==null)b.ideas=inspiration(p,b.qs.length);
   test(whole(b.ideas,1,Math.min(4,b.qs.length))&&b.qs.filter(z=>z?.trick!=null).length<=b.ideas);
   for(const [j,a] of b.qs.entries()){
    inspectQuestion(p,x,b,a,spec.items[j],i,spec.items[j].seat);test(!ids.has(a.id));ids.add(a.id);
    if(i>x.pi)test(a.path===-1&&!a.trick&&!a.attempt)
   }
   test(b.spent===sum(b.qs,q=>q.paid));
   if(b.closed)test(b.score===dec(sum(b.qs,q=>q.mark)));else test(b.score==null);
   if(i>x.pi)test(!b.spent)
  }
  test(x.papers.flatMap(b=>b.qs).filter(a=>a.doubt!=null).length<=1);
  test(x.max===sum(x.papers,b=>b.total)&&HomeCourt.validate(p,x));
  if(p.phase==='report'&&x.pi===x.papers.length-1){
   const r=x.result;test(obj(r)&&phasesDone.includes(r.status)&&bool(r.pass)&&real(r.pct)&&real(r.val)&&Math.abs(r.pct-x.score*100/x.max)<.00001);
   if(r.rival!=null)test(whole(r.rival,0,100));
   if(r.rank!=null)test(list(r.rank,50)&&r.rank.every(z=>obj(z)&&pair(z.who,80)&&real(z.percent)));
   if(r.weights!=null)test(list(r.weights,100)&&r.weights.every(z=>obj(z)&&str(z.n,250)&&str(z.enName,250)&&real(z.w,0,100)&&real(z.pct)))
  }else test(x.result==null)
 }
 function player(p){
  test(obj(p));tree(p);privateParts(p);renew(p);
  fields(p,'v id girl prov hero school distance jr talents subject grade personEdit age energy cash bond confidence logic memory focus speed creativity writing A N G C rival friend coach others sid phase lab term left logs record flags storyIds pending agenda cohorts wins seen misses revision learned solved streak banner pos lastAction aiMessage showDelta sessions tutoring ex aid cup mastered reviewAt stats easy');
  test(p.easy===undefined||bool(p.easy));
  test(p.stats?.methodOnly===(p.easy?1:undefined));
  test(p.v===2&&p.lab===false&&str(p.id,24)&&byId(p.id)&&(Object.hasOwn(PROV,p.prov)||p.id==='USA'&&Cast.index(p)===2&&p.prov==='加利福尼亚州'));
  test(whole(p.grade,1,12)&&whole(p.term,1,4)&&whole(p.age,6,17)&&p.age===Growth.age(p.grade));
  test(whole(p.distance??1,0,2));
  test(whole(p.school,0,2)&&FIELDS.includes(p.subject)&&bool(p.girl)&&bool(p.jr)&&phases.includes(p.phase));
  fields(p.talents,'insight focus creativity wealth luck');
  Cast.migrate(p);
  if(Cast.index(p))test(p.stats?.rosterVersion===31);
  test(Classmates.safe(p)&&Cast.safe(p)&&Growth.valid(p.talents,Cast.index(p))&&whole(p.left,0,2)&&whole(p.cash,0,12)&&whole(p.sid,0,2099999999));
  for(const k of attributes)test(whole(p[k],0,100));
  for(const k of ['solved','learned','streak'])test(whole(p[k],0,100000));
  test(p.streak<=p.solved);
  for(const name of ['hero','friend','coach','rival'])test(pair(p[name],80));
  test((Cast.of(p)||/^[\u3400-\u9fff·]{2,10}$/u.test(p.hero.zh))&&!/[\u3400-\u9fff]/u.test(p.hero.en));
  test(list(p.others,20)&&p.others.every(n=>pair(n,80)));
  if(p.stats!==undefined){
   test(obj(p.stats)&&PuzzleClub.valid(p));
   for(const [k,v] of Object.entries(p.stats))test(/^[A-Za-z][a-zA-Z0-9_]{0,47}$/.test(k)&&real(v,0,1000000))
  }
  progress(p);learning(p);schedule(p);exam(p);
  for(const r of p.record)test(HomeCourt.recordOK(p,r));
  Cast.realign(p);homeLog(p);WorldStage.migrate(p);test(Cast.safe(p)&&WorldStage.valid(p));
  return p
 }
 function parse(raw){
  if(typeof raw!=='string'||!raw||raw.length>maxChars)throw Error(t('存档为空或太大。','The save is empty or too large.'));
  let packet;
  try{packet=JSON.parse(raw)}catch{bad()}
  if(!obj(packet)||packet.version!==2||(packet.library!==INFO.fp&&packet.library!=='32e9ec485176'&&packet.library!=='4b76bdab245c'&&packet.library!=='fcc1e3b53d83'&&packet.library!=='0e9103e96dee'&&(!INFO.bridge||packet.library!==INFO.bridge)))throw Error(t('无法匹配这个存档的题库版本。','Use a save from the same version of this problem pool.'));
  fields(packet,'version library player legacy gallery extras');
  try{return Extras.stage(Memories.stage(Legacy.stage(player(packet.player),packet.legacy),packet.gallery),packet.extras)}catch(e){if(e?.kind)throw e;bad()}
 }
 return {player,parse,removed:p=>stripped.has(p),ack:p=>stripped.delete(p),
  validFeedback:f=>reviewShape(f),validText:(s,max)=>str(s,max)&&safeText(s),
  renewed:p=>renewed.get(p)||'',skippedFeedback:p=>expiredReview.has(p),ackFeedback:p=>expiredReview.delete(p)}
})();
function checkState(p){return SaveSafety.player(p)}
function parseSave(raw){
 // A rejected second file must not leave a previous import pending.
 if(typeof queuedSave!=='undefined')queuedSave=null;
 return SaveSafety.parse(raw)
}
function storeObj(p){
 if(!p||p.lab)throw Error(t('独立练习不写入生涯存档。','Standalone practice cannot replace a career save.'));
 return {version:2,library:INFO.fp,player:p}
}
// 不属于某一局的进度：长廊、每日五题、闯关纪录、纪念物。只写进导出的文件，读入时和本机的合在一起，取好的。
const Extras=(()=>{
 const parts=()=>({hall:Hall,daily:Daily,rush:Rush,keepsakes:Quests,proofs:Proofs}),staged=new WeakMap();
 const packet=()=>Object.fromEntries(Object.entries(parts()).map(([k,x])=>[k,x.packet()]));
 function stage(p,x){if(x&&typeof x==='object'&&!Array.isArray(x))staged.set(p,x);return p}
 // 没加密的旧文件不收，和成就、传承点一样。
 function accept(p){
  const x=p&&staged.get(p);if(!x)return;
  staged.delete(p);if(!fromOldFile(p))for(const [k,part] of Object.entries(parts()))part.accept(x[k])
 }
 return {packet,stage,accept}
})();
function portableSave(p){
 const payload=storeObj(p),history=Legacy.packet();
 if(history)payload.legacy=history;
 const gallery=Memories.packet();if(gallery.length)payload.gallery=gallery;
 return payload
}
let restoringCareer=false;
function persist(){
 if(!game||game.lab||ui!=='life'||restoringCareer)return;
 savedGame=game;
 try{Legacy.record(game);savedOk=storeLocal(saveName(0),JSON.stringify(portableSave(game)))&&Legacy.flush()}catch{savedOk=false}
}
function loadSlot(i){const raw=readLocal(saveName(i));return raw?SaveSafety.parse(raw):null}
// 题包没下载到（e.kind）不等于没有存档，要照实报错，不能当成空位。
function readSilent(i=0){try{return loadSlot(i)}catch(e){if(e?.kind)throw e;return null}}
// 3.3.0 及以前导出的明文存档，读入后一直带着这个标记。
const fromOldFile=p=>p?.stats?.oldFile===1;
function saveMenu(){
 const s=ui==='life'&&game&&!game.lab?game:savedGame;
 const who=p=>p?[displayName(p),gradeName(p.grade),p.easy?t('简单','Easy'):'',fromOldFile(p)?t('旧版存档','Old file'):''].filter(Boolean).map(esc).join('　'):t('空位','Empty');
 const broken=[0,1,2,3].some(i=>{readSilent(i);return Vault.altered(saveName(i))});
 Kit.sheet(t('存档','Saves'),`<p>${t('进度会自动保存在这台设备上。换设备或清理浏览器之前，先导出一份。','Progress saves automatically on this device. Export a copy before switching devices or clearing your browser.')}</p>
  ${broken?`<p class="bad">${t('有一份存档被改动过，读不出来。','One save has been altered and cannot be read.')}</p>`:''}
  <div class="quick">${Kit.side('export',ic('save')+t('导出存档','Export'),!s)}${Kit.side('import',ic('folder')+t('读入存档','Import'))}</div>
  <div class="slotsList">${numbers(3).map(i=>{const p=readSilent(i+1);return `<div class="pairRow"><span>${t('存档 ','Slot ')}${Kit.num(i+1)}<small>${who(p)}</small></span><span class="quick">${Kit.side('writeSlot:'+(i+1),t('保存','Save'),!s)}${Kit.side('readSlot:'+(i+1),t('读取','Load'),!p)}</span></div>`}).join('')}</div>
  <p>${t('存档文件是加密的，改过就读不出来。','Save files are encrypted. An edited file will not load.')}</p>`)
}
async function resumeState(p){
 if(!p)return;
 await Files.holdSave(p);
 const removed=SaveSafety.removed(p),again=SaveSafety.renewed(p),skippedFeedback=SaveSafety.skippedFeedback(p);
 // Parse first. No storage or active career is replaced on a validation error.
 const next=checkState(JSON.parse(JSON.stringify(p)));
 const previous={game,ui,activeCards,paperDraft,savedGame,savedOk};
 game=next;paperDraft=[];restoringCareer=true;
 try{
   if(next.ex)await hydrate();else activeCards=new Map();
   restorePendingCards();
   ui='life';refresh();
   Legacy.accept(p);Memories.accept(p);Extras.accept(p);Memories.sync(game);restoringCareer=false;refresh(false);
   if(typeof queuedSave!=='undefined')queuedSave=null;
   if(skippedFeedback||SaveSafety.skippedFeedback(next)){
    SaveSafety.ackFeedback(p);SaveSafety.ackFeedback(next);
    toast(t('已恢复作答和草稿。过长的旧反馈已略过，可以重新请求。','Your answers and draft were restored. An oversized review was skipped. You can request it again.'))
   }
   if(removed||SaveSafety.removed(next)){
    SaveSafety.ack(p);SaveSafety.ack(next);
    toast(t('已移除个人草稿和模型内容，原文件不变。','Personal drafts and model content were removed from this copy.'))
   }
   // 几句话只来得及看一句，重考最要紧，放最后。
   const redo=again||SaveSafety.renewed(next);
   if(redo==='all')toast(t('题卡换了新版，没考完的这一场重新考。其他进度都在。','The cards have been updated, so this paper starts again. Everything else is as you left it.'));
   else if(redo)toast(t('有的题换了新版，要重新做，用掉的时间已经退回。','Some problems have been updated. Redo those; the time they took is back on the clock.'));
 }catch(e){
    game=previous.game;ui=previous.ui;activeCards=previous.activeCards;paperDraft=previous.paperDraft;
    savedGame=previous.savedGame;savedOk=previous.savedOk;
    throw e
 }finally{restoringCareer=false}
}
function exportData(){
 const p=game&&!game.lab?game:savedGame;
 if(p)saveFile('Road-to-IMO-v'+VERSION+'-G'+p.grade+'-T'+p.term+'-'+Date.now()+'.json',Vault.wrap(JSON.stringify({...portableSave(p),extras:Extras.packet()})))
}
