// 安卓外壳给网页的接口，和电脑版 preload.js 一样，多一个 save。由 Main.java 插进首页。
(()=>{
 const N=window.RoadNative,wait=new Map();let n=0;
 const ask=(name,step)=>new Promise((ok,no)=>{const id=++n;wait.set(id,{ok,no,step});N[name](id)});
 window.RoadReply=(id,kind,x)=>{const w=wait.get(id);if(!w)return;if(kind==='step')return w.step?.(x);wait.delete(id);kind==='ok'?w.ok(x):w.no(Error(x))};
 // 返回键：有弹窗就关弹窗，没有就把 App 放到后台，不丢正在做的事。
 window.RoadBack=()=>{const m=document.getElementById('modal');if(!m?.open)return false;m.close();return true};
 window.RoadApp={
  kind:'android',images:true,booted:()=>N.booted(),check:()=>ask('check'),update:step=>ask('update',step),
  save:(name,data,mime)=>N.save(name,String(data),mime||'application/octet-stream')
 };
})();
