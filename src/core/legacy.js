// Career history belongs to the local game, not to a student account or a question.
const Legacy=(()=>{
 'use strict';
 const storage=STORE+':legacy-v1', staged=new WeakMap();
 const form=()=>({v:1,runs:[],read:[],kit:0,best:{}});
 const known=new Set(SCENES.map(s=>s.id));
 let book=form(),draft=0,dirty=false,unreadable=false;
 const skills=[
  {k:1,cost:1,zh:'排好课表',en:'Study plan',z:'一键安排本学段剩余训练，优先补弱科，精力不足会休息。只用免费项目。',e:'Use your remaining slots on weaker subjects. Uses free activities and rests when needed.'},
  {k:2,cost:1,zh:'旧事略过',en:'Skip familiar stories',z:'可以跳过已在过往生涯中读过的校园事件。跳过时不领取奖励，也不触发后续。',e:'Skip a campus story you completed in a past career. Skipping gives no rewards or follow-up.'},
  {k:4,cost:2,requires:1,zh:'赛前快进',en:'Fast forward',z:'按课表推进至下一场考试、新剧情或学年总结。需先选「排好课表」。',e:'Follow your study plan until an event, a new story or the year in review. Requires Study plan.'},
  {k:8,cost:1,zh:'灵感笔记',en:'Idea notebook',z:'标准模式每卷多 1 点灵感，最多 4 点且不超过题数，每题限用一次。简单模式下，每卷第 1 题用时打九折，四舍五入到整分钟，最少 1 分钟。',e:'Standard mode grants one extra inspiration per paper, capped at four or the problem count, with one move per problem. In Easy mode, the first problem takes 10% less time, rounded to the nearest minute with a minimum of one.'},
  {k:16,cost:2,zh:'温故知新',en:'Solid foundations',z:'新生涯开始时，代数、几何、数论和组合各提高 2 点。',e:'Begin with two extra points in each of the four subjects.'}
 ];
 const used=mask=>sum(skills,s=>mask&s.k?s.cost:0);
 const completed=b=>new Set(b.runs.filter(r=>r[2]===2).map(r=>r[1]));
 const total=b=>sum(b.runs,r=>r[2])+completed(b).size;

 const validKit=(mask,b)=>Number.isSafeInteger(mask)&&mask>=0&&mask<32&&used(mask)<=total(b)&&(!(mask&4)||!!(mask&1));
 const held=(p,k)=>!!(p&&!p.lab&&((p.stats?.legacyKit||0)&k));
 // Original three-element rows are always standard careers. An optional
 // fourth marker keeps easy endings in the legacy budget, out of trophies.
 const runKey=([id,region,,mode])=>id+'@'+region+(mode==='easy'?'@easy':'');
 function track(p){
  record(p);
  if(!p?.easy&&!fromOldFile(p)&&Trophies.observe(p,book))dirty=true
 }
 const sameRun=(r,p)=>r[0]===p.sid&&r[1]===p.id&&(r[3]==='easy')===!!p.easy;
 const seen=(p,b=book)=>b.runs.find(r=>sameRun(r,p));
 function normalize(raw,localOnly=false){
  const bad=()=>{throw Error(t('周目记录无法识别，保留了本机进度。','Invalid career history. Local progress was not changed.'))};
  if(!raw||raw.v!==1||Object.keys(raw).some(k=>!['v','runs','read','kit','best'].includes(k))||!Array.isArray(raw.runs)||raw.runs.length>5000||
     !Array.isArray(raw.read)||raw.read.length>known.size||raw.read.some(id=>!known.has(id))||new Set(raw.read).size!==raw.read.length)bad();
  const ids=new Set();
  for(const row of raw.runs){
   if(!Array.isArray(row)||!(row.length===3||row.length===4&&row[3]==='easy'))bad();
   const [id,region,value]=row;
   if(!Number.isSafeInteger(id)||id<0||id>=2100000000||typeof region!=='string'||ids.has(runKey(row))||!byId(region)||![1,2].includes(value))bad();
   ids.add(runKey(row))
  }
  if((!localOnly&&raw.read.length&&!raw.runs.length)||!validKit(raw.kit,raw))bad();
  const best=Trophies.valid(raw.best),teamCount=Trophies.regions(raw).size;
  if(teamCount)best.teams=teamCount;
  else{delete best.teams;delete best.firstGrade}
  return {v:1,runs:raw.runs.map(r=>r.slice()),read:raw.read.slice(),kit:raw.kit,best}
 }

 function combine(a,b){
  const map=new Map(a.runs.map(r=>[runKey(r),r.slice()]));
  for(const row of b.runs){
   const key=runKey(row),old=map.get(key);
   if(!old)map.set(key,row.slice());
   else old[2]=Math.max(old[2],row[2])
  }
  return normalize({v:1,runs:[...map.values()],read:[...new Set(a.read.concat(b.read))],kit:a.kit||b.kit,best:Trophies.merge(a.best,b.best)},true)
 }
 function sync(){
  const raw=readLocal(storage);
  if(raw)try{
   const available=normalize(JSON.parse(raw),true),pref=dirty?book.kit:available.kit;
   book=combine(available,book);book.kit=pref;
   unreadable=false
  }catch{unreadable=true}
 }
 sync();
 function flush(){
  if(!dirty)return !unreadable;
  dirty=unreadable||!storeLocal(storage,JSON.stringify(book));
  return !dirty
 }
 function stage(p,data){
  const extra=data===undefined?null:normalize(data);
  const budget=extra?combine(book,extra):book;
  const kit=p.stats?.legacyKit,no=p.stats?.legacyRun;
  if((kit!=null||no!=null)&&!fromOldFile(p)){
   if(!validKit(kit,budget)||!Number.isSafeInteger(no)||no<2||no>budget.runs.length+1)
     throw Error(t('当前传承点不足以恢复这套技能。','Not enough legacy points for these skills.'));
  }
  if(extra)staged.set(p,extra);
  return p
 }
 function accept(p){
  if(!p||!staged.has(p))return;
  if(fromOldFile(p)){staged.delete(p);return}
  sync();
  const pref=book.kit||staged.get(p).kit;
  book=combine(book,staged.get(p));book.kit=pref;
  staged.delete(p);dirty=true
 }
 function packet(){
  sync();
  if(book.runs.length)return clone(book);
  if(Object.keys(book.best).length)return {...clone(book),read:[]}
 }
 function begin(){
  sync();draft=book.kit;
 }
 function bonus(p,mask=draft){
  if(!p.lab&&(mask&16))Growth.apply(p,{A:2,G:2,N:2,C:2});
  return p
 }
 function equip(p){
  if(!p||p.lab)return;
  sync();
  if(!validKit(draft,book))draft=0;
  if(book.runs.length){
   book.kit=draft;dirty=true;
   p.stats??={};p.stats.legacyKit=draft;p.stats.legacyRun=book.runs.length+1;
   bonus(p)
  }
 }
 function earned(p){
   if(!p||p.lab||p.phase!=='end')return 0;
   const real=p.record.filter(r=>p.agenda.some(e=>!e.practice&&!e.side&&e.when===r.when&&e.n===r.name.zh));
   if(p.cup&&p.cohorts[p.cup]?.team&&real.some(r=>r.status==='team'))return 2;
   if(p.grade===12&&p.solved>0&&real.some(r=>r.pct>=30))return 1;
   return 0
 }
 function record(p){
   if(!p||p.lab||fromOldFile(p)||p.phase!=='end')return;
   const reward=earned(p);
   if(!reward&&p.grade!==12)return;
   sync();
   const read=[...new Set(book.read.concat(p.storyIds.filter(k=>known.has(k))))];
   if(read.length!==book.read.length){book.read=read;dirty=true}
   if(!reward)return;
   const before=seen(p);
   if(before&&before[2]>=reward)return;
   if(!before&&book.runs.length>=5000)return;
   if(before){
    if(before[1]!==p.id)return;
    before[2]=reward
   }else book.runs.push(p.easy?[p.sid,p.id,reward,'easy']:[p.sid,p.id,reward]);
   dirty=true
 }
 function results(p){
   const r=seen(p);if(!r||!earned(p))return 0;
   const first=r[2]===2&&book.runs.find(z=>z[1]===r[1]&&z[2]===2)===r;
   return r[2]+Number(first)
 }
 const help=()=>t('入选国家队并结束生涯得 2 点，首次从该地区入队再加 1 点。未入队时，毕业前至少解出一题，并在一次正式选拔中达到 30%，得 1 点。同一生涯只按最好结局结算。两种模式共享传承点和 CG 图鉴，只有标准模式累计成就和地区奖杯。','Finish a career on the national team for 2 points, plus 1 for your first team place in that region. Otherwise, graduate with at least one solved problem and 30% or more in a main qualifier to earn 1 point. Only the best ending counts for each career. Both modes share legacy points and the CG gallery. Only Standard mode counts toward achievements and regional cups.');
 const canSkip=p=>!!p?.pending&&p.phase==='plan'&&held(p,2)&&book.read.includes(p.pending);
 // storyIds also prevents a repeat draw. Keep a separate per-career marker so
 // the album can distinguish a skip from a played scene whose log has expired.
 const skipKey=id=>'storySkipped_'+id.replaceAll('-','_');
 const wasSkipped=(p,id)=>typeof id==='string'&&known.has(id)&&p?.stats?.[skipKey(id)]===1;
 function skipFamiliar(){
  const p=game;
  if(!canSkip(p))return false;
  (p.stats??={})[skipKey(p.pending)]=1;
  invalidateTrainingPlan(p);p.storyIds.push(p.pending);p.pending=null;
  logPair(pair('略过读过的校园故事。','Skipped a familiar story.'));
  return true
 }
 function shift(p){
  const order=['mock','peer','study','study','mock','peer','study','rest'];
  const prefer=p.subject;
  const sub=[prefer,...FIELDS.filter(k=>k!==prefer)].reduce((a,b)=>p[b]<p[a]?b:a);
  const act=order[(p.term-1)*2+2-p.left];
  const test={...p,subject:sub};
  const reserve=due(curr())&&(p.creativity>=45||p.bond>=32)?64:35;
  const result=Growth.train(test,act,sub);
  return {sub,act:result.ok&&test.energy>=reserve?act:'rest'}
 }
 let running=false;
 function automate(fast){
  const p=game;
  if(running||!p||p.lab||ui!=='life'||p.phase!=='plan'||!held(p,1)||(fast&&!held(p,4))||anyWaiting()||
    (p.pending&&(!fast||!canSkip(p)))||(!fast&&p.left<=0))return;
  const focus=p.subject,summary=[];
  running=true;
  try{
   // At most one school year. Do not consume slots on arrival in an exam term.
   for(let limit=0;limit<4&&p.phase==='plan';limit++){
    if(p.pending&&(!fast||!skipFamiliar()))break;
    if(fast&&(due(curr())||p.cup&&!curr())){progressTime();break}
    while(p.left>0){
     const move=shift(p),before=p.left;
     if(move.act!=='rest')selectTrainingSubject(p,move.sub);
     train(move.act);
     selectTrainingSubject(p,focus);
     if(before===p.left)throw Error(t('这一时段未排入训练。','No activity could be scheduled.'));
     summary.push(move);
    }
    if(!fast)break;
    progressTime()
   }
   if(summary.length){
    p.showDelta=null;
    p.banner=onBoth(()=>t('按课表完成了 ','Your study plan covered ')+
      summary.map(s=>s.act==='rest'?coachTitles().rest:topicName(s.sub)+' · '+coachTitles()[s.act]).join(t('、',', '))+t('。','.'));
   }
  }finally{
   running=false;refresh(fast);
  }
  return summary
 }
 const fastForward=()=>automate(true);
 const actionName=(s,en=EN)=>s[en?'en':'zh'];
 const chosen=mask=>skills.filter(s=>s.k&mask).map(s=>actionName(s)).join(t('、',', '));
 const badge=()=>tag(t(`${total(book)} 传承点`,`${total(book)} legacy pts`),'ok');
 const saveIssue=()=>dirty||unreadable?note(t('周目记录暂时无法写入本机。请在存档页导出备份。','Career history could not be saved here. Export a copy in Saves.'),'rose'):'';
 function home(){
  const count=book.runs.length,teams=completed(book).size;
  return `<div class="legacyRibbon">${ic('star')}<div>
  <b>${count?t(`下一局 · 第 ${count+1} 周目`,`Next career · Run ${count+1}`):t('多周目 · 传承技能','New Game+ · Legacy skills')}</b>
  <p>${count?t(`已结算 ${count} 局，完成 ${teams} 条入队路线。点数可在新生涯中重新分配。`,`${count} careers completed. Teams reached in ${teams} regions. Reassign your points on a new start.`):t('完成生涯积攒传承点，在下一局安排训练、略过旧剧情。','Earn points to schedule training or skip familiar scenes in your next career.')}</p></div>
  ${badge()}${btn('legacyBook',t('查看传承','Legacy'),'soft mini')}</div>`+saveIssue()
 }
 function editor(){
  if(!book.runs.length)return '';
  return panel(head(t(`第 ${book.runs.length+1} 周目 · 传承技能`,`Run ${book.runs.length+1} · Legacy skills`),tag(t(`已分配 ${used(draft)} / ${total(book)} 点`,`${used(draft)} / ${total(book)} assigned`)))+
   hint(t('点数永久保留，每次新开生涯都能重新分配。点击已选技能可退回点数。','You keep all points. Choose skills for this run or click an active one to refund its cost.'))+skillTable(true),'legacyEditor')
 }
 function skillTable(editable=false){
  return `<div class="legacySkills">${skills.map(s=>{
   const active=editable&&!!(draft&s.k);
   const disable=!active&&((s.requires&&!(draft&s.requires))||used(draft)+s.cost>total(book));
   const body=`<div class="btw"><b>${active?'✓ ':''}${actionName(s)}</b>${tag(t(s.cost+' 点',s.cost+(s.cost===1?' pt':' pts')),active?'ok':'gray')}</div><p>${EN?s.e:s.z}</p>`;
   return editable?btn('legacySkill:'+s.k,body,'tile legacyChoice'+(active?' active':''),disable,`aria-pressed="${active}"`):`<div class="legacyList">${body}</div>`
  }).join('')}</div>`
 }
 function choose(k){
  if(ui!=='new'||!skills.some(s=>s.k===k))return;
  let proposal=draft^k;
  if(!(proposal&1))proposal&=~4;
  if(!validKit(proposal,book))return;
  draft=proposal;refresh(false)
 }
 function bookView(){
  const teams=completed(book);
  pop(t('多周目 · 传承','New Game+ · Legacy'),head(t('传承点','Legacy points'),badge())+
   note(help(),'mint')+hint(t('每局开局前可自由分配，不消耗永久点数。人物、考试、预算、校队资格均从新局重算。进度保存在当前浏览器。换设备时用“存档”导出和读入。','Spend your allowance again at the start of every run. School year, exam results, credits and selection are specific to a career. Use Saves to transfer your history to another device.'))+
   skillTable()+rule+head(t('入队记录','Team collection'),tag(teams.size+'/20'))+
   `<div class="legacyRegions">${regionOrder.map(id=>`<span class="${teams.has(id)?'won':''}">${teams.has(id)?'★ ':''}${esc(R(byId(id).name))}</span>`).join('')}</div>`+saveIssue())
 }
 function controls(p){
  if(!p?.stats?.legacyRun||p.lab||p.phase!=='plan')return '';
  const buttons=[];
  if(!p.pending&&held(p,1)&&p.left>0)buttons.push(btn('legacyTrain',t('按课表训练','Follow study plan'),'mini soft',anyWaiting()));
  if(canSkip(p))buttons.push(btn('legacySkip',t('略过已读剧情','Skip familiar story'),'mini soft',anyWaiting()));
  if(held(p,4)&&held(p,1)&&(!p.pending||canSkip(p)))buttons.push(btn('legacyFast',t('赛前快进','Fast forward')+ic('arrow'),'pri mini',anyWaiting()));
  return `<div class="legacyActions"><span>${ic('star')} ${t(`第 ${p.stats.legacyRun} 周目`,`Run ${p.stats.legacyRun}`)}</span>
  ${buttons.join('')}${btn('legacyBook',t('传承记录','Legacy'),'flat mini')}</div>`
 }
 function ending(p){
  if(fromOldFile(p))return `<p>${t('这一局来自旧版存档，不计成就和传承点。','This career came from an old save file. It does not count toward achievements or legacy points.')}</p>`;
  const n=results(p);
  return `<p>${n?t(`这一局得到 ${n} 点传承，下一局可以用。`,`You earned ${n} legacy ${n===1?'point':'points'} for your next career.`):t('这一局没有得到传承点。','No legacy points this time.')}</p>`+saveIssue()
 }
 function act(action,arg){
  if(action==='legacyBook')return bookView();
  if(action==='legacySkill')return choose(Number(arg));
  if(action==='legacyNew'&&game?.phase==='end'&&!game.lab){
   persist();
   game=null;activeCards.clear();paperDraft=[];resetLocalNotes();initSetup();ui='new';refresh();return;
  }
  if(!game||game.lab||ui!=='life'||game.phase!=='plan'||anyWaiting())return;
  if(action==='legacySkip'){if(skipFamiliar())refresh();return}
  if(action==='legacyTrain')return automate(false);
  if(action==='legacyFast'&&held(game,4)){
   return ask(t('快进到下一个决定？','Fast-forward to your next decision?'),
    note(t('按课表使用免费训练，必要时休息。已解锁略过的熟悉剧情将跳过，不领奖励。遇到新剧情、比赛或学年总结立即停下。不消耗课程预算。','Follow the free training plan, resting as needed. With Skip familiar stories, repeated events pass without rewards. Stop for a new story, competition or year review. No credits are spent.')),
    'legacyProceed',t('确认快进','Fast forward'))
  }
  if(action==='legacyProceed')return fastForward()
 }
 return {begin,bonus,flush,equip,act,home,editor,controls,ending,record:track,stage,accept,packet,bests:()=>({...book.best}),held,fastForward,help,wasSkipped,
   working:()=>running,points:()=>total(book),ready:()=>!dirty&&!unreadable,summary:p=>chosen(p.stats?.legacyKit??0)}
})();
