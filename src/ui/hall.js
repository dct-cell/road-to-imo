// 历届 IMO：一面墙，一届一块牌子。整届做完，按当年真实的分数线发牌。进度不跟生涯走。
const Hall=(()=>{
 const key=STORE+':hall',medals=['','bronze','silver','gold'],names=()=>['',t('铜牌','Bronze'),t('银牌','Silver'),t('金牌','Gold')];
 const byYear=new Map(IMO_YEARS.map(y=>[y.year,y]));
 // 每届记：m 最好的牌，b 最高分，s 和 e 是标准、简单模式下做对的题（按位）。
 const book=()=>{try{return JSON.parse(readLocal(key)||'{}')||{}}catch{return {}}};
 const entry=y=>({m:0,b:0,s:0,e:0,...book()[y]});
 const bits=n=>{let c=0;for(;n;n&=n-1)c++;return c};
 const lit=y=>{const r=entry(y.year);return bits(r.s|r.e)};
 const tally=()=>{const n=IMO_YEARS.filter(y=>lit(y)===y.ids.length||entry(y.year).m).length,g=IMO_YEARS.filter(y=>entry(y.year).m===3).length;return n?t(`点亮 ${n} 届`,`${n} lit`)+(g?t(`，${g} 枚金牌`,`, ${g} gold`):''):t('1959 年到今天','1959 to today')};
 const place=y=>[L(y.land),L(y.city)].filter(Boolean).join(EN?', ':' ');
 const nth=y=>IMO_YEARS.indexOf(y)+1,ordinal=n=>n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th');
 const title=y=>t(`${y.year} 年 IMO`,`IMO ${y.year}`);
 // 考点名里和学科重复的（平面几何、初等数论……）不写。
 const broad=new Set(['EUCLID','NT','COMB']),special=m=>m.tags.filter(k=>!broad.has(k)).slice(0,2).map(tagTitle).join('　');
 let last=null;

 const medal=m=>`<svg class="medal ${medals[m]}" viewBox="0 0 40 52" aria-hidden="true"><path class="strap" d="M9 0h9l5 18h-8ZM31 0h-9l-5 18h8Z"/><circle cx="20" cy="33" r="17"/><circle class="in" cx="20" cy="33" r="12.5"/></svg>`;
 function plaque(y){
  const r=entry(y.year),n=lit(y),all=n===y.ids.length,state=r.m?medals[r.m]:all?'lit':'';
  const label=`${title(y)}，${place(y)}${r.m?'，'+names()[r.m]:''}，${t(`做出 ${n} 题`,`${n} solved`)}`;
  return btn('hall:'+y.year,`<b class="num">${y.year}</b><span>${esc(L(y.city))}</span>${r.m?medal(r.m):`<i class="pips">${y.ids.map((_,i)=>`<u class="${(r.s|r.e)>>i&1?'on':''}"></u>`).join('')}</i>`}`,`plaque ${state}`,false,`aria-label="${esc(label)}" data-year="${y.year}"`)
 }
 function view(){
  const decades=[...new Set(IMO_YEARS.map(y=>y.year-y.year%10))];
  return {top:`${Kit.icon('home','back',t('回主页','Title screen'))}<h1>${t('历届 IMO','Past IMOs')}</h1><span>${tally()}</span>`,
   wall:decades.map(d=>`<section><h2 class="num">${d}${t('<small>年代</small>','s')}</h2><div>${IMO_YEARS.filter(y=>y.year-y.year%10===d).map(plaque).join('')}</div></section>`).join('')}
 }
 function enter(year){
  game=null;ui='hall';refresh();
  if(year){last=year;app.querySelector(`[data-year="${year}"]`)?.scrollIntoView({block:'center',behavior:'instant'})}
 }
 // 一届：分数线、六道题、整届开考。
 async function open(year){
  const y=byYear.get(+year);if(!y)return;
  if(ui!=='hall')enter(y.year);last=y.year;
  const r=entry(y.year),easy=Easy.pref(),cut=i=>`<span>${medal(3-i)}<b class="num">${y.cuts[i]}</b></span>`;
  const rows=y.ids.map((id,i)=>{
   const m=registry.get(id),std=r.s>>i&1,done=std||r.e>>i&1;
   return btn(`hallOne:${y.year}:${i+1}`,`<b class="num">${i+1}</b><span>${topicName(m.sub)}　${esc(special(m))}</span>${done?ic('check'):''}`,`hallRow${std?' std':done?' done':''}`,false,`aria-label="${t(`第 ${i+1} 题`,`Problem ${i+1}`)}${done?t('，做出来了',', solved'):''}"`)
  }).join('');
  Kit.sheet(title(y),`<p>${esc(place(y))}${t(`　第 ${nth(y)} 届`,`, the ${ordinal(nth(y))} IMO`)}</p>
   ${Easy.picker('hallWay',easy)}<div class="hallRows">${rows}</div>
   ${easy?`<p>${t('简单模式点亮牌子，标准模式才发奖牌。','Easy mode lights the plaque. Medals come in Standard mode.')}</p>`:`<div class="cuts">${[0,1,2].map(cut).join('')}</div><p>${t(`当年的奖牌线，满分 ${y.max}。`,`That year’s cutoffs out of ${y.max}.`)}${r.b?t(`你的最好成绩是 ${r.b} 分。`,` Your best is ${r.b}.`):''}</p>`}`,
   Kit.main('hallSit:'+y.year,easy?t('整届做一遍','Do the whole year'):t('整届开考','Sit the whole paper')))
 }
 const way=x=>{Easy.setPref(x==='easy');return open(last)};
 async function run(y,e){
  initSetup(false);initLab();ui='lab';lab.grade=12;lab.easy=Easy.pref();game=labProfile();
  const ev={hall:y.year,practice:true,seed:randi(2e9),m:7,level:5,...e};
  try{
   const ex=rollPaper(game,ev,ev.seed,[]);
   for(const b of ex.papers)for(const a of b.qs)a.lens={...a.lens,score:80,correct:2,slots:5,costFactor:1,lucky:false};
   await beginPaper(ev,{preview:ex});window.scrollTo(0,0)
  }catch(x){enter(y.year);throw x}
 }
 function one(year,no){
  const y=byYear.get(+year),id=y?.ids[no-1];if(!id)return;
  return run(y,{n:`${y.year} 年 IMO 第 ${no} 题`,enName:`IMO ${y.year}, Problem ${no}`,no,set:[id],drill:true,train:true,papers:['60|1p7']})
 }
 // 两天，每天三道题、四个半小时。1960 和 1962 年是七道。
 function sit(year){
  const y=byYear.get(+year);if(!y)return;
  const n=y.ids.length,half=n>>1,a=n-half;
  return run(y,{n:title(y),enName:`IMO ${y.year}`,set:y.ids,papers:[`270|${a}p7`,`270|${half}p7`]})
 }
 // 把得分换算成当年的满分，再对照当年的线。
 function grade(y,score,max){
  const points=Math.floor(score/max*y.max+1e-7);
  return {points,m:points>=y.cuts[0]?3:points>=y.cuts[1]?2:points>=y.cuts[2]?1:0}
 }
 function record(ex){
  const e=ex.event,y=byYear.get(e.hall);if(!y)return;
  const all=book(),r=entry(y.year),qs=e.no?[[e.no,ex.papers[0].qs[0]]]:ex.papers.flatMap(b=>b.qs).map((a,i)=>[i+1,a]);
  for(const [no,a] of qs)if(a.mark===a.points)r[a.easy?'e':'s']|=1<<no-1;
  if(!e.no&&ex.result&&!game.easy){const g=grade(y,ex.score,ex.max);r.m=Math.max(r.m,g.m);r.b=Math.max(r.b,g.points)}
  all[y.year]=r;storeLocal(key,JSON.stringify(all))
 }
 // 成绩页：标题、分数下面的一行，和两个按钮。
 function report(ex){
  const e=ex.event,y=byYear.get(e.hall);record(ex);
  if(e.no){
   const won=ex.score===ex.max,next=y.ids[e.no];
   return {title:won?t('做出来了！','Solved!'):t('这题先到这里','That’s it for this one'),line:`<p>${esc(titleOf(e))}</p>`,won,
    acts:next?Kit.side('hallBack',t('回到这一届','Back to the year'))+Kit.main(`hallOne:${y.year}:${e.no+1}`,t('下一题','Next problem')):Kit.main('hallBack',t('回到这一届','Back to the year'))}
  }
  if(!ex.result)return null;
  const g=grade(y,ex.score,ex.max),hm=ex.papers.some(b=>b.qs.some(a=>a.mark===a.points));
  if(game.easy)return {title:t(`${y.year} 年做完了`,`${y.year} complete`),line:`<p>${t(`做对 ${bits(entry(y.year).e)} 题。`,`${bits(entry(y.year).e)} solved.`)}</p>`,won:ex.score===ex.max,acts:Kit.main('hallBack',t('挂上墙','Back to the wall'))};
  return {title:g.m?names()[g.m]+t('！','!'):hm?t('荣誉奖','Honourable mention'):t('这一届差一点','Not this time'),won:!!g.m,
   line:`${g.m?medal(g.m):''}<p>${y.max===ex.max?'':t(`折合当年 ${g.points} 分。`,`That is ${g.points} on that year’s scale. `)}${t(`${y.year} 年的线：金 ${y.cuts[0]}，银 ${y.cuts[1]}，铜 ${y.cuts[2]}。`,`Cutoffs in ${y.year}: gold ${y.cuts[0]}, silver ${y.cuts[1]}, bronze ${y.cuts[2]}.`)}</p>`,
   score:ex.score,max:ex.max,acts:Kit.side('hallSit:'+y.year,t('再考一次','Sit it again'))+Kit.main('hallBack',t('回长廊','Back to the wall'))}
 }
 const back=()=>{const e=game?.ex?.event;enter(e?.hall||last);if(e?.no)return open(e.hall)};
 // 存档里带上这份进度，换设备时取两边较好的。
 const packet=()=>book();
 function accept(x){
  if(!x||typeof x!=='object')return;
  const all=book();
  for(const y of IMO_YEARS){const v=x[y.year];if(!v)continue;const r=entry(y.year),full=(1<<y.ids.length)-1,n=(k,top)=>Number.isInteger(v[k])&&v[k]>=0&&v[k]<=top?v[k]:0;
   all[y.year]={m:Math.max(r.m,n('m',3)),b:Math.max(r.b,n('b',y.max)),s:r.s|n('s',full),e:r.e|n('e',full)}}
  storeLocal(key,JSON.stringify(all))
 }
 return {view,enter,open,way,one,sit,report,back,tally,entry,grade,packet,accept,lastYear:()=>last}
})();
