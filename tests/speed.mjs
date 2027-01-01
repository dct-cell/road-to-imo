// 限速看首次打开要多久：node tests/speed.mjs [Mbps]。只供参考，不算在检查里。
import {start,nap,career} from './lib.mjs';
const mbps=+process.argv[2]||5,{url,open,finish}=await start();
const page=await open({w:390,h:844,ready:false}),cdp=await page.context().newCDPSession(page);
await page.waitForSelector('#app .s-start .mainAct');
await cdp.send('Network.enable');await cdp.send('Network.clearBrowserCache');
await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:100,downloadThroughput:mbps*125000,uploadThroughput:mbps*125000});
let got=0;const kinds={};const urls=new Map();
cdp.on('Network.requestWillBeSent',e=>urls.set(e.requestId,e.request.url));
cdp.on('Network.loadingFinished',e=>{const k=(urls.get(e.requestId)||'').replace(url,'').split(/[/?]/)[0]||'index.html';got+=e.encodedDataLength;kinds[k]=(kinds[k]||0)+e.encodedDataLength});
const t=Date.now(),s=()=>((Date.now()-t)/1000).toFixed(1)+' 秒';
page.goto(url).catch(()=>{});
await page.waitForFunction(()=>document.querySelector('.splash')&&performance.getEntriesByType('resource').some(x=>x.name.endsWith('cover.avif')&&x.responseEnd>0));
console.log(`${mbps} Mbps：看到封面 ${s()}`);
await page.waitForSelector('#app .s-start .mainAct',{timeout:120000});console.log(`能开始玩 ${s()}，已下载 ${(got/1e6).toFixed(1)} MB`);
await nap(8000);const idle=got;await career(page,7);await nap(6000);console.log(`进入生涯后共 ${(got/1e6).toFixed(1)} MB（首页停留 8 秒后 ${(idle/1e6).toFixed(1)} MB）`);
for(let i=0;i<8;i++){await page.evaluate(async()=>{while(game.pending)decide(0);if(game.phase==='plan'&&game.left)await control('train:study');else if(game.phase==='plan')await control('forward');else if(game.phase==='event')await control('play');else if(game.phase==='exam')await control('seal');else await control('nextPaper')});await nap(1500)}
console.log(`再玩 8 步共 ${(got/1e6).toFixed(1)} MB`,Object.fromEntries(Object.entries(kinds).map(([k,v])=>[k,Math.round(v/1e3)+' KB'])));
await finish();
