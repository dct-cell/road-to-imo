// Career training only. The contest calendar and its qualifications stay separate.
const TutorAtlas=(()=>{
 const views=new WeakMap();
 const province=(p,c)=>c.prov===p.prov?0:!c.prov?1:2;
 const hasVisit=c=>!!c.prov&&c.mode!=='online';
 const hasRemote=c=>c.mode!=='onsite';
 const topics=c=>c.subjects?.length?c.subjects:FIELDS;
 const season=c=>c.terms?.length?c.terms:[1,2,3,4];
 const defaultMethod=c=>hasVisit(c)?'visit':'remote';
 // Save keys only accept letters, digits and underscores. Keep IDs independent
 // of list order, language, subject and attendance method.
 const ref=c=>'Atlas_'+c.id.replaceAll('_','_u').replaceAll('-','_h');
 const slot=p=>p?.id==='CHN'&&!p.lab&&p.phase==='plan'&&!p.pending&&!p.ex&&p.left>0;
 function list(p){
  if(p?.id!=='CHN')return [];
  return InstituteData.slice().sort((a,b)=>province(p,a)-province(p,b))
 }
 function offer(p,c,method=defaultMethod(c)){
  const remote=method==='remote';
  const closed=gate=>({gate,remote,cost:0,travel:0,fee:0,effect:{}});
  if(p?.id!=='CHN'||p.lab)return closed(t('仅限中国大陆生涯','Mainland China careers only'));
  if(!['remote','visit'].includes(method)||(remote?!hasRemote(c):!hasVisit(c)))
   return closed(t('没有这种授课方式','This format is unavailable'));
  if(!FIELDS.includes(p.subject))return closed(t('请选择训练科目','Choose a subject'));
  // Share all existing access, grade, school, advancement and scaling rules.
  const z=accessTo(p,{...c,ref:ref(c)},method);
  const away=!remote&&province(p,c)===2;
  const extra=away?2:0;
  const fee=c.access==='register'?1:0,cost=z.cost+extra,travel=cost-fee;
  if(away){
   z.effect.cash=-cost;
   z.effect.energy-=4;
  }
  let gate=z.gate;
  if(p.phase!=='plan'||p.ex)gate=t('请回到训练日程再报名','Return to your training schedule to enroll');
  else if(p.pending)gate=t('先回应校园事件','Resolve the story first');
  else if(['sichuan','hunan'].includes(c.id)&&(c.prov!==p.prov||!p.agenda?.some(e=>e.n==='全国高中数学联赛'&&e.openGrade===p.grade&&e.status==='next'&&!e.practice&&!e.side)))
   gate=t('限本省本学年高联入选省队的队员','For this year’s provincial team, selected locally through the League');
  else if(eventData(p,z.key))gate=t('本学年已参加','Attended this school year');
  else if(p.grade>=c.min&&p.grade<=c.max&&topics(c).includes(p.subject)&&!season(c).includes(p.term))
   gate=t(`第 ${season(c).join('、')} 学段开课`,`${season(c).length===1?'Term':'Terms'} ${season(c).join(', ')} only`);
  else if(!gate&&p.left<1)gate=t('本学段没有剩余时段','No slots left this term');
  else if(!gate&&p.cash<cost)gate=t('预算不足','Not enough credits');
  else if(!gate&&p.energy+z.effect.energy<0)gate=t('精力不足，请先休息','Rest before training');
  return {...z,gate,remote,cost,travel,fee,away}
 }
 function modes(p,c,f){
  if(f==='local')return hasVisit(c)&&c.prov===p.prov?['visit']:[];
  if(f==='away')return hasVisit(c)&&c.prov!==p.prov?['visit']:[];
  if(f==='remote')return hasRemote(c)?['remote']:[];
  return [...(hasVisit(c)?['visit']:[]),...(hasRemote(c)?['remote']:[])]
 }
 function choice(p,c,z){
  const action=z.remote?t('上网课','Join online'):z.away?t('跨省到场','Travel'):t('到场训练','Attend');
  const spend=t(`预算 ${z.cost} · 精力 ${-z.effect.energy}`,`${z.cost} ${z.cost===1?'credit':'credits'} · ${-z.effect.energy} energy`);
  const bill=t(`报名 ${z.fee} + 交通 ${z.travel}`,`Fee ${z.fee} + travel ${z.travel}`);
  const gains=Growth.apply({...p},z.effect);
  const benefit=Object.entries(gains).filter(([,n])=>n>0).map(([k,n])=>skillName(k)+' +'+n).join(' · ');
  const title=z.remote?t('网课','Online'):z.away?t('跨省','Travel'):t('本地','Local');
  return `<div class="taOffer${z.gate?' taLocked':''}">
   <div><strong>${esc(spend)}</strong><small>${esc(bill)}</small></div>
   ${btn('campTake:'+c.id+':'+(z.remote?'remote':'visit'),esc(z.gate?title:action),'taEnroll',!!z.gate,`aria-label="${esc(L(c.title)+' · '+action+' · '+topicName(p.subject)+' · '+spend)}"`)}
   <p>${esc(z.gate||benefit||t('相关能力已满','Skills at maximum'))}</p>
  </div>`
 }
 function card(p,{c,offers,ready}){
  const type=({camp:t('训练营','Camp'),club:t('社团','Club'),class:t('课程','Course')})[c.kind];
  const where=c.prov?L(c.city):t('全国网课','Nationwide online');
  const grade=c.min===c.max?gradeName(c.min):t(gradeName(c.min)+'至'+gradeName(c.max),`Grades ${c.min}–${c.max}`);
  const terms=season(c),when=terms.length===4?t('全学年','All terms'):t(`第 ${terms.join('、')} 学段`,`${terms.length===1?'Term':'Terms'} ${terms.join(', ')}`);
  const range=topics(c).length===4?t('四科任选','Any subject'):topics(c).map(topicName).join(' / ');
  const citation=c.year?t(`${c.year} 年资料`,`${c.year} record`):t('资料出处','Source');
  const reference=c.source?sourceLine(citation,c.source):c.year?`<small>${esc(citation)}</small>`:'';
  return `<article class="taCard${ready?' taReady':''}">
   <div class="taRow"><b>${esc(where)} · ${esc(type)}</b><span>${esc(gateLabels()[c.access])}</span></div>
   <h4>${esc(L(c.title))}</h4>
   <div class="taRange">${esc([grade,when,range].join(' · '))}</div>
   <p class="taDetail">${esc(L(c.detail))}</p>
   <div class="taBottom"><div class="taModes">${offers.map(z=>choice(p,c,z)).join('')}</div>${reference}</div>
  </article>`
 }
 function open(filter='all',subject='all'){
  const p=game;
  if(p?.id!=='CHN'||p.lab)return false;
  const f=filter==='local'?'local':['remote','online'].includes(filter)?'remote':
   ['away','travel','visit','cross'].includes(filter)?'away':'all';
  const s=FIELDS.includes(subject)?subject:'all',target=s==='all'?p.subject:s;
  views.set(p,{target,term:p.term,grade:p.grade,left:p.left,original:p.subject});
  const view={...p,subject:target};
  const rows=list(p).flatMap(c=>{
   if(s!=='all'&&!topics(c).includes(s))return [];
   const offers=modes(p,c,f).map(method=>offer(view,c,method));
   return offers.length?[{c,offers,ready:offers.some(z=>!z.gate)}]:[]
  });
  rows.sort((a,b)=>Number(b.ready)-Number(a.ready)||province(p,a.c)-province(p,b.c));
  const tab=(k,label,group)=>{
   const active=group?k===s:k===f;
   return btn('tutorAtlas:'+(group?f:k)+':'+(group?k:s),esc(label),'taTab',false,`aria-pressed="${active}"`)
  };
  const filters=[['local',t('本地','Local')],['away',t('跨省','Travel')],['remote',t('网课','Online')],['all',t('全部','All')]];
  const summary=[R(p.prov),gradeName(p.grade),t(`第 ${p.term} 学段`,`Term ${p.term}`)].filter(Boolean).join(' · ');
  const ready=rows.filter(x=>x.ready).length;
  const label=t(`本次练${topicName(target)}，报名即占用 1 个时段。每门课每学年限一次，线上线下共用名额。`,
   `Train in ${topicName(target).toLowerCase()}. Enrolling uses one slot. Each course is available once per school year across both formats.`);
  const empty=t('当前范围没有这门课。换个地区或科目再看。','No courses match. Try another location or subject.');
  pop(t('竞赛课程与训练营','Courses & camps'),`<section class="taBoard">
   <div class="taNav">
    <div class="taSummary"><strong>${esc(summary)}</strong>${PuzzleClub.menu(p,'mini')}
     <span>${t('时段','Slots')} <b>${p.left}</b></span><span>${t('预算','Credits')} <b>${p.cash}</b></span><span>${t('精力','Energy')} <b>${p.energy}</b></span>
    </div>
    <div class="taFilters">
     <div role="group" aria-label="${t('地区与形式','Location and format')}">${filters.map(([k,n])=>tab(k,n,false)).join('')}</div>
     <div role="group" aria-label="${t('科目','Subject')}">${tab('all',t('全科','All subjects'),true)}${FIELDS.map(k=>tab(k,topicName(k),true)).join('')}</div>
    </div>
   </div>
   <div class="taCaption"><strong>${t(`可参加 ${ready} 项`,`${ready} available`)}</strong><span>${esc(label)}</span></div>
   <p class="taNote">${t('课程安排、门槛与费用为游戏设定。训练不授予参赛或晋级资格。','Schedules, entry rules and costs are simulated. Training does not grant contest entry or qualification.')}</p>
   ${rows.length?`<div class="taCards">${rows.map(x=>card(view,x)).join('')}</div>`:`<div class="taEmpty">${empty}</div>`}
  </section>`);
  return true
 }
 function journal(c,p,z){
  const special=CampLines.get(c.id,p);
  const notes={
   mock:['复盘模拟卷时，你给最费时的那一步换了个做法。','You found a quicker way through the slowest step on your practice paper.'],
   video:['你暂停讲解，先在草稿纸上补完了下一步。','You paused the lesson to work out the next step on paper.'],
   peer:['同伴换了个解法，你们把两条路的共同一步圈了出来。','Your partner used a different approach. You circled the step both arguments shared.'],
   online:['你把刚才没听懂的一步问清楚，合上笔记又做了一遍。','You asked about a tricky step, then tried it again with your notes closed.'],
   letter:['批注里的问号提醒你检查边界。你补写了遗漏的一种情况。','A question mark in the margin prompted you to cover a missing boundary case.'],
   coach:['教练问你这一步用了哪条条件。你回到题面，把它标了出来。','Your coach asked which assumption justified the step. You found it and underlined it.'],
   study:['你把两道题并排写下，在相似的条件下画了一道线。','You put two problems side by side and underlined the conditions they shared.']
  };
  const line=special||pair(...notes[c.skill]);
  return onBoth(()=>`${L(c.title)} · ${topicName(p.subject)} · ${z.remote?t('网课','Online'):t('到场','In person')}　${L(line)}`)
 }
 function take(id,method){
  const p=game;
  if(ui!=='life'||!slot(p)||!['visit','remote'].includes(method))return false;
  const c=list(p).find(x=>x.id===id);
  if(!c)return false;
  const v=views.get(p);
  const target=v&&v.term===p.term&&v.grade===p.grade&&v.left===p.left&&v.original===p.subject?v.target:p.subject;
  const preview={...p,subject:target},z=offer(preview,c,method);
  if(z.gate)return false;
  const message=journal(c,preview,z);
  views.delete(p);
  invalidateTrainingPlan(p);
  p.subject=target;
  countEvent(p,z.key);
  trainMemory(p,c.skill);p.left--;
  p.showDelta=Growth.apply(p,z.effect);
  p.lastAction=c.skill;p.banner=message;
  FiveStudy.logMath(p,c.skill);
  logPair(p.banner,p.showDelta);refresh(false);
  return true
 }
 return {list,offer,open,take}
})();
