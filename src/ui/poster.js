// 战报：把一场比赛或一整段生涯画成一张竖图，可以存下来发给朋友。
const Poster=(()=>{
 const W=1080,H=1440,CUT=860,font='"PingFang SC","Microsoft YaHei","Noto Sans SC",system-ui,sans-serif',ink='#17233f',soft='#5b6b8c',gold='#ffd15b';
 const site='dct-cell.github.io/road-to-imo';
 // 网站地址的二维码，29×29，一行一个 36 进制数。
 const code='8u6glb 4jj1a9 6gkyfx 6hef6l 6gjpzx 4ig1mp 8tz2pr s8ao 6d0ax7 32d6gh 30vuo6 7u3l4h 11m58s 3j9xt3 1bru13 1tyuk2 3yrrtm 437bji 5xef6s l1a1w 3kmtq4 vyn3 8tv42i 4jeql6 6g952s 6h8zw9 6h4xt1 4itufu 8u375u'.split(' ').map(x=>parseInt(x,36).toString(2).padStart(29,'0'));
 let shot=null,name='';
 const load=key=>new Promise(ok=>{const u=Files.picture(key);if(!u)return ok(null);const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=u});
 function write(g,s,x,y,size,{weight=700,color=ink,max=W-2*72,align='left'}={}){
  s=String(s);g.fillStyle=color;g.textAlign=align;g.textBaseline='alphabetic';
  do g.font=`${weight} ${size}px ${font}`;while(g.measureText(s).width>max&&(size-=2)>22);
  while(g.measureText(s).width>max&&s.length>2)s=s.slice(0,-2)+'…';
  g.fillText(s,x,y)
 }
 // spec：room 背景，actor 人物，title 大字，who 谁，sub 一句话，tiles 三个数字，rows 成绩
 async function draw({room,actor,title,who,sub,tiles=[],rows=[]}){
  const c=document.createElement('canvas'),g=c.getContext('2d');c.width=W;c.height=H;
  const [back,man]=await Promise.all([load(room),load(actor)]);
  g.fillStyle='#15213b';g.fillRect(0,0,W,H);
  if(back){const k=Math.max(W/back.width,CUT/back.height),w=back.width*k,h=back.height*k;g.save();g.beginPath();g.rect(0,0,W,CUT);g.clip();g.drawImage(back,(W-w)/2,(CUT-h)/2,w,h);g.restore()}
  if(man){const k=Math.min(820/man.height,W*.86/man.width),w=man.width*k,h=man.height*k;g.drawImage(man,(W-w)/2,CUT-h,w,h)}
  const s=g.createLinearGradient(0,0,0,240);s.addColorStop(0,'#15213bcc');s.addColorStop(1,'#15213b00');g.fillStyle=s;g.fillRect(0,0,W,240);
  write(g,t('走向 IMO','Road to the IMO'),72,112,52,{color:'#fff',weight:800});
  g.fillStyle='#fff';g.fillRect(0,CUT,W,H-CUT);g.fillStyle=gold;g.fillRect(0,CUT,W,12);
  write(g,title,72,CUT+112,72,{weight:800});write(g,who,72,CUT+172,36,{color:soft,weight:500});
  let y=CUT+236;
  if(sub){write(g,sub,72,y,36,{weight:500});y+=64}
  tiles.forEach(([n,l],i)=>{const x=72+i*220;write(g,n,x,y+46,64,{weight:800,max:200});write(g,l,x,y+90,30,{color:soft,weight:500,max:200})});
  if(tiles.length)y+=138;
  for(const [a,b] of rows.slice(0,tiles.length?2:4)){write(g,a,72,y+30,32,{weight:500,max:520});write(g,b,748,y+30,32,{align:'right',max:150});y+=50}
  const q=6,qx=W-72-29*q,qy=H-116-29*q;g.fillStyle=ink;code.forEach((r,i)=>[...r].forEach((v,j)=>{if(v==='1')g.fillRect(qx+j*q,qy+i*q,q,q)}));
  write(g,t('扫码就能玩','Scan to play'),W-72,H-72,30,{align:'right',weight:500,color:soft,max:300});write(g,site,72,H-72,30,{color:soft,weight:500,max:620});
  return c
 }
 const place=p=>[displayName(p),hereName(p),p.easy?Easy.name(true):'',fromOldFile(p)?t('旧版存档','Old save file'):''].filter(Boolean).join('　');
 function career(p){
  const won=!!p.cup,s=Theatre.mood(p),all=p.record.filter(x=>x.status!=='study');
  const top=[...all].filter(x=>['team','direct','next'].includes(x.status)||x.pct>=60).reverse();
  return {room:won?'win':'leaving',actor:won&&Cast.index(p)===9?'snoozePrize'+Cast.stage(p):Theatre.portrait(p,'hero',s,won?'team':'rest'),
   title:won?WorldStage.ending(p)||t('入选国家队','Made the national team'):t('毕业了','Graduated'),who:place(p),
   tiles:[[p.solved,t('解出的题','solved')],[all.length,t('比赛','contests')],[p.storyIds.length,t('回忆','memories')]],rows:top.map(a=>[L(a.name),a.pct+'%'])}
 }
 function contest(p){
  const ex=p.ex,s=Theatre.mood(p),good=ex.score===ex.max;
  return {room:Theatre.campus(s),actor:Theatre.portrait(p,'hero',s,'team'),title:good?t('满分！','Full marks!'):resultName(ex.result.status),who:place(p)+'　'+gradeName(p.grade),sub:titleOf(ex.event),
   tiles:[[ex.score,t('得分','score')],[ex.max,t('满分','out of')],[ex.papers.flatMap(b=>b.qs).filter(a=>a.mark===a.points).length,t('全对的题','solved')]]}
 }
 async function open(){
  const p=game;if(!p||p.lab)return;
  const c=await draw(p.phase==='end'?career(p):contest(p));shot=c.toDataURL('image/jpeg',.9);name='road-to-imo-'+dateText()+'.jpg';
  const can=!window.RoadApp?.save||RoadApp.images;
  Kit.sheet(t('战报','Poster'),`<img class="poster" alt="${t('战报图片','Your poster')}" src="${shot}">${can?'':`<p>${t('截个图就能存下来。','Take a screenshot to keep it.')}</p>`}`,can?Kit.main('posterSave',t('保存图片','Save image')):'')
 }
 const dateText=()=>{const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('')};
 async function save(){
  if(!shot)return;
  if(window.RoadApp?.images)return RoadApp.save(name,shot.split(',')[1],'image/jpeg');
  const blob=new Blob([Uint8Array.from(atob(shot.split(',')[1]),c=>c.charCodeAt(0))],{type:'image/jpeg'}),file=new File([blob],name,{type:'image/jpeg'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file]}))try{return await navigator.share({files:[file]})}catch(e){if(e?.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)
 }
 return {open,save,draw,career,contest}
})();
