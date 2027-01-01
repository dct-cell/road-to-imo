/* Only the official competition total changes. Individual marks stay intact. */
const HomeCourt=(()=>{
 const league='全国高中数学联赛',cmo='CMO 冬令营';
 function province(p,e){
    if(!p||p.lab||p.id!=='CHN'||p.prov!=='广东'||Cast.index(p)!==5||
       !e||!Number.isInteger(e.coh)||!Number.isInteger(e.when)||e.practice||e.side||e.drill||e.direct||e.revisit||e.final)return false;
    const q=p.agenda?.find(a=>a.n===league&&a.coh===e.coh&&a.when<e.when&&!a.practice&&!a.side&&a.status==='next');
    return !!q&&p.record?.some(r=>r.name.zh===league&&r.when===q.when&&r.status==='next'&&r.score*100/r.max+1e-7>=q.line)
 }
 function eligible(p,e){
    return !!(e?.n===cmo&&province(p,e)&&e.when>(p.stats?.retiredCmo||0)&&
      p.agenda.some(a=>a.n===cmo&&a.coh===e.coh&&a.seed===e.seed&&a.when===e.when&&a.order===e.order&&!a.practice&&!a.side))
 }
 const raw=x=>dec(sum(x.papers,b=>b.score??0));
 const amount=(base,max)=>Math.min(6,Math.max(0,dec(max-base)));
 function settle(p,x){
   if(!x||x.train||x.pi!==x.papers.length-1||!x.papers.every(b=>b.closed)||!eligible(p,x.event))return;
   const marks=raw(x);
   x.homeBonus=amount(marks,x.max);
   x.score=dec(marks+x.homeBonus)
 }
 function line(r){
    const extra=r?.homeBonus;
    if(extra==null)return '';
    const base=dec(r.score-extra);
    const cap=extra<6?t('（已达满分）',' (full marks)'):'';
    return t(`两卷卷面 ${base} ＋ 主场优势 ${extra} ＝ ${r.score} 分${cap}`,
      `Papers ${base} + home bonus ${extra} = ${r.score} points${cap}`)
 }
 function marker(p,e){
   if(!eligible(p,e))return '';
   return `<div class="hostTag">${t('广东主场 · 两卷合计 +6，最高 126 分','Guangdong · +6 on the combined score, up to 126')}</div>`
 }
 function validate(p,x){
    const base=raw(x);
    const active=p.phase==='report'&&x.pi===x.papers.length-1&&x.papers.every(b=>b.closed)&&!x.train&&eligible(p,x.event);
    if(!active)return x.homeBonus===undefined&&x.score===base;
    const plus=amount(base,x.max);
    if(plus!==x.homeBonus||x.max!==126||x.score!==dec(base+plus))return false;
    const record=p.record.find(r=>r.when===x.event.when&&r.name.zh===cmo);
    const mark=p.cohorts?.[x.event.coh]?.marks.find(m=>m.n===cmo);
    const pct=x.score*100/x.max,pass=pct+1e-7>=x.event.line;
    return !!record&&record.homeBonus===plus&&record.max===x.max&&record.score===x.score&&
       record.status===(pass?'next':'cut')&&x.result?.status===record.status&&
       x.result.pass===pass&&Math.abs(x.result.val-pct)<1e-7&&!!mark&&Math.abs(mark.pct-pct)<1e-7
 }
 function recordOK(p,r){
    if(r.homeBonus===undefined)return true;
    if(r.name.zh!==cmo||r.max!==126||!Number.isFinite(r.homeBonus)||r.homeBonus<0||
       r.homeBonus>6||r.homeBonus>r.score||r.homeBonus!==amount(dec(r.score-r.homeBonus),r.max))return false;
    const e=p.agenda.find(x=>x.n===cmo&&x.when===r.when);
    if(!eligible(p,e))return false;
    const pct=100*r.score/r.max;
    return r.status===(pct+1e-7>=e.line?'next':'cut')&&p.cohorts[e.coh]?.marks.some(m=>m.n===cmo&&Math.abs(m.pct-pct)<1e-7)
 }
 return {eligible,settle,line,marker,validate,recordOK,amount,raw}
})();
