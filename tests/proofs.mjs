// 排证明、找错：每道题都能打开，做对、做错、看答案，手机上点着也对；做对的记下来。
import {start,act,nap} from './lib.mjs';
const {open,check,finish}=await start();
await Promise.all([['电脑',{}],['手机',{w:390,h:844,hasTouch:true,isMobile:true}],['英文',{en:true}]].map(async([tag,o])=>{
  const page=await open(o);
  await act(page,'practice');await act(page,'proofs:order');await page.waitForSelector('.order');
  const n=await page.evaluate(()=>document.querySelectorAll('.order .option').length);
  for(let i=0;i<n;i++){await page.locator('.order .option:not(.put)').first().click();await nap(30)}
  check(await page.locator('.order .put').count()===n&&await page.locator('[data-act=proofCheck]:not(:disabled)').count()===1,tag+'：点一段排一段，排满才能交');
  await page.locator('.order .put').first().click();check(await page.locator('.order .put').count()===n-1,tag+'：再点一下放回去');
  await act(page,'proofQuit');await page.waitForSelector('.s-start');
  // 所有题过一遍：先故意做错，再看答案，再做对
  const r=await page.evaluate(async en=>{
   const bad=[],all=await Files.proofs(),n={};storeLocal(STORE+':proofs','{}');
   for(const kind of ['order','spot']){
    await Proofs.start(kind);n[kind]=0;
    for(let k=0;k<all[kind].length;k++){
     const text=Kit.region('problem').innerText+Kit.region('step').innerText,lines=[...document.querySelectorAll('[data-act^="opt:"]')];
     if(/undefined|\[object|NaN|\$/.test(text)||document.querySelector('.katex-error')||en&&/[\u3400-\u9fff]/.test(text))bad.push(kind+' 显示 '+text.slice(0,80));
     const q=all[kind].find(q=>math(L({zh:q.text[0],en:q.text[1]}))===document.querySelector('.statement').innerHTML||document.querySelector('.statement').innerHTML.length===math(L({zh:q.text[0],en:q.text[1]})).length);
     if(!q){bad.push(kind+' 对不上题');break}
     const show=x=>{const d=document.createElement('div');d.innerHTML=math(L({zh:x[0],en:x[1]}));return d.innerText},own=b=>b.querySelector('.mat').innerText;
     const tap=x=>{const want=show(x),b=[...document.querySelectorAll('[data-act^="opt:"]')].find(b=>own(b)===want);if(b)Proofs.tap(+b.dataset.act.split(':')[1]);else bad.push(q.id+' 找不到 '+want.slice(0,20))};
     const parts=q.parts||q.lines;
     if(kind==='order')for(const x of [...parts].reverse())tap(x);else tap(parts[(q.bad+1)%parts.length]);
     Proofs.check();if(!document.querySelector('.verdict.no'))bad.push(q.id+' 做错没判错');
     Proofs.again();
     if(kind==='order'){for(const x of [...parts].reverse())tap(x);for(const x of parts)tap(x)}else tap(parts[q.bad]);
     Proofs.check();if(!document.querySelector('.verdict.ok'))bad.push(q.id+' 做对没判对');else n[kind]++;
     Proofs.more()
    }
   }
   return {bad,n,want:{order:all.order.length,spot:all.spot.length},book:JSON.parse(readLocal(STORE+':proofs'))}
  },!!o.en);
  check(!r.bad.length&&r.n.order===r.want.order&&r.n.spot===r.want.spot,`${tag}：排证明 ${r.n.order} 道、找错 ${r.n.spot} 道都判得对 ${r.bad.slice(0,4).join('；')}`);
  check(r.book.order.length===r.want.order&&r.book.spot.length===r.want.spot,tag+'：每道都记下来了，没做过的先出');
  check(!page.errors.length&&!page.missing.length,tag+'：没有报错 '+page.errors.slice(0,2));
}));
await finish();
