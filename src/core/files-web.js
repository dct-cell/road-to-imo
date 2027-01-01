// 网页版：图片和题包用到才下载。单文件版见 files-inline.js，两边接口一样。
// 读存档要当场核对题目，所以凡是要读存档、开卷子，都先 hold 住需要的题包，再改任何状态。
const Files=(()=>{
 const root=new URL('.',document.baseURI).href,nap=ms=>new Promise(r=>setTimeout(r,ms));
 const packs=new Map(),guides=new Map(),asked=new Map(),pictures=new Map();
 let waiting=0,titleTable=null,titleTask=null,old31=null;

 const trouble=kind=>Object.assign(Error(kind==='stale'?
  t('游戏刚更新过，刷新后接着玩。进度已经保存。','The game was just updated. Refresh to keep playing. Your progress is saved.'):
  t('这一步还没有开始，进度都在。','Nothing has started yet, and your progress is safe.')),{kind});

 async function get(path){
  const lamp=setTimeout(()=>document.documentElement.classList.add('fetching'),250);waiting++;
  try{
   for(let k=0;;k++){
    let status=0;
    try{
     const r=await fetch(root+path,{signal:AbortSignal.timeout?.(30000)});status=r.status;
     if(r.ok)return new Uint8Array(await r.arrayBuffer())
    }catch{}
    if(status===404)throw trouble('stale');
    if(k===2)throw trouble('offline');
    await nap(500*3**k)
   }
  }finally{clearTimeout(lamp);if(!--waiting)document.documentElement.classList.remove('fetching')}
 }
 const path=ix=>(ix<PACK_COUNT?'packs/'+ix:'archive/'+(ix-PACK_COUNT))+'.bin?v='+PACK_STAMP;
 // 一个题包有两个文件：原题，和改写后的题卡。
 const carded=ix=>ix<PACK_COUNT&&!NO_CARDS.includes(ix);
 async function holdPack(ix){
  if(packs.has(ix))return;
  if(!asked.has(ix))asked.set(ix,Promise.all([get(path(ix)),carded(ix)?get('cards/'+ix+'.bin?v='+PACK_STAMP):null]).then(([b,c])=>{if(c)guides.set(ix,c);packs.set(ix,b)}).finally(()=>asked.delete(ix)));
  return asked.get(ix)
 }
 const hold=ids=>Promise.all([...new Set([...ids].map(id=>registry.get(id)?.b).filter(b=>b!=null))].map(holdPack));
 // 存档里只有没考完的卷子要核对题目。
 async function holdSave(save){
  let p=save;
  if(typeof save==='string')try{p=JSON.parse(save)}catch{return}
  const ex=p?.player?.ex||p?.ex;
  if(!ex)return;
  const text=JSON.stringify(ex);
  await hold(text.match(/\b[0-9a-f]{18}\b/g)||[]);
  if(!old31&&/"flow":31\b/.test(text))old31=JSON.parse(new TextDecoder().decode(fflate.gunzipSync(await get('archive/cards31.bin?v='+PACK_STAMP))))
 }
 const holdSlots=()=>Promise.all([0,1,2,3].map(i=>holdSave(readLocal(saveName(i))||'null')));
 function bytes(ix){const b=packs.get(ix);if(!b)throw trouble('offline');return b}
 const cards=ix=>{if(carded(ix)&&!guides.has(ix))throw trouble('offline');return guides.get(ix)||null};
 const cards31=i=>{if(!old31)throw trouble('offline');return old31[i]};

 const picture=name=>ART_IDS.has(name)?root+'art/'+name+'.avif':'',figure=name=>name?root+'figures/'+name+'.webp':'';
 const ready=name=>pictures.get(name)?.done===true;
 function load(name){
  let x=pictures.get(name);
  if(!x){
   const img=new Image();x={img};pictures.set(name,x);
   x.task=new Promise(done=>{img.onload=()=>{(img.decode?.()||Promise.resolve()).catch(()=>{}).then(()=>{x.done=true;done();neighbours(name)})};img.onerror=()=>{pictures.delete(name);done()}});
   img.src=picture(name)
  }
  return x.task
 }
 // 换屏前等新画面的图，最多等 0.7 秒。
 function pictured(el){
  const names=[...el.querySelectorAll('[class*="vn-"]')].flatMap(x=>[...x.classList]).filter(c=>c.startsWith('vn-')).map(c=>c.slice(3)).filter(n=>ART_IDS.has(n)&&!ready(n));
  return names.length?Promise.race([Promise.all(names.map(load)),nap(700)]):Promise.resolve()
 }
 // 空闲时备好很快会用到的图：同一身衣服的其他动作、同一个地方的其他季节、考场。
 const queue=new Set(['examDesk','reviewDesk','class','library']);let busy=false;
 function neighbours(name){
  const pose=name.match(/^(.+V\d\d)\d$/),place=name.match(/^(.+)-(?:spring|summer|autumn|winter)$/);
  if(pose)for(const i of numbers(10))queue.add(pose[1]+i);
  if(place)for(const s of ['spring','summer','autumn','winter'])queue.add(place[1]+'-'+s);
  if(!busy&&!navigator.connection?.saveData){busy=true;setTimeout(drain,1500)}
 }
 async function drain(){
  for(const n of queue){queue.delete(n);while(waiting)await nap(300);if(ART_IDS.has(n)&&!pictures.has(n))await load(n)}
  busy=false
 }

 const titles=()=>titleTask??=get('titles.json?v='+PACK_STAMP).then(b=>{titleTable=JSON.parse(new TextDecoder().decode(b))}).catch(()=>{titleTask=null});
 return {web:true,bytes,cards,cards31,picture,figure,ready,load,pictured,hold,holdSave,holdSlots,titles,title:id=>titleTable?.[id]}
})();
