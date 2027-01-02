// 结算：人物、大分数、每题对错、继续。点题号才展开讲解。
const Result=(()=>{
 let open=false;
 const marks=q=>{
  const r=currentText(q)?.routes?.[q.path];
  if(!r)return [''];
  if(q.easy)return [r.dead?'no':'ok'];
  return r.steps.map((s,j)=>{const x=q.answers[q.path]?.[j];return x?right(s,x)?'ok':'no':''})
 };
 function title(ex){
  const rv=ex.result,e=ex.event;
  if(!rv)return e.hall?t('第一天考完了','Day one is over'):t('这一卷交了','Paper submitted');
  if(e.daily)return currentPaper().score===currentPaper().total?/^0+$/.test(Daily.done(e.daily)||'0')?t('五题全对！','All five right!'):t('五题都做出来了','All five solved'):t('今天的五题做完了','Today’s five are done');
  if(e.mixed)return currentPaper().score===currentPaper().total?t('五题全对！','All five right!'):t('五题练完了','Five problems done');
  return rv.status==='direct'&&e.n==='全国高中数学联赛'?t('凭女奥成绩保留冬令营席位','CMO place secured through CGMO'):resultName(rv.status)
 }
 function scene(p,e){
  const line=p.lab||e.drill?null:ContestLines.after(p,e),cg=p.lab?null:Memories.scene(p,e,line);
  const quote=(who,text,extra='')=>`<div class="quote"><b>${esc(who)}</b><p>${esc(text)}</p>${extra}</div>`;
  if(cg)return `${cg.art}${quote(cg.who,cg.text,`<div class="frames">${btn('picture:'+cg.id+':0',esc(cg.title),'textAct')}${cg.index?Kit.icon('frame:'+(cg.index-1),'back',t('上一幕','Previous')):''}${cg.index<cg.count-1?Kit.icon('frame:'+(cg.index+1),'next',t('下一幕','Next')):''}</div>`)}`;
  const s=Theatre.mood(p),room=line?.place||'library';
  return `${Theatre.bg(room)}<div class="actor">${Theatre.avatar(Theatre.portrait(p,line?.speaker||'hero',s,p.lab?currentPaper().score*2>currentPaper().total?'team':'rest':Memories.mood(p)))}</div>${Theatre.foreground(room,s)}${line?quote(Theatre.speaker(p,line.speaker||'hero'),phrase(line.line,p)):''}`
 }
 function panel(){
  const ex=game.ex,b=currentPaper(),n=b.qs.length,rv=ex.result,e=ex.event,h=e.hall?Hall.report(ex):null;
  const tiles=`<div class="marks${n>6?' dense':''}">${b.qs.map((q,i)=>btn('jump:'+i,`${Kit.ring(marks(q))}<span>${n>1?Kit.num(i+1):t('看讲解','Review')}</span><em>${Kit.num(q.mark+'/'+q.points)}</em>`,open&&i===b.focus?'on':'',false,`aria-label="${t(`第 ${i+1} 题，${q.mark} 分，满分 ${q.points}`,`Problem ${i+1}, ${q.mark} of ${q.points}`)}"`)).join('')}</div>`;
  const extra=rv&&(rv.rank||rv.weights?.length>1||e.line&&!game.lab||WorldStage.detail(e,ex)||ex.homeBonus!=null||ex.papers.length>1);
  return `<div class="score"><h1>${esc(h?.title||title(ex))}</h1>${e.daily?Daily.panel(ex):h?.won&&e.no?'':`<p class="bigScore"><b class="num" data-count="${h?.score??b.score}">${h?.score??b.score}</b><span>${Kit.num('/ '+(h?.max??b.total))}</span></p>`}${h?.line||''}</div>
   ${tiles}${open?review(currentQ()):''}
   <div class="resultActs">${h?h.acts:`${extra&&!e.hall?Kit.side('resultInfo',t('详情','Details')):''}${Result.proud(ex)&&!game.lab?Kit.side('poster',t('战报','Poster')):''}${e.daily?Kit.side('nextPaper',t('完成','Done'))+Kit.main('shareDaily',t('分享成绩','Share')):game.lab&&e.mixed?Kit.side('nextPaper',t('不练了','Done'))+Kit.main('mix:'+game.grade,t('再来五题','Five more')):Kit.main('nextPaper',e.hall?t('考第二天','On to day two'):afterText())}`}</div>`
 }
 // 完整过程。有纯几何证明时，把两种证法都给出来。
 function reading(a,q){
  const one=(name,x)=>x?`<details><summary>${name}</summary><div class="mat">${math(x)}</div></details>`:'',r=currentRoute(a);
  const list=[one(q.hasSyntheticProof?t('纯几何证明','Synthetic proof'):t('完整过程','Full argument'),q.derivation),one(t('另一种证法','Another proof'),q.otherProof)];
  return (r&&!r.dead&&!r.synthetic?list.reverse():list).join('')
 }
 function steps(a,r,xs){
  return `<ol class="draft">${r.steps.map((s,j)=>{
   const x=xs?.[j],ok=x&&right(s,x),show=k=>s.digits?Kit.num(String(k).padStart(s.digits,'0')):math(s.options[k]);
   return `<li class="${x?ok?'ok':'no':''}">${s.reviewSetup||a.easy&&s.setup?`<div class="mat given">${math(s.reviewSetup||s.setup)}</div>`:''}<div class="mat">${math(s.ask)}</div>${x&&!ok?`<p class="mat mine">${x.map(show).join('<br>')}</p>`:''}<p class="mat good">${s.ok.map(show).join(t(' 或 ',' or '))}</p><div class="mat why">${DecisionCards.feedback(s,x)}</div></li>`
  }).join('')}</ol>`
 }
 // 简单模式的讲评：每个方法为什么行、为什么不行。
 function methods(a,q){
  return `<ol class="draft">${tileIndices(a).map(i=>{
   const r=q.routes[i],mine=i===a.path;
   return `<li class="${r.dead?mine?'no':'':'ok'}"><div class="mat">${math(r.move)}</div><p class="${r.dead?'bad':'good'}">${mine?t('你选的，','Your choice: '):''}${r.dead?t('不行','invalid'):t('可行','valid')}</p>${r.dead?`<div class="mat why">${openingExplanation(r)}</div>`:''}</li>`
  }).join('')}</ol>`
 }
 function review(a){
  const ex=game.ex,q=currentText(a),c=currentRecord(a),list=reviewRoutes(a,q);
  const body=list.map(({r,i})=>{
   const mine=i===a.path;
   return `<details ${a.easy?'':mine||a.path<0&&!i||list.length===1?'open':''}><summary>${r.dead?t('走不通的起点','A false start'):!a.easy&&mine&&written(a).length?t('我的解法','My solution'):mine||a.path<0?t('解法','Solution'):t('另一种解法','Another solution')}${list.length>1&&r.title?`<small>${esc(r.title)}</small>`:''}</summary>${steps(a,a.easy?{...r,steps:r.steps.filter(s=>!s.method)}:r,a.answers[i])}</details>`
  }).join('');
  return `<section class="review">${Sheet.statement(a)}
   ${a.easy?methods(a,q)+(Easy.answer(a)?`<p class="mat">${t('答案：','Answer: ')}${Easy.answer(a)}</p>`:''):''}${(a.easy?a.path<0:!written(a).length)?`<p>${t('这题没有作答。','You left this one blank.')}</p>`:''}
   ${a.learnedTag?`<p class="won">${t('学会了新考点：','New topic mastered: ')}${esc(tagTitle(a.learnedTag))}</p>`:''}${retryNotice(game,ex,a)}
   ${body}${reading(a,q)}
   ${entryReport(a,q)?`<details><summary>${t('起点对照','Compare the starts')}</summary>${entryReport(a,q)}</details>`:''}
   ${closedCareerReview(ex)||game.lab||a.easy||a.mark===a.points?'':`<details><summary>${t('请教练批改','Ask the coach')}</summary>${reviewMentor(a)}</details>`}
   <details><summary>${t('题目出处','Source')}</summary><p>${link(L(c.source),c.url)}</p>${calibrationView(a)}</details>
   ${Kit.side('reviewClose',t('收起讲解','Close review'))}</section>`
 }
 function info(){
  const ex=game.ex,rv=ex.result,e=ex.event,b=currentPaper();if(!rv)return;
  const line=(k,v)=>`<div class="pairRow"><span>${k}</span><b>${v}</b></div>`;
  Kit.sheet(titleOf(e),`${ex.papers.length>1?line(t('全场总分','Total'),Kit.num(ex.score+' / '+ex.max)):''}
   ${e.line&&!game.lab?line(t('综合得分','Overall'),Kit.num(dec(rv.val)+'%'))+line(t('晋级线（游戏模拟）','Cutoff (simulated)'),Kit.num(dec(e.line)+'%')):''}
   ${WorldStage.detail(e,ex)?`<p>${esc(WorldStage.detail(e,ex))}</p>`:''}${ex.homeBonus!=null?`<p>${esc(HomeCourt.line(ex))}</p>`:''}
   ${rv.weights?.length>1?`<h3>${t('各场成绩','Weighted scores')}</h3>`+rv.weights.map(z=>line(esc(EN?z.enName:z.n),Kit.num(`${dec(z.pct)}% × ${z.w}`))).join(''):''}
   ${rv.rank?`<h3>${t('入选名单（游戏模拟）','Team list (simulated)')}</h3>`+rv.rank.map((v,i)=>line(`${Kit.num(i+1)} ${esc(L(v.who))}${v.me?t('（我）',' (you)'):''}`,Kit.num(v.percent+'%'))).join(''):''}
   ${optionalRewardNotice(game,ex)}${HalfCredit.status(b,true)}`)
 }
 const proud=ex=>!!ex.result&&['direct','team','next','egmo','imoPerfect','imoGold','imoSilver','imoBronze','mpInvite'].includes(ex.result.status);
 let cheered=null;
 const view=()=>{
  const ex=game.ex,b=currentPaper(),good=ex.event.hall&&ex.result&&!ex.event.no?ex.score*2>ex.max&&Hall.report(ex).won:proud(ex)||b.total&&b.score===b.total;
  if(good&&cheered!==b){cheered=b;setTimeout(Motion.cheer,420)}
  return {scene:scene(game,ex.event),panel:panel()}
 };
 return {view,info,proud,show:x=>{open=x},isOpen:()=>open}
})();
