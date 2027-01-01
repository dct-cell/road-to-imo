// 像玩家一样用鼠标点：简单模式、每日五题、闯关、声音、战报。
import fs from 'node:fs';
import {start,act,nap,until,up,career} from './lib.mjs';
const {open,check,finish}=await start();
// 第 j 张方法卡：want 选对的或选错的
const card=(page,want)=>page.waitForFunction(()=>!locked&&game?.phase==='exam').then(()=>page.evaluate(want=>{const a=currentQ(),q=currentText(a),o=tileIndices(a);return 'route:'+o.findIndex(i=>!q.routes[i].dead===want)},want));
const clean=(page,tag)=>check(!page.errors.length&&!page.missing.length,tag+'没有报错 '+[...page.errors,...page.missing].slice(0,3).join(' '));
await Promise.all([[1440,900,false],[390,844,true]].flatMap(([w,h,en])=>{const tag=`${w}×${h} ${en?'英文':'中文'} `;return [
 async()=>{ // 简单模式的生涯
  const page=await open({w,h,en});await act(page,'new');await nap(700);await act(page,'difficulty:easy');await page.selectOption('#app [data-field=grade]','11');await act(page,'launch');await nap(900);
  check(await page.evaluate(()=>game.easy===true),tag+'能选简单模式开局');
  await page.evaluate(async()=>{for(let i=0;i<60&&!(game.phase==='event'&&!curr().practice&&curr().papers.length);i++){if(game.pending)decide(0);else if(game.phase==='plan')await control('forward');else if(game.phase==='event')await control('play');else if(game.phase==='exam')await control('seal');else await control('nextPaper')}});
  await nap(700);await act(page,'play');await until(page,'exam');await nap(800);
  const s=()=>page.evaluate(()=>({path:currentQ().path,spent:currentPaper().spent,paid:currentQ().paid}));
  await act(page,await card(page,false));const a=await s();check(a.path<0&&a.spent===0,tag+'考试点方法只是选中，不扣时间');
  await act(page,'methodConfirm');const b=await s();check(b.path>=0&&b.spent>0,tag+'按确认才算，扣了 '+b.spent+' 分钟');
  check(!await page.locator('#app .verdict').count(),tag+'考试中不提前说对错');
  await act(page,await card(page,true));await act(page,'methodConfirm');const c=await s();check(c.spent===2*b.spent&&c.paid===c.spent,tag+'改选要再扣一次时间');
  const was=await page.evaluate(()=>JSON.stringify(game.ex.papers));await page.reload();await up(page);await act(page,'resume');await until(page,'exam');
  check(await page.evaluate(()=>JSON.stringify(game.ex.papers))===was,tag+'简单模式考到一半刷新，作答还在');
  await act(page,'submit');await nap(300);if(await page.locator('#modal [data-act=seal]').count())await page.click('#modal [data-act=seal]');await until(page,'report');await nap(500);
  check(await page.evaluate(()=>currentPaper().qs[0].mark===currentPaper().qs[0].points),tag+'改成对的方法，拿到满分');
  await act(page,'jump:0');await nap(300);check(await page.locator('#app .review .good').count()>0,tag+'讲评里说明哪个方法可行');clean(page,tag+'简单模式')
 },
 async()=>{ // 每日五题
  const page=await open({w,h,en});await page.click('#app [data-act=daily]');await act(page,'dailyWay:easy');await act(page,'dailyGo');await until(page,'exam');await nap(700);
  for(let i=0;i<5;i++){if(i)await act(page,'jump:'+i);await nap(60);if(i===2){await act(page,await card(page,false));await nap(60)}if(i!==3)await act(page,await card(page,true));else await act(page,await card(page,false));await nap(60)}
  await page.evaluate(()=>control('seal'));await until(page,'report');await nap(500);
  check(await page.evaluate(()=>Daily.done())==='00120',tag+'每日五题：一次做对、改对、做错分得清 '+await page.evaluate(()=>Daily.done()));
  await page.context().grantPermissions(['clipboard-read','clipboard-write']);await page.evaluate(()=>{Object.defineProperty(navigator,'share',{value:undefined})});await act(page,'shareDaily');await nap(300);
  const text=await page.evaluate(()=>navigator.clipboard.readText());check(/🟩🟩🟨🟥🟩/u.test(text)&&/road-to-imo/.test(text),tag+'分享的文字对');
  await act(page,'nextPaper');await nap(600);check(await page.evaluate(()=>ui==='start')&&!await page.locator('#app [data-act=daily] .dot').count(),tag+'做完回首页，红点消失');
  // 重做不改第一遍的成绩；第二天续上，隔天归零
  await act(page,'daily');await act(page,'dailyGo');await until(page,'exam');await nap(400);await page.evaluate(()=>control('seal'));await until(page,'report');
  const run=await page.evaluate(()=>{const keep=Daily.done(),real=Date,at=n=>{globalThis.Date=class extends real{constructor(...a){super(...(a.length?a:[real.now()+n*864e5]))}static now(){return real.now()+n*864e5}}};at(1);const next=Daily.run(),open=Daily.done();at(2);const gone=Daily.run();globalThis.Date=real;return {keep,next,open:open??null,gone}});
  check(run.keep==='00120'&&run.next===1&&run.open===null&&run.gone===0,tag+'重做不覆盖成绩，连续天数断了归零 '+JSON.stringify(run));clean(page,tag+'每日五题')
 },
 async()=>{ // 闯关
  const page=await open({w,h,en});await act(page,'practice');await act(page,'rush');await until(page,'exam');await nap(700);let right=0;
  for(const want of [true,true,false,true,false,true,true,false]){
   await act(page,await card(page,want));right+=want;await nap(50);
   const st=await page.evaluate(()=>[Rush.level(),document.querySelectorAll('#app .hearts .gone').length]);if(st[0]!==right)check(false,tag+'过关数不对 '+st);
   check(await page.locator('#app .options button:not(:disabled)').count()===0,tag+(want?'答对':'答错')+`后不能再改，过了 ${st[0]} 关，丢了 ${st[1]} 颗心`);
   await act(page,'rushNext');if(st[1]<3)await page.waitForFunction(()=>!locked&&currentQ()?.path<0);else break
  }
  await nap(300);check(await page.locator('#modal .bigScore').innerText().then(x=>/^5/.test(x.trim()))&&await page.evaluate(()=>Rush.best())===5,tag+'三颗心用完，结算 5 关，记下最好成绩');
  await act(page,'rush');await nap(600);check(await page.evaluate(()=>Rush.level()===0&&game.phase==='exam'&&currentQ().path<0),tag+'能再闯一次');
  await act(page,'quitPaper');await act(page,'quitNow');await nap(500);check(await page.evaluate(()=>ui==='start'),tag+'退出回到首页');clean(page,tag+'闯关')
 },
 async()=>{ // 声音开关、战报
  const page=await open({w,h,en});await act(page,'more');await act(page,'sound');check(await page.evaluate(()=>!Sound.on()),tag+'能关声音');await page.reload();await up(page);check(await page.evaluate(()=>!Sound.on()),tag+'关掉后一直是关的');
  await career(page,12);await page.evaluate(()=>{game.phase='end';game.cup='IMO';refresh()});await nap(700);await act(page,'poster');await page.waitForSelector('#modal .poster');
  const size=await page.evaluate(()=>{const i=document.querySelector('#modal .poster');return i.decode().then(()=>[i.naturalWidth,i.naturalHeight].join('×'))});
  const [d]=await Promise.all([page.waitForEvent('download'),act(page,'posterSave')]);check(size==='1080×1440'&&fs.statSync(await d.path()).size>6e4,tag+'战报能生成、能保存 '+size);clean(page,tag+'战报')
 }
]}).map(f=>f()));
await finish();
