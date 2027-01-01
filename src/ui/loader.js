// 网页版的加载页：下载样式和脚本，显示进度；失败时可以重试，也可以先把存档备份下来。
const Loading=(()=>{
 const store=k=>{try{return localStorage.getItem(k)}catch{return null}};
 // 第一次来：浏览器不是中文，就先用英文。之后以玩家自己选的为准。
 if(!store('road-imo-locale')&&!/^zh/i.test(navigator.language||'zh'))try{localStorage.setItem('road-imo-locale','en')}catch{}
 const en=store('road-imo-locale')==='en',say=(zh,e)=>en?e:zh;
 const box=document.getElementById('loading'),shell=document.querySelector('.splash');
 if(en)shell.querySelector('h1 span').textContent='Road to';
 const files=document.currentScript.dataset.files.split(' ').map(x=>x.split('|')).map(([url,size])=>({url,size:+size,got:0}));
 const total=files.reduce((n,f)=>n+f.size,0);
 function draw(){
  const k=Math.min(1,files.reduce((n,f)=>n+Math.min(f.got,f.size),0)/total);
  const bar=box.querySelector('.bar i');if(bar)bar.style.transform=`scaleX(${k})`
 }
 const progress=()=>{box.innerHTML=`<div class="bar"><i></i></div><p>${say('正在打开…','Loading…')}</p>`;draw()};
 async function pull(f){
  const r=await fetch(f.url);if(!r.ok)throw Error(f.url+' '+r.status);
  const read=r.body?.getReader();f.got=0;
  if(!read){await r.arrayBuffer();f.got=f.size;return draw()}
  for(let x;!(x=await read.read()).done;){f.got+=x.value.length;draw()}
  f.got=f.size;draw()
 }
 // 上面已经下载好，这里从浏览器缓存里取用。
 const put=url=>new Promise((ok,no)=>{
  const css=url.startsWith('style'),x=document.createElement(css?'link':'script');
  if(css){x.rel='stylesheet';x.href=url}else x.src=url;
  x.onload=ok;x.onerror=()=>no(Error(url));document.head.append(x)
 });
 async function start(){
  progress();
  try{await Promise.all(files.map(pull));for(const f of files)await put(f.url)}
  catch(e){console.warn(e);fail(start)}
 }
 function backup(){
  const all={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^(rti:|road-)/.test(k))all[k]=localStorage.getItem(k)}
  if(window.RoadApp?.save)return RoadApp.save('road-to-imo-backup.json',JSON.stringify(all),'application/json');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(all)],{type:'application/json'}));a.download='road-to-imo-backup.json';a.click()
 }
 function fail(again,kind){
  const saved=Object.keys(localStorage).some(k=>/^(rti:)?road-imo-v2/.test(k));
  box.innerHTML=`<p>${kind==='stale'?say('存档要用的题目没取到。存档还在，没有改动。','A problem in your save could not be loaded. Your save is unchanged.'):say('没连上网络。','Could not connect.')}</p>`;
  const add=(label,act)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=act;box.append(b)};
  add(say('再试一次','Try again'),()=>{progress();again()});
  if(saved)add(say('备份存档','Back up saves'),backup)
 }
 start();
 return {fail}
})();
