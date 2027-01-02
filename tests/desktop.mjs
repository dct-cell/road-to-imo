// 检查电脑版 App。用法：node tests/desktop.mjs [App 的可执行文件]；不写就直接运行 apps/desktop 里的源码。
import {spawn} from 'node:child_process';
import {createRequire} from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright-core';
import {act,nap} from './lib.mjs';
import {ready,contest,saved,seeUpdate,shot} from './app-flow.mjs';
import {fakeSite,bundled} from './site.mjs';
const root=fileURLToPath(new URL('..',import.meta.url)),given=process.argv[2];
const exe=given||createRequire(path.join(root,'apps/desktop/package.json'))('electron'),first=given?[]:[path.join(root,'apps/desktop')];
const fails=[],check=(ok,what)=>{if(!ok)fails.push(what);console.log((ok?'  ✓ ':'  ✗ ')+what);return ok};
const box=fs.mkdtempSync(path.join(os.tmpdir(),'road-app-')),nowhere='http://127.0.0.1:9/';
const freePort=()=>new Promise(ok=>{const s=net.createServer().listen(0,'127.0.0.1',()=>{const {port}=s.address();s.close(()=>ok(port))})});
async function open(name,site=nowhere){
  const port=await freePort(),p=spawn(exe,[...first,'--remote-debugging-port='+port,'--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding'],{env:{...process.env,ROAD_HOME:path.join(box,name),ROAD_SITE:site,...(process.env.CI?{}:{ROAD_QUIET:'1'})},stdio:'ignore'});
  const gone=new Promise(ok=>p.on('exit',ok));let b;
  for(let k=0;!b;k++){try{b=await chromium.connectOverCDP('http://127.0.0.1:'+port,{timeout:5000})}catch(e){if(k>60||p.exitCode!=null)throw e;await nap(500)}}
  let page;for(let k=0;!(page=b.contexts()[0]?.pages()[0]);k++){if(k>60)throw Error('没有窗口');await nap(250)}
  page.setDefaultTimeout(15000);page.errors=[];page.on('pageerror',e=>page.errors.push(String(e)));
  // 关窗口和玩家点关闭一样，让 App 自己退出。
  const close=async()=>{await nap(600);await page.evaluate(()=>setTimeout(()=>window.close(),50)).catch(()=>{});const t=Date.now();await Promise.race([gone,nap(8000).then(()=>p.kill())]);await gone;if(Date.now()-t>7900)check(false,name+'：关窗口后 App 没有退出');await b.close().catch(()=>{})};
  const kill=async()=>{p.kill('SIGKILL');await gone;await b.close().catch(()=>{})};
  return {page,close,kill}
}
const version=page=>page.evaluate(()=>VERSION);
const jobs=[
 async()=>{
  const a=await open('play');await ready(a.page);const before=await version(a.page);check(before===bundled,'打开，版本 '+before+'，语言 '+await a.page.evaluate(()=>navigator.language));await shot(a.page,'home');
  check(await a.page.evaluate(()=>RoadApp.kind==='desktop'&&typeof require==='undefined'&&typeof process==='undefined'),'网页碰不到系统');
  await contest(a.page,check);const s=await saved(a.page);
  check(await a.page.evaluate(()=>!Shell.has()),'连不上网站时不提更新');
  const url=a.page.url();await a.page.evaluate(()=>{location.href='https://example.com/'}).catch(()=>{});await nap(500);check(a.page.url()===url,'不会跳去别的网站');
  check(!a.page.errors.length,'没有报错 '+a.page.errors.join(' | '));await a.close();
  const b=await open('play');await ready(b.page);check(await saved(b.page)===s&&await b.page.locator('#app [data-act=resume]').count()===1,'关掉再打开，存档还在');
  await act(b.page,'resume');await b.page.waitForFunction(()=>game?.phase==='report');check(true,'能接着玩');
  await b.page.evaluate(()=>{localStorage.removeItem('rti:'+saveName(0))});
  await b.page.setInputFiles('#readsave',path.join(root,'tests/saves/v3.1.0-exam.json'));await b.page.click('#modal [data-act=importNow]');await b.page.waitForFunction(()=>game?.phase==='event'&&!game.ex);check(true,'读入旧版导出的存档，没考完的那场回到开考前');
  // 突然断电：最多丢最后几秒。
  await nap(4500);const last=await saved(b.page);await b.kill();
  const c=await open('play');await ready(c.page);check(!!last&&await saved(c.page)===last,'突然被强行结束，存档还在');await c.close()
 },
 async()=>{
  const site=await fakeSite({edit:{'app.js':s=>s+'\n;window.NEW_BUILD=1;\n'}}),a=await open('update',site.url);await ready(a.page);
  await a.page.evaluate(()=>localStorage.setItem('road-check','留着'));
  const label=await seeUpdate(a.page);check(/99\.0\.0/.test(label)&&/MB/.test(label),'看到新版：'+label.replace(/\s+/g,' '));
  await act(a.page,'update');await a.page.waitForSelector('#modal [data-act=reload]',{timeout:60000});
  check(await version(a.page)===bundled,'下载好之前不换版本');
  const got=site.asked.filter(p=>!/json$/.test(p));check(got.sort().join()==='app.js,index.html','只下载变动的文件：'+got);
  await act(a.page,'reload');await nap(500);await ready(a.page);check(await version(a.page)==='99.0.0'&&await a.page.evaluate(()=>NEW_BUILD===1&&localStorage.getItem('road-check')==='留着'),'重新打开是新版，存档还在');
  await nap(3500);check(!await a.page.evaluate(()=>Shell.has()),'更新后不再提示');await a.close();site.close();
  const b=await open('update');await ready(b.page);check(await version(b.page)==='99.0.0','关掉再打开还是新版，不用联网');await b.close()
 },
 async()=>{ // 下到一半断开，恢复后重试
  const site=await fakeSite({cut:['app.js']}),a=await open('cut',site.url);await ready(a.page);await seeUpdate(a.page);await act(a.page,'update');
  await a.page.waitForSelector('#modal [data-act=update]',{timeout:60000});check(/没下载完|did not finish/.test(await a.page.locator('#modal').innerText())&&await version(a.page)===bundled,'下到一半断开：提示重试，旧版照常');
  site.state.cut.clear();await act(a.page,'update');await a.page.waitForSelector('#modal [data-act=reload]',{timeout:60000});await act(a.page,'reload');await nap(500);await ready(a.page);
  check(await version(a.page)==='99.0.0','恢复后重试成功');await a.close();site.close()
 },
 async()=>{ // 文件被改过
  const site=await fakeSite({tamper:{'app.js':s=>s+'//x'}}),a=await open('tamper',site.url);await ready(a.page);await seeUpdate(a.page);await act(a.page,'update');
  await a.page.waitForSelector('#modal [data-act=update]',{timeout:60000});await a.close();site.close();
  const b=await open('tamper');await ready(b.page);check(await version(b.page)===bundled,'文件和校验值对不上：不采用');await b.close()
 },
 async()=>{ // 新版打不开
  const site=await fakeSite({edit:{'app.js':()=>'throw Error("坏的版本")'}}).catch(e=>{throw e}),a=await open('broken',site.url);await ready(a.page);await seeUpdate(a.page);await act(a.page,'update');
  await a.page.waitForSelector('#modal [data-act=reload]',{timeout:60000});await act(a.page,'reload');await nap(3000);check(!await a.page.locator('#app .s-start').count(),'坏的新版确实打不开');
  const t=Date.now();await ready(a.page);check(await version(a.page)===bundled,`自动退回自带的版本，用了 ${Math.round((Date.now()-t)/1000)+3} 秒`);
  const label=await seeUpdate(a.page);check(!/MB/.test(label),'不再反复下载坏的版本，改为提示去下载页');await a.close();site.close()
 },
 async()=>{ // 新版需要新外壳
  const site=await fakeSite({shell:99}),a=await open('shell',site.url);await ready(a.page);await seeUpdate(a.page);
  check(/download\.html$/.test(await a.page.locator('#modal a.rowAct').first().getAttribute('href')),'外壳太旧：给出下载页');await a.close();site.close()
 }
];
// 两个一组同时跑，免得抢不到资源误报。
const queue=[...jobs];await Promise.all([0,1].map(async()=>{for(let j;j=queue.shift();)try{await j()}catch(e){check(false,String(e.stack||e).slice(0,500))}}));
fs.rmSync(box,{recursive:true,force:true,maxRetries:5,retryDelay:500});
console.log(fails.length?`没通过 ${fails.length} 项`:'全部通过');process.exit(fails.length?1:0);
