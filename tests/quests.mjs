// 同学的委托：12 位同学各走三段，标准、简单都走；做错、不理、中途退出、换设备。
import {start,act,career,nap} from './lib.mjs';
const {open,check,finish}=await start();
// 在页面里用的几个动作：到某个学段，把眼前这道题做对或做错。
const tools=()=>{
 globalThis.calm=()=>{while(game.pending)decide(game.pending&&SCENES.find(s=>s.id===game.pending).choices.findIndex(c=>game.cash+(c.effect.cash||0)>=0))};
 globalThis.toTerm=n=>{game.phase='plan';startTerm(n);calm();refresh()};
 globalThis.assign=(id,grade)=>{Object.assign(game.stats??={},{questId:id,questYear:grade,questStep:0,questRight:0})};
 globalThis.answer=async right=>{const a=currentQ(),c=currentText(a);
  if(right){const r=c.routes.findIndex(r=>!r.dead);a.path=r;if(!a.easy)a.answers[r]=c.routes[r].steps.map(s=>s.multi?[...s.ok]:[s.ok[0]])}
  await control('seal');for(let i=0;i<200&&game.phase!=='report';i++)await new Promise(r=>setTimeout(r,20))};
 globalThis.beat=async right=>{await control('quest');const said=modal.innerText;modal.close();await control('questGo');
  for(let i=0;i<200&&!(game.phase==='exam'&&document.querySelector('.s-exam'));i++)await new Promise(r=>setTimeout(r,20));
  const shown=document.querySelector('.s-exam')?.innerText||'';await answer(right);const label=document.querySelector('.resultActs .mainAct').innerText;
  await control('nextPaper');const reply=modal.open?modal.innerText:'';if(modal.open)modal.close();return {said,shown,label,reply}};
};
await Promise.all([[false,1440,900,false],[true,390,844,true]].map(async([en,w,h,easy])=>{
 const p=await open({w,h,en}),who=easy?'简单、英文、手机':'标准、中文、电脑';await career(p,8);await p.evaluate(tools);
 const bad=await p.evaluate(async([en,easy])=>{
  const bad=[];if(easy){game.easy=true;(game.stats??={}).methodOnly=1}
  for(const id of Object.keys(QUEST_LINES).map(Number)){
   const right=id%2===1||id>8;assign(id,8);
   for(let n=0;n<3;n++){
    toTerm(n+2);const card=document.querySelector('.questCard');if(!card){bad.push(id+'-'+(n+1)+' 没有卡片');break}
    if(card.scrollWidth>card.clientWidth+1)bad.push(id+'-'+(n+1)+' 卡片溢出');
    const before={bond:game.bond,energy:game.energy,left:game.left},x=await beat(right||n===1);
    const all=x.said+x.label+x.reply;if(/undefined|\[object|null/.test(all)||!x.reply)bad.push(id+'-'+(n+1)+' 文字 '+all.slice(0,80));
    if(en&&/[\u3400-\u9fff]/.test(all+x.shown))bad.push(id+'-'+(n+1)+' 英文里有中文 '+(all+x.shown).match(/.{0,10}[\u3400-\u9fff]+/)[0]);
    if(game.stats.questStep!==n+1)bad.push(id+'-'+(n+1)+' 没记下进度');
    if(game.left!==before.left||game.energy!==before.energy)bad.push(id+'-'+(n+1)+' 花了训练次数或精力');
    if(game.bond<Math.min(100,before.bond+3))bad.push(id+'-'+(n+1)+' 没加默契');
    await Files.holdSave(JSON.stringify(portableSave(game)));parseSave(JSON.stringify(portableSave(game)));
    if(document.querySelector('.questCard'))bad.push(id+'-'+(n+1)+' 做完了卡片还在');
   }
   if(Quests.kept(id)!==(right?2:1))bad.push(id+' 纪念物 '+Quests.kept(id))
  }
  return bad
 },[en,easy]);
 check(!bad.length,`${who}：12 条都能从头做到尾 ${bad.slice(0,6).join('；')}`);
 if(!easy){
  const r=await p.evaluate(async()=>{
   const out={};game.stats.questSeen=0;for(const k of ['questId','questYear','questStep','questRight'])delete game.stats[k];
   startTerm(1);out.first=!document.querySelector('.questCard')&&!game.stats.questYear;
   toTerm(2);out.second=!!document.querySelector('.questCard');const id=game.stats.questId;
   toTerm(3);toTerm(4);out.kept=!!document.querySelector('.questCard');
   for(let n=0;n<3;n++)await beat(true);out.caught=game.stats.questStep===3&&!document.querySelector('.questCard');
   // 换一年，换一位同学；不理他，再换一年，卡片跟着换人
   game.grade=9;toTerm(1);out.newYear=!document.querySelector('.questCard');toTerm(2);out.other=game.stats.questId!==id;const two=game.stats.questId,left={bond:game.bond,confidence:game.confidence};
   game.grade=10;toTerm(1);out.lapsed=!document.querySelector('.questCard')&&game.bond>=left.bond&&game.confidence>=left.confidence;toTerm(2);out.third=![id,two].includes(game.stats.questId)&&game.stats.questStep===0;
   return out
  });
  check(Object.values(r).every(Boolean),'第二学段才来人，落下的能补，过了一年换人，不理没有惩罚 '+JSON.stringify(r));
  const many=await p.evaluate(()=>{const bad=[];
   for(let i=0;i<300;i++){const hero=i%13,p={lab:false,grade:1,term:2,stats:{castId:hero}},seen=[];
    for(let g=1;g<13;g++){p.grade=g;Quests.term(p);if(g===1?p.stats.questYear:p.stats.questYear!==g)bad.push('年级 '+g);if(g>1)seen.push(p.stats.questId)}
    if(seen.includes(hero)||new Set(seen).size!==seen.length)bad.push('重复或遇到自己 '+hero+' '+seen)}
   return bad});
  check(!many.length,'从一年级到高三，每年一位，不重复，也不会遇到自己 '+many.slice(0,3).join('；'));
  // 做到一半关掉网页，回来接着做
  await career(p,11);await p.evaluate(async()=>{toTerm(2);await control('questGo')});await nap(500);await p.reload();await p.waitForSelector('#app .s-start .mainAct');
  await p.evaluate(()=>control('resume'));await nap(600);await p.evaluate(tools);
  const half=await p.evaluate(async()=>{const ok=game.phase==='exam'&&game.ex.event.n==='同学的委托'&&game.stats.questStep===0;await answer(false);await control('nextPaper');const said=modal.open;modal.close();return ok&&said&&game.stats.questStep===1&&game.phase==='plan'});
  check(half,'做到一半退出，回来接着做');
  // 导出，换一台设备读入
  const raw=await p.evaluate(()=>{storeLocal(STORE+':rush','17');storeLocal(STORE+':hall',JSON.stringify({1988:{m:3,b:42,s:63,e:1}}));storeLocal(STORE+':daily',JSON.stringify({last:20270101,run:4,best:9,days:{20270101:'00120'}}));
   let out;const old=saveFile;saveFile=(n,x)=>{out=x};try{exportData()}finally{saveFile=old}return out});
  const q=await open({w:1200,h:800});await q.setInputFiles('#readsave',{name:'a.json',mimeType:'application/json',buffer:Buffer.from(raw)});await act(q,'importNow');await q.waitForFunction(()=>ui==='life');await nap(300);
  const got=await q.evaluate(()=>{const j=k=>JSON.parse(readLocal(STORE+':'+k)||'null');return {rush:j('rush'),hall:j('hall')?.[1988],daily:j('daily'),keep:Object.keys(j('keepsakes')||{}).length,phase:game?.phase}});
  check(got.rush===17&&got.hall?.m===3&&got.hall.s===63&&got.daily?.best===9&&got.daily.run===4&&got.daily.days[20270101]==='00120'&&got.keep===12&&got.phase==='plan','导出再读入：长廊、每日五题、闯关纪录、纪念物都在 '+JSON.stringify(got));
  const worse=await q.evaluate(()=>{Rush.accept(3);Hall.accept({1988:{m:1,b:2,s:1,e:2},1400:{m:3}});Daily.accept({last:20260101,run:50,best:2,days:{x:'1',20260101:'9'}});Quests.accept({1:1,99:2});for(const x of [null,1,'a',[],{}])for(const y of [Rush,Hall,Daily,Quests])y.accept(x);
   return {rush:Rush.best(),hall:Hall.entry(1988),daily:Daily.packet(),gold:Quests.kept(1)}});
  check(worse.rush===17&&worse.hall.m===3&&worse.hall.b===42&&worse.hall.e===3&&worse.daily.run===4&&worse.daily.best===9&&Object.keys(worse.daily.days).length===1&&worse.gold===2,'读入较差或写坏的记录，不会盖掉好的 '+JSON.stringify(worse));
  check(!q.errors.length,'第二台设备没有报错 '+q.errors.slice(0,2).join(' '));
 }
 check(!p.errors.length&&!p.missing.length,`${who}：没有报错 `+p.errors.slice(0,3).join(' ')+p.missing.slice(0,3).join(' '))
}));
await finish();
