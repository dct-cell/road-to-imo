/* Reviewed bilingual openings. Preserve choice indices and authored routes. */
const improveBank=(()=>{
const fixesByID={
  '247ae8b340cd99652a':[
    ['Find all finite non-negative real number sets $A$ such that - $A$ has at least $4$ elements - for any two distinct $a,b,c,d\\in A$, we have $ab+cd\\in A$.','Find all finite sets $A$ of nonnegative real numbers with at least four elements such that $ab+cd\\in A$ for any four pairwise distinct $a,b,c,d\\in A$.'],
    ['take A consisting of a pair with the smallest difference u<v','choose two elements u<v of A with the smallest possible difference'],
    ['two distinct positive elements u<v≤1 of t can be chosen','we can choose two positive elements u<v≤1 of A that are both different from t']
  ],
  'ef4bfb9afda62de9d5':[['there exist two distinct real numbers $x,y,z$','there exist three pairwise distinct real numbers $x,y,z$']],
  '22385de01ae3b291e8':[['Two distinct positive integers $a,b,c$','Three pairwise distinct positive integers $a,b,c$'],['$$ prove $(b-c)^2','$$ Prove that $(b-c)^2']],
  '58c7633b6de15d361f':[
    ['Does there exist $8$ pairwise distinct integers','Do there exist eight pairwise distinct integers'],
    ['Suppose there exists. Counting with multiplicity, the 8 roots of the quartic are exactly two distinct a,b,c,d,e,f,g,h, so no root coincides.','Suppose such integers exist. The four quadratic equations have eight roots in total, counted with multiplicity. These roots are the eight pairwise distinct integers a,b,c,d,e,f,g,h.'],
    ['The product of integers is 1 forces a,c,e,g to be entirely contained in {−1,1}','Since their product is 1, each of a,c,e,g must be either −1 or 1'],
    ['Either 0 or no 0 has been exhausted, so there is no sought 8 integers.','Both cases lead to a contradiction. No such eight integers exist.']
  ],
  'a590a0cb41ea9a3d6b':[
    ['Does not exist. Suppose there exist two distinct integers x,y,z,w satisfying the original expression.','No. Suppose four pairwise distinct integers x,y,z,w satisfy the equation.'],
    ['Suppose there exist two distinct integers x,y,z,w satisfying the original expression.','Suppose four pairwise distinct integers x,y,z,w satisfy the equation.'],
    ['Among the last three terms are squares of positive integers, therefore each term is at least 1.','Each of the last three squares is at least 1 because the integers are pairwise distinct.'],
    ['so they must be exactly 0, 1, 4.','so each is either 0, 1 or 4.'],
    ['that is x=w=0, to be pairwise distinct, a contradiction.','hence x=w=0. This contradicts the assumption that x and w are distinct.']
  ],
  '4643d2b60e04833b3b':[
    ['Take a vertex n of degree v, whose neighbor set S contains n vertices, and moreover S is an independent set, otherwise it would form a triangle with v.','Take a vertex $v$ of degree $n$ and let $S$ be its set of neighbors. No two vertices of $S$ are adjacent, since they would form a triangle with $v$.'],
    ['S have at most $300-n$ degree each.', 'each vertex in $S$ has degree at most $300-n$.'],
    ['so 1 appears in each degree at most 200, the maximum degree is 200','Every degree from 1 to 200 occurs, and the maximum degree is 200'],
    ['Bounds are consistent.', 'This construction attains the upper bound.']
  ],
  '5f0e7adddc7eae574c':[['The product of three positive integers','The product of the three positive terms']],
  '8c12ec52e156e364e7':[],
  '9c0c6faa28e700c42e':[],
  '5c550fce821c5d05e8':[]
};
const powerID=['280eae8a1ce1b36174','21afa3ed81ec58671a','67d2acc18b97e7e774','0100131e0b522753d5'];
const ids=[...Object.keys(fixesByID),...powerID];
const demo={
 '9c0c6faa28e700c42e':[
  ['从 $1,2,3,5,\\ldots$ 中每次减去不超过余数的最大项，研究选出的下标。','Starting with $1,2,3,5,\\ldots$, repeatedly subtract the largest term that fits and study the selected indices.'],
  ['把正整数表示成若干个下标互不相邻的斐波那契数之和，研究所有下标同时平移后的和。','Express integers as sums of nonconsecutive Fibonacci terms and study what happens when all indices shift together.'],
  ['用 $1,2,3,5,\\ldots$ 中下标互不相邻的项表示正整数，比较两种表示中最大的不同下标。','Represent integers by nonconsecutive terms of $1,2,3,5,\\ldots$ and compare the largest index where two representations differ.'],
  ['从每个正整数 $k$ 出发，用 $k,2k$ 作首两项，这些数列自动互不相交。','For each positive integer $k$, use $k,2k$ as the first terms. All these sequences are disjoint.','从 1 出发的第二项和从 2 出发的第一项都是 2。','The sequence starting at 1 has second term 2, which starts the sequence for 2.'],
  ['把每一个数按 $1,2,3,5,\\ldots$ 中互不相同的项拆分，仅凭各项不同就保证表示唯一。','Use distinct terms from $1,2,3,5,\\ldots$. Distinctness alone ensures that each sum has a unique representation.','3 既可以单独取，也可以写成 $1+2$。','We can take 3 alone or write it as $1+2$.'],
  ['将 $1,2,3,5,\\ldots$ 从每个位置起的无穷尾段各列一行，认为它们构成划分。','List every infinite tail of $1,2,3,5,\\ldots$ as a separate row and take these rows as a partition.','任意两个尾段都有无穷多个共同项。','Every two tails share infinitely many terms.'],
  ['把正整数按奇偶性分组，要求一条数列中的各项全为奇数或全为偶数。','Group integers by parity and require every row to consist entirely of odd numbers or entirely of even numbers.','任何两个奇数相加得到偶数，全奇数的行无法继续。','The sum of two odd numbers is even, so an all-odd row cannot continue.'],
  ['用 $1,2,3,5,\\ldots$ 的不同项求和，把每一组下标都作为单独一行的起点，再把下标一起右移。','Use every possible set of distinct indices in $1,2,3,5,\\ldots$ to start a new row and then shift all its indices to the right.','单元素下标集 $\\{1\\}$ 右移一步得到 $\\{2\\}$，对应的两行有共同项。','The singleton $\\{1\\}$ shifts to $\\{2\\}$, so the corresponding rows overlap.'],
  ['从每个正整数 $k$ 开始，用 $k,k+1$ 作首两项，认为不同首项足以保证各行不相交。','Start a row with $k,k+1$ for each positive integer $k$. Different first terms guarantee disjoint rows.','第 $k$ 行第二项和第 $k+1$ 行第一项相同。','The second term in row $k$ starts row $k+1$.']
 ],
 '5c550fce821c5d05e8':[
  ['固定同一个 $y$，比较 $f(x)=f(z)$ 时原式的两次代入，研究单射性。','Fix $y$ and compare two instances of the equation under the assumption $f(x)=f(z)$ to test injectivity.'],
  ['把原式看作以 $f(x)$ 为步长的平移公式，用两个不同的步长展开同一个函数值。','Interpret the equation as a shift by $f(x)$ and use two different shifts to expand the same function value.'],
  ['取 $x\\ne z$，交换 $f(x),f(z)$ 的平移次序，尝试消去 $f(y+f(x)+f(z))$。','Take $x\\ne z$ and interchange the shifts $f(x)$ and $f(z)$ to eliminate $f(y+f(x)+f(z))$.'],
  ['在原式中令 $y=0$，用 $f(f(x))$ 表示 $f(x)$。','Substitute $y=0$ into the equation to relate $f(f(x))$ to $f(x)$.','$y$ 必须是正实数，原式也没有给出 $f(0)$。','The variable $y$ must be positive. The domain excludes zero.'],
  ['取 $y=-f(x)$，将左边变成 $f(0)$ 后比较不同的 $x$。','Set $y=-f(x)$ to reduce the left side to $f(0)$ and compare different values of $x$.','因为 $f(x)>0$，所取的 $y$ 为负，不在定义域内。','Since $f(x)>0$, this choice makes $y$ negative and outside the domain.'],
  ['由 $f$ 只取正值，直接选取 $x$ 满足 $f(x)=1$，把平移步长固定为 1。','Since the function takes positive values, choose $x$ with $f(x)=1$ to obtain a unit shift.','函数取正值不能保证它取到每一个正实数。','A positive-valued function need not attain every positive number.'],
  ['把 $f(f(x)+y)$ 拆成 $f(f(x))+f(y)$，再分离 $x,y$。','Split $f(f(x)+y)$ into $f(f(x))+f(y)$ to separate the variables.','题设没有给出可加性，必须先证明这种拆法。','Additivity is not assumed and would need proof.'],
  ['由 $f$ 取正值推出它严格递增，再比较 $f(f(x)+y)$ 和 $f(y)$。','Infer that $f$ is strictly increasing from positivity and compare $f(f(x)+y)$ with $f(y)$.','取正值的函数也可能递减，例如 $1/x$。','A positive function can be decreasing, as $1/x$ shows.'],
  ['把 $f$ 看作连续函数，令 $y$ 趋于零，把左边替换成 $f(f(x))$。','Treat $f$ as continuous, let $y$ approach zero and replace the left side by $f(f(x))$.','题设没有连续性，不能直接把极限移入函数。','Continuity has not been established. Passing the limit through the function needs justification.']
 ],
 '5f0e7adddc7eae574c':[
  ['把三个正项相乘，看积是否固定，再用均值不等式。','Multiply the three positive terms and check whether the product is constant before applying AM–GM.'],
  ['分别让三项趋近于零，就能让它们的和趋近于零。','Make each term approach zero separately and conclude that the sum can approach zero.','要让前两项同时趋近于零，$x,y$ 都须趋于无穷，此时 $xy$ 也趋于无穷。','Making both fractions approach zero forces both $x$ and $y$ to grow without bound. Then so does $xy$.'],
  ['先对两项分式取平均，认定两项相等时原式必取最小值。','Apply AM–GM to the fractions and conclude that their equality alone minimizes the sum.','两项分式相等只确定了 $x,y$ 的比例，同时放大两数仍会改变 $xy$。','Equal fractions fix only the ratio of $x$ to $y$. Scaling both variables still changes $xy$.'],
  ['令 $x=y$，用原式交换两个变量后不变来说明这样取不失一般性。','Set $x=y$ on the grounds that swapping the variables leaves the expression unchanged.','两项分式的分子不同，交换 $x,y$ 一般会改变原式。','The two numerators differ, so swapping the variables can change the sum.'],
  ['去掉正项 $xy$，把剩余两项之和的下确界当作原式的最小值。','Drop $xy$ and take the infimum of the remaining two terms as the original minimum.','去掉正项只能给出下界，还要证明三项之和能达到这个值。','Dropping a positive term gives a lower bound. We still need to show that the original sum attains it.']
 ],
 '8c12ec52e156e364e7':[
  ['把左边的两项写成两个一次式的平方，再核对右边的交叉项。','Write the two terms on the left as squares of linear expressions and check the cross term on the right.'],
  ['把等式两边移到同一边，整理成一个一次式的完全平方。','Move all terms to one side and look for the square of a linear expression.'],
  ['给平方和开方时，直接写成两个一次式绝对值的和。','Take the square root of the sum of squares by adding the absolute values of the two expressions.','两数都取 1 时，平方和的平方根是 $\\sqrt2$，绝对值之和是 2。','For two ones, the square root of the sum of squares is $\\sqrt2$, whereas the absolute values sum to 2.'],
  ['左边两项非负，因此等式成立时它们必须同时为零。','Both terms on the left are nonnegative, so they must both vanish whenever the equation holds.','右边的乘积可能为正，不能先把它当作零。','The product on the right can be positive. Nothing forces it to vanish.'],
  ['把 $157-77x$ 换成 $77x-157$ 时，连平方项前的符号也取反。','Reverse the sign of the first squared term when replacing $157-77x$ by $77x-157$.','一次式变号后平方不变。','Negating a linear expression leaves its square unchanged.'],
  ['把两边展开，因两项都是平方，就把二次项全部约掉。','Expand both sides and cancel all quadratic terms because the two terms on the left are squares.','两边的二次项系数之差为 $(1001-1000)^2=1$。','The leading coefficients differ by $(1001-1000)^2=1$.'],
  ['移项后分别令两个平方项与整个乘积相等，再联立求解。','Set each square equal to the whole product and solve the two equations together.','等式给出的是两个平方项之和，不能据此给每一项都赋同一个总值。','The product equals the sum of the squares. Each square need not equal the total.'],
  ['只要两个一次式同号，左边平方和就等于右边的乘积。','The sum of squares equals the product on the right whenever the two linear expressions have the same sign.','同号只说明乘积为正。两个正数 1 和 2 的平方和为 5，乘积的两倍是 4。','A common sign gives a positive product. The numbers 1 and 2 have sum of squares 5 and twice their product is 4.']
 ],
 '4643d2b60e04833b3b':[
  ['选一个认识人数最多的选手，把他认识的人分成一组，研究这组里能出现哪些度数。','Choose a contestant with the most acquaintances. Group that contestant’s neighbors and bound their degrees.'],
  ['先数出哪些较大的度必须由邻点集以外的顶点承担，再尝试用二部图达到上界。','Count the large degrees that must occur outside the neighborhood of a vertex of maximum degree, then try a bipartite construction.'],
  ['把不含三角形的条件换成二部图条件，再对两个部分分别计数。','Replace the triangle-free condition by bipartiteness and count the vertices on each side.','五边形没有三角形，却不能分成两个独立集。','A five-cycle contains no triangle but is not bipartite.'],
  ['把每个要求出现的度都记一次，将其和当作全图的度数之和。','Add each required degree once and take that sum to be the total degree of the graph.','同一种度可以由多个顶点承担，题设只要求至少出现一次。','Several vertices may have the same degree. Each required degree must occur at least once.'],
  ['一个选手的熟人互不认识，由此可知这位选手的每个熟人都只有他这一个熟人。','A contestant’s neighbors do not know each other, so each must know only that contestant.','熟人还可以认识邻点集以外的人。四边形就是例子。','A neighbor may know people outside the neighborhood, as in a four-cycle.'],
  ['要求的度成连续整数，所以任选两个度不同的顶点都必定相邻。','Since the required degrees are consecutive, any two vertices with different degrees must be adjacent.','在四个顶点组成的路径中，两个不相邻的顶点可以分别有度 1 和 2。','A four-vertex path contains nonadjacent vertices of degrees 1 and 2.'],
  ['从图中删去一个顶点，其余所有顶点的度都会减一。','Delete a vertex and decrease every remaining degree by one.','只有被删顶点的邻点才失去一条边。','Only neighbors of the deleted vertex lose an edge.'],
  ['把全图度数之和等同于边数，用所需的不同度估计边数。','Equate the sum of all degrees to the number of edges and compare it with the required degrees.','每条边有两个端点，度数之和等于边数的两倍。','Each edge contributes at both endpoints. The degree sum is twice the number of edges.']
 ]
};
function candidateFix(card){
 if(!ids.includes(card.id))return card;
 const id=card.id;
 function walk(v){
  if(typeof v==='string'){
   for(const [a,b] of fixesByID[id]||[])v=v.replaceAll(a,b);
   if(powerID.includes(id))v=v.replace(/\$[^$]+\$/g,t=>t.replace(/\^\(([^()]*)\)/g,'^{$1}').replace(/\^(10|11|12)(?!\d)/g,'^{$1}'));
   return v;
  }
  if(Array.isArray(v))return v.map(walk);
  if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,walk(x)]));
  return v
 }
 const c=walk(card);
 if(demo[id]){
  const rows=[...c.open.valid,...c.open.dead];
  c.open.reviewed=true;
  if(rows.length!==demo[id].length)return card;
  for(const [k,row]of rows.entries()){
   const [zh,en,z,e]=demo[id][k];
   row.zh=zh;row.en=en;
   if(z)row.why={zh:z,en:e}
  }
 }
 if(id==='4643d2b60e04833b3b'){
  for(const l of ['zh','en'])for(const r of c[l].routes)for(const s of r.steps)for(const key of ['ask','setup'])if(s[key])s[key]=s[key].replace('最大值为 $\\boxed{200}$。','').replace('The maximum value is $\\boxed{200}$. ','');
 }
 if(id==='9c0c6faa28e700c42e'){
  for(const l of ['zh','en'])for(const r of c[l].routes)for(const s of r.steps)for(const key of ['ask','setup'])if(s[key])s[key]=s[key].replace(/^可以。\s*/,'').replace(/^Yes\.\s*/,'');
 }
 if(id==='5f0e7adddc7eae574c'){
  const opts=['$u+v+w\\le3\\sqrt[3]{uvw}$','$u+v+w\\ge3\\sqrt[3]{uvw}$','$(u+v+w)^3\\ge27uvw$','$u+v+w\\ge4\\sqrt[3]{uvw}$','$uvw\\le(u+v+w)^3/36$','$\\frac{u+v+w}{3}\\ge\\sqrt[3]{uvw}$'];
  for(const l of ['zh','en']){
   const s=c[l].routes[0].steps[0];
   s.ask=l==='zh'?'若 $u,v,w>0$，下面哪条不等式恒成立？':'For all $u,v,w>0$, which inequality must hold?';
   s.options=opts.slice();
   s.why=l==='zh'?'由三元均值不等式，三数的算术平均数不小于几何平均数。等号成立当且仅当 $u=v=w$。':'By AM–GM, the arithmetic mean of three positive numbers is at least their geometric mean. Equality holds exactly when $u=v=w$.';
   for(const r of c[l].routes)r.steps.at(-1).why=l==='zh'?'由三元均值不等式，三项之和至少为 $3\\sqrt[3]{16\\cdot108}=36$。取 $x=4/3,\\ y=9$ 时三项均为 12，故最小值为 36。':'By AM–GM the sum is at least $3\\sqrt[3]{16\\cdot108}=36$. At $x=4/3$ and $y=9$, all three terms equal 12. The minimum is therefore 36.';
  }
 }
 return c
}
const lessons={
"mod":{
valid:[
["把两个整数放在同一模数下比较，检验它们的差。","Test whether the difference of the two integers is divisible by the chosen modulus."],
["选一个能简化系数的模数，用同余的代表元替换各项。","Choose a modulus that simplifies the coefficients and reduce each term."],
["把整数条件化为余数限制，逐类检查可行性。","Work out the allowed residues and test each against all conditions."],
["先试较小的模数，跟踪加减乘对余数的影响。","Start with small moduli and track residues through sums, differences and products."]],
dead:[
["约去同余式两边相同的非零因子，保留原模数。","Cancel any common nonzero factor in a congruence and keep the modulus.","模 6 时 2 和 8 同余，除以 2 后 1 和 4 不同余。要先检查互素性。","Modulo 6, 2 and 8 agree but 1 and 4 do not. Check coprimality before cancelling."],
["对幂取模时，底数与指数都按同一个模数化简。","Reduce both base and exponent modulo the same number in every power.","模 5 时，2 的 6 次方余 4，2 的 1 次方余 2。指数要看幂的周期。","Modulo 5, the sixth power of 2 leaves 4 but the first leaves 2. Check the cycle of powers."],
["把平方同余的两个整数归入同一个余数类。","Put two integers in the same residue class whenever their squares agree.","模 5 时，2 和 3 的平方都余 4，但它们本身不同余。","The squares of 2 and 3 agree modulo 5, but 2 and 3 differ."],
["合并两个同余条件，用模数之积作最小公共周期。","Use the product of two moduli as the least common period of their congruences.","模 4 与模 6 的最小共同周期为 12。应取最小公倍数。","Moduli 4 and 6 have least common period 12. Use the least common multiple."],
["按余数大小排列原数，余数较大的数排在后面。","Order the original integers by residue, putting larger residues last.","模 5 时 4 的余数比 6 的大，4 却较小。","Modulo 5, 4 has a larger remainder than 6 although 4 is smaller."],
["把两个整数的同余关系推广到所有更大的模数。","Extend a congruence between two integers to every larger modulus.","1 和 5 模 4 同余，模 6 不同余。","The integers 1 and 5 agree modulo 4 but differ modulo 6."],
["用两个余数之差的绝对值作为差的非负余数。","Use the absolute difference of the residues as the nonnegative residue of a difference.","模 5 时 1 减 3 余 3，绝对差却是 2。","Modulo 5, subtracting 3 from 1 gives 3, whereas the absolute difference is 2."]]},
"div":{
valid:[
["把整除关系写成含整数倍数的等式，比较两边的大小。","Rewrite divisibility using an integer multiplier and compare the two sides."],
["有几个量都能被同一整数整除时，考察它们的和与差。","When quantities share a divisor, examine their sums and differences."],
["检查每个公因数还必须整除哪些整数线性组合。","Track which integer linear combinations each common divisor must divide."],
["先列出所需的整除关系，再核对约分需要的互素条件。","List the required divisibilities and check coprimality before cancelling."]],
dead:[
["若两个正整数都整除同一个数，就用它们的乘积作这个数的约数。","Combine two divisors of a number by taking their product as another divisor.","4 和 6 都整除 12，乘积 24 却不整除 12。","Both 4 and 6 divide 12 but their product 24 does not."],
["把一个乘积的每个正约数归给其中一个因子作约数。","Assign every divisor of a product to one factor as its divisor.","6 整除 2 与 3 的乘积，却不整除其中任何一个。","Six divides the product of 2 and 3 but divides neither factor."],
["若一个数整除两个整数的和，对两个加数分别使用同一整除条件。","Carry the divisibility of a sum over to each summand separately.","5 整除 2 与 3 的和，但两个加数都不能被 5 整除。","Five divides the sum of 2 and 3 but neither summand."],
["根据相邻整数互素，把连续正整数都当作两两互素。","Extend coprimality of neighbors to pairwise coprimality throughout a consecutive block.","2、3、4 连续，其中 2 和 4 有公因数 2。","The consecutive block 2, 3, 4 contains two even numbers."],
["把平方数的每个正约数也列为它的正平方根的约数。","Include every positive divisor of a square among the divisors of its square root.","4 整除 6 的平方，但 4 不整除 6。","Four divides the square of 6 but does not divide 6."],
["若两个正整数有大于 1 的公因数，就让较小者整除较大者。","For positive integers sharing a factor above 1, take the smaller as a divisor of the larger.","6 和 10 的最大公因数是 2，但 6 不整除 10。","The greatest common divisor of 6 and 10 is 2, yet 6 does not divide 10."],
["将正约数个数作为随正整数大小严格增加的量。","Use the rule that larger positive integers have more divisors.","6 有四个正因数，7 只有两个。","Six has four positive divisors. Seven has only two."]]},
"prime":{
valid:[
["将非零整数的绝对值分解成素因数的乘积，逐个比较指数。","Factor the absolute values of nonzero integers into primes and compare exponents."],
["选一个素因子，研究它在各个因数中出现了多少次。","Choose a prime factor and track its multiplicity in each factor."],
["先分清哪些因子互素，再分配需要出现的各个素数幂。","Identify coprime factors before assigning the necessary prime powers."],
["单独检查素数 2，再看奇素数带来的限制。","Check the prime 2 separately, then examine the restrictions for odd primes."]],
dead:[
["把各个素因子的指数相加，再加 1 作为正约数个数。","Count positive divisors by summing the prime exponents and adding one.","6 的两个指数都是 1，这样只得到 3，但它有四个正因数。","The exponents of 6 are both 1. This gives 3 instead of its four divisors."],
["把 1 也作为素因子，按唯一分解比较它出现的次数。","Include 1 among the primes and compare its multiplicity by unique factorization.","1 不是素数。插入多少个因数 1 都不改变乘积。","One is not prime. Any number of factors equal to 1 can be inserted."],
["筛掉偶数和平方数，将剩下的大于 1 的整数归为素数。","Identify primes by removing even numbers and squares, then accepting the remaining integers above 1.","15 是奇数，也不是平方数，却等于 3 乘 5。","Fifteen is odd and is not a square, but it factors as 3 times 5."],
["相加各数中同一素因子的指数，作为它在和里的指数。","Add the exponents of a shared prime to find its exponent in a sum.","2 和 6 各含一个因子 2，和 8 却含有三个。","Both 2 and 6 contain one factor of 2. Their sum 8 has three."],
["由平方数中素因子的指数为偶数，推出每个因子都是平方数。","Since prime exponents in a square are even, take each factor to be a square.","36 可写成 3 与 12 的乘积，二者都不是平方数。","Thirty-six factors as 3 times 12. Neither factor is a square."],
["对每个素数，用十进制各位数字之和代替原数来检验整除。","Test every prime divisor on the decimal digit sum instead of the original integer.","14 能被 7 整除，数位和 5 却不能。","Seven divides 14 but not its digit sum 5."],
["枚举不同素数时，要求两者的差是偶数。","Filter pairs of distinct primes by requiring an even difference.","2 和 5 都是素数，差却是奇数。","Two and five are primes but their difference is odd."]]},
"parity":{
valid:[
["按奇偶分组，检查相加或相乘会怎样改变类别。","Separate odd and even cases and track the parity of sums and products."],
["先看除以 2 的余数，必要时再细分到模 4。","Test parity first, then work modulo 4 where needed."],
["把奇数写成两倍整数加一，偶数写成两倍整数。","Write an odd number as twice an integer plus one and an even one as twice an integer."]],
dead:[
["若整数之和为偶数，就把每个加数都列入偶数类。","Classify every summand as even when the total is even.","1 和 3 的和为偶数。只需奇数项的个数为偶数。","One plus three is even. An even number of odd summands suffices."],
["若两个整数的乘积为偶数，就把两个因数都写成 2 的倍数。","Write both factors as multiples of 2 whenever their product is even.","2 与 3 的乘积是偶数，3 却是奇数。","The product of 2 and 3 is even although 3 is odd."],
["把奇数的平方按除以 4 余 3 处理。","Assign every odd square the residue 3 modulo 4.","3 的平方为 9，除以 4 余 1。","The square of 3 is 9, which leaves 1 modulo 4."],
["两个整数同奇偶时，把它们的差作为 4 的倍数。","Treat the difference of two integers of the same parity as a multiple of 4.","3 和 5 都是奇数，差为 2。","The odd numbers 3 and 5 differ by 2."],
["看到两个整数互素，就将它们分成一奇一偶。","For coprime integers, assign odd parity to one and even parity to the other.","3 和 5 互素且同为奇数。","Three and five are both odd and coprime."],
["将偶数除以 2，再将所得的商归入奇数类。","Divide an even integer by 2 and classify the quotient as odd.","8 除以 2 等于 4，仍是偶数。","Eight divided by 2 is 4, still even."]]},
"digits":{
valid:[
["按位权展开，分清每一位的数字对总值的贡献。","Expand by place value and track the contribution of each digit."],
["从最低位入手，逐位记录可能出现的数字和进位。","Start at the least significant digit and record possible digits and carries."],
["用进制的幂分隔高位与低位，再核查首位限制。","Split the leading and trailing digits using powers of the base, then check leading digits."]],
dead:[
["拼接两段十进制数时，前一段乘 10 再加后一段。","Join two decimal blocks by multiplying the first by 10 and adding the second.","把 2 和 34 拼成 234 需要把 2 乘以 100。","Joining 2 and 34 gives 234. The first block must be multiplied by 100."],
["用各个加数的数位和相加，直接求出结果的数位和。","Add the digit sums of the addends to obtain the digit sum of the result.","9 加 1 得到 10，结果的数位和是 1。","Nine plus one is 10, whose digit sum is 1."],
["按位进行加法，各位独立取个位，拼接后得到原来的和。","Add digits independently, keeping only the units digit in each column to recover the sum.","18 加 15 等于 33，忽略进位会算成 23。","Adding 18 and 15 gives 33. Ignoring the carry gives 23."],
["按各位数字之和递增来给整数从小到大排序。","Order integers by increasing digit sum to compare their sizes.","19 的数位和大于 20 的数位和，19 却更小。","The digit sum of 19 exceeds that of 20, yet 19 is smaller."],
["调换十进制数的各位数字时，保持模 11 的余数不变。","Keep the residue modulo 11 unchanged when permuting decimal digits.","12 和 21 除以 11 的余数分别为 1 和 10。","The numbers 12 and 21 leave 1 and 10 modulo 11."],
["列举固定位数的正整数时，首位也允许填零。","Allow zero in the leading position when listing positive integers of fixed length.","03 表示整数 3，不是两位数。","Writing 03 still represents the one-digit integer 3."]]},
"floor":{
valid:[
["把整数部分和小数部分分开，标明每个区间能取哪一端。","Separate the integer and fractional parts and mark each endpoint carefully."],
["先找取整值跳变的位置，再分区间考察。","Find the jumps of the floor function and work interval by interval."],
["用取整的定义夹住原数，最后核查临界值。","Use the defining bounds of the floor and recheck all endpoints."]],
dead:[
["把和向下取整，同各自向下取整后相加视为同一运算。","Take the floor of a sum by adding the floors of its two terms.","两个 0.6 的和向下取整得 1，分别取整却都得 0。","Two copies of 0.6 sum to 1.2, with floor 1. Each separate floor is zero."],
["对负数向下取整时，去掉小数点后的数字。","Find the floor of a negative decimal by dropping its fractional digits.","负 1.2 的下取整是负 2。","The floor of negative 1.2 is negative 2."],
["把下取整相同的实数放在左开右闭的单位区间里。","Group reals with the same floor in an interval open on the left and closed on the right.","2 的下取整是 2，应当和 2.1 在同一段。","The floor of 2 is 2. It belongs with 2.1, not with 1.9."],
["让一个数和它的相反数的小数部分相加得到零。","Take the fractional parts of opposite numbers to sum to zero.","0.3 与负 0.3 的小数部分是 0.3 和 0.7。","The fractional parts of 0.3 and negative 0.3 are 0.3 and 0.7."],
["把正整数乘数提出下取整符号，保持数值不变。","Move a positive integer multiplier outside the floor without changing the value.","0.6 先乘 2 再取整得 1，先取整再乘 2 得 0。","Doubling 0.6 before taking the floor gives 1. Doubling its floor gives 0."],
["用两个整数部分的积代替乘积的下取整。","Replace the floor of a product by the product of the floors.","两个 1.5 相乘得 2.25，下取整是 2，整数部分相乘只得 1。","Two copies of 1.5 multiply to 2.25, with floor 2. Multiplying their floors gives 1."]]},
"eq":{
valid:[
["把未知量集中到一边，先看能否消去重复出现的项。","Collect unknowns on one side and look for terms that cancel."],
["先列出取值限制，化简后把候选逐一代回原条件。","Check any restrictions on the variables and substitute every candidate back."],
["把反复出现的式子记作一个整体，保留它的取值限制。","Give a recurring expression a single name and retain its domain restrictions."]],
dead:[
["把未知因子从等式两边约去，所得方程和原方程等价。","Cancel a common variable factor to get an equivalent equation.","从 $x^2=x$ 约去 $x$ 会漏掉零解。应先分出因子为零的情况。","Cancelling $x$ in $x^2=x$ loses the solution zero. Separate the zero case first."],
["先将等式两边平方，把平方后的每个解都收入原解集。","Square both sides and accept every solution of the squared equation.","将 $x=2$ 平方后多出 $x=-2$。要回代验根。","Squaring $x=2$ adds $x=-2$. Check the original equation."],
["若两个乘积相等，就把对应位置上的因子分别相等作为条件。","From equal products, equate the factors in matching positions.","$2\\cdot6=3\\cdot4$，对应因子不同。","In $2\\cdot6=3\\cdot4$ the corresponding factors differ."],
["看到两项相加为零，令这两项分别等于零再求解。","Set each summand equal to zero whenever two terms sum to zero.","1 和负 1 也能相加得到零。需要非负性之类的额外条件。","One and negative one sum to zero too. A sign restriction would be needed."],
["用两条等式的和替换这两条等式，保持解集不变。","Replace two equations by their sum alone and retain the same solution set.","由 $x=1,y=2$ 得 $x+y=3$，反过来 $x=2,y=1$ 也满足和式。","From $x=1,y=2$ we get $x+y=3$, but $x=2,y=1$ also satisfies the sum."],
["判断方程有多少个实根时，直接把化简后的多项式次数作为根数。","Count real solutions by taking the degree of the simplified polynomial as their number.","$x^2+1=0$ 是二次方程，却没有实根。","The quadratic $x^2+1=0$ has no real roots."]]},
"quadratic":{
valid:[
["先比较平方项和交叉项的系数，尝试配出一个完全平方。","Compare square and cross terms and try to complete a perfect square."],
["把二次式写成平方项加余项，再判断余项的符号。","Write the quadratic as a square plus a remainder and inspect its sign."],
["把二次项的系数单独提出，检查一次项能决定怎样的平方。","Factor out the quadratic coefficient and use the linear term to choose a square."]],
dead:[
["把两项之和的平方展开为这两项的平方和。","Expand the square of a sum as the sum of the two squares.","取两项都为 1，和的平方为 4，平方和只有 2。展开时还要加交叉项。","With two ones, the square of the sum is 4 but the sum of squares is 2. Include the cross term."],
["将两个实数的平方相等转写成这两个数相等。","Replace equality of two real squares by equality of their bases.","2 和负 2 的平方相等。还要考虑互为相反数。","The squares of 2 and negative 2 agree. Opposite signs are possible."],
["对实数的平方开算术平方根，得到原来的实数。","Take the principal square root of a real square to recover the original number.","负 3 的平方开算术平方根得 3，应取原数的绝对值。","The square of negative 3 has principal square root 3. Use the absolute value."],
["配方时将首项系数化成 1，用一次项的完整系数作平移量。","Normalize the leading coefficient to 1 and shift by the entire linear coefficient.","$x^2+4x$ 要写成 $(x+2)^2-4$，平移量取一次项系数的一半。","Write $x^2+4x$ as $(x+2)^2-4$. Use half the linear coefficient."],
["从平方项非负推断实系数二次式在实轴上总有最小值。","Use nonnegativity of squares to infer that every real quadratic has a minimum on the real line.","$-x^2$ 可以任意小。先看二次项系数的符号。","The expression $-x^2$ is unbounded below. Check the leading sign."],
["把两个数的平方差改写成这两个数之差的平方。","Rewrite a difference of two squares as the square of the difference.","3 和 1 的平方差是 8，差的平方是 4。","For 3 and 1 the difference of squares is 8, but the square of the difference is 4."]]},
"poly":{
valid:[
["先比较最高次项，留意哪些系数可能彼此抵消。","Compare the highest powers first, allowing for cancellation of coefficients."],
["寻找能让某一项消失的取值，再用代入所得的等式约束系数。","Choose inputs that make a term vanish and use this to constrain the coefficients."],
["把多项式中的零点和对应的一次因式联系起来。","Relate each zero of the polynomial to its corresponding linear factor."]],
dead:[
["若两个多项式在一个点取值相同，就逐次比较系数。","Compare coefficients once two polynomials agree at a single input.","$x$ 和 $x^2$ 在 1 处相等，系数不同。比较系数需要恒等关系。","The polynomials $x$ and $x^2$ agree at 1 but have different coefficients. An identity is needed."],
["将两个非零多项式的次数相加，得到它们的和的次数。","Add the degrees of two nonzero polynomials to obtain the degree of their sum.","$x+x^2$ 的次数为 2。次数相加适用于乘积。","The degree of $x+x^2$ is 2. Adding degrees applies to products."],
["对每个整数系数多项式，把它的有理根都当成整数。","Treat each rational root of an integer polynomial as an integer.","$2x-1$ 有根 $1/2$。首项系数会限制分母。","The polynomial $2x-1$ has root $1/2$. The leading coefficient affects denominators."],
["由首项系数相同，判断同次多项式有相同的零点。","Infer that polynomials of equal degree and leading coefficient have identical zeros.","$x-1$ 和 $x-2$ 的首项相同，零点不同。","The leading terms of $x-1$ and $x-2$ agree but their zeros differ."],
["把次数当作互不相同的实根个数来列出全部零点。","Take the degree as the number of distinct real roots when listing zeros.","$(x-1)^2$ 是二次式，只有一个不同的实根。","The quadratic $(x-1)^2$ has only one distinct real root."],
["把两个多项式的公共一次因式从和式中提取两次。","Extract a common linear factor twice from the sum of two polynomials.","$x+x^2=x(1+x)$ 只含一个因子 $x$。","The sum $x+x^2=x(1+x)$ contains only one factor of $x$."]]},
"func":{
valid:[
["先找能让两个自变量相同的代入，比较相应的函数值。","Find substitutions that make two inputs coincide, then compare the outputs."],
["把取值相同的两个输入代回条件，检验能否证明单射性。","Compare inputs giving equal outputs to test whether the function is injective."],
["从定义域内的特例入手，得到候选后再核对整个定义域。","Try special inputs and verify any candidate on the entire domain."],
["先记录定义域和值的限制，看看哪些复合代入是合法的。","Check the domain and output restrictions before making composed substitutions."]],
dead:[
["若两个函数值相同，就把两个输入相等作为函数的定义使用。","Use equality of inputs for equal outputs as part of the definition of a function.","常值函数可把不同输入送到同一值。消去函数符号需要单射性。","A constant function can send different inputs to one value. Cancellation requires injectivity."],
["把函数作用于和，按两项各自的函数值相加来展开。","Expand a function of a sum by adding the separate function values.","平方函数在 1 和 1 上给出两个 1，但在 2 上给出 4。可加性需要证明。","Squaring 1 twice gives two ones, but squaring 2 gives 4. Additivity needs proof."],
["把自变量与函数的复合直接消去，两次作用就还原输入。","Cancel two applications of a function to recover the input.","对 $f(t)=t+1$ 连续作用两次得到 $t+2$。自反性质需要证明。","Applying $f(t)=t+1$ twice gives $t+2$. The involution property needs proof."],
["用函数在两个不同输入处的值确定任意实函数的完整表达式。","Determine an arbitrary real function from its values at two different inputs.","$t$ 与 $t^2$ 在 0 和 1 处相同，在 2 处不同。","The functions $t$ and $t^2$ agree at 0 and 1 but differ at 2."],
["从每个输入都有输出推断目标集合中每个值都有原像。","Infer that every target value has a preimage because every input has an output.","实数到实数的平方函数取不到负值。满射是另一项性质。","The real squaring function misses negative values. Surjectivity needs a separate argument."],
["交换两个函数的复合顺序，利用函数复合的交换律化简。","Interchange two composed functions using commutativity of composition.","先加一再乘二与先乘二再加一，代入零分别得到 2 和 1。","Starting at zero, adding one and doubling gives 2. Doubling first and adding one gives 1."]]},
"ineq":{
valid:[
["先把两边移到一起，寻找可拆出的非负项。","Bring the two sides together and seek a decomposition into nonnegative terms."],
["在取值范围内试探等号情形，再倒推所需的估计。","Test admissible equality cases and work backward to the bounds they suggest."],
["分清每一步要的是上界还是下界，再选择能保持方向的变形。","Decide which terms need upper or lower bounds, keeping the inequality direction."],
["估计各项后，检查相加所得的界和等号条件能否同时成立。","Bound the terms separately and check whether all equalities can hold together."]],
dead:[
["两边同乘一个非零实数，保持原有的不等号方向。","Multiply by any nonzero real number while keeping the inequality direction.","乘负数时方向反转。例如 1 小于 2，负 1 却大于负 2。","A negative multiplier reverses order. For example, 1 is below 2 but negative 1 exceeds negative 2."],
["两边同时平方，用原来的大小关系比较平方项。","Square both sides of any real inequality and retain the original order.","负 3 小于负 2，平方后 9 大于 4。要先判断符号。","Negative 3 is below negative 2, but 9 exceeds 4. Check signs first."],
["若两边各有一个共同上界，就用这个上界判定两者的大小次序。","Order two quantities by noting that both have a common upper bound.","1 和 2 都小于 3，交换 1 与 2 后上界仍成立。","Both 1 and 2 are below 3. Exchanging them keeps that same bound."],
["将两个同向不等式的左端相减，右端相减后保持方向。","Subtract corresponding sides of two inequalities in the same direction and keep that direction.","$1<2$ 且 $1<5$，但 $1-1>2-5$。作差时要反向估计减数。","We have $1<2$ and $1<5$, but $1-1>2-5$. Bound the subtracted term in the other direction."],
["对两个正数取倒数后仍照原来的次序排列。","Order positive reciprocals in the same direction as the original numbers.","$1<2$，而 $1>1/2$。","Although $1<2$, we have $1>1/2$."],
["同向相乘两条实数不等式，按两边乘积保持原次序。","Multiply two real inequalities in the same direction, keeping the order of the products.","将 $-2<-1$ 与自身相乘会得到错误的 $4<1$。需核对符号。","Multiplying $-2<-1$ by itself would give the false statement $4<1$. Check signs."]]},
"extreme":{
valid:[
["先从每个允许的情形都满足的限制入手，再构造达到界的例子。","Derive a bound for all admissible cases and seek an example that attains it."],
["先试一个可行的候选，再研究比它更好的取值会违反哪条限制。","Test a feasible candidate and identify what would rule out any better value."],
["找出各步估计的取等条件，再检查它们能否同时满足。","Identify when each estimate is sharp and check if all can be sharp at once."],
["按限制最紧的情形分类，再比较各类能达到的界。","Split into cases according to the tightest constraint, then compare attainable bounds."]],
dead:[
["把一个确实能够达到的值作为最优值，证明到此结束。","Take a value attained by an admissible example as the optimum and finish there.","能达到只说明可行，还须排除更优的值。集合中两个不同元素都能取到。","Attainment proves feasibility. A set with two different elements attains both, so better values must still be excluded."],
["把适用于所有情形的界认作最优值，用界的普遍性证明它可达。","Use the fact that a bound holds universally to conclude that it is attained.","正数都有下界 0，却没有正数等于 0。还须检验可达性。","Zero bounds the positive numbers below, but no positive number equals it. Check attainment."],
["分别优化每项，把各项的最优值相加作为总和的最优值。","Optimize each term separately and add the optima to obtain the optimum of the sum.","在单位闭区间上，$x$ 和 $1-x$ 的最大值各为 1，总和却恒为 1。","On the unit interval, $x$ and $1-x$ each reach 1, but their sum is always 1."],
["放宽一个条件求出最值，直接将其作为原问题的最值。","Drop a restriction, optimize over the larger set and carry that optimum back unchanged.","允许的取值从 1、2 扩到 1、2、3 后最大值会改变。要回查原限制。","Enlarging the choices from 1 and 2 to include 3 changes the maximum. Recheck feasibility."],
["只要边界处能取到值，就把最优点限制在边界上。","Restrict the optimum to the boundary whenever boundary values are attainable.","在 $[-1,1]$ 上，平方函数在内部的 0 处最小。","On $[-1,1]$ the square function attains its minimum at the interior point 0."],
["按最优值的唯一性，认定达到它的对象也只有一个。","Deduce a unique optimizer from the uniqueness of the optimal value.","在 $[-1,1]$ 上，平方函数最大值为 1，两个端点都能达到。","On $[-1,1]$ the maximum of the square function is 1, attained at both endpoints."]]},
"sequence":{
valid:[
["从最初几项入手，再按下标写出一般项之间的关系。","Study the initial terms first, then relate terms at general indices."],
["比较相邻两项，检查作差后哪些部分会抵消。","Compare consecutive terms and look for cancellations in their difference."],
["把下标平移一位，比较前后的关系，并单独核对起始项。","Shift the index by one, compare the relations and check the initial terms."]],
dead:[
["按最初三项的差相等，认定整列都具有同一个公差。","Infer a constant difference throughout from equal differences among the first three terms.","1、2、3、5 的前两个差相同，第三个差不同。必须利用原条件。","The list 1, 2, 3, 5 starts with equal differences but the next one differs. Use the stated conditions."],
["只要数列中有一项的值重复出现，就从该处开始按周期延伸。","Extend the sequence periodically as soon as one term value repeats.","1、2、1、3 中 1 重复了，后继却不同。重现的状态需要能决定后续。","In 1, 2, 1, 3 the ones have different successors. The repeated state must determine what follows."],
["把相邻两项之差趋近于零作为数列收敛的充分条件。","Conclude convergence whenever consecutive differences tend to zero.","平方根数列 $\\sqrt n$ 的相邻差趋于零，数列却无界。","The sequence $\\sqrt n$ has vanishing consecutive differences but is unbounded."],
["对有界实数列先取极限，再代回原关系。","Take the limit of any bounded real sequence and substitute it back.","交替取 0 和 1 的数列有界却不收敛。还需证明极限存在。","A sequence alternating between 0 and 1 is bounded but has no limit."],
["将前几项单调的数列按同一方向排到任意下标。","Extend a monotonic trend in the initial terms to every index.","1、2、3、2 的前三项递增，第四项下降。需要一般项的论证。","In 1, 2, 3, 2 the first three terms increase but the fourth decreases. A general argument is needed."],
["平移下标后直接相加，保留原求和上下限和原来的每个边界项。","Shift every index in a sum without adjusting limits or boundary terms.","把 1、2、3 换成 2、3、4，和会增加 3。要核对首尾。","Replacing 1, 2, 3 by 2, 3, 4 increases the total by 3. Check both ends."]]},
"induct":{
valid:[
["确定起始情形，再看能否从已经证明的规模推进一步。","Establish the starting case and check how an established case leads to the next one."],
["尝试强归纳，明确递推时用到的规模都更小。","Try strong induction and verify that every case you invoke has smaller size."],
["假设存在最小反例，寻找能把它缩成更小反例的操作。","Assume there is a least counterexample and seek a reduction to a strictly smaller one."]],
dead:[
["归纳时先确认第一例，再证明每个偶数情形能推出下一个奇数情形。","Cover all positive indices with the first case and an implication from each even case to the next odd case.","从 1 不能启动这个推理，且偶数情形没有来源。","The implication cannot start at 1 and no step establishes the even cases."],
["从第一例出发，每步将下标增加二，覆盖所有正整数。","Start at 1 and advance by two each time to cover all positive integers.","这样只覆盖奇数下标，偶数还需要另一个起点。","This reaches odd indices only. Even indices need another starting case."],
["先假设下一规模上的结论成立，再由它推回当前规模，完成向上归纳。","Assume the next case and deduce the current one to complete forward induction.","反向推理不能从已知的起点向上推进。","A backward implication cannot advance from a known starting case."],
["利用前两个规模推出下一个规模，只检查第一个起始情形。","Use two preceding cases to derive the next one and verify only the first starting case.","第一次推进就要用到第二例，需要另行建立。","The first step already needs the second case, which has to be established."],
["验证足够多的开头情形，用它们的共同规律代替一般递推。","Verify a long initial block and take its pattern in place of a general step.","有限次验证不能排除首次失败发生在后一项。","A finite check cannot rule out failure at the very next index."],
["把所有更小情形和当前要证明的情形一并列入归纳假设。","Include the very case being proved alongside the smaller cases in the induction hypothesis.","把结论当成前提会形成循环，归纳假设只能使用先前已建立的情形。","Assuming the conclusion is circular. The hypothesis can rely only on prior cases."]]},
"power":{
valid:[
["将能统一底数的幂改写成同底数，再比较指数。","Rewrite compatible powers with a common base, then compare exponents."],
["先分解底数，按每个素因子的贡献整理幂。","Factor the bases and collect the contributions of all prime factors."],
["先用幂的乘法法则合并同底数的因子，再看还剩哪些项。","Use the product rule to combine factors with a common base first."]],
dead:[
["同底数的幂相加时，将指数相加后写成一个幂。","Combine a sum of powers of one base by adding the exponents.","$2^1+2^2=6$，而 $2^3=8$。相加指数适用于乘法。","We have $2^1+2^2=6$ whereas $2^3=8$. Adding exponents applies to products."],
["同底数的幂相乘时，把各项指数相乘作为结果的指数。","Multiply exponents when multiplying powers of a common base.","$2^2\\cdot2^3=2^5$，指数应相加。","We have $2^2\\cdot2^3=2^5$. Add the exponents."],
["把一个幂再次乘方时，用两次指数之和化简。","Simplify a power raised to another power by adding the two exponents.","$(2^2)^3=2^6$，这里指数要相乘。","In $(2^2)^3=2^6$ the exponents multiply."],
["用在底数前加负号的办法消去负整数指数中的负号。","Remove a negative integer exponent by moving the minus sign to the base.","$2^{-2}=1/4$，而 $(-2)^2=4$。","We have $2^{-2}=1/4$ but $(-2)^2=4$."],
["用同底数的两个幂相等推出指数相等，底数只要求是正数。","Infer equal exponents from equal powers of any positive common base.","底数为 1 时，所有实数次幂都相同。","Every real power of 1 gives the same value."],
["把正数的零次幂看作零，再处理其余指数。","Take the zeroth power of a positive number to be zero before handling the other powers.","任意正数的零次幂都等于 1。","The zeroth power of every positive number is 1."]]},
"log":{
valid:[
["先写出真数与底数限制，再决定能否合并对数。","Record the restrictions on arguments and bases before combining logarithms."],
["将不同底数的对数换成同底，检查分母是否非零。","Change logarithms to a common base and check that denominators are nonzero."],
["将对数关系改写成指数关系，再回到原定义域检验。","Translate logarithms into powers and check the original domain."]],
dead:[
["把两个正数之和的对数拆成它们的对数之和。","Expand the logarithm of a sum as the sum of the logarithms.","取两个 1，以 2 为底，左侧为 1，右侧为 0。","Take two ones in base 2. The two sides give 1 and 0."],
["将同底对数的差合并成两个真数之差的对数。","Combine a difference of logarithms into the logarithm of the difference.","应取真数的商。例如以 2 为底，8 和 2 的对数之差为 2。","Use the quotient of the arguments. In base 2 the logs of 8 and 2 differ by 2."],
["用正底数的对数保持实数大小次序来比较各项。","Compare terms assuming logarithms with positive bases preserve order.","底数在 0 与 1 之间时，对数函数递减。","A logarithm with base between 0 and 1 is decreasing."],
["把同底对数的乘积合成两个真数之积的对数。","Combine a product of logarithms into the logarithm of a product.","以 2 为底时，两个 2 的对数相乘得 1，4 的对数为 2。","In base 2 the product of two logs of 2 is 1, while the log of 4 is 2."],
["对数换底时，以原底数的对数作分子、真数的对数作分母。","Change base by dividing the logarithm of the old base by that of the argument.","分子与分母颠倒了。以 2 为底的 4 的对数是 2。","This reverses the quotient. The logarithm of 4 to base 2 is 2."],
["以 1 为底把正数取对数，利用底数统一来简化比较。","Use logarithms to base 1 to compare positive numbers on a common scale.","1 的任意实数次幂都等于 1，不能定义以 1 为底的对数。","Every real power of 1 equals 1. A logarithm cannot have base 1."]]},
"count":{
valid:[
["分成互不重叠的情形，检查每个对象是否都有归属。","Split into disjoint cases and check that every object belongs to one."],
["先给每个对象一个唯一的记录，再从记录还原对象。","Give each object a unique record and check how to recover the object from it."],
["按两种次序统计同一批对象，标明每个对象被记了几次。","Count the same objects in two orders, tracking how often each one is recorded."],
["先固定一个位置或一个对象，再按剩下的选择数分类。","Fix one position or object first and group the cases by the remaining choices."]],
dead:[
["把若干类的大小相加作为并集大小，允许一个对象归入多类。","Add the class sizes to count their union, allowing an object in several classes.","若两类都只含同一个元素，加起来得到 2，并集却只有一个元素。","Two identical singleton classes give a sum of 2 but a union of size 1."],
["按顺序列出排列，再统一除以元素个数来消去顺序。","List ordered arrangements and divide by the number of elements to remove order.","三个不同元素有六种次序，除以 3 仍得到 2。要数每组的实际重数。","Three distinct elements give six orders. Dividing by 3 still gives 2. Count each multiplicity."],
["将第一步的选择数与第二步最多的选择数相乘，得到精确总数。","Multiply the first-step count by the largest second-step count to obtain the exact total.","若两条分支分别有 1、3 种后续，总数是 4，不能按 6 计。","Branches with 1 and 3 continuations give 4 outcomes, not 6."],
["从集合映到一组编号，只要每个对象有编号，就认定对象数等于编号数。","Give each object a label and conclude that the number of labels equals the number of objects.","多个对象可共用编号，也可能有编号闲置。需同时证明单射和满射。","Several objects may share one label or some labels may be unused. A bijection is needed."],
["把对象与它的对称像配对，总数除以 2 得到不同的对数。","Pair each object with its reflection and halve the total to count distinct orbits.","若有对象与自身重合，就出现单元素的类。应单列不动点。","A fixed object forms a class of size one. Count fixed points separately."],
["若映射的每个值都有原像，就用它保证计数时没有重复。","Use the existence of a preimage for every value to rule out repetitions.","把两件物品放进同一只盒子也能用到所有盒子，但两件物品共用了一个标签。","Mapping two objects to a single box reaches every box but repeats the label."],
["在分步选择中，将每一步的选择数相加作为完整方案数。","Add the numbers of choices at successive stages to count complete plans.","两种上衣各配三条裤子，有六种搭配。相加只有五种。","Two shirts and three pairs of trousers make six outfits. Addition gives five."]]},
"graph":{
valid:[
["用顶点和边记录关系，从一个顶点数出它能连接的对象。","Model relations as edges and inspect the neighbors of one vertex."],
["分别从边和端点统计关联次数，先区分有向与无向的情形。","Count incidences from both ends, checking whether edges are directed."],
["找出连接数最极端的顶点，检查相邻和不相邻的顶点各受什么限制。","Choose a vertex of extreme degree and study the other vertices."]],
dead:[
["把无向图的度数之和作为边数，按这个等式分配顶点。","Equate the sum of degrees in an undirected graph with its edge count.","每条边在两个端点各计一次。度数之和是边数的两倍。","Every edge contributes at two endpoints. The degree sum is twice the edge count."],
["见到没有三角形的图，就把顶点分成两个独立集。","Partition the vertices of any triangle-free graph into two independent sets.","五边形没有三角形，却不能二染色。","The five-cycle has no triangle but is not bipartite."],
["把连通图中的每两点用一条边连接，利用连通条件数边。","Use connectivity to count a direct edge between each pair of vertices.","三点路径是连通的，两个端点间却没有边。","A three-vertex path is connected but its endpoints have no edge between them."],
["删去一个顶点时，把所有其余顶点的度各减一。","Decrease every remaining degree by one when deleting a vertex.","只有被删顶点的邻点才失去一条边。","Only neighbors of the deleted vertex lose an edge."],
["由两个顶点度数相同，确定它们有完全相同的邻点集合。","Give vertices of equal degree the same set of neighbors.","四点路径的两个端点度数相同，各自唯一的邻点却不同。","The ends of a four-vertex path have equal degree but different neighbors."],
["一张图没有环，就按树的公式把边数定为顶点数减一。","Use one fewer edge than vertices for every graph without cycles.","两个孤立点无环也无边。树的公式还要求连通。","Two isolated vertices have neither edges nor cycles. The tree formula requires connectivity."]]},
"prob":{
valid:[
["细分到等可能的基本结果，检查每个目标结果占几份。","Refine the outcomes into equally likely cases and count the favorable ones."],
["先按一个条件分类，求各类中事件的概率，再按各类权重合并。","Condition on one feature and combine all classes using the correct weights."],
["给每个基本结果写出权重，合并同一事件中的各项。","Give each elementary outcome a weight and sum all weights in the event."]],
dead:[
["把两件事同时发生的概率写成各自概率的乘积，允许它们相互影响。","Multiply the two marginal probabilities for a joint event even when the events are dependent.","一次抛硬币时，两次描述相同的正面事件，其交集概率仍为一半。","On one fair toss, the event of heads intersected with itself still has probability one half."],
["若两件事不能同时发生，就把它们当成独立事件。","Treat mutually exclusive events as independent.","一次抛公平硬币的正反面互斥，交集概率是 0，两者概率之积却是四分之一。","Heads and tails on one fair toss are exclusive. Their intersection has probability zero, but the product is one quarter."],
["每个不同的结果名称算一种等可能的基本结果。","Give every distinct outcome label the same probability.","掷两枚公平骰子，点数和为 7 的方式有六种，和为 2 只有一种。","Two fair dice give six ways to total 7 and only one way to total 2."],
["合并几个条件下的概率时，按条件的个数取普通平均数。","Combine conditional probabilities by taking their unweighted average.","一类占九成且必成功，另一类占一成且必失败，总成功率为九成。","If 90 percent of cases always succeed and the rest always fail, the overall success rate is 90 percent."],
["计算至少一个事件发生的概率时，先把各事件的概率直接相加。","Compute the probability of at least one event by adding the individual probabilities as the final total.","同一事件列两次，直接相加就会重复。需扣去交集。","Listing the same event twice double counts it. Account for the intersection."],
["把期望值当作一次试验中必能出现的结果。","Use the expected value as a necessarily attainable single-trial outcome.","公平六面骰子的期望为 3.5，投一次不能得到 3.5。","A fair die has expectation 3.5, which is not a possible single roll."]]},
"logic":{
valid:[
["把每个条件写成一个清楚的推断，分清必要性和充分性。","Write each condition as an implication, separating necessity from sufficiency."],
["先假设目标不成立，检查这个假设和哪些条件不相容。","Assume the target fails and look for conflicts with the given conditions."],
["按一个条件是否成立分成两类，再逐类核对其余限制。","Split on one condition and test all remaining constraints in each branch."]],
dead:[
["由一个条件可以推出另一个条件，就把两个条件互换。","Interchange two conditions whenever the first implies the second.","4 的倍数一定是偶数，2 是偶数却不是 4 的倍数。","Every multiple of 4 is even, but 2 is even without being a multiple of 4."],
["把“每个对象都有对应者”改写成“存在一个对所有对象都适用的对应者”。","Replace a separate witness for each object by one witness shared by all objects.","每个整数都有更大的整数，但没有一个整数大于所有整数。","Every integer has a larger integer, yet no integer exceeds all integers."],
["否定“所有情形都成立”时，要求每个情形都不成立。","Negate a universal statement by requiring it to fail in every case.","只需一个反例就足以否定全称命题。","One counterexample is enough to refute a universal statement."],
["把两个条件分别能够满足，作为它们能同时满足的依据。","Combine separate feasibility of two conditions into simultaneous feasibility.","整数可为奇数，也可为偶数，却不能同时满足两者。","An integer can be odd or even, but it cannot be both."],
["由某个前提不成立推出它所蕴含的结论也不成立。","Reject the conclusion of an implication whenever its premise fails.","4 的倍数必为偶数。6 不是 4 的倍数，仍是偶数。","Multiples of 4 are even. Six is not a multiple of 4 but is even."],
["证明存在一个例子后，用这个例子作为唯一性的证明。","Use one example proving existence to establish uniqueness as well.","2 是一个正偶数，4 也是。唯一性还需排除其他可能。","Two is a positive even number, and so is four. Uniqueness needs an exclusion argument."]]},
"move":{
valid:[
["把每次操作前后的状态并列，寻找不变量或单调变化的量。","Compare the states before and after a move for an invariant or a monotone quantity."],
["从目标状态向前倒推一步，再检查每种前驱是否允许出现。","Work back from a target and check every potential predecessor."],
["先列出一次合法操作会改变哪些量，再研究重复操作的影响。","List what changes in one legal move before considering repeated moves."]],
dead:[
["只要起点和终点的某个不变量相同，就认定两者可以互达。","Infer mutual reachability whenever two states share one invariant.","每步只加 2 时，4 和 2 同为偶数，从 4 却到不了 2。","If each move adds 2, both 4 and 2 are even but 4 cannot reach 2."],
["若每步都能找到一个减小的量，就用每次不同的量证明过程终止。","Prove termination using a different decreasing quantity at each move.","在两个盒子间反复移动一个球，每步都有一个盒子变少，却可一直继续。","Moving a ball back and forth between two boxes always decreases one count but can continue forever."],
["状态数有限时，把它当作合法操作次数的上限。","Bound the number of moves by the number of possible states.","两个状态之间可以反复往返。需先排除循环。","Two states can alternate forever. Rule out cycles first."],
["把每个合法操作反过来当成新的合法操作。","Use the reverse of each legal move as another legal move.","若规定每次加一，减一就不是允许的操作。需要逐项核对逆向规则。","If the only legal move adds one, subtracting one is not allowed. Check reverse moves individually."],
["找到一条走到终点的路线后，用步数证明这是最短路线。","Take the length of one successful route as proof that it is shortest.","每步可走一格或两格时，走两格既可用两步，也可用一步。","With steps of one or two units, a distance of two takes either one move or two."],
["由终点的一个必要条件反推所有满足它的状态都是终点。","Classify every state meeting a necessary endpoint condition as terminal.","终点若是 4，偶数是必要条件，但 2 也为偶数。","For a target of 4, evenness is necessary, but 2 is also even."]]},
"game":{
valid:[
["按轮到谁行动来区分局面，把每一种允许的应对都列出来。","Identify whose turn it is before enumerating every legal response."],
["从已经分出胜负的局面倒推，检查哪些选择能控制下一步。","Work back from decided positions to find moves that control the next turn."],
["试用配对或对称应手，逐项检查回应是否始终合法。","Try pairing or mirroring the moves and check every response for legality."]],
dead:[
["只需列出一盘能赢的对局，就把这套走法作为必胜策略。","Take a single winning playthrough as a guaranteed winning strategy.","一盘棋只涉及对方的一组选择，还须覆盖其他应手。","One playthrough covers one set of opposing choices. A strategy must cover the others too."],
["只要轮到对方时有一种对方会输的走法，就判定自己已经获胜。","Claim a forced win whenever the opponent has one losing move.","对方可以选择别的走法。要保证其所有合法应手都失败。","The opponent can choose a different move. A forced win must defeat every legal reply."],
["找到一种首步会输，就据此判定先手必败。","Conclude the first player must lose after finding one losing opening.","可能还有能赢的首步。判定必败需要排除全部合法选择。","Another opening may win. A forced loss requires ruling out all legal choices."],
["从局面初始对称推出后手能一直照镜像走。","Infer that the second player can always mirror moves from initial symmetry.","若先手占据唯一的中心位置，镜像位置可能已经被占用。","A move at a unique center can occupy its own mirror image."],
["判断局面时只记录已经走过的步数，不区分实际选择。","Classify positions by move count alone, regardless of the choices.","若每次可取一枚或两枚，一步之后可能留下不同数量的棋子。","If a move takes one or two tokens, the same number of moves can leave different positions."],
["将没有立即获胜走法的局面都归入必败局面。","Classify every position without an immediate win as a forced loss.","每次只能取一枚且取最后一枚者胜时，剩三枚仍是必胜局面。","If each player takes one token and the last wins, three tokens allow a forced but delayed win."]]},
"arith":{
valid:[
["先整理运算顺序，把能凑成整组的项放在一起。","Check the order of operations and group terms that simplify when taken together."],
["把各个量改写成等值的分数或整数，再做精确计算。","Rewrite each quantity as an equivalent fraction or integer before calculating exactly."],
["先估计结果的范围和数量级，再用精确运算核对。","Estimate the size and range of the result and verify them by exact calculation."]],
dead:[
["把两个分数相加时，分子相加作分子，分母相加作分母。","Add two fractions by adding numerators and denominators separately.","两个二分之一的和是 1，这样相加仍得二分之一。","Two halves make one. Adding both parts separately would give one half."],
["算一串减法时，先把后面的两个数作差，再从首项减去。","Regroup successive subtractions by subtracting the difference of the last two numbers.","$8-3-2=3$，但 $8-(3-2)=7$。","We have $8-3-2=3$, yet $8-(3-2)=7$."],
["把除以一个非零分数改写成乘以这个分数本身。","Replace division by a nonzero fraction with multiplication by the same fraction.","1 除以二分之一得 2，应乘以倒数。","One divided by a half is two. Multiply by the reciprocal."],
["对每一项先四舍五入到整数，再求和得到精确结果。","Round each term to the nearest integer before adding to find the exact total.","两个 0.6 的和是 1.2，分别取整后却得到 2。","Two copies of 0.6 sum to 1.2. Rounding first gives 2."],
["在分式的分子与分母中删去相同的加数来约分。","Cancel identical addends from the numerator and denominator of a fraction.","$(1+2)/(1+3)=3/4$，删去 1 会变成 $2/3$。约去的应是公因子。","In $(1+2)/(1+3)=3/4$, dropping 1 gives $2/3$. Cancel common factors."],
["用相同的非零数除各个因子，让乘积也只除以一次这个数。","Divide every factor by the same nonzero number and divide the product by that number just once.","两个因子都减半时，乘积变成四分之一。","Halving both factors leaves a quarter of the product."]]},
"word":{
valid:[
["把已知量和未知量的单位写在一起，按同一标准列出等量关系。","Match the units and relate the known and unknown quantities in an equation."],
["选一个量作未知数，将其他量用它表示，再核对实际取值。","Choose an unknown, express related quantities through it and check feasibility."],
["把每一条数量关系分开记录，找出表示同一总量的两种写法。","Record each relationship and look for two ways to express one total."]],
dead:[
["比较两个量时，用相同的数加在两边以保持原来的比值。","Add the same number to both quantities to preserve their ratio.","1 与 2 之比是二分之一，都加 1 后变成三分之二。","The ratio of 1 to 2 is one half. Adding one to both changes it to two thirds."],
["把分组求得的平均数再作普通平均，得到整个集合的平均数。","Take the unweighted mean of group averages to get the overall average.","一组只有 0，另一组有两个 3，总平均为 2，组平均的普通平均为 1.5。","Groups containing 0 and two copies of 3 have overall mean 2. Their unweighted mean is 1.5."],
["按已有的两个数值求出一个比，认定它在所有情形中保持不变。","Compute a ratio from one pair of values and keep it fixed in every case.","固定差与固定比不同。1 和 2、2 和 3 的差相同，比例却不同。","A fixed difference need not fix a ratio. The pairs 1 and 2, and 2 and 3, have different ratios."],
["把总量平均分开，用所得平均数表示每一份的实际大小。","Divide a total equally and assign the average as the actual size of every share.","1 和 3 的平均数为 2，两份都不等于 2。需先证明各份相等。","The average of 1 and 3 is 2, yet neither share equals 2. Equal shares need justification."],
["把两种相同单位的数量同时扩大一倍，保留原来的数量差。","Double both quantities measured in the same units and keep the original difference.","3 与 5 相差 2，6 与 10 相差 4。","The difference from 3 to 5 is 2. From 6 to 10 it is 4."],
["由两组总量相同推出对应的每一份也相同。","Infer matching individual amounts from equal totals.","1 与 4、2 与 3 的总量都为 5，各份却不同。","One and four have the same total as two and three, with different individual amounts."]]},
"percent":{
valid:[
["先标清每个百分数的基数，再用乘法记录连续变化。","Identify the base for each percentage and multiply factors for successive changes."],
["把最初的基数记为一个单位，比较变化前后的相对量。","Use the initial base as one unit and compare the amounts before and after."],
["先把百分比换成对应的分数，再统一比较基准。","Express the percentages as fractions and use a common comparison base."]],
dead:[
["连续发生两次按比例变化时，将两个百分比直接相加。","Add the two percentages to combine successive proportional changes.","连续两次增长一成，总增幅是百分之二十一。","Two successive ten-percent increases give a twenty-one-percent rise."],
["先提高某一百分比，再降低相同的百分比，使原量复原。","Undo a percentage increase by decreasing the new value by the same percentage.","100 增加一成后为 110，再降一成为 99。","Increasing 100 by ten percent gives 110. Decreasing that by ten percent gives 99."],
["把两个组的百分比作普通平均，得到合并后的比例。","Average two group percentages with equal weight to obtain the combined rate.","一人组全中，九人组全错，合计只有十分之一命中。","All correct in a group of one and none in a group of nine give one tenth overall."],
["若甲比乙多一半，就把乙写成比甲少一半。","If one amount exceeds another by half, take the smaller to be half the larger.","3 比 2 多一半，2 比 3 只少三分之一。","Three exceeds two by half. Two falls short of three by one third."],
["将百分数上升的百分点数作为相对增幅的百分数。","Use a change in percentage points as the relative percent increase.","从百分之十到百分之二十增加十个百分点，相对增幅为百分之一百。","Going from ten to twenty percent adds ten percentage points and doubles the rate."],
["将某个量增加一倍理解为它增加到原来的百分之一百。","Interpret an increase of one hundred percent as a final amount equal to the original.","增加百分之一百是再加上完整的原量，结果是原来的两倍。","A hundred-percent increase adds the full starting amount, giving twice the original."]]},
"geo":{
valid:[
["将已知的长度与角度分别标出，找一个能连接它们的辅助三角形。","Look for a triangle connecting the known angles and lengths."],
["先选便于计算的坐标系，把图形条件改写成坐标关系。","Choose coordinates that simplify the given geometric conditions."],
["把目标和条件中的点联系起来，检查共线、垂直或等距关系。","Link the relevant points and test alignment, right angles and equal distances."]],
dead:[
["按图上量出的角度和长度写出精确等式。","Use lengths and angles measured from the sketch as exact equalities.","图示可能不按比例。精确的等长、等角需要由条件推导。","The sketch may be out of scale. Exact equalities of lengths and angles must follow from the conditions."],
["把三个角分别相等的两个三角形当成全等三角形。","Treat triangles with matching angles as congruent.","边长为 1 与 2 的两个正三角形有相同的角，大小不同。","Equilateral triangles of side lengths 1 and 2 have equal angles but different sizes."],
["若两个三角形面积相同，就令它们的三组对应边分别相等。","Infer equality of all corresponding sides from equal triangle areas.","同底同高的三角形面积相同，顶点沿平行于底边的直线移动可改变边长。","Triangles on one base with equal height have equal area. Sliding the apex parallel to the base changes side lengths."],
["由一条直线垂直于某条线段推出它平分该线段。","Infer that a line bisects a segment from perpendicularity alone.","垂线可过线段上任何一点，不一定过中点。","A perpendicular can pass through any point of a segment, including points other than the midpoint."],
["将三角形的每一条中线同时作为对应顶角的角平分线。","Use every triangle median as the corresponding angle bisector.","不等边三角形的中线平分底边，角平分线则按两邻边之比分割底边。","A median halves the base. In a scalene triangle the angle bisector divides it in the unequal ratio of the adjacent sides."],
["把两个已知边长的平方相加，作为它们所夹角的对边长的平方。","Add the squared lengths of two sides to get the square of the opposite side.","勾股定理需要直角。边长为 1 的正三角形三边平方均为 1。","Pythagoras requires a right angle. Every squared side in a unit equilateral triangle is 1."]]},
"trig":{
valid:[
["把角度关系整理成和角或差角，核对取值范围。","Organize the angles into sums or differences and check their ranges."],
["用正弦和余弦统一表示各项，保留分母不为零的条件。","Use sines and cosines throughout and check for zero denominators."],
["结合周期和对称关系缩小角度范围，再验算其余分支。","Use symmetry or periodicity and check all remaining branches."]],
dead:[
["将和角的正弦展开成两个正弦之和。","Expand the sine of a sum as the sum of the two sines.","两个直角相加为平角，其正弦为 0，两个直角的正弦之和为 2。","Two right angles sum to a straight angle with sine zero. Their separate sines sum to two."],
["把正弦相同的角都归为相差整周的角。","Treat equal sines as evidence that the angles differ by whole turns.","30 度和 150 度的正弦相同。还需考虑补角。","Angles of 30 and 150 degrees have equal sines. Include supplementary angles."],
["将相反角的余弦视为互为相反数。","Take the cosines of opposite angles to be negatives of each other.","余弦是偶函数。比如 60 度和负 60 度的余弦都是二分之一。","Cosine is even. The cosines of 60 and negative 60 degrees are both one half."],
["用正弦与余弦之和为 1 的恒等式消去一项。","Eliminate a term using the identity that sine and cosine sum to one.","两者的平方和为 1。45 度时两者之和为 $\\sqrt2$。","Their squares sum to one. At 45 degrees their sum is $\\sqrt2$."],
["把正切函数在每一段内的递增性推广到整个定义域。","Extend the increasing behavior of tangent on each branch to its entire domain.","45 度的正切为 1，135 度的正切为负 1，中间有间断。","The tangents of 45 and 135 degrees are 1 and negative 1, with a discontinuity between them."],
["正弦值的平方相等时，只保留正弦值相等的分支。","Keep only equal sines when the squares of the sines agree.","30 度和负 30 度的正弦互为相反数，平方却相等。","The sines of 30 and negative 30 degrees are opposite, with equal squares."]]},
"complex":{
valid:[
["先写成实部与虚部的形式，逐项比较。","Separate the real and imaginary parts and compare them."],
["引入共轭复数，看能否用模的平方化简乘积。","Use a conjugate product to bring in a squared modulus."],
["把复数放到复平面上，分别观察模与方向。","Examine magnitudes and directions in the complex plane."]],
dead:[
["用两个复数的模相等推出这两个复数相等。","Infer equality of two complex numbers from equal moduli.","1 与 $i$ 的模都是 1，但它们方向不同。","Both 1 and $i$ have modulus 1 but they point in different directions."],
["将两个复数之和的模写成两个模的和。","Replace the modulus of a sum by the sum of the moduli.","1 与负 1 的和为零，两个模相加为 2。","One and negative one sum to zero. Their moduli sum to two."],
["把复数的共轭写成它的相反数。","Take the conjugate of a complex number to be its negative.","$1+i$ 的共轭是 $1-i$。实部保持不变。","The conjugate of $1+i$ is $1-i$. The real part stays the same."],
["计算复数乘积时，直接让两个实部相乘作为新的实部。","Multiply the real parts to obtain the real part of a product.","$i^2=-1$，而两个因子的实部均为 0。","We have $i^2=-1$, although both real parts are zero."],
["用复数与它的共轭相乘得到这个复数的模。","Multiply a number by its conjugate to get its modulus.","乘积等于模的平方。例如 2 的模是 2，乘积为 4。","The product is the squared modulus. For 2 it is 4, whereas the modulus is 2."],
["把任一非零复数的倒数直接写成共轭复数。","Replace the reciprocal of every nonzero complex number by its conjugate.","2 的倒数是二分之一，2 的共轭仍是 2。还需除以模的平方。","The reciprocal of 2 is one half but its conjugate is 2. Divide by the squared modulus."]]},
"calc":{
valid:[
["先写出定义域和端点条件，逐段检查所用定理的前提。","Check each theorem’s assumptions on the domain and at the endpoints."],
["从局部变化入手，区分区间内部与端点处的行为。","Distinguish behavior at interior points from behavior at endpoints."],
["先分析函数在哪些位置可能改变趋势，再逐段估计。","Look for turning points and estimate the function on each interval."]],
dead:[
["看到函数在一点连续，就在该点使用导数。","Use a derivative wherever the function is continuous.","绝对值函数在 0 处连续，但左右导数不同。","The absolute-value function is continuous at zero but has unequal one-sided derivatives there."],
["把导数等于零的每一点都列作已确定的极值点。","Classify every point with zero derivative as a local extremum.","$x^3$ 在 0 处导数为零，却在该点两侧都递增。","The derivative of $x^3$ vanishes at zero, but the function increases on both sides."],
["用函数有界作为极限存在的依据。","Infer existence of a limit from boundedness.","$\\sin x$ 有界，在正无穷处却没有极限。","The function $\\sin x$ is bounded but has no limit at positive infinity."],
["把开区间上的连续性视为取得最大值和最小值的保证。","Use continuity on an open interval to guarantee both a maximum and a minimum.","$x$ 在 $(0,1)$ 上连续，两个端点都取不到。","The function $x$ is continuous on $(0,1)$ but attains neither endpoint value."],
["两个函数在一点的函数值相同，就用同一个导数值。","Give two functions the same derivative at a point where their values agree.","$x$ 与 $2x$ 在零点取值相同，导数分别为 1 和 2。","At zero, $x$ and $2x$ agree but have derivatives 1 and 2."],
["把某段上的定积分为零作为函数在该段恒为零的证明。","Use a zero definite integral to prove that the function vanishes throughout the interval.","$x$ 在 $[-1,1]$ 上积分为零，正负部分恰好抵消。","The integral of $x$ over $[-1,1]$ vanishes by cancellation."]]},
"set":{
valid:[
["从集合中任取满足限制的元素，检查条件还会迫使哪些元素出现。","Start with admissible elements and trace what else must lie in the set."],
["先区分元素是否重复，再尝试用条件构造新的集合成员。","Check for repeated elements before forcing new members of the set."],
["先检查规模最小时的情形，再找能限制集合大小的关系。","Test the smallest cases and look for restrictions on the size of the set."]],
dead:[
["用同样大小的两个集合相等来证明候选集合唯一。","Infer uniqueness by treating two sets of the same size as equal.","集合可以等势而元素不同，例如单元素集 $\\{1\\}$ 与 $\\{2\\}$。","Equal sizes do not force equal members. Compare the singletons $\\{1\\}$ and $\\{2\\}$."],
["只要两个集合有一个公共元素，就让其中一个集合包含另一个。","Infer that two sets are nested whenever they share an element.","$\\{1,2\\}$ 与 $\\{2,3\\}$ 有公共元素 2，但彼此都不包含。","The sets $\\{1,2\\}$ and $\\{2,3\\}$ share 2, but neither contains the other."],
["把集合的每个非空子集也当成原集合的一个元素。","Include each nonempty subset as an element of the original set.","在集合 $\\{1,2\\}$ 中，$\\{1\\}$ 是子集，单个数 1 才是元素。","In $\\{1,2\\}$ the singleton $\\{1\\}$ is a subset, whereas the number 1 is an element."],
["数集合的元素时，把同一个值被构造出来的每一次都算一个新元素。","Count a new element each time a value is constructed, including repeated values.","集合只计不同的元素。两个不同的构造可能给出同一个值。","A set counts distinct elements. Two constructions may yield the same value."],
["若一个规则把集合映入自身，就认定每个集合元素都能由它得到。","Take a map into the same set to reach every member of that set.","将 1 和 2 都映为 1 也能把集合 $\\{1,2\\}$ 映入自身，却取不到 2。","Sending 1 and 2 both to 1 maps $\\{1,2\\}$ into itself but misses 2."],
["对满足限制的候选集合取任意子集，让它继承原集合的所有闭合性质。","Pass all closure properties of a candidate set to every subset.","整数对加法封闭，但整数子集 $\\{1\\}$ 不含 2。","Integers are closed under addition, but their subset $\\{1\\}$ does not contain 2."]]},
"average":{
valid:[
["先用平均数乘实际项数，改写成总和的条件。","Multiply the mean by the actual term count to recover the sum."],
["逐项减去平均数，利用所有偏差之和为零。","Subtract the mean from each entry and use the zero sum of deviations."],
["把每组的总和与项数分别记下，再核对合并后的平均数。","Record each group’s sum and size before combining the means."]],
dead:[
["把两个组的均值相加除以二，作为合并后的均值。","Average two group means with equal weights, regardless of group size.","一组是 0，另一组是 3、3，总均值为 2，不是 1.5。","Groups containing 0 and two copies of 3 have overall mean 2, not 1.5."],
["若所有项都是整数，就把均值也限制为整数。","Restrict the arithmetic mean to integers whenever all entries are integers.","1 和 2 的平均数是 1.5。","The mean of 1 and 2 is 1.5."],
["用最小项和最大项的中点代替整组数据的平均数。","Use the midpoint of the minimum and maximum as the group mean.","1、2、6 的平均数是 3，首尾两项的中点是 3.5。","The mean of 1, 2 and 6 is 3. The midpoint of the extremes is 3.5."],
["把平均数当作原来的一项，再从剩余的项开始分类。","Select the mean as one of the original terms before classifying the rest.","1 和 3 的平均数为 2，原来的两项都不等于 2。","The mean of 1 and 3 is 2, which is not an entry."],
["在每个平均数中把数值相同的项只算一次。","Count repeated values just once when computing the mean of a list.","1、1、4 的平均数是 2，去掉重复后会变成 2.5。","The mean of 1, 1 and 4 is 2. Removing the repeat gives 2.5."],
["给每项先平方再平均，用这个结果表示原均值的平方。","Square every entry and average to recover the square of the mean.","0、2 的平方平均为 2，平均数的平方为 1。","For 0 and 2 the mean square is 2, whereas the squared mean is 1."]]},
"speed":{
valid:[
["分别记录各段的路程和用时，再用总路程除以总时间。","Record each distance and time. Divide total distance by total time."],
["先统一时间和长度单位，再写出速度、路程与用时的关系。","Match time and length units before relating speed, distance and time."],
["选择共同的时间段，比较这段时间内各自走了多少路。","Choose a common time interval and compare the distances covered."]],
dead:[
["两段路程相等时，把两段的速度直接取算术平均。","For equal distances, use the arithmetic mean of the two speeds.","各走 6 千米，速度每小时 2 和 6 千米，用时分别为 3 和 1 小时。均速为 3。","Two 6 km legs at 2 and 6 km/h take 3 and 1 hours. The average speed is 3 km/h."],
["对同一段路，速度提高一半，就把时间减少一半。","For a fixed distance, cut the time in half when speed rises by half.","速度乘 1.5，时间乘三分之二。","A speed factor of 1.5 gives a time factor of two thirds."],
["只要两人同时出发，就用相同的路程来列式。","Equate distances whenever two travelers start at the same time.","同一小时内，速度不同的人可以走出不同的路程。","In one hour, different speeds can give different distances."],
["把任意方向运动的两者的速度之和作为距离缩短的速度。","Add speeds to obtain the closing speed regardless of direction.","同向追及时应比较速度之差。","In a same-direction chase, the speed difference determines the closing speed."],
["沿同一路线往返时，把总路程当成零来求平均速率。","Use zero total distance for a round trip when finding the average speed.","往返位移为零，路程要把去程和回程相加。","Displacement is zero on a round trip. Distance includes both legs."],
["把经过的分钟数除以 100 换算成小时。","Convert a time in minutes to hours by dividing by 100.","每小时 60 分钟，30 分钟相当于半小时。","One hour contains 60 minutes. Thirty minutes is half an hour."]]},
"root":{
valid:[
["将根式单独放在一边，先看两边的符号能否保证平方等价。","Isolate a radical and check both signs before squaring."],
["尝试配出一个完全平方，再核对算术平方根的符号。","Look for a perfect square and check the sign of its principal root."],
["对照根式的结构，试用共轭式乘积消去一层根号。","Inspect the radicals and try a conjugate product to remove a root."]],
dead:[
["将和的算术平方根写成两项各自的算术平方根之和。","Replace the square root of a sum by the sum of its square roots.","3 和 1 相加再开方得到 2，分别开方后再相加大于 2。","The square root of 3 plus 1 taken together is 2. The two separate square roots sum to more than 2."],
["把和式平方时分别平方有理项与根式项，再把两者相加。","Square the rational and radical terms separately, then add them.","$(1+\\sqrt2)^2$ 里还含交叉项 $2\\sqrt2$。","The square of $1+\\sqrt2$ includes the cross term $2\\sqrt2$."],
["将两个相减的平方根合并成差的平方根。","Turn a difference of square roots into the square root of the difference.","$\\sqrt9-\\sqrt4=1$，但 $\\sqrt5>1$。","Here $\\sqrt9-\\sqrt4=1$, whereas $\\sqrt5>1$."],
["对原式平方后保留每个候选值，用平方关系判断原式成立。","Keep every candidate after squaring and use that equality as verification.","$x^2=4$ 有两个实根，但 $x=\\sqrt4$ 只允许正根。","The equation $x^2=4$ has two real roots. The equality $x=\\sqrt4$ accepts only the positive one."],
["用根号内的数作正平方根的倒数，乘起来消去根号。","Use the radicand as the reciprocal of its positive square root.","4 的算术平方根为 2，其倒数为二分之一。","The principal square root of 4 is 2. Its reciprocal is one half."],
["对实数先平方再开算术平方根，保留原数的符号。","Square a real number and then take its principal root, retaining the original sign.","负 3 的平方为 9，算术平方根为正 3。","Squaring negative 3 gives 9, whose principal square root is positive 3."]]},
"abs":{
valid:[
["按绝对值内部的式子何时变号划分区间。","Split the domain where expressions inside absolute values change sign."],
["把绝对值看成数轴上的距离，比较到各个位置的距离。","Read absolute values as distances on the number line."],
["分别考察正负两种符号，并单独核对零点。","Study each sign and check all zeros separately."]],
dead:[
["去掉绝对值符号，保留里面式子的原有符号。","Remove absolute value signs while preserving the original sign.","负数取绝对值会变为正数，例如负 2 的绝对值是 2。","Absolute value sends negative numbers to positive ones, for example negative 2 to 2."],
["把和的绝对值写成两项绝对值之和。","Rewrite the absolute value of a sum as the sum of absolute values.","1 和负 1 的和为零，绝对值相加为 2。","One and negative one sum to zero. Their absolute values add to two."],
["把绝对值相同的两个实数记成同一个数。","Identify any two real numbers with equal absolute values.","2 和负 2 的绝对值相等。还应考虑相反数。","Two and negative two have equal absolute values. Check opposite signs too."],
["把两个实数的距离换成它们各自到原点距离的差的绝对值。","Measure distance by the absolute difference of the distances to zero.","1 和负 1 到原点距离相同，两数间的距离却是 2。","One and negative one are equally far from zero but two units apart."],
["取绝对值后，按原来的实数次序比较大小。","Retain the original order after taking absolute values.","负 3 小于 2，绝对值却更大。","Negative 3 is below 2 but has greater absolute value."],
["把绝对值小于某个正数改写成原数小于该正数。","Replace an upper bound on an absolute value by the same upper bound on its input alone.","负 5 小于 3，但绝对值大于 3。还需要下界。","Negative 5 is below 3, but its absolute value exceeds 3. A lower bound is needed too."]]}
};

// Resolve topic from the problem and its actual worked solution. Labels alone can
// be broader than the task, e.g. a functional equation filed as number theory.
const warmGroups=[
 [/同余|取模|余数|模 5|末位与末两位/,'mod'],
 [/数正因数|逐素数|素因子|素数的限制|阶乘中的因子/,'prime'],
 [/奇偶/,'parity'],
 [/整除|约数|公因数|互素|公倍数|乘积化为配对|最简分数|倍数/,'div'],
 [/数字拼接|位值|数位和|进制|进位/,'digits'],
 [/取整/,'floor'],
 [/完全平方|配方|平方差|相邻平方/,'quadratic'],
 [/多项式|因子定理|有理根|判别式|根与系数/,'poly'],
 [/函数方程|单射|复合与迭代/,'func'],
 [/几何平均|柯西|不等式|非负项/,'ineq'],
 [/最值与取等|最小值与构造/,'extreme'],
 [/归纳步骤/,'induct'],
 [/等比求和|等差数列|按末项分类|前缀和|单调有界数列|递推与极限/,'sequence'],
 [/同底数幂/,'power'],
 [/对数运算/,'log'],
 [/等可能|独立试验|期望/,'prob'],
 [/图记录关系|度数|握手定理|多重图|入度与出度/,'graph'],
 [/必胜/,'game'],
 [/不变量|终止/,'move'],
 [/无序选取|排列|双计数|选入|抽屉|配对计数|计数|容斥|补集|隔板法|插空|捆绑|不重不漏|可逆对应|取一部分/,'count'],
 [/百分比/,'percent'],
 [/平均数求总和|速度、时间|时间单位|工作效率|按比分配|总量/,'word'],
 [/复数/,'complex'],
 [/导数|原函数|夹逼定理|连续函数/,'calc'],
 [/三角恒等/,'trig'],
 [/分数相加|展开与合并|通分/,'arith'],
 [/解一元|线性消元|提取公因式|根式有理化|增根/,'eq']
];
const fallback={NT:'div',DIV:'div',MOD:'mod',FE:'func',FUNC:'func',INEQ:'ineq',POLY:'poly',PROB:'prob',COUNT:'count',COMB:'count',GRAPH:'graph',GAME:'game',INV:'move',ARITH:'arith',WORD:'word',DIO:'eq',LOG:'log',TRIG:'trig',SEQ:'sequence',COMPLEX:'complex',CALC:'calc',EUCLID:'geo',SOLID:'geo',COORD:'geo',VECTOR:'geo',LOGIC:'logic',ABSTRACT:'logic',LINEAR:'eq',EQ:'eq'};
function family(c,m){
 const a=c.zh,section=m.sub,tags=m.tags||[],tag=tags[0],s=a.text.split(/\n\s*A[.．]/)[0];
 const warm=a.routes[0].steps.find(r=>r.method)?.title||'';
 const method=warmGroups.find(v=>v[0].test(warm))?.[1];
 const w=(a.derivation||a.routes[0].steps.map(s=>s.method?'':s.why).join(' ')).slice(0,1800);
 if(section==='G')return 'geo';
 if(a.topic==='微积分'||tag==='CALC'||/\\(?:int|iint|lim)\b|导数|连续函数|微分|极限|定积分|积分上限/.test(s)||(/\b(?:integral|integration|integrate)\b/i.test(c.en.text)&&/积分/.test(s)))return 'calc';
 if(/复数|虚部|实部|共轭复|虚数单位/.test(s)||tag==='COMPLEX')return 'complex';
 if(/\\(?:sin|cos|tan|cot)\b|正弦|余弦|正切/.test(s)||tag==='TRIG')return 'trig';
 if(/\\(?:log|ln)\b|对数函数|取对数|自然对数|常用对数|对数的底|logarithm|ln\s*\(|log\s*\(/i.test(s)||(/对数/.test(s)&&/\b(?:log(?:arithm(?:ic)?s?)?|ln)\b/i.test(c.en.text)))return 'log';
 if(/概率|期望值|等可能地|至少一次|等可能|随机|机会相等/.test(s))return 'prob';
 if(/平均数|平均分数|平均成绩|平均值|平均年龄|平均体重|平均身高/.test(s)&&!/平均速度|平均速率/.test(s))return 'average';
 if(/速度|速率|路程|车速|相向而行|追上|千米\/小时|英里\/小时/.test(s)&&!/角速度/.test(s))return 'speed';
 if(/平均|均值/.test(s)&&/平均数/.test(warm))return 'average';
 if(tag==='PROB'&&/频率|分布|百分|平均数|平均值/.test(s))return 'average';
 if(tag==='PROB')return 'prob';
 if(/有限.{0,8}(?:集合|元素)|有限.{0,6}数集|所有.{0,12}(?:集合|非空子集)|对任意.{0,10}个?元素/.test(s)&&!/概率|数列|函数|求.{0,18}(?:个数|多少)|排列数/.test(s))return 'set';
 if(tag==='GRAPH'||/无向图|有向图|顶点.{0,5}(?:度数|相邻)|边数|简单图|连通图/.test(s))return 'graph';
 if((tag==='GAME'||section==='C')&&/必胜|策略|轮流|先手|后手|获胜/.test(s))return 'game';
 if(tag==='INV'||section==='C'&&/操作|替换|移动|每[一步]次?允许|一次可以/.test(s))return 'move';
 if(/\\lfloor|下取整|小数部分|整数部分|⌊/.test(s))return 'floor';
 if(/百分[数比之]|[%％]|折扣|增长率|降价/.test(s)&&!/(?:\\pmod|\\bmod)/.test(s))return 'percent';
 if(/数位|十进制|各位数字|末两位|个位数字|几位数|二进制|百位|十位数字/.test(s))return 'digits';
 if(tag==='LOG'&&/\^|[²³]|指数/.test(s)&&!/数列/.test(s))return 'power';
 if(tag==='FE'||tag==='FUNC'||/函数\s*\$?[fhgF]|所有映射/.test(s))return 'func';
 if(tag==='POLY'||/多项式/.test(s))return 'poly';
 if(/无平方因子|平方自由|质因数分解|素因子分解|阶乘|[nimk]!/.test(s)&&/质因|素因|素数|质数|指数|阶乘/.test(w))return 'prime';
 if(/余数/.test(s)&&/公倍数|最小公倍/.test(w))return 'div';
 if(tag==='INEQ'||/不等式/.test(s))return 'ineq';
 if(/绝对值/.test(s)||/绝对值/.test(warm)&&/\\vert|\|/.test(s))return 'abs';
 if(/根式|平方根|\\sqrt|√/.test(s)&&(/平方后|平方得|共轭|有理化|开方|根式|化简|根号|算术平方根/.test(w)||/根式|平方根/.test(s)))return 'root';
 if(tag==='WORD'||method==='word'&&/速度|行驶|时间|路程|工作效率|平均数/.test(s))return 'word';
 if(/最大(?:值|可能|的|正整数)|最小(?:值|可能|的|正整数)|至多能|最少需要|最多能/.test(s)&&/最大|最小|上界|下界|取等|可达|达到|构造|至多|至少/.test(w))return 'extreme';
 if(tag==='SEQ'||/数列|递推式/.test(s))return 'sequence';
 if(method==='induct'&&/归纳/.test(w)&&m.kind!=='q')return 'induct';
 if(method==='mod'&&/同余|余数|模\s*[正奇偶数0-9a-z]|\\(?:pmod|bmod)|≡/.test(w))return 'mod';
 if(method==='parity'&&/奇[偶数]|偶数/.test(w))return 'parity';
 if(/质数|素数|质因|素因/.test(s)&&/质数|素数|质因|素因|素幂/.test(w))return 'prime';
 if(/同余|模\s*[正奇偶数0-9a-z]|\\(?:pmod|bmod)|余数/.test(s)||tag==='MOD')return 'mod';
 if(/整除|倍数|约数|因数|互素/.test(s)||tag==='DIV')return 'div';
 if(method==='power'&&/幂|\^|²|³/.test(s))return 'power';
 if(method==='quadratic'&&/平方|二次|\^2|²/.test(w))return 'quadratic';
 if(section==='C'&&/多少|求.{0,12}总数|方案|排列|组合|选出|分组|有几|共有|计数/.test(s))return 'count';
 if(tag==='LOGIC')return 'logic';
 if(tag==='EQ'&&/方程|等式/.test(s)&&method!=='mod')return 'eq';
 if(tag==='ARITH')return method==='word'?'word':'arith';
 if(method&&['count','div','induct','prime','parity','ineq','mod','floor','poly','extreme','eq','graph','prob','arith','digits','power','move','func','quadratic'].includes(method))return method;
 if(section==='C'&&tag==='COMB'&&/证明|是否|能否|存在/.test(s))return 'logic';
 if(tag==='NT'&&!/整除|因数|因子|互素|倍数|公约|\\mid|除以/.test(w))return /等式|方程|解|^设|^令/.test(w)?'eq':'logic';
 return fallback[tag]||({A:'eq',C:'count',N:'div',G:'geo'})[section]||'logic'
}

// A hook may only quote a self-contained, bilingual expression before the
// original answer choices. No substring of an answer, explanation or clicked
// checkpoint is used to compose it.
function hooks(c){
 const z=c.zh.text.split(/(?:\n|\s{2,})\s*[AＡ][.．]/)[0],e=c.en.text.split(/(?:\n|\s{2,})\s*[AＡ][.．]/)[0];
 const compact=t=>t.replace(/\s|\$|\\(?:left|right|,|!|;|quad)\b/g,'');
 const en=compact(e),refs=[];
 for(const [,raw] of z.matchAll(/\${1,2}([^$]{1,64})\${1,2}/g)){
  let q=raw.trim().replace(/[。,.，?？;；]+$/,'').replace(/\\(?:left|right)\b/g,'');
  if(q.length>16||q.length<2||/[0-9]{3,}/.test(q)||!/[A-Za-z]/.test(q)||!en.includes(compact(q)))continue;
  if(/[^A-Za-z0-9_()+ :*^{}\\=<>!,\-\/]|\\(?![a-z])|\\(?!(?:leq?|geq?|ne[q]?|cdot|times|equiv|alpha|beta|gamma|theta|pi|sin|cos|tan|log|ln|mid|pm|sqrt|infty|ldots|cdots|in|pmod)\b)[a-z]/.test(q))continue;
  if(/(?:^[-+=>,]|[-+=:,]$|\\[a-z]+$|^\b(?:cm|kg|km|min|mm|hr|mph|kmh)\b|[<>]=?)$/i.test(q)||/(?:\^|_)(?:\(|\d\d)/.test(q)||!/[A-Za-z]/.test(q.replace(/\\[a-z]+/g,'')))continue;
  if(/[{}()]/.test(q)){
   let stack='',closed=true;for(const a of q){
    if(a==='{'||a==='(')stack+=a;
    if(a==='}'||a===')'){if(!stack||stack.at(-1)!==(a==='}'?'{':'(')){closed=false;break}stack=stack.slice(0,-1)}
   }
   if(!closed||stack)continue;
  }
  if(/^[a-zA-Z]{2,}[a-zA-Z0-9]+$/.test(q)&&!/^[A-Z]{2,5}$/.test(q))continue;
  if(!/[,=_()<>^+\/\\-]|^[A-Z]{2,5}$/.test(q))continue;
  const txt='$'+q+'$';if(!refs.includes(txt))refs.push(txt);
 }
 return refs
}

// A short subject taken from the actual stem supplies context on verbally
// posed questions, where an algebraic fragment would be misleading.
const focus=[
 [/骰子|骰面|骰点/,'骰子的点数','the die values'],[/扑克牌|纸牌|卡牌/,'牌面','the cards'],[/卡片/,'每张卡片','each card'],[/硬币/,'硬币','the coins'],
 [/概率|随机/,'随机试验的结果','the possible outcomes'],[/彩票|抽签/,'抽取结果','the draw'],[/场比赛|联赛|赛跑/,'比赛条件','the contest rules'],[/积分榜|得分|成绩/,'分数记录','the scores'],
 [/棋盘|方格纸/,'盘面上的格子','the grid cells'],[/方格|格子|小格/,'网格','the grid'],[/黑板/,'黑板上的记录','the board entries'],[/棋子/,'棋子的位置','the piece positions'],[/石子|石块/,'石子的分布','the stones'],
 [/糖果|颗糖/,'糖果数量','the candy count'],[/彩球|白球|黑球|红球|蓝球/,'各色球的数量','the counts by color'],[/染色|着色|涂色/,'着色规则','the coloring rule'],[/颜色/,'颜色的限制','the color restrictions'],
 [/合作者|作者|著作/,'作者名单','the authorship records'],[/同学|学生|男生|女生/,'学生人数','the student count'],[/名单/,'名单','the list'],[/参赛者|选手/,'参赛者','the contestants'],[/握手/,'握手关系','the handshakes'],[/互相认识|相识|朋友/,'人物间的关系','the relationships'],[/城市|城镇/,'各地之间的关系','the links between places'],[/道路|公路|路线/,'路线条件','the routes'],
 [/某年|月份|星期|周一|日历/,'日历中的顺序','the calendar'],[/时针|分针|钟面/,'钟面上的位置','the positions on the clock'],[/年龄|几岁|生日/,'年龄条件','the age constraints'],[/购买|售价|价钱|价格|卖出|单价|价款/,'价格与数量','prices and quantities'],[/利润|成本/,'收入和成本','revenue and cost'],[/存款|利率|利息/,'计息条件','the interest terms'],[/折扣|打折/,'折扣前后的价格','the prices before and after the discount'],
 [/速度|小时|分钟|路程/,'给定的时间或速度','the time or speed data'],[/工作效率|工程|合作完成/,'总工作量','the total work'],[/浓度|溶液/,'混合物的成分','the mixture'],[/重量|千克|公斤/,'质量关系','the mass data'],[/班级|小组/,'分组条件','the groups'],
 [/连续.{0,8}整数/,'连续整数','consecutive integers'],[/互不相同|两两不同|互异/,'互异条件','the distinctness condition'],[/无穷多个|无限多个/,'无穷性问题','the question of infinitude'],
 [/公差|等差数列/,'等差关系','the arithmetic progression'],[/等比数列|公比/,'等比关系','the geometric progression'],[/递推/,'递推关系','the recurrence'],[/数列/,'数列的各项','the terms of the sequence'],[/排列/,'排列的顺序','the order of the entries'],[/相邻/,'相邻条件','the adjacency condition'],[/子集/,'子集的限制','the subset conditions'],[/集合/,'集合的元素','the elements of the set'],
 [/末位|个位数字/,'末位','the final digit'],[/十进制/,'十进制表示','the decimal representation'],[/质因|素因/,'素因子','the prime factors'],[/素数|质数/,'素数','the primes'],[/完全平方/,'完全平方的限制','the perfect-square condition'],[/正因数|正约数/,'正因数','the positive divisors'],[/整除/,'整除条件','the divisibility condition'],[/余数/,'余数的限制','the remainder condition'],
 [/函数/,'函数的定义域','the domain of the function'],[/多项式/,'多项式的系数','the polynomial coefficients'],[/有理数/,'有理数','rational numbers'],[/非负/,'非负条件','the nonnegativity condition'],[/正整数/,'正整数条件','the positive integer condition'],[/不等式/,'不等式的两边','both sides of the inequality'],[/方程组/,'各个方程','the individual equations'],[/方程/,'方程的两边','both sides of the equation'],[/平均数/,'平均数','the stated mean'],[/最大值|最小值/,'取值范围','the range of possible values'],
 [/抛物线/,'抛物线','the parabola'],[/椭圆/,'椭圆','the ellipse'],[/立方体|正方体/,'正方体','the cube'],[/棱锥/,'棱锥','the pyramid'],[/切线/,'切点处的关系','the points of tangency'],[/圆心/,'圆心的位置','the center of the circle'],[/弦长|两条弦/,'弦的长度','the chord lengths'],[/垂直|直角/,'垂直条件','the right angles'],[/平行线|互相平行|相互平行/,'平行条件','the parallel lines'],[/面积/,'面积条件','the areas'],[/长度|边长/,'已知的长度关系','the length data'],
];
function context(c){
 const z=c.zh.text.split(/\n\s*A[.．]/)[0],res=[];
 for(const [test,zh,en] of focus)if(test.test(z)){
   res.push([zh,en]);
   if(res.length===2)break;
 }
 return res
}

const lead=[
 ['从','入手，','Start with ','. '],
 ['先看','。','Consider ','. '],
 ['对照题中的','，','Look at ','. '],
 ['研究','时，','Study ','. ']
];
function decorate(row,q,j){
 if(!q)return row;
 const f=lead[j%lead.length],z=Array.isArray(q)?q[0]:q,e=Array.isArray(q)?q[1]:q;
 return [f[0]+z+f[1]+(f[0]==='先看'&&row[0].startsWith('先')?row[0].slice(1):row[0]),f[2]+e+f[3]+row[1],...row.slice(2)]
}

// More precise pairs require a cue in the worked solution. A wrong plan
// always has its own reason or counterexample, independent of the answer key.
const techniques=[
 ['div mod extreme',/最小公倍|公倍数|lcm/i,
 ['把几条整除要求合并，比较共同倍数的间距与给定范围。','Combine the divisibilities and compare the spacing of common multiples with the allowed range.'],
 ['依次增加除数，每加一个正整数就让最小公倍数严格增大。','Increase the least common multiple strictly with each additional divisor.','6 和 10 的最小公倍数为 30，再加入 15 仍是 30。','The LCM of 6 and 10 stays at 30 when 15 is added.']],
 ['div prime mod',/最大公|gcd|互素|互质/i,
 ['先提取最大公因数，把剩余的互素部分分开处理。','Factor out the greatest common divisor and treat the coprime parts separately.'],
 ['利用互素性，把三个数没有共同素因子理解成两两互素。','Treat three integers with no shared prime divisor as pairwise coprime.','6、10、15 的最大公因数是 1，任意两个却都有公因数大于 1。','The gcd of 6, 10 and 15 is one. Each pair still shares a prime factor.']],
 ['div mod prime',/费马小定理|Fermat|欧拉定理/i,
 ['先分出底数与模数不互素的情况，再考虑缩小指数。','Separate noncoprime cases before reducing exponents by a power cycle.'],
 ['模任意素数时，无论底数如何都将指数对素数减一取余。','Reduce every exponent modulo the prime minus one, regardless of the base.','模 3 时，3 的平方余 0，指数换成 0 后却余 1。底数需要和素数互素。','Modulo 3, squaring 3 gives zero. Reducing the exponent to zero gives one. Check coprimality.']],
 ['mod parity',/平方剩余|完全平方|平方数|二次剩余/,
 ['选一个平方余数种类较少的模数，逐类筛掉不合条件的数。','Choose a modulus with few square residues and rule out impossible cases.'],
 ['把通过一个模数的平方余数检验当成完全平方的充分条件。','Accept a number as a square once it passes a square-residue test for one modulus.','5 和 1 模 4 同余，1 是平方数，5 却不是。','Five and one agree modulo four. Only one of them is a square.']],
 ['prime div parity',/阶乘|[nmk]!/,
 ['按素数的各次幂统计倍数个数，留意同一项提供的多个因子。','Count multiples of successive prime powers, including repeated factors in one term.'],
 ['计算阶乘中某个素数的指数时，将它的每个倍数只计一次。','Count each multiple once to find the exponent of a prime in a factorial.','4 本身提供了两个因子 2。若只数偶数个数就会漏掉一个。','Four contributes two factors of 2. Counting even terms once would miss one.']],
 ['digits mod',/各位数字之和|各位数之和|数位和|数字和/,
 ['用位值展开比较原数与数位和，检查二者之差的公因数。','Use place value to compare a number with its digit sum and inspect their difference.'],
 ['由两个整数数位和相等，推断它们除以 10 的余数相同。','Infer matching final digits from equal decimal digit sums.','12 与 21 的数位和都是 3，个位数字不同。','The numbers 12 and 21 have the same digit sum but different final digits.']],
 ['poly eq quadratic',/韦达|根与系数|两根之|两根的|Vieta/i,
 ['比较根与系数，先列出根的和与积对候选值的限制。','Use the coefficients to constrain the sum and product of the roots.'],
 ['把一次项系数直接当作任意首一二次方程的两根之和。','Use the linear coefficient itself as the root sum of any monic quadratic.','展开两个一次因式的乘积，根的和应取一次项系数的相反数。','Expand the two linear factors. Their root sum is the negative of the linear coefficient.']],
 ['poly eq quadratic',/判别式|\\Delta|[Δ∆]\s*=/,
 ['先检查二次项系数能否为零，再用判别式限制实根。','Check for a zero leading coefficient before using the discriminant to study real roots.'],
 ['判别式非负时，将对应的实根都列为有理数。','Classify both roots as rational whenever the discriminant is nonnegative.','方程 $x^2=2$ 有两个实根，却没有有理根。','The equation $x^2=2$ has real roots but no rational roots.']],
 ['func',/单射|一一映射|一一对应|injective/i,
 ['让两个输入的函数值相等，找一组能把原输入分离出来的代入。','Set two outputs equal and look for a substitution that isolates the inputs.'],
 ['若函数为单射，就在陪域的任意一点使用反函数。','Once injectivity is known, use the inverse at any point in the codomain.','从正整数到正整数的倍增函数是单射，但 1 没有原像。','Doubling is injective on positive integers, but 1 has no preimage.']],
 ['func',/f\(f\(|g\(g\(|迭代|复合关系/,
 ['将合法的函数值重新代入，比较两种求复合函数值的顺序。','Substitute admissible outputs back into the equation to compare composed values.'],
 ['用函数值的平方表示同一函数的二次复合。','Replace the second iterate of a function by the square of its output.','对 $f(t)=t+1$，输入 1 后连续作用两次得到 3，第一次输出的平方却是 4。','For $f(t)=t+1$, iterating twice at 1 gives 3, whereas squaring the first output gives 4.']],
 ['ineq extreme',/均值不等式|算术.{0,8}几何平均|AM[-–— ]GM|算几平均/i,
 ['挑出乘积容易控制的非负项，试用均值不等式并检查取等条件。','Group nonnegative terms with a controlled product and check when AM–GM is sharp.'],
 ['正数的和固定时，用各项相等来使它们的乘积最小。','For positive numbers with a fixed sum, minimize the product by equalizing the terms.','1 和 3 的乘积小于 2 和 2 的乘积。相等时达到的是最大值。','One times three is less than two times two. Equality gives a maximum.']],
 ['ineq extreme',/柯西|Cauchy|施瓦茨|Titu/i,
 ['将各项分成两列配对，试用柯西不等式并核对比例条件。','Pair the terms in two lists for Cauchy–Schwarz and check proportionality.'],
 ['柯西不等式中两列数的和相同，就可让不等式取等。','Use equal sums of two lists to force equality in Cauchy–Schwarz.','两列 $(1,2)$ 和 $(2,1)$ 的和相同，却不成比例。','The lists $(1,2)$ and $(2,1)$ have equal sums but are not proportional.']],
 ['sequence count',/等差数列|首末|公差/,
 ['检查相邻差是否固定，再用首尾配对来整理总和。','Test for a common difference and try pairing terms from opposite ends.'],
 ['用末项与首项的差除以公差，将商直接当作等差数列项数。','Divide last minus first by the common difference and use the quotient as the term count.','该商数的是间隔。例如 2、4、6 有两个间隔，却有三项。','The quotient counts gaps. The list 2, 4, 6 has two gaps but three terms.']],
 ['sequence power',/等比|公比/,
 ['尝试将等比部分乘以公比再作差，单独核对公比等于一的情况。','For a geometric sum, shift by the common ratio and subtract. Check a unit ratio separately.'],
 ['用首项除以一减公比求任意有限等比数列的和。','Divide the first term by one minus the ratio for every finite geometric sum.','1 与二分之一相加得 1.5，该公式却给出 2。有限项的尾项不能略去。','One plus a half is 1.5. This formula gives 2 and omits the finite endpoint correction.']],
 ['sequence induct mod',/递推|前两项|相邻两项/,
 ['把决定下一项所需的前项合成一个状态，追踪它如何变化。','Group the terms that determine the next term into a single state and track its evolution.'],
 ['在二阶递推中，只要当前项与起始项相同，就从头重复整列。','Restart a second-order sequence as soon as its current value returns to the first term.','以 1、1 开始、以后每项等于前两项之和时，第二项重复了 1，第三项却为 2。','Starting with 1, 1 and adding the last two terms gives 2 next. The first repeated value does not reset the state.']],

 ['count logic extreme',/抽屉|鸽巢|至少.{0,6}(?:个|对).{0,6}(?:相同|同一)/,
 ['明确哪些对象放进哪些组，比较对象数与各组能容纳的上限。','Identify the boxes and compare their total capacity with the number of objects.'],
 ['当物品数与盒子数相等时，用抽屉原理保证每盒恰有一件。','Use equal numbers of items and boxes to guarantee one item per box.','两件物品可以同在一个盒子里，另一个盒子空着。','Both items can share a box and leave the other empty.']],
 ['count graph',/双计数|两种方法|从两.{1,6}计数|计[了算]两次|无序对/,
 ['按不同的对象固定一端，从两边分别统计同一批配对。','Count the same pairs twice, fixing objects on opposite sides in turn.'],
 ['把同一批配对从两端各数一次，将两个总数相加作为配对数。','Count the pairs from each side and add the two totals to obtain the number of pairs.','每对已经从两边各出现一次，两个数应当相等，相加会计重。','Each side counts every pair. The totals should agree, and adding them counts twice.']],
 ['count prob',/容斥|补集|反面|至少一次|减去.{1,8}情况/,
 ['先数全部可能，再扣去不合条件的情形，检查扣除时的重叠。','Count a larger set and subtract excluded cases, checking for overlap.'],
 ['给三个集合做容斥时，加上各集合大小、减去两两交集后就结束。','For three sets, stop after subtracting the pairwise intersections from the sum of the sizes.','同时属于三个集合的元素会被加三次再减三次，最后还须补回一次。','An element in all three sets is added three times and removed three times. Restore it once.']],
 ['count move parity',/染色|着色|黑白|涂色/,
 ['给位置分类着色，跟踪每一类在规则下的数量限制。','Color the positions in classes and track the restrictions on each color.'],
 ['给方格棋盘作黑白交替染色后，认定每个矩形内两色格数都相同。','Color a grid like a chessboard and assume every rectangle has equal counts of both colors.','三行三列的矩形有九格，无法平分给两种颜色。','A three-by-three rectangle has nine cells, which cannot split equally.']],
 ['geo',/圆周角|共圆|同弧|内接四边形|切线/,
 ['寻找同一条弦所对的角，先辨明顶点在弦的哪一侧。','Look for angles subtending one chord and check the side of each vertex.'],
 ['把同圆中等弦所对的圆周角都按相等处理，不区分顶点位置。','Treat all inscribed angles subtending equal chords as equal, regardless of the vertex position.','同一条弦两侧的圆周角互补，弦不是直径时它们通常不相等。','Angles subtending one chord from opposite sides are supplementary. A nondiameter need not give equal angles.']],
 ['geo',/三角形相似|相似三角形|相似比|对应边/,
 ['先找能配对的角，确定三角形的对应次序后再列边长比。','Match the angles and order the corresponding vertices before comparing side ratios.'],
 ['若两个三角形有两组对应边成比例，就据此判定相似。','Infer similarity from two proportional pairs of sides alone.','两边都为 1 的两个等腰三角形可以有不同的顶角。两边对应还需夹角相等。','Two isosceles triangles with equal sides of length 1 can have different vertex angles. Check the included angle.']],
 ['div eq quadratic',/因式分解|因数对|整数因子|正因数对|因式|公因子/,
 ['尝试把等式整理成乘积形式，再检查每一组可能的因子。','Try a product form and test the resulting factor choices against the conditions.'],
 ['只要两个整数因子的乘积为正，就把两个因子都限制为正数。','Restrict both integer factors to positive values whenever their product is positive.','两个负数相乘也为正。若要排除负数，还得使用额外条件。','Two negative factors also give a positive product. Excluding them requires another condition.']],
 ['poly eq power',/最高次|比较系数|一次项|常数项|系数比较/,
 ['对照相同次数的项，先确认等式成立的取值范围足以比较系数。','Match equal powers after verifying that coefficient comparison is justified.'],
 ['多项式乘积的常数项按两个因式常数项之和计算。','Add the constant terms of two factors to find the constant term of their product.','代入零可知两个常数项应相乘。例如常数项 2 和 3 给出 6。','Evaluating at zero shows that constants multiply. For example, 2 and 3 give 6.']],
 ['func eq calc',/严格递增|严格递减|严格单调|单调性/,
 ['检查整个定义域上的严格单调性，利用它限制相同函数值的原像。','Test strict monotonicity on the domain to limit preimages of one value.'],
 ['把单调不减当成严格递增，按函数值相同推出输入相同。','Treat nondecreasing as strictly increasing to recover equal inputs from equal outputs.','常值函数单调不减，却可在不同输入处取相同值。','A constant function is nondecreasing but takes equal values at distinct inputs.']],
 ['extreme logic set',/最大元|最小元|最大元素|最小元素/,
 ['选一个极端元素，研究用它与其他元素组合后受到的限制。','Pick an extreme element and examine the restrictions on combinations with it.'],
 ['给每个非空有界实数集合都选出一个最大元素作为起点。','Begin by choosing a largest element in every nonempty bounded set of real numbers.','开区间 $(0,1)$ 有上界但没有最大元素。需要先确认最大值存在。','The interval $(0,1)$ is bounded but has no largest member. Existence needs checking.']],
 ['root',/平方|\\sqrt|√/,
 ['先核对平方前的符号限制，再观察展开后的交叉项。','Check sign restrictions before squaring and examine the cross terms.'],
 ['有两个带符号的量时，将它们的差平方，按平方差化简。','Simplify the square of a difference as a difference of squares.','3 减 1 后平方得 4，两者的平方差却为 8。','The square of 3 minus 1 taken together is 4. The difference of their squares is 8.']],
 ['ineq extreme',/等号|取等|相等时/,
 ['先找可能同时取等的条件，再看这些条件提示了怎样的分组。','Explore simultaneous equality cases and use them to guide the grouping.'],
 ['把等号成立的一组取值代入验证，就此证明对所有取值成立。','Verify one equality case and use it as the proof for all admissible values.','单个例子只能验证一个取值。即使 $x=1$ 时 $x^2=x$，也不能推出该式恒成立。','A single example checks one input. Even $x^2=x$ at $x=1$ does not give an identity.']],
 ['word average arith',/总数|总量|总价|总和|平均|合计/,
 ['先分别求每一组的总量，再核对各组之和与题设是否一致。','Recover each group total and compare their sum with the stated constraints.'],
 ['保持若干个数之和不变，任意调整两项并保持原来的乘积。','Redistribute two entries at fixed sum while assuming their product stays unchanged.','1、3 和 2、2 的和相同，乘积却分别为 3 和 4。','The pairs 1, 3 and 2, 2 have equal sums but products 3 and 4.']],
];
function extra(c,group){
 const v=c.zh,actual=v.derivation||v.routes[0].steps.filter(s=>!s.method).map(s=>s.why).join(' ');
 const result={valid:[],dead:[]};
 for(const [tags,test,good,bad] of techniques){
  if(!tags.split(' ').includes(group)||!test.test(actual))continue;
  result.valid.push(good);result.dead.push(bad)
 }
 return result
}

function reframe(c,m){
 const op=c.open,group=family(c,m);
 const choices=lessons[group];
 if(!choices||choices.valid.length<op.valid.length||choices.dead.length<op.dead.length)return;
 // The game owns its own RNG. This independent generator never touches the
 // career seed, the shuffled tile indices, opening order, or skill levels.
 let n=2166136261;
 for(const ch of c.id)n=Math.imul(n^ch.charCodeAt(0),16777619);
 const pick=cap=>{n^=n<<13;n^=n>>>17;n^=n<<5;return (n>>>0)%cap};
 const mix=arr=>{const r=arr.slice();for(let i=r.length-1;i>0;i--){const j=pick(i+1);[r[i],r[j]]=[r[j],r[i]]}return r};
 const points=mix(hooks(c));
 if(points.length<2)points.push(...context(c));
 const leadOrder=mix([0,1,2,3,4,5,6,7,8]);
 const hookAt=mix([true,false,true,false,false,true,false,true,true]);
 const pairs=extra(c,group);
 const todo=[];
 for(const type of ['valid','dead']){
  const stock=mix(choices[type]);
  // Keep the worked method in the initial pool alongside topic alternatives.
  // Both sides get a topic-specific claim. The display shuffle is independent.
  if(pairs[type].length){
    const selected=mix(pairs[type]);
    const n=Math.min(op[type].length,selected.length);
    for(let j=0;j<n;j++)stock[j]=selected[j]
  }
  for(const [i,old]of op[type].entries()){
   const k=todo.length;
   const ref=points.length&&hookAt[k]?points[leadOrder[k]%points.length]:null;
   const [zh,en,wz,we]=decorate(stock[i],ref,leadOrder[k]);
   todo.push({old,zh,en,why:wz?{zh:wz,en:we}:null})
  }
 }
 for(const x of todo){
  x.old.zh=x.zh;x.old.en=x.en;
  if(x.why)x.old.why=x.why;
 }
 op.reviewed=true
}
function improveBank(c,m){
 if(!c?.open||!m||!c.zh||!c.en||c.open.reviewed||c.open.origin!=='reasoning')return c;
 if(ids.includes(c.id)){
  const patched=candidateFix(c);
  if(patched!==c)Object.assign(c,patched);
 }
 if(c.open.reviewed)return c;
 if(c.id==='c051967fc3b60e8e2f'||c.id==='8011a6066c1a4f70a0'){
  if(c.id==='c051967fc3b60e8e2f')for(const v of c.open.valid)v.zh=v.zh.replace('m^3<nle (m+1)^3','m^3<n\\le (m+1)^3');
  c.open.reviewed=true;
  return c
 }
 reframe(c,m);
 return c
}
return improveBank;
})();

