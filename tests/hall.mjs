// 历届 IMO：67 届都能打开、题数对；奖牌按当年的线；单做和整届都走一遍。
import {start} from './lib.mjs';
const {open,check,finish}=await start();
const setup=()=>{
 globalThis.until=async f=>{for(let i=0;i<300&&!f();i++)await new Promise(r=>setTimeout(r,20));return f()};
 globalThis.fill=(a,right)=>{const c=currentText(a);if(right){const r=c.routes.findIndex(r=>!r.dead);a.path=r;if(!a.easy)a.answers[r]=c.routes[r].steps.map(s=>s.multi?[...s.ok]:[s.ok[0]])}};
 globalThis.sit=async(year,solved)=>{await control('hallSit:'+year);await until(()=>game?.phase==='exam');let i=0;
  for(;;){for(const a of currentPaper().qs)fill(a,i++<solved);await control('seal');await until(()=>game.phase==='report');if(game.ex.result)break;await control('nextPaper');await until(()=>game.phase==='exam')}
  const r={score:game.ex.score,max:game.ex.max,n:i,text:document.querySelector('.s-report .r-panel').innerText};await control('hallBack');return r};
};
await Promise.all([[false,1440,900],[true,390,844]].map(async([en,w,h])=>{
 const p=await open({w,h,en}),who=en?'英文手机':'中文电脑';await p.evaluate(setup);
 const out=await p.evaluate(async en=>{
  const bad=[];let n=0;await control('hall');
  if(document.querySelectorAll('.plaque').length!==67)bad.push('牌子 '+document.querySelectorAll('.plaque').length);
  for(const y of IMO_YEARS){await control('hall:'+y.year);const rows=document.querySelectorAll('#modal .hallRow').length,want=[1960,1962].includes(y.year)?7:6,t=modal.innerText;
   if(rows!==want||y.ids.length!==want)bad.push(y.year+' 有 '+rows+' 题');n+=rows;if(y.ids.some(id=>!registry.get(id)))bad.push(y.year+' 缺题');
   if(/undefined|null|NaN/.test(t)||en&&/[\u3400-\u9fff]/.test(t)||modal.scrollWidth>modal.clientWidth+1)bad.push(y.year+' '+t.slice(0,60));modal.close()}
  return {bad,n}
 },en);
 check(!out.bad.length&&out.n===404,`${who}：67 届、404 道题都在 ${out.bad.slice(0,5).join('；')}`);
 if(!en){
  // 1988 年：金 32、银 23、铜 14；1959 年按当年满分折算；2024 年：金 29、银 22、铜 16
  const r=await p.evaluate(async()=>{Easy.setPref(false);const o=[];for(const [y,k] of [[1988,6],[1988,4],[1988,2],[1988,1],[2024,5],[2024,4],[2024,3],[2024,0],[1959,6],[1959,0]]){storeLocal(STORE+':hall','{}');const x=await sit(y,k);o.push([y,k,x.score,Hall.entry(y).m,Hall.tally(y)?.length,x.n])}return o});
  const line={1988:[32,23,14],2024:[29,22,16]},want=(y,s)=>y===1959?(s?3:0):s>=line[y][0]?3:s>=line[y][1]?2:s>=line[y][2]?1:0;
  check(r.every(([y,k,s,m,,n])=>m===want(y,s)&&s===7*k&&n===6),'奖牌按当年的线 '+JSON.stringify(r.map(x=>x.slice(0,4))));
  const e=await p.evaluate(async()=>{storeLocal(STORE+':hall','{}');Easy.setPref(true);await sit(2001,6);const easy=Hall.entry(2001);Easy.setPref(false);
   await control('hall');await control('hallOne:1990:2');await until(()=>game?.phase==='exam');fill(currentQ(),true);await control('seal');await until(()=>game.phase==='report');await control('nextPaper');return {easy,one:Hall.entry(1990),back:!!document.querySelector('.s-hall')}});
  check(e.easy.m===0&&e.easy.e===63&&e.one.s===2&&!e.one.m,'简单模式只点亮，不发奖牌；单做一道记一格 '+JSON.stringify(e));
 }
 check(!p.errors.length&&!p.missing.length,`${who}：没有报错 `+p.errors.slice(0,3).join(' '))
}));
await finish();
