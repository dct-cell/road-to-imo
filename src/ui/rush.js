// 闯关：每题选一个方法，越往后越难。三颗心，错一题少一颗。
const Rush=(()=>{
 const key=STORE+':rush',best=()=>Number(readLocal(key))||0;
 let won=0,round=0,hearts=3,seen=new Set(),fresh=false,top=0;
 const live=()=>!!game?.ex?.event.rush,level=()=>won;
 // 难度跟着过关数走。每四关来一道证明题。
 function next(){
  const proof=won>3&&won%4===3,aim=proof?1+won*.14:450+won*75,width=proof?.5:140;
  const v=x=>proof?x.d:x.r,pool=CATALOG.filter(x=>x.checked&&!x.filler&&x.group===(proof?'proof':'short')&&!seen.has(x.id));
  for(let w=width;;w*=1.6){const near=pool.filter(x=>Math.abs(v(x)-Math.min(aim,proof?6:3200))<=w);if(near.length>7||w>9000)return pick(near.length?near:pool)}
 }
 async function deal(){
  const m=next(),e={n:'闯关',enName:'Gauntlet',rush:true,set:[m.id],drill:true,practice:true,train:true,seed:randi(2e9),m:1,papers:[m.kind==='p'?'60|1p7':'30|1q1'],level:3};
  const ex=rollPaper(game,e,e.seed,[]),a=ex.papers[0].qs[0];
  a.lens={...a.lens,score:70,correct:2,slots:5,lucky:false};
  round++;try{await beginPaper(e,{preview:ex})}catch(x){round--;throw x}seen.add(m.id);Sheet.reset();window.scrollTo(0,0)
 }
 async function start(){
  initSetup(false);initLab();ui='lab';lab.grade=10;lab.easy=true;game=labProfile();
  won=0;round=0;hearts=3;fresh=false;top=best();seen=new Set();
  try{await deal()}catch(x){game=null;ui='start';refresh();throw x}
 }
 function judge(ok){
  if(ok){won++;if(won>best()){storeLocal(key,String(won));fresh=true}}else hearts--
 }
 const go=()=>hearts>0?deal():end();
 const bar=()=>`<span class="hearts" role="img" aria-label="${t(`还有 ${hearts} 颗心`,`${hearts} hearts left`)}">${[1,2,3].map(i=>`<svg viewBox="0 0 24 24" class="${i>hearts?'gone':''}" aria-hidden="true"><path d="M12 21C5 15.5 2 12 2 8a5 5 0 0 1 10-1.6A5 5 0 0 1 22 8c0 4-3 7.500-10 13Z"/></svg>`).join('')}</span><span class="streak">${t('过关','Cleared')} ${Kit.num(won)}</span>`;
 function end(){
  if(fresh){Motion.cheer()}
  Kit.sheet(t('这次闯到这里','That’s the run'),`<div class="today"><p class="bigScore"><b class="num">${won}</b><span>${t('关','cleared')}</span></p><p>${fresh&&top?t(`新纪录！原来是 ${top} 关。`,`New best! The old one was ${top}.`):t(`最好成绩 ${best()} 关`,`Best: ${best()}`)}</p></div>`,
   Kit.side('rushShare',t('分享','Share'))+Kit.main('rush',t('再闯一次','Go again')))
 }
 const share=()=>Daily.send(t(`我在走向IMO 闯到第 ${won} 关，你能到几关？`,`I cleared ${won} in Road to the IMO. Can you beat that?`)+'\nhttps://dct-cell.github.io/road-to-imo/');
 const accept=n=>{if(Number.isSafeInteger(n)&&n>best()&&n<10000)storeLocal(key,String(n))};
 return {packet:best,accept,start,go,judge,bar,end,share,live,level,best,round:()=>round,over:()=>hearts<1}
})();
