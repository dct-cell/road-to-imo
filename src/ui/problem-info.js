/* road-card-pending-v1 */


const lockedReview=()=>FULL&&typeof reviewLock==='function'&&reviewLock();


const estimateName=k=>({
 slot:t('同赛同题位','Same contest and position'),neighbor:t('邻题估算','Nearby problems'),round:t('同轮估算','Round estimate'),
 series:t('同赛事其他轮次估算','Estimated from another round'),similar:t('借用同类赛估算','Estimated from a comparable contest'),
 special:t('按普通题位估算','Estimated from the regular paper')
})[k]||t('模拟估算','Game estimate');
function referenceTitle(key){
 const [code,div]=key.slice(2).split('/');
 const names={
   CML1:t('高联一试','China HS League I'),CML2:t('高联二试','China HS League II'),
   CMO:t('CMO 冬令营','Chinese MO (CMO)'),CanMO:t('加拿大数学奥林匹克','Canadian MO (CanMO)'),
   CNMO:t('中国北方数学夏令营','Northern China MO'),CWMO:t('中国西部数学邀请赛','Western China MO'),
   CTST:t('中国国家集训队选拔','China TST'),CGMO:t('中国女子数学奥林匹克','CGMO'),
   HK_IMOP:t('香港 IMO 初赛','Hong Kong IMO preliminary'),UK_SMC:t('英国 SMC','UK Senior Maths Challenge'),
   AU_AMC:t('澳大利亚 AMC','Australian Maths Competition'),Balkan:t('巴尔干数学奥林匹克','Balkan MO'),
   'Jacob Palis Junior':'Jacob Palis Júnior',VMO:t('越南 VMO','Vietnamese MO (VMO)'),
   SMO:t('新加坡 SMO 公开组','SMO Open')+t(key[0]==='q'?'初赛':'复赛',key[0]==='q'?' Round 1':' Round 2')
 };
 const name=names[code]||code;
 if(!div||code==='SMO')return name;
 if(code==='SAMO')return name+(div==='R2'?t(' 高年级第二轮',' Senior Round 2'):t(' 高年级首轮',' Senior Round 1'));
 if(code==='CML_REG')return t(div+'赛区初赛',(R(div)||'Regional')+' qualifier');
 if(code==='CSMO')return t('东南数学夏令营·高'+(div==='1'?'一':'二')+'组','CSMO Grade '+(9+Number(div)));
 if(code==='OBM'||code==='Jacob Palis Junior')return name+t(' 第 '+div+' 级',' Level '+div);
 if(code==='ONM'||code==='RuMO'){
   const g=Number(div.match(/\d+/)?.[0]),round=div.startsWith('county')?t('县级赛','county round'):
     div.startsWith('regional')?t('地区赛','regional round'):t('全国决赛','national final');
   return name+' '+gradeName(g)+' '+round;
 }
 if(code==='POFM')return 'POFM '+monthName(+div);
 if(code==='NZMO')return 'NZMO '+t('第 '+div+' 轮','Round '+div);
 if(code==='HKG TST'||code==='Romania IMO TST')return name+' '+div;
 const sub={middle:t('初中组','junior'),high:t('高中组','senior'),senior:t('高级组','senior'),
  second:t('第二轮','Round 2'),final:t('决赛','final'),mix:t('综合卷','mixed paper')};
 return name+' '+(sub[div]||topicName(div)||div);
}
function referencePositions(key,ids){
 if(!ids.length)return t('同轮同题型汇总','round-wide sample for this type');
 const xs=key.endsWith(':COMC')?ids.map(n=>key[0]==='p'?'C'+n:n<=4?'A'+n:'B'+(n-4)):ids;
 return t('第 '+xs.join('、')+' 题',(xs.length>1?'problems ':'problem ')+xs.join(' and '));
}
// A lab preview and a saved career can coexist. Match the question object
// first, then reconstruct the original seat using that exam's sample version.
function reviewReference(a){
 for(const [c,ex] of [[game,game?.ex],[lab,lab?.preview]]){
   if(!ex?.event)continue;
   const p=ex.papers.findIndex(b=>b.qs.includes(a));
   if(p<0)continue;
   const j=ex.papers[p].qs.indexOf(a),e=ex.event,v=a.roll;
   const where=t(`本场第 ${p+1} 卷第 ${j+1} 题`,`Paper ${p+1}, problem ${j+1}`);
   const spec=ex.sample!=null?eventPlan(e,ex.seed,ex.sample)[p]:originalSpecs(e)[p];
   const seat=spec?.items[j]?.seat;
   if(seat==null||!v||spec.items.length!==ex.papers[p].qs.length)return {where};
   const r=seatEngine.reference({...c,grade:e.openGrade||c.grade},e,p,seat);
   // A historical target can differ from today's table. Preserve the saved
   // number and avoid assigning a new set of dates or a different contest.
   if(!r||a.kind!==r.kind||['code','slot','target','n','years'].some(k=>v[k]!==r[k]))return {where};
   if(v.quality!==(['c','v'].includes(r.kind)?'special':r.quality))return {where};
   // The second AIME section keeps global numbers. COMC restarts at C1.
   const sourceNo=referencePositions(r.kind+':'+r.code,[r.slot]);
   const pos=spec.compact?' · '+t('原卷'+sourceNo,'original '+sourceNo):'';
   return {where:where+pos,r};
 }
 return {};
}
function calibrationView(a){
 const v=a.roll,m=currentMeta(a),q=quickKind(a.kind);
 const tags=row([m.sub==='G'?tag(t('TikZ 配图','TikZ diagram'),'ok'):'',...m.tags.map(x=>tag(tagTitle(x),'gray'))].join(''));
 if(v?.match==='review')return tags+hint(t('错题重做，沿用原题。','Review uses the original problem.'));
 if(v?.quality==='school')return tags+hint(t('按适合本年级的练习范围抽取。','Drawn from grade-appropriate practice.'));
 if(!v)return tags+hint(t('这份存档未记录题位难度。','This save has no difficulty record.'));
 const {where,r}=reviewReference(a);
 const rating=(x)=>q?String(Math.round(x)):t(x.toFixed(1)+' 星',x.toFixed(1)+' stars');
 const numbers=t(`目标 ${rating(v.target)}，实抽 ${rating(q?m.r:m.d)}`,`Target ${rating(v.target)}, drawn ${rating(q?m.r:m.d)}`);
 const lines=[];
 if(r){
   const years=r.dates.length===0?t(`2022–2026 中的 ${r.years} 年，未列明年份`,`${r.years} years within 2022–2026, individual years unavailable`):
     r.dates.length>1&&r.dates.at(-1)-r.dates[0]===r.dates.length-1?r.dates[0]+'–'+r.dates.at(-1):r.dates.join(t('、',', '));
   const n=t(`${r.n} 个样本`,`${r.n} ${r.n===1?'sample':'samples'}`);
   lines.push(`${estimateName(r.quality)} · ${referenceTitle(r.key)} ${referencePositions(r.key,r.positions)} · ${years} · ${n}`);
   if(r.aggregate)lines.push(t('仅有汇总估计。','Only aggregate estimates are available.'));
   if(r.quality==='special')lines.push(t('此题考微积分，参考样本包含其他考点。','This is a calculus problem. The reference sample includes other topics.'));
   if(r.years<3)lines.push(t('样本不足三年，估计可能波动较大。','Fewer than three years of data. The estimate may vary widely.'));
 }else{
   lines.push(t(`沿用存档中的难度记录（${v.years} 年，${v.n} 个样本），具体来源无法核实。`,`Saved estimate (${v.years} ${v.years===1?'year':'years'}, ${v.n} ${v.n===1?'sample':'samples'}). The original source cannot be verified.`));
 }
 const basis=r?.scale==='estimate'?t('目标为估算值。','The target is an estimate.'):
   r?.scale==='mixed'?t('样本含估算值。','Some ratings are estimates.'):'';
 lines.push(numbers+' · '+(q?t('客观题用独立的难度值，数值越大越难。','Objective questions use a separate rating scale. Higher means harder.'):
   t('按题库的 1.0–7.0 星估算。','Estimated on a 1.0–7.0 star scale.'))+(basis?' '+basis:''));
 if(v.match==='broad')lines.push(t('相近题较少，本题已放宽难度范围。','Few problems matched, so the difficulty range was widened.'));
 return tags+(where?`<p class="small mt">${esc(where)}</p>`:'')+hint(lines.map(esc).join('<br>'))
}
function afterText(){
 const ex=game.ex;
 if(ex.pi+1<ex.papers.length)return t('下一卷','Next paper');
 if(game.lab)return t('返回练习室','Practice lab');
 if(Quests.is(ex.event)&&!closedCareerReview(ex))return Quests.button(game);
 if(!ex.event.drill)return t('继续生涯','Continue career');
 if(ex.returnPhase==='end')return t('返回生涯结局','Back to career results');
 if(ex.returnPhase==='year')return t('返回学年总结','Back to year in review');
 if(ex.returnPhase==='event')return t('返回赛前准备','Back to briefing');
 return t('回到训练','Back to training')
}
function retryNotice(p,ex,a){
 if(!ex.event.revisit||p.lab)return '';
 if(closedCareerReview(ex))return note(t('本次为结局后练习，不改变生涯记录。','Practice after the ending leaves your career unchanged.'),'mint');
 if(a.mark!==a.points||!pendingMastery(p,a.id))return '';
 if(p.reviewAt[a.id]>termIndex(p)){
  return note(t('已做对。这题保留在错题本，下学段可独立复习，领悟新考点。','Solved. This problem stays in your notebook for an independent mastery check next term.'),'mint')
 }
 return note(p.easy?t('已做对。下次独立复习时一次选对、不改选，即可领悟新考点。','Solved. On your next review, earn full credit with your first choice without switching to gain mastery.'):t('已做对。若要领悟新考点，请从错题本再独立完成一次，不用提示、特技或重做步骤。','Solved. Try again from your notebook without hints, moves or redoing steps to earn mastery.'),'mint')
}
function examFormat(a){
 if(a.easy&&game?.phase==='exam')return t('方法单选','One method');
 if(['CML1','CML2','CML_REG','CNMO'].includes(a.roll?.code))return quickKind(a.kind)?t('填空题','Fill-in question'):t('解答题','Written problem');
 if(!quickKind(a.kind))return typeName(a.kind);
 const m=currentMeta(a);
 if(m.form==='choice')return t('选择题','Multiple choice');
 if(a.digits)return t(a.digits===3?'三位数填答':'两位数填答',`${a.digits}-digit response`);
 return t('短答题','Short answer')
}
function paperQuestionKinds(e,p,b=eventPlan(e)[p]){
 const n=b.items.filter(a=>quickKind(a.kind)).length;
 const league=/^(?:全国高中数学联赛|中国北方数学夏令营|广东赛区初赛|芜湖校内推荐选拔|天津区级选拔演练)/.test(e.n)||e.code==='CML_REG';
 let forms=[];
 const add=(n,zh,en)=>{if(n)forms.push(t(`${n} 道${zh}`,`${n} ${en}`))};
 const numericSA=/^SAMO 第二轮/.test(e.n);
 let mc=numericSA?0:/^(?:AMC 10\/12|Jacob Palis|SAMO )/.test(e.n)?n:/SMC/.test(e.n)?b.items.filter(a=>quickKind(a.kind)&&a.seat<22).length:0;
 const digits=numericSA||/^AIME\b|SMC/.test(e.n)?3:/^IOQM\b/.test(e.n)?2:0;
 add(mc,'选择题','multiple choice');
 if(digits)add(n-mc,digits===3?'三位数填答题':'两位数填答题',`${digits}-digit responses`);
 else if(league)add(n,'填空题','fill-in questions');else add(n-mc,'短答题','short answer');
 add(b.items.length-n,league?'解答题':'书面题','written problems');
 return forms.join(t('，',', '))
}

function viewLargeDiagram(card){
 if(!card?.fig)return;
 pop(t('题目配图','Problem diagram'),
 `<div class="diagramTools"><div class="row">${btn('figureScale:out','−','mini',false,`aria-label="${t('缩小','Zoom out')}"`)}${btn('figureScale:all',t('全图','Fit'),'mini')}${btn('figureScale:fit',t('铺满宽度','Width'),'mini')}${btn('figureScale:in','＋','mini',false,`aria-label="${t('放大','Zoom in')}"`)}<small id="diagramRatio" aria-live="polite">100%</small></div>${card.tex?btn('tex',ic('save')+' TikZ','mini flat'):''}</div>
 <div class="diagramFrame" tabindex="0" aria-label="${t('可滚动查看图中细节','Scroll to inspect details')}"><img class="largeDiagram" alt="${t('题设示意图','Problem diagram')}" draggable="false" src="${InlineMedia.figure(card.fig)}" data-scale="100"></div>
 ${hint(t('图形仅供示意，可用上方按钮放大后拖动或滚动查看。','The diagram may not be to scale. Use the buttons to magnify it, then drag or scroll.'))}`);
 const frame=modal.querySelector?.('.diagramFrame');if(!frame)return;
 let drag=null;
 frame.addEventListener('pointerdown',e=>{
   if(e.pointerType!=='mouse'||e.button!==0)return;
   drag={x:e.clientX,y:e.clientY,l:frame.scrollLeft,t:frame.scrollTop};
   frame.setPointerCapture(e.pointerId)
 });
 frame.addEventListener('pointermove',e=>{
   if(!drag||e.pointerType!=='mouse')return;
   frame.scrollTo(drag.l+drag.x-e.clientX,drag.t+drag.y-e.clientY)
 });
 frame.addEventListener('lostpointercapture',()=>drag=null)
}
function scaleDiagram(action){
 const frame=modal.querySelector?.('.diagramFrame'),image=frame?.querySelector('img.largeDiagram');
 if(!image||!modal.open)return;
 const old=+image.dataset.scale;
 const fit=Math.max(1,Math.floor(100*(frame.clientHeight-2)*image.naturalWidth/(Math.max(1,frame.clientWidth)*Math.max(1,image.naturalHeight))));
 const next=action==='all'?Math.min(100,fit):action==='fit'?100:action==='in'?Math.min(350,old+50):Math.max(Math.min(25,old),old-50);
 const x=(frame.scrollLeft+frame.clientWidth/2)/Math.max(1,frame.scrollWidth);
 const y=(frame.scrollTop+frame.clientHeight/2)/Math.max(1,frame.scrollHeight);
 image.style.width=next+'%';image.dataset.scale=String(next);
 $('diagramRatio').textContent=next+'%';
 frame.scrollLeft=['fit','all'].includes(action)?0:x*frame.scrollWidth-frame.clientWidth/2;
 frame.scrollTop=['fit','all'].includes(action)?0:y*frame.scrollHeight-frame.clientHeight/2;
}
