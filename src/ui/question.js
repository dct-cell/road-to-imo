// 做题：左边题面，右边一张答卷。每答一步就写到答卷上，当前一步接在下面，底部一个主按钮。
// 练习里点选项当场判对错；考试里点选项只是选中，按「确认」才提交并扣时间。
// 连对：只在练习里数。重做的步骤不算，答错清零，最好成绩记在本机。
const Streak=(()=>{
 const key=STORE+':streak';let n=0;
 const best=()=>Number(readLocal(key))||0;
 function mark(ok,again){
  if(!again)n=ok?n+1:0;
  if(ok)Sound.ok(Math.max(1,n));else Sound.no();
  if(again)return;
  if(n>best())storeLocal(key,String(n))
 }
 return {mark,best,now:()=>n}
})();
const Sheet=(()=>{
 const open=new WeakSet();          // 正在挑思路的题
 let shown=null,revealed=false,folded=false,ink='',draft=null;   // draft：简单模式里点了还没确认的方法
 const train=()=>game.ex.train;
 const picking=a=>!a.writing&&(a.path<0||open.has(a));
 const sameStep=a=>shown&&shown.id===a.id&&shown.path===a.path&&written(a).length>shown.step;
 const judged=a=>train()&&!picking(a)&&sameStep(a)?shown.step:-1;
 const redraw=()=>{refresh(false);focus()};

 // ---------- 进度图形：练习显示对错，考试只显示写到哪
 function marks(a){
  if(a.easy)return [a.path<0?'':train()?currentRoute(a)?.dead?'no':'ok':'set'];
  const r=currentRoute(a);if(!r)return [''];
  return r.steps.map((s,j)=>{const x=written(a)[j];return !x?'':train()?right(s,x)?'ok':'no':'set'})
 }
 const ring=a=>Kit.ring(marks(a),{fresh:written(a).length-1,label:a.easy?a.path<0?t('还没选','Not chosen'):t('已选好','Chosen'):currentRoute(a)?t(`写到第 ${written(a).length} 步，共 ${currentRoute(a).steps.length} 步`,`${written(a).length} of ${currentRoute(a).steps.length} steps done`):t('还没开始','Not started')});

 // ---------- 顶栏
 function top(a){
  const b=currentPaper(),ex=game.ex,leave=game.lab||ex.event.drill,left=b.mins-b.spent;
  if(ex.event.rush)return `${Kit.icon('quitPaper','close',t('退出','Leave'))}${Rush.bar()}<div class="qTools">${Kit.icon('examMenu','more',t('更多','More'))}</div>`;
  const tabs=b.qs.length>1?`<div class="qTabs">${b.qs.map((q,j)=>btn('jump:'+j,Kit.num(j+1),(j===b.focus?'on ':'')+(finished(q)?'full':written(q).length?'half':''),false,`aria-label="${t('第 '+(j+1)+' 题','Problem '+(j+1))}" ${j===b.focus?'aria-current="true"':''}`)).join('')}</div>`:`<strong class="qName">${esc(titleOf(ex.event))}</strong>`;
  const tricks=!train()||game.ex?Object.values(trickState(a)).some(Boolean):false;
  return `${leave?Kit.icon('quitPaper','close',t('退出练习','Leave')):''}${tabs}
   ${train()?'':`<span class="clock${left<=b.mins*.15?' low':''}" aria-label="${t('剩余时间','Time left')}">${ic('timer')}${Kit.num(left)}${t(' 分钟',' min')}</span>`}
   ${train()&&Streak.now()>2?`<span class="streak">${t('连对','Streak')} ${Kit.num(Streak.now())}</span>`:''}<div class="qTools">${train()&&!a.easy?Kit.icon('hint','lamp',t('提示','Hint')):''}${Kit.icon('examMenu','more',t('更多','More'),tricks?'data-ready':'')}${train()?'':'\n   '+Kit.side('submit',t('交卷','Submit'),lockedReview())}</div>`
 }
 const ready=b=>train()&&b.qs.every(finished);

 // ---------- 题面
 function figure(rec){
  if(!rec.fig||rec.reviewFigure&&game?.phase!=='report')return '';
  return btn('zoom',`<img alt="${t('题目配图','Problem diagram')}" src="${InlineMedia.figure(rec.fig)}">`,'figureAct',false,`aria-label="${t('放大配图','Enlarge the diagram')}"`)
 }
 const kind=a=>quickKind(a.kind)?examFormat(a):t('证明题','Proof');
 function statement(a){
  const rec=currentRecord(a);
  return `<div class="statement">${renderStatementText(rec,lang(),currentMeta(a))}</div>${figure(rec)}${cardStrip(rec,lang(),currentMeta(a))}`
 }
 function problem(a){
  const rush=game.ex.event.rush,b=currentPaper(),m=currentMeta(a),aid=train()&&m.aid&&!a.easy?playAid(m.aid,lang(),game.aid||{}):'';
  return `<div class="qHead"><div><h1>${rush||b.qs.length>1?t(`第 ${rush?Rush.round():b.focus+1} 题`,`Problem ${rush?Rush.round():b.focus+1}`):kind(a)}</h1><span>${rush?topicName(m.sub):`${b.qs.length>1?kind(a)+t('，',', '):''}${Kit.num(a.points)}${t(' 分',a.points===1?' pt':' pts')}`}</span></div>${ring(a)}
    ${Kit.icon('foldProblem','next',t('收起或展开题面','Show or hide the problem'),`aria-expanded="${!folded}"`)}</div>
   <div class="qBody">${statement(a)}${aid?`<details class="aid"><summary>${t('动手试试','Try it by hand')}</summary><div id="aidSpace">${aid}</div></details>`:''}</div>`
 }
 function fold(){
  folded=!folded;const r=Kit.region('problem');if(!r)return;
  r.classList.toggle('folded',folded);r.querySelector('[data-act="foldProblem"]')?.setAttribute('aria-expanded',String(!folded))
 }

 // ---------- 简单模式：每题选一个方法
 const draftOf=a=>draft?.id===a.id&&draft.i!==a.path?draft.i:-1;
 function methods(a){
  const q=currentText(a),order=tileIndices(a),mine=draftOf(a),rush=game.ex.event.rush,won=train()&&a.path>=0&&(rush||!q.routes[a.path].dead);
  return `<h2>${t('用哪个方法？','Which method works?')}</h2>${Easy.prompt(a)}
   <div class="options${train()&&a.path>=0?' judged':a.path<0&&mine<0?' deal':''}">${order.map((i,j)=>{
    const r=q.routes[i],on=i===a.path,state=on&&train()?r.dead?'no':'ok':rush&&a.path>=0&&!r.dead?'hintOk':mine>=0?i===mine?'on':'':on?'on':'';
    return btn('route:'+j,`<span class="mat">${math(r.move)}</span>${state==='ok'||state==='hintOk'?ic('check'):state==='no'?ic('close'):''}`,'option '+state,won||on&&train(),`data-pick style="--i:${j}" aria-pressed="${on||i===mine}"`)
   }).join('')}</div>${train()&&a.path>=0?judgeMethod(q.routes[a.path]):''}`
 }
 const judgeMethod=r=>`<div class="verdict ${r.dead?'no':'ok'}"><strong>${r.dead?game.ex.event.rush?t('这样不行','That won’t work'):t('这样不行，换一个试试','That won’t work. Try another'):t('可行！','That works!')}</strong>${r.dead?`<div class="mat">${openingExplanation(r)}</div>`:''}</div>`;
 function pickMethod(a,i){
  if(currentPaper().closed||lockedReview()||!currentText(a).routes[i]?.move)return;
  if(!train()){draft=i===a.path?null:{id:a.id,i};return refresh(false)}
  const again=a.path>=0,rush=game.ex.event.rush;if(a.path===i||rush&&again)return;
  Easy.choose(a,i);const ok=!currentRoute(a).dead;
  if(rush)Rush.judge(ok);Streak.mark(ok,again);refresh(false);
  requestAnimationFrame(()=>app.querySelector('.verdict')?.scrollIntoView({block:'nearest'}))
 }
 function confirmMethod(a){const i=draftOf(a);if(i<0)return;draft=null;Easy.choose(a,i)}
 function methodBar(a,b,after,skip){
  if(game.ex.event.rush)return a.path<0?'':Kit.main('rushNext',Rush.over()?t('看成绩','See the result'):t('下一关','Next'));
  const i=draftOf(a),cost=i<0?a.cost:entryDue(a,i),short=!train()&&cost>b.mins-b.spent;
  if(a.path>=0&&i<0)return finish(b,after);
  if(train())return skip;
  return (a.path<0?skip:Kit.side(...endAction(b,after)))+Kit.main('methodConfirm',short?t('时间不够了','Not enough time'):(a.path<0?t('确认','Confirm'):t('改选这个','Change to this'))+`<small>${t(`用 ${cost} 分钟`,`${cost} min`)}</small>`,i<0||short)
 }

 // ---------- 选思路
 function chooser(a){
  const q=currentText(a),moves=!!q.routes[0]?.move,order=moves?tileIndices(a):numbers(q.routes.length);
  return `<h2>${moves?t('从哪里下手？','Where would you start?'):t('选一种做法','Choose an approach')}</h2>${moves?openingNotation(a):''}
   <div class="starts">${order.map((i,j)=>{
    const r=q.routes[i],out=moves&&openingFlag(a,i),price=entryDue(a,i),begun=a.answers[i]?.length||a.pendingCards?.[i]?.values.length;
    const state=i===a.path?t('正在写','In progress'):begun?t('写了一半','Started'):a.tried?.includes(i)?t('试过','Tried'):'';
    const foot=[moves&&r.branch?GeoStudy.label(r.branch):'',state,price?t(`用 ${price} 分钟`,`${price} min`):''].filter(Boolean).join(t('，',', '));
    return `<div class="start${out?' out':''}">${btn('route:'+j,`<span class="mat">${moves?math(r.move):esc(r.title)}</span>${foot?`<small>${foot}</small>`:''}`,'choice',lockedReview(),'data-pick')}
     ${moves?Kit.icon('strike:'+j,out?'redo':'close',out?t('恢复这张','Restore'):t('先排除这张','Rule out'),`aria-pressed="${!!out}"`):''}</div>`
   }).join('')}</div>`
 }

 // ---------- 答卷上已经写下的：选的思路，和前面每一步。点开能看当时的问题，也能从那里重做。
 const shownAs=(s,k)=>s.digits?Kit.num(String(k).padStart(s.digits,'0')):math(s.options[k]);
 const told=(s,x)=>s.order?`<ol>${x.map(k=>`<li>${math(s.options[k])}</li>`).join('')}</ol>`:x.map(k=>shownAs(s,k)).join('<br>');
 const pen=ok=>`<svg class="pen ${ok?'ok':'no'}" viewBox="0 0 32 32" role="img" aria-label="${ok?t('对','Right'):t('错','Wrong')}"><path pathLength="1" d="${ok?'M5 18.500c2.500 1.500 5 5 6.500 8C15 18 21 9.500 28 4.500':'M7 7c6 5 12 12 18 19M25.500 6C19 12 12 19 6.500 26.500'}"/></svg>`;
 function work(a,upto){
  const r=currentRoute(a),xs=written(a).slice(0,upto);if(!r||!r.move&&!xs.length)return '';
  const wet=ink===a.id+':'+upto;if(wet)requestAnimationFrame(()=>{ink=''}); // 刚写下的一行，写字的动效只放一次
  return `<div class="work">${r.move?`<div class="line idea mat">${math(r.move)}</div>`:''}${xs.map((x,j)=>{
   const s=r.steps[j];
   return `<details class="line${wet&&j===upto-1?' fresh':''}"><summary><span class="mat">${told(s,x)}</span>${train()?pen(right(s,x)):''}</summary><div class="mat">${math(s.ask)}</div>${train()?`<div class="mat">${DecisionCards.feedback(s,x,true)}</div>`:''}
    <div class="quick">${Kit.side('stepback:'+j,t('从这里重做','Redo from here'))}${HalfCredit.button(a,j)}</div></details>`
  }).join('')}</div>`
 }

 // ---------- 当前一步
 const note1=s=>s.method?t('热身，不计分','Warm-up, not scored'):s.multi&&!s.order?t('可以选多个','Select all that apply'):'';
 function ask(s){
  return `${s.setup?`<div class="setup mat">${math(s.setup)}</div>`:''}<div class="ask mat">${math(s.ask)}</div>${note1(s)?`<p class="tip">${note1(s)}</p>`:''}`
 }
 function options(a,s,j,answer){
  const order=layoutStep(a,s,a.path,j);
  if(s.order)return Arrange.list(order,answer?revealed?s.ok:answer:paperDraft,k=>math(s.options[k]),answer?{ok:s.ok,still:revealed}:null);
  const short=order.length>=4&&order.every(k=>String(s.options[k]).length<=40);
  return `<div class="options${short?' pairs':''}${answer?revealed?'':' judged':' deal'}">${order.map((k,i)=>{
   const mine=answer?answer.includes(k):paperDraft.includes(k),good=s.ok.includes(k);
   const state=!answer?mine?'on':'':mine?good?'ok':'no':revealed&&good||right(s,answer)&&s.multi&&good?'hintOk':'';
   return btn('opt:'+i,`<span class="mat">${math(s.options[k])}</span>${state==='ok'||state==='hintOk'?ic('check'):state==='no'?ic('close'):''}`,'option '+state,!!answer,`data-pick style="--i:${i}" aria-pressed="${mine}"`)
  }).join('')}</div>`
 }
 function keys(s,answer){
  const shownDigits=answer?String(answer[0]).padStart(s.digits,'0').split(''):paperDraft;
  return `<div class="keys"><div class="cells${answer?right(s,answer)?' ok':' no':''}">${numbers(s.digits).map(j=>`<span class="cell${!answer&&j===paperDraft.length?' now':''}">${shownDigits[j]??''}</span>`).join('')}</div>
   ${answer?'':`<div class="pad">${[1,2,3,4,5,6,7,8,9].map(v=>btn('digit:'+v,Kit.num(v),'',paperDraft.length>=s.digits)).join('')}${btn('erase',t('删除','Delete'),'wide',!paperDraft.length)}${btn('digit:0',Kit.num(0),'',paperDraft.length>=s.digits)}</div>`}</div>`
 }
 function verdict(s,x){
  const ok=right(s,x),own=ok?'':s.order?Arrange.broken(x,s.ok):x.map(i=>s.feedback?.[i]).filter(Boolean).map(math).join('<br>');
  if(!ok&&own&&!revealed)return `<div class="verdict no"><strong>${t('不对，再想想','Not quite')}</strong><div class="mat">${own}</div>${btn('reveal',t('直接看讲解','Show the explanation'),'textAct')}</div>`;
  return `<div class="verdict ${ok?'ok':'no'}"><strong>${ok?t('对了','Correct'):t('不对','Not quite')}</strong><div class="mat">${math(s.practiceWhy||s.why)}</div></div>`
 }
 function step(a){
  if(a.easy)return methods(a);
  if(picking(a))return chooser(a);
  const r=currentRoute(a),j=judged(a),before=work(a,j>=0?j:written(a).length);
  if(j>=0){const s=r.steps[j],x=written(a)[j];return `${before}<div id="stepView">${ask(s)}${s.digits?keys(s,x):options(a,s,j,x)}${verdict(s,x)}</div>`}
  const s=nextItem(a);
  if(s)return `${before}<div id="stepView">${ask(s)}${s.digits?keys(s):options(a,s,written(a).length)}</div>`;
  if(r.dead)return `${before}<div class="done"><h2>${t('这条路走不通','This path leads nowhere')}</h2>${train()?`<div class="mat">${openingExplanation(r)}</div>`:`<p>${t('换个起点再试，草稿会留着。','Try another start. Your draft is kept.')}</p>`}</div>`;
  const wrong=train()?r.steps.filter((s,i)=>!right(s,written(a)[i])).length:0;
  return `${before}<div class="done"><h2>${!train()?t('这题写完了','This one is finished'):wrong?t(`写完了，有 ${wrong} 步要再看看`,`Done, with ${wrong} to revisit`):t('全对！','All correct!')}</h2></div>`
 }

 // ---------- 底部按钮
 function bar(a){
  const b=currentPaper(),many=b.qs.length>1,others=b.qs.map((q,i)=>i).filter(i=>i!==b.focus&&!finished(b.qs[i])),after=others.find(i=>i>b.focus)??others[0];
  const skip=many&&after!=null?Kit.side('jump:'+after,t('先跳过','Skip for now')):'';
  if(a.easy)return methodBar(a,b,after,skip);
  if(picking(a))return skip+(currentRoute(a)?Kit.main('resumeRoute',t('接着刚才的写','Resume my draft')):'');
  const j=judged(a),s=nextItem(a),r=currentRoute(a);
  if(j>=0){
   const ok=right(r.steps[j],written(a)[j]);
   if(ok)return s?Kit.main('nextStep',t('继续','Continue')):finish(b,after);
   return (s?Kit.side('nextStep',t('继续','Continue')):Kit.side(...endAction(b,after)))+Kit.main('stepback:'+j,t('再试一次','Try again'))
  }
  if(s){
   if(train()&&!s.multi&&!s.digits)return skip;
   const cost=costToExplore(a),short=!train()&&cost>b.mins-b.spent,full=s.digits?paperDraft.length===s.digits:s.order?paperDraft.length===s.options.length:paperDraft.length>0;
   return skip+Kit.main('confirmChoice',short?t('时间不够了','Not enough time'):t('确认','Confirm')+(cost?`<small>${t(`用 ${cost} 分钟`,`${cost} min`)}</small>`:''),!full||short)
  }
  if(r.dead)return skip+Kit.main('returnEntry',t('换个起点','Choose another start'));
  return finish(b,after)
 }
 const endAction=(b,after)=>after!=null?['jump:'+after,t('下一题','Next problem')]:ready(b)?['seal',t('看结果','See results')]:['submit',train()?t('结束练习','Finish'):t('交卷','Submit')];
 const finish=(b,after)=>Kit.main(...endAction(b,after));

 function view(){
  const a=currentQ();
  return {art:Theatre.bg('examDesk'),top:top(a),problem:problem(a),step:step(a),bar:bar(a)}
 }

 // ---------- 操作
 function choose(a,i){
  const s=nextItem(a);
  if(judged(a)>=0||!s||s.digits||a.writing||currentPaper().closed||s.options[i]==null||!layoutStep(a,s,a.path,written(a).length).includes(i))return;
  if(s.multi)paperDraft=paperDraft.includes(i)?paperDraft.filter(j=>j!==i):[...paperDraft,i];
  else paperDraft=[i];
  if(train()&&!s.multi)return commit();
  keepPendingCards(a);update(a,s)
 }
 function commit(){
  const a=currentQ(),n=written(a).length,path=a.path;
  if(train()){shown={id:a.id,path,step:n};revealed=false}
  const step=nextItem(a);commitChoice();
  if(train()&&written(a).length>n&&!step.method)Streak.mark(right(step,written(a)[n]),!!a.retried);
  if(written(a).length===n)shown=null;else if(!train()){ink=a.id+':'+(n+1);refresh(false)}
  else if(shown)requestAnimationFrame(()=>app.querySelector('.verdict')?.scrollIntoView({block:'nearest'}))
 }
 const proceed=()=>{const a=currentQ();ink=a.id+':'+written(a).length;shown=null;revealed=false;redraw()};
 const reveal=()=>{revealed=true;refresh(false)};
 // 选中时只改按钮状态，不重画整块。
 function update(a,s){
  const box=$('stepView'),foot=Kit.region('bar');
  persist();
  if(!box||!foot||s.digits)return refresh(false);
  if(s.order)return Motion.shift(app,()=>refresh(false));
  const order=layoutStep(a,s,a.path,written(a).length),nodes=box.querySelectorAll('[data-act^="opt:"]');
  if(nodes.length!==order.length)return refresh(false);
  nodes.forEach((x,j)=>{const on=paperDraft.includes(order[j]);x.classList.toggle('on',on);x.setAttribute('aria-pressed',String(on))});
  foot.innerHTML=bar(a);Kit.touched('step','bar')
 }
 function picker(a){if(!a||currentPaper().closed||lockedReview())return;a.writing=false;shown=null;open.add(a);redraw()}
 function back(a){if(!a||a.path<0||currentPaper().closed)return;open.delete(a);a.writing=false;restorePendingCards();redraw()}
 function focus(){
  requestAnimationFrame(()=>{
   const box=Kit.region('step'),head=Kit.region('top');if(!box||!head)return;
   // 写过的几行留在上面，露出最后一行，当前一步对着视线。
   const el=$('stepView')||box,keep=el===box||!box.querySelector('.work')?0:64;
   if(box.scrollHeight>box.clientHeight+1)box.scrollTop+=el.getBoundingClientRect().top-box.getBoundingClientRect().top-keep;
   const r=el.getBoundingClientRect(),line=head.getBoundingClientRect().bottom+keep;
   if(r.top<line-4||r.top>window.innerHeight*.6)window.scrollTo({top:window.scrollY+r.top-line-8,behavior:'instant'})
  })
 }

 // ---------- 弹窗：更多、规则
 // 复制题目和当前一步，方便发给别人问，或者告诉我们哪里有错。
 function copy(a){
  const rec=currentRecord(a),q=currentText(a),r=a.easy?null:currentRoute(a),j=judged(a)>=0?judged(a):written(a).length,s=r?.steps[j],m=currentMeta(a);
  Daily.send([L(rec.source)||questionListTitle(m),q.text,s?t(`第 ${j+1} 步：`,`Step ${j+1}: `)+s.ask:'',...(s&&!s.digits?layoutStep(a,s,a.path,j).map((k,i)=>String.fromCharCode(65+i)+'. '+s.options[k]):[]),t('题号 ','ID ')+a.id+'　v'+VERSION].filter(Boolean).join('\n'),t('已复制，可以粘贴发给别人。','Copied. Paste it anywhere.'))
 }
 function menu(a){
  const b=currentPaper(),rec=currentRecord(a),can=a.easy?{}:trickState(a),tr=a.trick,flag=a.easy?'':currentRoute(a)&&!picking(a)?HalfCredit.button(a,written(a).length)+HalfCredit.status(b):HalfCredit.status(b);
  const swap=!a.easy&&!picking(a)&&!(rec.direct&&!rec.open);
  const tricks=tr?`${Kit.item(tr.kind==='recall'?'memory':'guide:moves','star',esc(trickName(tr.kind)),tr.kind==='recall'?t('看例题','Example'):t('已用过','Used'))}`:
   ['spark','pace','recall'].filter(k=>can[k]).map(k=>Kit.item('consider:'+k,'star',esc(trickName(k)),t('1 点灵感','1 inspiration'))).join('');
  Kit.sheet(t('更多','More'),`<div class="rows">${swap?Kit.item('returnEntry','redo',t('换个思路','Change approach')):''}${tricks}
   ${train()&&!ready(b)&&!game.ex.event.rush?Kit.item('submit','flag',t('结束练习，看讲解','Finish and see the solution')):''}
   ${Kit.item('readiness','chart',t('解题状态','Readiness'),Kit.num(a.lens.score))}
   ${Kit.item('examRules','info',t('规则','Rules'))}
   ${rec.tex&&!rec.reviewFigure?Kit.item('tex','save',t('导出配图','Export the diagram'),'TikZ'):''}
   ${Kit.item('copyProblem','folder',t('复制这道题','Copy this problem'))}
   ${Kit.flag(currentMeta(a))}
   ${game.lab?'':Kit.item('home','home',t('存好，回主页','Save and leave'))}</div>${flag?`<div class="quick">${flag}</div>`:''}`)
 }
 function rules(){
  const b=currentPaper();
  if(game.easy)return Kit.sheet(Easy.name(true),`<p>${Easy.rules(train())}</p><p>${Easy.skills()}</p>${questionWeight(game.ex,b)}${Theatre.reportCutoff()}`);
  Kit.sheet(t('规则','Rules'),`<ul>
   ${train()?`<li>${t('练习不计时，点一下就判对错，可以随时重做。','Practice is untimed. Each tap is checked at once, and you can redo any step.')}</li>`:
   `<li>${t(`本卷 ${b.mins} 分钟。确认一步才扣时间，读题不扣，重做也不扣。`,`You have ${b.mins} minutes. Confirming a step costs time. Reading and redoing do not.`)}</li>
   <li>${t('交卷后才判对错，只看当前思路里已确认的步骤。','Marking happens after you submit and covers only the confirmed steps of your current approach.')}</li>`}
   <li>${t('填空和选择看最后答案。证明题从头数，连续对几步给几步的分。','Short answers are marked on the final result. Proofs earn marks for each correct step in a row from the start.')}</li></ul>
   ${questionWeight(game.ex,b)}${Theatre.reportCutoff()}`,Kit.side('guide:moves',t('特技说明','About moves')))
 }
 function readiness(a){
  const d=a.lens,m=currentMeta(a);
  Kit.sheet(t('解题状态','Readiness'),`<p class="bigScore">${Kit.num(d.score)}<span>${Kit.num('/ 100')}</span></p>
   <p>${topicName(classKey(m))}${d.lucky?t('，今天手气不错',', feeling lucky today'):''}${d.recalled?t('，想起了学过的',', recalling ')+tagTitle(d.recalled):''}</p>
   <p>${t('状态越好，用时越少，可走的路也越多。','Better form costs less time and opens up more valid moves.')}</p>`,Kit.side('abilities',t('看能力','See skills')))
 }
 const reset=()=>{draft=null;shown=null;revealed=false;folded=false};
 return {view,pickMethod,confirmMethod,picker,back,focus,open,menu,copy,pen,told,rules,readiness,choose,commit,proceed,reveal,update,fold,reset,figure,statement}
})();
