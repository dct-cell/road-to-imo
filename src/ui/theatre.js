/* Stage, character room and the recurring school day. */
const Theatre=(()=>{
 const pp=s=>esc(phrase(s));
 const cls=x=>String(x||'').replace(/[^A-Za-z0-9-]/g,'');
 const two=n=>String(n).padStart(2,'0');
 const view=()=>ui==='life'?(game.phase==='plan'&&game.pending?'story':game.phase):ui;
 const art=(name,style='')=>'<span class="illustration vn-'+cls(name)+' '+cls(style)+'" aria-hidden="true">'+(name==='cg-taishiGold-14'?TrackLost.mark():/^cg-.*-18$/.test(name)?'<span class="perfectBadge"><i>IMO</i><b>42 / 42</b></span>':'')+'</span>';
 const avatar=(name,type='')=>'<span aria-hidden="true" class="portrait '+cls(type)+' vn-'+cls(name)+'"></span>';
 const mood=p=>Seasons.get(p);
 const campus=s=>s.place+'-'+s.season;
 const seasonTitle=s=>({spring:t('春','Spring'),summer:t('夏','Summer'),autumn:t('秋','Autumn'),winter:t('冬','Winter')})[s.season];
 const climate=s=>seasonTitle(s)+'　/　'+L(s.label);
 const bg=(key,layer='')=>art(key,'backdrop')+(layer?'<span class="shade '+cls(layer)+'" aria-hidden="true"></span>':'');
 const castName=p=>esc(displayName(p));
 const seasonOutfit=(key,s,slot=0,p={},scene='')=>{
   const {season,outfit}=s;
   const cold=outfit==='warm',light=outfit==='light';
   const hero=['lemmaClear','dctClear','aili','fish','mao','snooze','lan','gold','wizard','koiStudy','dreamStudy'].includes(key);
   // Wardrobe follows temperature, while the pose is tied to place and activity.
   let picks;
   if(hero){
     const coastal=key==='wizard'||key==='koiStudy';
     picks=[({summer:'OwnHeat',autumn:'OwnRead',winter:coastal?'OwnRain':'OwnCold',spring:''})[season]];
     if(!scene&&light&&season==='spring')picks.unshift('Light');
     if(scene==='home'||scene==='online'||scene==='talk'||scene==='class'){
       if(cold)picks.unshift('');
       else if(light)picks.unshift('Light');
     }
     if(scene==='cast-7-1'||scene==='cast-7-10')picks.unshift('');
     if(scene==='cast-3-1'||scene==='cast-3-10')picks.unshift('');
     if(scene==='cast-4-1')picks.unshift('');
     if(scene==='cast-8-1'&&season!=='autumn')picks.unshift('OwnRead');
   }else if(cold){
     picks=season==='winter'?['OwnCold','Cold']:season==='spring'?['Warm','']:['Cold','Warm']
   }else if(light){
     picks=season==='summer'?['OwnHeat','Heat']:season==='winter'?['OwnRain','Rain']:season==='spring'?['Light']:['Breeze']
   }else{
     picks=season==='summer'?['Read','OwnHeat']:season==='autumn'?['OwnRead','Read']:season==='winter'?['OwnRain','Rain','Read']:['']
   }
   if(key==='lan'&&season==='spring')picks.unshift('Spring');
   return [...picks,''].find(v=>ART_IDS.has(key+v+slot))||''
 };
 function wardrobe(p,stage=Cast.stage(p),month=0,pose=-1){
    const title=displayName(p)+' · '+t('四季立绘','Through the seasons');
    const schoolYear={...p,grade:[2,5,10][stage]},groups=[t('小学低年级','Grades 1–3'),t('小学高年级','Grades 4–6'),t('中学','Grades 7–12')];
    const strip=groups.map((s,i)=>btn('looks:'+i,s,stage===i?'current':'',false,`aria-pressed="${stage===i}"`)).join('');
    const labels=['AUS','NZL','ZAF','BRA'].includes(p.id)?[10,1,4,7]:[4,7,10,1];
    const card=n=>{
      const w=Seasons.get(p,n),key=portrait(schoolYear,'hero',w,pose>=0?pose:'gallery');
      return `<span class="lookPhoto" data-art="${esc(key)}">${bg(campus(w),'wardShade')}${avatar(key,'lookActor')}
        <span class="weatherTag">${esc(seasonTitle(w))} · ${monthName(n)}</span></span>`
    };
    if(labels.includes(month)){
       const i=labels.indexOf(month),w=Seasons.get(p,month);
       const next=labels[(i+1)%4],back=labels[(i+3)%4];
       const images=Acting.gallery(p,stage,month);
       const names=images.map(([key,j])=>btn('looks:'+stage+':'+month+':'+j,Acting.title(j),'mini '+((pose<0?0:pose)===j?'inkBtn':''))).join('');
       return pop(title,`<div class="poseNames">${names}</div><div class="detailLook">${card(month)}</div><p>${esc(L(w.line))}</p>`+
         actions(btn('looks:'+stage+':'+back,ic('back')+seasonTitle(Seasons.get(p,back)))+btn('looks:'+stage,t('全部造型','All seasons'),'inkBtn')+btn('looks:'+stage+':'+next,seasonTitle(Seasons.get(p,next))+ic('arrow'))))
    }
    pop(title,`<div class="lookTabs">${strip}</div>
      <div class="lookBook">${labels.map(m=>btn('looks:'+stage+':'+m,card(m),'lookFrame',false,`aria-label="${esc(monthName(m))}"`)).join('')}</div>`+bonusList(p)+
      '')
 }
 function identity(p,who='hero'){
   const isHero=who==='hero', isCoach=who==='coach',local=LOCALES[p.id];
   let person=p[who==='peer'?'friend':who],seed=(p.sid||0)>>>0;
   const girl=n=>local.girls.some(x=>x.en===n?.en);
   let key=isHero?Cast.art(p):isCoach?'coach':p.grade<=6?'peerYoung':'peerOlder';
   let i=Cast.stage(p);
   if(isCoach){
     const ix=local.coaches.findIndex(n=>n.en===person?.en);
     const pattern=({CHN:'10112',HKG:'10121',JPN:'10121',KOR:'10121',SGP:'01121',IRN:'10121',VNM:'10121',GBR:'01121',FRA:'01121'})[p.id]||'01210';
     i=ix<0?seed%3:Number(pattern[ix]||0);
   }else if(!isHero){
     if(girl(person)){
       const type=(p.id==='ZAF'||p.id==='IND'||p.id==='BRA'||p.id==='IRN')?2:0;
       i=who==='peer'&&girl(p.rival)?2-type:type
     }else if(who==='peer'&&!girl(p.rival)){
       key='heroM';i=Cast.stage(p);
       if(!Cast.of(p)&&!p.girl)key='aili';
     }else i=1
   }
   return {key,i}
 }
 function personKey(p,who){const {key,i}=identity(p,who);return Acting.group(p,key,i)}
 function portrait(p,who='hero',s=mood(p),scene=''){
   const {key,i}=identity(p,who);
   return Acting.image(p,key,i,s,scene)||key+seasonOutfit(key,s,i,p,scene)+i
 }
 function speaker(p,who){
    if(who==='narrator')return t('旁白','Narrator');
    if(who==='coach')return L(p.coach);
    if(who==='hero')return displayName(p);
    return L(who==='peer'?p.friend:p.rival)
 }
 function bonusList(p,compact=false){
   const rows=Cast.list(p);
   return rows.length?`<div class="traitRows${compact?' compact':''}">${rows.map((r,i)=>`<div><b title="${esc(Cast.explain(r))}"><i>${i?'✧':'✦'}</i> ${esc(L(r.name))}</b>${compact?'':`<span>${esc(Cast.explain(r,false))}</span>`}</div>`).join('')}</div>`+(!compact&&Cast.cadence(p)?`<details class="traitDetails"><summary>${t('额外成长怎么算？','How do skill bonuses work?')}</summary>${hint(esc(Cast.cadence(p)))}</details>`:''):''
 }
 const indoors=new Set(['class','home','library','camp','online','teamwork','lecture','stopwatch','exams','rainDesk','magicDesk','purpleBook','kitten','hall','origami','doupi']);
 function lightFor(place,s){
   if(['purpleBook','online','bridgeNight','exams'].includes(place))return 'night';
   if(['sunset','leaving','festival','win'].includes(place))return 'golden';
   if(['rainDesk','lockers','bus'].includes(place))return 'rain';
   if(indoors.has(place))return 'room';
   if(s.accessory==='rain')return 'rain';
   if(s.outfit==='warm')return 'frost';
   return s.season==='autumn'?'amber':'garden'
 }
 function foreground(place,s){
   const tone=lightFor(place,s);
   const front=['library','class','home','rainDesk','camp','online','lecture'].includes(place)?'deskFront':
    (!indoors.has(place)&&!['win','leaving','bus','lockers','festival','bridgeNight'].includes(place)?
     (tone==='amber'?'fgAutumn':tone==='frost'?'fgWinter':'fgGreen'):'');
   return (front&&ART_IDS.has(front)?art(front,'closeLayer'):'')+`<span aria-hidden="true" class="sunWash tone-${tone}"></span>`
 }
 const settings={
   'cast-1-1':'moat','cast-1-1-b':'moat','cast-1-4':'moat','cast-2-1':'doupi','cast-2-4':'bridge','cast-2-7':'stopwatch','cast-2-10':'stopwatch',
   'cast-3-7-a':'online','cast-3-10-a':'purpleBook','cast-3-10-b':'lecture',
   'cast-4-1':'rainDesk','cast-4-7':'lecture','cast-4-10':'lockers',
   'cast-5-7':'stopwatch','cast-5-10':'lockers',
   'cast-6-1':'bridge','cast-6-4':'bridgeNight','cast-6-10':'bridge',
   'cast-7-1':'magicDesk','cast-7-4':'magicDesk','cast-7-7':'magicDesk','cast-7-10':'magicDesk',
   'cast-8-1':'kitten','cast-8-4':'kitten','cast-8-7':'lake','cast-8-10':'kitten'
 };
 function shotFor(row,b,s){
    return settings[row.id]||(b.place==='outdoor'?campus(s):b.place)
 }
 function painted(scene,p){
   if(!scene?.id||!/^cast-\d+-(1|4|7|10)$/.test(scene.id))return '';
   const id='panel-'+Cast.art(p)+'-'+scene.min;
   return ART_IDS.has(id)?id:''
 }
 function canvas(p,index){
    if(!p||p.lab)return;
    const rows=Number.isInteger(index)?memoryRows(p):null;
    const scene=rows?rows[index]?.scene:SCENES.find(x=>x.id===p.pending);
    const key=painted(scene,p);
    if(!key)return;
    const main=btn(rows?'memories:'+index:'close',ic('back')+t('返回','Back'),'inkBtn');
    let next='',prev='';
    if(rows){
       const find=d=>{
          for(let i=index+d;i>=0&&i<rows.length;i+=d)if(painted(rows[i].scene,p))return i;
          return -1
       };
       const before=find(-1),after=find(1);
       if(before>=0)prev=btn('canvas:'+before,ic('back')+t('上一幅','Previous'));
       if(after>=0)next=btn('canvas:'+after,t('下一幅','Next')+ic('arrow'))
    }
    return pop(L(scene.title),`<section class="printGallery"><div class="printImage">${art(key,'fullPrint')}</div>${actions(main+prev+next)}</section>`)
 }
 function duet(p,other,place,both=true,beat='meet'){
    const weather=mood(p),setting=place==='outdoor'?campus(weather):place;
    const poses=Acting.duet(p,place,other,beat);
    return `<div class="duet light-${lightFor(place,weather)}${both?'':' solo'}">${bg(setting,'duetShade')}${both?avatar(portrait(p,'hero',weather,'scene'+poses[0]),'duetLeft'):''}${avatar(portrait(p,other,weather,'scene'+(both?poses[1]:0)),'duetRight')}${foreground(place,weather)}</div>`
 }
 function reportCutoff(){
   const e=game.ex?.event;if(!e||game.lab||game.ex?.train)return '';
   const val=cutoffNote(game,e);
   return val?`<p class="targetNotice">${esc(val)}</p>`:''
 }
 function memoryRows(p){
   const out=[];
   for(const [index,id] of p.storyIds.entries()){
     if(Legacy.wasSkipped(p,id))continue;
     const scene=SCENES.find(x=>x.id===id);if(!scene)continue;
     const code=p.stats?.['photo'+index]||0,day=Math.floor(code/10),pick=scene.choices[code%10-1];
     let log=p.logs.find(x=>L(x.msg).startsWith(L(scene.title)+' · '));
     if(!log&&pick&&day>0&&day<=48){
       const msg=onBoth(()=>L(scene.title)+' · '+phrase(pick.label,p)+'\n'+phrase(pick.after,p));
       log={grade:Math.ceil(day/4),term:1+(day-1)%4,msg,delta:{}}
     }
     const ctx={...p,grade:log?.grade||p.grade,term:log?.term||p.term,pos:0,left:2,agenda:[],phase:'plan'};
     const s=mood(ctx),b=TaleBook.beat(scene,ctx);
     const img=painted(scene,ctx)||shotFor(scene,b,s);
     out.push({scene,log,b,img,ctx})
   }
   return out
 }
 function album(p,j){
   const rows=memoryRows(p);
   const heading=t('校园相册','School album');
   if(j!=null&&rows[j]){
      const {scene,log,b,img,ctx}=rows[j];
      const key=painted(scene,ctx);
      const hero=key?`<div class="playback paintedAlbum">${bg(key)}</div>
       <div class="paintedLine"><b>${esc(L(scene.title))}</b><p>${esc(speaker(ctx,b.speaker))}　${pp(b.line)}</p></div>`:`<div class="playback">${bg(img,'storyShade')}${avatar(portrait(ctx,b.speaker==='narrator'?'hero':b.speaker,mood(ctx),scene.id),'albumActor')}<div class="playbackNote">
      <b>${esc(L(scene.title))}</b><p>${esc(speaker(p,b.speaker))}　${pp(b.line)}</p></div></div>`;
      return pop(heading,hero+`<p class="recallText">${pp(scene.text)}</p>`+
      (log?`<div class="memoryChoice">${esc(L(log.msg).slice(L(scene.title).length+3))}${showDelta(log.delta)}</div>`:hint(t('这段故事已经读过。','You have read this scene.')))+
      actions(btn('memories',t('全部','Album'),'inkBtn')+(key?btn('canvas:'+j,t('看原画','View art')):'')+(j?btn('memories:'+(j-1),ic('back')+t('上页','Previous')):'')+(j<rows.length-1?btn('memories:'+(j+1),t('下页','Next')+ic('arrow')):'')))
   }
   return pop(heading,Memories.strip(p)+`<div class="memoryHeader"><b>${castName(p)}</b> ${esc(hereName(p))}　${t(`${rows.length} 段回忆`,`${rows.length} ${rows.length===1?'memory':'memories'}`)}</div>${rows.length?
      `<div class="albumGrid">${rows.map(({scene,img,log},i)=>btn('memories:'+i,`${art(img,'thumb')}<span>${log?gradeName(log.grade)+'　':' '}${esc(L(scene.title))}</span>`,'photoPrint')).reverse().join('')}</div>`:hint(t('回应第一段故事后，照片会保存在这里。','Respond to a scene to add a photo.'))}`)
 }
 function quickView(p){
   const w=mood(p);
   return pop(`${town(p)} · ${climate(w)}`,`<div class="placeCard">${art(campus(w),'viewAround')}${avatar(portrait(p),'showcase')}</div><p class="recallText">${esc(L(w.line))}</p>`+
   bonusList(p)+actions(btn('looks',t('四季立绘','Outfits'))+btn('abilities',t('查看能力','See skills'),'inkBtn')+btn('schedule',t('查看赛历','Calendar'))))
 }
 const saveWarning=()=>savedOk?'':note(t('自动保存失败，请用存档菜单导出。','Auto-save failed. Export from Saves.'),'rose');
 return {personKey,wardrobe,canvas,duet,view,album,quickView,bonusList,reportCutoff,portrait,seasonOutfit,art,
  bg,avatar,mood,campus,foreground,shotFor,painted,speaker,pp,saveWarning}
})();

