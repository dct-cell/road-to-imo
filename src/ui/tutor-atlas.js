// Career training only. The contest calendar and its qualifications stay separate.
const TutorAtlas=(()=>{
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
 // 每门课到场、上网各算一条。
 const offers=p=>list(p).flatMap(c=>[...(hasVisit(c)?['visit']:[]),...(hasRemote(c)?['remote']:[])].map(m=>({c,...offer(p,c,m)})));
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
  const z=offer(p,c,method);
  if(z.gate)return false;
  const message=journal(c,p,z);
  invalidateTrainingPlan(p);
  countEvent(p,z.key);
  trainMemory(p,c.skill);p.left--;
  p.showDelta=Growth.apply(p,z.effect);
  p.lastAction=c.skill;p.banner=message;
  FiveStudy.logMath(p,c.skill);
  logPair(p.banner,p.showDelta);refresh(false);
  return true
 }
 return {list,offer,offers,take}
})();
