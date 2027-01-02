// 每日五题：同一天所有人拿到一样的五道题、一样的选项。第一遍的成绩算数。
const Daily=(()=>{
 const key=STORE+':daily',site='https://dct-cell.github.io/road-to-imo/',shape=['🟩','🟨','🟥'],grade=['ok','fix','no'];
 const dayOf=(d=new Date())=>d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
 const before=n=>{const d=new Date(Math.floor(n/10000),Math.floor(n/100)%100-1,n%100);d.setDate(d.getDate()-1);return dayOf(d)};
 const label=(n=dayOf())=>`${monthName(Math.floor(n/100)%100)}${t('',' ')}${n%100}${t('日','')}`;
 const book=()=>{try{const b=JSON.parse(readLocal(key)||'{}');return {last:0,run:0,best:0,days:{},...b}}catch{return {last:0,run:0,best:0,days:{}}}};
 const done=(n=dayOf())=>book().days[n];
 // 连续天数：今天还没做也先保留昨天的，断了才归零。
 const run=()=>{const b=book(),d=dayOf();return b.last===d||b.last===before(d)?b.run:0};
 const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);h^=h>>>15;h=Math.imul(h,2246822519);return (h^h>>>13)>>>0};
 // 从易到难：四道短题、一道证明题，四个学科都有。按「日期+题号」取最小的散列值，题库增减也不会大变样。
 const steps=[['short',600,1100],['short',1100,1500],['short',1500,1900],['short',1900,2400],['proof',1,2.8]];
 function deal(day){
  const subs=[...FIELDS].sort((a,b)=>hash(day+a)-hash(day+b)),used=new Set();
  return steps.map(([group,low,high],i)=>{
   const v=x=>group==='short'?x.r:x.d,pool=CATALOG.filter(x=>x.checked&&!x.filler&&x.group===group&&x.sub===subs[i%4]&&v(x)>=low&&v(x)<high&&!used.has(x.id));
   const best=pool.reduce((a,b)=>hash(day+a.id)<=hash(day+b.id)?a:b);used.add(best.id);return best.id
  })
 }
 async function start(){
  const day=dayOf(),ids=deal(day);
  initSetup(false);initLab();ui='lab';lab.grade=10;lab.easy=Easy.pref();game=labProfile();
  const e={n:'每日五题',enName:'Daily five',daily:day,set:ids,drill:true,practice:true,train:true,seed:day,m:1,papers:['60|4q1,1p7'],level:3};
  try{
   const ex=rollPaper(game,e,day,[]);
   ex.papers[0].qs.forEach((a,i)=>{a.key=hash(day+':'+i)%2000000000;a.lens={score:70,correct:2,slots:5,costFactor:1,lucky:false}});
   await beginPaper(e,{preview:ex})
  }catch(x){game=null;ui='start';refresh();throw x}
 }
 // 0 一次做对，1 改过才对，2 没做对
 function mark(a){
  if(a.mark!==a.points)return 2;
  return a.retried||a.changes||a.tried?.some(i=>currentText(a).routes[i]?.dead)?1:0
 }
 function record(ex){
  const day=ex.event.daily,b=book();
  if(!day||b.days[day])return;
  b.days[day]=ex.papers[0].qs.map(mark).join('');
  b.run=b.last===before(day)?b.run+1:1;b.last=day;b.best=Math.max(b.best,b.run);
  for(const k of Object.keys(b.days).sort().slice(0,-90))delete b.days[k];
  storeLocal(key,JSON.stringify(b))
 }
 const packet=()=>book();
 function accept(x){
  if(!x||typeof x!=='object')return;
  const b=book(),n=v=>Number.isSafeInteger(v)&&v>0?v:0,day=k=>/^20\d{6}$/.test(k);
  for(const [k,v] of Object.entries(x.days||{}))if(day(k)&&/^[012]{5}$/.test(v)&&!b.days[k])b.days[k]=v;
  for(const k of Object.keys(b.days).sort().slice(0,-90))delete b.days[k];
  if(day(x.last)&&n(x.run)<4000&&(x.last>b.last||x.last===b.last&&n(x.run)>b.run)){b.last=x.last;b.run=n(x.run)||1}
  if(n(x.best)<4000)b.best=Math.max(b.best,b.run,n(x.best));
  storeLocal(key,JSON.stringify(b))
 }
 const tiles=s=>`<div class="five" role="img" aria-label="${t(`五题里做对 ${[...s].filter(x=>x<2).length} 题`,`${[...s].filter(x=>x<2).length} of 5 solved`)}">${[...s].map((x,i)=>`<i class="${grade[x]}" style="--i:${i}"></i>`).join('')}</div>`;
 const streak=()=>run()>1?t(`连续 ${run()} 天`,`${run()} days in a row`):'';
 const text=(day=dayOf())=>[t('走向IMO 每日五题 ','Road to the IMO, daily five, ')+label(day),[...done(day)].map(x=>shape[x]).join(''),streak(),site].filter(Boolean).join('\n');
 function open(){
  const r=done();
  Kit.sheet(t('每日五题','Daily five'),r?`<div class="today">${tiles(r)}<h3>${label()}${streak()?t('，',', ')+streak():''}</h3><p>${t('明天换五道新的。','Five new problems tomorrow.')}</p></div>`:
   `${Easy.picker('dailyWay',Easy.pref())}<div class="today"><h3>${label()}${streak()?t('，已',', ')+streak():''}</h3><p>${t('今天所有人做的都是这五道。从易到难，第一遍算成绩。','Everyone gets the same five today, easiest first. Your first run counts.')}</p></div>`,
   r?Kit.side('dailyGo',t('再做一遍','Play again'))+Kit.main('shareDaily',t('分享成绩','Share')):Kit.main('dailyGo',t('开始','Start')))
 }
 // 手机上弹出系统的分享，电脑上复制文字。
 async function send(words,said){
  if(navigator.share&&matchMedia('(pointer:coarse)').matches)try{return await navigator.share({text:words})}catch(e){if(e?.name==='AbortError')return}
  let ok=false;try{await navigator.clipboard.writeText(words);ok=true}catch{
   const x=document.createElement('textarea');x.value=words;x.style.cssText='position:fixed;opacity:0';(modal.open?modal:document.body).append(x);x.select();try{ok=document.execCommand('copy')}catch{}x.remove()
  }
  toast(ok?said||t('已复制，去粘贴给朋友吧。','Copied. Paste it to a friend.'):t('没能复制。','Could not copy.'))
 }
 const panel=ex=>{record(ex);const r=done(ex.event.daily);return `<div class="today left">${tiles(r)}${streak()?`<h3>${streak()}</h3>`:''}</div>`};
 return {packet,accept,mark,open,start,panel,send,share:()=>send(text()),done,deal,dayOf,run}
})();
