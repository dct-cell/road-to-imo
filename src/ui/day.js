// 日常：左边是人物和场景，右边安排训练。剧情到来时共用同一页。
const Day=(()=>{
 const icons={study:'book',peer:'chat',mock:'timer',rest:'moon',video:'film',online:'person',letter:'mail',coach:'board'};
 const rooms={study:'library',mock:'exams',peer:'teamwork',rest:'quiet',video:'online',online:'online',coach:'class',letter:'home'};

 function top(p){
  const term=LOCALES[p.id].terms[p.term-1],start=(schoolStartMonth(p.id)-1+3*(p.term-1))%12+1;
  const when=['NZL','AUS','BRA','ZAF'].includes(p.id)?monthName(start)+t('至','–')+monthName((start+1)%12+1):L(term);
  return `<h1>${gradeName(p.grade)}<small>${esc(when)}</small></h1>
   <div class="vitals">
    ${btn('abilities',`${ic('bolt')}<i class="bar"><b data-live="energyBar" data-bar data-value="${p.energy}" style="width:${p.energy}%"></b></i>${Kit.live("energy",p.energy)}`,'vital',false,`aria-label="${t('精力','Energy')} ${p.energy}" title="${t('精力','Energy')}"`)}
    ${btn('resources:cash',ic('coin')+Kit.live('cash',p.cash),'vital',false,`aria-label="${t('课程预算','Course credits')} ${p.cash}" title="${t('课程预算','Course credits')}"`)}
    ${Kit.icon('dayMenu','more',t('菜单','Menu'))}
   </div>`
 }
 function scene(p,s){
  const room=p.banner&&rooms[p.lastAction]||Theatre.campus(s);
  return `${Theatre.bg(room)}<div class="actor">${Theatre.avatar(Theatre.portrait(p,'hero',s,p.lastAction||'desk'))}</div>${Theatre.foreground(room,s)}`
 }
 function speech(p,s){
  const last=p.logs?.[0];
  if(!p.banner||last&&last.grade!==p.grade)return `<p>${esc(L(s.line))}</p>`;
  return `${CoachChoice.milestone(p)}<p>${esc(L(p.banner))}</p><div class="gains">${Kit.gains(p.showDelta)}</div>`
 }
 function card(k,p){
  const d=Growth.train({...p},k,p.subject),perk=Cast.shown(p,k,p.subject,d).map(r=>L(r.name));
  const spend=d.ok&&d.delta.energy<0?`<em>${ic('bolt')}${Kit.num('−'+-d.delta.energy)}</em>`:'';
  const cash=d.ok&&d.delta.cash<0?`<em>${ic('coin')}${Kit.num('−'+-d.delta.cash)}</em>`:'';
  return btn('train:'+k,`${ic(icons[k])}<strong>${coachTitles()[k]}${perk.length?`<i title="${esc(perk.join(' / '))}">✦</i>`:''}</strong><span class="cost">${spend}${cash}</span>
   <span class="gains">${d.ok?Kit.gains(d.delta,d.delta.energy<0?['energy','cash']:['cash']):d.reason==='cash'?t('预算不够','Not enough credits'):t('太累了，先休息','Too tired. Rest first')}</span>`,'trainCard',!d.ok||!p.left)
 }
 function forward(p){
  const e=curr(),now=due(e),end=p.cup&&e?.coh!==p.cup,spare=!!p.left&&!now;
  const title=end?t('国家队名单出来了','The team list is in'):e?titleOf(e):p.grade===12?t('毕业季','Graduation'):t('今年没有比赛了','No more contests this year');
  const label=end?t('看名单','See the team'):now?t('去比赛','Go to contest'):p.term===4?p.grade===12?t('看结局','See the ending'):t('学年总结','Year in review'):t('下一学段','Next term');
  const gain=Math.min(100-p.energy,p.left*8);
  return `<div class="nextUp"><div><strong>${esc(title)}</strong>${e&&!end?`<span>${now?t('就在本学段','This term'):eDate(e)}</span>`:''}</div>
   ${spare?Kit.side('forward',t('不练了，','Skip: ')+label,false,`title="${esc(t(`跳过剩下 ${p.left} 次训练，回 ${gain} 点精力`,`Skip ${p.left} sessions and recover ${gain} energy`))}"`):Kit.main('forward',label)}</div>`
 }
 function plan(p){
  const tips=CoachChoice.offers(p).length;
  return `<div class="planHead"><h2>${p.left?t('今天练什么？','What will you train?'):t('这段时间练完了','Training done for now')}</h2>
    <span class="slots" role="img" aria-label="${t(`还能练 ${p.left} 次`,`${p.left} sessions left`)}">${[0,1].map(j=>`<i class="${j<p.left?'on':''}"></i>`).join('')}</span></div>
   <div class="subjects" role="group" aria-label="${t('学科','Subject')}">${FIELDS.map(k=>btn('topic:'+k,`${topicName(k)}${Kit.live('s'+k,p[k])}`,p.subject===k?'on':'',false,`aria-pressed="${p.subject===k}"`)).join('')}</div>
   <div class="trainCards">${['study','peer','mock','rest'].map(k=>card(k,p)).join('')}</div>
   <div class="planMore">${Kit.side('drill',ic('pen')+t('做一道题','Solve a problem'),!p.left)}${Kit.side('moreTraining',t('更多训练','More training'))}${tips?Kit.icon('suggest','lamp',t('教练建议','Coach’s picks')):''}</div>
   <div class="notes">${goal(p)}${Quests.invite(p)}</div>${forward(p)}`
 }
 // 便签：今年的目标。没定就提醒一下，定了显示走了多远，完成盖章。
 function goal(p){
  if(Goals.open(p))return btn('goals',`${ic('flag')}<span><strong>${t('定个今年的目标','Set a goal for this year')}</strong></span>${ic('next')}`,'goalNote');
  const g=Goals.mine(p);if(!g)return '';
  const [n,all]=Goals.progress(p,g),done=Goals.done(p);
  return `<div class="goalNote">${ic('flag')}<span><strong>${esc(Goals.text(p,g))}</strong>${done?'':`<i class="bar"><b style="width:${100*n/all}%"></b></i>`}</span>${done?`<b class="stamp">${t('达成','Done')}</b>`:all>1?Kit.num(n+' / '+all):''}</div>`
 }
 function goals(){
  const p=game;if(!Goals.open(p))return;
  Kit.sheet(t('今年想做到什么？','What will you aim for this year?'),`<div class="choices goalPick">${Goals.offers(p).map((g,i)=>btn('goalTake:'+i,`<strong>${esc(Goals.text(p,g))}</strong>`,'choice')).join('')}</div><p>${t('做到了，课程预算加 2。没做到也不扣。','Reach it for 2 course credits. No penalty if you don’t.')}</p>`)
 }
 function story(p,s,x){
  const b=TaleBook.beat(x,p),second=['hero','narrator'].includes(b.speaker)?null:b.speaker;
  const painting=Theatre.painted(x,p),room=painting||Theatre.shotFor(x,b,s);
  const actor=(who,pose,cls)=>Theatre.avatar(Theatre.portrait(p,who,s,pose),cls);
  const quick=Legacy.controls(p);
  return {
   scene:`${Theatre.bg(room)}${painting?'':`<div class="actor${second?' pair':''}">${actor('hero',x.id,'')}${second?actor(second,4,'front'):''}</div>${Theatre.foreground(room,s)}`}${painting?Kit.icon('canvas','full',t('只看画面','View the picture')):''}`,
   panel:`<h2>${esc(L(x.title))}</h2><p>${Theatre.pp(x.text)}</p>
    <blockquote>${b.speaker==='narrator'?'':`<b>${esc(Theatre.speaker(p,b.speaker))}</b>`}${Theatre.pp(b.line)}</blockquote>
    <div class="choices">${x.choices.map((c,i)=>{
     const ok=p.cash+(c.effect.cash||0)>=0,d=Growth.apply({...p},c.effect);
     return btn('story:'+i,`<strong>${Theatre.pp(c.label)}</strong><span class="gains">${ok?Kit.gains(d):t('预算不够','Not enough credits')}</span>`,'choice',!ok,'data-pick')
    }).join('')}</div>${quick?`<div class="quick">${quick}</div>`:''}`
  }
 }
 function view(){
  const p=game,s=Theatre.mood(p),x=SCENES.find(z=>z.id===p.pending);
  if(x)return {top:top(p),...story(p,s,x)};
  return {top:top(p),scene:scene(p,s),speech:speech(p,s),panel:plan(p)}
 }
 function menu(){
  const p=game;if(!p||p.lab)return;
  Kit.sheet(t('菜单','Menu'),`<div class="rows">
   ${Kit.item('abilities','chart',t('能力','Skills'))}
   ${Kit.item('schedule','calendar',t('赛历','Calendar'))}
   ${Kit.item('notebook','pen',t('错题','Review'),p.misses.length?Kit.num(p.misses.length):'')}
   ${Kit.item('pals','chat',t('同窗','Friends'))}
   ${Kit.item('memories','folder',t('相册','Album'))}
   ${Kit.item('logs','book',t('手记','Journal'))}
   ${Kit.item('looks','person',t('四季立绘','Outfits'))}
   ${Kit.item('location','pin',t('所在城市','Hometown'),esc(town(p)))}
   ${Kit.item('saves','save',t('存档','Saves'))}
   ${Kit.item('more','more',t('更多','More'))}
   ${Kit.item('home','home',t('回主页','Title screen'))}</div>`)
 }
 function extra(){
  const p=game;if(!p||p.lab||p.phase!=='plan'||p.pending)return;
  const reserve=WorldStage.reserve(p),quick=Legacy.controls(p);
  Kit.sheet(t('更多训练','More training'),`<div class="trainCards">${['video','online','letter','coach'].map(k=>card(k,p)).join('')}</div>
   <div class="rows">
    ${Kit.item('courses','pin',t('课程和活动','Courses and activities'))}
    ${FiveStudy.enabled(p)?Kit.item('fiveStudy','board',t('五科课表','Five subjects')):''}
    ${PuzzleClub.menu(p)?Kit.item('puzzleClub','zoom',t('数之谜','Puzzle club')):''}
    ${Kit.item('skillBook','star',t('特技','Moves'))}
   </div>${reserve?`<p>${esc(reserve)}</p>`:''}${quick?`<div class="quick">${quick}</div>`:''}`)
 }
 // 做一道题：先定短答或证明，想指定考点再展开。
 function drill(){
  const p=game,g=p.grade,first=g<4||g<6&&p.subject==='A'?'q':'p';
  const kinds=[first,first==='p'?'q':'p'].map(kind=>({kind,pool:drillPool(p,kind)})).filter(x=>x.pool.length);
  const open=sub=>['p','q'].some(k=>drillPool({...p,subject:sub},k).length);
  Kit.sheet(t('做一道题','Solve a problem'),`<div class="subjects plain">${FIELDS.map(k=>btn('drillArea:'+k,topicName(k),p.subject===k?'on':'',!open(k),`aria-pressed="${p.subject===k}"`)).join('')}</div>
   ${kinds.length?`<div class="drillKinds">${kinds.map(x=>btn('one:'+x.kind,`<strong>${x.kind==='p'?t('证明题','Proof'):t('短答题','Short answer')}</strong>`,'choice')).join('')}</div>
   ${Kit.side('oneAny',ic('die')+t('随便来一道','Surprise me'))}<h3>${t('指定考点','Pick a topic')}</h3>${kinds.map(x=>`<details><summary>${x.kind==='p'?t('证明题','Proof'):t('短答题','Short answer')}</summary><div class="topics">${[...new Set(x.pool.flatMap(y=>y.tags))].map(tag=>btn(`one:${x.kind}:${tag}`,tagTitle(tag))).join('')}</div></details>`).join('')}`:`<p>${t('这一科暂时没有适合的题，换一科试试。','Nothing fits this subject yet. Try another.')}</p>`}`)
 }
 const five=()=>pop(t('五科课表','Five subjects'),FiveStudy.render(game));
 return {view,top,menu,extra,drill,five,goals,goal}
})();
