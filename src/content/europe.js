// Move numerical conclusions to review, leaving complete first principles on the choice cards.
// Call once on a decoded lesson after all language-only patches, before dealOpenings.
function improveEuropeanOpenings(c,m){
 if(!c?.id||m?.id&&m.id!==c.id||!c?.open)return c;
 const o=c.open;
 let good,bad,filter;
 if(c.id==='d4f1f777677605cd50'){
  good=[
   ['固定一个变量，对其余变量的和与倒数和使用柯西不等式。','Fix one variable and apply Cauchy–Schwarz to the sum and reciprocal sum of the other variables.'],
   ['先单独估计每个变量的下界，再寻找各项都非负的加权平方和。','Bound each variable from below, then look for a weighted sum of squares with nonnegative terms.']
  ];
  bad=[
   ['和与倒数和都固定，所以所有变量必定相等。','A fixed sum and a fixed reciprocal sum force all the variables to be equal.',
    '取 $n=1$，一项为 $a$、另一项为 $1$ 就能满足两式，而它们不相等。','For $n=1$, taking $a$ and $1$ gives unequal numbers satisfying both conditions.'],
   ['固定 $t=x_i$，余下 $n$ 项的和与倒数和的乘积必小于 $n^2$。','Fix $t=x_i$. The sum and reciprocal sum of the other $n$ entries must have product less than $n^2$.',
    '柯西不等式给出的下界是 $n^2$。','Cauchy–Schwarz gives a lower bound of $n^2$.'],
   ['由倒数和大于 $n+1$ 可知各个变量都严格小于 $1$。','A reciprocal sum greater than $n+1$ forces every variable to be strictly below $1$.',
    '取 $n=1$ 且两项分别为 $a$ 和 $1$，倒数和确实大于 $2$，却有一项等于 $1$。','For $n=1$, the values $a$ and $1$ give a reciprocal sum above $2$, yet one value is $1$.'],
   ['由正性可知每个 $t=x_i$ 都满足 $(t-1)^2/t>0$。','Positivity guarantees $(t-1)^2/t>0$ for every term $t=x_i$.',
    '约束允许某项等于 $1$，此时该表达式为零。','The constraints allow an entry equal to $1$, at which this expression vanishes.']
  ];
  filter=(s,l)=>l==='zh'?s.replace(/^最小值为 n\+a²，[^。]+。\s*/u,''):s.replace(/^The minimum value is n\+a²,[^.]+?\.\s*/,'');
 }
 else if(c.id==='7d58fd545fee04a334'){
  good=[
   ['给每名学生分配所在组人数的倒数作为权重，把所有人的权重相加。','Give each student weight equal to the reciprocal of their group size, and sum these weights.'],
   ['比较每个人两次分组的权重之差，估计一个人最多能贡献多少正增量。','Compare the two reciprocal weights for each student. Bound the positive increase any one student can contribute.']
  ];
  bad=[
   ['给每个人赋所在组人数作权重，各组的权重和都为 $1$。','Assign each student their group size as weight. Every group then contributes $1$.',
    '人数为 $r$ 的组总权重是 $r^2$。','A group of size $r$ contributes $r^2$.'],
   ['组数变多，所以每个学生所在的组都严格变小。','More groups imply that every student moves to a strictly smaller group.',
    '例如把人数为 $1,2$ 的两组分成三个单人组，原单人组的学生所在组并未变小。','Splitting groups of sizes $1,2$ into singletons leaves the original singleton unchanged.'],
   ['若一名学生所在的组变小了，组人数倒数至少增加 $1$。','When a student’s group shrinks, the reciprocal of its size increases by at least $1$.',
    '人数倒数总是正数且至多为 $1$，两次之差严格小于 $1$。','Each reciprocal lies in $(0,1]$, so the difference is strictly less than $1$.'],
   ['汉娜的每一组必定是艾莉森某一组的子集。','Each group formed by Hannah must lie within one group formed by Alison.',
    '两个人可以独立分组。例如把两组各两人改为三组，其中一组可由原来两组各选一人。','The two partitions are independent. From two groups of two, form three groups by pairing one student from each original group and leaving the other two as singletons.'],
   ['组人数的倒数之和只取决于学生总人数，与分组方式无关。','The sum of the students’ reciprocal group sizes depends only on the total number of students.',
    '给每个人赋所在组人数的倒数，则每组总权重为 $1$，合计等于组数。','Each group contributes $1$, so the total is the number of groups.'],
   ['只统计每次分组的总人数，就能从两次总人数之差求出 $C$。','Calculate $C$ as the difference between the two student totals.',
    '两次分组的学生总人数始终相同。把两人一组拆成两个单人组，已有两人所在的组变小了。','Both totals are equal. Splitting one pair into two singletons still moves both students into smaller groups.']
  ];
  filter=(s,l)=>l==='zh'?s.replace(/^最小值为K\+1。\s*/u,''):s.replace(/^The minimum value is K\+1\.\s*/,'').replace('For each student s, let aₛ and hₛ be the number of students in the group Alison and Hannah, respectively.','For each student $s$, denote the sizes of their groups under Alison and Hannah by $a_s$ and $h_s$, respectively.');
 }
 else if(c.id==='66038aefd5a8318eef'){
  good=[
   ['先用中线定理和半弦长公式消去端点，再把 $AM^2+IM^2$ 写成到某个定点的距离的函数。','Eliminate the endpoints using the median and half-chord formulas. Express $AM^2+IM^2$ in terms of the distance to a fixed point.'],
   ['先假设弦存在，找出中点应满足的等式及范围，再反向构造弦。','Assume the chord exists. Find an equation and a range for the midpoint, then reconstruct the chord to check sufficiency.']
  ];
  bad=[
   ['弦中点也在原圆上，所以 $IM=R$。','The midpoint of a chord also lies on the given circle, so $IM=R$.',
    '非退化弦的中点严格落在圆内。','The midpoint of a nondegenerate chord lies strictly inside the circle.'],
   ['只要 $M$ 在圆内，经过 $M$ 的每条弦都以 $M$ 为中点。','Every chord through any interior point $M$ has midpoint $M$.',
    '取圆心以外的内点，经过它的直径的中点是圆心。','For an interior point other than the center, the diameter through it has the center as its midpoint.'],
   ['固定 $A$ 在圆上，故任意弦 $BC$ 都有 $AB=AC$。','Because $A$ lies on the circle, $AB=AC$ for any chord $BC$.',
    '取 $B$ 为 $A$ 的对径点，另取不在这条直径上的圆上点 $C$，则 $AB>AC$。','Take $B$ diametrically opposite $A$ and choose $C$ off that diameter. Then $AB>AC$.'],
   ['取 $N$ 为 $AI$ 中点，由此推出 $M$ 总在直线 $AI$ 上。','Let $N$ be the midpoint of $AI$. It follows that $M$ always lies on the line $AI$.',
    '中点 $M$ 可在该直线外。任选一条不垂直且不平行于 $AI$ 的非直径弦，由它计算相应的 $k$ 即得一例。','Take any non-diameter chord oblique to $AI$ and use the value of $k$ it determines. Its midpoint is off $AI$.'],
   ['弦中点不可能是圆心，因此总有 $IM>0$。','The midpoint of a chord cannot be the center, so $IM>0$ always holds.',
    '直径也是弦。令 $BC$ 为直径并取 $k=0$ 即得反例。','A diameter is a chord. Take $BC$ to be a diameter and $k=0$.'],
   ['既然 $M$ 是中点，就有 $AB^2+AC^2=2AM^2$。','Since $M$ is the midpoint, $AB^2+AC^2=2AM^2$.',
    '中线定理右边还应加上 $BC^2/2$，此项为正。','The median identity has an additional positive term $BC^2/2$ on the right.']
  ];
  filter=(s,l,j,i)=>{
    const match=s.match(/^(?:按通常约定|By the usual convention)[\s\S]*?\\tag\{1\}\$\$\s*/);
    if(!match)return s;
    if(i===1&&j>=1||i===0&&j>=2)return s;
    const setup=l==='zh'?'弦 $BC$ 的两个端点不同。设 $N$ 为 $AI$ 的中点。':'Take $B$ and $C$ to be distinct, and let $N$ be the midpoint of $AI$.';
    return s.replace(match[0],()=>setup+'\n').trim();
  };
 }
 else if(c.id==='01e2e49f0d8a32b0e6'){
  good=[
   ['把两式相减，分解得到的平方差，再利用 $p$ 是素数。','Subtract the equations, factor the difference of squares, and use primality of $p$.'],
   ['先排除偶素数，再比较两式模 $p$ 的余数。','Rule out the even prime first, then compare the equations modulo $p$.'],
   ['先估计 $x,y$ 与 $p$ 的大小关系，再判断 $y+x$ 和 $y-x$ 中哪一个能被 $p$ 整除。','Compare $x$ and $y$ with $p$ before deciding which of $y+x$ and $y-x$ can be divisible by $p$.']
  ];
  bad=[
   ['先设 $p$ 是奇素数，故 $p+1$ 也是奇数。','Start with an odd prime $p$, so $p+1$ must also be odd.',
    '奇数加一是偶数。','Adding one to an odd number gives an even number.'],
   ['从第一式推出 $p$ 整除 $x$。','The first equation implies that $p$ divides $x$.',
    '若 $p$ 整除 $x$，第一式模 $p$ 就会得到 $1\\equiv0$。','If $p$ divided $x$, the first equation would give $1\\equiv0$ modulo $p$.'],
   ['把两式相减可得 $2(y-x)^2=p^2-p$。','Subtracting the equations gives $2(y-x)^2=p^2-p$.',
    '相减所得是平方差 $2(y^2-x^2)$。因为 $y>x>0$，它大于 $2(y-x)^2$。','Subtraction gives $2(y^2-x^2)$. As $y>x>0$, it is greater than $2(y-x)^2$.'],
   ['由平方模奇素数相等，便能断定两个数本身同余。','Equal squares modulo an odd prime imply the numbers themselves are congruent.',
    '两个数也可能互为相反数。例如模 $5$ 时 $1^2$ 和 $4^2$ 同余。','The numbers can be negatives of each other. For example, $1^2$ and $4^2$ are congruent modulo $5$.'],
   ['由第二式立即得到 $y>p$。','The second equation immediately gives $y>p$.',
    '因为 $p>1$，有 $y^2=(p^2+1)/2<p^2$。','Since $p>1$, we have $y^2=(p^2+1)/2<p^2$.'],
   ['由 $p$ 整除 $(y-x)(y+x)$，可知它同时整除两个因子。','If $p$ divides $(y-x)(y+x)$, it divides both factors.',
    '素数整除一个乘积只能保证它至少整除一个因子。例如 $5$ 整除 $2\\cdot5$，却不整除 $2$。','A prime dividing a product need only divide one factor. For example, $5$ divides $2\\cdot5$ but not $2$.']
  ];
  filter=(s,l)=>l==='zh'?s.replace(/^唯一的素数是 [^\n]+。\s*证明唯一性。\s*/u,''):s.replace(/^The only prime is [^\n]+\.\s*Prove uniqueness\.\s*/,'');
 }
 else return refine();
 if(o.valid?.length!==good.length||o.dead?.length!==bad.length)return c;
 o.valid.forEach((v,i)=>{[v.zh,v.en]=good[i]});
 o.dead.forEach((v,i)=>{[v.zh,v.en,v.why.zh,v.why.en]=bad[i]});
 for(const lang of ['zh','en'])for(const [i,r] of c[lang].routes.entries()){
   for(const [j,s] of r.steps.entries()){
    if(s.method)continue;
    for(const k of ['ask','setup'])if(s[k])s[k]=filter(s[k],lang,j,i);
    if(c.id==='66038aefd5a8318eef'){
     if(lang==='en'){
      for(const k of ['ask','why','setup'])if(s[k])s[k]=s[k].replace('The above identity is reversed usage, both yielding the given equation.','In both cases, reversing the identities recovers the given equation.').replaceAll('the trajectory is','the locus is').replace('Because $B\\ne C$, it must also have $IM<R$.','Because $B\\ne C$, we also need $IM<R$.')
     }
     if(j===r.steps.length-1){
      const cases=lang==='zh'?'当 $k=-R^2$ 时，$\\rho=0$，轨迹只有点 $N$。若 $-R^2<k<0$，则 $IN+\\rho<R$，轨迹为整个圆 $(N,\\rho)$。若 $k=0$，两圆内切于 $A$，须从圆 $(N,\\rho)$ 上去掉 $A$。':'When $k=-R^2$, the radius vanishes and the locus consists of $N$ alone. For $-R^2<k<0$, we have $IN+\\rho<R$, so the entire circle $(N,\\rho)$ is included. When $k=0$, the circles touch internally at $A$, so remove just $A$ from the smaller circle.';
      if(!s.ask.includes(cases))s.ask=cases+'\n'+s.ask;
      s.why=cases+'\n'+(lang==='zh'?'若 $0<k<8R^2$，则 $R/2<\\rho<3R/2$。两圆交于两点，轨迹只含新圆在原圆内部的开弧。若 $k<-R^2$，则 $MN^2<0$，不可能。若 $k\\ge 8R^2$，则 $IM\\ge\\rho-IN\\ge R$，也无解。':'For $0<k<8R^2$, we have $R/2<\\rho<3R/2$. The circles meet in two points. Only the open arc inside the original circle belongs to the locus. For $k<-R^2$, the equation would give $MN^2<0$. For $k\\ge 8R^2$, we would have $IM\\ge\\rho-IN\\ge R$. Both cases give the empty set.')
     }
    }
    if(c.id==='66038aefd5a8318eef'&&i===0&&j===2&&!s.ask.includes('\\tag{1}')){
      const lead=lang==='zh'?'把上一步得到的距离公式与弦的限制合在一起，记为':'Combining the preceding distance identity with the chord constraint gives';
      s.ask=lead+'\n$$MN^2=\\frac{k+R^2}{4},\\qquad IM<R.\\tag{1}$$\n'+s.ask;
    }
   }
 }
 return c

 // Additional bilingual changes identified in the European play-throughs.
 // This preserves card indices, score keys, answer order and all pending drafts.
 function refine(){
  const both=(obj,zh,en)=>Object.assign(obj,{zh,en});
  function opening(valid,wrong){
   if(c.open.valid.length!==valid.length||c.open.dead.length!==wrong.length)return;
   valid.forEach((v,i)=>both(c.open.valid[i],v[0],v[1]));
   wrong.forEach((v,i)=>{const o=c.open.dead[i];both(o,v[0],v[1]);both(o.why,v[2],v[3])})
  }
  function each(fn){
   for(const l of ['zh','en'])for(const [i,r] of c[l].routes.entries()){
     for(const [j,s] of r.steps.entries()){
      const t=(zh,en)=>l==='zh'?zh:en;
      fn(s,i,j,t,l)
     }
   }
  }
  function step(s,ask,opts,why,ok){
   if(!s||s.options.length!==opts.length||String(s.ok)!==ok)return;
   s.ask=ask;s.options=opts;s.why=why;
  }
  switch(c.id){
  case '5ddee81ccdedc7924e':{
   c.zh.hint='比较 $t^n-1$ 和 $t^{n+1}-1$ 的公因数。试试用后者减去前者的 $t$ 倍。';
   c.en.hint='To find the common factors of $t^n-1$ and $t^{n+1}-1$, subtract $t$ times the first number from the second.';
   each((s,i,j,t)=>{
    if(!s.method){
     for(const k of ['ask','setup','why'])if(s[k])s[k]=s[k]
      .replace('以及 d','以及更小的正整数 d')
      .replace('and d=', 'and the smaller positive integer d=')
      .replace('and d[', 'and the smaller positive integer d[')
      .replace('Therefore d=3 satisfies the unified prohibition condition.', 'Thus no three consecutive terms can all be prime.')
      .replace('all prime, so d=2','both prime, so d=2');
     return
    }
    if(!s.method||i!==0||j!==0||!['无序选取','Unordered selections','相邻幂的公因数','Common factors of consecutive powers'].includes(s.title))return;
    s.title=t('相邻幂的公因数','Common factors of consecutive powers');
    step(s,t('设 $t>1$，$n\\ge 1$，$t,n$ 均为整数。记 $u=t^n-1$，$v=t^{n+1}-1$。选出一条对所有 $t,n$ 都成立的结论。','Let $t>1$ and $n\\ge 1$ be integers. Put $u=t^n-1$ and $v=t^{n+1}-1$. Choose a statement that holds for every such pair.'),
     ['$v-tu=t-1$','$v-tu=1$','$\\gcd(u,v)=t-1$','$\\gcd(u,v)=t+1$','$t-1\\mid u,\\quad t-1\\mid v$','$u\\mid v$'],
     t('由等比数列求和公式可知 $t-1$ 同时整除 $u$ 和 $v$。又 $v-tu=t-1$，所以它就是最大公因数。','Both $u$ and $v$ are divisible by $t-1$ by the geometric sum formula. Since $v-tu=t-1$, this divisor is their greatest common divisor.'),'0,2,4')
   });break
  }
  case 'ad9028073ca2943a04':{
   opening([
    ['假设交换门槛较低，把标签按它们能否与两端编号直接交换来分组。','For a small threshold, group labels according to whether they can swap directly with each extreme label.'],
    ['把顺时针步数减去逆时针步数，比较总位移和每枚棋子最终所在的位置。','Count clockwise steps minus counterclockwise steps. Compare the total displacement with each token’s final position.'],
    ['跟踪两枚从未直接交换的棋子，研究它们之间的顺时针距离。','Track the clockwise distance between two tokens that never swap directly.']
   ],[
    ['把一次交换看成两枚棋子各顺时针走一步。','Count every swap as moving both tokens one step clockwise.','一次交换中一枚顺时针走一步，另一枚逆时针走一步。','One token moves clockwise and the other moves counterclockwise.'],
    ['只要最终都向顺时针移动一格，每枚棋子的净步数就一定恰好是 $1$。','If every token finishes one place clockwise, its net displacement must be exactly $1$.','最终位置只确定净步数模 $100$ 的余数。逆时针移动 $99$ 步也可到达该点。','The final vertex determines displacement only modulo $100$. Moving $99$ steps counterclockwise has the same effect.'],
    ['棋子在圆周上，所以标签 $1$ 与 $100$ 的编号之差也按圆周取为 $1$。','Since the board is circular, labels $1$ and $100$ differ by only $1$.','题目约束的是两个编号的差的绝对值，这两个编号之差为 $99$。','The condition uses the absolute difference of the two labels, which is $99$.'],
    ['每枚棋子必须恰好参与一次交换。','Every token must take part in exactly one swap.','一次交换的两枚棋子方向相反，若都只移动一次，无法同时到达目标。','A single swap moves the tokens in opposite directions, so they cannot both reach their targets with just that swap.'],
    ['棋子 $1$ 和 $100$ 必须直接交换，否则无法完成循环移位。','Tokens $1$ and $100$ must swap directly to complete the rotation.','可以选一枚中间编号的棋子，连续与它逆时针方向的相邻棋子交换 $99$ 次。这个过程不交换 $1$ 和 $100$。','A token with an intermediate label can swap with its counterclockwise neighbour $99$ times. This rotation never swaps $1$ with $100$.'],
    ['若两枚棋子从未直接交换，它们在每一步之后的间距一定不变。','Two tokens that never swap directly must stay exactly the same distance apart after every move.','交换其中一枚与第三枚棋子就能改变间距。','Swapping one of them with a third token can change their distance.']
   ]);
   each((s,i,j,t,l)=>{
    if(s.method)return;
    if(i===0&&j===1){
     const begin=t('选编号为 $t$ 的棋子，连续与逆时针方向的邻居交换 $99$ 次。若 $k\\ge\\max(t-1,100-t)$，这些交换都合法，且所有棋子都到了目标位置。为考察更小的门槛，对每个标签 $i$，记 $d_i$ 为它的顺时针步数减去逆时针步数。','Pick token $t$ and swap it with its counterclockwise neighbour $99$ times. If $k\\ge\\max(t-1,100-t)$, the moves are legal and rotate every token as required. To test smaller thresholds, let $d_i$ be token $i$’s clockwise steps minus its counterclockwise steps.');
     s.ask=s.ask.replace(/^(?:最小值为50。[\s\S]+?逆时针走的步数。|The minimum value is 50\.[\s\S]+?throughout the process\.)\s*/,()=>begin+'\n').replaceAll('coin','token')
    }
    if(i===1&&j===0&&!s.ask.includes('$d_i$')){
     s.ask=t('记 $d_i$ 为棋子 $i$ 顺时针步数减去逆时针步数。对从未直接交换的两枚棋子，顺时针间距始终介于 $1$ 到 $99$ 之间。最终间距和原来相同，故两者净步数相等。','Let $d_i$ be the net clockwise displacement of token $i$. Two tokens that never swap directly have a clockwise separation between $1$ and $99$. The final separation equals the original one, so their net displacements agree.')+'\n'+s.ask
    }
    if(i===0&&j===3||i===1&&j===1){
     const finish=t('取 $t=50$，让这枚棋子连续向逆时针方向交换 $99$ 次，就能在 $k=50$ 时达到要求。','For $k=50$, let token $50$ swap with its counterclockwise neighbour $99$ times. This moves every token to its target.');
     if(!s.why.includes(finish))s.why+='\n'+finish
    }
   });break
  }
  case 'f62a4b7636425e8f4d':{
   opening([
    ['记三数的和为 $s$，积为 $p$，设法给出两个只依赖 $s$ 的上界。','Let $s$ be the sum and $p$ the product. Look for two upper bounds on $p$ that depend only on $s$.'],
    ['将等式两边同乘 $\\sqrt{xyz}$，再用柯西不等式和算术平均与几何平均不等式分别估计。','Multiply by $\\sqrt{xyz}$, then use Cauchy–Schwarz and AM–GM to obtain separate bounds.'],
    ['用 $\\sqrt{xyz}$ 消去分母，把各项改写成单个变量的函数。','Multiply by $\\sqrt{xyz}$ to clear the denominators and make each summand depend on just one variable.']
   ],[
    ['由对称性，满足条件的所有三元组都必须满足 $x=y=z$。','Symmetry forces every feasible triple to satisfy $x=y=z$.','对称只保证可交换变量。例如令 $x=y=\\frac{2+\\sqrt{2}}4$，$z=1/2$，也满足等式。','Symmetry only permits permutations. For instance, $x=y=\\frac{2+\\sqrt{2}}4$ and $z=1/2$ also satisfy the equation.'],
    ['将等式两边同乘 $\\sqrt{xyz}$，第一项化为 $\\sqrt{1-x}$。','Multiplying by $\\sqrt{xyz}$ turns the first term into $\\sqrt{1-x}$.','约去 $yz$ 后还剩因子 $x$，所以第一项为 $\\sqrt{x(1-x)}$。','Cancelling $yz$ leaves a factor of $x$, giving $\\sqrt{x(1-x)}$.'],
    ['把三个根式相加后平方，直接去掉全部交叉项。','Square the sum of radicals and discard all cross terms as zero.','每个根式都为正，因此交叉项都严格为正。','Each radical is positive, so every cross term is strictly positive.'],
    ['记 $s=x+y+z$，由均值不等式得 $xyz\\ge(s/3)^3$。','Let $s=x+y+z$. AM–GM gives $xyz\\ge(s/3)^3$.','均值不等式给出的是 $xyz\\le(s/3)^3$，对不全相等的正数严格成立。','AM–GM gives $xyz\\le(s/3)^3$, with strict inequality unless the variables are equal.'],
    ['由 $0<x<1$ 可知 $\\sqrt{x(1-x)}<1/2$ 恒成立。','For every $0<x<1$, we have $\\sqrt{x(1-x)}<1/2$.','单独由这个范围不能排除 $x=1/2$，这时左边恰好为 $1/2$。','The interval contains $x=1/2$, giving equality.'],
    ['取 $s=x+y+z$，函数 $s(3-s)$ 在 $0<s<3$ 上严格递增。','With $s=x+y+z$, the function $s(3-s)$ increases strictly on $0<s<3$.','它在 $s=3/2$ 处达到顶点，此后严格递减。','It has its vertex at $s=3/2$ and decreases strictly thereafter.']
   ]);
   each((s,i,j,t,l)=>{
    if(s.method)return;
    for(const k of ['ask','setup','why'])if(s[k]){
     s[k]=s[k].replace(/^(?:最大值为 \$27\/64\$，恰在 \$x=y=z=3\/4\$ 时达到。|The maximum value is \$27\/64\$, achieved exactly when \$x=y=z=3\/4\$\.)\s*/,'');
     if(l==='en')s[k]=s[k]
       .replace('be the operation of multiplying both sides of the given equation by','Multiply both sides by')
       .replace(' multiply both sides of the given equation by',' Multiply both sides by')
       .replace(' apply the Cauchy inequality to three $\\sqrt{x}\\sqrt{1-x}$-type terms, obtain ',' Applying Cauchy–Schwarz to the three terms gives ')
       .replace(/^boundary \$9\/4\$ makes both upper bounds equal to \$27\/64\$, therefore not an additional assumption\./,'The two upper bounds coincide at $s=9/4$.')
       .replace('If the product equals the upper bound, then either $s<9/4$ or $s>9/4$ in the preceding relation strictly achieves the corresponding bound, so','For $s<9/4$ and for $s>9/4$, one of the bounds is strictly below $27/64$. Hence equality requires')
       .replace('the equality in the AM-GM inequality forces','and equality in AM–GM forces')
       .replace('Thus the attainment point is fully determined.','This is the only equality case.')
       .replace('; the sum of three terms is 2, so this point is valid, the product is $27/64$, and the upper bound is actually achieved.',' The three terms sum to $2$, so the product $27/64$ is attained.')
       .replace('; the sum of three terms is 2, so this point is valid; the product is $27/64$, and the upper bound is actually achieved.',' The three terms sum to $2$, so the product $27/64$ is attained.')
    }
   });break
  }
  case '5d47f849f5e601423a':{
   // The three existing legal openings suggest useful bounds, without the answer.
   each((s,i,j,t,l)=>{
    if(s.method)return;
    for(const k of ['ask','setup','why'])if(s[k]){
     s[k]=s[k].replace(/^(?:最小值为11。|The minimum value is 11\.)\s*/,'');
     if(l==='en')s[k]=s[k]
      .replace(/For any non-negative integers? k, k\+1≤2\^k: k=0 are equal; if k holds, then/,'To prove $k+1\\le 2^k$ by induction, note that equality holds at $k=0$. Assuming the inequality at $k$, we have')
      .replace('Multiply i=1,…,2022 and utilize a_1,…,a_{2022} as a permutation of 1,…,2022 to obtain','Multiply over all $i$ and use the fact that the $a_i$ form a permutation to obtain')
      .replace('Multiply i=1,…,2022 and, using a_1,…,a_{2022} as a permutation of 1,…,2022, obtain','Multiply over all $i$ and use the permutation to obtain')
      .replace('Divide index 1,…,2022 into 11 consecutive intervals','Split the indices into the following 11 consecutive intervals')
    }
   });break
  }
  case 'cd6d0d01c8534defbf':{
   opening([
    ['从第一次全票赞成的上一轮入手，每次沿圆桌前进两个座位，考察回到出发座位需要几步。','Look at the round just before the first unanimous yes vote. Move two seats at a time and find how long it takes to return.'],
    ['写出使下一轮投赞成票的所有邻座组合，研究上一轮中隔一个座位的两票之间的关系。','List the pairs of neighbouring votes that give a yes vote next round. Relate votes two seats apart in the previous round.']
   ],[
    ['一轮全票赞成后，下一轮每个人都必须弃权。','After a unanimous yes vote, everyone must abstain.','每个人的两名邻座都投赞成，所以每个人下一轮仍投赞成。','Both neighbours voted yes, so everyone votes yes again.'],
    ['若下一轮是全票赞成，上一轮只能是全票赞成。','The only predecessor of unanimous yes is unanimous yes.','例如四人按反对、反对、弃权、弃权排列，下一轮全都赞成。','Four voters in the order no, no, abstain, abstain all vote yes in the next round.'],
    ['若某人下一轮赞成，他的两个邻座中至少有一人上一轮赞成。','Someone who votes yes must have had at least one neighbour vote yes.','反对与弃权这一对不同的票，会使中间的人投赞成。','A no and an abstention also give the middle voter a yes.'],
    ['座位数为奇数时，每次前进两个座位永远回不到起点。','With an odd number of seats, moving two seats at a time never returns to the start.','设有 $r$ 个座位，前进 $r$ 次共走 $2r$ 个座位，恰好绕了两圈。','After $r$ such moves around $r$ seats you have completed two full turns.'],
    ['索林弃权的一轮可以出现在全票赞成以后。','Thorin can abstain after a unanimous yes vote.','全票赞成会一直保持，之后不可能有人弃权。','A unanimous yes vote persists, so nobody can abstain afterwards.'],
    ['若两邻座都反对，中间的人下一轮会弃权。','If both neighbours vote no, the middle voter abstains next round.','两邻座意见一致，中间的人下一轮也投反对。','The neighbours agree, so the middle voter votes no as well.']
   ]);
   each((s,i,j,t)=>{
    if(s.method)return;
    const context=t('用 $Y,N,A$ 分别表示赞成、反对、弃权。全票赞成后这一状态会一直保持，所以索林弃权在先。记第一次全票赞成的上一轮投票为 $x_0,\\ldots,x_{r-1}$，其中至少有一票不是 $Y$，下标按人数 $r$ 取模。','Write $Y,N,A$ for yes, no and abstain. A unanimous yes vote persists, so Thorin abstained earlier. Let $x_0,\\ldots,x_{r-1}$ be the votes just before the first unanimous yes, with indices modulo $r$. At least one vote is not $Y$.');
    const rel=t('下一轮全票赞成要求每对相隔两个座位的票是 $(Y,Y)$、$(N,A)$ 或 $(A,N)$。记 $x_{i+2}=\\sigma(x_i)$，其中 $\\sigma$ 固定 $Y$，交换 $N,A$。','Unanimous yes requires each pair of votes two seats apart to be $(Y,Y)$, $(N,A)$ or $(A,N)$. Thus $x_{i+2}=\\sigma(x_i)$, where $\\sigma$ fixes $Y$ and interchanges $N$ and $A$.');
    if(i===0&&j===1){
     const list=[
      ['\\sigma(Y)=Y','\\sigma(Y)=N','\\sigma(Y)=A','\\sigma^2(Y)=N','\\sigma^2(Y)=A'],
      ['\\sigma(N)=A','\\sigma(N)=N','\\sigma(N)=Y','\\sigma^2(N)=A','\\sigma^2(N)=Y'],
      ['\\sigma(A)=N','\\sigma(A)=Y','\\sigma(A)=A','\\sigma^2(A)=N','\\sigma^2(A)=Y']
     ];
     step(s,context+'\n'+t('若 $x_{i+2}=\\sigma(x_i)$，① 研究 $Y$，② 研究 $N$，③ 研究 $A$。任选一条符合更新规则的关系。','Write $x_{i+2}=\\sigma(x_i)$. Groups ①, ② and ③ concern $Y,N,A$ respectively. Choose one relation allowed by the voting rule.'),list.flatMap((a,h)=>a.map(x=>['①','②','③'][h]+'　$'+x+'$')),rel,'0,5,10')
    }else if(i===0&&j===2||i===1&&j===0){
     const options=t(
      ['每次前进两位，走 $r$ 步回到原位。因 $r$ 是奇数，$x_i=\\sigma^r(x_i)=\\sigma(x_i)$。','走 $r$ 步只走过半圈。','因为 $r$ 是奇数，$\\sigma^r$ 固定全部三种票。','每次前进两位，经过奇数步后必定到达隔壁座位。','经过 $r$ 步后，原来的 $N$ 一定变成 $Y$。'],
      ['Moving two seats at a time returns after $r$ steps. Since $r$ is odd, $x_i=\\sigma^r(x_i)=\\sigma(x_i)$.','In $r$ steps we make only half a turn.','Since $r$ is odd, $\\sigma^r$ fixes all three votes.','An odd number of two-seat steps always lands at a neighbouring seat.','After $r$ steps a no vote must become a yes vote.']);
     step(s,(i===1?context+'\n':'')+rel+'\n'+t('假定 $r$ 为奇数，哪一项能推出矛盾？','Suppose $r$ is odd. Which argument leads to a contradiction?'),options,t('因为 $\\sigma^2$ 是恒等置换，所以奇数次复合仍为 $\\sigma$。于是每张票都是 $\\sigma$ 的不动点 $Y$，与上一轮并非全票赞成矛盾。','Since $\\sigma^2$ is the identity, an odd iterate is $\\sigma$. Every vote would have to be a fixed point of $\\sigma$, namely $Y$. This contradicts the choice of the preceding round.'),'0')
    }else if(i===0&&j===3||i===1&&j===1){
     const options=t(
      ['当 $r/2$ 为奇数，沿每次两座位走 $r/2$ 步回到起点，会迫使所有人都投 $Y$。其余偶数人数用 $N,N,A,A$ 循环排列即可。','每个偶数都可用 $N,A$ 交替排列。','$r/2$ 为奇数时，$\\sigma^{r/2}$ 是恒等置换。','$r/2$ 为偶数时，走 $r/2$ 步只能回到隔壁座位。','采用全票反对作上一轮，就能在下一轮全票赞成。'],
      ['If $r/2$ is odd, $r/2$ two-seat moves return to the start and force all votes to be $Y$. For the remaining even sizes repeat $N,N,A,A$.','For any even size, alternating $N,A$ works.','When $r/2$ is odd, $\\sigma^{r/2}$ is the identity.','When $r/2$ is even, $r/2$ two-seat moves end at an adjacent seat.','A unanimous no vote leads to a unanimous yes vote.']);
     step(s,t('现在设 $r$ 为偶数，哪条论证既排除了不可能的情形，又给出了构造？','Now assume $r$ is even. Which argument both rules out impossible sizes and constructs all other cases?'),options,t('每次走两位，走 $r/2$ 步恰好绕一圈。若 $r/2$ 为奇数，和前面一样会推出上一轮全票赞成。因此 $4\\mid r$。反过来，把 $N,N,A,A$ 重复排列，让索林坐在 $A$ 的位置，每人的邻座一人反对、一人弃权，下一轮恰好全票赞成。','After $r/2$ two-seat moves we complete one turn. If $r/2$ is odd, the earlier contradiction applies, so $4\\mid r$. Conversely, repeat $N,N,A,A$ and seat Thorin at an $A$. Each voter then has one neighbour voting no and another abstaining, giving unanimous yes on the next question.'),'0')
    }
   });break
  }
  case '26b27048e93bd57ebb':{
   opening([
    ['若某个奇素数整除 $m+n$，在这个素数的模下比较两个初始数，检查两种平均数是否保持同一余数。','If an odd prime divides $m+n$, reduce both starting fractions modulo it and test whether the two means preserve the same residue.'],
    ['把目标数写成两个初始数的加权平均，研究不断取算术平均能构造哪些权重。','Write the target as a weighted average of the two starting fractions. Find which weights can be constructed by repeated arithmetic means.']
   ],[
    ['只用一次算术平均就能把任意两个互为倒数的正数变成 $1$。','The arithmetic mean of any two positive reciprocals is $1$.','取 $2$ 与 $1/2$，算术平均为 $5/4$。','The arithmetic mean of $2$ and $1/2$ is $5/4$.'],
    ['调和平均数总等于两个数的几何平均数。','The harmonic mean always equals the geometric mean.','取 $2$ 与 $1/2$，调和平均数为 $4/5$，几何平均数为 $1$。','For $2$ and $1/2$, the harmonic mean is $4/5$ and the geometric mean is $1$.'],
    ['若素数 $q$ 整除 $m+n$，则 $q$ 必整除 $m$ 或 $n$。','A prime dividing $m+n$ must divide $m$ or $n$.','若 $q$ 还整除其中一个数，就也整除另一个数，这与互质矛盾。','If the prime divided one summand, it would divide the other, contradicting coprimality.'],
    ['模 $2$ 时仍能直接除以 $2$，所以只需研究奇偶性。','Division by $2$ works modulo $2$, so a parity argument suffices.','模 $2$ 时 $2$ 没有乘法逆元。','The number $2$ has no multiplicative inverse modulo $2$.'],
    ['两数都同余于 $-1$ 时，它们的调和平均一定同余于 $1$，模数是任意奇素数。','For any odd prime, the harmonic mean of two residues equal to $-1$ is congruent to $1$.','分子同余于 $2$，分母同余于 $-2$，故商同余于 $-1$。','The numerator is congruent to $2$ and the denominator to $-2$, giving $-1$.'],
    ['只取算术平均，有限步内就能精确得到端点之间的任意实数。','Arithmetic means alone generate every real number between the endpoints in finitely many steps.','从有理数出发，每次取平均得到的仍是有理数。','An arithmetic mean of rational numbers remains rational.']
   ]);
   each((s,i,j,t)=>{
    if(s.method)return;
    if(j===1){
     step(s,t('设奇素数 $q\\mid m+n$。由互质性，$q\\nmid mn$。初始的两个数模 $q$ 都同余于 $-1$。假定 $x,y$ 也都同余于 $-1$，哪条结论对任意这样的 $q$ 都成立？','Suppose an odd prime $q$ divides $m+n$. Coprimality gives $q\\nmid mn$. Both starting fractions are congruent to $-1$ modulo $q$. If $x,y$ also have residue $-1$, which statement holds for every such $q$?'),
      t(['两种平均数的分母均可逆，余数都与 $-1$ 同余。','算术平均与 $1$ 同余，调和平均与 $-1$ 同余。','两种平均数都与 $1$ 同余。','调和平均的分母被 $q$ 整除。','算术平均一定与 $0$ 同余。'],['Both denominators are invertible and both means are congruent to $-1$.','The arithmetic mean is congruent to $1$ and the harmonic mean to $-1$.','Both means are congruent to $1$.','The denominator of the harmonic mean is divisible by $q$.','The arithmetic mean is congruent to $0$.']),
      t('模 $q$ 时，算术平均同余于 $(-2)/2$，调和平均同余于 $2/(-2)$，均为 $-1$。因 $q$ 是奇素数，两式分母都可逆，且 $-1\\not\\equiv 1$。故能得到 $1$ 时，$m+n$ 没有奇素因子。','Modulo $q$ the two means reduce to $(-2)/2$ and $2/(-2)$, both $-1$. Since $q$ is odd, both denominators are invertible and $-1\\not\\equiv 1$. Thus reaching $1$ rules out every odd prime factor of $m+n$.'),'0')
    }else{
     step(s,t('考虑 $m+n=2^t$ 的情形。若 $m=n$，则两数都等于 $1$。若 $m\\ne n$，不断对相邻的两个已知值取算术平均，可得到 $\\frac{j}{2^t}\\frac mn+(1-\\frac{j}{2^t})\\frac nm$，其中 $0\\le j\\le 2^t$ 为整数。取哪个 $j$ 可使该式等于 $1$？','Consider the case $m+n=2^t$. If $m=n$, both are $1$. For $m\\ne n$, repeatedly averaging adjacent values constructs $\\frac{j}{2^t}\\frac mn+(1-\\frac{j}{2^t})\\frac nm$ for each integer $0\\le j\\le 2^t$. Which $j$ gives $1$?'),
      ['$j=n$','$j=m$','$j=0$','$j=2^t$','$j=2^{t-1}$'],
      t('每次在相邻的权重之间插入中点，分母就可加倍。取 $j=n$，得到 $\\frac{n}{m+n}\\frac mn+\\frac{m}{m+n}\\frac nm=1$。','Inserting the midpoint between each pair of adjacent weights doubles the available denominator. Taking $j=n$ gives $\\frac{n}{m+n}\\frac mn+\\frac{m}{m+n}\\frac nm=1$.'),'0')
    }
   });break
  }
  }
  return c
 }
}

// This only changes the displayed text. It preserves all question and step IDs.
function improveSampledSMC(c){
 if(!c?.open)return c;
 let good,foils,polish;
 switch(c.id){
 case '6c77e5b911b62acdd5':
  good=[['先求出正平方根，再用负指数的倒数法则处理 $x^{-x}$。','Find the positive square root first. Then use the reciprocal rule for the negative exponent in $x^{-x}$.']];
  foils=[
   ['把指数 $1/2$ 当作乘数，得到 $x=(1/4)/2$。','Treat the exponent $1/2$ as a multiplier and take $x=(1/4)/2$.','此处指数 $1/2$ 表示开平方。','An exponent of $1/2$ means a square root.'],
   ['开正平方根时，分母要开平方，还要在分式前加负号。','Take the square root of the denominator and put a minus sign before the fraction.','正数的算术平方根是正数。','The principal square root of a positive number is positive.'],
   ['把负指数的负号移到幂的前面，写成 $x^{-x}=-x^x$。','Move the minus sign outside and write $x^{-x}=-x^x$.','负指数取倒数，不改变正底数幂的正负。','A negative exponent takes the reciprocal. A positive base still gives a positive result.'],
   ['因为底数和指数都写着 $x$，直接约去，所得的幂为 $1$。','Cancel the $x$ in the base against the $x$ in the exponent to obtain $1$.','底数和指数不是可约的公因子。','A base and its exponent are not common factors that can be cancelled.']
  ];break;
 case '8a511f429952aeadb6':
  good=[['若莫莉已吃 $x$ 克，先用速率比写出米莉吃掉的量，再分别从 $100$ 克中减去。','Let Molly have eaten $x$ grams. Use the rate ratio to find how much Milly has eaten, then subtract each amount from $100$.']];
  foils=[
   ['米莉吃得快一倍，所以她剩下的也一定是莫莉的两倍。','Milly eats twice as fast, so she has twice as much left as Molly.','两倍关系适用于吃掉的量。两人起初一样多，吃得快的人剩得少。','The ratio applies to the amounts eaten. Both start with the same amount, so the faster eater has less left.'],
   ['设莫莉已吃 $x$ 克，米莉只吃了 $x/2$ 克。','If Molly has eaten $x$ grams, Milly has eaten $x/2$.','两人用时相同，米莉的速率更高。','Both have been eating for the same time, and Milly eats faster.'],
   ['把莫莉吃掉的量设为米莉吃掉的量的三倍。','Set the amount Molly has eaten equal to three times the amount Milly has eaten.','三倍指剩下的量，不是吃掉的量。','The factor of three describes what remains.'],
   ['用米莉吃掉的量除以 $200$ 克，得到她吃掉自己那份的比例。','Divide what Milly has eaten by $200$ grams to get the fraction of her own ice cream she has eaten.','分母用她自己那份的起始质量。','Use the original mass of Milly’s own ice cream as the denominator.']
  ];
  polish=s=>s.replaceAll('Millie','Milly').replace('Let Molly eat $x$ grams, then Milly eats $2x$ grams.','If Molly has eaten $x$ grams, Milly has eaten $2x$ grams.').replace('The remaining amount satisfies','The amounts left satisfy').replace(/^so Milly eats/,'So Milly has eaten');
  break;
 case 'caa1a3965095e74ad1':
  good=[['把 $f$ 连续复合三次，比较一次项系数和常数项，再求反函数。','Compose $f$ with itself three times. Match the slope and constant term, then find the inverse.']];
  foils=[
   ['把 $f(f(f(x)))$ 当作 $3f(x)$。','Replace $f(f(f(x)))$ by $3f(x)$.','每一层的输入都是上一层的输出，不能把三次复合当作三项相加。','Each new input is the previous output. Composition and addition are different operations.'],
   ['复合三次后，常数项总是 $3b$。','The constant term after three applications is always $3b$.','内层的常数也要乘上外层的一次项系数。','An outer application multiplies the inner constant term by its slope.'],
   ['直接把 $27x-52$ 的反函数作为 $g$。','Take $g$ to be the inverse of $27x-52$.','题目要求撤销一次 $f$，此式撤销的是三次复合。','The required function undoes one application of $f$. This proposal undoes three.'],
   ['把 $f$ 的表达式本身作为反函数，因为两者都是一次函数。','Use $f$ itself as the inverse because both functions are linear.','若 $f$ 是自身的反函数，则复合两次的斜率为 $1$。这和三次复合的斜率为 $27$ 不相容。','A self-inverse affine function has $a^2=1$. That is incompatible with $a^3=27$.']
  ];
  c.en.text=c.en.text.replace('Given the real number $a,b$, the function','For real numbers $a$ and $b$, the function');
  break;
 case '1c00c704faa8f447bb':
  good=[
   ['从个位向左逐列相减，记录每次退位对上一列的影响。','Subtract from the units column to the left, carrying each borrow into the next column.'],
   ['把竖式改为加法，从 $P0R2+2008$ 出发逐位检查进位。','Rewrite the subtraction as addition. Add $2008$ to the four-digit number with digits $P,0,R,2$ and track the carries.']
  ];
  foils=[
   ['个位没有退位，所以 $S-2=8$。','There is no borrowing in the units column, so $S-2=8$.','这会让 $S=10$，超出了数字范围。','This requires $S=10$, which is not a digit.'],
   ['把个位差直接取绝对值，令 $|S-2|=8$。','Use the absolute difference $|S-2|=8$ in the units column.','从 $0$ 到 $9$ 的数字和 $2$ 的差的绝对值最多是 $7$。','A digit differs from $2$ by at most $7$.'],
   ['十位对应的结果是零，所以必有 $R=0$。','The tens digit of the result is zero, so $R=0$.','个位退位会改变十位上的数。','Borrowing for the units column changes the tens column.'],
   ['百位的结果是零，所以不必检查十位是否从百位退位。','The hundreds digit of the result is zero, so there is no need to check whether the tens column borrowed from it.','百位必须计入向十位借出的一百。','The hundreds column must account for any hundred lent to the tens column.'],
   ['因为个位退位，所以千位也必须向百位借出一千。','Borrowing for the units column forces the thousands column to lend a thousand to the hundreds column.','只要百位原本够借给十位，就不必再向千位借。','If the hundreds column can lend to the tens column, the thousands column need not lend anything.'],
   ['把第二个四位数的百位当成未知数字 $R$。','Treat $R$ as the hundreds digit of the second number.','第二个四位数是 $P0R2$，百位为 $0$。','The second number has digits $P,0,R,2$, so its hundreds digit is $0$.']
  ];
  polish=s=>s.replace('so a carry is needed','so we must borrow').replace("The ten's place borrows 1, then lends to the unit's place and remains with", 'The tens column borrows one hundred, lends one ten to the units column and is left with').replace("The hundred's place loses 1 and has", 'The hundreds column loses one and has').replace("The thousand's place has",'The thousands column gives').replace('The sum of four numbers is 16. The answer is 16.','The four digits add up to 16.');
  break;
 default:return c
 }
 if(c.open.valid.length!==good.length||c.open.dead.length!==foils.length)return c;
 c.open.valid.forEach((v,i)=>{[v.zh,v.en]=good[i]});
 c.open.dead.forEach((v,i)=>{[v.zh,v.en,v.why.zh,v.why.en]=foils[i]});
 if(polish)for(const r of c.en.routes)for(const s of r.steps)for(const t of ['ask','why','setup'])if(s[t])s[t]=polish(s[t]);
 if(polish&&typeof c.en.derivation==='string')c.en.derivation=polish(c.en.derivation);
 return c
}

