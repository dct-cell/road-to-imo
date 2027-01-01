/* road-card-pending-v1 */


function syncLang(){document.documentElement.lang=lang()==='zh'?'zh-Hans':'en';document.title=t('走向IMO','Road to the IMO')+(Files.web?'':' · '+t('离线版','Offline'))}
function refresh(reset=true){
 if(Legacy.working())return;
 syncLang();if(ui==='life'&&!game?.lab){WorldStage.distribute(game);Memories.arrive(game);Memories.finish(game);persist()}
 const state=Theatre.view(),screen={start:Home,new:Create,plan:Day,story:Day,event:Brief,exam:Sheet,report:Result,year:Year,end:Year,lab:Practice}[state];
 const regions=screen.view(),warning=Theatre.saveWarning();
 if(warning)regions.warning=warning;
 Kit.mount(state,regions,reset);
 Trophies.announce()
}
function leaveView(){
 cancelAI();resetLocalNotes();if(game&&!game.lab)persist();
 game=null;activeCards.clear();paperDraft=[];renderWait++;ui='start';refresh()
}
function changeLang(en){EN=en;storeLocal(uiLangKey,lang());refresh(false)}
function selectTrainingSubject(p,subject){
 if(p?.phase!=='plan'||!FIELDS.includes(subject))return false;
 if(subject!==p.subject){
  invalidateTrainingPlan(p);
  p.subject=subject
 }
 return true
}
function updateField(k,v){
 if(ui==='start'&&k==='galleryActor')return Memories.browse('actor',v);
 let d=ui==='lab'?lab:ui==='new'?setup:game;
 if(!d)return;
 if(ui==='new'&&k==='relations'){if(['0','1'].includes(String(v))){d.stats.friendsOnly=+v;refresh(false)}return}
 if(ui==='life'&&k!=='subject')return;
 if(ui==='new'&&Cast.of(d)&&['id','prov','jr','girl'].includes(k))return;
 if(k==='easy'){if(ui==='lab'){lab.easy=v==='1';Easy.setPref(lab.easy);lab.preview=null;refresh(false)}return}
 if(k==='prep'&&ui==='new'){
   if(d.grade>1&&['0','1','2'].includes(String(v))){d.prep=Number(v);refresh(false)}
   return
 }
 if(k==='grade'&&(!Number.isInteger(+v)||+v<1||+v>12))return;
 if(['grade','school','index','distance'].includes(k))v=+v;if(['girl','jr'].includes(k))v=v==='1';
 if(!['grade','girl','jr','prov','school','id','subject','index','mode','distance'].includes(k))return;
 if(ui==='new'&&k==='distance'&&[0,1,2].includes(v))Cast.travel(v);
 if(k==='subject'&&d===game){
  if(!selectTrainingSubject(d,v))return
 }else d[k]=v;
 if(ui==='new'&&k==='girl'){if(!Cast.index(d))d.routePicked=true;if(!d.personEdit)d.hero=draftHero(v);else d.hero.gender=v?'F':'M'}
 if(k==='id')d.jr=false;
 if(ui==='lab'){
  if(!['index','mode'].includes(k))initLabEvents();
  else if(k==='index')lab.preview=null;
  else if(lab.preview)lab.preview.train=lab.mode==='coach'
 }
 refresh(false)
}
function viewJournal(){
 pop(t('生涯手记','Career journal'),journal(game.logs))
}
function viewNotebook(){
 const p=game;if(!p||p.lab)return;
 const archive=p.phase==='end';
 const intro=archive?
  t('生涯已结束。这里仍可自由练习，不消耗精力，不改成绩、能力、错题记录或传承点。','Your career is complete. Practice here costs no energy and leaves your results, skills, notebook and legacy points unchanged.'):
  t('重做不扣课程预算。交卷最多消耗 3 点精力，可能改变信心。','Retries cost no credits. Submitting uses up to 3 energy and can affect confidence.');
 const details=!archive&&p.misses.some(id=>p.reviewAt?.[id]<=48&&masteryTag(p,id))?
  hint(p.easy?t('提前做对会保留这题。到期后只选一次，不改选且取得满分即可领悟。','An early success keeps the problem here. When due, earn full credit on your first choice without switching to gain mastery.'):t('提前做对会保留这题，直到你独立通过复习。到期后不用提示、特技或重做步骤，一次拿满分即可领悟。重复练习不会重复增加能力或解出题数。','An early solution stays here for a later check. Once eligible, earn full credit without hints, moves or redoing steps to gain mastery. A second success won’t add another solve or skill point.')):'';
 const rows=[...p.misses].reverse().map(id=>{
  const m=registry.get(id),due=p.reviewAt?.[id],paid=pendingMastery(p,id);
  const canLearn=!archive&&due!=null&&due<=48&&masteryTag(p,id);
  const badges=[];
  if(!archive&&paid)badges.push(tag(t('已做对','Solved'),'ok'));
  if(canLearn)badges.push(tag(due<=termIndex(p)?t('可独立复习','Ready for mastery'):t('下学段可领悟','Eligible next term'),'warn'));
  const action=archive?t('自由练习','Practice'):canLearn&&paid&&due<=termIndex(p)?t('独立复习','Check mastery'):t('再做','Retry');
  return `<div class="scoreline btw"><div><b>${esc(questionListTitle(m))}</b>${hint(m.tags.map(tagTitle).join(' · '))}${badges.join(' ')}</div>${btn('redo:'+m.id,action,'mini soft',!!p.ex)}</div>`
 }).join('');
 pop(t('我的错题本','Review notebook'),hint(intro)+details+(p.ex?hint(t('先完成当前试卷，再开始重做。','Finish the current paper before starting a retry.')):'')+
   (rows||note(t('暂时没有待复习题。','Nothing to review yet.'),'mint')))
}
function reportException(ex,code){
 if(ex?.kind){console.warn(ex);return Kit.confirm(ex.kind==='stale'?t('有新版本','New version'):t('没连上网络','No connection'),esc(ex.message),ex.kind==='stale'?'reload':code||'close',ex.kind==='stale'?t('刷新','Refresh'):t('再试一次','Try again'))}
 console.error(ex);
 pop(t('未完成这一步','Action not completed'),esc(ex?.message??t('请重试。','Please try again.')))
}


async function control(raw){if(!/^(new|language|cast|intro|home|close|edition|lang)(:|$)/.test(raw))await InlineMedia.ready;
 const [act,arg,...tail]=raw.split(':'),idx=Number(arg);
 if(FULL&&typeof reviewLock==='function'&&reviewLock()&&!['aiStop','language','lang','close'].includes(act)){
   toast(t('请先取消本次交卷等待，再修改答案。','Cancel the pending submission before editing.'));return
 }
 if(ui==='new'&&Cast.of(setup)&&['place','name','up','down','preset'].includes(act))return;
 if(act.startsWith('legacy'))return Legacy.act(act,arg);
 const p=game,a=p?.ex?currentQ():null;
 switch(act){
 case 'looks':return Theatre.wardrobe(ui==='new'?setup:p,arg==null?undefined:idx,Number(tail[0]),tail[1]==null?-1:Number(tail[1]));
 case 'multiStudy':return FiveStudy.take(p,arg);
 case 'suggest':return Kit.sheet(t('教练建议','Coach’s picks'),CoachChoice.render(p));
 case 'coachChoice':return CoachChoice.take(p,arg);
 case 'pals':return Classmates.act(p,idx,tail[0]);
 case 'profile':return Create.open(arg);
 case 'more':return Kit.more();
 case 'about':return Kit.about();
 case 'reload':return location.reload();
 case 'update':return Shell.update();
 case 'practice':return Home.practice();
 case 'practiceWay':if(['easy','standard'].includes(arg)){Easy.setPref(arg==='easy');Home.practice()}return;
 case 'mix':return Home.mix(idx);
 case 'daily':return Daily.open();
 case 'dailyWay':if(['easy','standard'].includes(arg)){Easy.setPref(arg==='easy');Daily.open()}return;
 case 'dailyGo':return Daily.start();
 case 'shareDaily':return Daily.share();
 case 'rush':return Rush.start();
 case 'rushNext':if(Rush.live()&&a.path>=0)return Rush.go();return;
 case 'rushShare':return Rush.share();
 case 'poster':return Poster.open();
 case 'posterSave':return Poster.save();
 case 'sound':Sound.toggle();return Kit.more();
 case 'quickOne':return Home.one();
 case 'briefInfo':if(beforeCompetition(p))Brief.info();return;
 case 'campSubject':if(beforeCompetition(p)&&curr().side==='camp'&&FIELDS.includes(arg)){p.subject=arg;refresh(false)}return;
 case 'dayMenu':return Day.menu();
 case 'moreTraining':return Day.extra();
 case 'localTraining':return Day.local();
 case 'fiveStudy':return Day.five();
 case 'difficulty':if(ui==='new'&&['easy','standard'].includes(arg)){setup.easy=arg==='easy';refresh(false)}return;
 case 'errata':return Errata.open(idx,tail[0]==='show');
 case 'errataTex':if(ui==='lab'&&lab.browse&&REVIEW_NOTES[idx]?.tex)saveFile('IMO-review-'+idx+'.tex',REVIEW_NOTES[idx].tex,'text/plain');return;
 case 'skillBook':return pop(t('特技与训练','Moves and training'),skillPanel(p)+actions(btn('trainingGuide',t('成长规则','Training guide'),'inkBtn')+btn('trickGuide',t('特技说明','Moves'))));
 case 'collectionHome':return Memories.browse(arg,tail[0]);
 case 'homePicture':return Memories.homePicture(idx);
 case 'collection':return Memories.gallery(ui==='new'?setup:p,idx);
 case 'picture':return Memories.show(ui==='new'?setup:p,idx,Number(tail[0]));
 case 'frame':return Memories.change(p,idx);
 case 'canvas':return Theatre.canvas(p,arg==null?null:idx);
 case 'memories':return Theatre.album(p,arg==null?null:idx);
 case 'location':return Theatre.quickView(p);
 case 'fullscreen':return StageFrame.toggle();
 case 'close':return;
 case 'lang':{
   const open=modal.open&&modal.querySelector?.('.guideTabs');
   if(!open)return changeLang(arg==='en');
   const body=modal.querySelector('.modalBody'),top=body.getBoundingClientRect().top+open.offsetHeight+14;
   const before=[...modal.querySelectorAll('.guideChapter')];
   const index=before.findLastIndex(h=>h.getBoundingClientRect().top<=top);
   const offset=index>=0?before[index].getBoundingClientRect().top-top:0;
   const scroll=body.scrollTop,atBottom=scroll>1&&body.scrollHeight-body.clientHeight-scroll<3;
   changeLang(arg==='en');guide();
   const target=modal.querySelectorAll('.guideChapter')[index];
   const fresh=modal.querySelector('.modalBody');
   if(atBottom)fresh.scrollTop=fresh.scrollHeight;
   else if(scroll>0)fresh.scrollTop=target?target.getBoundingClientRect().top-(fresh.getBoundingClientRect().top+modal.querySelector('.guideTabs').offsetHeight+14)-offset:scroll;
   modal.querySelector('[data-act="lang:'+arg+'"]')?.focus({preventScroll:true});
   return
 }
 case 'language':return changeLang(!EN);
 case 'home':if(p?.lab&&p.ex){ask(t('退出练习室？','Leave practice?'),hint(t('这套独立练习不自动存档。','Standalone practice is not saved.')),'quitLab');return}return leaveView();
 case 'quitLab':return leaveView();
 case 'resume':return resumeState(savedGame);
 case 'new':initSetup();ui='new';return refresh();
 case 'shelf':await Files.titles();return openShelf();
 case 'synthesisToggle':{
   if(ui!=='lab'||!lab?.browse)return;
   const on=lab.search.entry!=='synthetic';
   lab.search.entry=on?'synthetic':'any';
   if(on&&!filterShelf().length){
     for(const key of ['group','grade','year','area','topic','band','source']){lab.search[key]='any';if(filterShelf().length)break}
   }
   lab.pg=0;refresh(false);return
 }
 case 'papers':lab.browse=false;return refresh();
 case 'single':return playSingle(arg);
 case 'randomSingle':{const options=filterShelf(),newOnes=options.filter(x=>!localDeck().has(x.id));return playSingle(pick(varyActivity(newOnes.length?newOnes:options,localDeck()))?.id)}
 case 'sheetPage':lab.pg=clamp(lab.pg+idx,0,Math.max(0,Math.ceil(filterShelf().length/shelfSize)-1));return refresh(false);
 case 'lab':initSetup(false);initLab();ui='lab';return refresh();
 case 'labBack':ui='lab';game=null;refresh();return;
 case 'cast':if(ui==='new'){Cast.choose(idx);return refresh(false)}return;
 case 'place':if(byId(arg)){setup.id=arg;setup.jr=false;refresh(false)}return;
 case 'name':enteredLatin=false;setup.hero=draftHero(setup.girl);setup.personEdit=false;return refresh(false);
 case 'up':case 'down':{
  let ts=setup.talents,k=arg;if(!families.includes(k))return;
  if(act==='up'&&sum(Object.values(ts))<15&&ts[k]<5)ts[k]++;
  if(act==='down'&&ts[k]>0)ts[k]--;return refresh(false)
 }
 case 'preset':{
  let vals=[[3,3,3,3,3],[5,4,3,2,1],[4,2,5,2,2],[3,3,2,5,2],[2,4,2,2,5]][idx];
  if(vals)setup.talents=Object.fromEntries(families.map((k,i)=>[k,vals[i]]));return refresh(false)
 }
 case 'lastIntake':if(ui==='new'){updateField('grade',seasonInfo(setup).lastGrade);window.scrollTo(0,0)}return;
 case 'launch':{
  setup.hero.zh=setup.hero.zh.trim();setup.hero.en=setup.hero.en.trim();
  if(!Cast.of(setup)&&!/^[\u3400-\u9fff·]{2,10}$/u.test(setup.hero.zh))return toast(t('请给角色取一个中文名字。','Please choose a Chinese name for your character.'));
  if(!setup.hero.en||/[\u3400-\u9fff]/.test(setup.hero.en))return toast(t('请补充拼音或英文显示名。','Enter a romanized name for English mode.'));
  const x=entryWindow(setup);
  if(!x.count)return pop(t('已过最后报名年级','No new selection cycle'),note(esc(x.status),'cream')+
    (savedGame?note(t('继续会替换自动存档。请先保留需要的旧生涯。','Continuing replaces the auto-save. Keep a manual copy of your previous career first.'),'rose'):'')+
    actions(btn('lastIntake',t('改从'+gradeName(x.lastGrade)+'开始','Switch to '+gradeName(x.lastGrade)),'pri')+btn('launchNow',t('仍要自由训练','Start training only'),'soft')));
  if(savedGame)return ask(t('开始另一段生涯？','Start a new career?'),note(t('新的自动存档会覆盖上一次进度。你也可以先在存档菜单保存旧生涯。','This replaces the auto-save. Use Saves first to keep a copy of your previous career.')),'launchNow');
  return start(setup)
 }
 case 'launchNow':resetLocalNotes();return start(setup);
 case 'abilities':return viewAbilities();
 case 'tiers':return tiers();
 case 'saves':await Files.holdSlots();return saveMenu();
 case 'export':return exportData();
  case 'import':$('readsave').click();return;
 case 'writeSlot':await Files.holdSlots();if(readSilent(idx))return ask(t('覆盖这个手动存档？','Replace this manual save?'),hint(t('其他存档不会受影响。','Other slots are unaffected.')),'slotNow:'+idx);return control('slotNow:'+idx);
 case 'slotNow':{
  let target=game&&!game.lab?game:savedGame;
  if(target)toast(storeLocal(saveName(idx),JSON.stringify(portableSave(target)))?t('已保存','Saved'):t('空间不足，请导出文件。','Storage is full. Export a file.'));return
 }
 case 'readSlot':return ask(t('从存档继续？','Load this save?'),hint(t('将替换当前自动存档。','This replaces the auto-save.')),'slotRead:'+idx);
 case 'slotRead':await Files.holdSlots();return resumeState(loadSlot(idx));
 case 'importNow':return resumeState(queuedSave);
 case 'guide':return guide();
 case 'trophies':return Trophies.room(arg);
 case 'bank':return overview();
 case 'resourceFocus':if(selectTrainingSubject(p,arg)){refresh(false);viewResources();modal.querySelector?.('[data-act="resourceFocus:'+arg+'"]')?.scrollIntoView?.({block:'nearest'})}return;
 case 'mentorReview':return requestMentor();
 case 'schoolAction':return schoolAction(arg,tail[0]);
 case 'puzzleClub':return PuzzleClub.open(idx);
 case 'puzzleSend':return PuzzleClub.send(idx,Number(tail[0]));
 case 'tutorAtlas':return TutorAtlas.open(arg,tail[0]);
 case 'campTake':return TutorAtlas.take(arg,tail[0]);
 case 'resourcesMap':return viewResources();
 case 'resources':return explainResources(p,arg);
 case 'trickGuide':return trickGuide();
 case 'trainingGuide':return trainingGuide();
 case 'schedule':return schedule();
 case 'logs':return viewJournal();
 case 'notebook':return viewNotebook();
 case 'aboutCourse':{
   let r=byId(p.id);
   pop(t('当地资源','Local resources'),`<h3>${esc(R(r.online))}</h3><p class="mt">${esc(R(r.env))}</p>${note(t('真实课程有年级、语言和报名限制。游戏内课程均为模拟，不收取真实费用。','Schools, age and registration rules affect real courses. All game activities use fictional credits.'))}`);return
 }
 case 'train':if(!p.pending){cancelAI();train(arg)}return;
 case 'story':return decide(idx);
 case 'topic':if(selectTrainingSubject(p,arg))refresh(false);return;
 case 'forward':{
   if(!p||p.phase!=='plan'||p.lab)return;
   if(!p.pending&&!due(curr())&&p.left>0){let d=Growth.apply(p,{energy:p.left*8});p.left=0;if(d.energy)logPair(pair('留出时间休息。','You leave time to rest.'),d)}
   progressTime();return
 }
 case 'newGroup':return chooseNewGroup();
 case 'promoteAs':return promoteAs(idx);
 case 'continueFinal':return WorldStage.continueFinal(p);
 case 'promote':return nextGrade();
 case 'toPlan':if(beforeCompetition(p)){invalidateTrainingPlan(p);p.phase='plan';refresh()}return;
 case 'skipEvent':return skipRequest(p);
 case 'confirmSkip':return skipConfirmed(p,arg);
 case 'camp':if(beforeCompetition(p)&&curr().side==='camp')return closeCamp();return;
 case 'selectGirls':if(beforeCompetition(p)&&curr().side==='girls'&&curr().from?.length)return qualifyGirls();return;
 case 'play':if(beforeCompetition(p)&&curr().papers.length)return beginPaper(curr());return;
 case 'drawLab':return shuffleLab();
 case 'startLab':game=labProfile();try{await beginPaper(lab.events[lab.index],{preview:clone(lab.preview)})}catch(e){game=null;ui='lab';throw e}return;
 case 'drill':return Day.drill();
 case 'oneAny':{
  const open=FIELDS.flatMap(sub=>['q','p'].filter(k=>drillPool({...p,subject:sub},k).length).map(k=>[sub,k]));if(!open.length||!p.left)return;
  const [sub,k]=pick(open);selectTrainingSubject(p,sub);return control('one:'+k)
 }
 case 'drillArea':if(selectTrainingSubject(p,arg)){refresh(false);Day.drill()}return;
 case 'one':{
   if(!p.left||!['q','p'].includes(arg))return;
   let topic=tail[0]||'';
   let event={n:'专题训练',enName:'Topic drill',sub:p.subject,train:true,drill:true,practice:true,drillSub:p.subject,drillTopic:topic,seed:randi(2e9),m:1,papers:[arg==='p'?'50|1p7':'15|1q1'],level:clamp(Math.floor(p.grade/3),1,4)};
   p.left--;try{await beginPaper(event)}catch(e){p.left++;throw e}return
 }
 case 'redo':{
   if(!p||p.lab||p.ex||!p.misses.includes(arg))return;
   let m=registry.get(arg);if(!m)return;
   return beginPaper({n:'错题重做',enName:'Review drill',revisit:arg,drill:true,practice:true,m:1,papers:[m.kind==='p'?'60|1p7':'12|1q1'],level:m.level})
 }
 default:return examControl(raw)
 }
}


async function examControl(raw){
 const [k,x]=raw.split(':'),i=Number(x),ex=game?.ex;
 if(game?.easy&&ex&&['aiWriting','aiFeedback','doubt','consider','activate','memory','hint','aid','strike','returnEntry','resumeRoute','trail','fastStep','digit','erase','opt','confirmChoice','stepback'].includes(k))return;
 if(k!=='aid'&&k.startsWith('ai'))return aiAction(k,x);
 if(!ex)return;
 const a=currentQ(),b=currentPaper(),card=currentRecord(a);
 if(['route','opt','confirmChoice','stepback'].includes(k)&&anyWaiting())cancelAI();
 switch(k){
 case 'doubt':return HalfCredit.toggle(i);
 case 'consider':return considerTrick(a,x);
 case 'activate':return activateTrick(a,x);
 case 'memory':return showMemory(a,i);
 case 'hint':if(!ex.train||b.closed)return;a.usedHint=true;persist();return Kit.sheet(t('提示','Hint'),`<div class="mat">${math(currentText(a).hint)}</div>`);
 case 'aid':{
  game.aid=changeAid(currentMeta(a).aid,game.aid||{},x);
  $('aidSpace').innerHTML=playAid(currentMeta(a).aid,lang(),game.aid);persist();return
 }
 case 'zoom':if(!card.reviewFigure||game.phase==='report')return viewLargeDiagram(card);return;
 case 'figureScale':return scaleDiagram(x);
 case 'tex':if(card.tex&&(!card.reviewFigure||game.phase==='report'))saveFile(`IMO-figure-${a.id}.tex`,card.tex,'text/plain');break;
 case 'route':if(a.easy)return Sheet.pickMethod(a,i);Sheet.reset();return chooseRoute(a,i);
 case 'methodConfirm':if(a.easy)return Sheet.confirmMethod(a);return;
 case 'strike':if(!b.closed){cancelAI();markRoute(a,i)}return;
 case 'returnEntry':return returnToEntry();
 case 'resumeRoute':return Sheet.back(a);
 case 'trail':return Sheet.trail(a);
 case 'readiness':return Sheet.readiness(a);
 case 'examMenu':return Sheet.menu(a);
 case 'examRules':return Sheet.rules();
 case 'foldProblem':return Sheet.fold();
 case 'nextStep':return Sheet.proceed();
 case 'reveal':return Sheet.reveal();
 case 'resultInfo':return Result.info();
 case 'reviewClose':Result.show(false);return refresh(false);
 case 'digit':case 'erase':{
  const st=nextItem(a);
  if(!st?.digits||b.closed||a.writing)return;
  if(k==='erase')paperDraft.pop();else if(Number.isInteger(i)&&i>=0&&i<=9&&paperDraft.length<st.digits)paperDraft.push(i);
  keepPendingCards(a);
  Sheet.update(a,st);break
 }
 case 'opt':Sheet.choose(a,i);break;
 case 'confirmChoice':Sheet.commit();break;
 case 'stepback':if(!b.closed&&!a.writing&&Number.isInteger(i)&&i>=0&&written(a).length>i){a.retried=true;written(a).splice(i);if(a.doubt>=i)delete a.doubt;clearPendingCards(a);refresh(false);Sheet.focus()}break;
 case 'jump':if(b.qs[i]){
   cancelAI();Sheet.reset();
   if(b.closed)Result.show(!(Result.isOpen()&&b.focus===i));
   b.focus=i;restorePendingCards();game.aid={};refresh(!b.closed)
  }break;
 case 'quitPaper':if(!game.lab&&!ex.event.drill)return;Kit.confirm(t('退出练习？','Leave practice?'),t('没交的答案不会保存。','Unfinished answers will not be saved.'),'quitNow',t('退出','Leave'));break;
 case 'quitNow':if(!game.lab&&!ex.event.drill)return;if(!closedCareerReview(ex))invalidateTrainingPlan();if(game.lab)resetLocalNotes();activeCards.clear();paperDraft=[];
  if(game.lab){const e=ex.event;game=null;ui=e.mixed||e.daily||e.rush?'start':'lab'}else{game.phase=ex.returnPhase;game.ex=null}refresh();break;
 case 'submit':return checkSubmission(b);
 case 'seal':if(!b.closed){cancelAI();Sheet.reset();Result.show(false);return feedbackReview()}break;
 case 'nextPaper':if(b.closed)return advancePaper();break
 }
}


function checkSubmission(b){
 if(b.closed)return;
 const missing=b.qs.filter(z=>!finished(z)).length,loose=b.qs.some(q=>Object.keys(q.pendingCards||{}).length);
 Kit.confirm(game.ex.train?t('结束练习？','Finish practice?'):t('交卷？','Submit the paper?'),
  [missing?t(`还有 ${missing} 题没${game.easy?'选':'写完'}。`,`${missing} ${missing===1?'problem is':'problems are'} unfinished.`):t('交了就不能改了。','You cannot change answers afterwards.'),
   loose?t('选了但没确认的答案不算。','Choices you have not confirmed will not count.'):''].filter(Boolean).join(EN?' ':''),'seal',game.ex.train?t('结束','Finish'):t('交卷','Submit'))
}


function commandForTile(code){
 const [kind,label]=code.split(':'),index=Number(label);
 if(!['route','strike','opt'].includes(kind)||!game?.ex||!Number.isInteger(index))return code;
 const a=currentQ(),step=nextItem(a);
 const order=kind==='opt'?(step&&!step.digits?layoutStep(a,step,a.path,written(a).length):[]):tileIndices(a);
 if(order[index]==null)return '';
 return kind+':'+order[index]
}
let queuedSave=null;
document.addEventListener('click',async ev=>{
 const el=ev.target.closest('[data-act]');if(!el||el.disabled||locked)return;
 let code=commandForTile(el.dataset.act);if(!code)return;locked=true;
 try{if(modal.open&&!code.startsWith("lang:")&&!code.startsWith("figureScale:"))modal.close();
  await control(code);
 }catch(e){reportException(e,code)}finally{locked=false}
});
document.addEventListener('change',ev=>{
 const el=ev.target,k=el.dataset.field;if(el.dataset.shelf){changeShelf(el.dataset.shelf,el.value);return}if(!k)return;
 try{updateField(k,el.value)}catch(e){reportException(e)}
});
document.addEventListener('compositionend',ev=>{if(ui==='new'&&ev.target.dataset.person==='zh')nameInput(ev.target)});
document.addEventListener('input',ev=>{
 const el=ev.target;
 if(el.dataset.person&&ui==='new'){nameInput(el,ev);const title=app.querySelector?.('[data-display-name]');if(title)title.textContent=displayName(setup)}
 else if(!(game?.easy&&el.id==='attempt'))aiInput(el)
});
$('readsave').addEventListener('change',async ev=>{
 const f=ev.target.files[0];
 if(f)try{
   if(f.size>10600000)throw Error(t('存档过大。','The save file is too large.'));
   await InlineMedia.ready;const {raw,old}=Vault.unwrap(await f.text());await Files.holdSave(raw);queuedSave=parseSave(raw);
   if(old)(queuedSave.stats??={}).oldFile=1;
   ask(t('读入这个生涯？','Import career?'),hint(`${esc(displayName(queuedSave))} · ${gradeName(queuedSave.grade)} · ${esc(hereName(queuedSave))} · ${Easy.name(queuedSave.easy)}`)+(old?hint(t('这是旧版导出的文件，没有加密。可以接着玩，但不计成就和传承点。想完整搬过来，请在原来的设备上更新后重新导出。','This file is from an older version and is not encrypted. You can keep playing, but it will not count toward achievements or legacy points. To move everything, update on the original device and export again.')):''),'importNow')
 }catch(e){reportException(e)}finally{ev.target.value=''}
});
function boot(){initSetup(false);savedGame=readSilent();Legacy.accept(savedGame);Memories.accept(savedGame);Memories.sync(savedGame);Legacy.record(savedGame);Legacy.flush();refresh()}
const InlineMedia=(()=>{
 const figure=href=>href.startsWith('figures/')?Files.figure(href.slice(8).split('.')[0]):href;
 function apply(el){
    if(el.nodeType!==1)return;
    for(const token of el.classList){
       if(!token.startsWith('vn-'))continue;
       const key=token.slice(3);
       if(el.dataset.artKey===key)return;
       const local=Files.picture(key),show=()=>el.style.setProperty('--picture','url("'+local+'")');
       if(!local)break;
       el.dataset.artKey=key;
       if(Files.ready(key))show();
       else Files.load(key).then(()=>{if(el.dataset.artKey!==key)return;show();if(!Motion.off())el.animate([{opacity:0},{}],240)});
       break
    }
 }
 function walk(el){
    if(el.nodeType!==1)return;
    apply(el);for(const child of el.querySelectorAll('[class*="vn-"]'))apply(child)
 }
 function init(){
   const observe=new MutationObserver(changes=>{
      for(const change of changes){
        if(change.type==='attributes')apply(change.target);
        else for(const el of change.addedNodes)walk(el)
      }
   });
   for(const node of [app,modal]){
     observe.observe(node,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});walk(node)
   }
 }
 let showEarly=false,unlock;
 const ready=new Promise(done=>unlock=done);
 function start(){
    // A saved exam must be validated against its original card blocks first.
    let ex=false;
    try{ex=!!JSON.parse(readLocal(saveName(0))||'null')?.player?.ex}catch{}
    if(!ex){showEarly=true;boot()}
 }
 // 网页版：存档要用的题没取到，就不进游戏，免得把旧存档当成没有而盖掉。
 async function open(){
    try{await Files.holdSlots()}catch(e){console.warn(e);return Loading.fail(open,e.kind)}
    complete();Files.titles();Shell.ready()
 }
 function complete(){
    if(!showEarly)boot();
    walk(app);walk(modal);unlock()
 }
 return {figure,init,start,open,complete,ready}
})();
