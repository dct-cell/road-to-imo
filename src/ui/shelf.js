

function openShelf(){
 if(ui!=='lab'){initSetup(false);initLab();ui='lab'}
 Object.assign(lab,{browse:true,search:{group:'any',grade:'any',source:'any',year:'any',area:'any',topic:'any',band:'any',entry:'any'},pg:0,ability:'balanced'});
 refresh()
}
function filterShelf(skip=null){
 const m=lab.search,any=(k,v)=>skip===k||m[k]==='any'||String(v)===m[k];
 return CATALOG.filter(a=>a.hall!=='quests'&&(any('source',a.series)&&any('year',a.year)||(EXTRA_SLOTS[a.id]||[]).some(([s,q,y])=>any('source',s)&&any('year',y)))&&any('group',a.group)&&any('grade',a.grade)&&any('area',a.sub)&&(m.entry==='synthetic'&&skip!=='entry'?GeoStudy.available(a):any('entry',a.shape||'regular'))&&
   (m.topic==='any'||skip==='topic'||a.tags.includes(m.topic))&&(
     m.band==='any'||skip==='band'||(a.d>0&&m.band==='5+'&&a.d>=5)||(a.d>0&&String(Math.floor(a.d))===m.band)))
}
function changeShelf(k,v){
 if(!lab?.browse)return;
 if(k==='ability'){
  lab.ability=v;refresh(false);return
 }
 if(!Object.hasOwn(lab.search,k))return;
 lab.search[k]=v;
 if(k==='group')Object.assign(lab.search,{grade:'any',year:'any',source:'any',topic:'any',band:'any',area:'any',entry:'any'});
 if(k==='area')lab.search.topic='any';
 if(k==='source')lab.search.year='any';
 lab.pg=0;refresh(false)
}
// 随便来一道：没做过的里面，先给精选题，再给逐题核对过的。
function shelfFresh(list){
 const left=list.filter(x=>!localDeck().has(x.id)),best=left.filter(x=>x.curated&&!x.hall);
 return best.length?best:left.some(x=>x.checked&&!x.filler)?left.filter(x=>x.checked&&!x.filler):left
}
const shelfSize=8;
function shelfSelect(k,label,arr,val=lab.search[k]){
 return field(label,`<select data-shelf="${k}">${arr.map(([id,title])=>`<option value="${esc(id)}" ${String(id)===String(val)?'selected':''}>${esc(title)}</option>`).join('')}</select>`)
}
function abilitySelect(){
 return shelfSelect('ability',t('角色的解题能力','Player readiness'),[
 ['starter',t('尚在入门 · 20','Starting out · 20')],['balanced',t('已有基础 · 60','Practised · 60')],['team',t('训练扎实 · 88','Well trained · 88')]],lab.ability)
}
function shelfControls(){
 const distinct=(k,prop)=>[...new Set(filterShelf(k).flatMap(v=>v[prop]??[]))];
 const any=(l=t('全部','All'))=>[['any',l]];
 let sourceQ=lab.search.year;
 let src=[...new Set(CATALOG.filter(v=>(lab.search.group==='any'||v.group===lab.search.group)&&(lab.search.entry!=='synthetic'||GeoStudy.available(v))).map(v=>v.series))].sort((a,b)=>a.localeCompare(b,'en'));
 let kinds=any().concat([['proof',t('证明题','Proofs')],['short',t('客观题与短答','Short & multiple choice')],['young',t('小学启蒙','Primary')],['written',t('综合卷书面题','Written sections')]]);
 let values=selectedShelfYears();
 if(sourceQ!=='any'&&!values.includes(+sourceQ))values.unshift(+sourceQ);
 let optSet=new Set(filterShelf('topic').flatMap(a=>a.tags));let opts=Object.keys(tagDictionary).filter(k=>lab.search.topic===k||optSet.has(k));
 return `${shelfSelect('group',t('题型','Type'),kinds)}
 ${shelfSelect('area',t('学科','Subject'),any().concat(FIELDS.map(k=>[k,topicName(k)])))}
 ${shelfSelect('source',t('题源','Source'),any().concat(src.map(z=>[z,z==='Road Lab'?t('游戏自编','In-game'):z])))}
 ${lab.search.group==='young'?shelfSelect('grade',t('小学年级','School grade'),any().concat(numbers(6).map(i=>[i+1,gradeName(i+1)]))):shelfSelect('year',t('年份','Year'),any().concat(values.map(z=>[z,z])))}
 ${shelfSelect('topic',t('考点','Topic'),any().concat(opts.map(z=>[z,tagTitle(z)])))}
 ${lab.search.group==='young'?hint(t('先选年级与考点，系统会优先避开最近见过的题型。','Pick a grade and topic. Recent activities appear less often.')):shelfSelect('band',t('证明题难度','Proof difficulty'),any().concat([1,2,3,4].map(k=>[k,`${k}.0–${k}.9 ★`]),[['5+',t('5.0 星及以上','5.0 stars and up')]]))}
 ${shelfSelect('entry',t('起手卡','Starting plans'),any().concat([['synthetic',t('含纯几何路线','With a synthetic route')],['authored',t('专题思路辨析','Strategy choices')],['derived',t('推理起点辨析','Starting claims')],['original',t('原题作答','Contest response')]]))}
 ${abilitySelect()}`
}


// A series, year and problem number can identify multiple actual papers.
// Use the bilingual credit already printed on the card for ambiguous rows.
// Keep just those credits in memory, never a second copy of the lesson bank.
let repeatedCredits;
// Call at the beginning of questionListTitle(m):
// const picked = selectedShelfTitle(m); if (picked) return picked;
// In shelfControls use `let values = selectedShelfYears();` for the year options.
function selectedShelfTitle(m){
 const slots=typeof EXTRA_SLOTS==='undefined'?null:EXTRA_SLOTS[m.id];
 if(!Array.isArray(slots)||!slots.length||m.group==='young')return '';
 const filters=lab?.search||{},src=filters.source??'any',year=String(filters.year??'any');
 const eligible=slots.filter(([s,n,y])=>(src==='any'||src===s)&&(year==='any'||year===String(y)));
 if(!eligible.length)return '';
 let matches=eligible;
 if(src==='any'){
  const primary=eligible.filter(([s,n,y])=>s===m.series&&y===m.year);
  if(primary.length)matches=primary;
  else if(year==='any'||year===String(m.year))return '';
 }
 // Do not conflate AMC spring and fall forms. Both were held in 2021.
 const names={CML1:t('全国高中数学联赛一试','China Math League, Part I'),HK_IMOP:t('香港 IMO 选拔赛初赛','Hong Kong IMO Preliminary'),UK_SMC:t('英国高级数学挑战赛','UK SMC'),SMO:t('新加坡数学奥林匹克公开组第一轮','SMO Open, Round 1')};
 const titles=matches.map(([s,n,y,p])=>{
  let form=String(p||'');
  if(['单卷','Main','AMC 8','Preliminary','Open-R1'].includes(form))form='';
  if(EN)form=form.replace('春季','Spring').replace('秋季','Fall');
  const number=t('第 '+n+' 题','Q'+n);
  return [names[s]||s,y,form,number].filter(Boolean).join(' · ');
 });
 return [...new Set(titles)].join(' / ');
}
function selectedShelfYears(){
 const source=lab?.search?.source??'any',years=new Set();
 for(const q of filterShelf('year')){
   if(q.year&&(source==='any'||source===q.series))years.add(q.year);
   const aliases=typeof EXTRA_SLOTS==='undefined'?[]:EXTRA_SLOTS[q.id]||[];
   for(const [s,n,y] of aliases)if(y&&(source==='any'||source===s))years.add(y);
 }
 return [...years].sort((a,b)=>b-a);
}

function questionListTitle(m){
 const scopedName=ui==='lab'&&lab?.browse&&selectedShelfTitle(m);if(scopedName)return scopedName;
 const key=a=>[a.series,a.group==='young'?a.grade:a.year,a.slot||a.num||''].join('|');
 if(!repeatedCredits){
  const seen=new Set();repeatedCredits=new Set();
  for(const a of CATALOG){const k=key(a);if(seen.has(k))repeatedCredits.add(k);else seen.add(k)}
 }
 if(repeatedCredits.has(key(m))){
  const label=Files.title(m.id)?.[EN?1:0];
  if(typeof label==='string'&&label.trim())return label
 }
 const title=m.group==='young'?gradeName(m.grade)+' · '+(m.original?t('游戏自编','In-game'):m.series):m.series+(m.year?' · '+m.year:'');
 const n=m.slot||m.num;
 return title+(n?' · '+t('第 '+n+' 题','Q'+n):'')
}
// 练习室：左边筛选，右边挑题或组卷。
const Practice={view(){
 const tab=(act,label,on)=>btn(act,label,on?'on':'',false,`aria-pressed="${on}"`);
 const {filters,body,foot}=lab.browse?shelf():labScreen();
 return {top:`${Kit.icon('home','back',t('回主页','Title screen'))}<div class="tabs2">${tab('shelf',t('挑一道题','One problem'),!!lab.browse)}${tab('papers',t('做一张卷','Full paper'),!lab.browse)}</div>`,
  filters:`<details class="filters"${window.innerWidth>820?' open':''}><summary>${t('筛选','Filters')}</summary><div>${filters}</div></details>`,body,foot}
}};
function shelf(){
 const all=filterShelf(),rank=x=>x.curated&&!x.hall?0:x.checked&&!x.filler?1:x.filler?3:2,hits=[0,1,2,3].flatMap(k=>all.filter(x=>rank(x)===k)),n=hits.length,pages=Math.ceil(n/shelfSize),i=lab.pg;
 const items=hits.slice(i*shelfSize,(i+1)*shelfSize).map(a=>{
  const label=a.kind==='p'&&a.d?t('证明题 ','Proof ')+Kit.num(a.d.toFixed(1)+'★'):a.form==='choice'?t('选择题','Multiple choice'):typeName(a.kind);
  return btn('single:'+a.id,`<span><strong>${esc(questionListTitle(a))}</strong><small>${[a.curated&&!a.hall?t('精选','Curated'):a.checked?t('逐题核对','Checked'):'',lab.search.entry==='synthetic'?t('纯几何','Synthetic'):'',label,...a.tags.slice(0,2).map(k=>esc(tagTitle(k)))].filter(Boolean).join('　')}</small></span>${ic('next')}`,'taskRow')
 }).join('');
 return {filters:shelfControls(),
  body:n?`<div class="tasks">${items}</div><div class="pager">${btn('sheetPage:-1',ic('back'),'iconAct',!i,`aria-label="${t('上一页','Previous page')}"`)}<span>${Kit.num(`${i+1} / ${pages}`)}</span>${btn('sheetPage:1',ic('next'),'iconAct',i+1>=pages,`aria-label="${t('下一页','Next page')}"`)}</div>`:`<p>${t('没有符合的题，放宽一个条件试试。','Nothing matches. Loosen a filter.')}</p>`,
  foot:Kit.side('errata:0',t('题目勘误','Errata'))+Kit.main('randomSingle',ic('die')+t('随便来一道','Surprise me'),!n)}
}


async function playSingle(id){
 if(!lab?.browse)return;
 const m=registry.get(id);if(!m)return;
 const ability=lab.ability;
 const g=m.group==='young'?m.grade:Math.min(12,Math.max(9,m.min||9));
 const pr=makeProfile({...setup,easy:Easy.pref(),id:'CHN',grade:1,stats:{},talents:Object.fromEntries(families.map(k=>[k,3]))});pr.grade=g;pr.age=Growth.age(g);pr.term=1;pr.lab=true;
 game=pr;
 const evt={n:'选题练习',enName:'Single problem',revisit:id,drill:true,practice:true,m:1,papers:[m.kind==='p'?'60|1p7':'15|1q1'],level:m.level};
 try{
  const ex=rollPaper(pr,evt,parseInt(id.slice(0,7),16),[]),a=ex.papers[0].qs[0];
  a.roll.match='single';
  let score={starter:20,balanced:60,team:88}[ability]||60;
  a.lens={score,correct:score<50?1:score<72?2:3,slots:score<50?7:5,costFactor:+(1.3-score*.006).toFixed(2),lucky:false};
  ex.train=true;ex.single=true;
  await beginPaper(evt,{preview:ex})
 }catch(e){game=null;ui='lab';throw e}
}
