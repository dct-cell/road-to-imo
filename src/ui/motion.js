// 动效：换屏、数字滚动、进度条、庆祝。系统设了「减少动态效果」时全部不播。
const Motion=(()=>{
 const calm=window.matchMedia?.('(prefers-reduced-motion: reduce)'),off=()=>!!calm?.matches||document.hidden||!app.animate;
 let tap=null,ghost=null;
 window.addEventListener('pointerdown',e=>{tap=[e.clientX,e.clientY]},{capture:true,passive:true});

 // 旧画面垫在下面，新画面从点击的位置展开（wide）或淡入。返回的函数在新画面插入后调用。
 function swap(old,wide){
  ghost?.remove();ghost=null;
  if(!old||off())return ()=>{};
  const box=document.createElement('div'),y=window.scrollY;
  box.className='ghost';box.inert=true;box.setAttribute('aria-hidden','true');
  box.append(old);old.style.top=-y+'px';
  for(const x of old.querySelectorAll('[id]'))x.removeAttribute('id');
  document.body.append(box);ghost=box;document.body.classList.add('swapping');
  return root=>{
   const [x,z]=tap||[innerWidth/2,innerHeight/2],far=Math.hypot(Math.max(x,innerWidth-x),Math.max(z,innerHeight-z))+20;
   root.classList.add('arrive');
   const a=wide?root.animate([{clipPath:`circle(0px at ${x}px ${z}px)`},{clipPath:`circle(${far}px at ${x}px ${z}px)`}],{duration:560,easing:'cubic-bezier(.55,0,.15,1)'}):
    root.animate([{opacity:0},{opacity:1}],{duration:260,easing:'ease-out'});
   if(Files.web){a.pause();Files.pictured(root).then(()=>a.play())}
   const end=()=>{box.remove();if(ghost===box){ghost=null;document.body.classList.remove('swapping')}};
   a.finished.then(end,end)
  }
 }

 const read=root=>new Map([...root.querySelectorAll('[data-live]')].map(x=>[x.dataset.live,Number(x.dataset.value)]));
 function count(el,from,to,ms=620){
  if(off()||from===to)return;
  const t0=performance.now(),step=now=>{
   const k=Math.min(1,(now-t0)/ms);
   el.textContent=k<1?Math.round(from+(to-from)*(1-(1-k)**3)):to;
   if(k<1&&el.isConnected)requestAnimationFrame(step)
  };
  el.textContent=from;requestAnimationFrame(step)
 }
 // 区域内容更新后：数值从旧值滚到新值，进度条跟着走。
 function settle(root,before){
  if(off())return;
  for(const el of root.querySelectorAll('[data-live]')){
   const was=before.get(el.dataset.live),to=Number(el.dataset.value);
   if(was==null||was===to)continue;
   if(el.dataset.bar!=null)el.animate([{width:was+'%'},{width:to+'%'}],{duration:620,easing:'cubic-bezier(.2,.8,.2,1)'});
   else{count(el,was,to);el.animate([{transform:'scale(1)'},{transform:'scale(1.35)',offset:.3},{transform:'scale(1)'}],{duration:520,easing:'ease-out'})}
  }
 }
 const countIn=root=>{for(const el of root.querySelectorAll('[data-count]'))count(el,0,Number(el.dataset.count),900)};

 // 满分、晋级时撒一把多边形。
 function cheer(){
  Sound.win();if(off())return;
  const c=document.createElement('canvas'),g=c.getContext('2d'),r=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;
  c.className='cheer';c.width=W*r;c.height=H*r;g.scale(r,r);document.body.append(c);
  const tone=['#ffd15b','#1f5fd0','#ffffff','#17805a','#8fb4f5'];
  const bits=numbers(W<700?70:130).map(i=>({x:W*(i%2?.02:.98),y:H*.78,vx:(i%2?1:-1)*(W*.25+Math.random()*W*.75),vy:-(H*.9+Math.random()*H*.75),n:3+i%4,s:6+Math.random()*9,a:Math.random()*6,w:(Math.random()-.5)*12,c:tone[i%5]}));
  let last=performance.now();const t0=last;
  requestAnimationFrame(function draw(now){
   const d=Math.min(.04,(now-last)/1000);last=now;g.clearRect(0,0,W,H);
   g.globalAlpha=clamp((2600-(now-t0))/600,0,1);
   for(const b of bits){
    b.vy+=H*1.5*d;b.vx*=1-.9*d;b.x+=b.vx*d;b.y+=b.vy*d;b.a+=b.w*d;
    g.beginPath();for(const k of numbers(b.n)){const u=b.a+2*Math.PI*k/b.n;g.lineTo(b.x+b.s*Math.cos(u),b.y+b.s*Math.sin(u))}
    g.closePath();g.fillStyle=b.c;g.fill()
   }
   if(now-t0<2600)requestAnimationFrame(draw);else c.remove()
  })
 }
 return {swap,read,settle,countIn,cheer,off}
})();
