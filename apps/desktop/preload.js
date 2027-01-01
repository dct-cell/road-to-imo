// 网页只能用到这几样，碰不到系统。
const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('RoadApp',{
  kind:'desktop',
  booted:()=>ipcRenderer.send('booted'),
  check:()=>ipcRenderer.invoke('check'),
  update:step=>{
    const f=(_,k)=>step(k);ipcRenderer.on('progress',f);
    return ipcRenderer.invoke('update').finally(()=>ipcRenderer.off('progress',f))
  }
});
