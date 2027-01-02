const areaCities={"北京":["北京","Beijing"],"天津":["天津","Tianjin"],"河北":["石家庄","Shijiazhuang"],"山西":["太原","Taiyuan"],"内蒙古":["呼和浩特","Hohhot"],"辽宁":["沈阳","Shenyang"],"吉林":["长春","Changchun"],"黑龙江":["哈尔滨","Harbin"],"上海":["上海","Shanghai"],"江苏":["南京","Nanjing"],"浙江":["杭州","Hangzhou"],"安徽":["芜湖","Wuhu"],"福建":["福州","Fuzhou"],"江西":["南昌","Nanchang"],"山东":["济南","Jinan"],"河南":["郑州","Zhengzhou"],"湖北":["武汉","Wuhan"],"湖南":["长沙","Changsha"],"广东":["广州","Guangzhou"],"广西":["南宁","Nanning"],"海南":["海口","Haikou"],"重庆":["重庆","Chongqing"],"四川":["成都","Chengdu"],"贵州":["贵阳","Guiyang"],"云南":["昆明","Kunming"],"西藏":["拉萨","Lhasa"],"陕西":["西安","Xi’an"],"甘肃":["兰州","Lanzhou"],"青海":["西宁","Xining"],"宁夏":["银川","Yinchuan"],"新疆":["乌鲁木齐","Urumqi"]};


// 有自己家乡的同学按角色算，别的人按省份算。
const castTowns={2:['洛杉矶','Los Angeles'],3:['衡水','Hengshui'],8:['徐州','Xuzhou'],9:['衡水','Hengshui'],11:['巴东县','Badong County'],12:['温州','Wenzhou']};
function town(c){const id=c.stats?.castId,own=castTowns[id];return own&&c.id===(id===2?'USA':'CHN')?own[+EN]:c.id==='CHN'?areaCities[c.prov][+EN]:L(LOCALES[c.id].town)}
// 3.4.0 及以前，这几位同学的日志开头写的是省会。
function homeLog(p){
 const own=castTowns[p.stats?.castId],was=areaCities[p.prov],m=p.logs?.at(-1)?.msg;
 if(p.id!=='CHN'||!own||!was||typeof m?.zh!=='string'||typeof m.en!=='string'||!/^(.{2,4}，新的同桌叫|.{2,6}开学了。在)/.test(m.zh))return;
 m.zh=m.zh.replace(was[0],own[0]);m.en=m.en.replace('in '+was[1],'in '+own[1]).replace('In '+was[1],'In '+own[1])
}
function draftHero(girl){return clone(pick(HEROES.filter(x=>x.gender===(girl?'F':'M'))))}
function initSetup(show=true){Create.reset();Legacy.begin();enteredLatin=false;setup={easy:false,distance:1,sid:randi(2100000000),id:'CHN',girl:true,prov:'浙江',hero:draftHero(true),school:1,jr:false,talents:{insight:3,creativity:3,focus:3,wealth:3,luck:3},subject:'A',grade:1,prep:1,personEdit:false};Cast.reset(setup,show)}
function people(c){
 const lc=LOCALES[c.id],pool=shuffle([...lc.girls,...lc.boys].filter(n=>n.en!==c.hero.en&&n.zh!==c.hero.zh));
 const rival=pool[0],isGirl=v=>lc.girls.some(x=>x.en===v.en);
 const friend=pool.find(x=>isGirl(x)!==isGirl(rival))||pool[1];
 return {rival,friend,coach:pick(lc.coaches),others:pool.filter(v=>v!==friend&&v!==rival).slice(0,8)}
}
const displayName=p=>L(Cast.of(p)?.nickname||p.hero),pair=(zh,en)=>({zh,en}),phrase=(msg,p=game)=>L(msg).replace(/\{(rival|friend|coach|hero)\}/g,(_,k)=>L(p[k]));
function onBoth(fn){let old=EN;try{EN=false;let zh=fn();EN=true;return {zh,en:fn()}}finally{EN=old}}
function logPair(message,delta={}){
 if(game.lab)return;
 game.logs.unshift({grade:game.grade,term:game.term,msg:typeof message==='function'?onBoth(message):message,delta});game.logs=game.logs.slice(0,260)
}
function makeProfile(c){
 const {prep,routePicked,...student}=clone(c);
 return Cast.init({...student,...Growth.initial(c.talents,c.school,c.grade,prep,false,Cast.index(c)),...people(c),v:2,sid:c.sid??randi(2100000000),phase:'plan',lab:false,term:0,left:2,logs:[],record:[],flags:[],storyIds:[],pending:null,agenda:[],cohorts:{},wins:[],seen:[],misses:[],revision:[],learned:0,solved:0,streak:0,banner:null})
}


function start(c){
 if(!Growth.valid(c.talents,Cast.index(c))||!Cast.safe(c)||!Number.isInteger(c.grade)||c.grade<1||c.grade>12)return;
 game=makeProfile(c);(game.stats??={}).stageEdition=32;if(game.easy)game.stats.methodOnly=1;Legacy.equip(game);ui='life';
 if(game.grade>1)game.term=1;
 logPair(()=>game.grade===1?
   t(`${town(game)}，新的同桌叫${L(game.rival)}。今天是你上小学的第一天。`,`In ${town(game)}, ${L(game.rival)} takes the seat beside you on your first day of school.`):
   t(`${gradeName(game.grade)}开学了。在${town(game)}的教室里，你和新同桌${L(game.rival)}约好，每周互相讲一道题。`,`It’s the first day of ${gradeName(game.grade)} in ${town(game)}. Your new classmate ${L(game.rival)} suggests taking turns explaining a problem each week.`));
 addYear();startTerm(1);refresh()
}
const curr=()=>game.agenda[game.pos];
function cohort(e,p=game){return p.cohorts[e.coh]??={out:false,direct:false,team:false,egmo:false,marks:[],last:0,egmoSet:false}}
const simulation=(e,p)=>{const r=seedRand(e.seed);let t=e.pass||0;
 if(WorldStage.isMain(e))return 60;
 if(e.direct)return 78;
 if(!t||e.practice||e.side==='camp')return 0;
 if(e.side==='girls'||/AMC 10|SMC|BMO1/.test(e.n))return t;
 if(e.n==='全国高中数学联赛'){
   const scale=PROV[p.prov]||16;
   return t+Math.round(2.5*Math.sin(p.grade+Object.keys(PROV).indexOf(p.prov))+Math.log2(scale/18)*1.8+3*(r()-.5))
 }
 return Math.round(clamp(t+Math.floor(5*r())-2,14,93)*10)/10
};
function addYear(){
 const p=game,g=p.grade;
 // A previous selection can run past the next qualifier. Append both
 // calendars in date order; qualification and scores stay local to e.coh.
 // An invitation already scheduled in the preceding summer has a different
 // openGrade, even when it belongs to the new cohort.
 if(p.cup||p.agenda.some(e=>e.openGrade===g))return;
 for(const e of buildSchedule(p)){
   e.coh=g+(e.cohortOffset||0);e.when=(g-1)*12+e.at;e.seed=randi(2147483646);
   e.line=simulation(e,p);e.openGrade=g;e.order=p.agenda.length;p.agenda.push(e)
 }
 p.agenda.sort((a,b)=>a.when-b.when||a.order-b.order);
 p.pos=p.agenda.findIndex(e=>!e.status);if(p.pos<0)p.pos=p.agenda.length
}


// Japan only. Official framework and first JGMO qualifying distribution:
// https://www.imojp.org/domestic/jgmo_apply.html
// https://www.imojp.org/domestic/jgmo_yosen.html
// 4/12 was the first JGMO threshold. The 12:40 blend below is a simulation
// based on the two unabridged game papers. The federation does not publish
// a permanent threshold or this weighting on the above pages.
function japanGirlsRule(p,e,c){
 if(p.id!=='JPN'||e.side!=='girls'||!/^JGMO\b/.test(e.n))return null;
 const q=c.marks.find(m=>m.n==='JMO 预选'),grade=e.openGrade??e.coh;
 // A Grade 10 JMO entrant may have chosen JJMO in earlier years.
 const eligible=!!(p.girl&&grade>=7&&grade<=11&&q&&Number.isFinite(q.pct)&&q.pct+1e-7>=100/3);
 return {eligible,q};
}
function japanGirlsDescription(e){
 if(e.side==='girls'&&/^JGMO\b/.test(e.n)){
  e.desc='一月本选四小时，五道证明题。游戏按首届 JGMO 的 4/12 得分比例模拟邀请。预选折合 12 分，本选 40 分，按模拟综合成绩选四人。';
  e.enDesc='The January final has five proofs in four hours. The game uses the first JGMO qualifying mark of 4/12. It selects four students using a simulated total of 12 marks for the preliminary and 40 for the final.';
 }
}


function skipIneligible(){
 const p=game;
 // Early preview saves sometimes omitted a whole new year while an older
 // final was pending. Restore a still-open year without replaying past terms
 // or inserting a qualifier behind an already completed event.
 const start=(p.grade-1)*12;
 if(!p.cup&&!p.agenda.some(e=>e.openGrade===p.grade)&&
    p.agenda.some(e=>e.final&&e.openGrade<p.grade&&e.when>start)&&seasonInfo(p).eligible){
   const first=buildSchedule(p)[0];
   if(first&&first.at>(p.term-1)*3&&!p.agenda.some(e=>e.status&&e.status!=='notInvited'&&e.when>start+first.at))addYear();
 }
 while(curr()){
  const e=curr();
  if(e.status){p.pos++;continue}
  // A newer cycle must not block the winning cycle's remaining EGMO events.
  if(p.cup&&e.coh!==p.cup){e.status='skipped';p.pos++;continue}
  const c=cohort(e);
  const gone=WorldStage.special(e)?!WorldStage.gate(p,e,c):japanGirlsRule(p,e,c)?.eligible===false||(c.out&&e.side!=='girls'&&e.side!=='egmo')||(e.side==='egmo'&&!c.egmo)||(e.min&&c.last<e.min);
  if(!gone)break;
  e.status='notInvited';
  p.pos++
 }
}
function chooseScene(p){
 if(p.term===2)return null;
 let a=SCENES.filter(s=>s.min<=p.grade&&s.max>=p.grade&&(!s.flag||p.flags.includes(s.flag))&&!p.storyIds.includes(s.id));
 const priority=TaleBook.pick(p,a);if(priority)return priority.id;
 a=a.filter(s=>!s.id.startsWith('cast-'));
 const linked=a.filter(e=>e.flag),begins=a.filter(e=>e.choices.some(c=>c.set));
 let pool=linked.length&&p.term!==3?linked:begins.length&&p.term===1?begins:a;
 return pool.length?pick(pool).id:null
}
// Only the coach's proposal expires. Keep the player's current message when
// navigating within the same career, including a round trip through a drill.
function invalidateTrainingPlan(p=game){
 if(p&&!p.lab)p.aiMessage=null;
}
function startTerm(i){
 let p=game;
 invalidateTrainingPlan(p);
 p.term=i;p.left=2;p.phase='plan';p.banner=null;p.lastAction=null;p.pending=chooseScene(p);p.showDelta=null;
 if(i>1)Growth.apply(p,{energy:16});
 Quests.term(p);
 skipIneligible()
}
function decide(i){
 const p=game,s=SCENES.find(z=>z.id===p.pending),c=s?.choices[i];
 if(!c||p.cash+(c.effect.cash||0)<0)return;
 if(c.set&&!p.flags.includes(c.set))p.flags.push(c.set);
 let d=Growth.apply(p,c.effect);
 // Story IDs grow only by appending. Keep one tiny date/choice record even
 // after the rolling 260-line journal discards the original decision.
 (p.stats??={})['photo'+p.storyIds.length]=(4*(p.grade-1)+p.term)*10+i+1;
 Memories.story(p,s);p.storyIds.push(s.id);p.pending=null;
 p.banner=onBoth(()=>phrase(c.after));p.showDelta=d;
 logPair(()=>`${L(s.title)} · ${phrase(c.label)}\n${phrase(c.after)}`,d);refresh(false)
}
const due=e=>e&&e.when<=(game.grade===12&&game.term===4?999:(game.grade-1)*12+game.term*3);
const eLabel=e=>WorldStage.world(e)?t('国际正赛','World final'):WorldStage.isMain(e)?t('奖金赛 · 主赛','Prize competition'):WorldStage.isOly(e)?t('受邀证明轮','Invitation · Proofs'):e.n==='IrMO 校内首轮'?t('校内赛','School round'):e.direct==='CMO'?t('CMO 直通赛','Direct CMO qualifier'):e.practice?t('校内','School'):e.side==='camp'?t('集训','Camp'):e.side==='invite'?t('邀请','Invitational'):e.side==='egmo'?t('国际赛','International'):e.side==='girls'?t('女生通道','Girls’ selection'):e.side==='score'?t('计入终选','Selection score'):e.final?t('终选','Final'):t('选拔','Qualifier');
const eDate=(e,graded=true)=>e?((graded?gradeName(Math.min(12,Math.floor((e.when-1)/12)+1))+' · ':'')+monthName(e.m)):'';
function progressTime(){
 let p=game;skipIneligible();
 if(p.pending){toast(t('先回应这件校园小事。','Choose a response to the story first.'));return}
 invalidateTrainingPlan(p);
 if(p.cup&&!curr()){p.phase='end';refresh();return}
 if(due(curr())){p.phase='event';refresh();return}
 if(p.term<4)startTerm(p.term+1);else p.phase=p.grade===12?'end':'year';
 refresh()
}
function nextGrade(){
 if(game.grade===12)return;let d=Growth.year(game);game.ex=null;game.banner=null;addYear();startTerm(1);
 game.banner=onBoth(()=>t(`新学年到了。${L(game.friend)}带来一本新笔记本，约你记下这一年最难忘的三道题。`,`It’s a new year. ${L(game.friend)} brings a fresh notebook for the three problems you want to remember.`));
 game.showDelta=d;logPair(game.banner,d);refresh()
}
function nextEvent(result){
 invalidateTrainingPlan();
 let e=curr();
 if(e){e.status=result;game.pos++}
 game.ex=null;game.phase='plan';skipIneligible();
 if(game.cup&&!curr())game.phase='end';
 refresh()
}


function selectionTable(e,r,cut,n) {
 const p=game,rng=seedRand(e.seed^11203217);
 const his=p.ex?.event===e?Rival.result(p,p.ex):null; // 对手按真实成绩排
 const peers=shuffle([...p.others,p.friend].filter(w=>n!==4||LOCALES[p.id].girls.some(z=>z.en===w.en)),rng);
 for(const w of LOCALES[p.id].girls)if(peers.length<8&&w.en!==p.hero.en&&!peers.some(z=>z.en===w.en))peers.push(w);
 const others=peers.slice(0,9).map((who,j)=>({who,percent:dec(j===n-1?cut:j<n-1?cut+(100-cut)*(rng()*.88+.05):Math.max(0,cut-rng()*28-1))}));
 if(his){
  const up=his.pct+1e-7>=cut,slot=up?0:Math.min(n,others.length-1);
  others[slot]={who:p.rival,percent:dec(up?Math.max(cut,his.pct):Math.min(his.pct,cut-.1))}
 }
 return [...others,{who:p.hero,percent:dec(r),me:true}].sort((a,b)=>b.percent-a.percent||(+!!b.me)-(+!!a.me))
}
function qualifyGirls(){
 const p=game,e=curr(),c=cohort(e),w=e.fromWeights||e.from.map(()=>1);
 let scores=e.from.map(k=>c.marks.find(a=>a.n===k));
 let r=scores.some(s=>!s)?null:sum(scores,(x,j)=>x.pct*w[j])/sum(w);
 c.egmo=r!=null&&r>=e.line-1e-7;
 const text=onBoth(()=>r===null?t('缺少关联考试成绩，本届未获邀请。','You need results from the qualifying events to be considered.'):
 t(`女生选拔综合 ${dec(r)}%，本届模拟线 ${dec(e.line)}%。${c.egmo?'你入选了 EGMO 代表队。':'这次没有进入 EGMO 名单。'}`,`Girls’ selection score ${dec(r)}%, game cutoff ${dec(e.line)}%. ${c.egmo?'You made the EGMO team.':'No EGMO place this time.'}`));
 p.banner=text;p.showDelta=null;logPair(text);
 if(c.egmo)p.wins.push('EGMO');
 const selection=c.egmo?'in':'out';
 if(r!=null)Memories.saveResult(p,e,selection);
 nextEvent(selection);
 if(r!=null)Memories.egmo(p,e,selection)
}
function closeCamp(){
 let e=curr();
 let d=Growth.apply(game,{[game.subject]:3,logic:1,bond:4,energy:-7});
 game.banner=onBoth(()=>t(`在${titleOf(e)}，${L(game.coach)}请你在黑板上补上最后一个条件。你们把这一页留下，下学期再讲。`,`At ${titleOf(e)}, ${L(game.coach)} asks for the missing condition. Your group keeps the proof to revisit next term.`));
 game.showDelta=d;logPair(game.banner,d);nextEvent('camp')
}


const coachTitles=()=>({
 study:t('独立钻研','Study alone'),peer:t('同伴互评','Peer review'),mock:t('限时训练','Timed session'),rest:t('休息一天','Take a break'),
 video:t('公开录播','Video lesson'),online:t('直播小班','Live class'),letter:t('作业批改','Written feedback'),coach:t('一对一指导','Private tutor')
});
function train(a,detail){
 let p=game;if(p.left<=0||!Object.hasOwn(coachTitles(),a))return;
 const perk=Cast.shown(p,a,p.subject);
 const result=Growth.train(p,a,p.subject);if(!result.ok)return;
 Memories.training(p,a);trainMemory(p,a);p.left--;p.aiMessage=null;
 const line=PracLines.choose(p,a);
 let msg=onBoth(()=>`${coachTitles()[a]}${a==='rest'?'':' · '+topicName(p.subject)}　${phrase(line,p)}`+
    (perk.length?'　✦ '+perk.map(r=>L(r.name)).join(' / '):''));
 if(a==='peer'&&p.grade>=Math.max(5,Math.min(9,seasonInfo(p).firstGrade))&&!eventData(p,'localPeerScene')){
  const line=LOCALES[p.id].detail;
  if(line?.zh&&line.en){
    countEvent(p,'localPeerScene');
    msg=onBoth(()=>phrase(line,p)+' '+t('你们把需要检查的一步标了出来。','You mark the step that needs checking.'))
  }
 }
 // Only the underlying game action is saved. A suggested caption can quote a private draft.
 p.banner=msg;p.showDelta=result.delta;p.lastAction=a;FiveStudy.logMath(p,a);logPair(p.banner,p.showDelta);refresh(false)
}
