// 电脑版外壳：开一个窗口，从安装包里读游戏文件。更新规则见 content.js。
const {app,BrowserWindow,protocol,session,shell,ipcMain,net,Menu,screen}=require('electron');
const fs=require('node:fs'),path=require('node:path');
const {Content}=require('./content.js');

// 存档跟着这两个名字走，定了就不能改。
const ORIGIN='app://road-to-imo';
app.setPath('userData',process.env.ROAD_HOME||path.join(app.getPath('appData'),'road-to-imo'));

// 检查脚本可以把更新地址指到本机，其他地址一律不认。
const local=/^http:\/\/127\.0\.0\.1:\d+\//.test(process.env.ROAD_SITE||'')?process.env.ROAD_SITE:'';
const SITE=local||'https://dct-cell.github.io/road-to-imo/';
const types={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',json:'application/json; charset=utf-8',svg:'image/svg+xml',avif:'image/avif',webp:'image/webp',png:'image/png',jpg:'image/jpeg'};

protocol.registerSchemesAsPrivileged([{scheme:'app',privileges:{standard:true,secure:true,supportFetchAPI:true,stream:true,codeCache:true}}]);
let win,content,clock;
const home=()=>win?.loadURL(ORIGIN+'/index.html');

if(!app.requestSingleInstanceLock())app.quit();
else{
  app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus()}});
  app.on('window-all-closed',()=>app.quit());
  app.whenReady().then(start)
}

function start(){
  content=new Content({bundled:path.join(__dirname,app.isPackaged?'web':'../../dist/web'),dir:path.join(app.getPath('userData'),'content'),site:SITE,fetch:(url,o)=>net.fetch(url,o)});
  protocol.handle('app',serve);
  const allow=p=>p==='fullscreen',s=session.defaultSession;
  s.setPermissionRequestHandler((_,p,done)=>done(allow(p)));s.setPermissionCheckHandler((_,p)=>allow(p));
  const ours=e=>e.senderFrame?.url.startsWith(ORIGIN+'/')&&e.senderFrame===win?.webContents.mainFrame;
  ipcMain.on('booted',e=>{if(ours(e)){clearTimeout(clock);content.booted()}});
  ipcMain.handle('check',e=>ours(e)?content.check().catch(()=>null):null);
  ipcMain.handle('update',e=>{if(!ours(e))throw Error('不允许');let last=0;return content.update(k=>{if(k-last>.005||k<last||k>=1){last=k;if(!e.sender.isDestroyed())e.sender.send('progress',k)}})});
  menu();open()
}

async function serve(q){
  const u=new URL(q.url),p=decodeURIComponent(u.pathname.slice(1))||'index.html';
  if(u.host!=='road-to-imo'||q.method!=='GET')return new Response(null,{status:404});
  if(p==='index.html'){
    content.choose();clearTimeout(clock);
    if(content.fresh)clock=setTimeout(()=>{content.drop(true);home()},30000)
  }
  const b=await content.read(p).catch(()=>null);
  if(!b)return new Response(null,{status:404});
  return new Response(b,{headers:{'content-type':types[p.split('.').pop()]||'application/octet-stream','content-length':String(b.length),'cache-control':'no-cache','x-content-type-options':'nosniff'}})
}

function open(){
  const file=path.join(app.getPath('userData'),'window.json');
  let w={};try{w=JSON.parse(fs.readFileSync(file,'utf8'))}catch{}
  const room=screen.getPrimaryDisplay().workAreaSize,fit=(v,d,max)=>Math.min(Number.isFinite(v)?v:d,max);
  const seen=Number.isFinite(w.x)&&screen.getAllDisplays().some(({workArea:a})=>w.x>=a.x-20&&w.y>=a.y-20&&w.x<a.x+a.width-100&&w.y<a.y+a.height-60);
  win=new BrowserWindow({width:fit(w.width,1280,room.width),height:fit(w.height,820,room.height),...(seen?{x:w.x,y:w.y}:{}),minWidth:360,minHeight:560,show:false,backgroundColor:'#20386b',title:'走向IMO',autoHideMenuBar:true,
    webPreferences:{preload:path.join(__dirname,'preload.js'),sandbox:true,contextIsolation:true,nodeIntegration:false,webviewTag:false,spellcheck:false}});
  if(w.max)win.maximize();
  // 跑检查时不抢焦点、不挡屏幕。
  win.once('ready-to-show',()=>{if(!process.env.ROAD_QUIET)return win.show();app.dock?.hide();win.setOpacity(0);win.setIgnoreMouseEvents(true);win.showInactive()});
  // 内核会攒一批再写存档，玩得久时可能攒上几分钟。这里每 3 秒催一次，断电或死机也只丢最后一步。
  const flush=()=>session.defaultSession.flushStorageData(),tick=setInterval(flush,3000);
  win.on('blur',flush);
  win.on('close',()=>{flush();try{fs.writeFileSync(file,JSON.stringify({...win.getNormalBounds(),max:win.isMaximized()}))}catch{}});
  win.on('closed',()=>{clearInterval(tick);win=null;clearTimeout(clock)});
  const page=win.webContents;
  page.setWindowOpenHandler(({url})=>{if(/^https:\/\//.test(url))shell.openExternal(url);return {action:'deny'}});
  for(const e of ['will-navigate','will-redirect'])page.on(e,ev=>{if(!ev.url.startsWith(ORIGIN+'/'))ev.preventDefault()});
  // 页面崩了：新内容的锅就换回自带的，否则重新打开。
  page.on('render-process-gone',(_,d)=>{if(d.reason!=='clean-exit'){if(content.fresh)content.drop(true);home()}});
  page.on('before-input-event',(ev,k)=>{if(k.type==='keyDown'&&k.key==='F11'&&process.platform!=='darwin'){win.setFullScreen(!win.isFullScreen());ev.preventDefault()}});
  home()
}

function menu(){
  if(process.platform!=='darwin')return Menu.setApplicationMenu(null);
  const zh=/^zh/i.test(app.getLocale()),t=(a,b)=>zh?a:b,name=t('走向IMO','Road to the IMO');
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    {label:name,submenu:[{role:'hide',label:t('隐藏','Hide')},{role:'hideOthers',label:t('隐藏其他','Hide Others')},{type:'separator'},{role:'quit',label:t('退出','Quit')}]},
    {label:t('编辑','Edit'),submenu:[{role:'undo',label:t('撤销','Undo')},{role:'redo',label:t('重做','Redo')},{type:'separator'},{role:'cut',label:t('剪切','Cut')},{role:'copy',label:t('拷贝','Copy')},{role:'paste',label:t('粘贴','Paste')},{role:'selectAll',label:t('全选','Select All')}]},
    {label:t('窗口','Window'),submenu:[{role:'minimize',label:t('最小化','Minimize')},{role:'togglefullscreen',label:t('全屏','Full Screen')},{role:'zoomIn',label:t('放大','Zoom In')},{role:'zoomOut',label:t('缩小','Zoom Out')},{role:'resetZoom',label:t('实际大小','Actual Size')}]}
  ]))
}
