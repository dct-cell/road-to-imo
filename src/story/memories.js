/* IDs are stored only after actual outcomes. CGs cannot change marks, eligibility, or RNG. */
const Memories=(()=>{
 const heroes=['heroF','heroM','lemmaClear','dctClear','aili','fish','koiStudy','dreamStudy','wizard','mao','snooze','lan','gold','taishiGold'];
 const others=['peerA','peerB','peerC','teachA','teachB','teachC'];
 // The original 19 gallery keys must stay at their saved offsets.
 const roster=heroes.slice(0,-1).concat(others,heroes.at(-1)),mains=['rival','peer','coach'];
 const chapters=[1,4,7,10];
 const keyFor=(k,i)=>heroes.includes(k)&&i<4?'panel-'+k+'-'+chapters[i]:'cg-'+k+'-'+i;
 const flags=k=>others.includes(k)?10:k==='dctClear'?20:19;
 const enabled=(k,i)=>{
    if(i<0||i>=flags(k))return false;
    if(i===17)return k==='taishiGold'||k==='koiStudy';
    if(i===19)return k==='dctClear';
    if(i!==15&&i!==16)return true;
    if(i===15&&k==='dctClear')return false;
    return k==='heroF'||Cast.all.some(v=>v?.art===k&&v.girl)
 };
 const slots=k=>numbers(flags(k)).filter(i=>enabled(k,i));
 const idOf=(k,i)=>roster.indexOf(k)*20+i;
 const fromId=id=>({k:roster[Math.floor(id/20)],i:id%20});
 const valid=id=>{
   const {k,i}=fromId(id);return Number.isInteger(id)&&id>=0&&!!k&&i<flags(k)
 };
 const slot=id=>'artPage'+id;
 const seen=(p,id)=>!!p?.stats?.[slot(id)];
 const day=p=>Math.max(1,(p.grade-1)*4+p.term);
 const hero=(p,i)=>idOf(Cast.art(p),i);
 const link=(p,who,i)=>idOf(Theatre.personKey(p,who),i);
 const large=(id,cl='bigMemory')=>{
   const {k,i}=fromId(id);return Theatre.art(keyFor(k,i),cl)
 };
 const installed=id=>{const {k,i}=fromId(id);return valid(id)&&enabled(k,i)&&ART_IDS.has(keyFor(k,i))};
 const data={
  story:[
   ['名单上的名字','On the list','通过第一道正式晋级关。中国路线可通过高联进入省队。','Advance past the first qualifier, such as the High School League in China.'],
   ['清晨出发','Early train','取得下一轮资格，带上行李出发。','Secure your place in the next round and set out.'],
   ['集训邀请','An invitation to camp','通过全国阶段选拔，例如从 CMO 进入国家集训队。','Pass the national stage, such as qualifying for national training through CMO.'],
   ['新的床位','A bunk of your own','在全国阶段晋级，迎来集训第一天。','Advance at the national stage and arrive at camp.'],
   ['最后一道关之前','One step from the final','通过终选前的选拔，例如中国国家集训队第一阶段。','Pass a late trial, such as the first stage of China’s selection camp.'],
   ['窗边的位置','A desk by the window','通过后期选拔，准备下一轮。','Earn a place in the next trial after a late selection round.'],
   ['六人名单','The six names','入选 IMO 代表队。','Make the IMO team.'],
   ['第一个电话','My first call','入选 IMO 代表队，给家里报喜。','Share the news of your IMO selection with your family.'],
   ['这一次，过了','I made it this time','曾在某轮止步，后来通过同一项选拔。','Pass a selection round that stopped you in an earlier cycle.'],
   ['站到一起','Our team photo','入选 IMO 代表队，留下全队合照。','Make the IMO team and take a photo together.'],
   ['收起成绩单','Putting the paper away','一次正式选拔未能晋级。所有轮次共用这一幅。','Miss a qualifying cutoff. All such results share this illustration.'],
   ['直通冬令营','Straight to winter camp','通过中国女子数学奥林匹克获得冬令营直通资格。','Earn a direct CMO place at the China Girls’ Mathematical Olympiad.'],
   ['EGMO 四人队','The EGMO team','通过女生选拔，进入 EGMO 代表队。','Qualify for the EGMO team.']
  ],
  peer:[
    ['纸船','A paper boat','一至三年级与这位同学见面。','Meet this classmate in Grades 1–3.'],
    ['共读','A shared book','四至六年级与这位同学见面。','Meet this classmate in Grades 4–6.'],
    ['两本草稿','Side by side','初中与这位同学见面。','Meet this classmate in Grades 7–9.'],
    ['书里的便签','A note between pages','高中与这位同学见面。','Meet this classmate in Grades 10–12.'],
    ['隔空击掌','High five','通过首轮正式选拔。','Advance from the opening qualifier.'],
    ['送站','A farewell at the station','获得下一轮资格，同学前来送行。','Leave for the next round after the opening qualifier.'],
    ['小小的庆祝','A little celebration','通过全国阶段选拔。','Pass the national stage.'],
    ['好消息传来了','The news gets around','入选 IMO 代表队。','Make the IMO team.'],
    ['一起看卷子','Another look','中学阶段至少见面两次，并在比赛后找这位同学。','Meet twice in secondary school, with at least one meeting after a contest.'],
    ['下次我出题','My turn next time','与这位同学一起走到生涯结局。','Reach the end of your career with this classmate.']
  ],
  coach:[
    ['桌上的拼图','Puzzle pieces','一至三年级参加指导或小组训练。','Try a guided session or group training in Grades 1–3.'],
    ['三角尺','The set square','四至六年级参加指导或小组训练。','Try a guided session or group training in Grades 4–6.'],
    ['镜头前的板书','On camera','初中参加一次线上训练。','Take an online lesson in Grades 7–9.'],
    ['红笔停住了','The red pen pauses','高中接受指导或批改。','Get coaching or written feedback in Grades 10–12.'],
    ['推门报喜','Good news at the door','通过首轮正式选拔。','Advance from the opening qualifier.'],
    ['集合出发','All aboard','通过首轮选拔，随队出发。','Set off for the next round.'],
    ['集训教室','Welcome to camp','通过全国阶段选拔。','Pass the national stage.'],
    ['台下的掌声','Applause','入选 IMO 代表队。','Make the IMO team.'],
    ['一杯热茶','A cup of tea','中学参加比赛后，再找教练指导或批改。','Seek coaching or feedback after a contest in secondary school.'],
    ['最后一课','The last lesson','走到生涯结局。','Reach the end of your career.']
  ]
 };
 function info(id){
   const {k,i}=fromId(id);
   if(i===18)return {title:t('六题全解 · 满分金牌','Perfect Gold · 42/42'),hint:t('在同一届 IMO 正赛拿到六个 7 分。','Score seven on all six problems at a single IMO.')};
   if(i===19)return {title:t('从洛杉矶到剑桥','From LA to Cambridge'),hint:t('dct 在 MPfG 主赛取得证明轮邀请。','As dct, earn a Math Prize Olympiad invitation.')};
   if(k==='taishiGold'&&i===17)return {title:t('红蓝折线','Red and blue'),hint:t('太师入选 IMO 代表队，左手蓝，右手红。','Make the IMO team as Taishi. Blue in his left hand, red in his right.')};
   if(k==='taishiGold'&&i===14)return {title:'Xterfusion · TRACK LOST',hint:t('太师在正式选拔中落选。','Miss a qualifying cutoff as Taishi.')};
   if(k==='koiStudy'&&i===17)return {title:t('主场优势','Home Advantage'),hint:t('以高联成绩进入广东省队，来到同届 CMO 赛场。','Make Guangdong’s provincial team through the League and arrive at that season’s CMO.')};
   if(heroes.includes(k)&&i<4){
     const start=chapters[i],idx=Math.max(0,heroes.indexOf(k)-1);
     const story=SCENES.find(a=>a.id==='cast-'+idx+'-'+start);
     return {title:story?L(story.title):gradeName(start),hint:t(`在${gradeName(start)}至${gradeName(start+2)}回应这段人物故事。`,`Respond to this character’s story in Grades ${start}–${start+2}.`)}
   }
   const a=k.startsWith('peer')?data.peer[i]:k.startsWith('teach')?data.coach[i]:data.story[i-4];
   return {title:t(a[0],a[1]),hint:t(a[2],a[3])}
 }
 // Remember the gallery across runs on this device. No names or outcomes
 // in the cross-run index, just the IDs of drawings the player has seen.
 const storage='road-imo-cg-v3';
 const book=new Set();
 function restore(){
   try{
     const saved=JSON.parse(readLocal(storage)||'[]');
     if(Array.isArray(saved))for(const n of saved)if(valid(n))book.add(n)
   }catch{}
 }
 restore();
 function collect(ids){
   if(!ids.some(id=>valid(id)&&!book.has(id)))return;
   restore();
   for(const id of ids)if(valid(id))book.add(id);
   storeLocal(storage,JSON.stringify([...book]))
 }
 function unlock(p,ids){
   const pages=[];
   if(!p||p.lab)return pages;
   for(const id of new Set(ids)){
      if(!valid(id)||!installed(id))continue;
      if(!seen(p,id)){(p.stats??={})[slot(id)]=day(p);pages.push(id)}
   }
   collect(pages);
   return pages
 }
 function story(p,s){
   const m=s?.id?.match(/^cast-(\d+)-(1|4|7|10)$/);
   if(m&&+m[1]===Cast.index(p))unlock(p,[hero(p,chapters.indexOf(+m[2]))])
 }
 function training(p,k){
    if(!p||p.lab)return;
    const guided=['coach','letter','peer','online'].includes(k),feedback=['coach','letter','online'].includes(k);
    const ids=[];
    if(p.grade<=6&&guided)ids.push(link(p,'coach',p.grade<=3?0:1));
    if(p.grade>=7&&p.grade<=9&&['video','online'].includes(k))ids.push(link(p,'coach',2));
    if(p.grade>=10&&feedback)ids.push(link(p,'coach',3));
    if(p.grade>=7&&feedback&&p.record.some(r=>r.grade>=7))ids.push(link(p,'coach',8));
    return unlock(p,ids)
 }
 function meeting(p,n){
   const who=n===1?'rival':'peer',group=Math.floor((p.grade-1)/3);
   const ids=[link(p,who,group)];
   if(group>=2&&((p.stats?.['meetPal'+n]||0)+(p.stats?.['meetDate'+n]||0))>=2&&p.record.some(r=>r.grade>=7))ids.push(link(p,who,8));
   return unlock(p,ids)
 }
 function arrive(p){if(p?.phase==='event'&&HomeCourt.eligible(p,p.agenda?.[p.pos]))unlock(p,[hero(p,17)])}
 function finish(p){
   if(!p||p.lab||p.phase!=='end')return;
   unlock(p,mains.map(who=>link(p,who,9)))
 }
 const league='全国高中数学联赛',cmo='CMO 冬令营';
 const routeShots={
    USA:[[4],[5],[6,7],[8,9]],GBR:[[4],[5],[6,7],[8,9]],
    RUS:[[4],[],[5],[6],[7],[8,9]],ROU:[[4],[5],[6,7],[8],[9]],
    IND:[[4],[5],[6,7]],ZAF:[[4],[5],[6,7]],IRN:[[4],[5],[6,7]],
    JPN:[[4,5],[6,7]],KOR:[[4,5],[6,7],[8,9]],
    IRL:[[4,5]],SGP:[[4,5],[6,7]],VNM:[[4,5],[6,7]],
    FRA:[[4,5],[6,7]],AUS:[[4,5],[6,7]],BRA:[[4,5],[6,7]],
    FIN:[[4,5],[6,7]],CAN:[[4,5],[6,7]],HKG:[[4,5],[6,7]],
    NZL:[[4],[5],[6,7]]
 };
 const required=v=>!v.practice&&!v.side&&!v.drill&&!v.revisit&&!v.final&&(v.line??v.pass)>0;
 function advancement(p,e){
    if(p.id==='CHN'){
       if(e.n===league)return [4,5];
       if(e.n===cmo)return [6,7];
       if(e.n==='国家集训队第一阶段')return [8,9];
       return []
    }
    const stages=(p.agenda||[]).filter(v=>v.coh===e.coh&&required(v));
    const idx=stages.findIndex(v=>v.n===e.n&&v.when===e.when);
    return (routeShots[p.id]?.[idx]||[]).slice()
 }
 function localHints(p){return GalleryHints.hints(p,routeShots)}
 function phases(p,e,status){
    if(!p||p.lab||!e||e.practice||e.drill||e.revisit)return [];
    if(WorldStage.world(e))return status==='imoPerfect'&&p.cup===e.coh?[18]:[];
    if(WorldStage.isMain(e))return status==='mpInvite'&&p.id==='USA'&&p.girl&&Cast.index(p)===2?[19]:[];
    if((e.side==='girls'||e.side==='egmo'||e.direct==='CMO')&&(!p.girl||!enabled(Cast.art(p),16)))return [];
    if(status==='egmonot'||status==='out'&&e.side==='girls'||status==='cut')return [14];
    if((status==='egmo'||status==='in')&&e.side==='girls'&&p.girl)return [16];
    if(status==='direct'){
       // A previously earned CGMO place is not a second qualification or a defeat.
       if(e.n===league)return [];
       if(e.direct&&p.girl&&p.id==='CHN')return [15];
       return []
    }
    if(status!=='team'&&status!=='next')return [];
    const order=status==='team'?[10,11,13]:advancement(p,e);
    if(status==='team'&&Cast.art(p)==='taishiGold')order.splice(1,0,17);
    const last=p.record.find(r=>r.name?.zh===e.n&&r.when<e.when&&['next','team','cut','direct'].includes(r.status));
    if(last?.status==='cut')order.splice(1,0,12);
    return order
 }
 function earned(p,nums){
   const all=nums.map(i=>hero(p,i));
   const support=nums.includes(10)?[7]:nums.filter(i=>[4,5,6].includes(i));
   for(const i of support)for(const who of mains)all.push(link(p,who,i));
   return all
 }
 function saveResult(p,e,status){
   const nums=phases(p,e,status);
   unlock(p,earned(p,nums));
   return nums
 }
 // On import the gallery is staged until the entire save has passed validation.
 // This prevents previewing or cancelling a file from unlocking other artwork.
 const staged=new WeakMap();
 function packet(){return [...book].sort((a,b)=>a-b)}
 function stage(p,list){
    if(list===undefined)return p;
    if(!Array.isArray(list)||list.length>roster.reduce((n,k)=>n+flags(k),0)||list.some(id=>!valid(id))||new Set(list).size!==list.length)
       throw Error('Invalid gallery entry');
    staged.set(p,list.slice());
    return p
 }
 function accept(p){
    if(p&&staged.has(p)){collect(staged.get(p));staged.delete(p)}
 }
 function sync(p){
   if(!p||p.lab)return;
   const ids=[];
   for(const k of Object.keys(p.stats||{}))if(/^artPage\d+$/.test(k)&&p.stats[k])ids.push(Number(k.slice(7)));
   // A pre-gallery save may contain already completed story and exam records.
   // Recover only evidenced outcomes; an invitation on its own is insufficient.
   for(const id of p.storyIds||[]){
     if(Legacy.wasSkipped(p,id))continue;
     const m=id.match(/^cast-(\d+)-(1|4|7|10)$/);
     if(m&&+m[1]===Cast.index(p))ids.push(hero(p,chapters.indexOf(+m[2])))
   }
   for(const rec of p.record||[]){
      if(!['next','team','cut','direct','egmo','egmonot','imoPerfect','mpInvite'].includes(rec.status))continue;
      const e=p.agenda.find(a=>a.when===rec.when&&a.n===rec.name.zh);
      if(e)ids.push(...earned(p,phases(p,e,rec.status)))
   }
   if(p.girl&&(p.wins||[]).includes('EGMO'))ids.push(hero(p,16));
   collect(ids)
 } function actual(p){
    const x=p?.ex;
    if(p?.phase!=='report'||p.lab||!x||x.pi!==x.papers.length-1||!x.papers.every(b=>b.closed))return [];
    return phases(p,x.event,x.result?.status)
 }
 const known=(p,id)=>valid(id)&&(seen(p,id)||book.has(id));
 function byRole(p,n=0){
   if(n===0||!p.rival)return Cast.art(p);
   const a=[Cast.art(p),...mains.map(w=>Theatre.personKey(p,w))];
   return a[n]||a[0]
 }
 function gallery(p,n=0){
   if(!p||p.lab)return;
   const preview=ui==='new';
   if(!preview)sync(p);
   const tabs=preview?[displayName(p)]:[displayName(p),L(p.rival),L(p.friend),L(p.coach)];
   const k=byRole(p,n),active=heroes.includes(k),who=active?0:n;
   const count=flags(k);
   const ordering=active?[4,5,6,7,8,9,10,11,12,13,18,0,1,2,3,14,17,15,19,16]:[0,1,2,3,4,5,6,7,8,9];
   const items=ordering.filter(i=>enabled(k,i)&&(!active||p.girl||i!==15&&i!==16&&i!==19)).map(i=>idOf(k,i));
   const number=items.filter(id=>known(p,id)&&installed(id)).length;
   const section=i=>!active?'':i===4?t('晋级','Selection'):i===0?t('成长','Growing up'):i===14?t('落选','Setback'):i===17?t('角色专属','Character event'):i===15||i===19?t('女生选拔','Girls’ selection'):'';
   const strip=preview?btn('looks',ic('back')+t('四季立绘','Outfits'),'inkBtn mini'):tabs.map((v,i)=>btn('collection:'+i,esc(v),who===i?'inkBtn mini':'mini')).join('');
   const hints=localHints(p);
   const cards=items.map(id=>{
     const {i}=fromId(id),earned=known(p,id),ready=earned&&installed(id),h=section(i),entry=info(id);
     const stamp=p.stats?.[slot(id)];
     const when=!active&&i===9&&stamp<=36?t('多年后','Years later'):stamp>0&&stamp<=48?gradeName(Math.ceil(stamp/4)):t('已收藏','Collected');
     const condition=i>=17?entry.hint:active||i>=4&&i<=6?hints[i]||entry.hint:entry.hint;
     const tease=earned&&!ready?t('这幅插图还在绘制中。','This illustration is in progress.'):condition;
     const art=ready?large(id,'cgPrint'):`<span class="cgLocked"><i>◇</i><span>${esc(tease)}</span></span>`;
     return (h?`<h3 class="cgHeading">${h}</h3>`:'')+
       btn('picture:'+id+':'+who,art+`<span class="cgPrintTitle">${esc(entry.title)}${ready?`<em>${esc(when)}</em>`:''}</span>`,'cgThumb'+(ready?'':' pending'),!ready)
   }).join('');
   return pop(t('剧情图鉴','Event gallery'),`<div class="cgTabs">${strip}</div><div class="cgHead">${esc(tabs[who])}<b>${number} / ${items.length}</b></div><div class="cgGrid">${cards}</div>`+hint(t('图鉴在不同周目间保留。导出生涯也会带上已收集的插图进度。点击插图查看原画。','Your collection carries over to new runs and exports with your save. Select an unlocked scene for a full view.'))+
     actions(preview?btn('close',t('返回选人','Back to characters'),'inkBtn'):btn('memories',t('校园相册','School album'),'inkBtn')))
 }
 function show(p,id,tab){
    if(!p||p.lab||!valid(id))return;
    const {k}=fromId(id),key=byRole(p,tab),count=flags(k);
    if(k!==key||!known(p,id)||!installed(id))return gallery(p,tab);
    const sequence=heroes.includes(k)?[4,5,6,7,8,9,10,11,12,13,18,0,1,2,3,14,17,15,19,16]:Array.from({length:count},(_,i)=>i);
    const ids=sequence.filter(i=>enabled(k,i)).map(i=>idOf(k,i)).filter(n=>known(p,n)&&installed(n)&&(p.girl||!heroes.includes(k)||fromId(n).i<15||[17,18].includes(fromId(n).i)));
    const index=ids.indexOf(id);
    if(index<0)return gallery(p,tab);
    const entry=info(id),i=fromId(id).i;
    const spoken=i>=18?extraLine(k,i):k==='taishiGold'&&[14,17].includes(i)?lines[i]:i===17?null:heroes.includes(k)&&i>=4&&i!==14?(PersonalLines[k]?.[i-4]||lines[i]):others.includes(k)&&i===9?['多年后，你们再翻到这张毕业时的照片。','Years later, you find this photo from graduation.']:null;
    const nav=(i,title)=>ids[i]!==undefined?btn('picture:'+ids[i]+':'+tab,title,'mini'):'';
    return pop(entry.title,`<div class="printGallery"><div class="printImage">${large(id,'fullPrint')}</div>`+
     `<div class="cgNote">${esc(spoken?t(...spoken):entry.hint)}</div>`+
     actions(btn('collection:'+tab,t('返回图鉴','Gallery'),'inkBtn mini')+nav(index-1,t('上一幅','Previous'))+nav(index+1,t('下一幅','Next')))+`</div>`)
 }
 function linkTo(p,id,label){
   if(!p||p.lab||!known(p,id)||!installed(id))return '';
   const n=[0,1,2,3].find(i=>byRole(p,i)===fromId(id).k);
   return n===undefined?'':btn('picture:'+id+':'+n,t('图鉴 · ','Art · ')+esc(label||info(id).title),'mini memoryIcon')
 }
 function mini(p,group){
    return (group||[]).filter(installed).map(id=>linkTo(p,id)).join('')
 }
 function strip(p){
   if(!p||p.lab)return '';
   const who=Classmates.partner(p)===1?'rival':Classmates.partner(p)===2?'peer':null;
   const gallery=btn('collection:0',t('剧情图鉴','Event gallery'),'mini');
   return gallery+(who&&p.phase==='end'?linkTo(p,link(p,who,9),L(p[who==='peer'?'friend':who])):'')
 }
 function hurdle(p,e){
   return p.id==='CHN'?e.n===league?t('这次没进省队','No provincial team place this time'):
    e.n===cmo?t('这次没进国家集训队','No national training place this time'):
    e.n==='国家集训队第一阶段'?t('这次止步国集第一阶段','Out after the first stage of trials'):
    e.final?t('这次没进国家队','No national team place this time'):t('这次未能晋级','No place in the next round'):
    e.final?t('这次没进国家队','No national team place this time'):t('这次未能晋级','No place in the next round')
 }
 const perfectWords={
   dctClear:['洛杉矶那边天还没亮。电话一接通，我妈先问了句，“第六题后来想通了吗？”','It was still dark in LA. Mom picked up and asked, “Did you ever figure out number six?”'],
   taishiGold:['草稿铺满了桌子。最后交上去的那条路，倒是我绕回来才发现的。','Drafts covered the table. I only saw my final proof on my way back from a detour.'],
   fish:['他们说拍照时别动。我努力了，可尾巴一甩，金牌也跟着飞了起来。','They told me to hold still for the photo. I tried, but my tail flicked and the medal flew up with it.'],
   gold:['我把六个七分存进了那台旧电脑，文件名就叫“从巴东出发”。','I saved the six sevens on my old laptop under “From Badong.”'],
   heroF:['有道题我在心里重做了整整一夜。现在我终于能把草稿收起来了。','I spent all night going over one problem in my head. Now I can put the draft away.'],
   heroM:['看到第六个七分，回过神来，拳头已经举起来了。','When I saw the sixth seven, my fist was in the air before I knew it.'],
   lemmaClear:['等了一个下午的小引理，最后只占了两行。我想把那两行裱起来。','I waited all afternoon for one little lemma. The proof took two lines. I want to frame them.'],
   snooze:['颁奖前我还睡了一小觉。醒来看见六个七分，又把成绩单读了一遍。','I caught a nap before the ceremony. I woke to six sevens and had to read the score sheet twice.'],
   aili:['这回不用猜哪一步能多拿一点分了。星盘本的最后一页，正好画六颗星。','No wondering where I might pick up another mark. There’s room for six stars on the last page of my notebook.'],
   dreamStudy:['隔着人群，队友抬起了手。我也把手举起来。那一下，比报分的声音还响。','Across the crowd my teammate raised a hand. I raised mine. Our high five was louder than the announcement.'],
   wizard:['最后一张牌早就摊开了。大家还在等我变魔术，我只好又把六个七分念了一遍。','My last card was on the table. Everyone was waiting for a trick, so I read out the six sevens again.'],
   mao:['平时最后一组总要有人帮我数。今天我自己数，六题，六个七分。回去给猫加餐。','I usually need help counting the last set. Today I counted all six sevens myself. Extra treats for the cat tonight.'],
   koiStudy:['锦鲤书签还夹在那道错题上。今晚回去，我要把正确的解法贴在旁边。','My koi bookmark is still marking that old mistake. Tonight I’ll stick the proof beside it.'],
   lan:['六个七分。书包上那套小锅碗瓢盆一路叮当响，进了会场才安静下来。','Six sevens. The tiny pots and pans on my bag jingled all the way to the ceremony.']
 };
 const extraLine=(k,i)=>i===18?perfectWords[k]||lines[18]:lines[i];

 const lines={
  4:['我沿着名单从上往下数，读到自己的名字，又从头读了一遍。','I read down the list, found my name, then started again from the top.'],
  5:['出发前，我把那张改过三遍的草稿塞进了背包的外袋。','I tucked the draft I’d rewritten three times into the outside pocket of my bag.'],
  6:['听见我的名字时，我差点忘了起身去接那张入营证。','When my name was called, I nearly forgot to stand up and take my camp pass.'],
  7:['床铺旁边有张空桌子。我先把最旧的那本笔记摆了上去。','A desk stood by the bed. The first thing I set on it was my oldest notebook.'],
  8:['走廊尽头有人朝我招手。到下一轮，我们还能坐在同一间教室里。','Someone waved from the end of the hall. We’d be sitting in the same room for the next round.'],
  9:['窗边的桌子还空着。我把新削好的铅笔放在桌上。','The desk by the window was free. I put down a freshly sharpened pencil.'],
  10:['掌声响起来。我回过头，才发现大家都在看我。','I turned at the sound of applause. Everyone was looking at me.'],
  11:['电话接通了。准备好的那一长串话，只说出了一句：“我进了！”','The call went through. All that came out of my long speech was “I made it!”'],
  12:['上次的成绩单还在。今天终于能把它收起来了。','I still had the old result sheet. Today I could finally put it away.'],
  13:['快门响过，有人说没准备好。于是我们又往中间挤了挤。','After the shutter clicked, someone said they weren’t ready. We all squeezed in a little closer.'],
  18:['六个七分。我把成绩单往旁边挪了挪，让队友也能看见。','Six sevens. I slid the score sheet over so my teammates could see it too.'],
  19:['下一场要回洛杉矶，在自己的学校写四道证明。我决定把今天没想清楚的那一步先补上。','Back home in Los Angeles, I’ll write four proofs at my own school. First, I want another look at the step I missed today.'],
  14:['等等，怎么冲我来了？音晶碎了……还好，草稿还在。','Wait, why are they coming at me? There goes the crystal… At least I saved my notes.'],
  17:['左手蓝，右手红。绕了这么多弯，最后这一下，我接住了。','Blue on the left, red on the right. After all those twists, I finally caught them both.'],
  15:['女奥带来的这张冬令营入场券，我要亲手交给教练看。','I wanted to show my coach the winter camp invitation I’d earned at CGMO.'],
  16:['地图摊开，我们四个凑到了一起。','We spread out the map and all four of us leaned in.']
 };
 const sequence=new WeakMap();
 function change(p,k){
   if(p?.phase!=='report')return;
   const all=actual(p);
   if(!all.length||!Number.isInteger(k)||k<0||k>all.length)return;
   sequence.set(p.ex,k);
   refresh(false)
 }
 // 赛后画面。返回画面、台词和序号，由结算页排版。
 function scene(p,e,line){
   const all=actual(p);
   if(!all.length)return null;
   const index=Math.min(all.length-1,sequence.get(p.ex)||0),n=all[index],id=hero(p,n);
   if(!installed(id))return null;
   const gold=Cast.art(p)==='taishiGold',special=n===14&&!gold;
   const title=n===14&&gold?'Xterfusion':special?(p.ex.result.status==='egmonot'?t('这次没进 EGMO 代表队','No EGMO place this time'):hurdle(p,e)):info(id).title;
   const recorded=n>=18?extraLine(Cast.art(p),n):PersonalLines[Cast.art(p)]?.[n-4]||lines[n];
   const hostLine=n===6?HomeLines.after(p,e):null;
   const text=hostLine?phrase(hostLine.line,p):special?phrase(line.line,p):t(...recorded);
   const person=special?line.speaker:'hero',who=person==='hero'?displayName(p):L(p[person==='peer'?'friend':person]||p.hero);
   return {id,index,count:all.length,title,text,who,art:large(id,'backdrop')}
 }
 function egmo(p,e,status){
   if(p?.lab||e?.side!=='girls'||!e.from?.length)return;
   const list=phases(p,e,status);
   if(!list.length)return;
   const id=hero(p,list[0]);
   if(!installed(id))return;
   return pop(titleOf(e),`<div class="playback paintedAlbum">${large(id,'awardPrint')}</div>
    <div class="paintedLine"><b>${esc(info(id).title)}</b><p>${esc(L(p.banner))}</p></div>`+
    actions(linkTo(p,id,t('看原画','View art'))+btn('close',t('继续生涯','Continue'),'inkBtn')))
 }
 function mood(p){
    const ex=p?.ex;
    if(!ex||p.phase!=='report')return 'exam';
    if(ex.pi+1<ex.papers.length||!ex.papers.every(x=>x.closed))return 'study';
    const s=ex.result?.status;
    if(s==='cut'||s==='egmonot')return 'failure';
    if(['team','direct','egmo','next'].includes(s))return 'success';
    if(s==='weighted')return 'study';
    const r=ex.max?ex.score/ex.max:0;
    return r>=.75?'success':r<.45?'failure':'study'
 }
 const total=roster.reduce((n,k)=>n+slots(k).length,0);
 const unlockedCount=()=>{restore();return [...book].filter(installed).length};
 const lobby={actor:'all',earned:true,page:0};
 function credit(k){
    if(k==='heroF')return t('自选 · 女生','Custom · Girl');
    if(k==='heroM')return t('自选 · 男生','Custom · Boy');
    const n=heroes.indexOf(k);
    if(n>=2){const cast=Cast.all[n-1];return L(cast.nickname||cast.name)}
    const label=(k.startsWith('teach')?t('教练 ','Coach '):t('同窗 ','Classmate '))+k.slice(-1);
    const p=savedGame;
    if(!p||p.lab)return label;
    const who=mains.find(w=>Theatre.personKey(p,w)===k);
    return who?label+' · '+L(who==='peer'?p.friend:p[who]):label
 }
 const allChapters=()=>roster.flatMap(k=>slots(k).map(i=>idOf(k,i)));
 function parts(){
   const group=allChapters().filter(id=>lobby.actor==='all'||fromId(id).k===lobby.actor);
   const ready=group.filter(id=>book.has(id)&&installed(id));
   return {group,ready,visible:lobby.earned?ready:group}
 }
 function browse(action,value){
    if(ui!=='start')return;
    restore();
    if(action==='actor'){lobby.actor=roster.includes(value)?value:'all';lobby.page=0}
    if(action==='filter'){lobby.earned=value!=='all';lobby.page=0}
    if(action==='page'&&Number.isSafeInteger(+value))lobby.page=Number(value);
    if(!action){lobby.earned=true;lobby.actor='all';lobby.page=0}
    const {group,ready,visible}=parts(),per=9,end=Math.max(0,Math.ceil(visible.length/per)-1);
    lobby.page=clamp(lobby.page,0,end);
    const buttons=btn('collectionHome:filter:got',t('已解锁','Unlocked'),lobby.earned?'mini inkBtn':'mini')+
     btn('collectionHome:filter:all',t('全部图鉴','All scenes'),!lobby.earned?'mini inkBtn':'mini')+
     btn('keepsakes',t('纪念物','Keepsakes'),'mini');
    const options=Object.fromEntries([['all',t('全部人物','All characters')],...roster.map(k=>[k,credit(k)])]);
    const controls=`<div class="galleryFilters"><div class="cgTabs">${buttons}</div><label>${t('人物','Character')} ${select('galleryActor',options,lobby.actor)}</label></div>`;
    const cards=visible.slice(lobby.page*per,lobby.page*per+per).map(id=>{
       const known=book.has(id)&&installed(id),data=info(id);
       const tile=known?large(id,'cgPrint'):`<span class="cgLocked"><i>◇</i><span>${esc(data.hint)}</span></span>`;
       return btn('homePicture:'+id,tile+`<span class="cgPrintTitle">${esc(data.title)}<em>${esc(credit(fromId(id).k))}</em></span>`,'cgThumb'+(known?'':' pending'),!known)
    }).join('');
    return renderHomeGallery(controls,ready.length,group.length,cards,end,options[lobby.actor])
 }
 function renderHomeGallery(controls,found,count,cards,end,name){
    const empty=`<div class="cgBlank"><h3>${t('还没有收藏这组画面','No scenes collected here yet')}</h3><p>${t('回应一段人物故事，就能解锁第一幅原画。也可以打开“全部图鉴”查看触发条件。','Respond to a character story to collect your first illustration. Open All scenes to see the requirements.')}</p>${actions(btn('collectionHome:filter:all',t('查看解锁条件','See requirements'),'inkBtn')+btn('saves',t('导入生涯','Import a save'),'mini'))}</div>`;
    const pager=end?`<div class="cgPager">${btn('collectionHome:page:'+(lobby.page-1),ic('back')+t('上一页','Previous'),'mini',lobby.page<=0)}
      <b>${lobby.page+1} / ${end+1}</b>${btn('collectionHome:page:'+(lobby.page+1),t('下一页','Next')+ic('arrow'),'mini',lobby.page>=end)}</div>`:'';
    return pop(t('CG 图鉴','CG gallery'),`<section class="cgLobby">${controls}<div class="cgHead">${esc(name)}<b>${found} / ${count}</b></div>`+
      (cards?`<div class="cgGrid">${cards}</div>`:empty)+pager+hint(t('图鉴跨周目保存。更换游戏文件、浏览器或设备前，请从旧版导出生涯，再到新版的“存档”中导入。','Your collection carries across careers. Before changing files, browsers or devices, export your old career and import it under Saves.'))+'</section>')
 }
 function homePicture(id){
    if(ui!=='start')return;
    const {ready,visible}=parts(),pos=ready.indexOf(id);
    if(pos<0)return browse('stay');
    lobby.page=Math.floor(visible.indexOf(id)/9);
    const {k,i}=fromId(id),data=info(id),line=i>=18?extraLine(k,i):k==='taishiGold'&&[14,17].includes(i)?lines[i]:heroes.includes(k)&&i>=4&&i<14?PersonalLines[k]?.[i-4]||lines[i]:null;
    return pop(credit(k)+' · '+data.title,`<div class="printGallery"><div class="printImage">${large(id,'fullPrint')}</div>
     <div class="cgNote">${esc(line?t(...line):data.hint)}</div>`+
     actions(btn('collectionHome:stay',t('返回图鉴','Back to gallery'),'mini inkBtn')+
      (pos?btn('homePicture:'+ready[pos-1],ic('back')+t('上一幅','Previous'),'mini'):'')+
      (pos+1<ready.length?btn('homePicture:'+ready[pos+1],t('下一幅','Next')+ic('arrow'),'mini'):''))+'</div>')
 }

 return {browse,homePicture,total,unlockedCount,packet,stage,accept,gallery,show,scene,change,story,training,meeting,finish,arrive,sync,saveResult,egmo,mood,mini,strip,phases,actual,known,hero,info,installed,keyFor,fromId,roster,flags,slots,byRole,idOf}
})();
