// Reviewed bilingual cards. This pass runs on decoded lessons before dealOpenings.
// Saved answers refer to route, step and option indices. Only display strings change.
function improveChina(source,meta){
 const c=source,o=c?.open;
 if(!o?.valid?.length||!o.dead?.length||meta?.id&&meta.id!==c.id)return c;
 // Guard against borrowing an index from a later or differently laid-out edition.
 function layout(valid,dead,sig){
  if(o.valid.map(v=>v.i).join('')!==valid||o.dead.map(v=>v.i).join('')!==dead)return false;
  return ['zh','en'].every(l=>c[l]?.routes?.map(r=>r.steps.map(s=>(s.method?'M':'')+s.options?.length+'/'+s.ok?.join('.')).join(' ')).join('|')===sig)
 }
 function openings(good,bad){
  if(good.length!==o.valid.length||bad.length!==o.dead.length)return;
  good.forEach(([zh,en],i)=>Object.assign(o.valid[i],{zh,en}));
  bad.forEach(([zh,en,a,b],i)=>{
   const q=o.dead[i];
   Object.assign(q,{zh,en});
   Object.assign(q.why??={},{zh:a,en:b})
  })
 }
 function both(fn){
  for(const l of ['zh','en'])fn(c[l].routes,(zh,en)=>l==='zh'?zh:en,l)
 }
 function step(s,ask,options,why,context=''){
  if(!s||options.length!==s.options.length||new Set(options).size!==options.length)return;
  s.ask=ask;s.options=options;s.why=why;
  if(context)s.setup=context;
  else if(s.setup)delete s.setup
 }
 function prefix(s,v){
  if(s&&!s.ask.startsWith(v))s.ask=v+'\n'+s.ask
 }
 switch(c.id){
 case '0ac977750321718c16':{
  if(!layout('101','101101','M6/1.3.5 10/0.5 5/0|5/0 5/0'))break;
  // Translating a free right-hand parameter does not disprove a finiteness lemma.
  // Replace that distractor in BOTH the opening pool and the scored checkpoint.
  openings([
   ['把相邻两项的比连乘，先找首末两项之比可能取哪些值。','Multiply the ratios of successive terms and bound the possible values of the first-to-last ratio.'],
   ['用相邻两项的差估计最大公因数，检查何时能同时取等。','Bound each gcd by the gap between its arguments and examine simultaneous equality.'],
   ['找出相邻两项的比能写成什么形式，再用全体互质的条件确定数列的尺度。','Find a useful form for each successive ratio. Use the common gcd to fix the scale of the tuple.']
  ],[
   ['由全体数的最大公因数为 $1$，断定任意相邻两项都互质。','Conclude from the common gcd being $1$ that every adjacent pair is coprime.','$(4,2,1)$ 满足题设，但前两项的最大公因数为 $2$。','The tuple $(4,2,1)$ meets every condition, but its first two entries have gcd $2$.'],
   ['把每对相邻数的最大公因数都严格估计为小于两数之差。','Bound each gcd strictly below the difference of the two adjacent numbers.','$(2,1)$ 满足题设，最大公因数正好等于差。','For the admissible tuple $(2,1)$, the gcd equals the gap.'],
   ['由递减性推出 $a_i$ 是 $a_{i+1}$ 的整数倍。','Infer that each term is a multiple of the next one because the sequence decreases.','$(3,2,1)$ 的三个最大公因数之和是 $3$，但 $2$ 不整除 $3$。','For $(3,2,1)$ the three gcds sum to $3$, yet $2$ does not divide $3$.'],
   ['把最后一项的最大公因数也当作首末两项之差。','Replace the final gcd by the difference of the first and last terms.','取 $(4,2,1)$，末项与首项的最大公因数为 $1$，差为 $3$。','In $(4,2,1)$ the last gcd is $1$, while the first and last entries differ by $3$.'],
   ['只要每个因子 $1+1/k$ 不超过 $2$，正整数 $k$ 就只有有限种取法。','A bound of $2$ on a factor $1+1/k$ leaves only finitely many choices for the positive integer $k$.','每个正整数 $k$ 都满足 $1+1/k\\le2$。要控制最小的分母，还须利用乘积固定且大于 $1$。','Every positive integer $k$ satisfies $1+1/k\\le2$. To bound the smallest denominator, use the fixed product greater than $1$.'],
   ['固定相邻各项的比以后，就算撤去全体互质的条件，正整数列也唯一确定。','Fixed successive ratios determine a unique integer tuple even without the common gcd condition.','去掉互质条件，$(2,1)$ 和 $(4,2)$ 有相同的比，都满足最大公因数之和的等式。','Without the gcd condition, $(2,1)$ and $(4,2)$ have the same ratio and both satisfy the sum identity.']
  ]);
  both((r,t)=>{
   const start=t('令 $d_i=a_i-a_{i+1}$，其中 $i<n$。每个相邻最大公因数不超过 $d_i$，最后一个不超过 $a_n$。这些上界之和恰为 $a_1$。','Write $d_i=a_i-a_{i+1}$ for $i<n$. Each adjacent gcd is at most $d_i$ and the last is at most $a_n$. The bounds sum to exactly $a_1$.');
   const reason=t('总和取等，故每项取等。于是 $d_i\\mid a_{i+1}$ 且 $a_n\\mid a_1$。令 $k_i=a_{i+1}/d_i$，便有 $a_i/a_{i+1}=1+1/k_i$。这些比相乘得到整数 $M=a_1/a_n$，满足 $2\\le M\\le 2^{n-1}$。','All bounds must be equalities. Hence $d_i\\mid a_{i+1}$ and $a_n\\mid a_1$. Putting $k_i=a_{i+1}/d_i$ gives $a_i/a_{i+1}=1+1/k_i$. The ratios multiply to the integer $M=a_1/a_n$, with $2\\le M\\le2^{n-1}$.');
   const ratios=['$d_i\\mid a_{i+1}$','$d_i>a_{i+1}$','$d_i\\nmid a_{i+1}$','$d_i=2a_{i+1}$','$d_i>a_i$'];
   step(r[0].steps[1],start+'\n'+t('对 $i<n$，哪一项一定成立？任选一项。','For $i<n$, which conclusion must hold? Choose any one.'),[...ratios,'$a_n\\mid a_1$','$a_n\\nmid a_1$','$a_1\\mid a_n$','$a_1=a_n$','$a_1<a_n$'],reason);
   step(r[1].steps[0],start+'\n'+t('有人说总和取等仍允许其中一项严格小于上界。哪项能纠正这一步？','A draft allows one gcd to be strictly below its bound. Which conclusion corrects this step for every $i<n$?'),ratios,reason);
   const lemma=t('把 $M$ 固定下来并将分母重新排序。若 $1\\le k_1\\le\\cdots\\le k_r$ 且 $\\prod_{j=1}^r(1+1/k_j)=M>1$，哪条估计总成立，并能给 $k_1$ 一个上界？','Fix $M$ and reorder the denominators. Suppose $1\\le k_1\\le\\cdots\\le k_r$ and $\\prod_{j=1}^r(1+1/k_j)=M>1$. Which estimate always holds and bounds $k_1$ from above?');
   const finish=t('最大因子是 $1+1/k_1$，所以 $k_1\\le1/(M^{1/r}-1)$。逐一固定 $k_1$，除去这一因子。若还有因子，剩下的乘积仍固定且大于 $1$，可以继续。每个分母都只有有限种取法，恢复原顺序也只有有限种排列。每组比确定一条比例列，除去公因数后只剩一组互质整数解。','The largest factor is $1+1/k_1$, so $k_1\\le1/(M^{1/r}-1)$. Fix each possible $k_1$ and divide its factor out. As long as factors remain, their product is fixed and greater than $1$, so repeat. There are finitely many denominator lists and permutations. Each fixes all ratios, and dividing out the common gcd gives just one primitive tuple.');
   const opts=['$M\\le(1+1/k_1)^r$','$M>(1+1/k_1)^r$','$M\\le(1-1/k_1)^r$','$M<1$','$M\\ge(2+1/k_1)^r$'];
   step(r[0].steps[2],lemma,opts,finish,reason);
   step(r[1].steps[1],lemma,opts,finish,reason)
  });break
 }
 case '3b84de0286bb9f85f3':{
  if(!layout('01','010101','M6/0.2.5 10/0.5 10/0.5|5/0 10/0.5'))break;
  openings([
   ['先判断哪些变量能取 $1$，再平方并把 $t$ 写成四个因子的乘积。','Check which variables can equal $1$. Square and express $t$ as a product of four factors.'],
   ['先限制 $t$ 的取值，再看其余变量都很大时乘积会接近什么数。','Bound $t$ first. Examine the limiting product when all the other variables are large.']
  ],[
   ['令 $A=1$，约去等式两边的零因子。','Take $A=1$ and cancel the zero factors on both sides.','此时左端为零，右端仍为正。','The left side vanishes while the right side stays positive.'],
   ['对所有 $n\\ge2$，用 $(n+1)/(n-1)<1$ 估计乘积。','Use $(n+1)/(n-1)<1$ for all $n\\ge2$ to bound the product.','分子比分母大 $2$。','The numerator exceeds the denominator by $2$.'],
   ['平方时用 $(1+1/x)^2=1+1/x^2$。','Square using $(1+1/x)^2=1+1/x^2$.','展开时还有交叉项 $2/x$。','The square also contains the cross term $2/x$.'],
   ['若一个正整数自变量的函数趋于 $1$，它从某项起必恒等于 $1$。','Any sequence converging to $1$ must eventually equal $1$.','例如 $1+1/n$ 趋于 $1$ 且每一项都大于 $1$。','For example, $1+1/n$ tends to $1$ but is always larger.'],
   ['由 $A\\ge2$ 推出 $A^2/(A^2-1)\\ge2$。','Deduce that $A^2/(A^2-1)\\ge2$ from $A\\ge2$.','取 $A=2$，这个比值为 $4/3$。','At $A=2$ the ratio is $4/3$.'],
   ['只要四个因子都大于 $1$，就可以断言它们的乘积严格大于 $4$。','If four factors exceed $1$, their product must exceed $4$.','四个因子都取 $5/4$，乘积小于 $4$。','Four factors equal to $5/4$ give a product below $4$.']
  ]);
  both((r,t)=>{
   const args=t('设 $f_i(n)>1$ 且 $f_i(n)\\to1$。固定 $c>1$，考虑 $\\prod_{i=1}^r f_i(n_i)=c$。取 $N$ 使一切 $n\\ge N$ 都有 $f_i(n)<c^{1/r}$。任选一条必然成立的结论。','Suppose $f_i(n)>1$ and $f_i(n)\\to1$. Fix $c>1$ and consider $\\prod_{i=1}^r f_i(n_i)=c$. Choose $N$ so that $f_i(n)<c^{1/r}$ for every $n\\ge N$. Choose any statement that must hold for a solution.');
   const choices=['$\\min_i n_i<N$','$\\min_i n_i>N$','$\\min_i n_i=N$','$\\min_i n_i\\ge N$','$\\min_i n_i=2N$','$\\max_i f_i(n_i)\\ge c^{1/r}$','$\\max_i f_i(n_i)<c^{1/r}$','$\\max_i f_i(n_i)=1$','$\\max_i f_i(n_i)\\le 1$','$\\max_i f_i(n_i)=1/c$'];
   const sol=t('至少一项不小于 $c^{1/r}$，否则乘积小于 $c$。这项的下标与自变量只有有限种取法。除去它再对剩余因子的个数归纳。所需函数为 $n^2/(n^2-1)$ 和 $(n+1)/(n-1)$，都从上方趋于 $1$。而整数 $t$ 只有有限种取法，故解有限。','At least one factor is at least $c^{1/r}$, or the product would be less than $c$. There are finitely many choices of its index and argument. Divide it out and induct on the remaining number of factors. Both $n^2/(n^2-1)$ and $(n+1)/(n-1)$ approach $1$ from above. Since $t$ has only finitely many possible integer values, this proves finiteness.');
   for(const route of r)step(route.steps.at(-1),args,choices,sol,route.steps.at(-2).why)
  });break
 }
 case '9e5e18d64c8c056e17':{
  if(!layout('0','0000','M5/1.3 5/0 5/0|5/0 5/0'))break;
  openings([
   ['把每个合法词同只改一个位置得到的词归为一组，再检查不同组能否重叠。','Group each legal word with all strings obtained by changing just one position. Check whether different groups can overlap.']
  ],[
   ['只要两个不同的词用了相同个数的 $A$，它们就一定有三个位置不同。','Two different words with the same number of letters $A$ must differ in at least three positions.','词 $A0$ 和 $0A$ 各含一个 $A$，只在两个位置不同。','The words $A0$ and $0A$ have one $A$ each but differ in only two positions.'],
   ['从一个词出发，只改动一个位置，可以得到 $2n$ 个不同的新词。','A single change to a word of length $n$ produces $2n$ distinct new strings.','每个位置只有一种其他字符，改动一个位置只得到 $n$ 个新词。','There is just one alternative at each position, so there are only $n$ new strings.'],
   ['要求所有合法词在同一个固定位置上两两不同，就能处理全部可能的词典。','In every possible dictionary there is one fixed position where all legal words differ pairwise.','例如 $00000,AAA00,A00AA$ 两两至少相差三个位置，但任一位置都只有两种字符。','The words $00000,AAA00,A00AA$ differ pairwise in at least three positions, but a position admits only two symbols.'],
   ['两个合法词至少相差三位，所以把每个词改动至多两位所得的两组字符串一定不相交。','Since legal words differ in at least three places, the sets obtained by changing up to two positions must be disjoint.','从 $AAA$ 改一位、从 $000$ 改两位都可以得到 $AA0$。','The string $AA0$ is one change from $AAA$ and two from $000$.']
  ]);
  both((r,t)=>{
   const definition=t('对词 $w$，令 $B(w)$ 包含 $w$ 本身和每个只改动一位所得的字符串。','For a word $w$, let $B(w)$ contain $w$ and every string obtained by changing one position.');
   const group=definition+t('对任意 $n\\ge1$，哪条计数公式恒成立？',' Which count holds for all $n\\ge1$?');
   const count=['$|B(w)|=n+1$','$|B(w)|=n$','$|B(w)|=2n+1$','$|B(w)|=n-1$','$|B(w)|=2^n$'];
   const why=t('每个位置只有一种改法，改动不同位置得到不同的串。再加上原词，共 $n+1$ 个。','Each position admits just one change. Changing different positions gives distinct strings. Include the original word to obtain $n+1$.');
   const next=t('先不要求原词合法。若两个词 $u,v$ 的两组有公共串 $z$，从 $u$ 到 $z$ 再到 $v$ 能得到什么必然结论？','Temporarily allow any words $u,v$. If $z$ belongs to both groups, what follows by going from $u$ to $z$ and then to $v$?');
   const options=t(['两次最多各改一位，所以 $u,v$ 至多相差两位。','只要两组有公共串，两组就一定完全相同。','从 $u$ 到 $z$ 必须改动两个位置。','从 $z$ 到 $v$ 至少改变三位。','只有合法词才能属于某一组。'],['Each leg changes at most one position, so $u$ and $v$ differ in at most two.','An intersection of two groups forces the groups to be identical.','Getting from $u$ to $z$ requires two changes.','At least three positions change between $z$ and $v$.','Only legal words may belong to a group.']);
   const finish=t('这与至少相差三位矛盾，所以各组两两不交。设有 $m$ 个合法词，则 $m(n+1)\\le2^n$，即得上界。','This contradicts the required distance of at least three, so the groups are disjoint. For $m$ legal words, $m(n+1)\\le 2^n$, proving the bound.');
   for(const row of r){
    step(row.steps.at(-2),group,count,why);
    step(row.steps.at(-1),next,options,finish,definition)
   }
  });break
 }
 case '44cbc40caba07cd5f4':{
  if(!layout('010','010010','M6/0.3.5 5/0 10/0.5|5/0 10/0.5'))break;
  openings([
   ['把两个条件写成一个等式，给乘积配方，再分解平方差。','Combine the two conditions in one equation. Complete the square and factor the difference of squares.'],
   ['先固定 $k$，研究两整数的积固定时，什么时候仍能有无限多对因子。','Fix $k$. For which fixed products can there still be infinitely many pairs of integer factors?'],
   ['比较两个平方的差，先排除只能给出有限多个数的参数，再检验其余情形。','Compare two squares. Exclude parameters allowing only finitely many numbers, then check the remaining cases.']
  ],[
   ['若两个因子之差为 $k$，可把乘积写为 $a(a+2k)$。','Represent two factors differing by $k$ as $a$ and $a+2k$.','这两个因子之差为 $2k$。','These factors differ by $2k$.'],
   ['若 $n$ 比平方数小 $k$，则 $n-k$ 是那个平方数。','If $n$ is $k$ less than a square, then $n-k$ is that square.','那个平方数是 $n+k$。','The square in the definition is $n+k$.'],
   ['任意两个正整数的乘积都小于它们的和。','The product of any two positive integers is less than their sum.','取 $3,4$，乘积 $12$ 大于和 $7$。','For $3,4$ the product $12$ exceeds the sum $7$.'],
   ['把 $a(a+k)$ 写成 $(a+k/2)^2$。','Rewrite $a(a+k)$ as $(a+k/2)^2$.','展开平方会多出 $k^2/4$。','The square has the extra term $k^2/4$.'],
   ['任何固定整数都只有有限种写成两个整数乘积的方法，包括零。','Every fixed integer, including zero, has finitely many integer factor pairs.','对每个正整数 $j$，都有 $0=0\\cdot j$。','For every positive integer $j$, we have $0=0\\cdot j$.'],
   ['两个整数的平方相等，就能直接判定这两个整数相等。','Two integers whose squares are equal must be equal.','互为相反数的整数也有相等的平方，例如 $1$ 和 $-1$。','Opposite integers such as $1$ and $-1$ also have equal squares.']
  ]);
  both((r,t)=>{
   const start=t('设 $a(a+k)=b^2-k$，其中 $a>0$，$b\\ge0$ 为整数。把等式乘以 $4$ 并配方，$(2a+k-2b)(2a+k+2b)$ 等于什么？','Write $a(a+k)=b^2-k$ for integers $a>0$ and $b\\ge0$. Multiply by $4$ and complete the square. What is $(2a+k-2b)(2a+k+2b)$?');
   const product=['$k(k-4)$','$k(k+4)$','$k^2$','$k(k-2)$','$k^2+2k$'];
   const first=t('展开得到 $(2a+k)^2-4b^2=k^2-4k$。','Expansion gives $(2a+k)^2-4b^2=k^2-4k$.');
   const finish=t('若乘积非零，它只有有限种整数因子分解，每种分解又确定 $a,b$。哪一项能正确确定例外的正整数 $k$ 或检验它的充分性？任选一项。','A nonzero product has finitely many integer factorizations, each fixing $a,b$. Which statement identifies the exceptional positive $k$ or verifies that it works? Choose any one.');
   const options=['$k=4$','$k=1$','$k=2$','$k=3$','$k=5$','$a(a+4)+4=(a+2)^2$','$a(a+2)+2=(a+1)^2$','$a(a+6)+6=(a+3)^2$','$a(a+8)+8=(a+4)^2$','$a(a+10)+10=(a+5)^2$'];
   const end=t('必须有 $k(k-4)=0$，正整数解为 $k=4$。反过来，$a(a+4)+4=(a+2)^2$，且乘积随正整数 $a$ 严格增加。','We need $k(k-4)=0$, whose positive solution is $k=4$. Conversely, $a(a+4)+4=(a+2)^2$, and the product increases strictly with positive integer $a$.');
   for(const row of r){
    step(row.steps.at(-2),start,product,first);
    step(row.steps.at(-1),finish,options,end,first)
   }
  });break
 }
 case '5cc9aec7135f7eadc9':{
  if(!layout('011','011011','M6/2.4.5 5/0 15/0.5.10 10/0.5|10/0.5 15/0.5.10 5/0'))break;
  openings([
   ['把两罐石子数看作格点，按总数的奇偶染色，比较路径在两种颜色上所能停留的次数。','Represent jar contents by grid points. Color by the parity of the total and compare the numbers of visits to each color.'],
   ['固定蓝罐中的石子数，把合法格点逐行排好，尝试相邻两行反向走。','Arrange the legal states in rows by the blue count and try traversing neighboring rows in opposite directions.'],
   ['先确定每一步必须怎样改变总数，再检查一条逐行路径遗漏了哪些边界格点。','Track how each move changes the total, then check which boundary points a path through successive rows misses.']
  ],[
   ['每次操作使两罐石子总数的奇偶性保持不变。','Every move preserves the parity of the total in the two jars.','总数每次增加或减少 $1$，奇偶性随之改变。','The total changes by one, so its parity changes too.'],
   ['从两罐都空的状态出发，可以先给蓝罐放一颗。','Start from empty jars by putting the first stone in the blue jar.','此时蓝罐比红罐多一颗，违反大小限制。','The blue jar would have more stones than the red jar.'],
   ['一次操作可以把一颗石子从红罐移到蓝罐。','Transfer a stone from the red jar to the blue jar in a single move.','要先放回石堆，再放进另一罐，需要两次操作。','Returning a stone to the pile and then adding it to the other jar takes two moves.'],
   ['两罐中的总数相同，游戏状态就一定相同。','States with the same total must coincide.','$(2,0)$ 和 $(1,1)$ 总数相同，两个罐子的内容却不同。','The legal states $(2,0)$ and $(1,1)$ have equal totals but different contents.'],
   ['当蓝罐中有 $b$ 颗时，红罐中的数量仍可增至 $100$，与 $b$ 无关。','The red count may reach $100$ regardless of the blue count $b$.','红罐中至多有 $100-b$ 颗。','The red jar has at most $100-b$ stones.'],
   ['一次操作可沿格点图的对角线移动，同时改变两个罐子的数量。','Move diagonally in the grid by changing both counts at once.','一次操作只改变一个罐子的数量。','Only one jar changes per move.']
  ]);
  both((r,t)=>{
   const counts=t('用 $(r,b)$ 表示红、蓝罐数量。对总数 $s$，可选的 $b$ 从 $0$ 到 $\\lfloor s/2\\rfloor$。偶数总量的状态共 $1326$ 个，奇数总量的状态共 $1275$ 个。','Write $(r,b)$ for the red and blue counts. For total $s$, the blue count runs from $0$ to $\\lfloor s/2\\rfloor$. There are $1326$ even-total states and $1275$ odd-total states.');
   const parity=t('从空罐出发，记到过的偶数、奇数总量状态数分别为 $E,O$。由交替性必能推出什么？','Starting with empty jars, let $E,O$ count the even-total and odd-total states visited. What must follow from alternation?');
   const parityChoices=['$O\\le E\\le O+1$','$E=O+2$','$O>E$','$E\\ge O+2$','$E+O=2O-1$'];
   const cap=t('偶数状态先出现，且之后奇偶交替。故至多经过 $2\\cdot1275+1$ 个状态，操作次数再少一次。','The first state is even and parity alternates. At most $2\\cdot1275+1$ states can be visited, with one fewer move.');
   const pairs=t('把合法状态按蓝罐数 $b$ 排成行。沿每个偶数行 $b=2k\\le48$ 从 $r=2k$ 走到 $r=99-2k$，再往蓝罐添一颗。下一行如何从右向左走，才能在再添一颗蓝石后恰好到达下一偶数行的起点？任选一个正确判断。','Group states by the blue count $b$. On each even row $b=2k\\le48$, go from $r=2k$ to $r=99-2k$, then add a blue stone. Move left on the next row so that one more blue stone reaches the start of the following even row. Choose any correct detail.');
   const path=['$b=2k+1$','$b=2k+2$','$b=2k-1$','$b=2k+3$','$b=2k$','$r_{\\rm start}=99-2k$','$r_{\\rm start}=100-2k$','$r_{\\rm start}=98-2k$','$r_{\\rm start}=97-2k$','$r_{\\rm start}=101-2k$','$r_{\\rm end}=2k+2$','$r_{\\rm end}=2k+1$','$r_{\\rm end}=2k+3$','$r_{\\rm end}=2k+4$','$r_{\\rm end}=2k$'];
   const walk=t('在 $b=2k+1$ 行，红罐数从 $99-2k$ 减到 $2k+2$，再加一颗蓝石就到 $(2k+2,2k+2)$。每行单向走，没有重复。','On row $b=2k+1$, reduce the red count from $99-2k$ to $2k+2$. One more blue stone reaches $(2k+2,2k+2)$. Traversing each row in one direction prevents repetition.');
   const last=t('若前 $50$ 行各漏一个状态，最后一行全部走到，记访问的状态数为 $V$、操作数为 $m$。哪条关系成立？任选一项。','Suppose we miss one state in each of the first $50$ rows and visit the entire last row. Write $V$ for the number of visited states and $m$ for the moves. Choose any correct relation.');
   const answer=['$V=1326+1275-50$','$V=1326+1275-49$','$V=1326+1275-51$','$V=1326+1275$','$V=1326+1275+50$','$m=V-1$','$m=V$','$m=V+1$','$m=V-2$','$m=2V$'];
   const result=t('行号从 $0$ 到 $49$ 时，每个偶数行漏最右端，每个奇数行漏最左端。最后到达 $(50,50)$。共经过 $2601-50=2551$ 个状态，恰好操作 $2550$ 次。','On rows $0$ through $49$ the walk misses the right endpoint of each even row and the left endpoint of each odd row. It ends at $(50,50)$, visiting $2601-50=2551$ states in $2550$ moves.');
   step(r[0].steps[1],counts+'\n'+parity,parityChoices,cap);
   step(r[0].steps[2],pairs,path,walk);
   step(r[0].steps[3],last,answer,result,counts+'\n'+walk);
   step(r[1].steps[0],counts+'\n'+last,answer,t('共有 $2601$ 个状态。先去掉各行漏掉的状态，再减去起点，才是操作次数。','Start with $2601$ states. Subtract missed states, then exclude the starting state when counting moves.'));
   step(r[1].steps[1],pairs,path,walk);
   step(r[1].steps[2],counts+'\n'+parity,parityChoices,cap+'\n'+result)
  });break
 }
 case '3c9071dae65c67f450':{
  if(!layout('010','010010','M6/0.2.4 5/0 10/0.5 10/0.5|10/0.5 10/0.5'))break;
  openings([
   ['先数与两个端点相加得到的和，再看余下各个剩余类能否出现。','Count sums using either endpoint. Then check which other residue classes must occur.'],
   ['把所有数对最大项取模。给定余数，比较原剩余类集合与它的一次反射。','Reduce modulo the last term. For a prescribed residue, compare the residue set with its reflection.'],
   ['让前面各项尽量连续，检查这个例子能够达到什么界，再证明下界。','Try consecutive initial entries to suggest a bound, then prove the matching lower bound.']
  ],[
   ['两个端点分别与各项相加，所得两批和互不相交。','The sums using the two endpoints form disjoint sets.','两个端点相加得到的和同时属于两批。','The sum of the endpoints lies in both sets.'],
   ['对 $2n-1$ 取模后，全部 $n+1$ 个数仍两两不同。','All $n+1$ entries remain distinct modulo $2n-1$.','两个端点同余。','The endpoints have the same residue.'],
   ['所有数对的和一定互不相同。','Distinct unordered index pairs always give distinct sums.','当 $n=3$ 时可取 $0,1,2,5$，其中 $0+2=1+1$。','For $n=3$, take $0,1,2,5$. Then $0+2=1+1$.'],
   ['忽略同一个数与自身的和，因为下标必须严格递增。','Ignore doubles because the indices must be strictly increasing.','题目允许 $i=j$。','The problem permits $i=j$.'],
   ['在 $2n-1$ 个剩余类中可以找到两个不相交的 $n$ 元子集。','Two disjoint sets of $n$ residues can fit inside $2n-1$ residue classes.','若不相交，两集合共需 $2n$ 个元素。','Disjoint sets of that size would require $2n$ elements.'],
   ['所有和都不超过 $2n-1$，所以只数这个范围内的和。','Count sums only up to $2n-1$, since no sum exceeds it.','两个最大项相加得到 $4n-2$。','Adding the largest entry to itself gives $4n-2$.']
  ]);
  both((r,t)=>{
   const intro=t('记 $L=2n-1$，$A=\\{a_0,\\ldots,a_n\\}$，$S=A+A$，令 $R$ 为 $A$ 在模 $L$ 下的剩余类集合。','Let $L=2n-1$, $A=\\{a_0,\\ldots,a_n\\}$ and $S=A+A$. Let $R$ be the residues of $A$ modulo $L$.');
   step(r[0].steps[1],intro+'\n'+t('哪些元素取模后会落在同一类？','Which distinct elements can have the same residue?'),t(['只有 $0$ 和 $L$。','每一对相邻项。','除了两个端点以外的所有项都同余。','任何两个数都不同余。','只有 $0$ 和 $a_1$。'],['Only $0$ and $L$.','Every pair of consecutive entries.','All interior entries lie in one class.','No two entries do.','Only $0$ and $a_1$.']),t('同余的两个不同元素之差至少为 $L$，所以只有首尾两项合并，$|R|=n$。','Two different entries with the same residue differ by at least $L$. Only the endpoints merge, giving $|R|=n$.'));
   const ask=intro+'\n'+t('给定剩余类 $r$。关于 $R$ 与 $r-R$，下列哪些结论对所有允许的 $A,r$ 都成立？任选一项。','Fix a residue $r$. Which statement about $R$ and $r-R$ holds for all allowed $A,r$? Choose any one.');
   const choices=['$|R|+|r-R|>L$','$|R|+|r-R|<L$','$|R|=n+1$','$|r-R|=n-1$','$|R|+|r-R|=L$','$R\\cap(r-R)\\ne\\varnothing$','$R\\cap(r-R)=\\varnothing$','$|R|=L$','$|r-R|>|R|$','$|r-R|<|R|$'];
   const why=t('首尾两项同余，故 $|R|=n$。两集合大小之和为 $2n>L$，必有交点。因此 $R+R$ 覆盖所有剩余类。$A$ 和 $L+A$ 只在 $L$ 相交，合计 $2n+1$ 个和，余下 $n-1$ 类各再贡献至少一个，故 $|S|\\ge3n$。','The endpoints coincide modulo $L$, giving $|R|=n$. The two sets intersect since their sizes sum to $2n>L$. Hence $R+R$ covers all classes. The sets $A$ and $L+A$ overlap only at $L$, giving $2n+1$ sums. Each remaining class adds at least one more, so $|S|\\ge3n$.');
   const last=t('试取 $A=\\{0,1,\\ldots,n-1,2n-1\\}$。令 $B=\\{0,1,\\ldots,n-1\\}$。任选一条对所有 $n\\ge2$ 都正确的计数。','Try $A=\\{0,1,\\ldots,n-1,2n-1\\}$ with $B=\\{0,1,\\ldots,n-1\\}$. Choose a count valid for every $n\\ge2$.');
   const sizes=['$|B+B|=2n-1$','$|B+B|=2n$','$|B+B|=2n+1$','$|B+B|=n$','$|B+B|=n-1$','$|A+A|=3n$','$|A+A|=3n+1$','$|A+A|=3n-1$','$|A+A|=2n$','$|A+A|=n+1$'];
   const done=t('前 $n$ 个数给出从 $0$ 到 $2n-2$ 的所有和。用一次最大项得到 $2n-1$ 到 $3n-2$，用两次再得到 $4n-2$，共 $3n$ 个，达到下界。','The first $n$ terms give every sum from $0$ to $2n-2$. Using the last term once gives $2n-1$ through $3n-2$, and using it twice adds $4n-2$. These $3n$ sums attain the lower bound.');
   for(const row of r){
    step(row.steps.at(-2),ask,choices,why);
    step(row.steps.at(-1),last,sizes,done)
   }
  });break
 }
 case '97ce4e370a63ac2212':{
  if(!layout('01','01','3/2 3/0|3/0 3/2'))break;
  both((r,t)=>{
   const intro=t("以 $A$ 为中心作单位反演，用撇表示像点。$B,C$ 不动，$D',E',F'$ 都在圆 $(ABC)$ 上。","Invert in the unit circle centered at $A$, marking images with primes. The points $B,C$ are fixed and $D',E',F'$ lie on $(ABC)$.");
   const x=t("在六点互异时，按 $D',E',C,B,F',A$ 的次序用帕斯卡定理。前两对对边的交点是 $M',N'$。第三对对边给出哪个交点？","For six distinct points, apply Pascal’s theorem in the order $D',E',C,B,F',A$. The first two opposite-side intersections are $M',N'$. Which intersection comes from the third pair?");
   step(r[0].steps[0],intro+'\n'+x,["$CE'\\cap AF'$","$D'E'\\cap BF'$","$CB\\cap AD'$"],r[0].steps[0].why);
   prefix(r[1].steps[0],intro);
   step(r[0].steps[1],t("若 $P'=D$，用反演定义与直角三角形斜边中线的长度求 $AP$。","Given $P'=D$, use inversion and the median to the hypotenuse to find $AP$."),['$\\sqrt2$','$1$','$1/\\sqrt2$'],r[0].steps[1].why,r[0].steps[0].why)
  });break
 }
 case '8bfa566499b6d46b4c':{
  if(!layout('01','01','4/1.2 3/0 4/1.2 3/0|3/2 3/0 4/0.1 3/1'))break;
  both((r,t)=>{
   prefix(r[0].steps[1],t('记 $f=1+2\\cos\\theta$。','Write $f=1+2\\cos\\theta$.'));
   prefix(r[1].steps[1],t('记 $f=1+z+1/z$，它是正实数。','Put $f=1+z+1/z$, a positive real number.'))
  });break
 }
 case 'ffd470a6c27fe95100':{
  if(!layout('01','01','3/2 3/2 3/1|3/1 3/1 3/2'))break;
  both((r,t)=>{
   prefix(r[1].steps[0],t('令 $V$ 为不含 $A$ 的弧 $BC$ 的中点。','Let $V$ be the midpoint of the arc $BC$ not containing $A$.'));
   for(const row of r)prefix(row.steps[2],t('下文用 $X^*$ 表示 $X$ 关于以 $C$ 为圆心、$CB$ 为半径的圆的反演像。','Here $X^*$ denotes the inverse of $X$ in the circle centered at $C$ with radius $CB$.'))
  });break
 }
 case '72ad7299a42217cca9':{
  if(!layout('101','101101','M5/0.3 10/0.5 5/0 10/0.5 5/0|5/0 5/0 10/0.5'))break;
  // Extending f to negative arguments by reflection is legitimate. It is not a foil.
  openings([
   ['按照最小砝码放在哪一盘分类，把其余砝码的质量同时除以二。','Separate cases by the placement of the lightest weight, then halve the remaining weights.'],
   ['给两盘的砝码赋相反符号，把称法记成有符号的二进制表示。','Assign opposite signs to the two pans and encode a weighing as a signed binary expansion.'],
   ['同时研究相邻两个质量的称法数，检查加入新砝码时哪一对会产生最大值。','Track the counts for neighboring masses together. See which pair can produce the largest count at the next stage.']
  ],[
   ['称量偶数克的礼物必须用到 $1$ 克砝码。','An even mass always requires the one-gram weight.','其余砝码质量全为偶数，用上 $1$ 克砝码后两盘的质量差必为奇数。','All other weights are even, so using the one-gram weight would make the difference odd.'],
   ['二进制表示唯一，所以每种可称量的质量都只有一种称法。','Uniqueness of binary expansion gives one weighing for every attainable mass.','用 $1,2$ 克两个砝码，$1$ 克可表示为 $1$，也可表示为 $2-1$。','With weights of $1$ and $2$ grams, a gram can be represented by either $1$ or $2-1$.'],
   ['称量奇数质量时最小砝码只能放在右盘。','For odd masses, the lightest weight must go on the right.','称 $1$ 克时可以在左盘再放 $1$ 克，右盘放 $2$ 克。','A one-gram gift can share the left pan with a one-gram weight while two grams sit on the right.'],
   ['称同一件礼物时，每个砝码都必须放入某个托盘。','Each weight has to be put on one of the pans.','可以不用某些砝码，例如称 $1$ 克只使用 $1$ 克砝码。','Weights may be left unused. A gram can be weighed with the one-gram weight alone.'],
   ['把放在礼物一侧的砝码也计为正贡献，再求所有已用砝码之和。','Add the weights on both pans with positive signs to obtain the mass of the gift.','礼物的质量等于右盘砝码总质量减去左盘砝码总质量。','The gift weighs the total on the right minus the weights on the left.'],
   ['任意多个连续二次幂砝码中，最大砝码总能与其余全部砝码平衡。','The largest of the consecutive powers of two always balances all the smaller weights.','较小砝码的总质量为 $2^{n-1}-1$ 克，小于最大砝码。','The smaller weights total $2^{n-1}-1$ grams, less than the largest weight.']
  ]);
  both((r,t)=>{
   const define=t('用 $f_n(m)$ 表示有 $n$ 个砝码时的称法数，允许 $m=0$。把砝码放右盘记为 $+1$，左盘记为 $-1$，不用记为 $0$。','Let $f_n(m)$ count weighings with $n$ weights, allowing $m=0$. Use coefficient $+1$ for a weight on the right, $-1$ on the left and $0$ if unused.');
   const first=t('若系数为 $\\varepsilon_i$，哪条公式对所有称法成立？','With coefficients $\\varepsilon_i$, which formula holds for all weighings?');
   const base=['$m=\\sum_{i=0}^{n-1}\\varepsilon_i2^i$','$m=\\sum_{i=0}^{n-1}\\varepsilon_i2^i+1$','$m=2\\sum_{i=0}^{n-1}\\varepsilon_i2^i$','$m>\\sum_{i=0}^{n-1}\\varepsilon_i2^i$','$m<\\sum_{i=0}^{n-1}\\varepsilon_i2^i$'];
   const zero=['$f_n(0)=1$','$f_n(0)=2$','$f_n(0)=0$','$f_n(0)=2^n$','$f_n(0)=n+1$'];
   const explain=t('右盘减左盘给出 $m=\\sum_i\\varepsilon_i2^i$。若有非零项，最大非零项的绝对值超过所有低次项的绝对值之和，所以 $0$ 只有全零表示。','Right minus left gives $m=\\sum_i\\varepsilon_i2^i$. A largest nonzero term outweighs all smaller terms combined, so only all-zero coefficients give zero.');
   const recurrence=t('用 $n+1$ 个砝码时，考察最小砝码的位置。对 $k\\ge0$，哪条递推恒成立？任选一项。','With $n+1$ weights, consider the lightest one. Which recurrence holds for every $k\\ge0$? Choose any one.');
   const relations=['$f_{n+1}(2k)=f_n(k)$','$f_{n+1}(2k)=f_n(k)+1$','$f_{n+1}(2k)=2f_n(k)$','$f_{n+1}(2k)=f_n(k+1)$','$f_{n+1}(2k)=0$','$f_{n+1}(2k+1)=f_n(k)+f_n(k+1)$','$f_{n+1}(2k+1)=f_n(k)$','$f_{n+1}(2k+1)=f_n(k+1)$','$f_{n+1}(2k+1)=0$','$f_{n+1}(2k+1)=f_n(k)-f_n(k+1)$'];
   const formula=t('偶数质量不用 $1$ 克砝码。奇数质量可在右盘或左盘放它，去掉它并除以二后，余下的目标为 $k$ 或 $k+1$。若 $x=f_n(k),y=f_n(k+1)$，在下一层的连续三项依次为 $x,x+y,y$。','An even mass omits the one-gram weight. For odd mass put it on either pan, remove it and halve. The remaining target is $k$ or $k+1$. For $x=f_n(k),y=f_n(k+1)$ the corresponding triple at the next level is $x,x+y,y$.');
   const question=t('把相邻称法数按大小记成 $u\\ge v$。它们在下一层产生两个相邻数对。哪条公式对所有这类数对都给出逐项占优的那一对？','Order the counts in a neighboring pair as $u\\ge v$. The pair produces two neighboring pairs at the next level. Which formula always maximizes both sorted components simultaneously?');
   const bounds=['$(u+v,u)$','$(2u+v,u)$','$(u+v,u+v)$','$(2u,2v)$','$(u,v)$'];
   const proof=t('相邻数对排序后只能为 $(u+v,u)$ 或 $(u+v,v)$，前者逐项不小。初始最优数对是 $(1,1)$。令 $F_1=F_2=1$，$F_{i+2}=F_{i+1}+F_i$，归纳得到第 $n$ 层的最优数对为 $(F_{n+1},F_n)$。每步都能保留较大项，和项出现在正奇数位置，故最大值 $F_{n+1}$ 可以达到。','After sorting, the possibilities are $(u+v,u)$ and $(u+v,v)$. The first dominates both componentwise. Start with $(1,1)$ and set $F_1=F_2=1$, $F_{i+2}=F_{i+1}+F_i$. Induction gives optimal pair $(F_{n+1},F_n)$ at level $n$. The larger old entry can always be retained and each sum occurs at a positive odd index, so $F_{n+1}$ is attained.');
   step(r[0].steps[1],define+'\n'+first+t('任选一项。',' Choose any one.'),base.concat(zero),explain);
   step(r[0].steps[2],t('为什么零质量只有一种表示？','Why is there only one way to represent mass zero?'),t(['最高非零位的绝对值超过全部较低位绝对值之和。','砝码都为偶数。','所有系数均严格为正。','相邻两个砝码质量相等。','任意两个非零项绝对值相同。'],['The largest nonzero term outweighs all lower terms combined.','All weights are even.','All coefficients are strictly positive.','Neighboring weights are equal.','All nonzero terms have equal magnitude.']),explain,define);
   step(r[0].steps[3],recurrence,relations,formula,define);
   step(r[0].steps[4],formula+'\n'+question,bounds,proof);
   step(r[1].steps[0],define+'\n'+first,base,explain);
   step(r[1].steps[1],t('用上面的表示计算 $f_n(0)$，哪项成立？','Using the signed representation, which statement about $f_n(0)$ is true?'),zero,explain,define);
   const challenge=t('把相邻数对的两项按 $u\\ge v$ 排序。哪一项正确描述两种新数对中逐项占优的一对，或由此得到的最优数对？记 $F_1=F_2=1$，$F_{i+2}=F_{i+1}+F_i$。任选一项。','Sort the entries as $u\\ge v$. Which option gives the dominant new pair or the resulting optimal pair at level $n$? Use $F_1=F_2=1$ and $F_{i+2}=F_{i+1}+F_i$. Choose any one.');
   const named=t('第 $n$ 层 ','Level $n$ ');
   step(r[1].steps[2],formula+'\n'+challenge,[...bounds,...['$(F_{n+1},F_n)$','$(F_{n+2},F_n)$','$(2^n,2^n)$','$(F_n,F_n)$','$(F_{n+2},F_{n+1})$'].map(x=>named+x)],proof)
  });break
 }
 case '367ee4a2c46c581f14':{
  if(!layout('011','011011','M6/0.2.5 10/0.5 15/0.5.10 10/0.5 10/0.5|10/0.5 10/0.5'))break;
  openings([
   ['先去掉可替换的末项。比较剩下部分的前缀和后缀，看它们允许哪些末项。','Remove the replaceable last entry. Compare prefixes and suffixes of the remaining word to see which final entries work.'],
   ['对每个允许的末项只保留最短的前后缀匹配，检查这样的匹配能有多长。','Keep only the shortest prefix–suffix match for each admissible final entry. Bound how long such a match can be.'],
   ['尝试把较小字母表的构造复制两次，在两份之间放一个新字母。','Try duplicating a construction on a smaller alphabet and inserting a new letter between the copies.']
  ],[
   ['只要首项和末项相同，更换成任意末项后仍会平滑。','If the original first and last entries agree, the sequence stays smooth after any replacement.','在字母表 $\\{1,2\\}$ 上，把 $11$ 的末项改成 $2$ 就得到不平滑的 $12$。','Over $\\{1,2\\}$ changing the last letter of $11$ to $2$ gives $12$, which is not smooth.'],
   ['允许取整个序列作为题目中的匹配段。','Use the entire sequence as the matching segment.','条件要求 $m<k$。','The condition requires $m<k$.'],
   ['相同的前缀和后缀必须互不重叠。','Matching prefixes and suffixes cannot overlap.','串 $111$ 长度为 $2$ 的前缀与后缀重叠且相同。','In $111$ the prefix and suffix of length two coincide and overlap.'],
   ['判定平滑时只需比较两个相同长度的片段包含的数字种类。','To check smoothness, compare only the sets of letters in the two segments.','$12$ 与 $21$ 所用字母相同，次序不同。','The words $12$ and $21$ contain the same letters in different orders.'],
   ['平滑序列的首尾两项一定相同。','Every smooth sequence has equal first and last letters.','串 $1212$ 的前后两项成对匹配，首尾字母却不同。','The length-two prefix and suffix of $1212$ match although its endpoints differ.'],
   ['长度为 $1$ 的序列总能选出合法匹配长度。','A word of length one always admits a valid matching length.','没有整数满足 $1\\le m<1$。','No integer satisfies $1\\le m<1$.']
  ]);
  both((r,t)=>{
   const intro=t('去掉末项后记 $W=w_1\\cdots w_L$。若长度 $b$ 的前后缀相同，且 $0\\le b<L$，称 $b$ 为匹配长度，允许 $b=0$。记 $R(W)$ 为所有这类 $w_{b+1}$ 的集合。','Remove the last entry to get $W=w_1\\cdots w_L$. Call $b$ a match length if $0\\le b<L$ and the prefix and suffix of length $b$ agree. Allow $b=0$. Collect the corresponding letters $w_{b+1}$ in $R(W)$.');
   const first=intro+'\n'+t('追加字母 $x$，用长度 $m$ 的前后缀见证平滑。原串中相应的匹配长度 $b$ 和末项应满足什么？任选一项。','Append $x$. If matching segments of length $m$ show smoothness, what must hold for the corresponding match length $b$ or the last letter? Choose any one.');
   const opts=['$b=m-1$','$b=m+1$','$b=m$','$b=m+2$','$b=2m$','$x=w_{b+1}$','$x\\ne w_{b+1}$','$x>w_{b+1}$','$x<w_{b+1}$','$x=w_{b+1}+1$'];
   const why=t('去掉匹配的最后一对字母，剩 $m-1$ 对相等字母。最后一对要求 $x=w_{b+1}$。反向同样成立，所以通用恰好要求 $R(W)$ 包含所有字母。','Removing the last matched pair leaves $m-1$ equal pairs. The final pair requires $x=w_{b+1}$. Conversely these conditions suffice, so universality requires and is guaranteed by $R(W)$ containing all letters.');
   const small=t('每个字母选最短的匹配长度 $b$。若 $b\\ge L/2$，则 $p=L-b$ 是周期。令 $c=b-p$。哪条等式说明还能缩短匹配？任选一项。','For each letter use its shortest match length $b$. Suppose $b\\ge L/2$, so $p=L-b$ is a period. Put $c=b-p$. Choose one identity used to shorten the match.');
   const options=['$c=L-2p$','$c=L-p$','$c=L+p$','$c=L-3p$','$c=L$','$w_{c+1}=w_{b+1}$','$w_{c+1}>w_{b+1}$','$w_{c+1}<w_{b+1}$','$w_{c+1}\\ne w_{b+1}$','$w_{c+1}=w_{b+1}+1$','$c+p=b$','$c+p=b+1$','$c+p=b-1$','$c+p>b$','$c+p<b$'];
   const period=t('把前 $c$ 项依次平移两个周期，恰好与后 $c$ 项重合。又 $c+p=b$，因此 $w_{c+1}=w_{b+1}$，与最短性矛盾。每个最短匹配长度都小于 $L/2$。','Two shifts by period $p$ take the first $c$ letters to the last $c$. Also $c+p=b$, so $w_{c+1}=w_{b+1}$. This contradicts minimality. Every shortest match length is below $L/2$.');
   step(r[0].steps[1],first,opts,why);
   step(r[0].steps[2],small,options,period,intro);
   step(r[1].steps[0],first,opts,why);
   const shorter=t('设 $t=|R(W)|\\ge2$，取所有最短匹配长度的最大值 $b$。令 $U$ 为长度 $b$ 的前缀，它也是后缀。','Let $t=|R(W)|\\ge2$. Take the maximum $b$ of the shortest match lengths. Let $U$ be the common prefix and suffix of length $b$.');
   const partial=shorter+t('哪个界总成立？任选一项。',' Choose a bound that always holds.');
   const bound=['$|R(U)|\\ge t-1$','$|R(U)|<t-1$','$|R(U)|=t-2$','$|R(U)|\\le t-2$','$|R(U)|=0$','$L\\ge 2b+1$','$L<2b$','$L=2b$','$L=b$','$L=2b-1$'];
   const prove=t('其余 $t-1$ 个字母的最短匹配长度都小于 $b$，在 $U$ 中仍有效。由 $b<L/2$ 得 $L\\ge2b+1$。从 $t=1$ 时 $L\\ge1$ 开始归纳，就有 $L\\ge2^t-1$。','The other $t-1$ letters have shorter matches that remain valid inside $U$. Since $b<L/2$, we have $L\\ge2b+1$. Induction starting at $L\\ge1$ for $t=1$ gives $L\\ge2^t-1$.');
   step(r[0].steps[3],partial,bound,prove,intro+'\n'+period);
   const last=t('从 $W_1=1$ 开始，取 $W_{j+1}=W_j\\,(j+1)\\,W_j$，其中 $j+1$ 表示新字母。要从 $W_n$ 得到最短通用序列，仍须添上可替换的一项。哪条长度关系正确？任选一项。','Start with $W_1=1$ and form $W_{j+1}=W_j\\,(j+1)\\,W_j$ with new letter $j+1$. To form a shortest universal word, append one replaceable letter to $W_n$. Choose any correct length relation.');
   const lens=['$|W_{j+1}|=2|W_j|+1$','$|W_{j+1}|=2|W_j|$','$|W_{j+1}|=2|W_j|-1$','$|W_{j+1}|=|W_j|+1$','$|W_{j+1}|=2|W_j|+2$','$k=2^n$','$k=2^n-1$','$k=2^n+1$','$k=2^{n-1}$','$k=2^n+2$'];
   const result=t('原有各匹配在两份中仍有效，匹配长度 $|W_j|$ 又引入新字母。所以 $R(W_n)$ 包含全部 $n$ 个字母，且 $|W_n|=2^n-1$。添上任一字母即得长度 $2^n$，达到下界。','Old matches survive in the two copies. The new match of length $|W_j|$ supplies the new letter. Hence $R(W_n)$ contains all $n$ letters and $|W_n|=2^n-1$. Appending any letter gives length $2^n$, attaining the bound.');
   step(r[0].steps[4],last,lens,result);
   const minimal=t('对每个字母取最短匹配长度 $b$。若 $b\\ge L/2$，则 $p=L-b$ 是周期。令 $c=b-p$。','For each letter take the shortest match length $b$. If $b\\ge L/2$, then $p=L-b$ is a period. Let $c=b-p$.');
   step(r[1].steps[1],last,lens,[minimal,period,shorter,prove,result].join('\n'),intro+'\n'+why)
  });break
 }
 case '400fe2fcda80f0fb0e':{
  if(!layout('00','00','M6/1.3.4 5/0 10/0.5|5/0 5/0'))break;
  both((r,t)=>{
   const intro=t('令 $E$ 为数列中所有偶数的集合。若 $E$ 为空，就不能再用两项之和产生奇数，故 $E$ 非空。令 $D=\\{e/2:e\\in E\\}$，$h=\\max D$，用 $b_t=1$ 表示 $2t+1$ 出现在数列中，未出现则记 $0$。','Let $E$ be the set of even terms. It is nonempty, since two odd terms cannot produce a new odd term. Put $D=\\{e/2:e\\in E\\}$ and $h=\\max D$. Set $b_t=1$ when $2t+1$ appears, and $0$ otherwise.');
   const first=t('对充分大的 $t$，把 $2t+1$ 写为一奇一偶两个已出现项之和。哪条判定等价于 $b_t=1$？','For large $t$, write $2t+1$ as the sum of one odd and one even term. Which test is equivalent to $b_t=1$?');
   const opts=['$\\sum_{d\\in D} b_{t-d}=1$','$\\sum_{d\\in D} b_{t-d}=0$','$\\sum_{d\\in D} b_{t-d}>1$','$\\sum_{d\\in D} b_{t-d}=2$','$\\sum_{d\\in D} b_{t-d}<1$'];
   const why=t('逐个整数检查时，较小的项已经确定。每个 $2d\\in E$ 只能与 $2(t-d)+1$ 配对，所以这个和正好是表示数。题意要求恰有一种表示。','Testing integers in increasing order fixes all smaller terms first. Each $2d\\in E$ must pair with $2(t-d)+1$. The sum therefore counts representations, of which exactly one is required.');
   const phase=t('最近 $h$ 位组成状态，下一位由这个状态唯一决定。以下哪个结论必然成立？','The last $h$ bits form a state and uniquely determine the next bit. Which conclusion follows?');
   const point=t(['某个状态必再次出现，其后的二进制串随之重复。','所有 $2^h$ 个状态都必须出现。','第一次出现的状态必定在下一步重复。','原来的递增数列本身最终重复。','存在无穷多个互不相同的状态。'],['A state must recur, and the binary sequence from then on repeats.','All $2^h$ states must occur.','The initial state must repeat at the very next step.','The original increasing sequence itself eventually repeats.','Infinitely many distinct states occur.']);
   const proof=t('状态只有 $2^h$ 种，转移确定，所以 $b_t$ 最终以某个 $P>0$ 为周期。一个周期内有 $T>0$ 个 $1$，否则数列只有有限项。删去前段后，每推进 $T$ 项，数值增加 $2P$，故相邻差以 $T$ 为周期。','There are only $2^h$ states and the transition is deterministic. Thus $b_t$ has an eventual period $P>0$. A period contains $T>0$ ones, since otherwise the sequence would be finite. Eventually moving ahead $T$ terms adds $2P$ to each value, so consecutive differences repeat after $T$ terms.');
   const alt=t(['所有状态合计至多 $2^h$ 种。','相邻差必须全都等于 $1$。','两个相同的状态可以产生不同的下一位。','每个状态都由无限多个比特组成。','所有后续项都是偶数。'],['There are at most $2^h$ possible states.','Every gap must equal $1$.','Equal states can yield different next bits.','Every state contains infinitely many bits.','All subsequent terms are even.']);
   for(const [i,row] of r.entries()){
    step(row.steps.at(-2),intro+'\n'+first,opts,why);
    step(row.steps.at(-1),phase+(i?'':t('任选一项。',' Choose any one.')),i?point:point.concat(alt),proof,intro+'\n'+why)
   }
  });break
 }
 case '2f09706aadbaab71df':{
  if(!layout('010','010010','M6/1.4.5 10/0.5 10/0.5 10/0.5 15/0.5.10 15/0.5.10|5/0 5/0 15/0.5.10 10/0.5'))break;
  openings([
   ['找一个被所有可选步长整除的数，再利用舍入函数的单调性。','Find a common multiple of the allowed step sizes and use monotonicity of rounding.'],
   ['先限制可达数值，再研究从最大可达值出发时，哪些余数会使数值继续变大。','Bound the reachable values. At the maximum, check which remainders would permit a further increase.'],
   ['用相邻整数的乘积作步长，尝试把一个整除关系推到下一个。','Use a product of consecutive integers as the step size and try to propagate divisibility from one to the next.']
  ],[
   ['把半整数一律向下舍入。','Round a half-integer down.','题目规定 $R(1.5)=2$。','The stated rule gives $R(1.5)=2$.'],
   ['每次操作都让黑板上的数严格增大。','Each operation strictly increases the number on the board.','选 $j=1$ 就保持原数不变。','Taking $j=1$ leaves an integer unchanged.'],
   ['只要 $j\\le n$，就一定有 $j\\mid n$。','Every allowed $j\\le n$ divides $n$.','例如 $2\\le3$，但 $2$ 不整除 $3$。','For instance $2\\le3$ but $2$ does not divide $3$.'],
   ['舍入到最近整数时，误差可以大于 $1$。','Rounding to the nearest integer can introduce an error greater than $1$.','误差的绝对值至多为 $1/2$。','The absolute error is at most $1/2$.'],
   ['从 $1$ 出发，无论怎么选步长，黑板上永远不会出现 $0$。','Starting at $1$, the number can never become $0$ for any step size.','当 $n\\ge3$，选 $j=3$ 就得到 $3R(1/3)=0$。','For $n\\ge3$, choose $j=3$ to get $3R(1/3)=0$.'],
   ['一个数若是步长的倍数，操作后它必增大一个步长。','If the number is divisible by the step size, the result increases by one step.','若 $V=qj$，新值仍为 $jR(q)=qj$。','For $V=qj$ the new number is still $jR(q)=qj$.']
  ]);
  both((r,t,l)=>{
   const warm=r[0].steps[0];
   warm.title=t('舍入与余数','Rounding and remainders');
   step(warm,t('把 $17$ 舍入到最近的 $5$ 的倍数，把 $18$ 也这样处理。哪一项正确？任选一项。','Round each of $17$ and $18$ to the nearest multiple of $5$. Choose any correct statement.'),['$5R(17/5)=20$','$5R(17/5)=15$','$5R(18/5)=15$','$R(17/5)=R(18/5)$','$5R(18/5)=20$','$R(18/5)-R(17/5)=1$'],t('$17$ 和 $18$ 除以 $5$ 的余数是 $2$ 和 $3$，分别小于和大于 $5/2$，所以得到 $15$ 和 $20$。','The remainders are $2$ and $3$, on opposite sides of $5/2$. The rounded values are $15$ and $20$.'));
   const remind=t('取 $N=2026^2$，设 $n\\ge N$，记 $M=f(n)$。对任意 $1\\le j\\le n$，有 $M\\bmod j<j/2$，记为式 (1)。否则舍入就会使 $M$ 继续增大。','Let $N=2026^2$, $n\\ge N$ and $M=f(n)$. For $1\\le j\\le n$, we have $M\\bmod j<j/2$, denoted by (1). Otherwise rounding would increase $M$.');
   prefix(r[1].steps[1],remind);
   if(l==='en')for(const row of r)for(const s of row.steps)for(const k of ['ask','why','setup'])if(s[k])s[k]=s[k].replace('Another M≡','Also M≡').replace('(1) is strictly inequality exactly obtained by upward rounding of half-integers.','The inequality in (1) is strict because half-integers round up.').replace('Inductively to i+1=', 'Continuing the induction to i+1=')
  });break
 }
 case '5e862cd517d0fa6d3a':{
  if(!layout('011','011011','M6/1.3.5 10/0.5 10/0.5 15/0.5.10 10/0.5 15/0.5.10|5/0 10/0.5 10/0.5 10/0.5 10/0.5'))break;
  openings([
   ['按每个位置编号中因子二的个数决定写哪个字母，再检查开头段是否会连续重复。','Use the exponent of two in each position number to assign a letter, then test for repeated initial blocks.'],
   ['把待检查长度分解为二的幂与奇数的乘积，寻找一对必定不同的字母。','Factor each tested length into a power of two and an odd part. Look for a guaranteed mismatch.'],
   ['按待检查长度能被多大的二次幂整除来分组，分别估计每组的比较次数。','Group the tested lengths by the largest power of two dividing them and bound the comparisons in each group.']
  ],[
   ['第一个和第二个字母相同也符合规定。','The first two letters may be identical.','长度为 $1$ 的开头段会立即重复。','The initial block of length one would immediately repeat.'],
   ['只要前两个字母不同，就不必再检查更长的开头段。','If the first two letters differ, no longer block needs checking.','串 $UHUH$ 的前两个字母不同，但 $UH$ 重复出现。','The string $UHUH$ starts with different letters but repeats $UH$.'],
   ['每个长度只需比较一次字母，故比较次数总小于串长。','A single comparison always suffices for each tested length, so the total is less than the length of the word.','合法串 $UHUU$ 检查长度 $2$ 时，先比较两个 $U$，随后还要比较 $H$ 与 $U$。','The legal word $UHUU$ needs two comparisons for length two, first $U$ with $U$, then $H$ with $U$.'],
   ['长度为 $i$ 的前缀经过比较，至少要比较 $i+1$ 次。','Checking length $i$ requires at least $i+1$ comparisons.','两个被比较的块各只有 $i$ 个字母。','Each block under comparison has only $i$ letters.'],
   ['任意两个奇数相加，和都恰好含一个因子二。','The sum of two odd numbers is always divisible by two exactly once.','取 $1+3=4$，和能被 $4$ 整除。','For instance, $1+3=4$ is divisible by four.'],
   ['在 $1$ 到 $2^k$ 中，每个整数都能被 $2^k$ 整除。','Every integer from $1$ to $2^k$ is divisible by $2^k$.','当 $k>0$，只有最后一个数满足这个条件。','For $k>0$ only the final integer has this property.']
  ]);
  both((r,t)=>{
   const intro=t('取串长 $n=2^{400}$。令 $\\nu_2(j)$ 为 $j$ 中因子二的个数，偶数时第 $j$ 个字母写 $U$，奇数时写 $H$。','Use length $n=2^{400}$. Let $\\nu_2(j)$ be the exponent of two in $j$. Put $U$ at position $j$ when this exponent is even, and $H$ when it is odd.');
   const warm=r[0].steps[0];
   warm.title=t('二的幂与奇数部分','Powers of two and odd parts');
   step(warm,t('记 $\\nu_2(a)$ 为正整数 $a$ 中因子二的个数。任选一个正确判断。','Write $\\nu_2(a)$ for the exponent of two in a positive integer $a$. Choose any correct statement.'),['$\\nu_2(12)=3$','$\\nu_2(12)=2$','$\\nu_2(8)=2$','$\\nu_2(40)=3$','$\\nu_2(15)=1$','$\\nu_2(7)=0$'],t('把数写成 $2^k$ 乘以奇数，读出指数 $k$。例如 $40=2^3\\cdot5$。','Write each number as $2^k$ times an odd number and read off $k$. For example, $40=2^3\\cdot5$.'));
   for(const row of r)prefix(row.steps.find(s=>!s.method),intro)
  });break
 }
 case 'b444f8ec69b2bc7649':{
  if(!layout('011','011011','M6/0.2.5 5/0 10/0.5|5/0 5/0'))break;
  openings([
   ['按原有次序把相邻两项配成一对，每对各给两组一项。','Pair consecutive entries in the original order, giving one entry of each pair to each group.'],
   ['把每一对的差看成可以自由选择正负号的数，设法控制部分和。','Treat the difference of each pair as a term with a freely chosen sign and control the running sum.'],
   ['每分配一对，就重新比较两组的和，让下一对抵消已有的差。','Compare the running group sums after each pair. Use the next pair to counteract their discrepancy.']
  ],[
   ['把全部奇数位置放进第一组，偶数位置放进第二组，必能满足所求界。','Put odd positions in one group and even positions in the other. This always gives the required bound.','取 $0,1,0,1$，得到的和相差 $2$，而最大相邻差只有 $1$。','For $0,1,0,1$ the group sums differ by $2$, but the largest adjacent gap is $1$.'],
   ['前 $n$ 项和后 $n$ 项的和必然足够接近。','The first and last $n$ entries always have sufficiently close sums.','取 $0,0,1,1$，两组和相差 $2$，大于 $1$。','For $0,0,1,1$ the two sums differ by $2$, exceeding $1$.'],
   ['每对都把较大的数给同一组，差的绝对值一定不会累加。','Always give the larger member of a pair to the same group. The gaps cannot accumulate.','取 $1,0,1,0$，这样会把两个差加起来。','For $1,0,1,0$ this adds both gaps together.'],
   ['只要分成等大的两组，两组和必然相等。','Equal group sizes force equal group sums.','当 $n=1$ 时，两项可取 $0,1$。','For $n=1$ take the terms $0,1$.'],
   ['任意两项的差都不超过最大相邻差。','Every two entries differ by at most the largest adjacent gap.','取 $0,1,2,3$，首尾差为 $3$，而相邻差均为 $1$。','In $0,1,2,3$ the endpoints differ by $3$ but each adjacent gap is $1$.'],
   ['实数和的绝对值恒等于各项绝对值之和。','The absolute value of a sum of reals always equals the sum of their absolute values.','取 $1$ 和 $-1$，两者相加为零。','Take $1$ and $-1$. Their sum vanishes.']
  ]);
  both((r,t)=>{
   const intro=t('记 $D$ 为题中的最大相邻差。配对 $(x_{2j-1},x_{2j})$ 后，记 $d=x_{2j-1}-x_{2j}$，$r$ 为分配这对之前两组和的差。','Let $D$ be the maximum adjacent gap in the problem. For pair $(x_{2j-1},x_{2j})$, put $d=x_{2j-1}-x_{2j}$ and let $r$ be the difference of the two group sums before this pair is assigned.');
   const start=t('哪一个界对每一对都成立？','Which bound holds for every pair?');
   const sizes=['$|d|\\le D$','$|d|>D$','$|d|=D+1$','$|d|\\ge D+1$','$|d|<0$'];
   const why=t('每对都是原序列的相邻两项。分给两组时交换次序，可以把差更新为 $r+d$ 或 $r-d$。','Each pair consists of consecutive entries. Swapping the two assignments changes the new difference from $r+d$ to $r-d$.');
   const end=t('在两种分法中使新差的绝对值尽量小，记该最小值为 $u$。对任意实数 $r,d$，哪条结论成立？','Minimize the absolute new difference over the two assignments and call this minimum $u$. Which relation holds for arbitrary real $r,d$?');
   const opts=['$u=\\big||r|-|d|\\big|$','$u=|r|+|d|$','$u=|r|+2|d|$','$u>|r|+|d|$','$u<0$'];
   const extra=['$u\\le\\max(|r|,|d|)$','$u>\\max(|r|,|d|)$','$u\\ge |r|+|d|$','$u=2|r|$','$u=2|d|$'];
   const finish=t('让 $d$ 的贡献与 $r$ 反向，则 $u=\\big||r|-|d|\\big|\\le\\max(|r|,|d|)$。从 $r=0$ 开始，每一步的差都不超过 $D$，最后两组各有 $n$ 项。','Choose the contribution of $d$ to oppose $r$. Then $u=\\big||r|-|d|\\big|\\le\\max(|r|,|d|)$. Starting at $r=0$, the discrepancy never exceeds $D$, and both groups finish with $n$ entries.');
   for(const [i,row] of r.entries()){
    step(row.steps.at(-2),intro+'\n'+start,sizes,why);
    step(row.steps.at(-1),end+(i?'':t('任选一项。',' Choose any one.')),i?opts:opts.concat(extra),finish,intro+'\n'+why)
   }
  });break
 }
 }
 return c
}
