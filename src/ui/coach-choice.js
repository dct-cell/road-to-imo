
// Opening a coach suggestion uses the same action as manual training.
const CoachChoice=(()=>{
 function offers(p){
   if(!p||p.lab||p.phase!=='plan'||p.pending||p.left<1)return [];
   const subjects=[...FIELDS].sort((a,b)=>p[a]-p[b]||Number(b===p.subject)-Number(a===p.subject));
   const slot=(p.term-1)*2+2-p.left;
   const act=['mock','peer','study','study','mock','peer','study','peer'][slot];
   const proposed=[];
   function trial(action,sub,goal){
    const shadow={...p,subject:sub},out=Growth.train(shadow,action,sub);
    if(!out.ok||!Object.keys(out.delta).length)return false;
    if(action!=='rest'&&shadow.energy<30)return false;
    const id=action+'-'+sub+'-'+p.grade+'-'+p.term+'-'+p.left;
    const q={action,sub,id,delta:out.delta,goal};
    if(action==='rest')q.goal=t('恢复精力','Recover energy');
    else if(action==='mock'&&!awakened(p,'pace'))q.goal=t('学会「稳住节奏」','Unlock “Find your pace”');
    else if(action==='peer'&&p.bond<32&&shadow.bond>=32)q.goal=t('默契达到 32','Reach 32 rapport');
    else if(shadow[sub]>p[sub]&&Math.floor(shadow[sub]/10)>Math.floor(p[sub]/10))q.goal=t('冲到 '+(10*Math.floor(shadow[sub]/10))+' 点','Reach '+(10*Math.floor(shadow[sub]/10)));
    else if(!goal)q.goal=t('补一门弱科','Work on a weaker subject');
    q.from=action==='rest'?p.energy:p[sub];
    q.to=action==='rest'?shadow.energy:shadow[sub];
    if(q.to<=q.from)return false;
    proposed.push(q);return true
   }
   const prime=!awakened(p,'pace')?'mock':p.bond<32&&p.bond+previewPeerRapport(p)>=32?'peer':act;
   if(!trial(prime,subjects[0]))trial('rest',p.subject);
   if(proposed.length&&proposed[0].action!=='rest'){
    const second=prime==='peer'?'study':'peer';
    trial(second,subjects[1],second==='peer'?t('和同学对讲','Explain it together'):t('试着独立写完','Work it out alone'));
   }
   return proposed
 }
 function milestone(p){
   const d=p.showDelta,act=p.lastAction;
   if(!d||!act||!p.banner||p.left===2||p.pending||p.phase!=='plan')return '';
   let headline='';
   if(act==='mock'&&p.sessions?.mock===1&&p.focus-(d.focus||0)<25)headline=t('学会「稳住节奏」','“Find your pace” unlocked');
   else if(d.bond>0&&p.bond>=32&&p.bond-d.bond<32)headline=t('默契达 32。精力够时可多得灵感。','32 rapport reached. Keep your energy up for extra inspiration.');
   else {
    const k=FIELDS.find(k=>d[k]>0&&Math.floor(p[k]/10)>Math.floor((p[k]-d[k])/10));
    if(k)headline=t(topicName(k)+' 达到 '+p[k]+' 点',topicName(k)+' reached '+p[k]);
   }
   return headline?'<strong class="coachMilestone">✦ '+esc(headline)+'</strong>':''
 }
 function render(p){
   const items=offers(p);
   if(!items.length)return '';
   return `<p>${t('选一项，用掉 1 次训练。','Pick one. It uses 1 session.')}</p><div class="choices">`+items.map(x=>btn('coachChoice:'+x.id,
    `<strong>${esc(x.goal)}</strong><span class="gains"><span>${esc(coachTitles()[x.action])}</span>${Kit.gains(x.delta)}</span>`,'choice')).join('')+'</div>'
 }
 function take(p,id){
   if(p!==game||ui!=='life'||anyWaiting())return;
   const entry=offers(p).find(x=>x.id===id);if(!entry)return;
   if(!selectTrainingSubject(p,entry.sub))return;
   train(entry.action)
 }
 return {offers,render,take,milestone}
})();

