/* One proof-step flag per event. No grading information before submission. */
const HalfCredit=(()=>{
 const allowed=(p,x)=>p?.stats?.castId===3&&!p.easy&&!p.lab&&x&&!x.train&&!x.event.drill&&!x.event.practice;
 const earns=(n,w,total)=>n===w?total:Math.floor(n*(total===21?7:total)/w)*(total===21?3:1);
 function value(a,r,j){
   if(!r||r.dead||quickKind(a.kind)||!Number.isInteger(j)||!r.steps[j]||r.steps[j].method)return 0;
   const n=r.steps.slice(0,j).filter(s=>!s.method).length,w=r.steps.filter(s=>!s.method).length;
   return Math.max(0,(earns(n+1,w,a.points)-earns(n,w,a.points))/2)
 }
 function extra(a,r){
   const j=a.doubt;
   if(j==null||!r||!written(a)[j]?.length||right(r.steps[j],written(a)[j]))return 0;
   for(let i=0;i<j;i++)if(!r.steps[i].method&&!right(r.steps[i],written(a)[i]))return 0;
   return value(a,r,j)
 }
 const locked=x=>x.papers.some(b=>b.closed&&b.qs.some(a=>a.doubt!=null));
 const marked=b=>b.qs.findIndex(a=>a.doubt!=null);

 function toggle(j){
   if(ui!=='life'||game?.phase!=='exam'||!allowed(game,game.ex)||locked(game.ex)||lockedReview())return;
   const b=currentPaper(),a=currentQ(),r=currentRoute(a);
   if(b.closed||!r||a.writing||j>written(a).length||!value(a,r,j))return;
   const was=a.doubt===j;
   for(const card of b.qs)delete card.doubt;
   if(!was)a.doubt=j;
   keepPendingCards(a);refresh(false);
   toast(was?t('已取消标记。','Flag removed.'):t(`已标记第 ${b.focus+1} 题第 ${j+1} 步。交卷前可以改。`,`Flagged problem ${b.focus+1}, step ${j+1}. You can change it before submission.`))
 }
 function button(a,j){
   if(!allowed(game,game.ex)||game.phase!=='exam'||quickKind(a.kind)||locked(game.ex))return '';
   const r=currentRoute(a),amount=value(a,r,j);
   if(!r||r.dead||!r.steps[j]||r.steps[j].method)return '';
   if(!amount)return `<small class="zeroValue">${t('本步没有独立分值，不用标记。','This step carries no separate marks.')}</small>`;
   const on=a.doubt===j;
   return btn('doubt:'+j,ic('star')+(on?t('已标记 · 取消','Remove flag'):t('这步没把握','Flag as unsure'))+
     `<em>${t(`首错可得 ${amount} 分`,`First error · ${amount} ${amount===1?'mark':'marks'}`)}</em>`,'maybeMark '+(on?'marked':''),false,`aria-pressed="${on}"`)
 }
 function briefing(p,x){
   const e=x.event;
   return allowed(p,x)&&e.papers?.some(z=>parsePaper(z).items.some(v=>!quickKind(v.kind)))?note(t('爱莉专属 · 白分。每场一次，所有卷共用。选定起点后，把一处证明步骤标成“没把握”。若它是这题第一处错误且已确认作答，仍得该步一半分值。','Aili’s Second Chance. Once per contest, flag a proof step before submitting. If that answer is the first error in its proof, you keep half of that step’s marks.'),'cream'):''
 }
 function status(b,review=false){
   if(!allowed(game,game.ex)||!game.ex.papers.some(z=>z.qs.some(a=>!quickKind(a.kind))))return '';
   const i=marked(b),old=game.ex.papers.findIndex(v=>v!==b&&v.closed&&marked(v)>=0);
   if(old>=0)return hint(t(`白分已用于第 ${old+1} 卷，本场不再补充。`,`Second Chance was used on paper ${old+1}.`));
   if(i===-1)return review?'':`<details class="doubtRule"><summary>${t('白分 · 全场剩 1 次','Second Chance · 1 use left')}</summary>${hint(t('各卷共用。仅已答证明题的第一处错误可得该步一半分。答对得原分，交卷后标记用尽。改换起点会撤销这题的标记。','All papers share one flag. Only the first error in a proof can earn half credit. A correct answer gets ordinary credit. Submission spends a flag, and changing routes clears it.'))}</details>`;
   const a=b.qs[i],j=a.doubt,r=currentRoute(a),award=review?extra(a,r):0;
   const title=t(`白分 · 第 ${i+1} 题第 ${j+1} 步`,`Second Chance · Problem ${i+1}, step ${j+1}`);
   const result=!review?(written(a)[j]?.length?t('交卷时生效','Active at submission'):t('还没确认作答，暂不生效','Confirm your answer to activate it')):
     award?t(`首个错误，已得 ${award} 分，计入总分。`,`First error. ${award} ${award===1?'mark':'marks'} included in your score.`):
     right(r.steps[j],written(a)[j])?t('标记的这一步正确，按普通规则计分。','That answer was correct. Normal marking applies.'):t('前面已有错误，本步没有补分。','There was an earlier error. No extra credit.');
   return btn('jump:'+i,`<b>${title}</b><small>${result}</small>`,'flagTarget')
 }
 return {allowed,value,extra,button,status,toggle,briefing}
})();
