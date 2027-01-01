// 电脑版和安卓版共用的检查步骤。page 是 App 里的页面。
import {act,nap,until} from './lib.mjs';
export const ready=page=>page.waitForSelector('#app .s-start .mainAct',{timeout:90000});
// 设了 SHOTS 就把画面存下来，方便人看。
export const shot=async(page,name)=>{if(process.env.SHOTS)await page.screenshot({path:`${process.env.SHOTS}/${name.trim()}.png`}).catch(()=>{})};
// 全程只点按钮：开新生涯 → 训练 → 比赛 → 交卷 → 结算。
export async function contest(page,check,tag=''){
  await act(page,'new');await nap(1200);await page.selectOption('#app [data-field=grade]','10');await nap(300);await act(page,'launch');await nap(1500);
  for(let i=0;i<6&&await page.locator('#app [data-act="story:0"]').count();i++){await act(page,'story:0');await nap(900)}
  const left=await page.evaluate(()=>game.left);await act(page,'train:study');await nap(900);
  check(await page.evaluate(()=>game.left)===left-1,tag+'训练');
  for(let i=0;i<12&&await page.evaluate(()=>game.phase)!=='event';i++){const s=page.locator('#app [data-act="story:0"]');if(await s.count())await s.click();else await act(page,'forward');await nap(900)}
  await act(page,'play');await until(page,'exam');await nap(900);
  // 一题一题点选项，答对再交卷。时间用完就剩下的不答。
  for(let n=0;n<120;n++){
    const s=await page.evaluate(()=>{const b=currentPaper(),i=b.qs.findIndex(a=>!a.stuck&&(a.path<0||nextItem(a)));if(i<0)return null;const a=b.qs[i];if(currentQ()!==a)return {go:'jump:'+i};
      if(a.path<0){const r=currentText(a).routes,i=r.findIndex(x=>!x.dead);return {go:'route:'+(r[0].move?tileIndices(a):numbers(r.length)).indexOf(i)}} // 起点按钮在屏幕上是打乱的
      const s=nextItem(a);if(!s.digits){const shown=layoutStep(a,s,a.path,written(a).length),good=s.ok.filter(k=>shown.includes(k)),picked=paperDraft.filter(k=>good.includes(k));
        // 单选题可能有几个选项都算对，选一个就够。
        if(s.multi?picked.length<good.length:!picked.length)return {go:'opt:'+shown.indexOf(good.find(k=>!picked.includes(k)))}}
      if(document.querySelector('#app [data-act=confirmChoice]:not(:disabled)'))return {go:'confirmChoice'};a.stuck=true;return {}});
    if(!s)break;if(s.go){await page.locator(`#app [data-act="${s.go}"]`).first().click();await nap(120)}
  }
  const end=await page.evaluate(()=>{const b=currentPaper(),left=b.mins-b.spent,open=b.qs.filter(a=>!finished(a));
    return {left,open:open.length,short:open.every(a=>a.cost>left||a.stuck&&nextItem(a)?.digits)}});
  const wrote=await page.evaluate(()=>{let n=0;for(const a of currentPaper().qs){delete a.stuck;n+=Object.values(a.answers).flat().length}return n});await shot(page,tag+'exam');
  await act(page,'submit');await nap(400);if(await page.locator('#modal [data-act=seal]').count())await page.click('#modal [data-act=seal]');
  await until(page,'report');await nap(900);
  const r=await page.evaluate(()=>({got:currentPaper().score,all:currentPaper().total,blank:[...document.querySelectorAll('#app [class*="vn-"]')].filter(e=>!e.style.getPropertyValue('--picture')).length}));
  check(wrote>0&&r.got>0&&(!end.open||end.short),`${tag}断网打完一场比赛，写了 ${wrote} 步，得分 ${r.got}/${r.all}，剩 ${end.left} 分钟，${end.open} 题没写完`);await shot(page,tag+'report');check(!r.blank,tag+'图片都在')
}
export const saved=page=>page.evaluate(()=>localStorage.getItem(saveName(0)));
// 首页 → 更多 → 更新。
export async function seeUpdate(page,timeout=20000){
  await page.waitForSelector('#app .homeLinks .dot',{timeout});await act(page,'more');await nap(300);
  return page.locator('#modal .rowAct').first().innerText()
}
