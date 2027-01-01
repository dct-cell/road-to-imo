// 检查安卓 App。要先连好一台手机或模拟器（adb devices 能看到）。
//   node tests/android.mjs <检查用 apk> [正式 apk]      完整检查
//   node tests/android.mjs old <检查用 apk>             旧系统：应该给出提示，不能白屏
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {_android} from 'playwright-core';
import {act,nap} from './lib.mjs';
import {ready,contest,saved,seeUpdate} from './app-flow.mjs';
import {fakeSite,bundled} from './site.mjs';
const PKG='io.github.dct_cell.roadtoimo',old=process.argv[2]==='old',[apk,release]=process.argv.slice(old?3:2),shots=process.env.SHOTS||'.';
const fails=[],check=(ok,what)=>{if(!ok)fails.push(what);console.log((ok?'  ✓ ':'  ✗ ')+what);return ok};
const adb=(...a)=>execFileSync('adb',a,{maxBuffer:1<<28}).toString(),sh=(...a)=>adb('shell',...a),key=k=>sh('input','keyevent',String(k));
const screen=n=>fs.writeFileSync(`${shots}/android-${n}.png`,execFileSync('adb',['exec-out','screencap','-p'],{maxBuffer:1<<28}));
// 屏幕上最宽的一段按钮黄色有多宽（像素）。
export function yellow(w,h,px,at=0){let best=0;for(let y=0;y<h;y+=6)for(let x=0;x<w;x++){const s=x;for(;x<w;x++){const i=at+(y*w+x)*4;if(!(px[i]>235&&px[i+1]>185&&px[i+1]<225&&px[i+2]>50&&px[i+2]<130))break}best=Math.max(best,x-s)}return best}
// 看真实画面，不只问网页：主按钮画出来的宽度要和网页里的一致。返回用了几秒，一直不对就返回 null。
async function drawn(limit=20){
  for(const t=Date.now();;){
    const want=await page.evaluate(()=>{const b=document.querySelector('#app .mainAct');b.scrollIntoView({block:'center'});return b.getBoundingClientRect().width*devicePixelRatio});await nap(300);
    const raw=execFileSync('adb',['exec-out','screencap'],{maxBuffer:1<<28}),w=raw.readUInt32LE(0),h=raw.readUInt32LE(4),s=(Date.now()-t)/1e3;
    if(Math.abs(yellow(w,h,raw,raw.length-w*h*4)-want)<want*.06)return s.toFixed(1);if(s>limit)return null;await clear();await nap(300)
  }
}
// 读系统界面上的文字和位置，用来点系统的保存、选文件窗口。
function look(){for(let k=0;k<4;k++)try{sh('uiautomator','dump','/sdcard/ui.xml');return [...adb('exec-out','cat','/sdcard/ui.xml').matchAll(/<node [^>]*>/g)].map(([s])=>{const g=n=>(s.match(new RegExp(' '+n+'="([^"]*)"'))||[])[1]||'',b=g('bounds').match(/\d+/g)?.map(Number)||[0,0,0,0];return {text:g('text')||g('content-desc'),id:g('resource-id'),on:g('enabled')!=='false',x:(b[0]+b[2])>>1,y:(b[1]+b[3])>>1}})}catch{}return []}
// 模拟器自带的程序偶尔会卡死，弹出系统窗口挡在前面。是别人的就先点「等待」，还弹就关掉它；是我们自己的就算没通过。
async function clear(){
  for(let k=0;k<3;k++){
    const all=look(),box=all.find(x=>/isn.t responding|keeps stopping|has stopped|没有响应|停止运行/.test(x.text));if(!box)return;
    if(/走向IMO|Road to the IMO/.test(box.text))throw Error('App 自己出错：'+box.text);
    const wait=all.find(x=>/^(Wait|等待)$/.test(x.text)),shut=all.find(x=>/^(Close app|关闭应用)$/.test(x.text)),b=k?shut||wait:wait||shut;console.log('  （关掉系统窗口：'+box.text+'）');if(b)sh('input','tap',String(b.x),String(b.y));await nap(1500)
  }
}
async function tap(re,tries=12){for(let k=0;k<tries;k++){await clear();const n=look().find(x=>x.on&&(re.test(x.text)||re.test(x.id)));if(n){sh('input','tap',String(n.x),String(n.y));return n.text||n.id}await nap(1000)}throw Error('屏幕上没找到 '+re+'：'+look().map(x=>x.text).filter(Boolean).join(' / ').slice(0,300))}
const front=()=>new RegExp(PKG).test(sh('dumpsys','activity','activities').split('\n').filter(l=>/ResumedActivity/.test(l)).join());
const run=site=>sh('am','start','-W','-n',PKG+'/.Main',...(site?['--es','site',site]:[]));
const stop=()=>sh('am','force-stop',PKG);
const done=()=>{console.log(fails.length?`没通过 ${fails.length} 项`:'全部通过');process.exit(fails.length?1:0)};
adb('wait-for-device');adb('logcat','-c');
// 云端模拟器自带的桌面常常卡死。让系统不弹窗口、直接重启它；换一次深浅色，设置才会生效。
sh('settings','put','global','hide_error_dialogs','1');sh('cmd','uimode','night','yes');await nap(1500);sh('cmd','uimode','night','no');await nap(1500);
adb('install','-r','-g',apk);

if(old){
  run();await nap(6000);const words=look().map(x=>x.text).filter(Boolean).join(' / ');screen('old');
  check(/太旧|too old/.test(words),'旧系统有提示：'+words.slice(0,260));done()
}
const [device]=await _android.devices();device.setDefaultTimeout(60000);console.log(device.model(),'安卓',sh('getprop','ro.build.version.release').trim());
let page;
async function open(site){run(site);const v=await device.webView({socketName:'webview_devtools_remote_'+sh('pidof',PKG).trim()},{timeout:60000}); // 按进程号找，免得连到上次的
  page=await v.page();page.setDefaultTimeout(20000);page.errors=[];page.on('pageerror',e=>page.errors.push(String(e)));return page}
const version=()=>page.evaluate(()=>VERSION),lang=async k=>{await act(page,'lang:'+k);await nap(400)};
const part=async(name,f)=>{try{await f()}catch(e){check(false,name+' '+String(e.stack||e).slice(0,500));try{screen('fail-'+name)}catch{}}};
await part('play',async()=>{
  sh('cmd','connectivity','airplane-mode','enable');
  await open();await ready(page);await lang('zh');check(await version()===bundled,'打开，版本 '+await version()+'，内核 '+(await page.evaluate(()=>navigator.userAgent)).match(/Chrome\/[\d.]+/));screen('home');
  check(await page.evaluate(()=>{const r=document.querySelector('#app .v4').getBoundingClientRect();return r.width<=innerWidth+1}),'没有超出屏幕');
  await contest(page,check,'');screen('report');const s=await saved(page);check(!!s,'有存档');
  // 返回键
  await page.evaluate(()=>control('more'));await nap(500);await clear();screen('more');key(4);await nap(800);check(await page.evaluate(()=>!modal.open)&&front(),'返回键先关弹窗');
  key(4);await nap(1500);check(!front(),'再按一次回到桌面');
  // 手机常在后台把 App 结束掉。
  stop();await open();await ready(page);check(await saved(page)===s,'退到后台后被系统结束，存档还在');await act(page,'resume');await page.waitForFunction(()=>game?.phase==='report');check(true,'能接着玩');
  sh('settings','put','system','accelerometer_rotation','0');const turn=await page.evaluate(()=>innerWidth<innerHeight);sh('settings','put','system','user_rotation','1');await nap(2500);
  check(await page.evaluate(()=>game?.phase==='report')&&await page.evaluate(()=>innerWidth<innerHeight)!==turn,'转屏后还在原处');
  const a=await drawn();screen('turned');check(a,`转屏后画面正常，用了 ${a} 秒`);sh('settings','put','system','user_rotation','0');await nap(2000);const b=await drawn();check(b,`转回来画面正常，用了 ${b} 秒`);
  check(!page.errors.length,'没有报错 '+page.errors.join(' | '))
});
await part('files',async()=>{
  await page.evaluate(()=>control('export'));await nap(3000);screen('saving');await tap(/^(SAVE|Save|保存)$|action_button|button1$/);await nap(2500);
  const names=sh('ls','/sdcard/Download','/sdcard/Documents').split('\n').filter(f=>/^Road-to-IMO.*json/.test(f));check(names.length===1,'导出存档：'+names);
  const want=await saved(page);await page.evaluate(()=>{localStorage.removeItem(saveName(0))});
  await page.evaluate(()=>control('home'));await nap(600);await page.evaluate(()=>control('saves'));await nap(600);await page.locator('#modal [data-act=import]').click();await nap(3000);screen('opening');
  // 文件名可能被任务栏压住，先往上滑；没点中（选文件窗口还在）就再点。
  for(let k=0;k<4&&!front();k++){const all=look(),x=Math.max(500,...all.map(n=>n.x)),y=Math.max(500,...all.map(n=>n.y));sh('input','swipe',...[x/2,y*.7,x/2,y*.35,400].map(v=>String(Math.round(v))));await nap(900);await tap(/^Road-to-IMO/);await nap(2500)}
  await page.waitForSelector('#modal [data-act=importNow]');await act(page,'importNow');await page.waitForFunction(()=>game?.phase==='report');
  check(JSON.parse(await saved(page)).player.grade===JSON.parse(want).player.grade,'读入刚才导出的存档')
});
sh('cmd','connectivity','airplane-mode','disable');
await part('update',async()=>{
  stop();const site=await fakeSite({edit:{'app.js':s=>s+'\n;window.NEW_BUILD=1;\n'},cut:['app.js']});adb('reverse','tcp:'+site.port,'tcp:'+site.port);
  await open(site.url);await ready(page);const label=await seeUpdate(page,40000);check(/99\.0\.0/.test(label)&&/MB/.test(label),'看到新版：'+label.replace(/\s+/g,' '));
  await act(page,'update');await page.waitForSelector('#modal [data-act=update]',{timeout:90000});check(await version()===bundled,'下到一半断开：提示重试');
  site.state.cut.clear();await act(page,'update');await page.waitForSelector('#modal [data-act=reload]',{timeout:120000});screen('updated');
  await act(page,'reload');await nap(1500);await ready(page);check(await version()==='99.0.0'&&await page.evaluate(()=>!!localStorage.getItem(saveName(0))),'重新打开是新版，存档还在');
  await nap(6000);stop();site.close();await open();await ready(page);check(await version()==='99.0.0','关掉再打开还是新版')
});
await part('broken',async()=>{
  stop();const site=await fakeSite({version:'99.1.0',edit:{'app.js':()=>'throw Error("坏的版本")'}});adb('reverse','tcp:'+site.port,'tcp:'+site.port);
  await open(site.url);await ready(page);await seeUpdate(page,40000);await act(page,'update');await page.waitForSelector('#modal [data-act=reload]',{timeout:120000});await act(page,'reload');await nap(4000);
  check(!await page.locator('#app .s-start').count(),'坏的新版确实打不开');await ready(page);check(await version()===bundled,'自动退回自带的版本');check(await page.evaluate(()=>!!localStorage.getItem(saveName(0))),'存档还在');site.close()
});
await device.close();
const ours=()=>adb('logcat','-d','-b','main,system,crash').split('\n').filter(l=>l.includes('ANR in '+PKG)||l.includes('Process: '+PKG));
if(release)await part('release',async()=>{
  adb('uninstall',PKG);adb('install',release);run();await nap(15000);screen('release');
  check(front()&&!!sh('pidof',PKG).trim(),'正式版能打开');
  check(!/DEBUGGABLE/.test(sh('dumpsys','package',PKG).match(/ flags=\[.*/)?.[0]||''),'正式版没有调试标记')
});
{const bad=ours();check(!bad.length,'App 没有卡死或崩溃 '+bad.slice(0,3).join(' | ').slice(0,300))}
done();
