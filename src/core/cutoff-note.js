// Only point values and scores of already submitted papers are public.
// Do not consult a question, answer key, draft or current mark.
function cutoffNote(p,e){
 if(!p||p.lab||!e||!e.n||e.practice||e.drill||e.revisit||e.side||e.direct||e.final||e.from?.length||e.weight||e.reuse||
    !Number.isFinite(e.line)||e.line<=0||e.line>100||!Array.isArray(e.papers)||!e.papers.length||e.papers.length>5||
    e.papers.some(s=>typeof s!=='string'||!/^\d+\|\s*(?:\d+[qv]\d+\s*)+$/.test(s)))return '';

 const ex=p.ex,active=ex?.event;
 const live=active&&(active===e||active.n===e.n&&active.seed===e.seed&&active.coh===e.coh);
 if(live&&(ex.train||ex.result||!Array.isArray(ex.papers)))return '';
 // An in-progress save may predate the five-question sampler.
 const parts=live?ex.papers.map(b=>b.qs):eventPlan(e).map(b=>b.items);
 if(!parts.length||parts.some(qs=>!Array.isArray(qs)||!qs.length||
    qs.some(q=>!q||!quickKind(q.kind)||!Number.isFinite(q.points)||q.points<=0)))return '';
 const values=parts.flat().map(q=>q.points);
 const total=live?ex.max:dec(sum(values));
 if(!Number.isFinite(total)||total<=0||Math.abs(total-dec(sum(values)))>1e-7)return '';
 const n=values.length,each=values[0],blank=blankCredit(e,each);
 const passes=score=>100*dec(score)/total+1e-7>=e.line;
 // A cutoff can lie between two attainable scores, especially on a short paper.
 const line=Number((total*e.line/100).toFixed(8));
 const intro=t(`本局晋级线 ${line}/${total} 分。`,`Game cutoff ${line}/${total}. `);
 const aime=/^AIME\b/.test(e.n)&&parts.length===2;
 if(!values.every(x=>x===each)){
   if(parts.length!==1||values.some(x=>blankCredit(e,x)!==0))return '';
   const low=[...values].sort((a,b)=>a-b),high=[...low].reverse();
   const count=list=>list.findIndex((_,i)=>passes(sum(list.slice(0,i+1))))+1;
   const few=count(high),safe=count(low);
   if(!few||!safe)return '';
   const rule=t(`${n} 题分值不同，留空或答错均为 0 分。`,`${n} problems with different weights. Blanks and errors score 0. `);
   return intro+rule+(few===safe?
    t(`至少答对 ${safe} 题。`,`Get at least ${safe} right.`):
    t(`至少要答对 ${few} 题，答对任意 ${safe} 题即可晋级。`,`You need at least ${few} correct. Any ${safe} are enough.`));
 }
 if(!Number.isFinite(blank)||blank<0||blank>=each)return '';
 let need=0;
 while(need<n&&!passes(need*each))need++;
 if(!need||!passes(need*each))return '';
 if(aime&&live&&ex.pi===1&&ex.papers[0]?.closed){
   const first=ex.papers[0].score,remaining=parts[1].length;
   if(!Number.isFinite(first)||first<0||first>dec(parts[0].length*each))return '';
   const posted=t(`第一段已得 ${first} 分。`,`Part 1 earned ${first} points. `);
   let still=0;
   while(still<=remaining&&!passes(first+still*each))still++;
   if(still>remaining){
     const best=dec(first+remaining*each);
     return intro+posted+t(`第二段全对共 ${best} 分，本轮无法晋级。交卷后仍可查看讲评。`,
      `Even a perfect Part 2 gives ${best} in total, below the cutoff. You can still submit for review.`);
   }
   if(!still)return intro+posted+t('已达到晋级线，第二段还可争取更高分。','You have qualified. Part 2 can improve your score.');
   return intro+posted+t(`第二段 ${remaining} 题，每题 ${each} 分，还需答对 ${still} 题。`,
    `In Part 2, get ${still} of ${remaining} right at ${each} points each.`);
 }
 if(blank){
   const rule=t(`每题答对 ${each} 分，留空 ${blank} 分，答错 0 分。`,`${each} points for a correct answer, ${blank} for a blank and 0 for an error. `);
   let few=need;
   while(few>0&&passes((few-1)*each+(n-few+1)*blank))few--;
   if(few===need)return intro+rule+t(`${n} 题至少答对 ${need} 题（${dec(need*each)} 分）。`,
    `Get at least ${need} of ${n} right (${dec(need*each)} points).`);
   const blanks=n-few,value=dec(few*each+blanks*blank);
   return intro+rule+t(`${few} 对、${blanks} 空得 ${value} 分，可晋级。若 ${n} 题全答，至少要对 ${need} 题。`,
    `${few} correct and ${blanks} ${blanks===1?'blank':'blanks'} earn ${value} points and qualify. Attempt all ${n} and you need ${need} correct.`);
 }
 const target=dec(need*each);
 if(aime)return intro+t(`两段共 ${n} 题，每题 ${each} 分，至少答对 ${need} 题（${target} 分）。错答和留空均得 0 分，AMC 分数不计入。`,
  `Get at least ${need} of ${n} right across both parts (${target} points). Each earns ${each}. Blanks and errors score 0. AMC scores do not carry over.`);
 return intro+t(`${n} 题，每题 ${each} 分，至少答对 ${need} 题（${target} 分）。留空或答错均得 0 分。`,
  `Get at least ${need} of ${n} right (${target} points). Each earns ${each}. Blanks and errors score 0.`);
}
