// 学年目标：每学年开始三选一。做到有奖励，没做到不扣。
// 记在 p.stats 里：goalYear 哪个年级定的，goalKind 哪一种，goalArg 学科或比赛时间，goalFrom 定目标时的数，goalAim 要到的数，goalDone 哪个年级完成的，goalsMet 一共完成几个。
const Goals=(()=>{
 const get=(p,k)=>p?.stats?.[k]||0,KIND={sub:1,rival:2,pass:3,solve:4,score:5,quest:6};
 const now=p=>get(p,'goalYear')===p.grade&&get(p,'goalKind')>0;
 const eventAt=(p,when)=>p.agenda.find(e=>e.when===when&&e.line>0&&!e.practice);
 // 三个目标：一个练功，一个比赛，一个做题。同一年重读存档，给的是同一组。
 function offers(p){
  const r=seedRand((p.sid^Math.imul(p.grade,0x9e3b1))|0),one=x=>x[Math.floor(r()*x.length)];
  const k=one([...FIELDS].sort((a,b)=>p[a]-p[b]).slice(0,3)),sub={kind:KIND.sub,arg:FIELDS.indexOf(k),from:p[k],aim:Math.min(100,Math.ceil((p[k]+7)/5)*5)};
  const next=p.agenda.find(e=>e.openGrade===p.grade&&!e.status&&e.line>0&&!e.practice&&!e.direct&&!['score','girls','egmo','invite','camp'].includes(e.side)&&!WorldStage.special(e));
  const fights=p.agenda.filter(e=>!e.status&&e.openGrade===p.grade&&Rival.plays(p,e)).length;
  const match=[...(next?[{kind:KIND.pass,arg:next.when,from:0,aim:1}]:[]),...(fights?[{kind:KIND.rival,arg:0,from:get(p,'rivalUp'),aim:fights>2?2:1}]:[])];
  const more=[{kind:KIND.solve,arg:0,from:p.solved,aim:p.grade<4?8:12},...(fights?[{kind:KIND.score,arg:0,from:0,aim:80}]:[]),...(p.term<3&&Quests.canCome(p)?[{kind:KIND.quest,arg:0,from:0,aim:3}]:[])];
  const list=[p[k]<100?sub:null,match.length?one(match):null];
  while(list.filter(Boolean).length<3&&more.length)list.push(more.splice(Math.floor(r()*more.length),1)[0]);
  return list.filter(Boolean)
 }
 const open=p=>!!p&&!p.lab&&p.phase==='plan'&&!p.pending&&!p.ex&&p.term<3&&!now(p)&&!p.cup;
 const mine=p=>now(p)?{kind:get(p,'goalKind'),arg:get(p,'goalArg'),from:get(p,'goalFrom'),aim:get(p,'goalAim')}:null;
 function take(p,i){
  const g=open(p)?offers(p)[i]:null;if(!g)return false;
  Object.assign(p.stats??={},{goalYear:p.grade,goalKind:g.kind,goalArg:g.arg,goalFrom:g.from,goalAim:g.aim});
  return true
 }
 const field=g=>FIELDS[g.arg]||'A';
 function text(p,g){
  const e=g.kind===KIND.pass?eventAt(p,g.arg):null;
  return g.kind===KIND.sub?t(`${topicName(field(g))}练到 ${g.aim}`,`Get ${topicName(field(g))} to ${g.aim}`):
   g.kind===KIND.rival?t(`考赢${Rival.name(p)}${g.aim>1?` ${g.aim} 次`:'一次'}`,`Beat ${Rival.name(p)} ${g.aim>1?g.aim+' times':'once'}`):
   g.kind===KIND.pass?e?t(`${titleOf(e)}过线`,`Make the cut in ${titleOf(e)}`):t('主赛过一轮线','Make one contest cut'):
   g.kind===KIND.solve?t(`今年解出 ${g.aim} 道题`,`Solve ${g.aim} problems this year`):
   g.kind===KIND.score?t(`有一场考到 ${g.aim}%`,`Score ${g.aim}% in a contest`):t('做完同学的委托','Finish a classmate’s request')
 }
 const passed=s=>['next','team','direct'].includes(s);
 // 走了多远：[现在, 一共]
 function progress(p,g){
  const mineNow=p.record.filter(r=>r.grade===p.grade&&!['study','lab'].includes(r.status));
  const n=g.kind===KIND.sub?p[field(g)]:g.kind===KIND.rival?get(p,'rivalUp')-g.from:g.kind===KIND.pass?+p.agenda.some(e=>e.when===g.arg&&passed(e.status)):
   g.kind===KIND.solve?p.solved-g.from:g.kind===KIND.score?Math.max(0,...mineNow.map(r=>Number(r.pct)||0)):get(p,'questYear')===p.grade?get(p,'questStep'):0;
  return [Math.max(0,Math.min(g.aim,Math.floor(n))),g.aim]
 }
 const done=p=>get(p,'goalDone')===p.grade;
 // 回到日常页或学年总结时看一眼。
 function check(p){
  const g=p&&!p.lab&&['plan','year'].includes(p.phase)&&!done(p)?mine(p):null;if(!g)return;
  const [n,all]=progress(p,g);if(n<all)return;
  p.stats.goalDone=p.grade;p.stats.goalsMet=get(p,'goalsMet')+1;
  const d=Growth.apply(p,{cash:2,confidence:4}),msg=onBoth(()=>t(`学年目标完成：${text(p,g)}。`,`Goal reached: ${text(p,g)}.`));
  logPair(msg,d);setTimeout(()=>{toast(t('学年目标完成，课程预算加 2。','Goal reached. 2 course credits for you.'));Motion.stamp()},500)
 }
 return {offers,open,take,mine,text,progress,done,check,now,met:p=>get(p,'goalsMet')}
})();
