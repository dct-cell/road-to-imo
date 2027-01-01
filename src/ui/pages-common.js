

function countsText(){
 const s=INFO.categories;return t(`${(s.proof||0).toLocaleString('en-US')} 道证明题、${(s.short||0).toLocaleString('en-US')} 道客观题和 ${(s.young||0).toLocaleString('en-US')} 道小学题，另有 ${s.written||0} 道混合卷书面题。`,`A pool of ${(s.proof||0).toLocaleString('en-US')} proofs, ${(s.short||0).toLocaleString('en-US')} short-answer problems and ${(s.young||0).toLocaleString('en-US')} primary exercises, plus ${s.written||0} written-section problems.`)
}
const regionOrder='CHN USA KOR JPN SGP IND VNM GBR RUS HKG CAN IRN FRA AUS BRA ROU NZL IRL ZAF FIN'.split(' ');
const listOfPlaces=()=>Object.fromEntries(regionOrder.map(k=>[k,R(byId(k).name)]));
const provinceNames=()=>Object.fromEntries(Object.keys(PROV).map(s=>[s,R(s)]));
function pickSetupProfile(){return Legacy.bonus(Cast.init({...setup,...Growth.initial(setup.talents,setup.school,setup.grade,setup.prep,true,Cast.index(setup)),term:1}))}

function entryWindow(c){
 const info=seasonInfo(c);
 const first=Math.max(info.firstGrade,c.grade);
 const count=Math.max(0,info.lastGrade-first+1);
 const next=buildSchedule(c)[0];
 const status=count===0?t(`本地区最后一次报名在${gradeName(info.lastGrade)}。现在开局只能训练，无法进入国家队选拔。`,`The last intake here is ${gradeName(info.lastGrade)}. A career this late has training only, with no team selection.`):
 c.grade<info.firstGrade?t(`最早从${gradeName(first)}参加国家队选拔，共有 ${count} 届机会。`,`Your first eligible year is ${gradeName(first)}. You can enter ${count} selection cycles.`):
 count===1?t('本学年是最后一次新报名机会。','This is your last chance to enter a selection cycle.'):
 t(`本学年可报名，含本届还有 ${count} 届选拔。`,`You can enter this year, with ${count} possible cycles including this one.`);
 return {...info,first,count,status,next}
}
const stat=(k,v)=>`<div class="stat"><small>${k}</small><b>${v}</b></div>`;
const showDelta=(d={})=>`<div class="row changes">${Object.entries(d||{}).filter(([k,v])=>v&&skillName(k)).map(([k,v])=>tag(skillName(k)+' '+(v>0?'+':'')+v,v>0?'ok':'warn')).join('')}</div>`;



function journal(logs){
 return logs.map(log=>`<div class="tl"><div class="date">${gradeName(log.grade)}</div><div class="mat">${esc(L(log.msg))}${showDelta(log.delta)}</div></div>`).join('')
}


const ratioTable=ar=>ar.length?ar.map(a=>`<div class="btw scoreline"><div><b>${esc(L(a.name))}</b>${hint(`${gradeName(a.grade)} · ${resultName(a.status)}`)}${a.homeBonus==null?'':hint(esc(HomeCourt.line(a)))}</div><div><strong>${a.score}/${a.max}</strong> · ${a.pct}%</div></div>`).join(''):hint(t('还没有已提交的试卷。','No papers submitted yet.'));
const paperRows=e=>`<div class="papers">${eventPlan(e).map((b,i)=>`<div><strong>${t(`第 ${i+1} 卷`,`Paper ${i+1}`)}</strong><span>${paperQuestionKinds(e,i,b)}</span><em>${Kit.num(b.mins)} ${t('分钟','min')}</em></div>`).join('')}</div>`;
function scopePanel(c,e){
 let opts=new Map();
 eventPlan(e).forEach((s,p)=>s.items.forEach(b=>{
  let sc=scopeAt(c,e,p,b.seat);
  if(!opts.has(sc.zh))opts.set(sc.zh,sc)
 }));
 return [...opts.values()].map((sc,j)=>`<div class="syll"><b>${opts.size>1?t('范围 '+(j+1),'Scope '+(j+1)):t('本场考点','Syllabus')}</b>
 <p>${esc(L(sc))}</p>
 <details><summary>${t('允许的知识点','Allowed topics')}</summary>${row(sc.allow.map(k=>tag(tagTitle(k),'gray')).join(''))}</details>
 ${sc.source?link(t('范围参考','Source'),sc.source):''}
 ${sc.sim?tag(t('教学模拟范围','Simulated scope'),'warn'):''}</div>`).join('')
}
