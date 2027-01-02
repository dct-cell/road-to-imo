// 求最大值、最小值的题，简单模式用这几种思路。
const ReasonPatterns=(()=>{
 function forExtremum(q){
    const high=/(?:求|确定|能有|至多有|问|的)(?:.{0,22})(?:最大|最多|至多)|(?:最大|最多).{0,5}(?:为多少|是多少|几种|几个)/.test(q);
    const low=/(?:求|确定|问|的)(?:.{0,20})(?:最小|最少|至少需要)|(?:最小|最少).{0,5}(?:为多少|是多少|几种|几个)/.test(q);
    if(high===low)return null;
    const kind=high?'最大值':'最小值',kindEn=high?'maximum':'minimum',bound=high?'上界':'下界',back=high?'下界':'上界';
    const good=high?'更大':'更小',bad=high?'更小':'更大',above=high?'larger':'smaller',below=high?'smaller':'larger';
    return {
      ask:['要证明候选值确实是题目要求的'+kind+'，下面哪项工作能同时解决两个方向？','What would prove that a candidate is the required '+kind+'?'],
      why:['一个达到候选值的例子给出'+back+'。还要对所有允许情形证明相应的'+bound+'，才能排除'+good+'的值。','Produce an admissible example and rule out all '+above+' values. Neither part by itself establishes the '+kind+'.'],
      yes:[['构造一个取到候选值的合法例子，并排除每个'+good+'的值。','Give a legal example attaining the candidate and rule out every '+above+' value.'],
      ['先对所有情况证明'+bound+'，再检查估计所需的等号条件能否同时满足。','Prove a universal '+(high?'upper':'lower')+' bound and check that all equality conditions can hold together.']],
      no:[['构造一个合法例子，再排除全部'+bad+'的值。','Exhibit one example and exclude all '+below+' values.'],['只需一个达到候选值的例子，不必讨论其他情形。','One example attaining the candidate suffices, with no comparison to other cases.'],['证明几个特殊情形得出相同的值，就能代替全体情形的估计。','Agreement in several special cases replaces a bound for all cases.']]
    }
 }
 return {forExtremum}
})();
