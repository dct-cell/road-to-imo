// 装成 App 后，外壳提供 window.RoadApp（电脑版见 apps/desktop，安卓版见 apps/android）。
// 网页版和单文件版没有它，这里的功能自然不出现。
const Shell=(()=>{
 const host=window.RoadApp||null,mb=n=>n<1e5?'0.1 MB':(n/1e6).toFixed(n<1e7?1:0)+' MB';
 let found=null,state='';
 const download=Files.web?new URL('download.html','https://dct-cell.github.io/road-to-imo/').href:'';
 // 进了首页才算新内容能用；外壳等不到这一声，就退回安装包自带的那一版。
 function ready(){
  if(!host)return;
  host.booted();setTimeout(look,2500)
 }
 async function look(){
  try{found=await host.check()}catch{found=null}
  if(found&&ui==='start'&&!modal.open)refresh(false)
 }
 function row(){
  if(!host)return Files.web?Kit.out(download,t('下载 App','Get the app'),'download'):'';
  if(!found)return '';
  const name=t('更新到','Update to')+' '+found.version;
  return found.reinstall?Kit.out(download,name,'download'):Kit.item('update','download',name,state==='done'?t('重新打开','Restart'):mb(found.size))
 }
 const bar=k=>{const i=modal.querySelector('.getBar i'),p=modal.querySelector('.getBar+p');if(i){i.style.transform=`scaleX(${k})`;p.textContent=Math.round(k*100)+'%'}};
 const finished=()=>Kit.sheet(t('更新好了','Update ready'),`<p>${t('重新打开就是新版，进度都在。','Restart to play the new version. Your progress is safe.')}</p>`,Kit.side('close',t('等会儿','Later'))+Kit.main('reload',t('重新打开','Restart')));
 async function update(){
  if(state==='done')return finished();
  Kit.sheet(t('正在更新','Updating'),`<div class="getBar"><i></i></div><p>0%</p>`);
  if(state==='busy')return;
  state='busy';
  // 不在这里等：下载时可以关掉弹窗接着玩。
  host.update(bar).then(()=>{
   state='done';
   if(modal.querySelector('.getBar')||!modal.open&&ui==='start')finished();else toast(t('更新好了，下次打开就是新版。','Update ready. It starts the next time you open the game.'))
  }).catch(e=>{
   console.warn(e);state='';
   const text=t('没下载完，现在的版本照常能玩。','The download did not finish. This version still works.');
   if(modal.querySelector('.getBar'))Kit.sheet(t('更新没成功','Update failed'),`<p>${text}</p>`,Kit.side('close',t('返回','Back'))+Kit.main('update',t('再试一次','Try again')));else toast(text)
  })
 }
 return {kind:host?.kind||'',ready,row,update,has:()=>!!found}
})();
