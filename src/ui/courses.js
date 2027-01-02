// 课程和活动：校内面批、本地项目、外地集训、线上课程，都在这一张列表里。名额、费用和门槛由原来的规则算。
const Courses=(()=>{
 const places=p=>[['open',t('能参加','Open now')],['near',t('本地','Local')],...(p.id==='CHN'?[['away',t('外地','Travel')]]:[]),['online',t('线上','Online')]];
 const kinds=()=>({...courseLabels(),club:t('社团','Club')});
 const grades=(a,b)=>a===b?gradeName(a):t(gradeName(a)+'到'+gradeName(b),`Grades ${a}–${b}`);
 function rows(p){
  const busy=p.pending?t('先回应校园事件','Resolve the story first'):!p.left?t('本学段没有时段了','No slots left this term'):'',out=[],off=localOffer(p);
  out.push({title:t('找教练面批','Meet your coach'),by:L(p.coach),place:'near',act:'schoolAction:mentor',cost:0,effect:off.effect,
   gate:off.reason||busy||(p.energy+off.effect.energy<0?t('精力不足','Rest first'):''),
   fact:off.suited?'':t('这个专题超出了教练平时带的范围，面批以基础为主。','This topic is beyond your coach’s usual range, so the session covers the basics.')});
  for(const c of programsFor(p)){
   if(c.kind==='teacher'||c.access==='teacher')continue;
   for(const m of c.mode==='mixed'?['visit','remote']:['default']){
    const z=accessTo(p,c,m);
    out.push({title:L(c.title),by:[z.remote?'':L(c.city),kinds()[c.kind],grades(trainingMinGrade(p,c),c.max)],place:z.remote?'online':'near',act:`schoolAction:${c.ref}:${m}`,cost:z.cost,effect:z.effect,gate:z.gate||busy,fact:L(c.fact),url:c.url})
   }
  }
  for(const x of TutorAtlas.offers(p))out.push({title:L(x.c.title),by:[x.remote?'':L(x.c.city),kinds()[x.c.kind],grades(x.c.min,x.c.max)],place:x.remote?'online':x.away?'away':'near',act:`campTake:${x.c.id}:${x.remote?'remote':'visit'}`,cost:x.cost,effect:x.effect,gate:x.gate,fact:L(x.c.detail),url:x.c.source});
  return out.sort((a,b)=>!!a.gate-!!b.gate)
 }
 function row(p,x){
  const gain=x.gate?'':Kit.gains(Growth.apply({...p},x.effect),['energy','cash']),by=[x.by].flat().filter(Boolean).join('　');
  const cost=`${x.effect.energy<0?`<em>${ic('bolt')}${Kit.num('−'+-x.effect.energy)}</em>`:''}${x.cost?`<em>${ic('coin')}${Kit.num('−'+x.cost)}</em>`:''}`;
  const more=x.fact||x.url?`<details><summary>${esc(by)}</summary>${x.fact?`<p>${esc(x.fact)}</p>`:''}${x.url?sourceLine(t('资料出处','Source'),x.url):''}</details>`:`<span class="by">${esc(by)}</span>`;
  return `<article class="course${x.gate?' shut':''}"><div><strong>${esc(x.title)}</strong>${more}${x.gate?`<span class="by">${esc(x.gate)}</span>`:`<span class="gains">${gain}</span>`}</div>
   ${x.gate?'':btn(x.act,`${t('去练','Go')}<span class="cost">${cost}</span>`,'sideAct',false,`aria-label="${esc(t('去练','Go')+' '+x.title)}"`)}</article>`
 }
 function open(place='open'){
  const p=game;if(!p||p.lab||p.phase!=='plan')return;
  const all=rows(p),list=all.filter(x=>place==='open'?!x.gate:x.place===place);
  Kit.sheet(t('课程和活动','Courses and activities'),`<div class="subjects plain">${FIELDS.map(k=>btn(`courseArea:${k}:${place}`,topicName(k),p.subject===k?'on':'',false,`aria-pressed="${p.subject===k}"`)).join('')}</div>
   <div class="tabs">${places(p).map(([k,n])=>btn('courses:'+k,n,k===place?'active':'',false,`aria-pressed="${k===place}"`)).join('')}</div>
   ${list.length?`<div class="courses">${list.map(x=>row(p,x)).join('')}</div>`:`<p>${place==='open'?esc([...new Set(all.map(x=>x.gate))].find(x=>/时段|slot|精力|Rest|校园|story/.test(x))||t('这一科眼下没有能参加的。换一科，或者过一学段再来。','Nothing is open for this subject right now. Try another subject, or come back next term.')):t('这里没有这一类。','Nothing here.')}</p>`}
   <details><summary>${t('这里的训练条件','Training around here')}</summary><p>${esc(scheduleNote(p))}</p>${environmentEvidence(p)}<p>${t('排期、名额和费用都是游戏设定，不会真的报名。','Dates, places and costs are part of the game. Nothing is really booked.')}</p></details>`)
 }
 return {open}
})();
