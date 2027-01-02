// 读证明的两个小玩法，在「练习」里：排证明（把打乱的几段排好）、找错（一份证明里藏着一处错，圈出来）。
// 题目在 problems/proofs，打成一个题包。做对过哪些记在本机，不进生涯存档。
const Proofs=(()=>{
 const key=STORE+':proofs';
 let all=null,kind='order',q=null,cards=[],picked=[],state='',first=true,run=0;   // state：'' 正在做，'ok' 做对，'no' 做错，'show' 看答案
 const book=()=>{try{const b=JSON.parse(readLocal(key)||'{}');return {order:list(b.order),spot:list(b.spot)}}catch{return {order:[],spot:[]}}};
 const list=x=>Array.isArray(x)?[...new Set(x.filter(k=>/^[PE]\d\d$/.test(k)))]:[];
 const say=x=>math(L({zh:x[0],en:x[1]})),name=k=>k==='order'?t('排证明','Order the proof'):t('找错','Find the flaw');
 const tally=k=>{const n=book()[k].length;return n?t(`做对 ${n} 道`,`${n} solved`):k==='order'?t('把打乱的几段排好','Put the shuffled parts in order'):t('圈出证明里的那处错','Circle the one wrong step')};
 // 没做对过的先出，从易到难；都做完了就随便来。
 function next(){
  const done=new Set(book()[kind]),open=all[kind].filter(x=>!done.has(x.id)&&x.id!==q?.id),low=Math.min(...open.map(x=>x.d));
  q=pick(open.length?open.filter(x=>x.d===low):all[kind].filter(x=>x.id!==q?.id));
  picked=[];state='';first=true;
  cards=kind==='order'?shuffle(numbers(q.parts.length)):numbers(q.lines.length);
  if(kind==='order'&&cards.every((k,i)=>k===i))cards.push(cards.shift())
 }
 async function start(k){
  kind=k==='spot'?'spot':'order';all??=await Files.proofs();q=null;run=0;next();game=null;ui='proofs';refresh();window.scrollTo(0,0)
 }
 const answer=()=>kind==='order'?numbers(q.parts.length):[q.bad];
 function tap(i){
  const k=cards[i];if(state||k==null)return;
  if(kind==='spot')picked=picked[0]===k?[]:[k];
  else picked=picked.includes(k)?picked.filter(x=>x!==k):[...picked,k];
  Motion.shift(app,()=>refresh(false))
 }
 function check(){
  const want=answer();if(state||picked.length!==want.length)return;
  const ok=picked.every((k,i)=>k===want[i]);state=ok?'ok':'no';
  if(ok){Sound.ok(Math.min(6,++run));const b=book();if(!b[kind].includes(q.id)){b[kind].push(q.id);storeLocal(key,JSON.stringify(b))}}
  else{Sound.no();run=0;first=false}
  refresh(false);requestAnimationFrame(()=>app.querySelector('.verdict')?.scrollIntoView({block:'nearest'}))
 }
 function again(){if(state==='no'){state='';if(kind==='spot')picked=[];refresh(false)}}
 function show(){if(state==='no'){state='show';refresh(false)}}
 function more(){next();refresh();window.scrollTo(0,0)}

 function sheet(){
  if(kind==='order')return Arrange.list(cards,state==='show'?answer():picked,k=>say(q.parts[k]),state?{ok:answer(),still:state==='show'}:null);
  return `<div class="options proofLines">${q.lines.map((x,k)=>{
   const on=picked[0]===k,wrong=(state==='ok'||state==='show')&&k===q.bad;
   return btn('opt:'+k,`<span class="mat">${say(x)}</span>`,`option ${wrong?'circled':on&&state!=='show'?state==='no'?'miss':'circled':''}`,!!state,`data-pick aria-pressed="${on}"`)
  }).join('')}</div>`
 }
 function verdict(){
  if(!state)return '';
  if(state==='no')return `<div class="verdict no"><strong>${t('不对，再想想','Not quite')}</strong><div>${kind==='order'?Arrange.broken(picked,answer()):t('承认它前面的话，这一句是对的。','Given the lines before it, this one is fine.')}</div>${btn('proofShow',t('直接看答案','Show the answer'),'textAct')}</div>`;
  return `<div class="verdict ${state==='ok'?'ok':'no'}"><strong>${state==='ok'?kind==='order'?t('排对了','That’s the order'):t('就是这一句','That’s the one'):kind==='order'?t('应该这样排','It goes like this'):t('错在圈出来的这一句','The circled line is wrong')}</strong><div class="mat">${say(q.why)}</div>${q.fix?`<div class="mat">${say(q.fix)}</div>`:''}</div>`
 }
 function view(){
  const need=kind==='order'?q.parts.length:1;
  return {art:Theatre.bg('examDesk'),
   top:`${Kit.icon('proofQuit','close',t('退出','Leave'))}<strong class="qName">${name(kind)}</strong><div class="qTools">${run>1?`<span class="streak">${t('连对','Streak')} ${Kit.num(run)}</span>`:''}</div>`,
   problem:`<div class="qHead"><div><h1>${topicName(q.sub)}</h1><span>${[t('容易','Easy'),t('中等','Medium'),t('有点难','Hard')][q.d-1]}</span></div></div><div class="qBody"><div class="statement">${say(q.text)}</div></div>`,
   step:`<div id="stepView"><div class="ask">${kind==='order'?t('把证明排好。','Put the proof in order.'):t('这份证明有一处错，在哪一句？','One line of this proof is wrong. Which one?')}</div>${sheet()}${verdict()}</div>`,
   bar:state==='no'?Kit.side('proofNext',t('换一道','Skip'))+Kit.main('proofAgain',t('再试一次','Try again')):state?Kit.main('proofNext',t('下一道','Next')):Kit.main('proofCheck',kind==='order'?t('排好了','Done'):t('圈这一句','Circle it'),picked.length!==need)}
 }
 const packet=()=>book();
 function accept(x){if(!x||typeof x!=='object')return;const b=book();for(const k of ['order','spot'])b[k]=[...new Set([...b[k],...list(x[k])])].slice(0,200);storeLocal(key,JSON.stringify(b))}
 return {start,tap,check,again,show,more,view,tally,packet,accept}
})();
