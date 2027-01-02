// 检查脚本共用的部分。SITE 可以指定要测的网址，不指定就测本机打包出来的 dist/web。SLOW=6 把 CPU 放慢 6 倍，模拟慢机器。
import {chromium} from 'playwright-core';
import {serve} from './server.mjs';

export const nap=ms=>new Promise(r=>setTimeout(r,ms));
export async function start(){
  const server=process.env.SITE?{url:process.env.SITE,close(){}}:await serve();
  const browser=await chromium.launch({channel:'chrome'}),fails=[];
  const check=(ok,what)=>{if(!ok)fails.push(what);console.log((ok?'  ✓ ':'  ✗ ')+what);return ok};
  async function open({w=1440,h=900,en=false,ready=true,...options}={}){
    const context=await browser.newContext({viewport:{width:w,height:h},locale:'zh-CN',...options}),page=await context.newPage();
    if(process.env.SLOW)await (await context.newCDPSession(page)).send('Emulation.setCPUThrottlingRate',{rate:+process.env.SLOW});
    page.setDefaultTimeout(process.env.SLOW?40000:8000);page.errors=[];page.missing=[];
    page.on('pageerror',e=>page.errors.push(String(e)));
    page.on('console',m=>{if(m.type()==='error')page.errors.push(m.text())});
    page.on('response',r=>{if(r.status()>=400)page.missing.push(r.status()+' '+r.url())});
    await page.goto(server.url,{timeout:120000});
    // 页面一打开就报错的话，不用等满两分钟。
    if(ready)await Promise.race([up(page),new Promise((_,no)=>{const t=setInterval(()=>{if(page.errors.length){clearInterval(t);setTimeout(()=>no(Error('页面没打开：'+page.errors[0])),3000)}},200);page.waitForSelector('#app .s-start .mainAct',{timeout:120000}).then(()=>clearInterval(t),()=>clearInterval(t))})]);
    if(en){await page.click('[data-act="lang:en"]');await nap(200)}
    return page
  }
  async function finish(){
    await browser.close();server.close();
    console.log(fails.length?`没通过 ${fails.length} 项`:'全部通过');process.exit(fails.length?1:0)
  }
  return {url:server.url,browser,open,check,finish,fails}
}
export const up=page=>page.waitForSelector('#app .s-start .mainAct',{timeout:120000});
export const act=(page,code)=>page.click(`:is(#app,#modal) [data-act="${code}"]`);
export const until=(page,phase)=>page.waitForFunction(x=>typeof game!=='undefined'&&game?.phase===x,phase,{timeout:30000});
// 直接开一段生涯，停在日常页。
export const career=(page,grade)=>page.evaluate(async g=>{game=null;ui='start';initSetup();setup.grade=g;await start(setup);while(game.pending)decide(0);refresh()},grade);
