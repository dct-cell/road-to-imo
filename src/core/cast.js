/* Keys stay stable across languages and runs. */
const Cast=(()=>{
 const bi=(zh,en)=>({zh,en}),traits={};
 function trait(key,zh,en,trigger,effect,sub=''){
   traits[key]={key,name:bi(zh,en),trigger:trigger.split(' '),effect,sub}
 }
 trait(1,'愿者上钩','Patience','study',{memory:1,energy:2});
 trait(2,'水边放空','By the Water','rest',{focus:2});
 trait(3,'拆分直觉','Divide & Conquer','mock',{speed:1,creativity:1});
 trait(4,'第二种解法','Another Way','peer',{logic:1});
 trait(5,'我来讲讲','My Turn at the Board','peer',{writing:1,bond:2});
 trait(6,'白分 · 留个问号','Second Chance','online letter',{memory:1});
 trait(7,'奶鱼爱好者','Milky Fish Fan','rest',{confidence:6,energy:3});
 trait(8,'包里有糖','Pocket Candy','peer',{confidence:2});
 trait(9,'主场优势','Home Advantage','home',{});
 trait(10,'锦鲤书签','Lucky Koi','luck',{});
 trait(11,'桥边画图','Sketches by the River','study video',{G:1},'G');
 trait(12,'月下笔记','Moonlit Notes','letter',{writing:1,memory:1});
 trait(13,'高智商','High IQ','initial',{logic:3});
 trait(14,'扑克大师','Poker Master','study peer mock',{C:1},'C');

 trait(15,'健身习惯','Fitness Routine','mock',{energy:3});
 trait(16,'猫咪搭档','Feline Friend','rest',{confidence:5,focus:1});
 trait(17,'深度睡眠','Deep Sleep','rest',{energy:8,focus:1});
 trait(18,'醒后回想','Morning Recall','study',{memory:1});
 trait(19,'五科兼修','Five Olympiads','timetable',{});
 trait(20,'融会贯通','Cross-Training','timetable',{});
 trait(21,'苹果迷','Apple Fan','video',{energy:2,memory:1});
 trait(22,'离线笔记','Offline Notes','study',{writing:1});
 trait(23,'绕个远路','The Long Way Round','cmo',{});
 trait(24,'压轴破局','Endgame','cmo',{});
 trait(101,'慢热','Second Wind','study',{energy:2});
 trait(102,'手写派','Pencil & Paper','study',{writing:1});
 trait(103,'耳朵很灵','All Ears','video online',{memory:1});
 trait(104,'喜欢追问','Always Curious','coach letter',{creativity:1});
 trait(105,'板书清楚','Clear on the Board','peer',{writing:1});
 trait(106,'心算达人','Mental Arithmetic','mock',{speed:1});
 trait(107,'好梦一场','Sound Sleeper','rest',{energy:6});
 trait(108,'先画个图','Draw It First','study peer mock',{G:1},'G');
 trait(109,'数感敏锐','Number Sense','study peer mock',{N:1},'N');
 trait(110,'喜欢分类','Sort It Out','study peer mock',{C:1},'C');
 trait(111,'巧配方','Square It','study peer mock',{A:1},'A');
 trait(112,'社团熟面孔','Club Regular','peer',{bond:2});
 trait(113,'临场不慌','Steady Nerves','mock',{confidence:3});
 trait(114,'书签收集家','Bookmark Collector','video',{logic:1});
 trait(115,'善用批注','Margin Notes','letter online',{writing:1});
 trait(116,'长跑健将','Distance Runner','mock',{energy:3});
 // Only extra training gains taper. Ordinary practice, subject specialties,
 // resource effects and opening bonuses keep their original values.
 const laterSkill={1:'writing',8:'memory',15:'logic'};
 const growthSkill=k=>['logic','memory','creativity','writing','focus','speed'].includes(k);
 function explain(r,full=true){
   const simple=(ui==='new'?setup:game)?.easy;
   if(simple&&r.key===6)return t('简单模式下不标记证明步骤。直播课和批改仍可额外增加记忆。','Easy mode has no proof steps to flag. Live classes and feedback still boost memory.');
   if(simple&&r.key===24)return t('正式 CMO 的第 3、6 题各有 70% 的机会多显示一种可行方法，受可选方法数量限制。','CMO problems 3 and 6 each have a 70% chance to offer another valid method when available.');
   if(r.key===6)return t('正式考试每场可标记一步。若是证明中的首错，保留这一步一半的分。','Flag one step per contest. If it is your first error in a proof, keep half the marks for that step.')+(full?t('直播课和批改仍可额外增加记忆。',' Live classes and feedback can also boost memory.'):'');
   if(r.key===9)return t('高联进省队后，当届 CMO 在广东主场举办。超常发挥，总分 +6，最高 126 分。','Make the provincial team through the League to earn 6 extra points at that season’s CMO in Guangdong, up to 126 in total.');
   if(r.key===10)return t('考运 5，每题有 20% 的机会触发临场好运。','Exam luck 5 gives a 20% chance of a lucky break per problem.');
   if(r.key===23)return t('正式 CMO 从第 1、2、4、5 题中抽一题。该题有 80% 的概率多给干扰项。','In CMO, one of problems 1, 2, 4 and 5 has an 80% chance of extra distractors.');
   if(r.key===24)return t('正式 CMO 第 3、6 题各有 70% 的概率多给一条可行思路。有其他正确选项时也会优先给出。','Each of CMO problems 3 and 6 has a 70% chance of an extra valid approach. Later steps also favor alternative correct choices where available.');
   if(r.key===19)return t('在数学、物理、化学、生物、信息学之间安排训练。','Share training slots across math, physics, chemistry, biology and informatics.');
   if(r.key===20)return t('每学年第一次集齐五科，创造力 +1。','Cover all five subjects for +1 imagination once a year.');
   if(r.key===13)return t('慧根 5，开局逻辑额外 +3。','Start with 5 insight and 3 extra reasoning.');
   const when=r.key===22?t('计入本次自学后，自学和录播合计不少于直播时，','If study and video sessions together match or outnumber live classes, counting this session, '):r.key===18?t('精力 ≥ 75 时，','At 75+ energy, '):'';
   const topic=r.sub?topicName(r.sub)+' · ':'';
   const actions=r.trigger.map(k=>coachTitles()[k]).join(t('、',' / '));
   const bonus=Object.entries(r.effect).map(([k,n])=>k==='energy'&&!r.trigger.includes('rest')?t(`少耗 ${n} 精力`,`${n} less energy`):skillName(k)+' +'+n).join(t('，',', '));
   const later=laterSkill[r.key];
   const extra=later?t('。七年级起另加',' · From Grade 7, ')+skillName(later)+' +1':'';
   const rhythm=full&&(later||Object.keys(r.effect).some(growthSkill))?t('。能力加点前 6 次每次触发，之后每 6 次触发。能力达到 56 后间隔翻倍。',' · Skill bonus on sessions 1–6, then every 6. At 56+, double the interval.'):'';
   return when+topic+actions+'　'+bonus+extra+rhythm
 }
 const all=[null],girls=new Set([1,2,5,9]);
 function role(id,zh,en,prov,art,values,first,second,desc,english){
    all[id]={id,country:id===2?'USA':'CHN',girl:girls.has(id),name:bi(zh,en),prov,art,talents:Object.fromEntries(families.map((v,i)=>[v,values[i]])),first,second,quote:bi(desc,english)}
 }
 role(1,'lemma钓鱼','lemma Fishing','北京','lemmaClear',[3,3,2,2,3],1,2,'等一等。也许只差一个小引理。','Give it a minute. Maybe one little lemma will do it.');
 role(2,'dct','dct','加利福尼亚州','dctClear',[5,3,4,3,2],3,4,'我想先把这道大题拆成三道小题。','Let me split this one big problem into three small ones.');
 role(3,'爱莉爱莉爱','Aili Aili Ai','河北','aili',[3,3,4,3,2],5,6,'把粉笔给我吧，我来讲第二种方法。','Pass me the chalk. I’ll show you another way.');
 role(4,'黄子轩','Zixuan Huang','四川','fish',[3,3,3,2,2],7,8,'给我一张大点的草稿纸，尾巴也能帮忙按住。','Give me a bigger sheet. I can hold it still with my tail.');
 role(5,'愤怒的炸弹猪','Angry Bomb Pig','广东','koiStudy',[2,3,2,1,5],9,10,'要是进了省队，我带大家回广东考冬令营。','If I make the provincial team, we’ll be on home ground in Guangdong for CMO.');
 role(6,'戴安娜的梦','Diana’s Dream','湖北','dreamStudy',[4,3,4,3,2],11,12,'看江面上那道弧。把桥的影子也画上试试。','See that arc on the river? Try drawing the reflection of the bridge.');
 role(7,'Mrk','Mrk','广东','wizard',[5,3,4,2,3],13,14,'挑一张牌。别告诉我是哪张，让我算一算。','Pick a card. Keep it to yourself. Let me work it out.');
 role(8,'猫猫头','Maomaotou','江苏','mao',[3,4,3,2,2],15,16,'练完这一组，就回去给猫开罐头。','One more set, then it’s time to feed my cat.');
 role(9,'deepsleep','deepsleep','河北','snooze',[3,4,4,2,3],17,18,'合上笔记本。睡醒以后，我要自己把那一步写出来。','Notebook closed. After my nap I’ll try writing that step from memory.');
 role(10,'兰百浩','Baihao Lan','甘肃','lan',[4,3,3,2,2],19,20,'五本笔记，四件小挂饰。今天先翻哪一本？','Five notebooks, four little charms. Which book first?');
 role(11,'黄金分割','Golden Ratio','湖北','gold',[3,3,3,1,3],21,22,'把课存进电脑，回家沿江走，路上还能想一道题。','I’ve saved the lesson. On the walk home by the river, I can puzzle over one more problem.');
 role(12,'太师','Taishi','浙江','taishiGold',[4,4,4,2,3],23,24,'走远一点也好。说不定能从背面看清这道题。','I don’t mind a detour. I might spot something from the other side.');
 all[10].nickname=bi('小锅碗瓢盆','Little Pots and Pans');
 let custom=null,customLatin=false,travelChoice=null,lastDraw='';
 // The display order can change. Saved roles, scenes and CGs use stable IDs.
 const ordered=()=>[null,...all.slice(1).filter(Boolean).sort((a,b)=>sum(Object.values(b.talents))-sum(Object.values(a.talents))||a.id-b.id)];
 const index=p=>p?.stats?.castId??0,of=p=>all[index(p)]||null;
 const keys=p=>p?.lab?[]:[p?.stats?.traitOne,p?.stats?.traitTwo].filter(k=>Object.hasOwn(traits,k));
 const list=p=>keys(p).map(k=>traits[k]);
 function reset(c,show=true){
   custom=null;customLatin=false;travelChoice=null;
   const rng=seedRand(c.sid^0x699c8);
   const pool=Object.values(traits).filter(r=>r.key>=100),first=shuffle(pool,rng)[0];
   const rest=shuffle(pool.filter(r=>r!==first&&(!first.sub||!r.sub)),rng);
   const token=r=>[first.key,r.key].sort().join('-');
   const second=rest.find(r=>!show||token(r)!==lastDraw);
   if(show)lastDraw=token(second);
   c.stats={castId:0,traitOne:first.key,traitTwo:second.key};
 }
 function choose(id){
    if(!Number.isInteger(id)||id<0||id>=all.length||index(setup)===id)return;
    const {sid,grade,prep,distance,school,easy}=setup;
    const friendsOnly=setup.stats?.friendsOnly||0;
    const girl=!!all[id]?.girl;
    if(index(setup)===0){custom=clone(setup);customLatin=enteredLatin}
    if(!id){
      setup={...clone(custom),easy,grade,prep,school,distance:travelChoice??custom.distance};setup.stats.friendsOnly=friendsOnly;
      enteredLatin=customLatin;
    }else{
      const a=all[id];
      setup={easy,sid,grade,prep,distance:travelChoice??(id===11?2:custom.distance),school,girl,id:a.country,prov:a.prov,jr:false,
        hero:{...a.name,gender:girl?'F':'M'},personEdit:true,talents:clone(a.talents),
        subject:'A',stats:{castId:id,friendsOnly,traitOne:a.first,traitTwo:a.second}};
      enteredLatin=true
    }
 }
 function valid(t,id){
    const a=all[id];return !!a&&!!t&&families.every(k=>t[k]===a.talents[k])
 }
 function safe(p){
   const a=of(p),s=p.stats;
   if(!Number.isInteger(index(p)))return false;
   if(!a){
     if(index(p)!==0)return false;
     if(s?.castId==null)return s?.traitOne==null&&s?.traitTwo==null;
     const ids=keys(p);
     return ids.length===2&&ids[0]!==ids[1]&&ids.every(k=>Number.isInteger(k)&&k>=100)&&!list(p).every(r=>r.sub)
   }
   return (!s.fixedDivision||p.girl===a.girl&&p.hero?.gender===(a.girl?'F':'M'))&&(p.id===a.country&&p.prov===a.prov||a.id===2&&p.id==='CHN'&&p.prov==='湖北'&&(p.stats?.legacyDct===1||p.stats?.fixedDivision==null))&&!p.jr&&p.hero?.zh===a.name.zh&&p.hero.en===a.name.en&&valid(p.talents,a.id)&&s.traitOne===a.first&&s.traitTwo===a.second
 }
 function active(p,action,sub){
   const turn=(p.sessions?.[action]||0)+1;
   const out=[];
   for(const r of list(p)){
     if(!r.trigger.includes(action)||r.sub&&r.sub!==sub||r.key===18&&p.energy<75)continue;
     if(r.key===22&&turn+(p.sessions?.video||0)<(p.sessions?.online||0))continue;
     const effect={...r.effect},extra=laterSkill[r.key];
     if(extra&&p.grade>=7)effect[extra]=1;
     for(const k of Object.keys(effect)){
       if(action==='initial'||!growthSkill(k))continue;
       const period=(turn<=6?1:6)*(p[k]>=56?2:1);
       if(turn%period)delete effect[k]
     }
     if(Object.keys(effect).length)out.push({...r,effect})
   }
   return out
 }
 // Only announce a perk if it changes this session's actual reward.
 function shown(p,action,sub,preview){
   const list=active(p,action,sub);if(!list.length)return [];
   const paid=preview||Growth.train({...p},action,sub);if(!paid.ok)return [];
   return list.filter(r=>{
     const stats={...p.stats};
     if(stats.traitOne===r.key)delete stats.traitOne;
     if(stats.traitTwo===r.key)delete stats.traitTwo;
     const old=Growth.train({...p,stats},action,sub);
     return !old.ok||Object.keys(r.effect).some(k=>paid.delta[k]!==old.delta[k])
   })
 }
 function cadence(p){
   if(!list(p).some(r=>!r.trigger.includes('initial')&&(laterSkill[r.key]||Object.keys(r.effect).some(growthSkill))))return '';
   return t('六项能力的额外加点按训练动作累计，跨年保留次数。前 6 次每次触发，此后每 6 次。该能力达到 56 后，改为前 6 次逢双、此后每 12 次。实际增量见训练卡。','General skill bonuses count each activity across grades. They apply on the first 6, then every 6. At 56 or above, they apply on sessions 2, 4, 6, 12, 24 and so on. Check the training card for actual gains.')
 }
 function apply(p,action,sub,values){
   for(const r of active(p,action,sub))for(const [k,amount] of Object.entries(r.effect))values[k]=(values[k]||0)+amount;
   return values
 }
 // A new career and its preview are created through this same entry point.
 // Historical earned skills remain unchanged when the preset is migrated.
 const starting={1:{A:-1,C:-1},2:{A:1,N:1},3:{},4:{N:-1,G:-1},5:{N:-1,A:-1},6:{G:1},7:{C:1,A:1},8:{A:-1},9:{N:1},10:{G:-1},11:{G:-1,C:-1},12:{G:1,C:1}};
 const previous={4:[3,4,3,3,2],5:[2,4,3,2,4],6:[3,3,4,3,2],8:[3,4,3,3,2],9:[3,3,4,2,3],10:[4,3,3,2,3],11:[4,3,4,1,3]};
 function migrate(p){
    const id=index(p),a=of(p);
    if(!a||!p.stats||p.stats.rosterVersion!==undefined)return;
    const old=previous[id];
    if(old&&families.every((v,i)=>p.talents?.[v]===old[i]))p.talents=clone(a.talents);
    if(id===5&&Array.isArray(p.record)){
      const oldCmo=Math.max(0,...p.record.filter(r=>r?.name?.zh==='CMO 冬令营'&&Number.isInteger(r.when)).map(r=>r.when));
      if(oldCmo)p.stats.retiredCmo=oldCmo
    }
    p.stats.rosterVersion=31
 }
 // Public IDs survive a route correction. Historical awards and an already
 // opened paper remain readable. Future invitations follow the fixed cast.
 function girlsEvent(e){return e?.side==='girls'||e?.side==='egmo'||e?.direct==='CMO'}
 function realign(p){
   const a=of(p);
   if(!a||p.lab||p.stats.fixedDivision===1)return;
   p.stats.fixedDivision=1;
   if(a.id===2&&p.id==='CHN'&&p.prov==='湖北')p.stats.legacyDct=1;
   const before=!!p.girl;
   p.girl=a.girl;p.hero.gender=p.girl?'F':'M';
   if(before===p.girl)return;
   const current=p.agenda[p.pos],inPaper=p.ex&&!p.ex.event.drill;
   if(!p.girl){
     const keep=e=>!girlsEvent(e)||e.status||inPaper&&e===current;
     p.agenda=p.agenda.filter(keep);
     if(p.agenda.some(girlsEvent))p.stats.priorDivision=p.grade;
     const prior=[...p.agenda].sort((x,y)=>x.order-y.order);
     prior.forEach((e,i)=>e.order=i);
     if(inPaper)p.ex.event.order=current.order;
     if(p.phase==='event'&&!keep(current))p.phase='plan'
   }else if(!p.cup&&['plan','event','exam','report'].includes(p.phase)){
     const now=(p.grade-1)*12+(p.term-1)*3;
     const past=Math.max(now,...p.agenda.filter(v=>v.status&&v.status!=='notInvited').map(v=>v.when));
     for(const e of buildSchedule(p)){
       if(!girlsEvent(e)||p.agenda.some(w=>w.n===e.n&&w.openGrade===p.grade))continue;
       const when=(p.grade-1)*12+e.at;
       if(when<=past||inPaper&&when<current.when)continue;
       e.when=when;e.coh=p.grade+(e.cohortOffset||0);e.openGrade=p.grade;e.order=p.agenda.length;
       e.seed=Math.floor(seedRand(p.sid^e.order^when)()*2147483646);e.line=simulation(e,p);
       p.agenda.push(e)
     }
     p.agenda.sort((x,y)=>x.when-y.when||x.order-y.order)
   }
   p.pos=inPaper?p.agenda.indexOf(current):p.agenda.findIndex(e=>!e.status);
   if(p.pos<0)p.pos=p.agenda.length
 }

 function init(p){
    if(!p.lab){
      if(of(p)){
       p.stats={...p.stats,rosterVersion:31,fixedDivision:1};
       p.girl=of(p).girl;p.hero.gender=p.girl?'F':'M';
       Growth.apply(p,starting[index(p)])
      }
      Growth.apply(p,apply(p,'initial',null,{}))
    }
    return p
 }
 const stage=p=>p.grade<=3?0:p.grade<=6?1:2;
 const art=p=>of(p)?.art||(p.girl?'heroF':'heroM');
 return {ordered,realign,girlsEvent,all,of,index,keys,list,migrate,explain,travel:v=>{travelChoice=v},reset,choose,valid,safe,active,shown,cadence,apply,init,stage,art}
})();
