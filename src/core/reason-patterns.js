// Reasoning prompts for recurring situations with explicit evidence in the
// supplied solution. Each predicate is tested against this step, not keywords
// in the problem's title. No distractor is an invented numerical answer.
const ReasonPatterns=(()=>{
 const motifs=[];
 function add(when,ask,why,yes,no){
    motifs.push({when,ask,why,yes,no})
 }
 add(/抽屉原理|鸽巢原理|个前缀和只有|前缀和.*剩余类.*相同/,
 ['要推出两个不同位置对应同一类，哪一步是关键？','What forces two distinct positions into the same class?'],
 ['按位置计数，即使数值可能重复，只要位置数多于可用类别数，就有一类对应至少两个位置。','Count positions, including repetitions. More positions than classes force a shared class.'],
 [['给每个位置指定一类，验证位置数严格大于类别数。','Assign each position a class and prove there are more positions than classes.'],['若每类至多出现一次，检查这些类别是否容纳得下所有位置。','Assume at most one occurrence per class and compare total capacity with the number of positions.']],
 [['位置数等于类别数就一定出现重复。','Equal numbers of positions and classes already force repetition.'],['只要出现重复，就一定有某一类至少出现三次。','A repetition always forces a triple.'],['只算不同的数值，先删掉所有数值相同的位置，删后总数必定不变。','Delete every repeated value before counting. This never changes the number of positions.']]);
 add(/至少有一种共同|补集不相交|互补对/,
 ['把集合与它的补集配成一对。若要求任意两个不同的入选集合都有交点，这样配对有什么用？','Pair a set with its complement. If distinct chosen sets must intersect, what does the pairing imply?'],
 ['互补集合没有公共元素，每对至多取其一。能否达到这个上界还需构造。','Complements are disjoint. At most one set per pair can be used. Attainment needs a construction.'],
 [['每对至多取一个，所以对数给出上界。','At most one per pair gives an upper bound.'],['若选择的个数大于对数，就会选中某一对的两端。','Taking more sets than pairs would include both complements in one pair.']],
 [['每对任取一个，所得集合一定两两相交。','Choosing arbitrarily from each pair always gives an intersecting family.'],['互补的两个集合有相同的元素，必须同时取。','Complements share the same elements, so take both.'],['每对最多取一个，因此必须每对都取一个。','At most one per pair forces exactly one from each pair.']]);


 add(/二进制.*最低|最低.{1,13}位.*(?:二进制|余数|2\^)/,
 ['要把除以 $2^k$ 的余数限制转成二进制位的限制，应该保留哪些信息？（从右数第一位是个位。）','How can a remainder modulo $2^k$ constrain the binary digits? Count positions from the right, starting with the units digit.'],
 ['写成 $N=2^kq+r$，其中 $0\\le r<2^k$。低 $k$ 位正好表示 $r$，因此 $r\\ge 2^{k-1}$ 等价于第 $k$ 位为 $1$。','Write $N=2^kq+r$ with $0\\le r<2^k$. The low $k$ bits encode $r$. Thus $r\\ge2^{k-1}$ precisely when bit $k$ is one.'],
 [['去掉所有高于第 $k$ 位的位，它们只贡献 $2^k$ 的倍数。','Discard digits above position $k$. They contribute only multiples of $2^k$.'],['看数的最低 $k$ 位所表示的数，把它与余数的限制比较。','Apply the restriction to the value represented by the last $k$ bits.']],
 [['只看最高 $k$ 位，余数与低位无关。','Use only the top $k$ bits. The lower bits do not affect the remainder.'],['只看末位，因为奇偶性决定除以任何 $2$ 的幂的余数。','Use only parity. It determines the remainder modulo every power of two.'],['余数大于等于 $2^{k-1}$ 就表示最低 $k$ 位全部为 $1$。','A remainder at least $2^{k-1}$ means all of the lowest $k$ bits must be one.']]);
 add(/二阶差分恒定|二阶差分为常数|相邻差之差为常数/,
 ['整数点上的二阶差分是常数，这能怎样缩小需要确定的范围？','The second difference on integer inputs is constant. How does this restrict the sequence?'],
 ['一次差分构成等差数列。逐项求和就得到关于下标的至多二次式。只在整数点用这个结论。','First differences are arithmetic. Summing gives a polynomial of degree at most two in the index. The argument concerns integer inputs.'],
 [['先把相邻差视为等差数列，再累加还原原数列。','Treat consecutive differences as an arithmetic sequence, then sum.'],['用至多二次式匹配两个初值和二阶差分，再用递推验证。','Match two initial values and the second difference with a polynomial of degree at most two and verify it by recurrence.']],
 [['一次差分一定是常数，原数列只能是等差数列。','The first difference must be constant, so the original sequence is arithmetic.'],['只要整数点成立，就能直接确定所有非整数点的函数值。','Values at integer inputs alone determine all noninteger values.'],['只给定二阶差分，就能唯一确定原数列。','The second difference alone determines the entire sequence.']]);


 add(/完全平方(?:数)?[，。；]|指数.*(?:奇偶|偶数)|指数.*同奇偶/,
 ['如何用质因子的指数来检验一个正整数是否是完全平方数？','Which test decides whether a positive integer is a square?'],
 ['平方时每个指数都翻倍。反过来，每个质因子的指数均为偶数，才可以分别减半得到整数平方根。','Squaring doubles each exponent. Conversely, even exponents can all be halved to give an integer square root.'],
 [['逐个质因子检查指数是否为偶数，缺少的质因子按指数零处理。','Check each prime exponent for evenness, treating absent primes as having exponent zero.']],
 [['所有质因子指数的总和为偶数就够了。','Only the sum of the exponents needs to be even.'],['每个质因子的指数至少为二就可以。','Each nonzero exponent merely needs to be at least two.'],['只查最大的那个质因子的指数。','Test only the exponent of the largest prime.']]);
 add(/等比数列求和|等比和|有限等比|等比级数/,
 ['使用有限等比和消去一串项前，公比还要检查什么？','Before eliminating a finite geometric sum, which case needs attention?'],
 ['把原式乘以公比再相减时，可以消去中间项。若要除以公比减一，须先排除公比为一的情况。','Multiplying by the ratio and subtracting cancels internal terms. Before dividing by the ratio minus one, handle ratio one separately.'],
 [['先处理公比为一的情形。其余情形才允许除以公比减一。','Separate ratio one before dividing by the ratio minus one.'],['先错位相减，暂不作除法，再看乘在和前面的系数能不能消去。','Shift and subtract first. Check the coefficient of the sum before canceling it.']],
 [['首项非零，公比减一就一定非零。','A nonzero first term forces the ratio minus one to be nonzero.'],['公比等于一时，有限等比和必为零。','If the ratio is one, every finite geometric sum vanishes.'],['令项数趋于无穷，任意公比都能得到同一个有限结果。','Replace the finite sum by an infinite one. Any ratio gives the same finite answer.']]);
 add(/两两互不包含|互不包含|(?:包含于|包含关系).{0,30}矛盾/,
 ['把对象表示为集合后，要排除一对集合之间的包含关系，需要怎样的证据？','After encoding objects as sets, what certifies that neither of two sets contains the other?'],
 ['两个方向都要排除。找一个只属于第一集合的元素，再找一个只属于第二集合的元素。','Rule out containment in both directions. Find a witness in each of the two set differences.'],
 [['分别在两个差集中找元素。','Show both set differences are nonempty.']],
 [['只证明两个集合大小不同。','Show the two sets have different sizes.'],['只证明两个集合的并集非空。','Check that their union is nonempty.'],['只要存在一个元素在第一集合里而不在第二集合里就够了。','One element in the first set but not the second is enough for both directions.']]);


 add(/不超过.{1,32}取到|取等|等号成立|等号当|达到等号|恰当.{1,36}取等/,
 ['如果推导连续用了几个不等式，要判断最后的界是否能取到，怎样检查？','A chain of inequalities gives a bound. How do you test whether it can be attained?'],
 ['同向不等式连接首尾。中间只要有一步严格，首尾就不可能相等。因此要把各步等号条件和原题约束放在一起核对。','A strict step makes the whole chain strict. Check simultaneous equality against every original restriction.'],
 [['找同一组满足原题条件的数据，使每个估计同时取等号。','Find one admissible input giving equality at every step.'],['把各步的等号条件联立，再检验解是否真的满足原题。','Solve all equality conditions together and check the original constraints.']],
 [['每个不等式分别举一个能取等的例子就够了。','Different examples attaining the separate bounds are enough.'],['最后一个不等式有等号，就可以忽略先前的估计。','Only the last inequality needs to be sharp.'],['只要有一列数据无限接近这个界，就证明界能取到。','Getting arbitrarily close to the bound proves attainment.']]);
 add(/反设.{0,24}(?:不存在|没有)|假设不存在/,
 ['要用反证法处理一个存在性结论，应当让反面假设覆盖哪些情形？','For a proof of existence by contradiction, what must the contrary assumption cover?'],
 ['否定“存在合适的对象”，就要假设所有允许的对象都失败。再从中导出与已知条件冲突的推论。','Negate existence by assuming that every admissible candidate fails. A contradiction with the givens then proves existence.'],
 [['假定所有允许的候选都不满足要求，找出这些失败条件之间的冲突。','Assume every admissible candidate fails and look for incompatible consequences.']],
 [['只让任意挑出的一个例子失败，就能否定存在性。','A single failed example disproves existence.'],['反面假设里同时删去原题所有限制。','Negate the conclusion and discard all given restrictions at once.'],['只需证明一个候选失败，再把它换成另一个失败的候选。','Two failed candidates always suffice, regardless of the other possibilities.']]);
 add(/归纳假设|归纳法|假设.{0,12}成立.{0,35}则.{0,14}成立/,
 ['这里打算把结论逐步推广。为了避免在归纳中循环论证，能用哪些已经成立的情形？','Which cases can be used without circularity when extending the result by induction?'],
 ['先核实起点。归纳步只能调用已经覆盖的情形，并要保证递推不会跨过没有验证的起始位置。','Verify the starting cases. Invoke the claim only at earlier covered indices, and check that no required starting value is missing.'],
 [['先检查所有必需的初值，再把待证情形归到严格更小且已覆盖的情形。','Check every required base case, then reduce to strictly smaller cases covered by the hypothesis.']],
 [['把正要证明的情形当成已知，再推出自身。','Assume the target case and deduce it from itself.'],['验证连续的三个小值后，不必检查推广步骤。','Three consecutive examples always dispense with the induction step.'],['只证明从某项到下一项的传递，不用确认任何起点。','A transition alone is enough without a base case.']]);


 add(/从两边同除|方程.{0,20}因式分解|解方程.{0,20}分解因式|提出公因式|提取公因式|两边都有|原方程等价于\s*\$\$?\([^$]*=[^$]*scriptsize/,
 ['把等式移到同一边，发现若干项有公因式。怎样变形才不会漏解？','After moving terms to one side you find a common factor. How can you keep every solution?'],
 ['先在原定义域内把乘积为零的情形列全。若直接约去可能为零的因子，就会漏掉它为零时的解。','Stay in the original domain and split the zero product into cases. Dividing by a factor that could vanish may lose roots.'],
 [['先讨论公因式为零的情形，只有在它不为零时再约去。','Treat a zero common factor separately. Cancel it only on the nonzero branch.'],['保留所有因子。若乘积为零，分别检查各因子为零时的解。','Keep every factor and check the zero set of each when the product is zero.']],
 [['公因式在两边同时出现，任何情况下都能约去。','A common factor can always be canceled because it occurs on both sides.'],['只需找所有因子同时为零的点。','Keep only inputs where all factors vanish at once.'],['只需对公因式非零的情形验根，其余自动不合法。','Discard all zeros of the common factor before checking the equation.']]);
 add(/独立.{0,40}概率|概率.{0,40}独立|概率.{0,32}相互独立|全概率/,
 ['在这里分情形计算概率，什么条件能保证合并时不重不漏？','How can probabilities from separate cases be combined without omissions or double counting?'],
 ['先按互斥且穷尽的情形分类。各情形内的条件概率要乘该情形发生的概率，再相加。','Use disjoint, exhaustive cases. Weight the conditional probability in each case by the probability of the case.'],
 [['把目标事件与每一种情形取交集，再加上这些互斥事件的概率。','Intersect the target with each case and add the probabilities of these disjoint pieces.'],['先求各分支的概率，再以它们为权重合并条件概率。','Find the probability of each branch and weight its conditional probability accordingly.']],
 [['不同情形下的条件概率一定能直接相加。','Conditional probabilities in different cases can always be added directly.'],['只要分成两种情况，就给每种一半的权重。','Any split into two cases gives each weight one half.'],['把互斥的两个分支当作独立事件，直接相乘。','Multiply the probabilities of disjoint branches as if they were independent.']]);
 add(/最小反例|最小性矛盾|无限递降/,
 ['选出一个最小的正整数候选后，什么样的构造能与它的最小性冲突？','After choosing a least positive integer with the required properties, what would contradict minimality?'],
 ['新对象必须仍满足原来的全部限制，而且对应的正整数严格变小。只得到另一个同样大的对象还不够。','The new candidate must satisfy all the original conditions and give a strictly smaller positive integer.'],
 [['得到一个严格更小且仍符合全部条件的正整数。','Produce a smaller positive integer satisfying every condition.']],
 [['把同样的数写成另一种形式。','Represent the same number in a different way.'],['得到一个更小的实数，无需验证它是整数。','Obtain a smaller real number without checking integrality.'],['只需让候选值不增，等号也足以构成矛盾。','Show only nonincrease. Equality already contradicts minimality.']]);


 add(/由欧拉定理|欧拉函数|费马小定理|乘法阶/,
 ['想通过周期缩小幂的指数。使用欧拉定理前，要先核对什么？','To reduce an exponent by a period, what must be checked before invoking Euler’s theorem?'],
 ['先核对底数与模数互质。若不互质，可以分解模数，对各部分分别论证，不能对原模数直接套用定理。','Check coprimality of the base and modulus. If it fails, handle prime-power parts separately rather than applying the theorem to the entire modulus.'],
 [['检验底数和模数的最大公因数是否为一。','Check that the base and modulus have greatest common divisor one.']],
 [['只要指数是正整数，就能直接按欧拉函数取余。','Every positive exponent can be reduced modulo the totient without further checks.'],['只需指数与模数互质，不必管底数。','Only the exponent needs to be coprime to the modulus.'],['模数为奇数时，任何底数都有乘法逆元。','An odd modulus makes every base invertible.']]);
 add(/两两互质|中国剩余定理|孙子定理|模 ?(?:1000|125).*模 ?8/,
 ['把多个同余条件合起来时，为什么要检查模数之间的关系？','Why do the moduli matter when combining these congruences?'],
 ['两两互质时，同余条件唯一确定一个模乘积的剩余类。不互质时须考虑相容性，一般只能确定模最小公倍数的剩余类。','Pairwise coprime moduli give a unique class modulo their product. In general check compatibility and use the least common multiple.'],
 [['两两互质时才能直接把最小公倍数换成模数之积。','Pairwise coprimality lets you replace the least common multiple by the product.']],
 [['不同的模数一定互质。','Different moduli are automatically coprime.'],['相同的余数能保证所有模数都互质。','Equal residues ensure coprime moduli.'],['把余数相加就得到模乘积的余数。','Adding residues gives the residue modulo the product.']]);
 add(/两面计数|双计数|双重计数|从两方面计数|总边数|度数和/,
 ['若把对象当作顶点，把关系当作边，计数时怎样避免重复？','Represent objects by vertices and relations by edges. How do we track repeated counts?'],
 ['在无向简单图中，一条边在两个端点各贡献一次。若只看跨组边，从其中一侧计数时则每条只数一次。','An edge contributes once at each end in a simple undirected graph. For edges between two groups, counting from one side counts each exactly once.'],
 [['统计所有端点时每条无向边算两次。','In an all-vertex degree sum each undirected edge is counted twice.'],['若只数两组之间的边，可以固定一侧，逐个统计该侧各点连向另一侧的边。','For edges between groups, sum the cross-group degrees on one side.']],
 [['把全部顶点的度相加，每条无向边只算一次。','The sum of all degrees counts each undirected edge once.'],['每个顶点都连了同样多的边，无需检查题目有没有这个条件。','All vertices have equal degree even without any assumption.'],['交换边的两个端点必定得到一条新的无向边。','Reversing endpoints produces a different undirected edge.']]);


 add(/重叠.{0,15}重复计数|交集.{0,30}并集|容斥|减去重复|多算了一次|各计.{0,4}次/,
 ['目标对象可能同时出现在两类中，怎样把两项计数合并？','Some objects might lie in both classes. How do we count their union?'],
 ['分别统计后，重合的对象已被算过两次。每个重合的对象减去一次。','The two separate counts include every shared object twice. Subtract one copy of each.'],
 [['两类大小之和减去交集大小。','Add both counts and subtract the size of the intersection.'],['先数第一类，再只数第二类中没有出现在第一类的对象。','Count the first class, then only the objects exclusive to the second.']],
 [['有重叠就把交集全部扣两次。','Subtract the entire intersection twice.'],['只要每类内部没有重复，两个计数就一定能直接相加。','Distinctness within each class always makes simple addition valid.'],['把两类的大小相乘即可得到并集大小。','Multiply the two sizes to find the union.']]);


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
 function make(rule,z,e,sub){
   const answer={};
   for(const [j,l] of ['zh','en'].entries()){
     const s=l==='zh'?z:e;
     const claim=s.why||'';
     const optional=s.setup||'';
     const options=[...rule.yes,...rule.no].map(o=>o[j]);
     answer[l]={decision:true,caseIdea:true,ask:rule.ask[j],why:[rule.why[j],claim].filter(Boolean).join('\n'),multi:false,
       options,ok:rule.yes.map((_,i)=>i)};
     if(optional)answer[l].setup=optional
   }
   return answer
 }
 function situate(zh,en,seen){
   const rule=motifs.find(k=>k.when.test(zh.why)&&!seen.has(k.when));
   if(!rule)return;
   seen.add(rule.when);return make(rule,zh,en)
 }
 function objective(s){
    if(s.zh.routes[0].steps.length>1)return s;
    const z=s.zh.routes[0].steps.at(-1),e=s.en.routes[0].steps.at(-1);
    const rule=motifs.find(x=>x.when.test(z.why));if(!rule)return s;
    const prep=make(rule,{},{});
    const rec={...s};
    for(const l of ['zh','en']){
      const r=s[l].routes[0];
      rec[l]={...s[l],routes:[{...r,steps:[prep[l],...r.steps]}]}
    }
    return rec
 }
 return {situate,forExtremum,make,objective}
})();
