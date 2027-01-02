// 同学的委托：每学年从第二学段起，有一位同学来找你，三段，一段一道题。不占训练次数，不理也没事。
// 进度记在 p.stats 里：questId 哪位同学，questYear 哪个年级，questStep 做完几段，questRight 一次做对几道，questSeen 见过谁（按位）。
const Quests=(()=>{
 const NAME='同学的委托',key=STORE+':keepsakes',cards=new Map(CURATED.filter(m=>m.hall==='quests').map(m=>[m.aid,m]));
 // 小学低、高年级，初中，高中。自己这一档见完了，就往上一档找。
 const bands=[[2,3,[4,8]],[4,6,[7,10]],[7,9,[1,3,6,9]],[10,12,[2,5,11,12]]];
 const get=(p,k)=>p?.stats?.[k]||0,card=(id,n)=>cards.get(`QUEST-${id}-${n+1}`);
 const shelf=()=>{try{const x=JSON.parse(readLocal(key)||'{}');return x&&typeof x==='object'?x:{}}catch{return {}}};
 const kept=id=>shelf()[id]||0,name=id=>L(Cast.all[id].name);
 const is=e=>e?.n===NAME;

 function choose(p){
  const at=bands.findIndex(b=>p.grade>=b[0]&&p.grade<=b[1]),seen=get(p,'questSeen'),mine=Cast.index(p);
  if(at<0)return 0;
  for(const b of [at,at+1,at-1]){
   const free=(bands[b]?.[2]||[]).filter(id=>id!==mine&&!(seen>>id&1));
   if(free.length){const least=Math.min(...free.map(kept));return pick(free.filter(id=>kept(id)===least))}
  }
  return 0
 }
 // 每个学段开始时看一眼：今年还没人来，就来一位。
 function term(p){
  if(p.lab||p.term<2||get(p,'questYear')===p.grade)return;
  const id=choose(p);if(!id)return;
  Object.assign(p.stats??={},{questId:id,questYear:p.grade,questStep:0,questRight:0,questSeen:get(p,'questSeen')|1<<id})
 }
 // 今年有没有人来找，或者已经来了。
 const canCome=p=>get(p,'questYear')===p.grade||choose(p)>0;
 // 现在能做的一段。第一段从第二学段起，后两段各晚一个学段。落下的可以在这一学年里补。
 function live(p){
  if(!p||p.lab||p.phase!=='plan'||p.pending||p.ex||get(p,'questYear')!==p.grade)return null;
  const id=get(p,'questId'),n=get(p,'questStep'),line=QUEST_LINES[id];
  return line&&n<3&&p.term>=n+2&&card(id,n)?{id,n,line,beat:line.beats[n],meta:card(id,n)}:null
 }
 const face=id=>Theatre.avatar(Cast.all[id].art+2,'face');
 const figure=(p,id,pose)=>Theatre.avatar(Acting.image(p,Cast.all[id].art,0,Theatre.mood(p),'scene'+pose),'friend');
 // 日常页最下面的卡片。
 function invite(p){
  const q=live(p);
  return q?btn('quest',`${face(q.id)}<span><strong>${esc(name(q.id))}</strong>${esc(t(...q.beat.call))}</span>${ic('chat')}`,'questCard'):''
 }
 const talk=(p,id,pose,lines,more='')=>`<div class="questTalk">${figure(p,id,pose)}<div>${lines.map(x=>`<p>${esc(t(...x))}</p>`).join('')}${more}</div></div>`;
 function open(p){
  const q=live(p);if(!q)return;
  Kit.sheet(name(q.id),talk(p,q.id,4,q.beat.say),Kit.main('questGo',t('我来看看','Let me see')))
 }
 function go(p){
  const q=live(p);if(!q)return;
  return beginPaper({n:NAME,enName:'A classmate’s request',revisit:q.meta.id,drill:true,practice:true,m:1,papers:[q.meta.kind==='p'?'60|1p7':'12|1q1'],level:q.meta.level})
 }
 // 交卷时记下这一段。三段做完得纪念物，三道都一次做对就带金边。
 function settle(p,ex){
  const id=get(p,'questId'),n=get(p,'questStep');
  if(!is(ex.event)||get(p,'questYear')!==p.grade||card(id,n)?.id!==ex.event.revisit)return false;
  p.stats.questStep=n+1;if(Daily.mark(ex.papers[0].qs[0])===0)p.stats.questRight=get(p,'questRight')+1;
  if(n===2)keep(id,get(p,'questRight')===3?2:1);
  return true
 }
 function keep(id,v){const all=shelf();if(v>(all[id]||0)){all[id]=v;storeLocal(key,JSON.stringify(all))}}
 // 做完回到日常页，同学说一句。最后一段送纪念物。
 function reply(ex){
  const p=game,id=get(p,'questId'),n=get(p,'questStep')-1;
  if(!is(ex?.event)||card(id,n)?.id!==ex.event.revisit)return null;
  const won=ex.score===ex.max,beat=QUEST_LINES[id].beats[n],last=n===2,gold=last&&get(p,'questRight')===3;
  return ()=>{
   Kit.sheet(name(id),talk(p,id,won?6:1,[won?beat.yes:beat.no,...(last?[QUEST_LINES[id].end]:[])])+(last?`<div class="keepNew">${thing(id,gold?2:1)}<strong>${esc(t(...QUEST_LINES[id].gift))}</strong>${gold?`<p>${t('三道题都一次做对，带金边。','Three right first time. It gets a gold rim.')}</p>`:''}</div>`:''),
    last?Kit.side('keepsakes',t('看纪念物','Keepsakes'))+Kit.main('close',t('收下','Keep it')):Kit.main('close',t('好','OK')));
   if(last)Motion.cheer()
  }
 }
 const banner=p=>onBoth(()=>t(`你和${name(get(p,'questId'))}一起看完了那道题。`,`You and ${name(get(p,'questId'))} went through the problem together.`));
 const button=p=>t(`告诉${name(get(p,'questId'))}`,`Tell ${name(get(p,'questId'))}`);

 const thing=(id,v)=>`<span class="keepsake${v>1?' gold':v?'':' none'}"><svg viewBox="0 0 96 96" aria-hidden="true">${KEEPSAKES[id]}</svg></span>`;
 // 纪念物：12 件，换一局也在。
 function room(){
  const ids=Object.keys(QUEST_LINES).map(Number),all=shelf(),n=ids.filter(id=>all[id]).length;
  Kit.sheet(t('纪念物','Keepsakes'),`<p>${n?t(`收了 ${n} 件，共 12 件。`,`${n} of 12 collected.`):t('帮同学做完三道题，会收到一件。一学年来一位同学，从第二学段开始。','Help a classmate with three problems to receive one. Someone comes each school year, from the second term.')}</p>
   <div class="keepRoom">${ids.sort((a,b)=>!!all[b]-!!all[a]||a-b).map(id=>`<figure>${thing(id,all[id]||0)}<figcaption>${all[id]?`<strong>${esc(t(...QUEST_LINES[id].gift))}</strong>`:''}${esc(name(id))}</figcaption></figure>`).join('')}</div>`)
 }
 const packet=()=>shelf();
 function accept(x){if(x&&typeof x==='object')for(const id of Object.keys(QUEST_LINES)){const v=x[id];if(v===1||v===2)keep(+id,v)}}
 return {is,canCome,term,live,invite,open,go,settle,reply,banner,button,room,kept,packet,accept,count:()=>Object.keys(shelf()).length}
})();
