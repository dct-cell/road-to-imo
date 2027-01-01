/* Bilingual guidance after improveAsks. Preserve all answer, draw, route and
 * saved-draft indexes. The geometry copy below never mutates diagrams or TeX. */
const reviseSample=(()=>{
const packets={
"81dee1e78ad9f89690":[
[["用子集数解释中央二项式系数，再追踪区间内素数在阶乘中的去留。","Count subsets for the central binomial coefficient and track the primes in the factorials."],
["把区间内的素数相乘，先比较乘积大小，再用对数估计素数个数。","Bound the product of the primes in the interval and take logs to estimate their number."],
["先对相邻的二次幂区间建立估计，再用它们夹住一般的实数端点。","First estimate counts between consecutive powers of two, then bracket a real endpoint."]],
[["用第 $2n$ 行的中央项代替这一行二项式系数的总和。","Replace the sum of row $2n$ by its central entry.","中央项以外还有正项。取 $n=1$，中央项是 2，整行之和是 4。","All other entries are positive. For $n=1$ the middle entry is 2 and the row sums to 4."],
["把区间 $(n,2n]$ 内每个整数都列为中央项的约数。","Take every integer in $(n,2n]$ as a divisor of the central coefficient.","取 $n=3$，中央项为 20，区间内的 6 不整除它。素数条件不可丢。","For $n=3$ the coefficient is 20, which is not divisible by 6. Primality matters."],
["把 $\\pi(2n)-\\pi(n)$ 当成包含左端点的素数个数。","Count primes in the closed interval $[n,2n]$ using $\\pi(2n)-\\pi(n)$.","若 $n$ 是素数，减去 $\\pi(n)$ 时已经减去了它自身。","For prime $n$, subtracting $\\pi(n)$ removes $n$ itself."],
["将 $\\log_2(2^{2n})$ 写成 $2\\log_2(2n)$，再估计素数个数。","Write $\\log_2(2^{2n})$ as $2\\log_2(2n)$ before bounding the count.","对数与同底指数互逆，指数 $2n$ 整体留下。","The logarithm undoes the power of two, leaving the entire exponent $2n$."],
["认为含有这些素因子就足以把中央项的值确定为它们的乘积。","Equate the central coefficient to the product of the primes in the interval.","$n=3$ 时区间内只有素数 5，而中央项还含有素因子 2。","For $n=3$ the only prime in the interval is 5, but the coefficient also contains factors of 2."],
["将 $\\pi(2^n)$ 展开成 $n\\pi(2)$，把素数计数当作对数。","Expand $\\pi(2^n)$ as $n\\pi(2)$ as if prime counting were a logarithm.","$\\pi(8)=4$，但 $3\\pi(2)=3$。要按区间计数。","Here $\\pi(8)=4$ but $3\\pi(2)=3$. Count by intervals."]]
],
"46a33f58912187ff9d":[
[["把给定和中的三个带系数对数分别记成变量，考察三者的乘积。","Assign variables to the three weighted logarithms and examine their product."],
["利用换底公式，将目标改用给定三项的两两乘积表示。","Change bases to express the target in pairwise products of the given terms."],
["利用 $b\\le a^{10}$ 限制第一项，再把另外两项的和与积消去。","Use $b\\le a^{10}$ to bound the first term and eliminate the sum and product of the other two."]],
[["把相反方向的两个对数相加，认为它们总是互相抵消。","Use the rule that two logarithms with base and argument interchanged cancel in a sum.","它们互为倒数。题中底数和真数都大于 1，对数都为正。","They are reciprocals. These bases and arguments all exceed one, so both values are positive."],
["把三个对数的乘积化成 1 时，将系数 2 和 5 一同约掉。","Cancel the coefficients 2 and 5 along with the cyclic product of logarithms.","换底只约去了三个对数相乘的部分，外面的常数还要保留。","Only the logarithms cancel cyclically. The scalar factors remain."],
["由 $b\\le c^2$ 推出 $\\log_b c\\ge2$。","Infer $\\log_b c\\ge2$ from $b\\le c^2$.","对两边取以 $b$ 为底的对数给出 $1\\le2\\log_b c$，下界是二分之一。","Taking logs yields $1\\le2\\log_b c$, giving a lower bound of one half."],
["令三个带系数的对数相等，用算术平均值代入求界。","Set all three weighted logarithms equal to their arithmetic mean.","若三者均为 4，乘积为 64，与换底后固定的乘积 10 矛盾。","Three equal terms would all be 4, with product 64 rather than the required 10."],
["将 $\\log_a b$ 与 $\\log_b c$ 相乘，按同底乘积法则得到 $\\log_a(bc)$。","Multiply $\\log_a b$ by $\\log_b c$ to obtain $\\log_a(bc)$.","换底后中间的 $\\ln b$ 约去，留下的是 $\\log_a c$。","Changing base cancels the middle $\\ln b$ and leaves $\\log_a c$."],
["从 $c^2>1$ 直接加入 $c<-1$ 的对数分支。","Include a branch with $c<-1$ since $c^2>1$.","题中 $c$ 同时出现在对数的底数和真数位置，都要求它为正。","Here $c$ is both a base and an argument, each requiring positivity."]]
],
"aa4e13ece42804398d":[
[["分别考察底数大于一和小于一时，两层对数的共同定义域。","Find the domain of the nested logarithm separately for bases above and below one."],
["把两个幂移到一边，在复合对数过零的位置两侧比较符号。","Collect the powers on one side and compare signs across the zero of the nested logarithm."]],
[["只用 $x>0$ 限制内层对数，就对全部正数求解。","Use the inner condition $x>0$ as the full domain.","$x=1$ 时内层值为零，外层对数无定义。","At $x=1$ the inner value is zero and the outer logarithm does not exist."],
["底数小于一时，把两次递减函数复合后仍按递减处理。","For a base below one, treat the composition of the two decreasing functions as decreasing.","两次改变次序恢复原次序，复合在其定义域上严格递增。","Reversing order twice preserves it. The composition increases on its domain."],
["把 $\\log_a(\\log_a x)$ 写成 $(\\log_a x)^2$。","Replace $\\log_a(\\log_a x)$ by $(\\log_a x)^2$.","取 $x=a$，前者为 0，后者为 1。","At $x=a$ the first is zero and the second is one."],
["不区分底数范围，一律要求内层对数为正时 $x>1$。","Require $x>1$ for the inner logarithm to be positive for either type of base.","若 $0<a<1$，则 $\\log_a x>0$ 恰要求 $0<x<1$。","For $0<a<1$, positivity requires $0<x<1$."],
["把差 $a^x-x^x$ 合并成 $(a-x)^x$。","Combine $a^x-x^x$ into $(a-x)^x$.","取 $a=3,x=2$，两式分别为 5 和 1。","With $a=3,x=2$, these expressions give 5 and 1."],
["用 $x^x$ 在全体正数上严格递增作为比较依据。","Base the comparison on strict increase of $x^x$ throughout the positive axis.","$x=1/4$ 和 $x=1/2$ 时幂值相等。应固定相同的正指数比较底数。","The values at $1/4$ and $1/2$ agree. Compare the bases at the same positive exponent."]]
],
"c1bce564aabef336f2":[
[["用子集数解释中央二项式系数，再追踪区间内素数在阶乘中的去留。","Count subsets for the central binomial coefficient and track the primes in the factorials."],
["把区间内的素数相乘，先比较乘积大小，再用对数估计素数个数。","Bound the product of the primes in the interval and take logs to estimate their number."],
["先对相邻的二次幂区间建立估计，再用它们夹住一般的实数端点。","First estimate counts between consecutive powers of two, then bracket a real endpoint."]],
[["用第 $2n$ 行的中央项代替这一行二项式系数的总和。","Replace the sum of row $2n$ by its central entry.","中央项以外还有正项。取 $n=1$，中央项是 2，整行之和是 4。","All other entries are positive. For $n=1$ the middle entry is 2 and the row sums to 4."],
["把区间 $(n,2n]$ 内每个整数都列为中央项的约数。","Take every integer in $(n,2n]$ as a divisor of the central coefficient.","取 $n=3$，中央项为 20，区间内的 6 不整除它。素数条件不可丢。","For $n=3$ the coefficient is 20, which is not divisible by 6. Primality matters."],
["把 $\\pi(2n)-\\pi(n)$ 当成包含左端点的素数个数。","Count primes in the closed interval $[n,2n]$ using $\\pi(2n)-\\pi(n)$.","若 $n$ 是素数，减去 $\\pi(n)$ 时已经减去了它自身。","For prime $n$, subtracting $\\pi(n)$ removes $n$ itself."],
["将 $\\log_2(2^{2n})$ 写成 $2\\log_2(2n)$，再估计素数个数。","Write $\\log_2(2^{2n})$ as $2\\log_2(2n)$ before bounding the count.","对数与同底指数互逆，指数 $2n$ 整体留下。","The logarithm undoes the power of two, leaving the entire exponent $2n$."],
["认为含有这些素因子就足以把中央项的值确定为它们的乘积。","Equate the central coefficient to the product of the primes in the interval.","$n=3$ 时区间内只有素数 5，而中央项还含有素因子 2。","For $n=3$ the only prime in the interval is 5, but the coefficient also contains factors of 2."],
["将 $\\pi(2^n)$ 展开成 $n\\pi(2)$，把素数计数当作对数。","Expand $\\pi(2^n)$ as $n\\pi(2)$ as if prime counting were a logarithm.","$\\pi(8)=4$，但 $3\\pi(2)=3$。要按区间计数。","Here $\\pi(8)=4$ but $3\\pi(2)=3$. Count by intervals."]]
],
"2c25b92217ce589963":[
[["先假设第一问的对数为有理数，清除分母后核对整数幂的奇偶。","Assume the first logarithm is rational, clear denominators and compare parity."],
["把第二问换成自然对数的乘积比较，利用连续三个整数的平方差。","Change bases in part two and compare products of natural logs using consecutive integers."],
["在最后一问中，用同一个常用对数表示各项，再展开立方。","Use a single common logarithm to express the last part before expanding the cubes."]],
[["第一问中，底数和真数都是整数，所以对数也是整数。","Infer an integer logarithm from the integer base and argument.","2016 严格介于 2015 的一次幂和二次幂之间。","The argument 2016 is strictly between the first and second powers of 2015."],
["从 $\\log_{2015}2016=p/q$ 得到 $2015^q=2016^p$。","Turn $\\log_{2015}2016=p/q$ into $2015^q=2016^p$.","应把 $2015^{p/q}=2016$ 两边取 $q$ 次幂，左边的指数为 $p$。","Raise $2015^{p/q}=2016$ to power $q$. The exponent on 2015 becomes $p$."],
["比较第二问时，仅按两个真数 6 和 7 的大小排序。","Compare the second pair solely by the arguments 6 and 7.","底数也不同。换底后还要比较分母中的 $\\ln5$ 和 $\\ln6$。","The bases differ too. Changing base introduces denominators $\\ln5$ and $\\ln6$."],
["把 $\\lg^3 5$ 理解为 $\\lg(5^3)$。","Read $\\lg^3 5$ as $\\lg(5^3)$.","前者是对数值的立方，后者是对数值的三倍。","The first cubes the logarithm. The second triples it."],
["把 $\\lg8\\cdot\\lg(0.25)$ 合并为 $\\lg2$。","Combine $\\lg8\\cdot\\lg(0.25)$ into $\\lg2$.","原乘积为负，而 $\\lg2$ 为正。真数相乘对应对数相加。","The product is negative but $\\lg2$ is positive. Multiplying arguments corresponds to adding logs."],
["把 $\\lg5+\\lg20$ 当作 $\\lg25$，再使用立方和公式。","Use $\\lg25$ for $\\lg5+\\lg20$ in the sum-of-cubes identity.","应取两个真数的乘积 $5\\cdot20$，不能相加。","The argument should be the product $5\\cdot20$, not the sum."]]
],
"9fd3afd1782d2f5e2f":[
[["从第二式比较两个未知数的绝对值，再确定对数项的次序。","Compare absolute values using the second equation, then order the logarithmic terms."],
["把变底数的对数改写成倒数，寻找可用均值不等式的一对正数。","Rewrite the variable-base logarithm as a reciprocal and look for a positive pair for AM–GM."]],
[["将 $x=0$ 作为第二式的一个分支，令第一项对数等于零。","Keep $x=0$ as a separate case by taking the first logarithm to be zero.","此时底数为 1，且第二式也会变成 $1=0$。","The base would be one and the second equation would give $1=0$."],
["从两个对数的真数为正推出 $x,y$ 都为正。","Infer positive $x,y$ from positivity of the logarithm arguments.","第二式给出 $2xy=-(x^4+1)$，两数必须异号。","The second equation gives $2xy=-(x^4+1)$, forcing opposite signs."],
["把 $\\log_{x^2+1}2$ 换成 $\\log_2(x^2+1)$，直接与另一项合并。","Replace $\\log_{x^2+1}2$ with $\\log_2(x^2+1)$ before combining terms.","换底要取倒数。例如 $x^2=3$ 时两式为二分之一和 2。","Changing base requires a reciprocal. At $x^2=3$ the two values are one half and 2."],
["把 $x^4+1$ 写成 $(x^2+1)^2$ 后求出 $y$。","Write $x^4+1$ as $(x^2+1)^2$ to solve for $y$.","展开后多出 $2x^2$，而 $x$ 不能取零。","The expansion adds $2x^2$, and $x$ cannot be zero."]]
],
"0292d5719ffaac1382":[
[["将对数条件改写成两个整数幂相差定值，再分别考察模 3 和模 8。","Turn the log condition into a fixed difference of powers and work modulo 3 and 8."],
["先用幂的余数周期确定两个指数的奇偶，再分解平方差。","Use residue cycles to constrain both parities before factoring a difference of squares."],
["对新引入的指数先定下界，再检查哪些模数能消去较大的幂。","Bound the new exponent below before choosing a modulus that eliminates the large power."]],
[["把 $\\log_2(3^n+7)$ 拆成 $n\\log_2 3+\\log_2 7$。","Split $\\log_2(3^n+7)$ into $n\\log_2 3+\\log_2 7$.","这样得到的是乘积的对数。取 $n=1$ 时两个真数为 10 和 21。","That gives a product inside the log. At $n=1$ the arguments are 10 and 21."],
["用 $3^n+7$ 是偶数直接判定对数为整数。","Conclude the logarithm is integral because $3^n+7$ is even.","$n=1$ 时得到 10，虽是偶数，却不是 2 的幂。","At $n=1$ we get 10, which is even but not a power of two."],
["模 3 时将 $2^m$ 的余数固定为 2。","Use residue 2 for every $2^m$ modulo 3.","偶次幂余 1，奇次幂余 2。","Even powers leave 1 and odd powers leave 2."],
["将 $3^n$ 模 8 的所有余数都归为 3。","Assign residue 3 to every power $3^n$ modulo 8.","$3^2$ 模 8 余 1，不能忽略奇偶。","The square of 3 leaves 1 modulo 8. Parity matters."],
["将方程 $2^m-3^n=7$ 两边开方，得到两项平方根之差。","Take square roots term by term in $2^m-3^n=7$.","两项之差的平方还有交叉项，平方差应分解成两个因式。","Squaring a difference introduces a cross term. Factor the difference of squares."],
["认为相差 7 的两整数幂都须被 7 整除。","Require both powers to be divisible by 7 since their difference is 7.","同余只要求余数相同。例如 16 和 9 都余 2。","The residues need only agree. Both 16 and 9 leave 2."]]
],
"6c81773b4f62356663":[
[["先比较前两项，利用它们之差判断真数所在范围。","Compare the first two terms and use their difference to restrict the argument."],
["换底后分别跟踪分子符号与分母随下标的变化。","Change base, then track the numerator’s sign and how the denominator varies with the index."],
["用前两项找必要条件，再把相邻项比较推广到任意下标。","Get a necessary condition from the first pair, then check every adjacent pair."]],
[["要求每个对数都为正，舍去真数不超过一的范围。","Require positive logarithms and discard arguments at most one.","对数可以非正。取 $x=1$ 时各项都有定义且相等。","Logarithms can be nonpositive. At $x=1$ every term exists and they agree."],
["把 $\\ln(1+x^n)$ 化成 $n\\ln(1+x)$。","Replace $\\ln(1+x^n)$ by $n\\ln(1+x)$.","当 $x=1,n=2$ 时对应的真数为 2 和 4。","At $x=1,n=2$ the arguments would be 2 and 4."],
["比较相邻项时直接约去 $\\ln x$，保持原不等号方向。","Cancel $\\ln x$ from successive terms while keeping the inequality direction.","$0<x<1$ 时该因子为负，$x=1$ 时为零。","This factor is negative for $0<x<1$ and zero for $x=1$."],
["因为底数大于一，就认定所有项都大于一。","Infer that every term exceeds one because each base does.","真数 $x^n$ 小于底数 $x^n+1$，所以对数小于一。","The argument $x^n$ is below the base $x^n+1$, so the logarithm is below one."],
["只核对前两项就完成无穷个不等式的证明。","Use the first comparison alone as a proof of the infinite chain.","前两项限制了 $x$，还需证明该限制能保证任意相邻两项有正确次序。","That comparison restricts $x$. You must still show that the restriction orders every adjacent pair."],
["把 $\\log_{1+x^n}x^n$ 当成 $\\log_{1+x}x$ 的 $n$ 倍。","Take $\\log_{1+x^n}x^n$ to be $n$ times $\\log_{1+x}x$.","提出指数只改变真数，不能同时将底数改为 $1+x$。","The power rule acts on the argument. It does not replace the base by $1+x$."]]
],
"58e7a72ddeeaa0c7dc":[
[["分别记下两个对数值，用真数的差再写出一个指数等式。","Name both logarithms and derive a second exponential equation from the difference of the arguments."],
["把两个指数等式移项，寻找关于同一个指数的严格单调函数。","Rearrange the exponential equations to find a strictly monotone function of one exponent."],
["先比较两个对数值的次序，再对共同指数检验解的唯一性。","Compare the two logarithmic values, then test uniqueness for a common exponent."]],
[["只要求 $x+1>0$ 就允许两个对数同时出现。","Require only $x+1>0$ to define both logarithms.","另一个真数是 $x-1$，也须为正。","The other argument $x-1$ must also be positive."],
["把 $2008^{\\log_{2006}(x-1)}$ 还原成 $x-1$。","Simplify $2008^{\\log_{2006}(x-1)}$ to $x-1$.","底数不同。例如 $x=2007$ 时该幂为 2008，真数为 2006。","The bases differ. At $x=2007$ the power is 2008 while the argument is 2006."],
["按真数的大小断定第二个对数严格大于第一个。","Order the logarithms strictly by their arguments.","底数也发生了变化，$x=2007$ 时两个对数都为 1。","The bases change too. At $x=2007$ both logarithms equal one."],
["将两个幂之差写成底数之差的同次幂。","Rewrite the difference of powers as the same power of the difference of bases.","指数取 2 时，平方差还含有两底数之和这个因子。","At exponent 2 the difference of squares also contains the sum of the bases."],
["将两个严格递增幂函数的差直接判为严格递增。","Infer strict increase of a difference from strict increase of both powers alone.","两项递增不足以确定差的方向。例如交换两项，差变号，单项仍都递增。","The signs of the separate changes do not suffice. Exchanging the powers negates the difference but leaves both increasing."],
["将 $\\log_{2008}(x+1)$ 分拆成 $\\log_{2008}x+\\log_{2008}1$。","Split $\\log_{2008}(x+1)$ into $\\log_{2008}x+\\log_{2008}1$.","右端等于 $\\log_{2008}x$，严格小于原来的对数。","The proposed sum equals $\\log_{2008}x$, strictly smaller than the original."]]
],
"d7559efd7d828d5b8b":[
[["把两个对数分别与 $x$ 比较，将问题化为相邻整数的幂之差。","Compare both logarithms to $x$ using the difference of consecutive powers."],
["固定指数，考察正数增加一时，幂函数的增量怎样变化。","Fix the exponent and track the change in the power when the base increases by one."],
["按幂函数的凸凹性分类，比较两个真数与相应底数的 $x$ 次幂。","Use concavity or convexity to compare each argument with its base raised to $x$."]],
[["由两边的对数相等直接令 $6^x+1=7^x-1$。","Equate the arguments $6^x+1$ and $7^x-1$ since the logarithms agree.","两个底数不同。$x=1$ 时对数相等，真数分别为 7 和 6。","The bases differ. At $x=1$ both logs agree although the arguments are 7 and 6."],
["允许 $x=0$，因为 $6^x$ 和 $7^x$ 始终为正。","Allow $x=0$ because both exponential terms are positive.","右边的真数为 $7^x-1$，此时等于零。","The argument $7^x-1$ on the right would be zero."],
["从 $7>6$ 推出所有正指数下 $7^x-6^x>1$。","Deduce $7^x-6^x>1$ for every positive exponent from $7>6$.","取 $x=1/2$，有 $\\sqrt7-\\sqrt6=1/(\\sqrt7+\\sqrt6)<1$。","At $x=1/2$ the difference is $1/(\\sqrt7+\\sqrt6)<1$."],
["由两边函数都递增认定它们只能相交一次。","Infer a unique intersection just because both sides are increasing.","还要证明交点两侧的大小关系。两个递增函数甚至可以恒等。","You still need an ordering on either side. Two increasing functions could even coincide."],
["把 $\\log_7(6^x+1)$ 写成 $x\\log_7 6+1$。","Expand $\\log_7(6^x+1)$ as $x\\log_7 6+1$.","加在真数上的 1 不能移到对数外。取 $x=1$ 即可检查。","Adding one to the argument is different from adding one to the log. Check $x=1$."],
["把 $7^x-6^x$ 化成 $(7-6)^x$ 讨论。","Replace $7^x-6^x$ by $(7-6)^x$.","取 $x=2$ 得 13 与 1。","At $x=2$ these give 13 and 1."]]
],
"35e43501e6e3b9e48a":[
[["假设两个正整数不等，比较两个方程左右两列的大小次序。","Assume unequal positive integers and compare the ordering on the two sides."],
["考察指数项与对数项之和的单调性，再与交换变量后的平方比较。","Use monotonicity of the exponential plus the log and compare the swapped squares."],
["先利用两式排除不等的变量，再比较整数幂与平方的增长。","Exclude unequal inputs with both equations, then compare exponential and quadratic growth."]],
[["利用方程组的对称性直接断定每个解都在对角线上。","Infer diagonal solutions from symmetry alone.","对称性只说明交换后仍是解，还需用本题两边相反的大小次序。","Symmetry only swaps solutions. Use the opposite orderings of the two sides."],
["将零也纳入正负整数的逐个检验。","Include zero among the integers to test.","零不能作为对数真数。","Zero is not a logarithm argument."],
["假设所有正整数 $x$ 都满足 $2^x>x^2$。","Use $2^x>x^2$ for every positive integer $x$.","$x=2$ 时两者相等，$x=3$ 时幂反而较小。","They agree at 2 and the power is smaller at 3."],
["因 $x$ 是正整数，就断言 $\\log_3 x$ 为整数。","Use integrality of $x$ alone to deduce integrality of $\\log_3 x$.","取 $x=2$ 即不成立。若要证明整性，应利用方程右端和指数项。","This fails at 2. Use the equation and the integer power to justify integrality."],
["将 $\\log_3 x$ 当成 $x/3$ 后比较两式。","Replace $\\log_3 x$ by $x/3$ before comparing.","$x=1$ 时对数为零而商不为零。","At one the log is zero but the quotient is not."],
["将两式相减，把两个对数之差改写成 $\\log_3(x-y)$。","Subtract the equations and rewrite the log difference as $\\log_3(x-y)$.","真数应相除。当 $x=y$ 时原差为零，所提写法甚至没有定义。","Divide the arguments. For equal inputs the original difference is zero but this expression is undefined."]]
],
"e5083c28622284028b":[
[["统一两个对数的底数，再用线性组合消去与 $y$ 有关的量。","Use one base for both logs, then eliminate the term involving $y$ by a linear combination."],
["把两个指数项视为互为倒数的正数，消元后考察带权和。","Treat the exponentials as positive reciprocals and examine their weighted sum after elimination."],
["先找消元后表达式的下界，再回到联立条件检验等号。","Bound the expression after elimination and check simultaneous equality in the original system."]],
[["用 $\\log_4 y=2\\log_2 y$ 来统一底数。","Change bases using $\\log_4 y=2\\log_2 y$.","底数平方，对数值减半。取 $y=4$ 可见。","Squaring the base halves the logarithm. Check $y=4$."],
["把 $2^{-x}$ 写成 $-2^x$，相加消去指数。","Write $2^{-x}=-2^x$ to cancel the exponentials.","两项都为正，负指数表示倒数。","Both terms are positive. A negative exponent gives a reciprocal."],
["由 $y>0$ 要求 $\\log_2 y>0$。","Require $\\log_2 y>0$ because $y$ is positive.","在零和一之间，对数为负，题目允许这段范围。","Positive $y$ below one gives a negative log and is allowed."],
["将两式直接相加，认定两项对数已经抵消。","Add the equations and cancel the logarithms as they stand.","换底后两项系数的绝对值不同，须先调节其中一式的倍数。","Their coefficients have different magnitudes after changing base. Scale one equation first."],
["令 $x=0$ 使两个指数相等，以此断定消元后的和最小。","Equalize the original exponentials at $x=0$ to minimize their sum after elimination.","消元使两个指数项的权重不同，取等要比较带系数的两项。","Elimination gives unequal weights. The weighted terms need to agree."],
["把两个方程右边都当作 $C$，解出相同的常数。","Treat the right side of each equation as $C$.","第二式右端为 $2C$，消元时必须保留系数。","The second equation has $2C$ on the right. Keep the multiplier."]]
],
"ec50a37ea30e058737":[
[["先写出对数限制，再把两式相减，将每个变量的项分别合并。","Record the log restrictions and subtract the equations, grouping by variable."],
["比较 $x>y$ 时两边的次序，再利用交换对称性。","Compare both sides for $x>y$, then use symmetry under exchange."],
["把两个输入代入同一个单调函数，先判断它们是否可以不同。","Find a common monotone function of both inputs to test whether they can differ."]],
[["因变量是整数就排除零和负数。","Exclude zero and negative inputs because the variables are integers.","对数限制是 $x+3,y+3>0$。还需检验允许的非正整数。","The arguments must be positive. Some nonpositive integers remain admissible."],
["把 $\\log_2(y+3)$ 拆成 $\\log_2 y+\\log_2 3$。","Split $\\log_2(y+3)$ into $\\log_2 y+\\log_2 3$.","例如 $y=1$ 时两侧真数分别是 4 和 3。","At $y=1$ the two log arguments reduce to 4 and 3."],
["以交换对称性为依据，直接限定 $x=y$。","Impose $x=y$ on symmetry alone.","交换对称允许成对出现的不等解。还要用单调性排除。","Symmetry also permits swapped unequal pairs. Rule them out by monotonicity."],
["将 $5^x-3^x$ 合并成 $2^x$。","Simplify $5^x-3^x$ to $2^x$.","取 $x=2$，左式为 16，右式为 4。","At $x=2$ the values are 16 and 4."],
["只要 $x+3$ 是正整数，就将 $\\log_2(x+3)$ 视为整数。","Treat $\\log_2(x+3)$ as integral for every positive integer argument.","$x=0$ 时真数为 3，并非 2 的幂。","At zero the argument is 3, not a power of two."],
["用 $x=-3$ 作为方程组的边界解。","Keep $x=-3$ as a boundary solution.","此时第二个对数的真数为零。","The second logarithm would have argument zero."]]
],
"d82db214a523f3a213":[
[["用条件消去 $y$，对两个指数的平均值配方。","Eliminate $y$ and complete the square in the mean of the exponents."],
["先估计两项幂的和，再看底数所在区间怎样影响取对数的方向。","Bound the sum of powers, then check how the base affects the inequality direction."]],
[["对正数取以 $a$ 为底的对数时保留不等号方向。","Preserve order under logarithms to base $a$.","$0<a<1$，对数严格递减，取对数后方向反转。","Here $0<a<1$, so the log reverses order."],
["由 $x^2+y=0$ 得 $y=x^2$ 后代入。","Substitute $y=x^2$ from $x^2+y=0$.","移项后应该取负平方。","Moving the square to the other side negates it."],
["把 $\\log_a(a^x+a^y)$ 写成 $x+y$。","Rewrite $\\log_a(a^x+a^y)$ as $x+y$.","指数之和对应幂的乘积。取 $x=y=0$ 即可排除。","The sum corresponds to a product. Take $x=y=0$."],
["由 $y\\le0$ 得 $a^y\\le1$。","Deduce $a^y\\le1$ from $y\\le0$.","取 $x=1,y=-1$，幂值为 $1/a>1$。","At $x=1,y=-1$, the value is $1/a>1$."],
["认为 $x-x^2$ 在全体实数上非正。","Treat $x-x^2$ as nonpositive for all real $x$.","取 $x=1/2$ 得四分之一。","At $x=1/2$ it equals one quarter."],
["用两项的几何平均给算术平均提供上界。","Use the geometric mean as an upper bound for the arithmetic mean.","均值不等式给出下界，底数小于一才使取对数后变为上界。","AM–GM gives a lower bound. The decreasing logarithm turns it into an upper bound."]]
],
"5a2c8a6a16fa6f7354":[
[["把同底对数相减化为商的对数，同时给二次项配方。","Combine the logs into a quotient and complete the square in the quadratic."]],
[["用 $\\log_2(x^2+4-x)$ 代替两个对数之差。","Replace the log difference by $\\log_2(x^2+4-x)$.","相减要将真数相除。取 $x=1$ 时商为 5，差为 4。","Subtracting logarithms divides the arguments. At one the quotient is 5 and the difference 4."],
["只检查 $x^2+4>0$，把所有实数列入定义域。","Use $x^2+4>0$ to allow all real inputs.","另一个真数为 $x$，必须为正。","The other argument $x$ must be positive."],
["以 $x$ 和 $4/x$ 的几何平均为它们的和的上界。","Use the geometric mean of $x$ and $4/x$ as an upper bound on their sum.","正数之和至少为几何平均的两倍。","Their sum is at least twice their geometric mean."],
["将 $x^2-4x+2$ 写成 $(x-2)^2$。","Replace $x^2-4x+2$ by $(x-2)^2$.","完全平方展开后的常数是 4，需再减 2。","The square has constant term 4. Subtract two."]]
],
"748bdbc7caeda9bd91":[
[["把正整数真数写成二的幂，对含 $a$ 的部分配方。","Write the positive integer argument as a power of two and complete the square in $a$."],
["把配方后的平方数按模 8 分类，先排除较大的指数。","Classify the completed square modulo eight to rule out large exponents first."],
["先确定指数下界，再将小指数检验和余数筛选分开。","Bound the exponent below, then separate small cases from the residue test."]],
[["要求 $a>0$，因为对数的真数必须为正。","Require $a>0$ because the log argument is positive.","真数是二次式，负的 $a$ 也可能使它为正。","The argument is a quadratic that can be positive for negative inputs."],
["把 $a^2-4a-1$ 配成 $(a-2)^2-1$。","Complete the square as $(a-2)^2-1$.","展开后常数为 3，应再减 4。","Its constant is 3. Another subtraction of four is needed."],
["把负整数次幂也列为可能的正整数真数。","Include negative powers of two among the possible positive integer arguments.","负指数给出小于 1 的正数，不可能是正整数。","A negative exponent gives a number strictly between zero and one."],
["认为所有奇数平方除以 8 都余 5。","Assign residue 5 to odd squares modulo eight.","奇数平方减一是两个连续偶数的乘积，能被 8 整除。","An odd square minus one is the product of consecutive even numbers and is divisible by eight."],
["从 $(a-2)^2$ 求回 $a$ 时只取正平方根。","Use only the positive square root to recover $a-2$.","$a$ 没有限制在 2 的右侧。正负两支都要回代。","The input can lie on either side of 2. Check both signs."],
["将 $2^k$ 对所有非负整数 $k$ 都视为 8 的倍数。","Treat $2^k$ as divisible by eight for every nonnegative integer $k$.","在指数不足 3 时要另算余数。","Compute residues separately for exponents below three."]]
],
"292231be15fc2be9c6":[
[["先把四项真数分组因式分解，再判断各因子符号。","Factor the four-term argument by grouping and check each sign."],
["检查一个正整数乘积为二的幂时，其各个因子允许含哪些素数。","Test which primes can occur in factors of a positive power of two."],
["将整变量按奇偶性分类，研究平方项加一能含几个因子 2。","Split by parity and count the factors of two in the square plus one."]],
[["把对数真数为正改写成 $a$ 严格为正。","Replace positivity of the argument by strict positivity of $a$.","$a=0$ 时真数是 1，对数存在。","At zero the argument is one and its log exists."],
["设 $a=-1$，把零真数当成对数为零。","At $a=-1$ take a zero argument to mean a zero logarithm.","真数为 1 时对数为零。零没有实对数。","A log is zero at argument one. Zero has no real logarithm."],
["将 $1+a+a^2+a^3$ 写为 $(1+a)^3$。","Write the four-term sum as $(1+a)^3$.","一次项、二次项的系数应为 1，展开立方会得到 3。","The linear and quadratic coefficients should be one. Cubing gives three."],
["把真数是 2 的倍数当成对数为整数的充分条件。","Use evenness of the argument as sufficient for an integer logarithm.","$a=3$ 时真数等于 40，仍然含有奇素因子。","At $a=3$ the argument is 40 and contains an odd prime factor."],
["只要 $a$ 是奇数，就断定 $a^2+1$ 被 4 整除。","Assume $4$ divides $a^2+1$ for odd $a$.","奇数平方模 4 余 1，加一余 2。","Odd squares leave one modulo four. Adding one gives two."],
["用等比求和公式除以 $a-1$，不再检查 $a=1$。","Divide by $a-1$ using the geometric sum formula and omit the case $a=1$.","$a=1$ 时原四项和有定义，分母为零来自变形，必须另验。","The original sum exists at one. Only the transformed denominator vanishes there."]]
],
"24463dd3dc6d67e28c":[
[["先将常数并入右侧对数，再用底数的单调性比较真数。","Absorb the constant into the right logarithm and compare arguments using monotonicity."],
["令 $t=x^2$ 降低次数，分离在允许区间内恒正的因式。","Lower the degree using $t=x^2$ and isolate factors positive on its admissible range."]],
[["将右端的 1 加到原真数上，得到 $\\log_2(x^4+2)$。","Add one directly to the argument to get $\\log_2(x^4+2)$.","1 等于 $\\log_2 2$，合并时要把原真数乘 2。","One is $\\log_2 2$. Combining the logs multiplies the argument by two."],
["比较两个真数时，将小于号改作大于号。","Reverse the inequality when comparing the arguments.","底数为 2，严格递增，次序保留。","The base is 2. Its logarithm is strictly increasing."],
["因为式子含有对数，要求 $x>0$。","Require $x>0$ because the inequality contains logarithms.","两个真数都只含偶次幂且有正常数项，负数和零也在定义域。","Both arguments contain only even powers and a positive constant. Negative inputs and zero are allowed."],
["用 $t=x^2$ 后保留所有负的 $t$，并取对应实根。","Keep negative values of $t=x^2$ when returning to real roots.","实数的平方非负。","A real square is nonnegative."],
["把真数里的加法逐项拆成对数的和。","Split each sum inside a logarithm into a sum of logarithms.","取 $x=0$，原式两对数均存在，逐项拆开却要计算零的对数。","At zero both original logs exist. Splitting the terms would require the log of zero."],
["解出非负 $t$ 的范围后，回代时只列 $x=\\sqrt t$。","Recover only $x=\\sqrt t$ from admissible $t$.","原题关于 $x$ 是偶函数关系，正数解必有相应的负数解。","The inequality is even in $x$. Every positive solution has a negative counterpart."]]
],
"1217db44330ccedd93":[
[["把第一问的有理数假设转为整数幂相等，再把该对数用于构造第二问的指数。","Turn rationality into an equality of integer powers, then use the logarithm to build the exponent in part two."]],
[["从 7 不是 10 的整数次幂推出 $\\lg7$ 无理。","Infer irrationality solely because 7 is not an integer power of 10.","还要排除非整数的有理指数。例如 $\\lg\\sqrt{10}$ 是有理数。","Exclude fractional rational exponents too. For instance, $\\lg\\sqrt{10}$ is rational."],
["用 $\\alpha=10$ 完成第二问，指数取第一问的对数。","Choose $\\alpha=10$ and use the logarithm from part one as the exponent.","题目要求底数也无理。可调整底数，并同时补偿指数。","The base must be irrational as well. Adjust it while compensating in the exponent."],
["把 $\\lg7=p/q$ 直接改写为 $7^p=10^q$。","Translate $\\lg7=p/q$ into $7^p=10^q$.","要从 $10^{p/q}=7$ 出发，两边取 $q$ 次幂。","Start with $10^{p/q}=7$ and raise both sides to the power $q$."],
["认为无理数乘一个非零整数后就必为有理数。","Assume a nonzero integer multiple of an irrational number must be rational.","若乘积有理，除回这个非零整数就使原数也有理。","Dividing a rational product by the nonzero integer would make the original number rational."]]
],
"dd089919329614bd87":[
[["固定合法的底数，再将对数值作为实数未知量求根。","Fix an admissible base and solve for the real value of the logarithm."],
["按对数是零、正或负分类，再检查每种取值对应几个真数。","Split by the sign of the logarithm, including zero, and count the arguments for each value."]],
[["把两边同除以 $\\log_b a$，据此列出所有解。","Divide by $\\log_b a$ and list all solutions from the reduced equation.","$a=1$ 时对数为零且原等式成立，这一支会丢失。","At $a=1$ the log is zero and the original equation holds. Division loses this case."],
["由 $a>0$ 限定 $\\log_b a>0$。","Restrict $\\log_b a$ to positive values since $a>0$.","当 $0<a<1$ 且 $b>1$ 时，对数为负。还要检查负根。","For $0<a<1$ and $b>1$ the logarithm is negative. Check negative roots too."],
["把对数值的 2017 次幂与真数的 2017 次幂取对数看成恒等。","Equate the 2017th power of a log with the log of the 2017th power for every input.","取 $a=b$，左右两项分别为 1 和 2017。","At $a=b$ the values are 1 and 2017."],
["从 $b$ 为整数推出 $a$ 和对数值也应是整数。","Require both $a$ and its logarithm to be integers because the base is an integer.","真数只要求为正。固定 $b$ 后每个实数对数值都能还原为正真数。","Only positivity is required for the argument. Every real log value gives a positive argument."],
["将 2 到 200 之间的整数个数按两个端点之差计算。","Count the admissible integer bases by subtracting the two endpoints.","两个端点都计入，差值只数了相邻间隔。","Both endpoints count. Their difference counts the gaps."],
["认为偶次幂等于正数时只应保留一个实根。","Keep just one real root when an even power equals a positive constant.","偶次幂在两个互为相反数的输入上相等，两种对数值对应不同的正真数。","Opposite inputs give equal even powers. They correspond to different positive arguments."]]
],
"39350275bbf327a922":[
[["用 $10^z$ 统一表示两个真数，再由平方和求两数之积。","Express both arguments through $10^z$ and recover the product from the sum of squares."],
["构造立方和关于一次和、平方和的恒等式，再检验可以比较系数的理由。","Express the cube sum via the first two power sums and justify comparing coefficients."]],
[["由 $\\log_{10}(x+y)$ 的定义域要求 $x,y$ 都严格为正。","Require both $x$ and $y$ to be positive because of the log of their sum.","$(x,y,z)=(10,0,1)$ 满足两个条件，真数只要求和为正。","The triple $(10,0,1)$ works. The first log requires a positive sum."],
["将第二个真数写成 $10^z+1$。","Write the second argument as $10^z+1$.","指数增加一，幂值应乘 10。","Increasing the exponent by one multiplies the power by ten."],
["把 $x^2+y^2$ 直接用 $(x+y)^2$ 代替。","Substitute $(x+y)^2$ for $x^2+y^2$.","展开多出交叉项。在 $x=y=10$ 的可行情形中这一项不为零。","The cross term is nonzero for the admissible pair $x=y=10$."],
["把 $(x+y)(x^2+y^2)$ 当成立方和。","Identify $(x+y)(x^2+y^2)$ with the cube sum.","展开后还含有 $xy(x+y)$。","Expansion includes the extra term $xy(x+y)$."],
["只代入 $z=1$ 就分别确定两个系数。","Determine both coefficients separately from $z=1$ alone.","一次代入只给一条线性关系，还需要另一个可行的 $z$。","One substitution gives only one linear constraint. Use a different admissible value as well."],
["由对称性断定所有可行三元组都有 $x=y$。","Infer $x=y$ in every admissible triple by symmetry.","三元组 $(10,0,1)$ 的前两个数不同。","The first two entries of $(10,0,1)$ differ."]]
],
"63028da6897fbb8399":[
[["对三式取同底对数，把两两对数乘积视为三个未知量。","Take logs in a common base and treat the pairwise products of logs as unknowns."],
["用两式之和减去第三式分离交叉项，再比较不同符号分支下的乘积。","Add two equations and subtract the third to isolate cross terms, then compare sign branches."]],
[["由 $x,y,z$ 为正，直接舍去对数同为负的可能。","Discard the all-negative log branch because the original variables are positive.","取倒数会同时改变三个对数的符号，却不改变它们的两两乘积。必须比较两支。","Taking reciprocals flips all log signs but preserves pairwise products. Compare both branches."],
["对第一式取对数后，把左边写成三个对数的和。","Take the log of the first left side as a sum of three logarithms.","幂的对数应为指数乘以底数的对数，形成二次项。","The exponent multiplies the log of the base, producing quadratic terms."],
["用题目的循环形式认定 $x=y=z$。","Set $x=y=z$ from the cyclic form.","三个右端不同，而这样代入会使三个左端相等。","Equal variables give equal left sides but the right sides differ."],
["用 $\\log_2(yz)=(\\log_2y)(\\log_2z)$ 展开指数。","Expand the exponent as $\\log_2(yz)=(\\log_2y)(\\log_2z)$.","真数相乘对应对数相加。例如 $y=z=2$ 时和为 2，积为 1。","A product gives a sum of logs. For $y=z=2$ their sum is 2 and product is 1."],
["把右端 $2^8\\cdot3^4$ 的二进制对数写成 $8+4$。","Write the base-two logarithm of $2^8\\cdot3^4$ as $8+4$.","第二项必须保留 $\\log_2 3$ 这个换底因子。","The second term needs the factor $\\log_2 3$."],
["通过最小化三个对数的乘积，得到 $xyz$ 的最小值。","Minimize the product of the three logarithms to minimize $xyz$.","原乘积的对数是三个对数的和，应比较这个和。","The logarithm of the desired product is the sum of the logs. Compare that sum."]]
],
"b805940b79c374a167":[
[["平移两个未知数，将两式分别整理成指数和对数的关系，再用互逆性与单调性配对。","Shift both variables to match an exponential with its inverse, then use monotonicity."]],
[["把连续等号解读成前两个表达式相等，忽略末尾的零。","Keep equality of the first two expressions and drop the final zero.","每个表达式必须分别为零。只保留相等会丢掉一条条件。","Each expression must vanish. Equality alone loses one condition."],
["利用 $\\log_2((y-1)^3)$ 有定义，允许 $y<1$ 这一支。","Allow $y<1$ in the domain of $\\log_2((y-1)^3)$.","负数的立方仍为负，真数必须为正。","The cube of a negative number is negative. A log needs a positive argument."],
["将 $2^x$ 除以 4 换成 $2^{x/4}$。","Replace $2^x/4$ with $2^{x/4}$.","除以 $2^2$ 应在指数上减去 2。","Dividing by $2^2$ subtracts two from the exponent."],
["把 $\\log_2((y-1)^3)$ 写成 $(\\log_2(y-1))^3$。","Read $\\log_2((y-1)^3)$ as $(\\log_2(y-1))^3$.","真数的指数乘在对数前面。取 $y=3$ 时两式为 3 和 1。","The exponent becomes a multiplier. At $y=3$ the values are 3 and 1."]]
],
"422668d7b1f65f5742":[
[["把三个常用对数看作变量，从条件提取它们的和与两两乘积的和。","Use the three common logs as variables and recover their sum and pairwise product sum."]],
[["用三个对数的乘积表示原来三个正数之积的对数。","Multiply the three logs to get the log of the original product.","取对数后原来的乘法应变为加法。","Products become sums under logarithms."],
["将第二条件中的 $\\log_{10}(yz)$ 视作两个对数的积。","Read $\\log_{10}(yz)$ in the second condition as a product of logs.","换元后第一项应展开为两项二次乘积，不能变成三次项。","The first term must expand into two quadratic products, not a cubic term."],
["用三个对数之和的平方直接代替它们的平方和。","Replace the sum of log squares by the square of their sum.","交叉项之和的两倍不为零，题目专门给出了这个信息。","The second condition supplies a nonzero cross-term sum that must be accounted for."],
["将三个正数取为相等，直接平均分配三个对数。","Set the inputs equal and assign the same value to each logarithm.","若三个对数均为 27，第二式左边应为 $3\\cdot27^2$，与题设不符。","Three equal logs would each be 27 and the second expression would be $3\\cdot27^2$, contrary to the data."]]
],
"e8bf5d7c3ece41712d":[
[["把指数的平方看成连续两次乘方，先代入题中已知的第一次幂。","Treat each squared exponent as two successive powers and substitute the known first power."]],
[["把 $a^{(\\log_3 7)^2}$ 看成已知量 $a^{\\log_3 7}$ 的平方。","Take $a^{(\\log_3 7)^2}$ as the square of the known power $a^{\\log_3 7}$.","相继乘方会把指数相乘。取平方只会令原指数加倍。","Successive exponents multiply. Squaring a power only doubles its exponent."],
["用 $27^{\\log_3 7}=7$ 计算第一项。","Evaluate the first term using $27^{\\log_3 7}=7$.","27 不是 3，要先写成 3 的三次幂。","The base is 27, which must first be written as the cube of 3."],
["把 $49^{\\log_7 11}$ 的值写成 $2\\cdot11$。","Use $2\\cdot11$ for $49^{\\log_7 11}$.","49 是 7 的平方，最终应把还原的 11 平方。","Since 49 is the square of 7, the recovered 11 is squared."],
["把 $\\sqrt{11}$ 的指数当成 2 来处理最后一项。","Treat the exponent of 11 in its square root as 2 in the last term.","平方根对应的指数是二分之一。","A square root corresponds to exponent one half."]]
],
"5dc689bc58e7ddafa4":[
[["先把对数区间改成关于 $x$ 的开区间，再逐端处理整数计数。","Turn the log bounds into an open interval for $x$ and check both integer endpoints."],
["由解集大小估计区间长度，再利用 $a$ 是正整数限制乘积。","Bound the interval length from its integer count and use integrality of $a$ to bound the product."],
["将区间长度写成乘积与 $a$ 的函数，寻找上界并验证能否取到。","Express the length through the product and $a$, then test whether the upper bound is attained."]],
[["把 $\\lg b-\\lg a$ 合并成 $\\lg(b-a)$。","Replace $\\lg b-\\lg a$ by $\\lg(b-a)$.","对数相减应使真数相除。取 $a=b$ 时原差为零，提议的真数却为零。","Divide the arguments. For equal inputs the original difference is zero but the proposed log does not exist."],
["把上端 $ab$ 计作符合条件的整数。","Include $ab$ as an admissible integer endpoint.","题设右边是严格小于，$ab$ 恰使它变成等号。","The upper inequality is strict. At $ab$ it becomes equality."],
["当 $b/a$ 是整数时，把它作为最小解。","Use $b/a$ as the smallest solution when it is an integer.","左端同样严格，必须取比它大的第一个整数。","The lower bound is strict too. Start at the next integer."],
["由开区间内恰好有 50 个整数，认定区间长度恰为 50。","Take the interval length to be exactly 50 because it contains 50 integers.","例如开区间 $(1,52)$ 含 50 个整数，长度却为 51。","The open interval $(1,52)$ contains 50 integers but has length 51."],
["令 $a=1$，用这一情形取得最大的乘积。","Set $a=1$ to attain the largest product.","两端此时都是 $\\lg b$，区间为空。","Both bounds become $\\lg b$, giving an empty interval."],
["固定解集大小后，假定每对 $a,b$ 都有相同的乘积。","Assume all admissible pairs have equal products because the solution count is fixed.","$(a,b)=(3,19)$ 时有 $7$ 到 $56$，$(2,34)$ 时有 $18$ 到 $67$，数量相同而乘积不同。","The pairs $(3,19)$ and $(2,34)$ give the integers 7 through 56 and 18 through 67 respectively. The counts match but the products differ."]]
],
"ef9372893d6b86a76a":[
[["先排除不能作为对数底数的整数，再固定底数，按对数值的符号求解。","Remove inadmissible bases, then fix a base and split by the sign of the logarithm."]],
[["把 1 到 200 的每个整数都当作可行的对数底数。","Include every integer from 1 to 200 as a logarithm base.","1 的任意实数次幂都为 1，不能定义以 1 为底的对数。","Every real power of one equals one. It cannot be a logarithm base."],
["把两边同除以 $\\log_b a$，据此列出所有解。","Divide by $\\log_b a$ and list all solutions from the reduced equation.","$a=1$ 时对数为零且原等式成立，这一支会丢失。","At $a=1$ the log is zero and the original equation holds. Division loses this case."],
["由 $a>0$ 限定 $\\log_b a>0$。","Restrict $\\log_b a$ to positive values since $a>0$.","当 $0<a<1$ 且 $b>1$ 时，对数为负。还要检查负根。","For $0<a<1$ and $b>1$ the logarithm is negative. Check negative roots too."],
["把对数值的 2017 次幂与真数的 2017 次幂取对数看成恒等。","Equate the 2017th power of a log with the log of the 2017th power for every input.","取 $a=b$，左右两项分别为 1 和 2017。","At $a=b$ the values are 1 and 2017."]]
],
"41ea606b5d61214e07":[
[["对底数中的二次式配方，先利用 $k$ 的定义约去根号。","Complete the square in the base and use the definition of $k$ to remove the radical."]],
[["将 $k^2+2k+2$ 直接写成 $(k+1)^2$。","Replace $k^2+2k+2$ by $(k+1)^2$.","平方展开后的常数只有 1，还差一项。","The square has constant term one. An extra unit remains."],
["用 $k^2=2022^{1/5}-1$ 消去根号。","Remove the radical by setting $k^2=2022^{1/5}-1$.","根号前还有负 1，必须先移项再平方。","Move the negative one before squaring."],
["把底数的五次方根与外层指数相加。","Add the fifth-root exponent to the outer exponent.","相继乘方时指数相乘。","Successive powers multiply the exponents."],
["先算 $\\log_{2022} f(x)$，再把输入 2022 当作这一对数的底数变化。","Treat substituting 2022 for $x$ as changing the logarithm base.","题中的底数已经固定，输入只影响 $f$ 的指数。","The base is already fixed. The input changes only the exponent in $f$."]]
],
"2567ff7c15da74fd5e":[
[["将含 $x$ 的幂合并到一边，寻找与目标指数相同的底数。","Collect the powers involving $x$ and look for a common base with the target."],
["把目标中的 1 写成以 2 为底的对数，再与原方程的幂对照。","Express the 1 in the target as a base-two log, then compare with the original powers."]],
[["把 $9^x/4^x$ 化成 $(9-4)^x$。","Replace $9^x/4^x$ by $(9-4)^x$.","指数相同时，除法对应底数相除。","With common exponents, divide the bases."],
["将 $2^{1+\\log_2 3}$ 拆成两项幂之和。","Split $2^{1+\\log_2 3}$ into a sum of powers.","指数相加应把两个幂相乘。","Adding exponents multiplies the powers."],
["把目标指数的负号移到底数前。","Move the minus sign in the target exponent to the base.","负指数要取倒数，原底数为正。","A negative exponent gives a reciprocal of a positive power."],
["将系数 27 并入 $9^x$ 的底数，一起取 $x$ 次幂。","Put the factor 27 inside the base of $9^x$ before taking the power.","这样把系数变成 $27^x$，一般不等于 27。","That changes the coefficient to $27^x$, which need not be 27."],
["把 $1+\\log_2 3$ 写成 $\\log_2 4$。","Combine $1+\\log_2 3$ as $\\log_2 4$.","1 是 2 的二进制对数，合并时用真数的积。","One is the log of 2 to base 2. Multiply the arguments."],
["对两边取对数后将 $4^x$ 与 $8^x$ 的对数合并成相同的项。","Cancel the logs of $4^x$ and $8^x$ as identical terms.","底数不同，取以 2 为底的对数后分别得到 $2x$ 和 $3x$。","Their logs to base two are $2x$ and $3x$, respectively."]]
],
"2e659e3b6671aeffff":[
[["取以 3 为底的对数，先保留根号给出的符号限制再平方。","Take base-three logs and keep the sign restriction from the radical before squaring."]],
[["把平方后的每一个实根都当作原对数的可行值。","Accept every root after squaring as an admissible log value.","原对数等于算术平方根，不可能为负。","The original logarithm equals a principal square root and cannot be negative."],
["将 $\\sqrt{2+\\log_3x}$ 写成两个平方根的和。","Split $\\sqrt{2+\\log_3x}$ into the sum of two roots.","平方后会多出交叉项。取 $x=3$ 即可检验。","Squaring adds a cross term. Check $x=3$."],
["用 $x$ 为整数排除所有正的非整数对数值。","Require an integer logarithm from integrality of $x$ alone.","整数 2 的三进制对数介于 0 和 1 之间。应先解换元后的关系。","The log of 2 to base 3 lies between zero and one. Solve the transformed equation first."],
["把零当作指数方程的整数候选，令 $\\log_3 0=0$。","Test zero by setting $\\log_3 0=0$.","零没有实对数，且等式右端是正的幂。","Zero has no real logarithm, and the exponential on the right is positive."]]
],
"98457c46f71c1e4548":[
[["用 $\\log_2 a$ 和 $b$ 表示两条条件，找出求平方和所需的对称量。","Use $\\log_2 a$ and $b$ to identify the symmetric quantities needed for a sum of squares."]],
[["将 $a\\cdot2^b$ 取对数得到 $b\\log_2 a$。","Take $b\\log_2 a$ as the log of $a\\cdot2^b$.","乘积的对数是两项对数之和，$b\\log_2a$ 对应第二条条件中的幂。","A product gives a sum of logs. The proposed product belongs to the second equation."],
["把 $a^b$ 的二进制对数写成 $\\log_2a+\\log_2b$。","Write the base-two log of $a^b$ as $\\log_2a+\\log_2b$.","幂运算应将指数 $b$ 提到对数前。","Bring the exponent $b$ out as a multiplier."],
["将两数的平方和换成它们和的平方。","Replace the sum of the squares by the square of the sum.","第二条条件保证交叉项不为零。","The second equation ensures a nonzero cross term."],
["求出目标的对数后，把对数值直接作为题目所求。","Report the logarithm of the target as the target itself.","题面要的是原来的乘积，还要作一次以 2 为底的还原。","Recover the original product by exponentiating to base two."]]
],
"e19a92b0c4ed33e47d":[
[["从 135 中提出与指数常数相应的因子，再用题给的常用对数近似。","Factor 135 to account for the constant in the exponent, then use the given common logs."]],
[["将 $3^{x+3}$ 拆成 $3^x+3^3$。","Split $3^{x+3}$ into $3^x+3^3$.","指数相加应将相应两幂相乘。","Adding exponents multiplies the powers."],
["将 $\\log5$ 用 $\\log10/\\log2$ 代替。","Use $\\log10/\\log2$ for $\\log5$.","$5=10/2$，真数相除对应对数相减。","Since $5=10/2$, subtract the logs."],
["对 $3^{x+3}$ 取常用对数得到 $x+3$。","Take the common log of $3^{x+3}$ to be $x+3$.","底数是 3，需要乘上题给的 $\\log3$。","The base is 3. Keep the given factor $\\log3$."],
["把 $\\log135$ 按三位数字的对数之和计算。","Compute $\\log135$ by adding the logs of its three digits.","三个数字的乘积是 15，不能代替 135 的因数分解。","The digit product is 15. Factor 135 itself instead."]]
],
"750add846cdf91866a":[
[["令三个常用对数作变量，比较循环和与这三个变量的两两乘积。","Use the three common logs as variables and compare the cyclic sum with their pairwise products."]],
[["由 $abc=10^{11}$ 得三个对数的乘积等于 11。","Use $abc=10^{11}$ to set the product of the logs equal to 11.","取常用对数后得到的是和。","Taking common logs gives a sum."],
["将循环和中每种两两乘积只计一次。","Count each pairwise product just once in the cyclic sum.","例如 $\\lg a\\lg b$ 同时来自第一、第二项。","For instance, $\\lg a\\lg b$ occurs in the first and second terms."],
["把 $\\lg^2 a$ 换成 $\\lg(a^2)$。","Replace $\\lg^2 a$ by $\\lg(a^2)$.","前者是平方，后者是对数值的两倍。","The first squares the log. The second doubles it."],
["用 $\\lg a+\\lg b+\\lg c$ 表示根号的值。","Use $\\lg a+\\lg b+\\lg c$ as the square root in the target.","平方后多出的交叉项正是条件中的非零循环和。","Squaring adds the nonzero cross terms in the given cyclic sum."]]
],
"8dc1a73c6791d67a4f":[
[["根据同底指数函数与对数函数的互逆关系化简左边。","Use the inverse relationship between the power and the logarithm on the left."],
["将右边整体取常用对数，先检查真数为正，再用单调性解方程。","Take the common log of the right side as a whole, check its domain and use monotonicity."]],
[["把幂 $10^{\\log_{10}9}$ 改成 $10\\log_{10}9$。","Replace $10^{\\log_{10}9}$ by $10\\log_{10}9$.","原式是指数运算，乘法没有同样的互逆关系。","The original operation is exponentiation. Multiplication does not invert the log."],
["把 $\\log_{10}9$ 当成 $9/10$。","Read $\\log_{10}9$ as $9/10$.","对数是指数，底数和真数不能直接相除。","A log is an exponent, not the quotient of its argument and base."],
["认为 $10^{\\log_{10}9}$ 还原后留下底数 10。","Retain the base 10 after undoing the logarithm.","同底的幂与对数抵消后留下真数。","The inverse operations return the argument."],
["将 $\\log_{10}9$ 等同于 $\\log_{10}3$ 的平方。","Replace the logarithm of 9 by the squared logarithm of 3.","$9=3^2$，故指数 2 应成为倍数。","Since $9=3^2$, the exponent becomes a multiplier."],
["将 $8x+5$ 除以 8 后得到 $x+5$。","Divide $8x+5$ by 8 to obtain $x+5$.","常数项也必须除以 8。","The constant term must be divided by eight too."],
["把左边记成 $L$，移项后令 $8x=L+5$。","Call the left side $L$ and rearrange to $8x=L+5$.","应从两边同时减去 5。","Subtract five from both sides."]]
],
"aa14db88258727aad5":[
[["先将 8 写成 2 的幂，分别化简底数与指数，再换成题目要求的底。","Express 8 as a power of 2, simplify the base and exponent separately, then use the requested base."]],
[["把 $\\log_8 2$ 和 $\\log_2 8$ 视为相等。","Treat $\\log_8 2$ and $\\log_2 8$ as equal.","交换底数与真数后应取倒数。","Interchanging base and argument gives a reciprocal."],
["因为两对数互为倒数，就把它们的幂运算结果写成 1。","Use reciprocity to conclude the power of one log by the other is 1.","互为倒数只保证乘积为 1，幂运算不同。","Reciprocity gives a product of one. The expression is a power."],
["取最后的对数时，要求结果和 $x$ 同号。","Require the final log to have the same sign as $x$.","以 3 为底时，零和一之间的正数有负对数。","Positive inputs below one have negative logs to base three."],
["用 $\\log_3(u^v)=(\\log_3u)^v$ 计算。","Compute using $\\log_3(u^v)=(\\log_3u)^v$.","正底数的幂取对数时应把 $v$ 提作系数。","For positive $u$, the exponent becomes a coefficient."]]
],
"b1bdf34edc6ac1a253":[
[["用 4 是 2 的平方先消掉第一组对数，按所得齐次式分类。","Use the square relation between 4 and 2 to eliminate the first logs and factor the homogeneous equation."],
["将两组对数分别统一底数，检查每种比例能否让两个真数都为正。","Align the bases in each equation and check argument positivity for each possible ratio."]],
[["在第一式中直接令两个真数相等。","Equate the arguments in the first equation.","底数 4 是 2 的平方，必须先换底，两个真数相差一次平方运算。","The base 4 is the square of 2. One argument must be the square of the other."],
["把 $x=y=0$ 作为齐次关系允许的解。","Keep the origin as an admissible solution of the homogeneous relation.","原对数的真数不能为零。","The logarithm arguments would vanish."],
["展开 $(2x+y)^2$ 时把交叉项写成 $2xy$。","Use $2xy$ as the cross term in $(2x+y)^2$.","两项是 $2x$ 与 $y$，交叉项需取它们乘积的两倍。","The terms are $2x$ and $y$. Double their product."],
["要求 $x,y$ 分别为正，再求比值。","Require $x$ and $y$ separately positive before taking their ratio.","第一式只要求相应真数为正。取 $x=2,y=-1$，真数为 3 与 9，第一式成立。","Only the arguments need positivity. At $x=2,y=-1$ they are 3 and 9, satisfying the first equation."],
["把第二式中 $3x+y$ 的平方写成 $3x^2+y^2$。","Replace the square of $3x+y$ by $3x^2+y^2$.","系数 3 也需平方，还要保留交叉项。","Square the coefficient 3 and include the cross term."],
["把题目理解成先选一个固定的 $K$ 对所有数对都成立。","Choose one fixed $K$ before examining any pair.","题目允许每个数对确定自己的 $K$，要收集所有可能值再去重。","Each pair may determine its own $K$. Collect the distinct possibilities."]]
],
"4a067ea87a6dc26fd4":[
[["将对数条件还原成整数幂，利用给定总和限制指数的增长。","Recover an integer power from the log and bound its growth by the fixed total."],
["按 $c$ 的大小分类，用 $a$ 的下界判断哪些类别能留下。","Split by the size of $c$ and test the cases against the lower bound on $a$."]],
[["先约去含 $c$ 的因子，排除 $c=0$。","Cancel a factor of $c$ and omit $c=0$.","题设包含零，对应对数为零，允许真数为 1。","Zero is allowed. A zero logarithm permits argument one."],
["把 $\\log_a b=c^{2005}$ 改写成 $b=a^c\\cdot2005$。","Rewrite $\\log_a b=c^{2005}$ as $b=2005a^c$.","$c^{2005}$ 整体才是 $a$ 的指数。","The entire expression $c^{2005}$ is the exponent on $a$."],
["将 $a^{c^{2005}}$ 写成 $(a^c)^{2005}$。","Regroup $a^{c^{2005}}$ as $(a^c)^{2005}$.","后者的指数为 $2005c$，与 $c^{2005}$ 不同。","The regrouped exponent is $2005c$, not $c^{2005}$."],
["因为变量按顺序给出，把每组解的六种排列都计入。","Count all six permutations of every solution because the triples are ordered.","三个变量在对数中的角色不同，交换后不保证仍满足条件。","The variables have distinct roles in the logarithm. A permutation may fail."],
["把底数下界降到 1，再检验 $a=1$ 的解。","Lower the base bound to one and test $a=1$.","底数条件是 $a\\ge2$，1 也不能作为对数的底数。","The lower bound is two. One is not a logarithm base."],
["令 $c=1$ 后，用 $b=1$ 代替对数条件。","Set $b=1$ when $c=1$.","此时对数值为 1，真数应等于底数。","A log value of one requires the argument to equal the base."]]
],
"5542f2f2c48ea894b9":[
[["取二进制对数后，用 $\\log_2y$ 和 $\\log_2(\\log_2x)$ 作为两个新变量。","After taking base-two logs, use $\\log_2y$ and $\\log_2(\\log_2x)$ as variables."],
["将两式变成一对新量的和与积，再判断哪一种根的分配可行。","Seek a sum and product for two new quantities and check the possible root assignments."]],
[["由 $\\log_2(x^y)$ 得 $\\log_2x+\\log_2y$。","Use $\\log_2x+\\log_2y$ for $\\log_2(x^y)$.","幂的对数应把 $y$ 提作系数。","Bring $y$ out as a multiplier."],
["把 $\\log_2(\\log_2x)$ 当成 $(\\log_2x)^2$。","Read the nested log as $(\\log_2x)^2$.","连续取两次对数与将第一次结果平方不同。取 $x=4$ 时得到 1 和 4。","For $x=4$ the nested log gives one and the square gives four."],
["将 $x=1$ 纳入比较，因为 $x$ 只须为正。","Include $x=1$ since the domain requires only positivity.","第一式右端大于 1 且 $y>0$，因此 $x$ 必须大于 1。","The first right side exceeds one and $y>0$, forcing $x>1$."],
["对第二式取一次对数后，仍把右端记为 $2^7$。","Keep the right side as $2^7$ after taking base-two logs.","两边要同时取对数，右端也会降到指数。","Apply the log to both sides. The right side reduces to its exponent."],
["求出两个新量的和以后，均分这个和来取得较大值。","Split the sum equally between the transformed quantities to maximize one of them.","除了和，第二式还规定两者的积。必须同时满足。","The second equation also fixes the product. Both constraints must hold."],
["用 $\\log_2(2^{64})=6$ 将第一式化简。","Simplify the first equation with $\\log_2(2^{64})=6$.","一次取对数留下指数 64，再取一次才得到 6。","One log returns 64. A second log gives 6."]]
],
"6df962b32e584df93d":[
[["先排除使底数等于一的输入，再将两式都换成以 2 为底的对数。","Exclude bases equal to one, then change both logarithms to base two."]],
[["保留 $x=0$，因为第一个底数仍然是正数。","Allow $x=0$ because the first base is positive.","此时底数是 1，不能取对数。","The base would be one, which is inadmissible."],
["把 $\\log_{2^x}3^{20}$ 换底后写成 $20x\\log_2 3$。","Change the first log to $20x\\log_2 3$.","底数的指数应出现在分母。","The exponent of the base belongs in the denominator."],
["把 $2^{x+3}$ 展开成 $2^x+8$。","Expand $2^{x+3}$ as $2^x+8$.","指数的和对应幂的乘积。","A sum of exponents gives a product of powers."],
["将两边底数中的 $2^x$ 直接约掉。","Cancel the factor $2^x$ from the bases on both sides.","对数底不是等式两侧的乘法因子。应先把底数换成统一的底。","The bases are not multiplicative factors of the equation. Change base first."]]
],
"421d3f63f0e753d8bc":[
[["把两个正数的二进制对数记作未知量，从乘积条件求它们的和。","Use the base-two logs as unknowns and recover their sum from the product condition."],
["用换底把第一式改成乘积关系，再用和与积计算差的平方。","Turn the first condition into a product by changing base, then seek the squared difference."]],
[["将 $\\log_y16$ 写成 $4\\log_2 y$。","Write $\\log_y16$ as $4\\log_2 y$.","换底后 $\\log_2 y$ 应在分母。","Changing base puts $\\log_2 y$ in the denominator."],
["由 $xy=64$ 推出两个二进制对数的乘积为 6。","Use $xy=64$ to set the product of the two base-two logs to six.","原来的乘积取对数后变成和。","Taking the log of a product gives a sum."],
["由 $x,y$ 可交换直接取 $x=y$。","Set $x=y$ by symmetry.","积条件会给出 $x=y=8$，代入第一式却有 $3\\ne4/3$。","The product would give $x=y=8$, but then the first equation gives $3\\ne4/3$."],
["把 $\\log_2(x/y)$ 写成两个对数的商。","Express $\\log_2(x/y)$ as a quotient of logs.","应得对数之差。两对数相除对应换底。","Use a difference. Dividing the logs changes the base."],
["利用两数的差平方等于和平方减两倍乘积。","Find the squared difference by subtracting twice the product from the squared sum.","减去两倍乘积只消去交叉项，得到平方和。","Subtracting twice the product yields just the sum of squares."],
["只根据 $x,y>0$ 就将其二进制对数限制为正。","Infer positive logs from $x,y>0$ alone.","真数还须大于 1 才能给出正对数，若需此结论须结合原方程。","A positive base-two log needs an argument above one. Use the equations to justify that restriction."]]
],
"9f83f728d2d29fdd00":[
[["用同一个底数处理两边的幂，再把目标也换到这个底。","Take logarithms of both powers in a common base and convert the target to that base."]],
[["将 $\\log_a(a^2b)$ 改写成 $2\\log_a b$。","Rewrite $\\log_a(a^2b)$ as $2\\log_a b$.","乘积变为和，$a^2$ 单独贡献 2。","The product gives a sum, with a separate contribution of 2 from $a^2$."],
["对右边取以 $a$ 为底的对数时略去前面的因子 $a$。","Discard the leading factor $a$ when taking logs of the right side.","该因子取对数后贡献 1。","Its logarithm contributes one."],
["将 $\\log_c(ab)$ 化成 $\\log_a c/\\log_a(ab)$。","Use $\\log_a c/\\log_a(ab)$ for the target.","换底时真数的对数在分子，底数的对数在分母。","The log of the argument belongs on top and the log of the base below."],
["由 $a,b,c>1$ 推出 $\\log_a b$ 和 $\\log_a c$ 都大于 1。","Conclude that both logarithms exceed one because $a,b,c>1$.","这些条件只给出正性。要大于 1，真数还须大于底数。","The stated bounds alone imply positivity. To exceed one, the argument must exceed the base."]]
],
"239a4d07824bf3a678":[
[["令对数值为新未知数，把等式两边统一成以 1995 为底的幂。","Use the logarithm as a variable and express both sides as powers of 1995."],
["把原根的乘积改写成幂，再用新方程的根与系数关系处理指数。","Write the product of the original roots as a power and use the new polynomial’s coefficients."]],
[["用新方程两根的乘积作为原来两个正根的乘积。","Use the product of the transformed roots for the original root product.","原根等于 1995 的相应次幂，相乘后应将指数相加。","The original roots are powers of 1995. Add the exponents when multiplying."],
["因 $x$ 为正，限定 $\\log_{1995}x$ 也为正。","Restrict $\\log_{1995}x$ to positive values from $x>0$ alone.","正底数幂允许任何实指数。若需排除负数必须检查新方程。","Any real exponent gives a positive power. Check the transformed equation before restricting signs."],
["对等式取对数后，将左端两个因子的对数相乘。","Multiply the logs of the two factors on the left.","乘积的对数应是两项对数的和。","A log of a product is a sum of logs."],
["把 $\\sqrt{1995}$ 改写成 $1995^{-2}$。","Represent $\\sqrt{1995}$ as $1995^{-2}$.","正平方根对应指数二分之一，负二次幂则小于 1。","The principal root has exponent one half. A negative second power is below one."],
["最后用模 100 的余数求末三位。","Use a remainder modulo 100 to determine the last three digits.","模 100 只能确定末两位，百位还需要模 1000。","Modulo 100 determines only two digits. Use modulo 1000."],
["用 $\\log_{1995}(x^2)=(\\log_{1995}x)^2$ 化简右边。","Replace the log of $x^2$ by the square of the logarithm.","右边的指数 2 应作为倍数提出。","The exponent 2 becomes a multiplier."]]
],
"9d0b4d535c170c618b":[
[["从两个含相同 $u$ 系数的方程作差，先找能整体代入的和。","Subtract equations with matching coefficients of $u$ and seek a sum to substitute."],
["先用线性消元得到 $a$，再将两个共轭根式的和平方。","Eliminate variables to get $a$, then square the sum of the conjugate radicals."],
["依次算出两个辅助量后，把常用对数的不等式改用整数幂比较。","After finding the auxiliary values, convert the log inequality into a comparison of powers."]],
[["把三式直接相加，认为三个未知数的系数相同。","Add all three equations and assume identical coefficients on the variables.","相加后的系数依次为 5、负 1、5。","The coefficients are 5, negative 1 and 5."],
["计算第三式减第一式时，把两个 $w$ 项都消去。","Eliminate the $w$ terms by subtracting the first equation from the third.","两个系数是 2 和 1，作差后仍有一份 $w$。","The coefficients are 2 and 1, leaving one copy of $w$."],
["将根式和的平方看成两个被开方数之和。","Square the radical sum by adding just the two radicands.","还必须加上两个根式乘积的两倍。","Include twice the product of the two roots."],
["将 $\\log_{10}(b^n)>3$ 改写成 $b^n>30$。","Change the logarithmic condition to $b^n>30$.","阈值应为 10 的三次幂，不能把底数与指数相乘。","Raise ten to the third power instead of multiplying ten by three."],
["把 $10^3$ 视为 $2^{10}$，把这两个幂相等作为选取指数的依据。","Treat $10^3$ and $2^{10}$ as equal powers when choosing the exponent.","前者为 1000，后者为 1024。严格不等式需要比较准确的整数值。","The values are 1000 and 1024. The strict inequality requires exact comparison."],
["把 $2^0$ 到 $2^{c-1}$ 的项数算成 $c-1$。","Count $c-1$ terms from $2^0$ through $2^{c-1}$.","起始指数是零，首尾均计入。","The exponents start at zero and both endpoints count."]]
],
"bf4014af4467dabb2b":[
[["将对数的倒数换底，将两个系数分别移入真数，再比较所得乘积。","Change base in the reciprocals, absorb the coefficients into the arguments and inspect the product."]],
[["把 $\\frac1{\\log_4(2000^6)}$ 写成 $\\log_4(2000^{-6})$。","Rewrite the reciprocal as $\\log_4(2000^{-6})$.","右边为负，对数的倒数应交换底数与真数。","That expression is negative. A reciprocal exchanges the base and argument."],
["把分母中的指数 6 变成对数值的六次幂。","Move the exponent 6 onto the logarithm as a sixth power.","真数的指数成为系数。","An exponent on the argument becomes a multiplier."],
["把 $2\\log4+3\\log5$ 合并成 $\\log(2\\cdot4+3\\cdot5)$。","Combine $2\\log4+3\\log5$ into $\\log(2\\cdot4+3\\cdot5)$.","系数进入真数时作指数，对数相加对应真数相乘。","Coefficients become exponents, and adding logs multiplies arguments."],
["将两个分数的分子与分母分别相加。","Add numerators and denominators separately.","分母中的对数底数不同，须先换底并通分。","The denominators have different log bases. Change base and use a common denominator."]]
],
"8b1f4a7dbdea5823c5":[
[["把两个常用对数等式还原成指数形式，用两个十进制幂作未知量。","Undo both common logs and use powers of ten as the two unknowns."],
["先用换元得到线性方程组，再直接消去常数求所需比值。","Turn the system into linear equations and eliminate the constants to obtain a ratio."]],
[["把 $10^{y-1}$ 写成 $10^y-1$。","Rewrite $10^{y-1}$ as $10^y-1$.","指数减少一意味着原数除以 10。","Decreasing the exponent by one divides the value by ten."],
["把 $\\log_{10}(10^x+1)$ 写成 $x+1$。","Simplify $\\log_{10}(10^x+1)$ to $x+1$.","对数外加 1 才表示真数乘以 10。对数内加 1 不能这样处理。","Adding one outside the log multiplies its argument by ten. Adding one inside is different."],
["利用两式形式相似直接令 $x=y$。","Set $x=y$ because the equations look alike.","一个真数中有 $10^{y-1}$，另一个是 $10^x$。若 $x=y$，两者不可能相等。","Equal inputs would leave distinct arguments because only the first exponent is shifted by one."],
["把目标写成 $10^x-10^y$。","Express the target as $10^x-10^y$.","指数相减对应两个幂相除。","A difference of exponents corresponds to division."],
["把 $10^{x+1}$ 写成 $10^x+10$。","Expand $10^{x+1}$ as $10^x+10$.","指数加一对应乘以 10。","Increasing the exponent by one multiplies the power by ten."],
["将两个真数相除时，同时删去分子分母中的加数 1。","Cancel the added ones in the ratio of the two log arguments.","分式只能约去共同的非零因子，不能约去加数。","Only common nonzero factors cancel, not addends."]]
],
"464a06e05b7c781715":[
[["把两式先除以 25，平移 $b$ 后尝试用指数与对数互逆来配对。","Divide both equations by 25, shift $b$ and look for an exponential–logarithmic inverse pair."]],
[["将 $5^a/25$ 变成 $5^{a/25}$。","Replace $5^a/25$ by $5^{a/25}$.","25 是 5 的平方，除法应让指数减去 2。","Since 25 is the square of 5, division subtracts two from the exponent."],
["允许 $b=2$，令第二个对数消失。","Set $b=2$ to make the second logarithm vanish.","这会让真数为零。实对数的真数必须严格为正。","This gives a zero argument. A real log requires a strictly positive argument."],
["把 $\\log_5(b-2)$ 改成 $\\log_5 b-\\log_5 2$。","Expand $\\log_5(b-2)$ as $\\log_5 b-\\log_5 2$.","对数的差表示商的对数，不是差的对数。","Subtracting logs produces the logarithm of a quotient."],
["将 $25a+5^a$ 当作 $5^{2a+a}$ 来化简。","Simplify $25a+5^a$ to $5^{2a+a}$.","两项相加不能合并指数。取 $a=1$，两式分别为 30 和 125。","A sum does not combine exponents. At $a=1$ the expressions give 30 and 125."]]
],
"86f034be76148da9b3":[
[["先给每个真数通分，再比较相邻两项的分子与分母。","Combine each argument into a fraction and compare adjacent numerators and denominators."],
["用同底对数和化为乘积，消项后检查哪些七的幂落在允许范围。","Turn the log sum into a product and check powers of seven after cancellation."]],
[["把多个 $\\log_7$ 相加时，将真数相加。","Combine the base-seven logarithms by adding arguments.","应乘各个真数才能考察相邻因子的约分。","Multiply the arguments so that adjacent factors can cancel."],
["要求每一个单项对数都是整数，才把总和计为整数。","Require each summand to be integral for the total to be integral.","取 $n=2$，前两个真数是 3 与 $7/3$，它们的乘积恰为 7。","For $n=2$ the first arguments are 3 and $7/3$. Their product is seven."],
["将真数中的 1 去掉，因为 $\\log_7 1=0$。","Drop the added 1 because $\\log_7 1=0$.","1 是加在分数上的数，并非另一个独立对数。","The 1 is added to a fraction inside the log, not a separate logarithm."],
["在每一个真数的分子分母中同时约去 $k^2+1$。","Cancel $k^2+1$ as a shared term in the numerator and denominator of each argument.","这是相同加数，不是公因式。要比较相邻两个分式。","It is a shared addend, not a factor. Compare neighboring fractions."],
["把七的所有正整数倍都作为整数对数的候选真数。","Use every positive multiple of seven as an argument giving an integral logarithm.","例如 14 是 7 的倍数，却不是 7 的整数次幂。","Fourteen is divisible by seven but is not an integral power of seven."],
["把所求的 $n$ 之和改成满足条件的项数。","Report how many indices qualify instead of summing them.","题目要求所有合格下标之和。","The requested quantity is the sum of all qualifying indices."]]
],
"8645ac6a306385d3c2":[
[["用同一对数变量表示根式和互为倒数的两个对数，保留底数限制。","Use one log variable for the radical and reciprocal logs, retaining the base restrictions."],
["将两边统一为以 2 为底的幂，再检查返回原变量后的两个分支。","Express both sides as powers of two and check both branches in the original variable."]],
[["令 $x=1$ 消去第一个对数。","Set $x=1$ to make the first logarithm vanish.","第二个对数以 $x$ 为底，不允许取 1。","The second logarithm has base $x$, which cannot equal one."],
["将 $\\log_x2$ 写成 $-\\log_2x$。","Replace $\\log_x2$ by $-\\log_2x$.","交换底数和真数给出倒数，不是相反数。","Swapping base and argument takes the reciprocal, not the negative."],
["若 $t=\\log_2x$，就写 $\\sqrt x=2^{t^2}$。","For $t=\\log_2x$, write $\\sqrt x=2^{t^2}$.","开平方应将指数除以 2。","A square root halves the exponent."],
["从 $x$ 为正推出 $t=\\log_2x$ 也必须为正。","Require $t=\\log_2x$ positive because $x$ is positive.","小于一的正真数对应负的对数值。","Arguments between zero and one give negative logs."],
["直接相加新变量的两个根，作为原方程两根之和。","Report the sum of the two log roots as the sum of the original roots.","需要把两根分别作指数还原，再求和。","Exponentiate each root separately before adding."],
["用 $2^u+2^v=2^{u+v}$ 合并原根。","Combine the original roots using $2^u+2^v=2^{u+v}$.","指数相加对应乘法。取 $u=v=0$ 即见 2 与 1 不相等。","Adding exponents gives a product. At $u=v=0$ the two values are 2 and 1."]]
],
"7a4db9491145136fbd":[
[["把 $f(x)$ 看成二次方程的未知数，再按绝对值的对称性配对求和。","Solve a quadratic in $f(x)$ and pair the original roots by the symmetry of the absolute value."]],
[["将 $[f(x)]^2$ 改成 $f(x^2)$。","Rewrite $[f(x)]^2$ as $f(x^2)$.","平方作用于对数值。取 $x=0$ 时 $f(0)$ 在 0 和 1 之间，不等于其平方。","The log value is squared. At zero, $f(0)$ lies strictly between zero and one and differs from its square."],
["解出每个对数值后，只取绝对值内部为正的分支。","Keep only the positive sign inside the absolute value for each log value.","真数是绝对值，中心两侧等距的点给出同一个值。","The argument is an absolute value. Equidistant points on opposite sides give the same value."],
["将 $x=10/3$ 计入实根，因为该处绝对值最小。","Include $x=10/3$ because it minimizes the absolute value.","该点的真数为零，函数没有定义。","The log argument is zero there, outside its domain."],
["把所有根之和 $m$ 当成最后要求的量。","Stop at the sum $m$ of the original roots.","还要将 $m$ 代回含绝对值的对数函数求值。","Substitute the sum back into the logarithmic function to obtain $f(m)$."]]
],
"1ce3f7e4f81461d1bf":[
[["把每个对数的倒数换底，寻找相邻下标之间可约去的因子。","Change base in each reciprocal and look for cancellations between consecutive indices."],
["将对数和转成一个乘积的对数，先保留起点和终点。","Combine the sum into the logarithm of a product and keep track of both endpoints."]],
[["把 $1/\\log_{a_n}100$ 变为 $\\log_{a_n}(1/100)$。","Replace the reciprocal by $\\log_{a_n}(1/100)$.","这里 $a_n>1$，原值为正，所写对数却为负。","Since $a_n>1$, the reciprocal is positive but the proposed log is negative."],
["化简 $\\log_{10}(n+1)/\\log_{10}n$ 时，将真数直接相除。","Divide the arguments directly to simplify the quotient of the two common logs.","两个对数的商是换底关系。只有相减时才能把真数相除。","A quotient changes base. Subtracting logs divides arguments."],
["将求和起点改成 $n=1$ 以便相消。","Extend the sum down to $n=1$ to start cancellation.","此时 $a_1$ 的分母为零。","The denominator in $a_1$ would vanish."],
["消去中间项后，把末项分子保留为 $\\log_{10}1023$。","Keep $\\log_{10}1023$ as the final numerator after cancellation.","末项分子使用的是 $n+1$，要比最后一个下标大一。","The numerator uses $n+1$, one beyond the last index."],
["把 $\\log_{100} a_n$ 写成 $2\\log_{10}a_n$。","Change $\\log_{100}a_n$ to $2\\log_{10}a_n$.","底数从 10 变成 100，对数减半。","Squaring the base halves the logarithm."],
["把 $a_n$ 的积约成 1，认为分子分母完全匹配。","Cancel the entire product of the $a_n$ to one.","相邻项只能消去中间因子，还有首分母和末分子。","Only interior factors cancel. Keep the first denominator and last numerator."]]
],
"ab46e9eaf92295ecde":[
[["令 $t=\\log_a b$，把两边都化成以 $a$ 为底的幂，再检查整数范围。","Set $t=\\log_a b$, write both sides as powers of $a$ and check the integer bounds."]],
[["用 $\\log_b a=\\log_a b$ 合并两个底数。","Identify $\\log_b a$ with $\\log_a b$.","底数和真数交换后应取倒数。","Swapping the base and argument requires a reciprocal."],
["将 $\\log_b(a^{-4})$ 处理为 $(\\log_b a)^{-4}$。","Treat $\\log_b(a^{-4})$ as $(\\log_b a)^{-4}$.","负指数应乘在对数前面，原对数为负，所写幂为正。","The exponent is a multiplier. The original log is negative while the proposed power is positive."],
["允许 $t=\\log_a b$ 为负，再还原整数对。","Keep negative candidates for $t=\\log_a b$ when recovering the integer pairs.","题目要求 $a,b\\ge2$，底数和真数都大于 1。","Both base and argument exceed one because $a,b\\ge2$."],
["计数时只检查 $a\\le2021$，把 $b$ 的上限看成自动满足。","Apply the bound 2021 only to $a$, assuming that $b$ automatically meets it.","由底数与真数的幂关系得到 $b$ 后，须用 $b$ 的上限进一步约束 $a$。","The power relation for $b$ can further restrict $a$. Apply the upper bound to both entries."]]
],
"fe3734b0ab19b8c5c5":[
[["用二进制对数替换未知数，把等式两侧的指数整理为二次关系。","Introduce the base-two log of the unknown and compare the exponents in a quadratic relation."]],
[["将 $x^{\\log_2x}$ 直接化成 $x$。","Reduce $x^{\\log_2x}$ to $x$ directly.","外层底数是 $x$，不是 2。取 $x=4$ 时左侧为 16。","The outer base is $x$, not 2. At $x=4$ the power gives 16."],
["记 $t=\\log_2x$，将 $64/x$ 写成 $2^{6/t}$。","With $t=\\log_2x$, write $64/x=2^{6/t}$.","同底幂相除应把指数相减。","Divide like powers by subtracting exponents."],
["因 $x>0$，只保留对数换元后的正根。","Keep only positive roots after changing to the log variable.","负的对数值也能还原为正数，需要检查两支。","Negative logarithms give positive numbers too. Check both branches."],
["把还原后的两解之和写成指数之和对应的幂。","Add the two exponents and take a single power to get the sum of the original roots.","这样得到的是乘积。题目要求分别还原后相加。","That procedure gives a product. Recover the two values and add them."]]
]
};
const prompts={
"2c25b92217ce589963":[["若 $\\log_{2015}2016=p/q$，其中 $p,q$ 为正整数，则 $2015^p$【2】。另在第 (c) 问，用 $\\lg 2$ 表示各项并化简，得 $E=$【1】。任选一处补全。","If $\\log_{2015}2016=p/q$ for positive integers $p,q$, then $2015^p$[2]. In part (c), rewrite in terms of $\\lg 2$ to get $E=$[1]. Fill either gap."],["对 (c) 的化简结果与 2 比较，得到【1】2。若 (a) 的对数为 $p/q$，其中 $p,q$ 为正整数，清除分母后【2】$2016^q$。任选一处补全。","Compare the simplified result in (c) with 2 to obtain [1]2. If the logarithm in (a) is $p/q$ for positive integers $p,q$, clearing denominators gives [2]$2016^q$. Fill either gap."]],
"e5083c28622284028b":[["令 $t=2^x$。把第二式的两倍加到第一式上，消去对数项，得到 $5C$【1】。","Put $t=2^x$. Add twice the second equation to the first to eliminate the logs. Complete $5C$[1]."],["把两个对数都换成以 2 为底的对数。令 $t=2^x$，消去 $y$ 后应有【1】$t+2/t$。","Use base-two logs. Put $t=2^x$ and eliminate $y$. Complete [1]$t+2/t$."]],
"24463dd3dc6d67e28c":[["令 $t=x^2$。将右边的常数并入对数，比较两边的真数并作差。应有 $(t^2+t-1)(t^4+2t^3+4t^2+t+1)$【1】。","Put $t=x^2$. Absorb the constant into the log on the right, compare the arguments and subtract. Complete $(t^2+t-1)(t^4+2t^3+4t^2+t+1)$[1]."],["令 $t=x^2$。先消去两个对数，再将各项移到左边并因式分解。原不等式化为【1】$0$。","Let $t=x^2$. Remove the logs, collect the terms on the left and factor. The inequality becomes [1]$0$."]],
"dd089919329614bd87":[["固定 $b$，令 $u=\\log_b a$。对于 $u\\ne0$ 的分支，移项后 $u^{2016}-2017=$【1】。","Fix $b$ and put $u=\\log_b a$. In the nonzero branch, complete $u^{2016}-2017=$[1]."],["令 $u=\\log_b a$。将对数中的指数提出后，$u^{2017}=$【1】。","Let $u=\\log_b a$. Apply the power rule on the right to get $u^{2017}=$[1]."]],
"39350275bbf327a922":[["令 $t=10^z$。利用 $2(x^3+y^3)=3(x+y)(x^2+y^2)-(x+y)^3$ 与题设比较，得到 $(a+1/2)t+(b-15)=$【1】。","Let $t=10^z$. Compare the given expression with $2(x^3+y^3)=3(x+y)(x^2+y^2)-(x+y)^3$. Complete $(a+1/2)t+(b-15)=$[1]."],["令 $t=10^z$。利用 $2(x^3+y^3)=3(x+y)(x^2+y^2)-(x+y)^3$ 与题设比较，得到 $(a+1/2)t+(b-15)=$【1】。","Let $t=10^z$. Compare the given expression with $2(x^3+y^3)=3(x+y)(x^2+y^2)-(x+y)^3$. Complete $(a+1/2)t+(b-15)=$[1]."]],
"b805940b79c374a167":[["令 $s=x-2$。把第一条方程除以 4，再代入并整理，得到 $2^s+s+5=$【1】。","Put $s=x-2$. Divide the first equation by four and substitute to obtain $2^s+s+5=$[1]."],["令 $s=x-2$ 且 $t=y-1>0$。整理两式，得到 $2^s+s+$【1】$=0$，$\\log_2t+t+5=$【2】。任选一处补全。","Put $s=x-2$ and $t=y-1>0$. The equations become $2^s+s+$[1]$=0$ and $\\log_2t+t+5=$[2]. Fill either gap."]],
"422668d7b1f65f5742":[["记三个常用对数为 $a,b,c$。求 $a+b+c=$【1】，$ab+bc+ca=$【2】以及 $a^2+b^2+c^2=$【3】。任选一处补全。","Write the three common logs as $a,b,c$. Find $a+b+c=$[1], $ab+bc+ca=$[2] and $a^2+b^2+c^2=$[3]. Fill any one gap."],["令三个常用对数为 $a,b,c$。则 $a+b+c=$【1】，$ab+bc+ca=$【2】。将平方和写成 $(a+b+c)^2-$【3】$\\cdot(ab+bc+ca)$。任选一处补全。","Let $a,b,c$ be the three common logs. Then $a+b+c=$[1] and $ab+bc+ca=$[2]. Write the sum of squares as $(a+b+c)^2-$[3]$\\cdot(ab+bc+ca)$. Fill any one gap."]],
"2567ff7c15da74fd5e":[["将目标改写为单个底数的幂。底数 $2^{1+\\log_2 3}$ 等于多少？","Rewrite the target as a power of a single base. What is $2^{1+\\log_2 3}$?"],["将等式两边同除以右边并合并指数，得到 $27\\cdot6^x=$【1】。","Divide both sides by the right side and combine powers. Complete $27\\cdot6^x=$[1]."]],
"750add846cdf91866a":[["令 $u=\\lg a,v=\\lg b,w=\\lg c$。由积的条件求 $u+v+w$。","Put $u=\\lg a,v=\\lg b,w=\\lg c$. What does the product condition give for $u+v+w$?"],["令 $u=\\lg a,v=\\lg b,w=\\lg c$。展开三个循环项，求 $2(uv+vw+wu)$ 的值。","Put $u=\\lg a,v=\\lg b,w=\\lg c$. Expand the cyclic terms and find $2(uv+vw+wu)$."]],
"8dc1a73c6791d67a4f":[["利用常用对数的定义，等式左侧的 $10^{\\log_{10}9}$ 等于多少？","Use the definition of a common logarithm to evaluate $10^{\\log_{10}9}$."],["化简左边再移项，得到 $8x=$【1】$-$【2】。任选一处补全。","Simplify the left side and rearrange to get $8x=$[1]$-$[2]. Fill either gap."]],
"aa14db88258727aad5":[["先写 $\\log_8 2=1/j$，其中 $j$ 是正整数。求 $j$。","Write $\\log_8 2=1/j$ for a positive integer $j$. Find $j$."],["将 $\\log_8 2$ 化成最简分数【1】$/3$，分子应是多少？","Express $\\log_8 2$ in lowest terms as [1]$/3$. Find the numerator."]],
"4a067ea87a6dc26fd4":[["先处理 $c=0$。在这个分支里，利用对数条件求 $b$。","Begin with $c=0$. What does the log condition give for $b$ in this case?"],["先处理 $c=0$。在这个分支里，利用对数条件求 $b$。","Begin with $c=0$. What does the log condition give for $b$ in this case?"]],
"5542f2f2c48ea894b9":[["第一式给出 $x>1$ 且 $y\\log_2x=$【1】。令 $u=\\log_2y$，$v=\\log_2(\\log_2x)$，求 $u+v=$【2】和 $uv=$【3】。任选一处补全。","The first equation gives $x>1$ and $y\\log_2x=$[1]. Let $u=\\log_2y$ and $v=\\log_2(\\log_2x)$. Find $u+v=$[2] and $uv=$[3]. Fill any one gap."],["令 $u=\\log_2y$，$v=\\log_2(\\log_2x)$，则 $u+v=$【1】，$uv=$【2】。以 $u,v$ 为根，首一二次方程可写成 $t^2-(u+v)t+uv=$【3】。任选一处补全。","Put $u=\\log_2y$ and $v=\\log_2(\\log_2x)$. Then $u+v=$[1] and $uv=$[2]. The monic quadratic with roots $u,v$ is $t^2-(u+v)t+uv=$[3]. Fill any one gap."]],
"9f83f728d2d29fdd00":[["令 $u=\\log_a b$，$v=\\log_a c$。两边取以 $a$ 为底的对数，得到 $(2+u)v=$【1】。","Let $u=\\log_a b$ and $v=\\log_a c$. Take logs to base $a$ on both sides. Complete $(2+u)v=$[1]."],["令 $u=\\log_a b$，$v=\\log_a c$。取对数并消去两侧相同的交叉项，得到 $2v=$【1】。","Let $u=\\log_a b$ and $v=\\log_a c$. Take logs and cancel the common cross term to obtain $2v=$[1]."]],
"9d0b4d535c170c618b":[["第三式减去第一式，求 $v+w=$【1】。结合第二式得 $u=$【2】，于是 $a=$【3】。任选一处补全。","Subtract the first equation from the third to find $v+w=$[1]. Then the second gives $u=$[2], hence $a=$[3]. Fill any one gap."],["第三式减去第一式后，$v+w=$【1】。由第二式求得 $u=$【2】。将 $a$ 写成 $v+w-$【3】。任选一处补全。","Subtract the first equation from the third to get $v+w=$[1]. The second gives $u=$[2]. Write $a$ as $v+w-$[3]. Fill any one gap."]],
"7a4db9491145136fbd":[["先对 $f(x)$ 解二次方程，所得较大根为【1】。把每个函数值还原成关于 $x$ 的方程，求全部实根之和 $m=$【2】。任选一处补全。","Solve the quadratic in $f(x)$. The larger root is [1]. Recover the real inputs for both values and find their sum $m=$[2]. Fill either gap."],["先对 $f(x)$ 解二次方程，所得较小根为【1】。利用图像对称性求所有实根之和 $m=$【2】。任选一处补全。","Solve the quadratic in $f(x)$. The smaller root is [1]. Use symmetry to find the sum of the original real roots $m=$[2]. Fill either gap."]],
"1ce3f7e4f81461d1bf":[["将倒数化为对数，再合并求和。中间量 $\\prod_{n=2}^{1023}a_n$ 的值是多少？","Convert the reciprocals to logs and combine the sum. What is the intermediate product $\\prod_{n=2}^{1023}a_n$?"],["将相邻项约分后，题目所给对数倒数之和等于多少？","After cancellation of neighboring factors, what is the sum of the reciprocal logarithms?"]],
"fe3734b0ab19b8c5c5":[["令 $t=\\log_2x$，原式化为 $(t+3)(t-2)=$【1】。分别还原两个根，较小者为【2】，较大者为【3】。任选一处补全。","Put $t=\\log_2x$. The equation becomes $(t+3)(t-2)=$[1]. In terms of $x$, the smaller root is [2] and the larger one [3]. Fill any one gap."],["令 $t=\\log_2x$。两根满足 $t=$−【1】或 $t=$【2】。回到原变量，两解之和为【3】。任选一处补全。","Put $t=\\log_2x$. The two roots satisfy $t=$−[1] or $t=$[2]. Returning to the original variable, their sum is [3]. Fill any one gap."]]
};
return function reviseSample(c,m){
 if(!c?.open||(m?.id && m.id!==c.id))return c;
 const txt=(zh,en)=>({zh,en});
 function plans(good,bad){
  if(c.open.valid.length!==good.length||c.open.dead.length!==bad.length)throw Error('Recheck card counts for '+c.id);
  for(const [i,[zh,en]]of good.entries())Object.assign(c.open.valid[i],{zh,en});
  for(const [i,[zh,en,z,e]]of bad.entries())Object.assign(c.open.dead[i],{zh,en,why:txt(z,e)});
  c.open.reviewed=true
 }
 const both=fn=>{for(const l of ['zh','en'])fn(c[l],(z,e)=>l==='zh'?z:e)};
 const packet=packets[c.id];
 if(packet){
  if(c.open.origin!=='reasoning')return c;
  plans(packet[0],packet[1]);
  const ask=prompts[c.id];
  if(ask)both((v,t)=>{
    v.routes.forEach((r,j)=>{
     const q=r.steps.find(x=>!x.method&&!x.final);
     if(q&&ask[j])q.ask=t(...ask[j]);
    });
  });
  if(c.id==='d82db214a523f3a213')both((v,t)=>{
    const why=t(
     '由均值不等式，$a^x+a^y\\ge2a^{(x+y)/2}$。因为 $0<a<1$，指数函数递减，$(x+y)/2\\le1/8$ 给出 $a^{(x+y)/2}\\ge a^{1/8}$。再取以 $a$ 为底的对数，方向反转，故 $\\log_a(a^x+a^y)\\le\\log_a2+1/8$。',
     'AM–GM gives $a^x+a^y\\ge2a^{(x+y)/2}$. Since $0<a<1$, the exponential is decreasing, so $(x+y)/2\\le1/8$ implies $a^{(x+y)/2}\\ge a^{1/8}$. Taking the decreasing logarithm reverses the inequality and gives $\\log_a(a^x+a^y)\\le\\log_a2+1/8$.'
    );
    for(const r of v.routes)r.steps.at(-1).why=why;
  });
  if(c.id==='5dc689bc58e7ddafa4')both((v,t)=>{
    const why=t(
     '整数解为 $\\lfloor b/a\\rfloor+1$ 到 $ab-1$，所以 $ab-1-\\lfloor b/a\\rfloor=50$。又 $a=1$ 时区间为空，故 $a\\ge2$，从而 $3ab/4\\le ab-b/a\\le51$。要达到上界 $ab=68$，必须有 $a=2$。这时 $b=34$，从 18 到 67 恰有 50 个整数，故 $\\sqrt{a+b}=6$。',
     'The integers run from $\\lfloor b/a\\rfloor+1$ to $ab-1$, so $ab-1-\\lfloor b/a\\rfloor=50$. The interval is empty for $a=1$. Hence $a\\ge2$ and $3ab/4\\le ab-b/a\\le51$. Attaining $ab=68$ requires $a=2$. Taking $b=34$ gives exactly 50 integers, from 18 through 67, so $\\sqrt{a+b}=6$.'
    );
    for(const r of v.routes)r.steps.at(-1).why=why;
  });
  return c
 }
 switch(c.id){
 case '9c19e1962841f7e451':
  both((v,t)=>{
   v.text=t(
    '在三角形 $ABC$ 中，证明边 $AB$ 上存在一点 $D$ 满足 $CD^2=AD\\cdot DB$，当且仅当 $\\sin A\\sin B\\le\\sin^2(C/2)$。图中的 $D$ 只表示待求点的位置示意。',
    'Prove that there exists a point $D$ on side $AB$ of triangle $ABC$ satisfying $CD^2=AD\\cdot DB$ if and only if $\\sin A\\sin B\\le\\sin^2(C/2)$. The sketch shows a trial position of $D$.'
   );
  });break;
 case '78d6bc935bbc1163c4':
  both((v,t)=>{
   const a=v.routes[0].steps[0];
   a.ask=t(
    '将顶点顺次编号为 $A_0,\\ldots,A_{n-1}$。把端点下标和模 $n$ 相同的弦分为一组。对任意 $n$ 和任意一组弦，循环移动编号起点后，能保证该组的下标和模 $n$ 落入下列哪个集合？',
    'Number the vertices $A_0,\\ldots,A_{n-1}$ in order. Group chords by their endpoint index sum modulo $n$. For any $n$ and any one group, which set is guaranteed to contain the new residue after a suitable cyclic shift of the numbering?'
   );
   a.options=['$\\{0\\}$','$\\{0,1\\}$','$\\{0,2\\}$','$\\{1,3\\}$'];
   a.why=t(
    '将编号起点移动一格，两个下标各减一，和就模 $n$ 减二。若 $n$ 为奇数，任何余数都能移到 0。若 $n$ 为偶数，奇偶性不变，偶数类可移到 0，奇数类可移到 1。取 $n=4$ 即可排除另外三项。因此同组弦可写为 $A_rA_{t-r}$，其中 $t=n$ 或 $n+1$，下标按模 $n$ 读取。',
    'Moving the starting vertex one place subtracts two from the sum modulo $n$. For odd $n$ every class can reach zero. For even $n$ parity is preserved, so even classes can reach zero and odd classes can reach one. A quadrilateral rules out the other three choices. Thus the chords of one class have the form $A_rA_{t-r}$ with $t=n$ or $n+1$, using indices modulo $n$.'
   );
  });break;
 case 'c79f67e61ba2e13e5f':
  Object.assign(c.open.valid[0],txt(
   '在非零整系数线性函数中选取极差最小者作纵坐标，再用整数剪切估计最长的水平截线。',
   'Use a nonzero integer linear form of minimum width as the vertical coordinate. Apply an integer shear to bound the longest horizontal section.'
  ));break;
 case 'f874dbf2e414f8795b':
  c.en.text='Construct non-overlapping triangles $ABP$, $BCQ$ and $CAR$ externally on the sides of an acute triangle $ABC$. Let $M$ be the midpoint of $AP$. Suppose that\n$$\\begin{aligned}\\angle PAB&=\\angle CQB=45^\\circ,\\\\ \\angle ABP&=\\angle QBC=75^\\circ,\\\\ \\angle RAC&=105^\\circ,\\qquad RQ^2=6CM^2.\\end{aligned}$$\nFind $AC^2/AR^2$.';
  Object.assign(c.open.valid[0],txt(
   '作以 $B$ 为中心、把 $P$ 映到 $A$ 的旋转相似。考察 $C$ 的像，再利用中点 $M$。',
   'Use the spiral similarity centered at $B$ that sends $P$ to $A$. Track the image of $C$ and use the midpoint $M$.'
  ));
  both((v,t)=>{
   v.routes[0].steps[0].ask=t(
    '这条路线约定从射线 $BA$ 到 $BC$ 的小角按逆时针转。若图上方向相反，先把整幅图作镜面反射。设 $T$ 是以 $B$ 为中心、把 $P$ 映到 $A$ 的旋转相似。哪项成立？任选一项。',
    'Orient the triangle so that the shorter turn from ray $BA$ to ray $BC$ is counterclockwise. Reflect the entire sketch first if it shows the opposite orientation. Let $T$ be the spiral similarity centered at $B$ taking $P$ to $A$. Choose one valid statement.'
   );
   v.routes[1].steps[0].ask=t(
    '必要时先把整幅图作镜面反射，再取复坐标 $B=0,A=c>0,C=z$，其中 $\\Im z>0$。令 $q=\\sqrt{3/2}\\,e^{5\\pi i/12}$，$p=1/q$。怎样表示 $P,Q$？',
    'Reflect the whole sketch if necessary so that in complex coordinates $B=0$, $A=c>0$ and $C=z$ with $\\Im z>0$. Let $q=\\sqrt{3/2}\\,e^{5\\pi i/12}$ and $p=1/q$. Which expressions represent $P$ and $Q$?'
   );
  });break;
 case '6407f3ae61c4e98ffa':
  c.open.valid[0].zh='设 $O$ 为内心，将 $A,B$ 分别关于 $OP,OQ$ 反射，再比较满足两条距离条件的交点。';
  both((v,t)=>{
   v.routes[0].steps[3].ask=t(
    '令 $A^{\\prime},B^{\\prime}$ 分别是 $A$ 关于 $BC$ 和 $B$ 关于 $CA$ 的对称点。选项中的圆弧均以 $O$ 为圆心。点 $R$ 的完整轨迹是什么？',
    'Reflect $A$ across $BC$ to obtain $A^{\\prime}$ and $B$ across $CA$ to obtain $B^{\\prime}$. The arcs in the choices lie on circles centered at $O$. What is the full locus of $R$?'
   );
  });break;
 case 'e7f02514c974241788':
  c.en.text='Let $P$ lie inside an acute scalene triangle $ABC$. Let $A_1,B_1,C_1$ be the feet of the perpendiculars from $P$ to $BC,CA,AB$, respectively. Find the locus of $P$ if $AA_1,BB_1,CC_1$ meet at $G$ and $\\angle PAB+\\angle PBC+\\angle PCA=90^\\circ$.';
  Object.assign(c.open.valid[0],txt(
   '分别对共点于 $P$ 的三条线和共点于 $G$ 的三条线用塞瓦定理，再比较两组角的正切。',
   'Apply Ceva’s theorem to the lines through $P$ and separately to the lines through $G$. Compare the two triples of tangents.'
  ));break;
 case 'd608572efe6807ad6d':
  both((v,t)=>{
   v.routes[1].steps[0].options[0]=t(
    '若 $P$ 已在边上，就用 $P$。否则先画四边，再选一个顶点与 $P$ 连成一条不同于对角线的直线，取它与边界的另一个交点。',
    'Use $P$ if it lies on a side. Otherwise draw the four sides and join $P$ to a vertex so that the line is not a diagonal. Mark its other intersection with the boundary.'
   );
  });break;
 case '1ceae5ca81b40ad2d5':
  both((v,t)=>{
   const note=t(
    '图中的三个圆是这三个四边形的内切圆。题目要比较的是两个三角形的内切圆半径。',
    'The three circles shown are the incircles of the quadrilaterals. The radii to compare belong to the two triangles.'
   );
   if(!v.text.includes(note))v.text+='\n'+note;
  });break;
 case 'bc25bb4909088f4b4d':
  both((v,t)=>{
   v.hint=t(
    '先看在 $P$ 相切的两个圆。它们的圆心和 $I$ 都在哪一条角平分线上？再对 $Q$ 做同样的检查。',
    'Look at the two circles tangent at $P$. Which angle bisector contains both centers and $I$? Repeat for $Q$.'
   );
  });break;
 case 'd53cc0b35ec24cc7c6':
  both((v,t)=>{
   v.hint=t(
    '在三角形 $PEF$ 中，$O$ 是哪条边的中点？再看 $OSPC$ 的两组对边，试着确定九点圆的圆心。',
    'Which side of triangle $PEF$ has midpoint $O$? Use the opposite sides of $OSPC$ to locate the nine-point center.'
   );
  });break;
 case 'da9a41e5ddfcbf7a7b':
  both((v,t)=>{
   v.hint=t(
    '令 $t=AE=BD$，用 $a,b,t$ 写出 $CD+CE$。求出 $t$ 后，再看两条分线如何确定 $K$。',
    'Set $t=AE=BD$ and express $CD+CE$ using $a,b,t$. How do the resulting side divisions determine $K$?'
   );
   for(const r of v.routes){
    const a=r.steps.at(-1);
    a.ask=a.ask.replace('为什么两直线不会重合？','为什么直线 $KH$ 与 $IO$ 不会重合？').replace('Why can the lines not coincide?', 'Why can the lines $KH$ and $IO$ not coincide?');
   }
  });break;
 case '61f6856c42ebb98232':
  both((v,t)=>{
   const note=t(
    '图中的虚线是角平分线。两个垂心与原三角形的外心尚未标出。',
    'The dashed segments are angle bisectors. The two orthocenters and the original circumcenter are not marked.'
   );
   if(!v.text.includes(note))v.text+='\n'+note;
   v.hint=t(
    '以 $ABC$ 的外心为原点。把原三角形的垂心记为 $H$，若另一个垂心能写成 $\\lambda H$，它要满足哪三条垂直关系？',
    'Take the circumcenter of $ABC$ as the origin and call its orthocenter $H$. What three perpendicularity tests would a candidate $\\lambda H$ need to pass for triangle $PQR$?'
   );
  });break;
 case 'adec3072f0c67bd07f':
  Object.assign(c.open.valid[0],txt(
   '把每个小数部分改写成它距一的差，反设所求不等式不成立。',
   'Measure each fractional part by its gap from one and argue by contradiction.'
  ));break;
 case 'c3214216c6c5952c03':
  plans([
   ['先把给定奇数换成它在整列中的序号，再用各组累计项数定位。','Find the position of the given odd number, then compare it with cumulative group sizes.']
  ],[
   ['把奇数本身当成它在序列中的序号，再比较各组的累计项数。','Use the value of the odd number as its position when comparing cumulative group sizes.','第一组后面的 3 是第二个正奇数。正奇数的值和序号是两个量。','The number 3 is the second positive odd number. Its value and its index differ.'],
   ['把每组的大小当成这一组最后一项在整列中的序号。','Use a group’s size as the position of its last entry in the full list.','第二组有三项，但它的末项 7 已是第四个正奇数。前面还有第一组。','Group two has three entries, but its last entry 7 is the fourth odd number. Count the earlier group too.'],
   ['把第 $n$ 组的首项写成 $2n-1$，由首项直接判断归属。','Use $2n-1$ as the first number of group $n$ and locate the target by those first entries.','第三组从 9 开始，$2n-1$ 在这里给出的是这一组的大小 5。','Group three starts at 9. Here $2n-1$ gives the group size, which is 5.'],
   ['把位置恰好等于某组累计项数的奇数放入下一组。','Place an odd number at a cumulative boundary into the following group.','前两组累计四项，第四个奇数 7 仍在第二组，所以右端点应属于本组。','The first two groups contain four terms. The fourth odd number, 7, still belongs to group two. Include the right endpoint.']
  ]);
  both((v,t)=>{
   v.hint=t('先看第三组的开头。它在整列中排第几？','Look at the start of group three. What is its position in the full list?');
   const a=v.routes[0].steps[0],b=v.routes[1].steps[0];
   a.ask=t('若 $1991$ 是第 $j$ 个正奇数，则 $2j-1=1991$。求 $j$。','If $1991$ is the $j$th positive odd number, then $2j-1=1991$. Find $j$.');
   b.ask=t('若正奇数的序号为 $j$，数值是多少？','What is the value of the $j$th positive odd number?');
   b.options=['$2j-1$','$2j$','$2j+1$','$j^2$','$j-1$'];
   for(const r of v.routes){
    r.steps[0].why=t('第 $j$ 个正奇数是 $2j-1$，所以 $1991$ 的序号为 $(1991+1)/2=996$。','The $j$th positive odd number is $2j-1$, so $1991$ has position $(1991+1)/2=996$.');
    r.steps[1].ask=t('第 $n$ 组有 $2n-1$ 项。用前 $n$ 组的总项数定位 $1991$ 所在的组。','Group $n$ contains $2n-1$ terms. Use the total size of the first $n$ groups to locate $1991$.');
   }
  });break;
 case 'e53b70cd785a1e37ae':
  plans([
   ['先定出对数的定义域，将两个真数都写成同一变量的式子，再按符号分段。','Find the common domain, use one logarithmic variable and split by signs.']
  ],[
   ['既然 $x^2$ 对非零实数为正，两处对数就都允许负的 $x$。','Since $x^2$ is positive for nonzero inputs, allow negative values of $x$ in both logarithms.','还要检查 $10x$。若 $x=-1$，右边的对数有定义，左边却没有。','The argument $10x$ matters too. At $x=-1$ only the logarithm on the right exists.'],
   ['把 $\\lg(10x)$ 作为十倍的 $\\lg x$，再对两边分段。','Read $\\lg(10x)$ as ten times $\\lg x$ before splitting into cases.','取 $x=1$，前者为 1，后者为 0。乘积的对数应化成对数之和。','At $x=1$ the two values are 1 and 0. A product inside a logarithm gives a sum of logarithms.'],
   ['用 $x>0$ 保证两个对数均为正，直接去掉绝对值。','Remove both absolute values because positive arguments give positive logarithms.','取 $x=1/100$，两个真数都在 0 和 1 之间，对数都是负数。','At $x=1/100$ both arguments lie between zero and one. Both logarithms are negative.'],
   ['将 $\\lg(x^2)$ 改写成 $(\\lg x)^2$，转为二次方程。','Rewrite $\\lg(x^2)$ as $(\\lg x)^2$ to get a quadratic.','取 $x=10$，左式为 2，右式为 1。指数会变成倍数。','At $x=10$ the two expressions give 2 and 1. The exponent becomes a multiplier.']
  ]);
  both((v,t)=>{
   v.text=t('解方程 $|\\lg(10x)|=|\\lg(x^2)|-1$，其中 $\\lg$ 表示常用对数。','Solve $|\\lg(10x)|=|\\lg(x^2)|-1$, where $\\lg$ denotes the base-10 logarithm.');
   const [a,b]=v.routes;
   a.steps[2].ask=t('令 $t=\\lg x$。当 $t\\ge0$ 时，$t+1=$【1】。当 $-1\\le t<0$ 时，$t+1=$【2】，解得 $t=$【3】。任选一处正确补全。','Put $t=\\lg x$. For $t\\ge0$, $t+1=$[1]. For $-1\\le t<0$, $t+1=$[2], giving $t=$[3]. Fill any one gap correctly.');
   b.steps[0].ask=t('令 $t=\\lg x$。当 $t\\ge0$ 时，【1】$=2t-1$。当 $-1\\le t<0$ 时，$t+1=-2t-1$，所以 $t$【2】。当 $t<-1$ 时，【3】$=-2t-1$。任选一处正确补全。','Put $t=\\lg x$. For $t\\ge0$, [1]$=2t-1$. For $-1\\le t<0$, $t+1=-2t-1$, so $t$[2]. For $t<-1$, [3]$=-2t-1$. Fill any one gap correctly.');
   a.steps[2].why=b.steps[0].why=t('当 $t\\ge0$ 时解得 $t=2$，当 $-1\\le t<0$ 时解得 $t=-2/3$。当 $t<-1$ 时只会算出区间外的 $t=0$。所以 $x=100$ 或 $x=10^{-2/3}$。','For $t\\ge0$ we get $t=2$. For $-1\\le t<0$ we get $t=-2/3$. The last case $t<-1$ gives $t=0$ outside its interval. Thus $x=100$ or $x=10^{-2/3}$.');
  });break;

 case '9e7a0abd0cc59eb7e5':
  plans([
   ['先用整数平移和反射缩小区间，再比较两种距离谁更小。','Use integer shifts and reflection to reduce the interval, then compare the two distances.'],
   ['考察半整数处两种距离的变化，按参数的奇偶性分别讨论。','Inspect both distances at half-integers and split by the parity of the parameter.'],
   ['在约化的区间上找两种距离相等的候选点，再验证它两侧的上界。','Look for equal distances on a reduced interval and check upper bounds on either side.']
  ],[
   ['把到最近整数的距离替换成小数部分，在一个周期上比较。','Use the fractional part as distance to the nearest integer over one period.','取 $x=3/4$，最近整数为 1，距离是 $1/4$，小数部分却是 $3/4$。','For $x=3/4$ the closest integer is 1. The distance is $1/4$ but the fractional part is $3/4$.'],
   ['把 $a$ 提到距离符号外，使用 $\\lVert ax\\rVert=a\\lVert x\\rVert$。','Factor out $a$ using $\\lVert ax\\rVert=a\\lVert x\\rVert$.','令 $a=2,x=1/2$，左边为 0，右边为 1。放大后最近整数可能改变。','At $a=2,x=1/2$ the two sides are zero and one. Scaling can change the nearest integer.'],
   ['分别最大化两个距离，取这两个最大值之中的较小者作为答案。','Maximize the distances separately and use the smaller maximum as the answer.','当 $a=2$ 时，一个距离在半整数处达到最大，另一个在这些点等于 0。两个最大值不能同时达到。','For $a=2$ one distance peaks at half-integers, where the other vanishes. Their maxima cannot coincide.'],
   ['既然 $\\lVert ax\\rVert$ 有周期 $1/a$，就让整个函数沿用这个周期。','Use the period $1/a$ of the second distance as a period of the whole function.','取 $a=2$，$f(1/10)=1/10$，而 $f(3/5)=1/5$。两输入恰相差半个单位。','For $a=2$, $f(1/10)=1/10$ but $f(3/5)=1/5$. The inputs differ by one half.'],
   ['用 $x$ 到整数的距离随 $x$ 在首个半周期递增，推出 $f$ 也递增。','Since the first distance increases on the first half-period, infer the same for $f$.','取 $a=2$，从 $x=1/4$ 到 $x=1/2$，函数值从 $1/4$ 降到 0。','For $a=2$ the value falls from $1/4$ to zero between $x=1/4$ and $x=1/2$.'],
   ['固定 $x$ 后，按 $a$ 的大小排列 $\\lVert ax\\rVert$，假定它随 $a$ 递增。','Fix $x$ and order the second distance by increasing values of $a$.','取 $x=1/3$，当 $a$ 从 2 变为 3 时，距离从 $1/3$ 降为 0。','With $x=1/3$ the distance falls from $1/3$ to zero as $a$ goes from 2 to 3.']
  ]);
  both((v,t)=>{
   for(const [j,r]of v.routes.entries()){
    const a=r.steps[0];
    a.ask=j===0?t('整数平移不影响 $f$。要把一个周期缩到 $[0,1/2]$，需要检验哪条反射关系？$f(-x)$【1】。','Integer shifts leave $f$ unchanged. Which reflection rule reduces a period to $[0,1/2]$? Complete $f(-x)$[1].'):t('已知 1 为周期。请补全反射关系【1】$f(x)$。','Given period 1, complete the reflection identity [1]$f(x)$.');
    a.why=t('取相反数或平移整数都不改变到最近整数的距离。由于 $a$ 是整数，两项都具有这两种对称性，故 $f(-x)=f(x)$，只需讨论 $[0,1/2]$。','Negation and integer shifts preserve distance to the nearest integer. Since $a$ is an integer, both distances have both symmetries. Thus $f(-x)=f(x)$ and it suffices to study $[0,1/2]$.');
   }
   v.routes[0].steps[1].ask=t('若 $a$ 为奇数，取 $x=1/2$。此时 $\\lVert ax\\rVert$ 等于多少？','For odd $a$, take $x=1/2$. What is $\\lVert ax\\rVert$?');
   v.routes[1].steps[1].ask=t('若 $a$ 为奇数，取 $x=1/2$，则 $\\lVert x\\rVert$【1】。若 $a=2h$，取 $r=a/[2(a+1)]$，则【2】$h-r$。任选一处正确补全。','For odd $a$ and $x=1/2$, we have $\\lVert x\\rVert$[1]. For $a=2h$ and $r=a/[2(a+1)]$, we get [2]$h-r$. Fill either gap correctly.');
  });break;
 case '08ef654bd2db5e537c':
  plans([
   ['比较两点间的直接距离与绕过首尾两端的距离，选短的一条估计。','Compare the direct distance with the route via the endpoints and use the shorter path.'],
   ['在函数值之差中插入两个相等的端点值，再用三角不等式。','Insert the equal endpoint values in the difference and apply the triangle inequality.'],
   ['分开讨论两点靠近和相距较远的情况，再核查恰好落在端点的情形。','Separate nearby and distant inputs, then check the endpoint cases.']
  ],[
   ['利用 $f(0)=f(1)$，推断 $f$ 在整个区间内都是常值函数。','Conclude that $f$ is constant throughout the interval because $f(0)=f(1)$.','函数 $f(t)=\\min(t,1-t)/2$ 两端值相同，满足题中的严格缩距，却在中点取正值。','The function $f(t)=\\min(t,1-t)/2$ has equal endpoint values and contracts distances strictly, yet is positive at the midpoint.'],
   ['由任意不同点的函数值距离严格缩短，推断函数是单射。','Infer injectivity because distances between distinct inputs strictly decrease.','题设已经给出 $f(0)=f(1)$，两个输入不同。','The hypothesis itself gives $f(0)=f(1)$ for distinct inputs.'],
   ['把点与本身代入严格不等式，照此估计两个相同输入的情形。','Apply the strict inequality to an input paired with itself.','题设要求输入不同。同一点代入会写出 $0<0$。','Distinct inputs are required. Using one input twice would give $0<0$.'],
   ['对所有 $x\\in[0,1]$ 一律采用 $|f(x)-f(0)|<x$。','Use $|f(x)-f(0)|<x$ for every $x$ in the closed interval.','当 $x=0$ 时两边都为 0，必须单独处理端点。','At $x=0$ both sides vanish. Treat the endpoint separately.'],
   ['用两端函数值相等推出函数图像关于直线 $x=1/2$ 对称。','Infer reflection symmetry about $x=1/2$ from the equality at the endpoints.','取 $f(t)=\\min(t/2,(1-t)/3)$。两段斜率的绝对值都小于 1，端点值都为零，但 $f(1/4)=1/8$，$f(3/4)=1/12$。','Take $f(t)=\\min(t/2,(1-t)/3)$. Both slopes have magnitude below one and the endpoints agree, but $f(1/4)=1/8$ and $f(3/4)=1/12$.'],
   ['从严格缩距推出函数在每一点都可导，再对整段使用中值定理。','Infer differentiability everywhere from strict contraction and apply the mean value theorem.','函数 $f(t)=\\min(t,1-t)/2$ 满足题设，却在 $1/2$ 处有折点。','The function $f(t)=\\min(t,1-t)/2$ satisfies both conditions but has a corner at $1/2$.']
  ]);break;

 case 'd4cde5be16001be11c':
  plans([
   ['按递增顺序染色，先看第八个红数和第九个蓝数哪一个更早出现。','Read the coloring in increasing order. Compare the arrival of the eighth red number with that of the ninth blue one.'],
   ['先试把较小的数集中涂成一种颜色，再调换最小的数，检查两种禁配。','Try giving an initial block one color, switch its smallest entry and check both forbidden patterns.'],
   ['比较同色最小若干项的和与最大项，用逃避禁配的条件限制另一色。','Compare the sum of the smallest entries of one color with its largest entry to constrain the other color.']
  ],[
   ['抽样几种着色，若每种都满足，就据此判定全部着色均满足。','Sample some colorings and infer the claim for every coloring if each sample succeeds.','取 $k=40$。全红时 $1+\\cdots+8<40$，全蓝时最小九项之和为 45，无法小于任一蓝数。换色可能改变结论。','For $k=40$ an all-red coloring works since $1+\\cdots+8<40$. With all blue, the least possible sum of nine entries is 45, so the claim fails.'],
   ['把不等号换成小于或等于，再用同一个阈值判断原题。','Replace each strict inequality by a weak one and keep the same test.','取 $k=36$ 且全红。前八项之和恰为 36，弱不等式成立，原来的严格不等式却不成立。','When $k=36$ and all numbers are red, the eight smallest sum to 36. The weak test passes while the strict test fails.'],
   ['只比较红数与蓝数的个数，认为数目相同的着色结果相同。','Decide the outcome using the two color counts alone, independent of which numbers have each color.','取 $k=40$。若红数为 1 到 8 及 40，红色禁配出现。若九个红数换为 32 到 40，则红色禁配不可能，蓝色前九项之和为 45，也不可能。','For $k=40$, make 1 through 8 and 40 red to get the red pattern. Instead make 32 through 40 red. The red sum is too large, and the nine smallest blue numbers sum to 45.'],
   ['把某色最小项重复使用，代替计算互异的最小若干项之和。','Repeat the smallest entry of one color when computing its minimum sum.','全红时最小的八个互异红数是 1 到 8，它们的和为 36，不能把八个 1 当作这八项。','With all numbers red, the least eight distinct entries are 1 through 8 and sum to 36. Eight copies of 1 are not allowed.'],
   ['若某个红数不超过前八个红数之和，就把所有更大的数都涂蓝。','As soon as one red entry lies below the sum of the first eight red entries, force every later entry to be blue.','1 到 9 全红仍没有禁配，因为 $1+\\cdots+8=36>9$。只有严格超过该和的后续数才被迫换色。','All numbers from 1 through 9 may be red since $1+\\cdots+8=36>9$. Only numbers strictly exceeding the sum force the other color.'],
   ['交换红蓝两色即可保持结论，因此只需考虑先出现八个红数的情形。','Interchange red and blue to preserve the property and study only the case of eight reds first.','两色要求的项数不同。1 到 40 全红时有禁配，全部换成蓝色后没有。','The two required counts differ. All red on 1 through 40 yields a forbidden pattern, whereas all blue does not.']
  ]);
  both((v,t)=>{
   v.text=v.text.replace('随机染成红色或蓝色','任意染成红色或蓝色');
   const ctx=t('反设两种禁配都没有。若已有八个红数，记最小八个红数的和为 $R$，则大于 $R$ 的数不能染红。同理，记最小九个蓝数的和为 $B$，大于 $B$ 的数不能染蓝。按从小到大的顺序，比较第八个红数与第九个蓝数的出现时间。','Suppose neither pattern occurs. Once eight red numbers appear, let $R$ be the sum of the eight smallest. No number larger than $R$ can be red. Similarly, let $B$ be the sum of the nine smallest blue numbers once they appear. No number larger than $B$ can be blue. Compare the positions of the eighth red and ninth blue numbers.');
   for(const r of v.routes){
    const s=r.steps[1];
    if(!s.setup?.includes(ctx))s.setup=ctx+(s.setup?'\n'+s.setup:'');
    const z=r.steps.at(-1),conclusion=t('两种先后次序都不允许给 408 染色。另一方面，令 1 及 55 到 407 为红色，2 到 54 为蓝色。最小八个红数的和为 407，最小九个蓝数的和为 54，恰能避开两种严格不等式。故最小值为 408。','In either order there is no permissible color for 408. Conversely, color 1 and 55 through 407 red, and 2 through 54 blue. The smallest eight reds sum to 407 and the smallest nine blues to 54, avoiding both strict inequalities. Thus the minimum is 408.');
    if(!z.why.includes(conclusion))z.why+='\n'+conclusion;
   }
  });break;
 }
 return c;
};
})();

