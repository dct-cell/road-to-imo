// 单文件版：图片和题包都嵌在页面里，随取随有。网页版见 files-web.js，两边接口一样。
const Files=(()=>{
 const node=id=>document.getElementById(id);
 function bytes(ix){
  const s=atob(ix<PACK_COUNT?node('sheet-'+ix).textContent:ARCHIVE31.packs[ix-PACK_COUNT]),b=new Uint8Array(s.length);
  for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);
  return b
 }
 const picture=name=>{const n=node('local-'+name);return n?'data:image/'+n.dataset.format+';base64,'+n.textContent:''};
 const nothing=async()=>{};
 return {web:false,bytes,picture,figure:name=>name?.startsWith('data:')?name:picture(name),ready:()=>true,load:nothing,pictured:nothing,
  hold:nothing,holdSave:nothing,holdSlots:nothing,titles:nothing,proofs:async()=>readPack(bytes(PROOF_PACK)),title:id=>TITLES[id]}
})();
