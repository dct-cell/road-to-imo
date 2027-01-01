// 断网、缺文件、玩到一半发新版：要有提示，存档和作答不能丢。
import {start,act,nap,until,up,career} from './lib.mjs';
const {open,check,finish}=await start();
const box=page=>page.locator('#modal').innerText();
await Promise.all([
 async()=>{ // 打开时断网
  const page=await open({ready:false});await up(page);
  await page.route('**/app.js*',r=>r.abort());await page.reload();
  await page.waitForSelector('#loading button');check(true,'打开时断网：显示重试');
  await page.unroute('**/app.js*');await page.click('#loading button');await up(page);check(true,'连上后点重试能进游戏')
 },
 async()=>{ // 日常里断网
  const page=await open();await career(page,9);await nap(900);const was=await page.evaluate(()=>JSON.stringify([game.left,game.energy,game.phase]));
  await page.route('**/packs/**',r=>r.abort());
  await act(page,'drill');await page.click('#modal [data-act^="one:"]');await page.waitForSelector('#modal .mainAct',{timeout:15000});
  check(/没连上网络/.test(await box(page))&&await page.evaluate(()=>JSON.stringify([game.left,game.energy,game.phase]))===was,'做题时断网：有提示，次数和精力没少');
  await page.unroute('**/packs/**');await page.click('#modal .mainAct');await until(page,'exam');
  check(await page.evaluate(()=>game.left)===JSON.parse(was)[0]-1,'点「再试一次」接着做，只扣一次')
 },
 async()=>{ // 考到一半关掉，再打开时题包下载不到
  const page=await open();await career(page,10);
  await page.evaluate(async()=>{for(let i=0;i<60&&game.phase!=='exam';i++){if(game.pending)decide(0);else if(game.phase==='plan')await control('forward');else if(game.phase==='event')await control('play')}if(currentQ().path<0)await control('route:0');persist()});
  const saved=()=>page.evaluate(()=>localStorage.getItem('road-imo-v2-2026')||Object.entries(localStorage).filter(([k])=>k.startsWith('road-imo-v2')).map(x=>x.join()).join());
  const was=await saved();await page.route('**/packs/**',r=>r.abort());await page.reload();
  await page.waitForSelector('#loading button',{timeout:20000});await nap(500);
  check(was.length>500&&await saved()===was,'存档要用的题没取到：停在重试页，存档一字未动');
  await page.unroute('**/packs/**');await page.click('#loading button');await up(page);await act(page,'resume');await until(page,'exam');
  check(await page.evaluate(()=>currentQ().path>=0),'连上后重试，回到考试，作答还在')
 },
 async()=>{ // 一场多卷，第二卷断网
  const page=await open();await career(page,10);
  const r=await page.evaluate(async()=>{const e=ROUTES&&{n:'测试',enName:'Test',m:1,papers:['20|2q1','20|2q1'],level:2,practice:true};await beginPaper(e);await control('seal');const real=window.fetch;window.fetch=()=>Promise.reject(Error('断网'));let kind='';try{await control('nextPaper')}catch(x){kind=x.kind}
   const mid=[game.ex.pi,game.phase];window.fetch=real;await control('nextPaper');return {kind,mid,after:[game.ex.pi,game.phase]}});
  check(r.kind==='offline'&&r.mid.join()==='0,report'&&r.after.join()==='1,exam','换下一卷时断网：停在原处，连上后正常进入 '+JSON.stringify(r))
 },
 async()=>{ // 多卷考试存进手动存档，再打开菜单
  const page=await open();await career(page,10);
  // 一路答对，打到第一场分两卷的正式比赛。
  const where=await page.evaluate(async()=>{for(let i=0;i<300;i++){
    if(game.pending){decide(0);continue}
    if(game.phase==='exam'){if(game.ex.papers.length>1)break;for(const a of currentPaper().qs){if(a.path<0)a.path=currentText(a).routes.findIndex(x=>!x.dead);a.answers[a.path]??=[];for(let s;(s=nextItem(a));)a.answers[a.path].push(s.multi?[...s.ok]:[s.ok[0]])}await control('seal');continue}
    if(game.phase==='report'){await control('nextPaper');continue}
    const m=document.querySelector('#app .mainAct')||document.querySelector('#app [data-act=forward]');await control(m.dataset.act);if(modal.open){const d=modal.querySelector('.mainAct');if(d)await control(d.dataset.act);modal.close()}}
   const at=game.phase+' '+game.ex?.papers.length+' 卷';await control('slotNow:2');await control('saves');return at});
  check(/^exam [2-9]/.test(where),'打到分卷的比赛：'+where);
  check(await page.locator('#modal [data-act="readSlot:2"]:not(:disabled)').count()===1,'多卷考试存进手动存档，菜单里能看到');
  await page.route('**/packs/**',r=>r.abort());await page.reload();await page.waitForSelector('#loading button',{timeout:20000});
  check(await page.evaluate(()=>!!localStorage.getItem(saveName(2))),'手动存档的题没取到：不会当成空位')
 },
 async()=>{ // 题包换成了别的内容
  const page=await open();await career(page,9);await nap(900);let other;
  await page.route('**/packs/**',async r=>{other??=await(await r.fetch({url:r.request().url().replace(/packs\/\d+/,'packs/3')})).body();await r.fulfill({body:other})});
  await page.evaluate(()=>{game.misses=[CURATED[0].id];refresh()});await page.evaluate(()=>control('notebook'));await page.click('#modal [data-act^="redo:"]');
  await page.waitForFunction(()=>/刷新/.test(document.querySelector('#modal').innerText)||game.ex,null,{timeout:20000}).catch(()=>{});
  check(/刷新/.test(await box(page))&&await page.evaluate(()=>game.phase==='plan'&&!game.ex),'中途发了新版：提示刷新，不显示错题')
 },
 async()=>{ // 图片缺失不影响玩
  const page=await open();await page.route('**/art/**',r=>r.abort());await career(page,8);await nap(1200);
  check(await page.locator('#app .trainCard').count()===4,'图片下载不到，也能照常操作')
 }
].map(f=>f().catch(e=>check(false,String(e).slice(0,300)))));
await finish();
