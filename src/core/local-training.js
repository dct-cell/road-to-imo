

const locationLabels=()=>[t('常用训练点附近','Near a training center'),t('需要同城通勤','Local commute'),t('跨城或远程为主','Travel or remote study')];
const areaIndex=p=>p?.id==='CHN'?p.prov:p?.id;
const readArea=p=>ACADEMY.local[areaIndex(p)];
function programsFor(p){
 const main=readArea(p)?.items||[],wider=p.id==='CHN'?ACADEMY.local.CHN?.items||[]:[];
 return [...main,...wider]
}
const gradeStage=g=>g<=3?0:g<=6?1:g<=9?2:3;
const conditionLabel=level=>[t('各自练习','Mostly solo'),t('偶尔约题','Occasional meetups'),t('固定互评','Regular peer review'),t('每周研讨','Weekly seminar')][level];
function regionalAccess(p) {
 const list=programsFor(p),area=readArea(p)?.items||[];
 const publicStudy=area.some(v=>v.access==='open'&&v.mode!=='onsite');
 const visits=area.some(v=>v.mode!=='online'&&['open','register'].includes(v.access));
 const outreach=area.some(v=>v.kind==='circle'||v.kind==='teacher');
 const oneToOne=area.some(v=>['letter','coach'].includes(v.skill)&&!['elite','teacher'].includes(v.access));
 const pathways=area.some(v=>['selection','elite'].includes(v.access));
 let range=0,concentration=0,campus=0;
 const cmo=p.id==='CHN'?ACADEMY.cmo[p.prov]:null;
 if(cmo){
  const schools=sum(cmo,x=>x.sites)/cmo.length,students=sum(cmo,x=>x.n)/cmo.length;
  concentration=sum(cmo,x=>x.top)/sum(cmo,x=>x.n);
  // Historical school representation is an imperfect proxy for access.
  // Vary the network and the spread, never a player's talent or ceiling.
  const wide=clamp((Math.log2(1+schools)-1.25)/2.68,0,1);
  const size=clamp((Math.log2(students)-3)/2.9,0,1);
  range=(wide-.58)*20+(size-.48)*13;
  campus=(p.school===2?10:0)*concentration;
  if(p.school!==2)range-=7*Math.max(0,concentration-.35);
 }else{
   // Invitations favor established teams. Open circles help self-starters.
   range=(visits?3:0)+(outreach?2:0)+(publicStudy?1:0)-3;
   campus=(pathways&&p.school===2?4:0)+(oneToOne?2:0)
 }
 return {range,campus,concentration,visits,outreach,publicStudy,oneToOne,pathways}
}
function trainingConditions(p){
 const grade=p.grade||1,stage=gradeStage(grade),school=p.school||0,travel=p.distance??1;
 const pop=regionalAccess(p),profile=seedRand(((p.sid||314159)^((stage+27)*196613))|0);
 const season=seedRand(((p.sid||314159)^((grade+9)*76211))|0);
 let center=pop.range+pop.campus+[4,0,-7][travel];
 const base=50+center+[-11,0,12][school];
 const rare=profile()<clamp(.072+center*.0017,.03,.12);
 // Independent coach and cohort draws give each grade a new local mix.
 const potential=base+(profile()+profile()-1)*32+(season()-.5)*8;
 const guest=63+profile()*25;
 const quality=clamp(Math.round(rare?Math.max(potential,guest):potential),13,96);
 const special=FIELDS[Math.floor(profile()*4)];
 const variations=Object.fromEntries(FIELDS.map(k=>[k,k===special?.5:-.18+.3*profile()]));
 const enabled=programsFor(p).some(v=>v.kind==='teacher'||v.access==='teacher');
 const education=enabled&&p.school>0&&grade>=7&&profile()<.56;
 const peersAdded=Math.min(6,Math.floor((p.sessions?.peer||0)/2));
 const yearDraw=season(),exception=yearDraw<.055;
 const mix=clamp(Math.round((exception?Math.max(64,base):base)+(profile()-.5)*27+(season()-.5)*39+peersAdded*2.25),6,98);
 const self=school===0;
 const peers=clamp(Math.round(((mix-23)/7+[0,1,4][school])*(stage===0?.46:stage===1?.7:1)),0,19);
 const strong=peers?clamp(Math.floor((peers+1)*Math.max(0,(mix-35)/170)+(season()>.87?1:0)),0,peers):0;
 const atmosphere=peers===0?0:mix>=70&&peers>=5?3:mix>=48&&peers>=3?2:1;
 const feedback=clamp(Math.floor((quality-22)/23)+(education?1:0)+(rare?1:0),0,4);
 const cap=Object.fromEntries(FIELDS.map(k=>[k,dec(clamp(.74+stage*.29+quality*(.014+stage*.0095)+variations[k]+(education?.25:0),1,7))]));
 const cohort=grade>=7&&strong>0&&(exception||season()<.24);
 return {grade,stage,school,travel,quality,special,atmosphere,peers,strong,feedback,cap,rare,education,pop,cohort}
}
const eventData=(p,k)=>p.stats?.[k]||0;
function countEvent(p,k){
 let z=p.stats??={};z[k]=(z[k]||0)+1;
 return z[k]
}
function termKey(p,stem){return stem+'G'+p.grade+'T'+p.term}
function localPracticeAdjustment(p,act,sub,effect){
 if(!p?.id||!p.sid||p.lab||!Number.isInteger(p.grade))return;
 const w=trainingConditions(p);
 if(act==='peer'){
  effect[sub]=Math.max(1,effect[sub]+[-1,0,1,1][w.atmosphere]);
  if(w.atmosphere>1)effect.writing++;
  if(w.cohort||w.strong>0&&w.atmosphere===3)effect.creativity++;
  if(!w.peers)effect.energy-=2
 }
 if(act==='mock'){
  effect[sub]=Math.max(1,effect[sub]+(w.cap[sub]>=2+p.grade*.185?1:0));
  if(w.strong&&w.atmosphere>=2)effect.focus++;
  if(w.atmosphere===3)effect.speed++;
 }
}


const courseLabels=()=>({
 faculty:t('名师专题','Guest sessions'),camp:t('训练营','Camp'),circle:t('校际活动','Math circle'),class:t('系统课程','Course'),archive:t('公开材料','Resources'),teacher:t('教师研修','Coach training')
});
const modeLabels=()=>({online:t('线上','Online'),onsite:t('线下','In person'),mixed:t('线上与线下','Hybrid')});
const gateLabels=()=>({
 open:t('公开学习','Open'),register:t('报名或申请','Registration'),school:t('学校组织','School entry'),
 selection:t('经选拔','Selective'),elite:t('代表队或候选人','Team or squad'),teacher:t('面向教师','Teachers only')
});
function coachTarget(p,k){
 const level=Growth.skill(p,k,'p');
 return dec(Math.max(1,Math.min(7,.55+.032*level+.118*p.grade)))
}
function localOffer(p,w=trainingConditions(p)){
 const k=p.subject,limit=w.cap[k];
 const suited=limit>=coachTarget(p,k);
 const n=eventData(p,termKey(p,'desk'));
 const nmax=w.feedback===0?0:w.feedback>=3?2:1;
 const effect={energy:-7,[k]:suited?3+(w.special===k):1,writing:suited?2:1,logic:suited?1:0};
 const off=!nmax?t('本学段没有固定面批','No coaching appointments this term'):n>=nmax?t('本段面批已用完','Used for this term'):'';
 return {effect:Growth.scalePractice(p,k,effect),reason:off,suited,nmax,n,left:nmax-n}
}
// Only link resource cards that represent a specific event on this route.
// The calendar owns qualification. Reading the resource panel never advances it.
const trainingCalendarRules=Object.freeze({
 'f08f7cffd02':['USA','MOP 暑期训练营',['USAJMO / USAMO'],'通过 USAJMO / USAMO 获得 MOP 邀请','a MOP invitation through USAJMO / USAMO'],
 '268e617b753':['CHN','国家集训队第一阶段',['CMO 冬令营'],'从 CMO 冬令营晋级国家集训队第一阶段','qualification through the CMO for squad training stage 1'],
 'edfae9ea17d':['GBR','英匈联合冬令营',['英国数学奥林匹克 BMO1'],'BMO1 成绩达到英匈冬令营邀请线','a BMO1 score meeting the UK–Hungary camp cutoff'],
 '870cbf7d0d3':['GBR','剑桥春营 · 前两场选拔',['英国数学奥林匹克 BMO2'],'通过 BMO2 获得剑桥春营邀请','a Cambridge spring camp invitation through BMO2'],
 '5a43b95259f':['BRA','巴西奥林匹克周',['OBM 巴西数学奥林匹克'],'通过 OBM 获得奥林匹克周邀请','an Olympiad Week invitation through OBM'],
 'acab4319deb':['SGP','国家训练组',['SMO 公开组第二轮'],'通过 SMO 公开组第二轮进入国家训练组','qualification through SMO Open round 2 for the national training group'],
 'f93bcdc4968':['NZL','一月住宿训练营',['NZMO 第二轮'],'通过 NZMO 第二轮获得一月营邀请','a January camp invitation through NZMO round 2'],
 '2df3fdeaf65':['AUS','秋季卓越训练营',[],'等到赛历发出秋季卓越营邀请','an invitation to the Autumn School of Excellence'],
 '9a552742093':['IND','IMOTC 国家队选拔营',['INMO 印度全国数学奥赛'],'通过同届 INMO 获得 IMOTC 邀请','an IMOTC invitation through the corresponding INMO'],
 'f8cff15b1cc':['JPN','日本代表选拔合宿',['JMO 本选','JJMO 少年组本选'],'通过 JMO 或 JJMO 本选获得合宿邀请','a selection camp invitation through the JMO or JJMO final']
});
function trainingCalendarGate(p,rule){
 const [,event,via,zh,en]=rule;
 const agenda=p.agenda||[];
 // IMOTC falls in the school year AFTER its INMO. Other listed events
 // happen in their opening year. Never borrow an invitation from another cycle.
 const slot=agenda.find(e=>e.n===event&&
  (e.when!=null?Math.ceil(e.when/12):e.openGrade)===p.grade);
 if(!slot)return t('本学年游戏赛历中没有“'+event+'”','No matching event on this school year’s in-game calendar');
 // A completed trial proves admission even if its score ended the run.
 if(slot.side==='camp'?slot.status==='camp':['next','cut','team'].includes(slot.status))return '';
 const cohort=p.cohorts?.[slot.coh];
 const active=!slot.status&&!cohort?.out&&(!p.cup||p.cup===slot.coh)&&
  (!slot.min||cohort?.last>=slot.min);
 // Australia's preceding Summer exam is optional. Its camp is invited
 // directly by the game when it becomes the next event, not by a pass score.
 const qualified=via.length?agenda.some(e=>e.openGrade===slot.openGrade&&e.coh===slot.coh&&
  via.includes(e.n)&&e.status==='next'):agenda[p.pos]===slot;
 if(active&&qualified)return '';
 const cutoff=slot.min?' ('+slot.min+'%)':'';
 return t('本学年游戏赛历要求'+zh+cutoff,'This school year’s game calendar requires '+en+cutoff);
}
// January camp follows the same admission year as the NZMO calendar.
function trainingMinGrade(p,c){
 return p.id==='NZL'&&c.ref==='f93bcdc4968'?seasonInfo(p).firstGrade:c.min
}
function nzMidyearCampGate(p){
 if(!p.girl)return t('该营面向女生与非二元性别学生','This camp is for female and non-binary students');
 // The midyear programme is not January team selection. The game uses
 // participation in both rounds of the preceding NZMO as its invitation rule.
 const prior=p.grade-1;
 const dates=(p.agenda||[]).filter(e=>e.openGrade===prior&&e.coh===prior);
 const first=dates.some(e=>e.n==='NZMO 首轮居家卷'&&e.status==='next');
 const second=dates.some(e=>e.n==='NZMO 第二轮'&&(e.status==='next'||e.status==='cut'));
 return first&&second?'':t('本局需要上学年两轮 NZMO 的成绩','You need both NZMO results from last school year')
}
function accessTo(p,c,method=''){
 const min=trainingMinGrade(p,c),key='course'+c.ref+'G'+p.grade;
 const remote=c.mode==='online'||c.mode==='mixed'&&method!=='visit';
 const travel=remote?0:[0,1,2][p.distance??1];
 const coaching=p.school===2;
 const scores=(p.record||[]).filter(r=>r.grade>=p.grade-1);
 const advanced=scores.some(r=>['next','team','weighted','egmo','direct'].includes(r.status));
 const elite=scores.filter(r=>['next','team','weighted','direct'].includes(r.status)).length>=2||p.cup||p.wins?.includes('EGMO')||scores.some(r=>r.status==='direct');
 let gate='';
 if(c.kind==='teacher'||c.access==='teacher')gate=t('仅供教练进修','Training for teachers');
 else if(p.grade<min)gate=t(`到${gradeName(min)}再看`,`Available from Grade ${min}`);
 else if(p.grade>c.max)gate=t('已过模拟年级','Above the simulated grade range');
 else if(c.subjects?.length&&!c.subjects.includes(p.subject))gate=t('请切换至','Switch to ')+c.subjects.map(topicName).join(' / ');
 else if(eventData(p,key))gate=t('本学年已体验','Attended this year');
 else if(c.term&&c.term!==(p.term||1))gate=t(`第 ${c.term} 学段开放`,`Opens in Term ${c.term}`);
 else if(c.access==='school'&&p.school===0&&!advanced)gate=t('需社团、校队或近期晋级','Circle, team or recent qualification required');
 else if(p.id==='NZL'&&c.ref==='2bd5ddad5a3')gate=nzMidyearCampGate(p);
 else if(trainingCalendarRules[c.ref]&&trainingCalendarRules[c.ref][0]===p.id)gate=trainingCalendarGate(p,trainingCalendarRules[c.ref]);
 else if(c.access==='selection'&&!advanced)gate=t('需本学年或上学年晋级记录','Qualify in this or the preceding year');
 else if(c.access==='elite'&&!elite)gate=t('需两次晋级、直通或入选代表队','Two qualifying results, a direct place or team selection required');
 const cost=Math.max(0,travel-(coaching&&p.grade>=7?1:0))+(c.access==='register'?1:0);
 const k=p.subject,buff=c.access==='elite'?3:c.access==='selection'?2:c.access==='school'?1:0;
 const effect={...(cost?{cash:-cost}:{}),energy:-(remote?7:10+travel*3)+(p.talents.focus-3),[k]:2+buff+(c.kind==='camp'?1:0)};
 const skills={
  study:{logic:2,memory:1},peer:{bond:5,writing:1,creativity:1},mock:{focus:2,speed:2},
  video:{memory:2,creativity:1},online:{focus:2,creativity:2},letter:{writing:3,logic:1},coach:{writing:2,logic:2}
 };
 Object.assign(effect,skills[c.skill]);
 if(!remote)effect.bond=(effect.bond||0)+2;
 if(c.kind==='camp'){effect.energy-=3;effect.creativity=(effect.creativity||0)+1}
 if(!gate&&p.cash<cost)gate=t('预算不够','Not enough credits');
 if(!gate&&p.energy+effect.energy<0)gate=t('精力不足','Rest first');
 return {key,gate,effect:Growth.scalePractice(p,k,effect),remote,cost}
}
function schoolAction(id,mode){
 const p=game;
 if(p?.phase!=='plan'||p.lab||p.pending||p.left<1)return;
 let title,detail,skill,effect;
 if(id==='mentor'){
  const off=localOffer(p);
  if(off.reason||p.energy+off.effect.energy<0)return;
  effect=off.effect;skill='letter';countEvent(p,termKey(p,'desk'));
  title=pair('校内面批','One-to-one feedback');
  detail=onBoth(()=>off.suited?t(`${L(p.coach)}逐行批改了你的${topicName(p.subject)}证明，让你重写跳步的地方。`,`${L(p.coach)} read through your ${topicName(p.subject).toLowerCase()} proof and asked you to fill in a missing step.`):t('这题难度超过校内教练平时带的范围。你们先核对基本步骤，最难的部分留到交流课。','You and your coach checked the basics and set aside the hardest step for a group session.'))
 }else{
  const c=programsFor(p).find(x=>x.ref===id);if(!c)return;
  const z=accessTo(p,c,mode);if(z.gate)return;
  countEvent(p,z.key);effect=z.effect;skill=c.skill;
  title=onBoth(()=>t('模拟训练 · ','Simulated training · ')+L(c.title));
  detail=onBoth(()=>t(`你${z.remote?'在线':'到场'}完成了一次${topicName(p.subject)}训练。${z.remote?'省下的路程用来重看笔记。':'散场前，你和新认识的队友交换了笔记。'}`,`You worked on ${topicName(p.subject).toLowerCase()} ${z.remote?'online':'in person'}. ${z.remote?'With no journey home, you had time to go over your notes.':'You exchanged notes with a new training partner.'}`))
 }
 cancelAI();p.aiMessage=null;
 trainMemory(p,skill);p.left--;
 p.showDelta=Growth.apply(p,effect);p.lastAction=skill;
 p.banner=onBoth(()=>L(title)+'　'+L(detail));logPair(p.banner,p.showDelta);refresh(false)
}


function mentorCard(p,config=false){
 let w=trainingConditions(p),k=p.subject||'A',off=localOffer(p,w);
 const keyName=p.coach?esc(L(p.coach)):t('预计校内指导','Coach profile');
 const left=Math.min(off.left,p.left??off.left),reviews=Math.max(0,w.feedback*3-eventData(p,termKey(p,'review')));
 const next=off.reason||(!left?t('本学段已无训练时段','No training slots left this term'):p.energy<-off.effect.energy?t('精力不足，请先休息','Rest before meeting the coach'):t('本学段还可预约 '+left+' 次面批',left+' coaching session'+(left===1?'':'s')+' left this term'));
 return panel(head(t('身边的训练条件','Your training group'),btn('resourcesMap',t('查看本地资源','Local resources')+' ↗','flat mini'))+
 `<div class="row mt">${tag(conditionLabel(w.atmosphere),'ok')}${tag(locationLabels()[w.travel],'gray')}${w.cohort?tag(t('同届强手','Strong cohort'),'warn'):''}${w.rare?tag(t('好老师','Mentor year'),'warn'):''}</div>
 <div class="schoolMetrics">
  <div><small>${t('固定练题伙伴','Practice partners')}</small><strong>${w.peers}</strong></div>
  <div><small>${t('高水平同伴','Advanced peers')}</small><strong>${w.strong}</strong></div>
  <div><small>${t('错题月批改额度','Reviews per month')}</small><strong>${w.feedback}</strong></div>
 </div><div class="mentorLine"><b>${keyName}</b><span>${t('擅长','Specialty · ')}${topicName(w.special)}</span></div>
 <div class="coachBands">${FIELDS.map(f=>`<span class="${k===f?'em':''}">${topicName(f)}<br><b>${w.cap[f].toFixed(1)} ★</b></span>`).join('')}</div>`+
 hint(t('星级为本局教练各科能稳定讲到的难度。入学环境与同伴均为模拟。','The stars show how difficult a problem your coach can usually explain in each subject. Your coach and group are fictional.'))+
 (config?'':`<div class="mt">${btw(`<small>${esc(next)}</small>`,btn('schoolAction:mentor',t('约面批','Meet your coach'),'mini soft',!!p.pending||!p.left||!!off.reason||p.energy<-off.effect.energy))}</div>`+
  hint((left?t('每次预约占 1 个训练时段。','Each meeting uses 1 training slot. '):'')+(reviews?t('本学段另有 '+reviews+' 次错题讲评。','You can still have '+reviews+' missed problem'+(reviews===1?'':'s')+' reviewed this term.'):t('本学段暂无错题讲评名额。','No reviews of missed problems are available this term.')))+
  (left>0?showDelta(Growth.apply({...p},off.effect)):'')+
  (!off.suited&&left>0?hint(t('当前专题已超出校内指导范围，面批以基础为主。可通过网课补足。','This topic goes beyond your coach’s usual range. Your session will cover the basics. Try an online lesson for more.')):'')),'mentorPanel')
}
function scheduleNote(p){
 const w=trainingConditions(p),people=w.peers;
 const line=people===0?t('暂时没有固定练题伙伴。选择同伴互评时，会多花一点精力联系异地同学。','There is no regular group yet. Peer sessions take extra energy to find a remote partner.'):w.cohort?t('这届有同学每周带一道新题，互评时你会多学到一种思路。','Your classmates bring new problems each week. Peer review gives you extra creativity.'):w.atmosphere>=2?t('身边能组成固定小组。互评时可以轮流讲题，练得更多。','You can take turns explaining solutions. Peer review gives you a little more practice.'):t('本届固定讨论不多。坚持参加互评，有机会把同学带进长期小组。','There’s no regular group yet. Keep comparing solutions to find more study partners.');
 return line
}
function environmentEvidence(p){
 const arch=ACADEMY.cmo[p.prov],school=p.id==='CHN'&&arch;
 const resource=readArea(p);
 const explain=school?note(t(`中国数学会决赛获奖名单中，本赛区 2025 年 ${arch[0].n} 人来自 ${arch[0].sites} 个校名，2026 年 ${arch[1].n} 人来自 ${arch[1].sites} 个校名，人数最多的学校当年有 ${arch[1].top} 人。`,`In the published CMO award lists, ${arch[0].n} entries came from ${arch[0].sites} school names here in 2025. In 2026 there were ${arch[1].n} entries from ${arch[1].sites} school names, with ${arch[1].top} from one school.`)+
 `<p class="small">${t('按名单中的学校名称统计，未合并分校。这是决赛选手的分布，不能直接衡量全省师资。游戏用它估计接触同伴和集中指导的机会。','Names are counted as listed, without merging campuses. These figures describe finalists. The game uses them as a rough guide to access, not as an evaluation of teaching quality.')}</p>`+
 sourceLine(t('中国数学会 · 数学竞赛','Chinese Mathematical Society'),ACADEMY.cms),'mint'):'';
 return `<h3>${esc(hereName(p))}</h3><p>${esc(resource?L(resource.note):R(byId(p.id).env))}</p>`+explain
}
function sourceLine(title,url){
 const anchor=FULL?link(title,url):`<details><summary>${esc(title)}</summary><span>${esc(url)}</span></details>`;
 return `<div class="programSource">${anchor}</div>`
}


function coursePart(p,c,enabled){
 const min=trainingMinGrade(p,c),name=L(c.title);
 let modes=c.mode==='mixed'?['remote','visit']:['default'];
 let use=modes.map(m=>{
  let off=accessTo(p,c,m);
  let why=off.gate||(!enabled?'':p.pending?t('先回应校园事件','Resolve the story first'):!p.left?t('本学段没有可用时段','No training slots left'):'');
  let action=off.remote?t('线上练习','Online session'):t('到场训练','In-person session');
  const signup=+(c.access==='register'),trip=off.cost-signup;
  const bill=t('交通 '+trip+' · 报名 '+signup,'Travel '+trip+' · Registration '+signup);
  if(why)return `<div class="row mt">${tag(t('模拟','Game')+' · '+why,'gray')}${why===t('预算不够','Not enough credits')?tag(action+' · '+bill,'gray'):''}</div>`;
  if(!enabled)return '';
  return `<div class="trainingChoice"><div><small>${esc(bill)}</small>${showDelta(Growth.apply({...p},off.effect))}</div>${btn('schoolAction:'+c.ref+':'+m,action,'mini soft')}</div>`
 });
 let byline=[...new Set([modeLabels()[c.mode],c.year||'',L(c.city)].filter(Boolean))].join(' · ');
 return `<article class="resourceRow">${btw(`<strong>${esc(name)}</strong>`,tag(courseLabels()[c.kind],'ok'))}
 <div class="small faint mt">${esc(byline)}</div><p>${esc(L(c.fact))}</p>
 ${c.person?.zh?`<div class="teacherName">${t('公开师资记录','Educator named in the source')}　<b>${esc(L(c.person))}</b></div>`:''}
 ${sourceLine(t('查看项目出处','Source record'),c.url)}
 <div class="resourceRules">${tag(gateLabels()[c.access])}${(c.subjects||[]).map(k=>tag(topicName(k),"ok")).join("")}
 ${c.access==='teacher'?'':tag(t(`游戏年级 ${min}–${c.max}`,`Game grades ${min}–${c.max}`),'gray')+tag(c.term?t(`第 ${c.term} 学段`,`Term ${c.term}`):t('全年可选','Any term'),'gray')}</div>
 ${[...new Set(use)].join('')}</article>`
}
function viewResources(){
 let active=ui==='life'&&!game?.lab&&game?.phase==='plan',player=ui==='life'?game:ui==='lab'?lab:setup;
 let p=active||ui==='life'?player:{...player,...Growth.initial(player.talents,player.school,player.grade,player.prep,true),term:1,sid:player.sid||314159};
 const access=trainingConditions(p),source=readArea(p);
 const limits=t('以下是公开的项目和任教记录。点击训练会消耗一个游戏时段。排期、开放条件、名额、交通和费用均为模拟，不会报名或联系真实教师。','The projects and teaching records below are public. Practicing costs one game slot. Dates, eligibility, seats, travel and costs are game settings. No registration or contact occurs.');
 const intro=note(esc(scheduleNote(p)),'mint')+`
 <details><summary>${t('教练、同伴和网课怎样影响成长？','How the setting changes your progress')}</summary>
 <p>${t('同省内学校和届别仍有差异。教练专长和水平随学段变化，同届伙伴每学年调整。固定互评会提升表达，强同伴有助于发现新解法。前 12 次互评中，每做两次就有机会扩展小组。','Schools and cohorts vary within a region. Your coach’s strengths change between school stages and your peer group changes each year. Peer review can improve writing. Each pair of sessions in your first 12 can help the group grow. Strong peers can suggest new ideas.')}</p>
 <p>${t('学校面批取决于教练的精力和擅长的难度。公开讲义、跨区网课和自学可以补足薄弱科目。模拟竞赛营按既往晋级记录开放。教师研修只影响学校能得到的间接支持。','School feedback depends on your coach’s availability and subject range. Public notes, remote courses and independent study can cover gaps. Qualifying results unlock selective camps. Teacher training only provides indirect support.')}</p>
 <p>${t('基础教学、社团和集训项目各有受众。普通生无法自动加入队内课程。近距离、同城、跨城的模拟交通费分别为 0、1、2 点，七年级起校队最多减免 1 点。线上没有交通费，报名费另计。','Enrichment, math circles and team camps have different audiences. Selection is required for squad activities. A nearby, local or intercity trip costs 0, 1 or 2 credits respectively. From Grade 7, a school team covers up to 1 travel credit. Online sessions have no travel cost. Registration fees are separate.')}</p></details>`;
 const group=(title,items)=>items?.length?`<h3 class="mt">${title}</h3>`+items.map(c=>coursePart(p,c,active)).join(''):'';
 let options=group(t('当地教学资源','Programmes on this route'),source?.items)+
  (p.id==='CHN'?group(t('跨省可了解的项目','National programs'),ACADEMY.local.CHN?.items):'');
 pop(t('教练和训练资源','Coaching and training'),
 (active?`<div class="row mt">${tag(t('训练科目 · ','Subject · ')+topicName(p.subject),'ok')}${tag(t(`剩余 ${p.left} 时段`,`${p.left} slot${p.left===1?'':'s'} left`))}${tag(t(`预算 ${p.cash}`,`${p.cash} credit${p.cash===1?'':'s'}`))}</div>`:'')+
(active?`<div class="tabs mt">${FIELDS.map(k=>btn('resourceFocus:'+k,topicName(k),p.subject===k?'active':'')).join('')}</div>`:'')+(active&&p.id==='CHN'?`<div class="row mt">${btn('tutorAtlas',t('培训机构与营地','Courses & camps'),'inkBtn')}${PuzzleClub.menu(p)}</div>`:'')+environmentEvidence(p)+intro+note(limits,'cream')+options+`<div class="resourceRow"><strong>${esc(R(byId(p.id).online))}</strong><p>${esc(R(byId(p.id).env))}</p></div>`)
}



function localActionBar(p){
 const pool=programsFor(p);
 const open=p.pending||p.left<1?0:pool.filter(c=>!accessTo(p,c).gate).length;
 const nearby=readArea(p)?.items||[];
 return rule+head(t('走出教室','Beyond school'),tag(t(`${open} 项可练`,`${open} available`),open?'ok':'gray'))+
 `<p class="small mt">${esc(scheduleNote(p))}</p>`+
 hint(t(`本地收录 ${nearby.length} 项教学案例。按当前科目模拟参加，换学科前可先查看要求。`,`Explore ${nearby.length} programme${nearby.length===1?'':'s'} on this route. Availability depends on your subject and eligibility.`))+
 (open||p.pending||!p.left?'':hint(t('当前科目暂时没有可参加的项目。你可以换科目，或在“网课与辅导”里选公开录播。','No local course is open for this subject right now. Try another subject or a video lesson under Online & tutors.')))+
 (p.id==='CHN'?btn('tutorAtlas',ic('book')+t('培训机构与营地','Courses & camps'),'wide inkBtn mt'):'')+
 btn('resourcesMap',ic('pin')+t('找名师、社团和训练营','Find coaches, circles and camps'),'wide soft mt')
}



function mentorReviewState(a,p=game){
 const w=trainingConditions(p),meta=currentMeta(a),ref=termKey(p,'review');
 const threshold=meta.group==='young'?Math.min(1.55,.7+.12*meta.grade):meta.d||[0,.95,1.55,2.2,3.1,4.1][meta.level]||2.4;
 const slot=ref+'Q'+a.id,prior=!!eventData(p,slot),cap=w.cap[meta.sub]||1,remaining=Math.max(0,w.feedback*3-eventData(p,ref));
 const why=!confirmedProblemStep(a)?t('本题没有确认过计分步骤。可以先看讲解，再从错题本重做。','No scored step was confirmed. Read the explanation and retry from your notebook.'):
 cap<threshold?t('本题超过校内指导难度，可以先看内置讲解。','Above the school coach’s usual level. Start with the built-in explanation.'):
 remaining===0?t('本学段没有剩余批改名额。','No school reviews left this term.'):'';
 return {slot,prior,ref,cap,threshold,remaining,why,w}
}
function reviewMentor(a){
 const p=game;if(p.lab||p.phase!=='report'||a.mark===a.points)return '';
 const v=mentorReviewState(a);
 const r=currentRoute(a);
 let focus=r?.steps.findIndex((st,j)=>!st.method&&!right(st,written(a)[j]))??-1;
 const first=focus>=0?r.steps[focus]:currentText(a).routes[0]?.steps.find(s=>!s.method);
 let detail=r?.dead?openingExplanation(r):first?math(first.why):math(currentText(a).hint);
 return `<div class="reviewCoach">${btw(`<b>${esc(L(p.coach))}</b>`,tag(t(`本段还可批 ${v.remaining} 题`,`${v.remaining} review${v.remaining===1?'':'s'} left`),'gray'))}`+
 (v.prior?note(t('请合上答案，试着重新解释这一处。','Close the solutions and explain this part in your own words.')+`<div class="mat mt">${detail}</div>`,'mint'):v.why?hint(v.why):hint(t('每学段第一次面批错题，证明表达提升 1 点，最高 100 点。','The first review of a missed problem each term adds 1 to proof writing, up to 100.'))+btn('mentorReview',t('请校内教练批这道题','Ask the school coach'),'mini soft mt'))+'</div>'
}
function requestMentor(){
 const p=game,a=currentQ();
 if(p.lab||p.phase!=='report'||!currentPaper().closed||a.mark===a.points)return;
 const v=mentorReviewState(a);
 if(v.prior||v.why)return;
 countEvent(p,v.slot);
 const first=countEvent(p,v.ref)===1;
 const delta=Growth.apply(p,first?{writing:1}:{});
 logPair(()=>t(`${L(p.coach)}陪你复查了${topicName(currentMeta(a).sub)}题的第一个难点。`,`${L(p.coach)} helped you check the first difficult step in a ${topicName(currentMeta(a).sub).toLowerCase()} problem.`),delta);
 refresh(false)
}



function nextClub(p,school){
 if(![3,6,9].includes(p.grade)||school===p.school)return true;
 return school!==2||p.solved>=p.grade||p.bond>=32||p.record.some(r=>r.grade===p.grade&&r.pct>=65)
}
function chooseNewGroup(){
 if(game?.phase!=='year'||![3,6,9].includes(game.grade))return;
 const p=game;
 pop(t('选择新学段的学习环境','Choose your next study setting'),note(t('升入四、七、十年级时，你可以换训练小组。模拟校队接受本学年至少一场达到 65% 的成绩，或累计解题数达到当前年级数，或同伴默契达到 32。原队员可以留队。','Change groups before Grades 4, 7 and 10. Entry into the simulated team takes any score of 65% this year, a lifetime solved count at least equal to your grade, or 32 rapport. Existing team members can stay.'))+
 numbers(3).map(k=>{
  const w=trainingConditions({...p,school:k,grade:p.grade+1});
  return btn('promoteAs:'+k,`<span><b>${schoolName(k)}${p.school===k?t(' · 留组',' · Stay'):''}</b>
  <span class="row mt">${tag(t(`${w.peers} 位队友`,`${w.peers} peers`))}${tag(t(`每月批改 ${w.feedback}`,`${w.feedback} reviews/month`),'gray')}${tag(topicName(w.special)+' '+w.cap[w.special].toFixed(1)+' ★','ok')}</span>
  ${!nextClub(p,k)?hint(t('尚未满足校队要求。','Team entry requirements not met.')):''}</span>`,'opt',!nextClub(p,k))
 }).join('')+hint(t('选择后升入下一年级，课程预算、同伴默契和已有学科能力保留。','Your choice starts the next grade. Credits, rapport and subject skills carry over.')))
}
function promoteAs(k){
 const p=game;
 if(!p||p.phase!=='year'||![3,6,9].includes(p.grade)||![0,1,2].includes(k)||!nextClub(p,k))return;
 p.school=k;
 logPair(()=>t(`下学年选择${schoolName(k)}。`,`Next year you choose ${schoolName(k).toLowerCase()}.`));
 nextGrade()
}

