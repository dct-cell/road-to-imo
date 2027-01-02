// 音效：全部现场合成，不带音频文件。「更多」里可以关。
const Sound=(()=>{
 const key=STORE+':sound',on=()=>readLocal(key)!=='0';
 let c=null,out=null;
 function ready(){
  if(!on())return false;
  try{
   if(!c){c=new (window.AudioContext||window.webkitAudioContext)();out=c.createGain();out.gain.value=.5;out.connect(c.destination)}
   if(c.state==='suspended')c.resume().catch(()=>{});
   return true
  }catch{return false}
 }
 // 一个音：f 频率，at 延后几秒，d 时长，v 音量。带一点泛音，听起来像木琴。
 function note(f,at=0,d=.28,v=.16,type='sine'){
  const t0=c.currentTime+at;
  for(const [k,g] of [[1,1],[3.01,.18]]){
   const o=c.createOscillator(),e=c.createGain();
   o.type=type;o.frequency.value=f*k;
   e.gain.setValueAtTime(0,t0);e.gain.linearRampToValueAtTime(v*g,t0+.006);e.gain.exponentialRampToValueAtTime(.0001,t0+d/k**.5);
   o.connect(e).connect(out);o.start(t0);o.stop(t0+d+.05)
  }
 }
 const scale=[0,2,4,7,9,12,14,16,19,21,24],pitch=i=>523.25*2**(scale[Math.min(i,scale.length-1)]/12);
 const play={
  tap:()=>note(660,0,.07,.05),
  ok:(n=1)=>{note(pitch(n-1),0,.22,.14);note(pitch(n+1),.08,.34,.15)}, // 连对越多，音越高
  no:()=>{note(233,0,.2,.13,'triangle');note(196,.1,.3,.12,'triangle')},
  page:()=>note(392,0,.16,.07),
  pen:at=>{ // 笔尖划过纸：一小段滤过的噪声
   const n=Math.floor(c.sampleRate*.07),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
   const s=c.createBufferSource(),f=c.createBiquadFilter(),e=c.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=3200;f.Q.value=.8;e.gain.value=.22;s.connect(f).connect(e).connect(out);s.start(c.currentTime+at)
  },
  win:()=>[0,2,3,5,7].forEach((k,i)=>note(pitch(k),i*.09,i===4?.9:.34,.13))
 };
 const run=(name,x)=>{if(!document.hidden&&ready())try{play[name](x)}catch{}};
 const toggle=()=>{storeLocal(key,on()?'0':'1');run('ok',1)};
 // 普通按钮轻轻一声；判对错时由 Streak 接着出声。
 document.addEventListener('click',e=>{const b=e.target.closest?.('button,[data-act]');if(b&&!b.disabled)run('tap')},true);
 return {on,toggle,ok:n=>run('ok',n),no:()=>run('no'),win:()=>run('win'),page:()=>run('page'),pen:at=>run('pen',at)}
})();
