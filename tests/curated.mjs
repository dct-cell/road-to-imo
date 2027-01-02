// 每一道手写的题（精选、历届 IMO、委托）：走不通的思路逐个点开看理由，再每步先答错、看理由、重做、答对、拿满分、看讲解。中英文各走一遍。
import {start} from './lib.mjs';
const {open,check,finish}=await start();
const part=6;
await Promise.all([[false,1440,900],[true,390,844]].flatMap(x=>[...Array(part).keys()].map(k=>[...x,k])).map(async([en,w,h,k])=>{
const page=await open({w,h});
const out=await page.evaluate(async([en,k,part])=>{
 changeLang(en);const bad=[],done=[];
 const nap=ms=>new Promise(r=>setTimeout(r,ms)),wait=async f=>{for(let i=0;i<100&&!f();i++)await nap(20)};
 const tap=async i=>{const q=[...document.querySelectorAll('.option')];if(q.length<3||q.some(x=>x.disabled))bad.push('options not ready');q[i].click();await wait(()=>!locked);await nap(0)};
 for(const m of CURATED.filter((_,i)=>i%part===k)){
  game=null;ui='lab';lab={grade:12,girl:true,id:'CHN',index:0,mode:'coach'};
  game=labProfile();await beginPaper({n:'错题重做',enName:'Review drill',revisit:m.id,drill:true,practice:true,train:true,m:1,papers:[m.kind==='p'?'60|1p7':'12|1q1'],level:2});
  await wait(()=>game?.phase==='exam'&&currentRecord(currentQ())&&document.querySelector('#stepView'));
  const a=currentQ();let n=0;
  const look=w=>{const v=document.querySelector('.s-exam');if(!v){bad.push(m.aid+' no view '+w);return}
   if(v.querySelector('.katex-error'))bad.push(m.aid+' katex-error '+w+' '+v.querySelector('.katex-error').textContent.slice(0,40));
   const t=[...v.querySelectorAll('.statement,#stepView')].map(x=>{const c=x.cloneNode(true);c.querySelectorAll('.katex').forEach(k=>k.remove());return c.textContent}).join(' ');
   if(/\$|\\[a-z]|undefined|\[object/.test(t))bad.push(m.aid+' raw text '+w+': '+t.match(/.{0,20}(\$|\\[a-z]|undefined|\[object).{0,20}/)[0]);
   if(en&&/[\u4e00-\u9fff]/.test(t))bad.push(m.aid+' 中文 in EN '+w+': '+t.match(/.{0,10}[\u4e00-\u9fff]+/)[0]);
   for(const o of v.querySelectorAll('.option .mat'))if(o.scrollWidth>o.clientWidth+2)bad.push(m.aid+' option overflow '+w+' '+o.scrollWidth+'>'+o.clientWidth)};
  const all=currentText(a).routes,good=all.findIndex(r=>!r.dead);
  if(a.path<0){
   look('start');const choices=document.querySelectorAll('[data-act^="route:"]').length;if(choices!==all.length||all.length<3)bad.push(m.aid+' 思路只有 '+choices);
   for(const i of all.keys())if(all[i].dead){await control('route:'+i);look('dead'+i);if(!document.querySelector('.done .mat')?.textContent.trim())bad.push(m.aid+' 思路 '+i+' 没有理由');await control('returnEntry')}
   await control('route:'+good);await wait(()=>document.querySelector('.option'))
  }
  if(currentRoute(a)?.steps.length!==all[good].steps.length)bad.push(m.aid+' steps');
  while(nextItem(a)&&n++<9){
   const s=nextItem(a),j=written(a).length,o=layoutStep(a,s,a.path,j);
   if(o.length<3)bad.push(m.aid+' 只有 '+o.length+' 个选项 step '+j);
   // 先错一次，看理由，再重做
   const w=o.findIndex(k=>!s.ok.includes(k));look('ask'+j);await tap(w);look('wrong'+j);
   if(!document.querySelector('.verdict.no'))bad.push(m.aid+' no verdict '+j);
   await control('stepback:'+j);await tap(o.findIndex(k=>s.ok.includes(k)));look('right'+j);
   if(!document.querySelector('.verdict.ok'))bad.push(m.aid+' no ok '+j);await control('nextStep')
  }
  await control('seal');await wait(()=>game.phase==='report');
  if(a.mark!==a.points)bad.push(m.aid+' mark '+a.mark+'/'+a.points);else done.push(m.aid);
  await control('jump:0');if(document.querySelector('.review .katex-error'))bad.push(m.aid+' review katex');
  if(!document.querySelector('.review .draft'))bad.push(m.aid+' no review');
 }
 return {done:done.length,bad}
},[en,k,part]);
check(out.done===await page.evaluate(([k,part])=>CURATED.filter((_,i)=>i%part===k).length,[k,part])&&!out.bad.length,`${en?'英文手机':'中文电脑'}：${out.done} 道题都能走到满分 ${out.bad.slice(0,8).join('；')}`);
check(!page.errors.length&&!page.missing.length,`${en?'英文手机':'中文电脑'}：没有报错 `+page.errors.slice(0,3).join(' '))
}));
await finish();
