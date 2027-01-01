// 随机乱点：几页同时点看得见的按钮，中英文、两种模式都有。再把 20 个地区各打一遍。只要报错、卡死、显示异常就算没过。
import {start,career} from './lib.mjs';
const {open,check,finish}=await start(),secs=Number(process.env.SECS||40),seed=Number(process.env.SEED||(process.env.CI?1:Date.now()%1e6));
console.log('  种子 '+seed);
const skip=/^(fullscreen|reload|export|posterSave|shareDaily|rushShare|tex|errataTex|ai|mentor)/;
await Promise.all([
 ...[[1440,900,false,false],[390,844,true,true],[820,1180,false,true],[390,844,false,false]].map(async([w,h,en,easy],k)=>{
  const page=await open({w,h,en,reducedMotion:'reduce'}),tag=`${w}×${h} ${en?'英文':'中文'} `;page.on('dialog',d=>d.dismiss());
  await page.evaluate(([easy,g])=>{Easy.setPref(easy);initSetup();setup.grade=g;setup.easy=easy;return start(setup)},[easy,[7,10,1,9][k]]);
  const r=await page.evaluate(async([secs,seed,skip])=>{
    const rng=seedRand(seed),no=new RegExp(skip),out={clicks:0,bad:[],acts:{}},t0=performance.now(),trail=[],nap=ms=>new Promise(r=>setTimeout(r,ms));
    const real=console.error;console.error=(...x)=>{out.bad.push('报错 '+String(x[0]?.stack||x[0]).slice(0,500)+' ← '+trail.slice(-5).join(' '));real(...x)};
    let still=0;
    while(performance.now()-t0<secs*1000&&out.bad.length<5){
      const root=modal.open?modal:app,list=[...root.querySelectorAll('[data-act]')].filter(b=>!b.disabled&&b.getClientRects().length&&!no.test(b.dataset.act));
      const fields=[...root.querySelectorAll('select')].filter(x=>x.getClientRects().length);
      if(!list.length){if(modal.open){modal.close();continue}if(++still>40){out.bad.push('没有可点的按钮 '+trail.slice(-5).join(' '));break}await nap(50);continue}still=0;
      if(fields.length&&rng()<.12){const f=fields[Math.floor(rng()*fields.length)],o=f.options[Math.floor(rng()*f.options.length)];f.value=o.value;trail.push('选 '+(f.dataset.field||f.dataset.shelf)+'='+o.value);f.dispatchEvent(new Event('change',{bubbles:true}));await nap(5);continue}
      // 主按钮和选项多点一些，免得一直在弹窗里打转
      const main=list.filter(b=>b.matches('.mainAct,[data-pick],.trainCard')),b=main.length&&rng()<.55?main[Math.floor(rng()*main.length)]:list[Math.floor(rng()*list.length)];
      trail.push(b.dataset.act);out.acts[b.dataset.act.split(':')[0]]=1;out.clicks++;b.click();await nap(12);
      for(let i=0;i<400&&locked;i++)await nap(10);if(locked){out.bad.push('卡住 '+trail.slice(-5).join(' '));break}
      const text=(modal.open?modal:app).innerText;if(!EN&&/undefined|\[object|NaN/.test(text)||EN&&/\[object|NaN\b/.test(text))out.bad.push('显示异常 '+trail.slice(-5).join(' ')+' '+text.match(/.{0,40}(undefined|\[object|NaN).{0,30}/)?.[0]);
      if(/未完成这一步|Action not completed/.test(modal.open?modal.innerText:''))out.bad.push('弹出错误 '+modal.innerText.slice(0,160)+' ← '+trail.slice(-6).join(' '));
      if(out.clicks%40===0&&game&&!game.lab)try{const s=JSON.stringify(portableSave(game));await Files.holdSave(s);parseSave(s)}catch(e){out.bad.push('存不下去 '+e.message+' ← '+trail.slice(-8).join(' '))}
    }
    out.acts=Object.keys(out.acts).length;return out
  },[secs,seed+k,skip.source]);
  check(!r.bad.length&&!page.errors.length&&!page.missing.length,`${tag}乱点 ${r.clicks} 下，碰到 ${r.acts} 种按钮 ${[...r.bad,...page.errors,...page.missing].slice(0,4).join('\n      ')}`)
 }),
 async()=>0
].map(x=>typeof x==='function'?x():x));
await Promise.all([0,1,2,3].map(async k=>{
 const page=await open({en:k%2===1,reducedMotion:'reduce'});
 const r=await page.evaluate(async k=>{
  const out=[],ids=ROUTES.map(r=>r.id).filter((_,i)=>i%4===k);
  for(const id of ids)for(const easy of [false,true]){
   const tag=id+(easy?' 简单':'');
   try{
    game=null;ui='start';initSetup();Object.assign(setup,{id,grade:10,easy,girl:k%2===0,prov:byId(id).provinces?.[0]||setup.prov,jr:false});await start(setup);let n=0;
    while(game.phase!=='end'&&n++<900){
     if(game.pending){decide(0);continue}
     if(game.phase==='exam'){for(const a of currentPaper().qs){if(Math.random()<.12)continue;if(a.path<0)a.path=currentText(a).routes.findIndex(x=>!x.dead);if(a.easy||a.path<0)continue;a.answers[a.path]??=[];for(let s;(s=nextItem(a));)a.answers[a.path].push(s.multi?[...s.ok]:[s.ok[0]])}await control('seal');continue}
     if(game.phase==='report'){await control('nextPaper');continue}
     const m=document.querySelector('#app .mainAct')||document.querySelector('#app [data-act=forward]');await control(m.dataset.act);
     if(modal.open){const d=modal.querySelector('.mainAct');if(d)await control(d.dataset.act);modal.close()}
    }
    if(game.phase!=='end')out.push(tag+' 停在 '+game.phase);else{const s=JSON.stringify(portableSave(game));await Files.holdSave(s);parseSave(s)}
   }catch(e){out.push(tag+' '+String(e.stack||e).slice(0,300))}
  }
  return {out,n:ids.length}
 },k);
 check(!r.out.length&&!page.errors.length&&!page.missing.length,`${r.n} 个地区、两种模式都打到结局 ${[...r.out,...page.errors,...page.missing].slice(0,4).join('\n      ')}`)
}));
await finish();
