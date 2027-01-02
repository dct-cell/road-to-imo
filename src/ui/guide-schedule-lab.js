// 各队实力、赛历、能力，和练习室的组卷。
function tiers(){
 pop(t('代表队实力参考','Team strength'),`<p>${t('按 2024、2025、2026 三届 IMO 团体排名的中位数分档。第一档为前 2 名，第二档为 3–10 名，第三档为 11–30 名，第四档为 31–60 名，第五档为 61 名及以后。俄罗斯缺两届排名，本局用第二档模拟。入队难度还要看当地选拔和对手。','Tiers reflect the median team rank at the 2024, 2025 and 2026 IMOs. The bands are 1–2, 3–10, 11–30, 31–60 and 61 or lower. Russia lacks two results and is placed in Tier II for this game. Domestic competition and selection rules also matter.')}</p>
 <div class="links mt">${[2024,2025,2026].map(y=>link(String(y),'https://www.imo-official.org/results/team/year/'+y+'/')).join('　')}</div>${rule}
 ${regionOrder.map(id=>btw(`<b>${tierName(byId(id).tier)} · ${esc(R(byId(id).name))}</b>`,`<span>${RANKS[id].map(x=>x||'—').join(' / ')}</span>`)).join('')}`)
}

function eventList(es,cut=false){
 return es.map(e=>`<div class="tl ${e.status?'past':''}"><div class="date">${monthName(e.m)}</div><div><b>${esc(titleOf(e))}</b>${row(tag(eLabel(e),'gray')+(e.sim?tag(t('含模拟','Simulation'),'warn'):'')+(e.papers.length?tag(`${totalQs(e)} ${t('题',totalQs(e)===1?'problem':'problems')}`):''))}<p class="small mt">${esc(formatDescription(e))}</p>
 ${cut?'':paperRows(e)}</div></div>`).join('')
}
function schedule(){
 let c=ui==='life'?game:ui==='lab'?lab:setup,r=byId(c.id),x=seasonInfo(c);
 let sources=[...r.sources,...(c.id==='CHN'?chinaExtras(c.prov,11,c.girl).sources:[])];
 sources.push([t('IMO 竞赛规则','IMO regulations'),'https://www.imo-official.org/assets/documents/imo-general-regulations.pdf']);
 if(c.id==='USA'&&c.girl)sources.push([t('MPfG 申请','MPfG application'),'https://mathprize.atfoundation.org/apply'],[t('MPfG 奖项','MPfG prizes'),'https://mathprize.atfoundation.org/experience/prizes']);
 const labels=new Map([['',t('项目官网','Host site')]]);
 pop(t('生涯赛历','Career calendar'),`<h3>${esc(hereName(c))}</h3><p class="mt">${esc(EN?x.enReason:x.reason)}</p>
 <p>${esc(R(r.env))}</p>
 ${note(t('日期和题数按公开赛季与教学模拟编排。跨年比赛按首次报名年级展示，地区邀请不表示自动取得参赛资格。','The calendar combines published seasons and simulations. Multi-year paths appear under the grade when a cycle opens. Regional invitations are conditional.'))}
 ${numbers(12).filter(i=>i+1>=(ui==='new'?c.grade:ui==='life'&&!c.lab?Math.min(c.grade,...c.agenda.map(e=>e.openGrade)):1)).map(i=>{
 let y=i+1,es=buildSchedule({...c,grade:y});
 return `<details ${y===c.grade?'open':''}><summary>${gradeName(y)} · ${t('约 '+Growth.age(y)+' 岁',`Age ${Growth.age(y)}`)}　${es.length} ${t('项','events')}</summary>${es.length?eventList(es):hint(t('本学年不接受新报名。已有资格可继续上一届选拔。','No new intake this year. Previous qualifiers can continue their earlier cycle.'))}</details>`
 }).join('')}${rule}<div class="links">${sources.map(([n,u],i)=>link(R(n)||(EN?'Reference '+(i+1):n),u)).join('　')}</div>`)
}
function viewAbilities(){
 let p=game;
 pop(t('能力与天赋','Skills and talents'),`<h3>${esc(displayName(p))} · ${gradeName(p.grade)}</h3>
 ${[...FIELDS,'logic','focus','creativity','writing','memory','speed','confidence','bond'].map(k=>`<div class="meter">${btw(skillName(k),`<b>${p[k]} / 100</b>`)}${progress(p[k],k)}</div>`).join('')}
 ${Theatre.bonusList(p)}${Legacy.summary(p)?note(t('本局传承 · ','Active skills · ')+Legacy.summary(p),'mint'):''}${rule}${families.map(k=>btw(L(Growth.talents[k]),`<b>${p.talents[k]}/5</b>`)).join('')}`)
}

const pracEvents=c=>{
  let list=buildSchedule(c).filter(e=>e.papers.length);
  if(c.id==='BRA'&&typeof brazilPracticeSchedule==='function'&&(c.grade===6||c.grade===12)){
   for(let e of brazilPracticeSchedule(c)||[])if(e.papers?.length&&!list.some(t=>t.n===e.n))list.push(e);
  }
  return list
 };
function initLab(){
 const c=setup??{id:'CHN',prov:'浙江',girl:true,jr:false};
 let g=Math.max(10,seasonInfo(c).firstGrade);g=Math.min(g,seasonInfo(c).lastGrade);
 lab={id:c.id,prov:c.prov,girl:c.girl,jr:c.jr,grade:g,index:0,mode:'coach',easy:Easy.pref(),preview:null,source:null};
 initLabEvents()
}
function initLabEvents(){
 lab.preview=null;lab.events=pracEvents(lab);
 lab.index=Math.max(0,lab.events.findIndex(e=>!e.side))
}
function labProfile(){
 let p=makeProfile({...lab,easy:!!lab.easy,grade:1,talents:{insight:3,focus:3,creativity:3,wealth:3,luck:3},school:1,subject:'A',hero:draftHero(lab.girl)});
 p.lab=true;delete p.preview;delete p.events;
 for(let j=1;j<lab.grade;j++){
  for(let k of FIELDS)Growth.train(p,'study',k);
  for(let k of FIELDS)Growth.train(p,'peer',k);
  Growth.year(p)
 }
 p.grade=lab.grade;p.age=Growth.age(lab.grade);p.term=1;return p
}
// Keep complete draws separate from the career save and from localDeck, which
// tracks attempted problems. A two-day event counts as one draw.
const labPaperHistory=(()=>{
 const limit=7,fallback=new Map();
 function read(c,e){
  const pr=seatProfile(c,e,0,0);
  const group=pr.division?'level'+pr.division:'grade'+c.grade;
  const key=STORE+':lab-papers:'+INFO.fp+':'+JSON.stringify([c.id,e.schoolKey||e.n,pr.code,group,e.papers]);
  const size=totalQs(e),oldSize=sum(e.papers,s=>parsePaper(s).items.length);
  let draws=fallback.get(key);
  if(!draws){
   try{draws=JSON.parse(readLocal(key)||readLocal(key.replace(':lab-papers:'+INFO.fp+':',':lab-papers:4b76bdab245c:'))||readLocal(key.replace(':lab-papers:'+INFO.fp+':',':lab-papers:fcc1e3b53d83:'))||(INFO.bridge&&readLocal(key.replace(':lab-papers:'+INFO.fp+':',':lab-papers:'+INFO.bridge+':')))||'[]')}catch{draws=[]}
  }
  const valid=Array.isArray(draws)?draws.slice(-limit).filter(ids=>
    Array.isArray(ids)&&(ids.length===size||ids.length===oldSize)&&ids.every(id=>typeof id==='string'&&registry.has(id))&&new Set(ids).size===ids.length
  ):[];
  return {key,draws:valid}
 }
 function remember({key,draws},exam){
  const ids=exam.papers.flatMap(b=>b.qs.map(q=>q.id));
  const next=[...draws,ids].slice(-limit);
  if(storeLocal(key,JSON.stringify(next)))fallback.delete(key);
  else fallback.set(key,next)
 }
 return {read,remember}
})();
function shuffleLab(){
 const e=lab.events[lab.index];
 if(!e)return;
 const p=labProfile(),seed=randi(2147483647),recent=labPaperHistory.read(lab,e);
 // Recent papers get first priority. pickSeat still prefers unseen questions
 // from localDeck, and reserveDiagrams penalises older images without
 // eliminating them from the limited supply for future papers.
 const draft=rollPaper(p,{...e,openGrade:lab.grade,seed},seed,recent.draws.flat());
 draft.train=lab.mode==='coach';
 labPaperHistory.remember(recent,draft);
 lab.preview=draft;refresh(false)
}
function labScreen(){
 const es=lab.events,e=es[lab.index],c=lab,preview=lab.preview;
 const names={'COMC 加拿大公开赛':'COMC','全国高中数学联赛':'China HS League'};
 const filters=`${field(t('国家 / 地区','Country / region'),select('id',listOfPlaces(),c.id))}${field(t('年级','Grade'),select('grade',Object.fromEntries(numbers(12).map(i=>[i+1,gradeName(i+1)])),c.grade))}
 ${c.id==='CHN'?field(t('赛区','Province'),select('prov',provinceNames(),c.prov)):''}${field(t('组别','Division'),select('girl',{1:t('女生','Girl'),0:t('男生','Boy')},+c.girl))}
 ${c.id==='JPN'&&c.grade<=9?field(t('预选赛','Qualifier'),select('jr',{0:'JMO',1:'JJMO'},+c.jr)):''}
 ${field(t('作答方式','How you answer'),select('easy',{0:t('标准，写出每一步','Standard, every step'),1:t('简单，只选方法','Easy, just the method')},+!!lab.easy))}
 ${field(t('批改','Feedback'),select('mode',{coach:t('边做边讲','As you go'),exam:t('交卷后再讲','After submission')},lab.mode))}`;
 const body=!es.length?`<p>${t('这个年级没有考试，换一个年级试试。','No contest at this grade. Try another.')}</p>`:
 `${field(t('考试','Contest'),select('index',es.map(z=>monthName(z.m)+'　'+(EN?names[z.n]||titleOf(z):titleOf(z))),lab.index))}
 <h2>${esc(titleOf(e))}</h2>${paperRows(e)}
 <details><summary>${t('考试说明','About this contest')}</summary><p>${esc(formatDescription(e))}</p>${planExplanation(e)}${scopePanel(c,e)}</details>
 ${preview?`<details><summary>${t('看看抽到了什么','See what you drew')}</summary>${preview.papers.map((b,i)=>b.qs.map((a,j)=>{const m=currentMeta(a);return `<div class="pairRow"><span>${preview.papers.length>1?`${i+1}–${j+1}`:j+1}　${topicName(classKey(m))}</span><small>${esc(m.series)} ${m.year||''}</small></div>`}).join('')).join('')}</details>`:''}`;
 return {filters,body,foot:preview?Kit.side('drawLab',ic('die')+t('换一套','Draw again'))+Kit.main('startLab',t('开始','Start')):Kit.main('drawLab',t('抽一套卷子','Draw a paper'),!e)}
}
