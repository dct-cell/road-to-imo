// Personal bests are merged by maximum, never by addition.
const Trophies=(()=>{
 const items=[
 ['solved',1,0,'pencil','第一笔','First steps','在生涯里完整解出一道题','Solve your first problem in a career'],
 ['solved',10,1,'check','小试锋芒','Getting started','在同一局里解出 10 题','Solve 10 problems in one career'],
 ['solved',50,2,'book','厚厚的草稿本','A full notebook','在同一局里解出 50 题','Solve 50 problems in one career'],
 ['streak',3,1,'star','一气呵成','On a roll','连续 3 道题拿到满分','Earn full credit on 3 problems in a row'],
 ['subjects',4,2,'compass','四科齐头并进','All four subjects','一局内在四个学科各解出至少一题','Solve a problem in each of the four subjects in one career'],
 ['proof',1,1,'proof','写下证明','Proof in hand','不用提示、特技或教练反馈，完整解出一道证明题','Finish a proof without hints, moves or written feedback'],
 ['hard',1,3,'crown','越过五星','Five-star climb','独立解出一道难度至少 5.0 星的证明题','Solve a proof rated 5.0 stars or higher without assistance'],
 ['change',1,0,'switch','换条路走','Change of plan','试过走不通的起手后，换路解出同一题','Solve a problem after trying a blocked opening'],
 ['two',1,2,'route','两条路都通','Both ways work','同一题保留两条完整且正确的路线','Complete two correct routes on the same problem'],

 ['repaired',1,0,'review','再试一次','Second chance','在错题本里把一道旧题做对','Solve a missed problem in the review notebook'],
 ['mastered',1,1,'book','举一反三','Lesson learned','隔一个学段独立重做错题，领悟一个考点','Master a topic by solving a past mistake unaided in a later term'],
 ['mastered',5,2,'idea','错题成册','Lessons from mistakes','同一局从错题中领悟 5 个不同考点','Master 5 topics through review in one career'],
 ['spark',1,0,'idea','抓住灵感','A bright idea','使用灵机一动后解出该题','Solve a problem using Flash of insight'],
 ['actions',4,0,'study','换种学法','Try a new approach','一局尝试 4 种不同训练，休息不计','Use 4 different training activities in a career, excluding rest'],
 ['online',3,1,'book','云端同窗','Online classroom','在同一局上 3 次直播小班课','Attend 3 live online classes in one career'],
 ['bond',32,1,'team','好搭档','Study partners','同伴默契达到 32','Reach 32 rapport'],
 ['timed',5,1,'calendar','与时间赛跑','Against the clock','在同一局完成 5 次限时训练','Finish 5 timed training sessions in one career'],
 ['qualify',1,1,'flag','晋级','Through to the next round','在一次主线选拔中晋级','Advance in a national selection round'],
 ['comeback',1,2,'switch','明年再战','Back in contention','在同一局落选后，于后续学年再次晋级','Qualify in a later school year after missing a cutoff'],
 ['perfect',1,2,'medal','满分答卷','A perfect paper','在至少有 3 题的正式选拔试卷上取得满分','Earn full marks on a selection paper with at least 3 problems'],

 ['camp',1,1,'compass','集训报到','Training camp','在生涯中实际参加一次选拔集训','Attend a selection camp in your career'],
 ['egmo',1,2,'flag','女子代表队','EGMO team','赢得一次 EGMO 代表队席位','Earn an EGMO team place'],
 ['teams',1,2,'trophy','六人名单','Making the team','完成一条国家队入选路线','Finish a career on a national team'],
 ['firstGrade',1,3,'crown','从一年级走来','All the way','从一年级开始并最终入选国家队','Make the national team in a career begun in Grade 1'],
 ['teams',3,2,'globe','三地之旅','Three paths','从 3 个不同地区入队','Make the team in 3 different regions'],
 ['teams',10,3,'globe','走遍半程','Half the map','从 10 个不同地区入队','Make the team in 10 different regions'],
 ['imoFinish',1,2,'globe','两天六题','Six problems, two days','完成 IMO 正赛两天的试卷','Complete both days of the IMO'],
 ['imoGold',1,2,'trophy','金牌时刻','A gold medal','在 IMO 正赛获得金牌','Win gold at the IMO'],
 ['imoPerfect',1,3,'crown','六题全解 · 满分金牌','Perfect Gold · 42/42','在同一届 IMO 正赛六题各得 7 分','Score 7 on every problem in one IMO'],
 ['mpPrize',1,2,'idea','奖学金到账','Prize money','在 MPfG 主赛中赢得课程预算','Earn study credits at the Math Prize for Girls'],
 ['teams',20,3,'trophy','二十条路','All twenty paths','完成全部 20 条入选路线','Make the team in all 20 regions']
 ];
 const max=Object.create(null);
 for(const [key,n] of items)max[key]=Math.max(max[key]||0,n);
 const ranks=['bronze','silver','gold','platinum'];
 const rankLabel=i=>t(['铜章','银章','金章','白金章'][i],['Bronze','Silver','Gold','Platinum'][i]);
 const idOf=a=>a[0]+a[1],ready=(a,p)=>(p[a[0]]||0)>=a[1],title=a=>a[EN?5:4];
 const notes=new Set();let recent=[];
 function valid(b){
  if(b===undefined)return {};
  if(!b||Array.isArray(b)||typeof b!=='object'||Object.entries(b).some(([k,v])=>!Object.hasOwn(max,k)||!Number.isInteger(v)||v<0||v>max[k]))throw Error('Invalid award data');
  return {...b}
 }
 function merge(a,b){
  const out=valid(a);
  for(const [k,v] of Object.entries(valid(b)))out[k]=Math.max(out[k]||0,v);
  return out
 }
 // Observe the sealed paper, not the temporary marks while editing a draft.
 function paper(p,b,ex){
  if(p.lab||p.easy||!b.closed)return;
  const s=p.stats??={},e=ex.event;
  if(!e.practice&&!e.drill&&!e.side&&b.qs.length>=3&&b.score===b.total)s.awPerfect=1;
  for(const a of b.qs){
   if(a.mark!==a.points||!written(a).length)continue;
   const m=currentMeta(a),r=currentText(a);
   s['aw'+m.sub]=1;
   if(!quickKind(a.kind)&&!a.usedHint&&!a.trick&&!a.feedback){
    s.awProof=1;
    if(m.d>=5&&m.group==='proof')s.awHard=1
   }
   if(a.tried?.some(i=>r.routes[i]?.dead))s.awChange=1;
   if(a.trick?.kind==='spark')s.awSpark=1;
   if(e.revisit===a.id&&e.drill&&!Quests.is(e))s.awReview=1;
   const count=new Set(r.routes.map((route,i)=>!route.dead&&route.steps.length&&route.steps.every((step,j)=>{
    const values=a.answers[i]?.[j];
    return values?.length&&right(step,values)
   })?(route.original??i):null).filter(i=>i!==null)).size;
   if(count>1)s.awTwo=1
  }
 }
 function streak(p){
  if(!p.lab&&!p.easy&&p.streak>0){
   const s=p.stats??={};s.awStreak=Math.max(s.awStreak??0,Math.min(3,p.streak))
  }
 }
 const teamRuns=book=>(book.runs||[]).filter(r=>r.length===3&&r[2]===2);
 const regions=book=>new Set(teamRuns(book).map(r=>r[1]));
 function observe(p,book){
  if(!p||p.lab||p.easy)return false;
  const s=p.stats||{},h=p.sessions||{},best=book.best??={};
  const passes=p.record.filter(r=>['team','direct','next'].includes(r.status));
  const hasTeam=p.phase==='end'&&!!p.cup&&teamRuns(book).some(r=>r[0]===p.sid&&r[1]===p.id);
  const scores={
    solved:p.solved,streak:Math.max(p.streak,s.awStreak||0),
    proof:s.awProof,hard:s.awHard,change:s.awChange,two:s.awTwo,
    subjects:FIELDS.filter(k=>s['aw'+k]===1).length,
    spark:s.awSpark,repaired:s.awReview,mastered:Object.keys(p.mastered||{}).length,
    online:h.online,timed:h.mock,bond:p.bond>4?p.bond:0,
    actions:Object.entries(h).filter(([k,v])=>k!=='rest'&&v>0).length,
    qualify:+!!passes.length,perfect:s.awPerfect,
    comeback:+passes.some(y=>p.record.some(x=>x.grade<y.grade&&x.status==='cut')),
    camp:+p.agenda.some(e=>e.side==='camp'&&e.status==='camp'),
    imoFinish:+!!WorldStage.record(p),imoGold:+['imoPerfect','imoGold'].includes(WorldStage.record(p)?.status),imoPerfect:+(WorldStage.record(p)?.status==='imoPerfect'&&WorldStage.record(p).score===42),mpPrize:+!!s.mathPrizeEarned,
    egmo:+p.wins.includes('EGMO'),teams:regions(book).size,
    firstGrade:+(hasTeam&&p.agenda.some(e=>e.openGrade===1))
  };
  const before={...best};let modified=false;
  for(const [k,v] of Object.entries(scores))if(Number.isInteger(v)&&v>(best[k]||0)&&(best[k]||0)<max[k]){
   best[k]=Math.min(max[k],v);modified=true
  }
  for(const a of items)if(ready(a,best)&&!ready(a,before))notes.add(idOf(a));
  return modified
 }
 function announce(){
  if(!notes.size)return;
  const latest=items.filter(a=>notes.has(idOf(a)));
  recent=latest.map(idOf);notes.clear();
  const extra=latest.length>1?t(` 等 ${latest.length} 项`,` +${latest.length-1}`):'';
  toast(t('解锁成就 · ','Achievement · ')+title(latest.at(-1))+extra)
 }
 function nav(){
  return btn('trophies',ic('cup')+`<span>${t('成就','Trophies')}</span>`+(recent.length?'<i class="awardDot"></i>':''),'flat mini trophyNav',false,`aria-label="${t('成就与奖杯','Achievements and trophies')}"`)
 }
 function room(mode='all'){
  const history=Legacy.packet()||{},best=Legacy.bests(),cupsWon=regions(history),teams=teamRuns(history);
  const count=items.filter(a=>ready(a,best)).length;
  const names={all:t('全部','All'),earned:t('已解锁','Earned'),goals:t('未完成','To earn'),regions:t('地区奖杯','Regional cups')};
  if(!Object.hasOwn(names,mode))mode='all';
  let panels=items.filter(a=>mode==='all'||(mode==='earned'&&ready(a,best))||(mode==='goals'&&!ready(a,best)));
  const score=a=>recent.includes(idOf(a))?0:ready(a,best)?2:1-(best[a[0]]||0)/a[1];
  panels.sort((a,b)=>score(a)-score(b));
  const buttons=Object.entries(names).map(([k,s])=>btn('trophies:'+k,s,'mini '+(k===mode?'active':''),false,`aria-pressed="${k===mode}"`)).join('');
  const tiles=panels.map(a=>{
   const ok=ready(a,best),n=Math.min(a[1],best[a[0]]||0);
   return achievementTile(a,ok,n,recent.includes(idOf(a)))
  }).join('');
  const cups=regionOrder.slice().sort((a,b)=>+cupsWon.has(b)-+cupsWon.has(a)).map(code=>{
    const ok=cupsWon.has(code),n=teams.filter(r=>r[1]===code).length;
    return `<article class="cupCard${ok?' earned':''}">${awardArt('trophy','gold',ok)}<div><b>${esc(R(byId(code).name))}</b><small>${ok?t('已入队 '+n+' 次',n+(n===1?' team place':' team places')):t('待入队','Not yet won')}</small></div></article>`;
  }).join('');
  pop(t('成就与奖杯','Achievements and trophies'),`<div class="awardTop">
  ${awardArt(count?'crown':'trophy',count===items.length?'platinum':'gold',true)}
  <div><div>${t('生涯成就','Career achievements')}</div><strong>${count} <small>/ ${items.length}</small></strong></div>
  <div><div>${t('地区奖杯','Regional cups')}</div><strong>${cupsWon.size} <small>/ 20</small></strong></div></div>
  <div class="tabs awardFilters">${buttons}</div>
  <p class="small">${mode==='regions'?t('在标准模式中入选国家队并结束生涯，即可获得该地区的奖杯。','Finish a career on a national team in Standard mode to win its regional cup.'):
   t('这里记录标准模式各周目的最好成绩。简单模式和独立练习室不累计成就进度。','Your best results across Standard careers. Easy mode and standalone practice do not count toward achievements.')}</p>
  ${mode==='regions'?`<div class="cupGrid">${cups}</div>`:tiles?`<div class="awardGrid">${tiles}</div>`:note(mode==='earned'?t('在生涯里解出第一题，点亮第一枚奖章。','Solve a problem in your career to earn your first medal.'):t('所有成就都已解锁！','All achievements earned!'))}
  ${actions(btn('legacyBook',t('查看传承技能','Legacy skills'),'mini soft'))}`);
  recent=[];document.querySelector?.(".awardDot")?.remove?.();
 }
 function achievementTile(a,ok,n,newly){
  const r=ranks[a[2]],description=a[EN?7:6];
  return `<article class="awardTile ${ok?'earned':''}" data-badge="${idOf(a)}">
   <div>${awardArt(a[3],r,ok)}<small>${rankLabel(a[2])}</small></div>
   <div><div class="btw"><b>${esc(title(a))}</b>${ok?tag(newly?t('新获得','New'):t('已获得','Earned'),'ok'):''}</div>
   <p>${esc(description)}</p>
   <div class="awardBar">${progress(100*n/a[1])}<span>${n} / ${a[1]}</span></div></div></article>`
 }
 return {valid,merge,regions,observe,nav,room,paper,streak,announce}
})();
