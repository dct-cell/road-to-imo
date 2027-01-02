/* road-card-pending-v1 */


function arrangeOpenings(card,pool,count){
 GeoStudy.prioritize(pool,card,count);
 if(count<=1||pool.length<2)return;
 // Prefer different lines of reasoning before showing another valid
 // starting observation for an already represented solution.
 const represented=new Set();
 for(let j=0;j<count;j++){
   if(represented.has(pool[j].i)){
     const k=pool.findIndex((v,n)=>n>j&&!represented.has(v.i));
     if(k>=0)[pool[j],pool[k]]=[pool[k],pool[j]]
   }
   represented.add(pool[j].i)
 }
}
function dealOpenings(card,a){
 const info=card.open;
 if(!info?.valid?.length||!info.dead?.length)return card;
 const f=a.lens,random=seedRand(a.key^1930981);
 const targetGood=f.correct>=3?3:f.correct===2?2:1;
 const limit=Math.min(3,info.valid.length);
 let ng=Math.min(limit,targetGood);
 let nb=f.score<28?4:f.score<50?3:f.score<70?2:1;
 if(a.easy){
    const n=Easy.count(a,info);ng=n.good;nb=n.bad
 }else{
    const n=DecisionCards.count(a,info.valid.length,info.dead.length,a.key,true);ng=n.good;nb=n.bad
 }
 const pool=info.origin==='curated'?shuffle(info.valid,random):[info.valid[0],...shuffle(info.valid.slice(1),random)];
 // 有纯几何解法时，先保证发得到。
 arrangeOpenings(card,pool,ng);
 const good=pool.slice(0,ng),bad=shuffle(info.dead,random);
 // Distribute foils across different actual approaches when possible.
 const chosen=[],indices=new Set();
 for(let pass of [0,1])for(let v of bad){
  if(chosen.length>=nb||chosen.includes(v))continue;
  if(pass===0&&indices.has(v.i))continue;
  indices.add(v.i);chosen.push(v)
 }
 // Do not reveal the viable opening by making it the only card with a synthetic label.
 if(nb>0&&good.some(v=>v.tech==='euclid')&&!chosen.some(v=>v.tech==='euclid')){
    const foil=bad.find(v=>v.tech==='euclid');
    if(foil)chosen[chosen.length-1]=foil
 }
 const selected=[...good,...chosen],result={...card};
 for(let l of ['zh','en']){
  const langCard=card[l];
  let routes=selected.map((v,j)=>{
   const base=langCard.routes[v.i],dead=j>=good.length;
   // A statement of intent never supplies an entire checkpoint.
   // Keep the definitions and case splits in both languages.
   const steps=base.steps;
   return {...base,steps:dead?[]:steps,original:v.i,move:v[l],branch:v.tech,dead,whyDead:dead?v.why[l]:'',byHand:info.origin==='curated'||!!info.reviewed||!!v.reviewed}
  });
  result[l]={...langCard,routes,solutions:langCard.routes}
 }
 return result
}
function tileIndices(a){
 const r=currentText(a).routes,ids=numbers(r.length);
 return r[0]?.move?shuffle(ids,seedRand(a.key^4153872)):ids
}
const letterFor=(a,i)=>String.fromCharCode(65+tileIndices(a).indexOf(i));
const openingFlag=(a,j)=>a.ruledOut?.includes(j);
function markRoute(a,j){
 if(a.easy||currentPaper().closed||!currentText(a).routes[j]?.move)return;
 const old=a.ruledOut??=[];
 if(old.includes(j))a.ruledOut=old.filter(x=>x!==j);
 else{
  old.push(j);
  if(a.path===j){delete a.doubt;a.path=-1;a.writing=false;paperDraft=[]}
 }
 refresh(false)
}
function entryMinutes(a){return Math.min(a.cost,Math.max(1,Math.round(a.cost*.18)))}
function entryDue(a,i){if(a.easy)return game.ex.train||i===a.path?0:a.cost;return game.ex.train||a.tried?.includes(i)||!currentText(a)?.routes?.[i]?.move?0:entryMinutes(a)}
function chooseRoute(a,i){
 if(a.easy)return Easy.choose(a,i);
 if(currentPaper().closed||!currentText(a).routes[i])return;
 const price=entryDue(a,i),b=currentPaper(),r=currentText(a).routes[i];
 if(price>b.mins-b.spent){toast(t('剩余时间不足以探索新路线。','Not enough time for a fresh approach.'));return}
 if(r.move&&!a.tried?.includes(i)){
  (a.tried??=[]).push(i);b.spent+=price;a.paid+=price;
  if(r.dead)a.retried=true
 }
 if(a.path!==i)delete a.doubt;
 Sheet.open.delete(a);a.writing=false;a.path=i;restorePendingCards();
 if(openingFlag(a,i))a.ruledOut=a.ruledOut.filter(x=>x!==i);
 refresh(false);Sheet.focus()
}
function openingNotation(a){
 if(a.id==='c051967fc3b60e8e2f')return '<div class="mat openingNotation">'+math(t('对 $n>1$，记 $m$ 为严格小于 $\\sqrt[3]{n}$ 的最大正整数。','For $n>1$, let $m$ be the largest positive integer strictly below $\\sqrt[3]{n}$.'))+'</div>';
 if(a.id!=='8011a6066c1a4f70a0')return '';
 return '<div class="mat openingNotation">'+math(t('令 $g(t)=t^3+1997t$。两式可写为 $g(x-1)=-1$ 和 $g(y-1)=1$。','Let $g(t)=t^3+1997t$. The equations become $g(x-1)=-1$ and $g(y-1)=1$.'))+'</div>'
}
function openingExplanation(r){
 return r.byHand||['8011a6066c1a4f70a0','c051967fc3b60e8e2f'].includes(currentQ()?.id)?math(r.whyDead):`<span class="small">${t('在题设和本步条件下，应当得到下面的关系。起手卡与它冲突。','Under the given conditions the following is the required relation. The chosen opening contradicts it.')}</span><p class="mat">${math(r.whyDead)}</p>`
}
function entryReport(a,q){
 if(a.easy)return '';
 if(!q.routes[0]?.move)return '';
 const all=tileIndices(a);
 const marks=all.filter(i=>openingFlag(a,i)),hit=marks.filter(i=>q.routes[i].dead).length;
 let line=marks.length?t(`你暂排除了 ${marks.length} 张，正确排除 ${hit} 张，误排 ${marks.length-hit} 张。`,`You set aside ${marks.length} ${marks.length===1?'card':'cards'}. ${hit} ${hit===1?'was':'were'} invalid and ${marks.length-hit} ${marks.length-hit===1?'was':'were'} viable.`):t('起手卡不单独加分。','There is no separate bonus for picking an opening.');
 return `<section class="entryReport">${head(t('先看起点','Check the openings'))}${hint(line)}${openingNotation(a)}`+
 all.slice().sort((i,j)=>Number(!!a.tried?.includes(j)&&q.routes[j].dead)-Number(!!a.tried?.includes(i)&&q.routes[i].dead)).map(i=>{
   let v=q.routes[i];
   return `<details ${a.path===i||a.tried?.includes(i)&&v.dead||openingFlag(a,i)&&!v.dead?'open':''}><summary><span class="row">${tag(letterFor(a,i)+' · '+(v.dead?t('走不通','Invalid'):t('可行','Viable')),v.dead?'warn':'ok')}${a.path===i?t('你提交的路线','Submitted'):openingFlag(a,i)?t('你已排除','Set aside'):''}</span></summary>
   <p class="mat">${math(v.move)}</p><div class="why ${v.dead?'err':''}">${v.dead?openingExplanation(v):t('见下方讲解 · ','See solution · ')+esc(q.solutions[v.original].title)}</div></details>`
 }).join('')+'</section>'
}
function reviewRoutes(a,q){
 if(a.easy)return Easy.solutions(a,q);
 const list=[],seen=new Set();
 const order=numbers(q.routes.length).sort((i,j)=>Number(j===a.path)-Number(i===a.path)||Number(!!a.answers[j]?.length)-Number(!!a.answers[i]?.length));
 for(const i of order){
   const r=q.routes[i];
   if(r.dead&&!a.answers[i]?.length)continue;
   const key=r.original??i;
   if(!seen.has(key)||a.answers[i]?.length||i===a.path)list.push({r,i});
   if(!r.dead)seen.add(key)
 }
 if(q.solutions)for(let j=0;j<q.solutions.length;j++)if(!seen.has(j))list.push({r:q.solutions[j],i:-2-j});
 return list
}
function returnToEntry(){Sheet.picker(currentQ())}
