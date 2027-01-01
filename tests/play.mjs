// 像玩家一样用鼠标点：练习答错重试、考试点选不误交、五题混合、刷新后继续。
import {start,act,nap,until,up,career} from './lib.mjs';
const {open,check,finish}=await start();
const state=page=>page.evaluate(()=>({n:written(currentQ()).length,spent:currentPaper().spent,draft:paperDraft.length}));
// 当前这一步点哪个：want 为真选对的，否则选错的。
const next=(page,want=true)=>page.evaluate(want=>{const a=currentQ();
  if(a.path<0){const q=currentText(a),o=q.routes[0]?.move?tileIndices(a):q.routes.map((_,i)=>i);return ['route:'+o.findIndex(i=>!q.routes[i].dead)]}
  const s=nextItem(a);if(!s)return [];
  if(s.digits)return [...String(s.ok[0]).padStart(s.digits,'0')].map(d=>'digit:'+d);
  const o=layoutStep(a,s,a.path,written(a).length);return want?s.ok.map(x=>'opt:'+o.indexOf(x)):['opt:'+o.findIndex(x=>!s.ok.includes(x))]},want);

await Promise.all([[1440,900,false],[390,844,true]].map(async([w,h,en])=>{
  const page=await open({w,h,en}),tag=`${w}×${h} ${en?'英文':'中文'} `;
  // 练习
  await career(page,10);await act(page,'drill');await page.click('#modal [data-act^="one:p"]');await until(page,'exam');await nap(900);
  if(await page.evaluate(()=>currentQ().path<0))for(const c of await next(page))await act(page,c);
  for(const c of await next(page,false))await act(page,c);
  check(await page.locator('#app .verdict.no').count()===1,tag+'练习点错，当场看到理由');
  await page.click('#app [data-act^="stepback:"]');await nap(100);
  for(const c of await next(page))await act(page,c);
  check(await page.locator('#app .verdict.ok').count()===1,tag+'重试后答对');
  await page.evaluate(()=>control('seal'));await until(page,'report');await page.evaluate(()=>control('nextPaper'));await nap(900);
  // 正式比赛
  await page.evaluate(async()=>{for(let i=0;i<60&&!(game.phase==='event'&&!curr().practice&&curr().papers.length);i++){if(game.pending)decide(0);else if(game.phase==='plan')await control('forward');else if(game.phase==='event')await control('play');else if(game.phase==='exam')await control('seal');else await control('nextPaper')}});
  await nap(900);await act(page,'play');await until(page,'exam');await nap(900);
  if(await page.evaluate(()=>currentQ().path<0))for(const c of await next(page))await act(page,c);
  const before=await state(page),move=await next(page);await act(page,move[0]);const picked=await state(page);
  check(picked.n===before.n&&picked.spent===before.spent&&picked.draft===1,tag+'考试点选项只是选中，没有提交');
  for(const c of move.slice(1))await act(page,c);await act(page,'confirmChoice');const done=await state(page);
  check(done.n===before.n+1&&done.spent>before.spent,tag+'按确认才提交并扣时间');
  // 考到一半刷新
  const paper=()=>page.evaluate(()=>JSON.stringify(game.ex.papers.map(b=>[b.spent,b.qs.map(q=>[q.id,q.path,q.answers])])));
  const was=await paper();await page.reload();await up(page);await act(page,'resume');await until(page,'exam');
  check(await paper()===was,tag+'考试中途刷新，题目、作答、用时都还在');
  // 五题混合
  await nap(900);await page.evaluate(()=>leaveView());await nap(900);await act(page,'practice');await act(page,'mix:9');await until(page,'exam');await nap(900);
  check(await page.evaluate(()=>new Set(currentPaper().qs.map(q=>currentMeta(q).sub)).size)===4,tag+'五题混合四科都有');
  for(let j=0;j<5;j++){await act(page,'jump:'+j);await nap(60);
    for(let k=0;k<30;k++){const m=await next(page);if(!m.length)break;for(const c of m)await act(page,c);
      const c=page.locator('#app [data-act=confirmChoice]');if(await c.count())await c.click();
      const g=page.locator('#app [data-act=nextStep]');if(await g.count())await g.click()}}
  await page.evaluate(()=>control('seal'));await until(page,'report');
  check(await page.evaluate(()=>currentPaper().score===currentPaper().total),tag+'全部答对得满分');
  check(!page.errors.length&&!page.missing.length,tag+'没有报错 '+[...page.errors,...page.missing].slice(0,3).join(' '))
}));
await finish();
