// 首页：封面、标题、一个主按钮。其余入口收在「练习」和「更多」里。
const Home=(()=>{
 function logo(){
  const imo=`<svg viewBox="0 0 320 115" fill="currentColor" aria-hidden="true"><path d="M6 4h30v107H6ZM47 4h35l24 56 24-56h35v107h-27V48l-21 50H95L74 48v63H47Z"/><path fill-rule="evenodd" d="M230 2a55 55 0 1 1-.01 0m0 26a29 29 0 1 0 .01 0"/><path d="m226 61 86-57-36 76-6-34-7-5z"/></svg>`;
  return `<h1 class="logo" aria-label="${t('走向IMO','Road to the IMO')}"><span aria-hidden="true">${t('走向','Road to')}</span>${imo}</h1>`
 }
 function view(){
  const p=savedGame;
  return {
   art:Theatre.bg('cover'),
   lang:['zh','en'].map(k=>btn('lang:'+k,k==='zh'?'中文':'English',(k==='en')===EN?'on':'',false,`lang="${k==='zh'?'zh-Hans':'en'}" aria-pressed="${(k==='en')===EN}"`)).join(''),
   menu:`${logo()}
    ${p?Kit.main('resume',`<span>${t('继续','Continue')}<small>${esc(displayName(p))}　${gradeName(p.grade)}${p.easy?'　'+t('简单','Easy'):''}</small></span>`):Kit.main('new',t('开始','Start'))}
    <div class="homeLinks">${Kit.side('daily',t('每日五题','Daily five')+(Daily.done()?'':`<i class="dot" role="img" aria-label="${t('今天还没做','Not played today')}"></i>`))}${p?Kit.side('new',t('新生涯','New career')):''}${Kit.side('practice',t('练习','Practice'))}${Kit.side('collectionHome',t('图鉴','Gallery'))}${Kit.side('more',t('更多','More')+(Shell.has()?`<i class="dot" role="img" aria-label="${t('有更新','Update available')}"></i>`:''))}</div>`
  }
 }
 // 练习：随手一道、五题混合、自己挑、整卷。都不影响生涯。
 const levels=[[7,'轻松','Easy'],[9,'进阶','Medium'],[11,'挑战','Hard']];
 const practice=()=>Kit.sheet(t('练习','Practice'),`${Easy.picker('practiceWay',Easy.pref())}<div class="mixCard"><h3>${t('五题混合','Five-problem mix')}</h3><p>${t('代数、几何、数论、组合混着来。','Algebra, geometry, number theory and combinatorics together.')}${Streak.best()>2?`<br>${t(`最长连对 ${Streak.best()} 步`,`Best streak: ${Streak.best()} steps`)}`:''}</p>
   <div class="mixLevels">${levels.map(([g,zh,en])=>btn('mix:'+g,t(zh,en))).join('')}</div></div>
  <div class="rows">${Kit.item('rush','bolt',t('闯关','Gauntlet'),Rush.best()?t(`最好 ${Rush.best()} 关`,`Best ${Rush.best()}`):t('三颗心，越来越难','Three hearts, rising difficulty'))}
  ${Kit.item('quickOne','die',t('随便来一道','One random problem'))}
  ${Kit.item('shelf','book',t('自己挑题','Pick a problem'))}
  ${Kit.item('lab','folder',t('做一张卷','Sit a full paper'))}</div>`);
 async function mix(grade){
  if(!levels.some(x=>x[0]===grade))return;
  initSetup(false);initLab();ui='lab';lab.grade=grade;game=labProfile();
  const proof=randi(2)+1,q=5-proof;
  try{await beginPaper({n:'五题混合',enName:'Five-problem mix',mixed:true,drill:true,practice:true,train:true,seed:randi(2e9),m:1,papers:[`45|${q}q1,${proof}p7`],level:3})}
  catch(e){game=null;ui='start';refresh();throw e}
 }
 async function one(){
  openShelf();
  const pool=CATALOG.filter(x=>x.curated),left=pool.filter(x=>!localDeck().has(x.id)),other=left.length?left:CATALOG.filter(x=>x.checked&&!x.filler&&x.group==='short'&&x.min>=7);
  return playSingle(pick(other).id)
 }
 return {view,practice,mix,one}
})();
