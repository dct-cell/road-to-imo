// 选角色。第一层只有人物和起始年级，天赋和其余设置各占一页。
const Create=(()=>{
 let tab='main';
 const pages={talents:()=>t('天赋','Talents'),more:()=>t('更多设置','More settings'),legacy:()=>t('传承','Legacy')};
 const left=c=>15-sum(Object.values(c.talents));
 function tile(c,x){
  const j=x?.id||0,on=Cast.index(c)===j;
  return btn('cast:'+j,`${x?Theatre.avatar(x.art+2,'face'):`<span class="face">${ic('person')}</span>`}<span>${x?esc(L(x.nickname||x.name)):t('自己捏','Custom')}</span>`,on?'on':'',false,`aria-pressed="${on}"`)
 }
 const place=c=>c.id==='CHN'?field(t('省份','Province'),select('prov',provinceNames(),c.prov)):'';
 const grade=c=>field(t('从几年级开始','Starting grade'),select('grade',Object.fromEntries(numbers(12).map(k=>[k+1,gradeName(k+1)])),c.grade));
 function custom(c){
  return `<div class="nameRow"><div class="pairFields">${field(t('名字','Chinese name'),`<input data-person="zh" maxlength="10" value="${esc(c.hero.zh)}" autocomplete="off">`)}${field(t('英文名','Name'),`<input data-person="en" maxlength="38" value="${esc(c.hero.en)}" autocomplete="off">`)}</div>${Kit.icon('name','die',t('随机名字','Random name'))}</div>
   <div class="pairFields">${field(t('性别','Gender'),select('girl',{1:t('女生','Girl'),0:t('男生','Boy')},+c.girl))}${field(t('国家 / 地区','Country / region'),select('id',listOfPlaces(),c.id))}</div>`
 }
 // 作答方式：开始后不能改。
 const mode=c=>Easy.picker('difficulty',c.easy)+(c.easy?`<p>${t('简单模式不计成就，图鉴和传承照常。','Easy mode skips achievements. The gallery and legacy points still count.')}</p>`:'');
 function main(c,p){
  const a=Cast.of(c),x=entryWindow(c),n=left(c),ready=Growth.valid(c.talents,Cast.index(c));
  return `<h1>${t('选择角色','Choose a character')}</h1>
   <div class="castGrid">${Cast.ordered().map(y=>tile(c,y)).join('')}</div>
   ${a?'':custom(c)}<div class="pairFields">${grade(c)}${a?'':place(c)}</div>
   ${mode(c)}${Theatre.bonusList(p).replace(/<details[\s\S]*<\/details>/,'')}
   <div class="rows">${Kit.item('profile:talents','star',t('天赋','Talents'),n?t(`还有 ${n} 点`,`${n} left`):Kit.num(sum(Object.values(c.talents))))}
    ${Kit.item('profile:more','chart',t('更多设置','More settings'))}
    ${Legacy.editor()?Kit.item('profile:legacy','cup',t('传承','Legacy'),Kit.num(Legacy.points())):''}
    ${Kit.item('schedule','calendar',t('赛历','Calendar'))}</div>
   <div class="launchBar">${x.count?'':`<p>${esc(x.status)}</p>`}${ready?Kit.main('launch',x.count?t(`从${gradeName(c.grade)}开始`,`Start in ${gradeName(c.grade)}`):t('只做训练','Training only')):Kit.main('profile:talents',t(`先分完 ${n} 点天赋`,`Assign ${n} more ${n===1?'point':'points'}`))}</div>`
 }
 function talents(c,p){
  const a=Cast.of(c),n=left(c);
  const bar=k=>`<div class="pairRow"><span>${skillName(k)}</span><b>${Kit.num(p[k])}</b></div>`;
  return `${a?'':`<p>${n?t(`还有 ${n} 点没分。`,`${n} ${n===1?'point':'points'} left.`):t('15 点已分完。想改，先减再加。','All 15 points are spent. Lower one to raise another.')}</p>
   <div class="chips">${[['均衡','Balanced'],['善于推理','Reasoner'],['灵活多变','Inventive'],['资源充足','Well funded'],['考场型','Test day']].map((z,i)=>btn('preset:'+i,t(...z))).join('')}</div>`}
   <div class="talents">${families.map(k=>{const item=Growth.talents[k],v=c.talents[k];return `<div><span><strong>${esc(L(item))}</strong><small>${esc(EN?item.descEn:item.descZh)}</small></span>
    ${a?'':btn('down:'+k,'−','step',!v,`aria-label="${t('减少','Lower')} ${esc(L(item))}"`)}<i class="pips" role="img" aria-label="${v} / 5">${numbers(Math.max(5,v)).map(i=>`<b class="${i<v?'on':''}"></b>`).join('')}</i>${a?'':btn('up:'+k,'+','step',v>=5||!n,`aria-label="${t('增加','Raise')} ${esc(L(item))}"`)}</div>`}).join('')}</div>
   <details><summary>${t('起始能力','Starting skills')}</summary>${[...FIELDS,'logic','focus','creativity','writing','speed','memory'].map(bar).join('')}</details>`
 }
 // 这所学校能给的条件，随学习环境和线下培训变。
 function around(p){
  const w=trainingConditions(p),row=(k,v)=>`<div class="pairRow"><span>${k}</span><b>${v}</b></div>`;
  return row(t('一起练题的同学','Practice partners'),Kit.num(w.peers))+row(t('其中的强手','Strong ones'),Kit.num(w.strong))+row(t('每月能批改的题','Problems marked a month'),Kit.num(w.feedback))+row(t('教练最擅长','Coach’s best subject'),topicName(w.special))
 }
 function more(c,p){
  const a=Cast.of(c),x=entryWindow(c);
  return `<div class="pairFields">
   ${c.grade>1?field(t('以前练过竞赛吗','Prior training'),select('prep',[t('刚接触','New to contests'),t('有基础','Some practice'),t('长期训练','Regular training')],c.prep)):''}
   ${field(t('学习环境','Study setting'),select('school',numbers(3).map(schoolName),c.school))}
   ${field(t('参加线下培训','Travel to training'),select('distance',locationLabels(),c.distance))}
   ${c.id==='JPN'&&c.grade<=9?field(t('初中组赛道','Junior route'),select('jr',{0:'JMO',1:'JJMO'},+c.jr)):''}
   ${Classmates.setting(c)}</div>
   ${Cast.cadence(p)?`<p>${esc(Cast.cadence(p))}</p>`:''}<h3>${esc(hereName(c))}</h3><p>${esc(EN?x.enReason:x.reason)}</p><p>${esc(R(byId(c.id).focus))}</p>
   ${around(p)}<div class="minor">${Kit.side('tiers',t('各队实力','Team strength'))}</div>`
 }
 function view(){
  const c=setup,p=pickSetupProfile(),a=Cast.of(c),s=Theatre.mood(p);
  if(tab==='legacy'&&!Legacy.editor())tab='main';
  return {
   scene:`${Theatre.bg(Theatre.campus(s))}<div class="actor" data-who="${Cast.index(c)}">${Theatre.avatar(Theatre.portrait(p,'hero',s))}</div>
    ${Kit.icon('home','back',t('回主页','Title screen'),'data-side="left"')}${Kit.icon('looks','person',t('四季立绘','Outfits'))}
    <div class="quote"><b data-display-name>${esc(displayName(p))}</b><p>${esc(a?L(a.quote):t('从哪里出发，用什么办法，自己选。','Choose where your story begins.'))}</p></div>`,
   panel:tab==='main'?main(c,p):`<div class="subHead">${Kit.icon('profile:main','back',t('返回','Back'))}<h1>${pages[tab]()}</h1></div>${tab==='talents'?talents(c,p):tab==='more'?more(c,p):Legacy.editor()}`
  }
 }
 function open(k){
  if(ui!=='new'||k!=='main'&&!pages[k])return;
  tab=k;refresh(false);const box=Kit.region('panel');if(box)box.scrollTop=0
 }
 return {view,open,reset:()=>{tab='main'}}
})();
