// 每个页面和弹窗：没有横向溢出、没有小于 14px 的字、按钮够大、主按钮只有一个且点得到。
import {start} from './lib.mjs';
const {open,check,finish}=await start();
await Promise.all([[1440,900,false],[1440,900,true],[1024,768,true],[390,844,false],[390,844,true],[1440,900,true,1],[1024,768,true,1],[390,844,true,1]].map(async([w,h,en,wide])=>{
const page=await open({w,h,en,reducedMotion:'reduce'}),bad=[],name=`${w}×${h} ${en?'英文':'中文'}${wide?' 宽字体':''}`;
// 各系统的英文字体宽窄不同，用最宽的一种再排一遍。
if(wide)await page.addStyleTag({content:':root,.v4{--v-font:Verdana,"DejaVu Sans",sans-serif!important}'});
const look=async n=>{await page.waitForTimeout(220);const r=await page.evaluate(()=>{
 const o=new Set(),root=modal.open?modal:app;if(document.documentElement.scrollWidth>innerWidth)o.add('页面横向溢出 '+document.documentElement.scrollWidth);
 for(const x of root.querySelectorAll('*')){if(x.closest('.katex,svg,.aid'))continue;const c=getComputedStyle(x),R=x.getBoundingClientRect();if(!R.width||c.visibility==='hidden')continue;
  if([...x.childNodes].some(k=>k.nodeType===3&&k.data.trim())){const f=parseFloat(c.fontSize);if(f<14)o.add('字号 '+f+' '+x.tagName+'.'+x.className+' '+x.textContent.slice(0,12))}
  if(x.tagName==='BUTTON'){if(R.height<40)o.add('按钮矮 '+Math.round(R.height)+' '+x.dataset.act);if(R.right>innerWidth+1&&!x.closest('.qTabs'))o.add('按钮出界 '+x.dataset.act);if(x.scrollWidth>x.clientWidth+2&&!x.querySelector('.mat'))o.add('按钮文字溢出 '+x.dataset.act)}}
 const mains=[...root.querySelectorAll('.mainAct')].filter(x=>x.getClientRects().length);if(mains.length>1)o.add('主按钮 '+mains.length);
 for(const m of mains){const R=m.getBoundingClientRect();if(R.top<innerHeight&&R.bottom>0){const e=document.elementFromPoint(R.x+R.width/2,Math.min(innerHeight-2,R.y+R.height/2));if(e&&!m.contains(e))o.add('主按钮被挡 '+e.className)}else if(!modal.open)o.add('主按钮在屏外')}
 const bar=root.querySelector('.nextUp'),panel=bar?.closest('.r-panel');if(bar&&bar.getBoundingClientRect().bottom<Math.min(innerHeight,panel.getBoundingClientRect().bottom)-1)o.add('底栏下面露出内容');
 return [...o]});if(r.length)bad.push(n+': '+r.slice(0,6).join(' | '))};
const go=c=>page.evaluate(c=>control(c),c),shut=()=>page.evaluate(()=>modal.close());
await look('首页');for(const c of ['daily','practice','more'])await go(c),await look(c),await shut();
await go('new');await look('选角色');await go('profile:talents');await look('天赋');await go('profile:more');await look('设置');
await go('difficulty:easy');await look('选角色，简单');
await go('home');await go('rush');await page.waitForFunction(()=>game?.phase==='exam');await look('闯关');await page.evaluate(()=>{const a=currentQ();Sheet.pickMethod(a,currentText(a).routes.findIndex(r=>r.dead))});await look('闯关答错');await page.evaluate(()=>Rush.end());await look('闯关结束');await shut();await go('quitNow');
await page.evaluate(()=>{Easy.setPref(true);return Daily.start()});await look('每日五题');await page.evaluate(()=>{const a=currentQ();Sheet.pickMethod(a,currentText(a).routes.findIndex(r=>!r.dead))});await go('seal');await look('每日结算');await go('jump:0');await look('每日讲评');await go('nextPaper');await go('daily');await look('每日完成');await shut();await page.evaluate(()=>Easy.setPref(false));
await go('lab');await look('整卷');await go('shelf');await look('挑题');
await page.evaluate(()=>{initSetup();setup.grade=10;return start(setup)});await look('剧情');
await page.evaluate(()=>{while(game.pending)decide(0)});await look('日常');for(const c of ['dayMenu','moreTraining','drill'])await go(c),await look(c),await shut();
await go('one:p');await page.waitForFunction(()=>game.phase==='exam');await look('练习');await page.evaluate(()=>{const a=currentQ();if(a.path<0)return control('route:0')});await look('练习一步');
await page.evaluate(()=>{const a=currentQ(),s=nextItem(a);return control('opt:'+layoutStep(a,s,a.path,0).find(i=>!s.ok.includes(i)))});await look('答错');
await go('seal');await look('练习结算');await go('jump:0');await look('讲解');await go('nextPaper');
for(let i=0;i<40&&await page.evaluate(()=>game.phase!=='event');i++)await page.evaluate(()=>game.pending?decide(0):control('forward'));
await look('赛前');await go('play');await page.waitForFunction(()=>game.phase==='exam');await look('考试');await go('examMenu');await look('考试菜单');await shut();await go('submit');await look('交卷');await shut();await go('seal');await look('考试结算');
await page.evaluate(()=>{game.ex=null;game.phase='year';refresh()});await look('学年');await page.evaluate(()=>{game.phase='end';refresh()});await look('结局');await go('poster');await look('战报');await shut();await go('saves');await look('存档');await shut();await go('home');await look('首页，有存档');
check(!bad.length,name+' '+bad.join('；'));
check(!page.errors.length&&!page.missing.length,name+'：没有报错 '+[...page.errors,...page.missing].slice(0,3).join(' '))
}));
await finish();
