// 新界面（首页、日常、做题、结算）共用的小部件：挂载、图标、进度图形、弹窗。
Object.assign(glyphs,{
 close:'M5 5l14 14M19 5 5 19',more:'M4.9 12h.2M11.9 12h.2M18.9 12h.2',next:'M9 4l8 8-8 8',
 bolt:'M13 2 4 14h7l-1 8 9-12h-7Z',coin:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v10M9 9.5h4.5a2 2 0 0 1 0 4H9',
 download:'M12 3v11M7 10l5 5 5-5M4 20h16',chat:'M3 4h13v9H9l-4 3v-3H3ZM19 9h2v8h-2v3l-4-3h-4',timer:'M12 9v5l3 2M20 14a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM9 2h6M12 2v4',
 bell:'M4 9v6h4l5 4V5L8 9ZM16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12',
 moon:'M20 15A9 9 0 1 1 10 3a7 7 0 0 0 10 12Z',film:'M3 5h18v12H3ZM10 8l5 3-5 3ZM8 21h8',mail:'M3 5h18v14H3Zm0 1 9 7 9-7',
 board:'M3 4h18v12H3ZM8 20l4-4 4 4M7 9h6M7 12h3',flag:'M5 22V3h13l-3 5 3 5H5',redo:'M4 5v6h6M4.5 11a8 8 0 1 1 1 6',full:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',info:'M12 11v6M12 7h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'
});
const Kit=(()=>{
 let live=null;
 const duo=new Set(['plan','story','event','new','year','end']); // 左画面、右操作的页面
 // 每一屏由几个区域组成。只替换内容有变化的区域，页面不会整体重画或跳动。
 function mount(name,regions,reset){
  const parts=Object.entries(regions),keys=parts.map(([k])=>k).join(),cls=`v4 s-${name}${duo.has(name)?' duo':''} ${EN?'latin':'chinese'}`;
  const root=app.querySelector(':scope>.v4');
  if(reset||!root||live?.name!==name||live.keys!==keys){
   const fresh=live?.name!==name,done=fresh?Motion.swap(root,['exam','report'].includes(name)||live?.name==='start'):null;
   app.innerHTML=`<main class="${cls}">${parts.map(([k,h])=>`<div class="r-${k}" data-region="${k}">${h}</div>`).join('')}</main>`;
   live={name,keys,html:new Map(parts)};
   if(reset)window.scrollTo(0,0);
   const now=app.querySelector(':scope>.v4');done?.(now);if(fresh)Motion.countIn(now);
   return
  }
  const held=document.activeElement?.dataset?.act;
  const before=Motion.read(root),arriving=root.classList.contains('arrive');
  root.className=cls+(arriving?' arrive':'');
  for(const [k,h] of parts){
   if(live.html.get(k)===h)continue;
   root.querySelector(`:scope>[data-region="${k}"]`).innerHTML=h;
   live.html.set(k,h)
  }
  Motion.settle(root,before);
  if(held&&!document.activeElement?.dataset?.act)[...root.querySelectorAll('[data-act]')].find(x=>x.dataset.act===held)?.focus({preventScroll:true})
 }
 const region=k=>app.querySelector(`:scope>.v4>[data-region="${k}"]`);
 const touched=(...ks)=>{for(const k of ks)live?.html.delete(k)};

 const num=x=>`<span class="num">${esc(x)}</span>`;
 const live_=(key,x)=>`<span class="num" data-live="${key}" data-value="${x}">${x}</span>`; // 变化时会滚动的数字
 const main=(act,label,off=false,extra='')=>btn(act,label,'mainAct',off,extra);
 const side=(act,label,off=false,extra='')=>btn(act,label,'sideAct',off,extra);
 const icon=(act,glyph,label,extra='')=>btn(act,ic(glyph),'iconAct',false,`aria-label="${esc(label)}" title="${esc(label)}" ${extra}`);
 const item=(act,glyph,label,value='',off=false)=>btn(act,`${ic(glyph)}<span>${label}</span>${value===''?'':`<em>${value}</em>`}`,'rowAct',off);

 // 圆内接多边形：每一步连一条边，走完就闭合。一两步的题改画圆弧。
 function ring(marks,{fresh=-1,label=''}={}){
  const n=Math.max(1,marks.length),c=24,r=20,f=x=>x.toFixed(2);
  const pt=k=>{const a=2*Math.PI*k/n-Math.PI/2;return f(c+r*Math.cos(a))+' '+f(c+r*Math.sin(a))};
  const edge=k=>n===1?`M24 4A20 20 0 1 1 23.99 4`:n===2?`M${pt(k)}A20 20 0 0 1 ${pt(k+1)}`:`M${pt(k)}L${pt(k+1)}`;
  return `<svg class="ring" viewBox="0 0 48 48" role="img" aria-label="${esc(label||marks.filter(Boolean).length+' / '+n)}"><circle cx="24" cy="24" r="20"/>${
   marks.map((m,k)=>m?`<path pathLength="1" class="e-${m}${k===fresh?' fresh':''}" d="${edge(k)}"/>`:'').join('')}${
   n>2?marks.map((m,k)=>`<circle class="dot" r="2.4" cx="${pt(k).split(' ')[0]}" cy="${pt(k).split(' ')[1]}"/>`).join(''):''}</svg>`
 }
 const gains=(d,skip=[])=>Object.entries(d||{}).filter(([k,v])=>v&&!skip.includes(k)&&skillName(k)).map(([k,v])=>`<span class="${v>0?'up':'down'}">${skillName(k)} ${num((v>0?'+':'−')+Math.abs(v))}</span>`).join('');

 function sheet(title,body,foot=''){
  modal.innerHTML=`<div class="v4 dlg${EN?' latin':''}"><header><h2>${esc(title)}</h2>${icon('close','close',t('关闭','Close'))}</header><div class="dlgBody">${body}</div>${foot?`<footer>${foot}</footer>`:''}</div>`;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0
 }
 const confirm=(title,text,act,yes)=>sheet(title,text?`<p>${text}</p>`:'',side('close',t('返回','Back'))+main(act,yes));

 function more(){
  const s=ui==='life'&&game&&!game.lab;
  sheet(t('更多','More'),`<div class="rows">
   ${Shell.has()?Shell.row():''}
   ${item('saves','save',t('存档','Saves'))}
   ${item('legacyBook','star',t('传承','New Game+'),Legacy.points()?num(Legacy.points()):'')}
   ${item('trophies','cup',t('成就','Achievements'))}
   ${item('bank','book',t('题库','Problem library'))}
   ${item('guide','info',t('玩法','How to play'))}
   ${item('trainingGuide','chart',t('成长规则','Skill guide'))}
   ${item('sound','bell',t('声音','Sound'),Sound.on()?t('开','On'):t('关','Off'))}
   ${item('language','lang',t('语言','Language'),t('中文','English'))}
   ${document.documentElement.requestFullscreen&&Shell.kind!=='android'?item('fullscreen','full',document.fullscreenElement?t('退出全屏','Exit full screen'):t('全屏','Full screen')):''}
   ${Shell.has()?'':Shell.row()}
   ${item('about','chat',t('关于与反馈','About and feedback'))}
   ${s?item('home','home',t('回主页','Title screen')):''}</div>`)
 }
 const site='https://github.com/dct-cell/road-to-imo';
 const out=(url,label,glyph='chat')=>`<a class="rowAct" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${ic(glyph)}<span>${label}</span></a>`;
 function about(){
  sheet(t('关于','About'),`<p>${t('走向IMO 是非官方、非商业的教学模拟游戏。','Road to the IMO is an unofficial, non-commercial learning game.')}${Files.web?'':t('所有题目和图片都在这个文件里，断网也能玩。',' Every problem and picture is inside this file, so it works offline.')}</p>
   <p>${esc(countsText())}</p>
   <p>${t('比赛题目的版权归各主办方。如需下架，请在反馈里说明。','Contest problems belong to their organizers. To request a removal, please leave a note through the feedback link.')}</p>
   <div class="rows">${out(site+'/issues/new/choose',t('反馈问题','Send feedback'))}${out(site+'/blob/main/CHANGELOG.md',t('更新记录','What’s new'),'flag')}</div>
   <p>${t('版本','Version')} ${num(VERSION)}</p>`)
 }
 // 带上题号去反馈，方便直接找到是哪道题。
 const flag=m=>out(site+'/issues/new?template=problem.yml&title='+encodeURIComponent('[题目] '+m.id)+'&problem='+encodeURIComponent(m.id+(m.curated?'（'+m.aid.replace('cur-','')+'）':'')+' '+m.series+' '+(m.year||'')),t('这道题有误','Report this problem'));

 // 键盘：数字或字母选项，回车按主按钮。
 document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.isComposing||modal.open||locked||!app.querySelector(':scope>.v4')||
   /INPUT|TEXTAREA|SELECT/.test(e.target?.tagName))return;
  if(e.key==='Enter'){
   if(document.activeElement?.tagName==='BUTTON')return;
   const b=app.querySelector('.mainAct:not(:disabled)');if(b){e.preventDefault();b.click()}
   return
  }
  if(/^[0-9]$/.test(e.key)&&app.querySelector('.keys')){app.querySelector(`.keys [data-act="digit:${e.key}"]:not(:disabled)`)?.click();return}
  if(e.key==='Backspace'){app.querySelector('[data-act="erase"]:not(:disabled)')?.click();return}
  const i=/^[1-9]$/.test(e.key)?e.key-1:/^[a-i]$/i.test(e.key)?e.key.toLowerCase().charCodeAt(0)-97:-1;
  const tile=i<0?null:app.querySelectorAll('[data-pick]')[i];
  if(tile&&!tile.disabled){e.preventDefault();tile.click()}
 });
 return {mount,region,touched,num,live:live_,main,side,icon,item,ring,gains,sheet,confirm,more,about,flag,out}
})();
