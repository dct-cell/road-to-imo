// 赛前：一张准考证，写着比什么、考多久、坐哪里。考纲、计分说明收在「详情」。
const Brief=(()=>{
 const mode=e=>e.side==='camp'?'camp':e.side==='girls'&&e.from?.length?'list':'paper';
 function scene(p,e){
  const s=Theatre.mood(p),line=ContestLines.before(p,e),host=HomeCourt.eligible(p,e),room=host?'cg-koiStudy-17':line?.place||'hall',who=line?.speaker||'hero';
  const quote=line?`<div class="quote"><b>${esc(Theatre.speaker(p,who))}</b><p>${esc(phrase(line.line,p))}</p></div>`:'';
  return `${Theatre.bg(room)}${host?'':`<div class="actor">${Theatre.avatar(Theatre.portrait(p,who,s,Memories.mood(p)))}</div>${Theatre.foreground(room,s)}`}${quote}`
 }
 function panel(p,e){
  const k=mode(e),skip=optionalContest(p,e);
  const line=cutoffNote(p,e)||(e.line?t(`${e.direct?'直通线':'晋级线'} ${dec(e.line)}%（游戏模拟）`,`${e.direct?'Direct-place':'Qualifying'} score ${dec(e.line)}% (simulated)`):'');
  const papers=k==='paper'?paperRows(e):'';
  const camp=k==='camp'?`<h3>${t('集训练哪一科？','Which subject will you train?')}</h3><div class="subjects">${FIELDS.map(f=>btn('campSubject:'+f,`${topicName(f)}${Kit.num(p[f])}`,p.subject===f?'on':'',false,`aria-pressed="${p.subject===f}"`)).join('')}</div>`:'';
  const from=k==='list'?`<div class="papers">${e.from.map(n=>{const a=cohort(e).marks.find(x=>x.n===n);return `<div><strong>${esc(EN?a?.enName||R(n)||'Previous test':n)}</strong><em>${a?Kit.num(dec(a.pct)+'%'):t('缺成绩','Missing')}</em></div>`}).join('')}</div>`:'';
  const seat=seedRand((e.seed^0x3d21)|0),room=1+Math.floor(seat()*24),chair=1+Math.floor(seat()*30),with_=k==='paper'&&Rival.plays(p,e);
  const ticket=k==='paper'?`<div class="ticket"><div class="photo">${Theatre.avatar(Theatre.portrait(p))}</div>
    <dl><div><dt>${t('姓名','Name')}</dt><dd>${esc(displayName(p))}</dd></div><div><dt>${t('考场','Room')}</dt><dd>${room}</dd></div><div><dt>${t('座位','Seat')}</dt><dd>${chair}</dd></div>${with_?`<div class="beside"><dt>${t('邻座','Beside you')}</dt><dd>${esc(Rival.name(p))}</dd></div>`:''}</dl></div>`:'';
  return `<h1>${esc(titleOf(e))}</h1>${host(p,e)}${ticket}${papers}${camp}${from}
   ${line?`<p>${esc(line)}</p>`:''}${skip?`<p>${t('可以不参加。总分到 70% 有奖励。','Optional. Score 70% or more for a reward.')}</p>`:''}
   <div class="minor">${Kit.side('briefInfo',t('详情','Details'))}${Kit.side('toPlan',t('先回去','Not yet'))}${skip?Kit.side('skipEvent',t('不参加','Skip it')):''}</div>
   ${Kit.main(k==='camp'?'camp':k==='list'?'selectGirls':'play',k==='camp'?t('参加集训','Attend camp'):k==='list'?t('看名单','See the list'):t('进考场','Go in'))}`
 }
 const host=(p,e)=>HomeCourt.eligible(p,e)?HomeCourt.marker(p,e):'';
 const view=()=>{const p=game,e=curr();return {top:Day.top(p),scene:scene(p,e),panel:panel(p,e)}};
 function info(){
  const p=game,e=curr(),c={...p,grade:e.openGrade};
  Kit.sheet(titleOf(e),`<p>${esc(formatDescription(e))}</p>
   ${WorldStage.detail(e)?`<p>${esc(WorldStage.detail(e))}</p>`:''}
   ${e.n==='全国高中数学联赛'&&cohort(e).direct?`<p>${t('你已经通过女奥拿到冬令营席位，联赛成绩单独记录。','Your CGMO result already secured a CMO place. This result is recorded separately.')}</p>`:''}
   ${e.final&&cohort(e).marks.some(m=>m.w)?`<p>${t('晋级看综合成绩，此前的选拔也算在内。','Earlier weighted scores count toward the final result.')}</p>`:''}
   ${optionalContest(p,e)?`<p>${t('总分达到 70%，课程预算和末卷首题的学科各加 1 点。不参加不影响资格。','Score 70% or more to earn 1 credit and 1 point in the subject of the last paper’s first problem. Skipping does not affect eligibility.')}</p>`:''}
   ${p.easy&&mode(e)==='paper'?`<p>${Easy.rules(!!e.practice)}</p>`:''}${mode(e)==='paper'?planExplanation(e)+HalfCredit.briefing(p,{event:e,train:!!e.practice})+scopePanel(c,e):''}`)
 }
 return {view,info}
})();
