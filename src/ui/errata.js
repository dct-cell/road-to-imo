const Errata=(()=>{
 function open(n=0,reveal=false){
   if(ui!=='lab'||!lab.browse||!Number.isInteger(n)||!REVIEW_NOTES[n])return;
   const item=REVIEW_NOTES[n];
   const asks=[
     t('先检查两个内角的范围。等式左边可能为零吗？','Check the range of the two angles. Can the left-hand side vanish?'),
     t('面积达到候选上界时，两个顶点还落在线段上吗？','At the proposed maximum, are the two vertices still on the specified segments?'),
     t('约去共同因子后，原函数的定义域变了吗？相同公式会不会代表不同的函数？','Does cancellation restore points of the original domain? Can identical formulas describe different functions?'),
     t('数一数经过两次握手能走到哪些人。得到的条件足够构造这样的聚会吗？','Count the paths of length two. Does that count guarantee such a gathering is possible?'),
     t('把每个分子写成总和减去分母。四个分母的和固定，倒数和最小是多少？','Write each numerator as the total minus its denominator. The denominators have fixed sum. How small can the sum of their reciprocals be?')];
   const opts=item.options?.[lang()]||[];
   const nav=REVIEW_NOTES.map((v,i)=>btn('errata:'+i,esc(L(v.source)),i===n?'mini inkBtn':'mini plainBtn')).join('');
   const diagram=item.fig?`<img style="width:100%;max-height:56vh;object-fit:contain" alt="${esc(L(item.caption))}" src="${item.fig}"><div>${esc(L(item.caption))}</div>${btn('errataTex:'+n,ic('save')+' TikZ','mini flat mt')}`:'';
   const text=reveal?`<h4 class="mt">${esc(L(item.reason))}</h4><p class="mat">${math(L(item.solution))}</p>${diagram}`:
    `<div class="mt">${hint(esc(asks[n]))}${btn('errata:'+n+':show',t('核对原题条件','Check the reasoning'),'inkBtn mt')}</div>`;
   pop(t('真题勘误室','Reading the fine print'),`<div class="row">${nav}</div>`+
    note(t('这里的题目仅用于讨论，不计分，也不参加随机组卷。','These problems are for discussion only. They are unscored and excluded from random draws.'),'cream')+
    `<section class="derivation"><h3>${esc(L(item.source))}</h3><div class="mat">${math(L(item.words))}</div><div class="row">${opts.map((s,i)=>'<span>'+String.fromCharCode(65+i)+'. '+math(s)+'</span>').join('')}</div>${text}</section>`)
 }
 return {open}
})();