// Apply to the decoded card after the five language passes and before caching.
// No route, step, correct index, timing or scoring field is added or removed.
const reviewEnglishRun=(()=>{
 const newPlans={
 "16": [
  [
   [
    "从小到大检查阶乘何时第一次被 $8$ 整除。此后的阶乘还会影响余数吗？",
    "Find the first factorial divisible by $8$. Which later terms can still affect the remainder?"
   ]
  ],
  [
   [
    "只要 $k$ 为偶数，就可删掉 $k!$。",
    "Discard $k!$ whenever $k$ is even.",
    "$2!$ 是偶数却不能被 $8$ 整除。",
    "The even number $2!$ is not divisible by $8$."
   ],
   [
    "把每一项 $k!$ 替换为 $k$ 再求余。",
    "Replace each $k!$ by $k$ before taking residues.",
    "例如 $3!=6$ 与 $3$ 模 $8$ 不同余。",
    "For example, $3!=6$ and $3$ have different residues modulo $8$."
   ],
   [
    "因为 $2024!$ 被 $8$ 整除，所以前面所有阶乘也都被 $8$ 整除。",
    "Since $2024!$ is divisible by $8$, all preceding factorials must also be divisible by $8$.",
    "大阶乘中有小阶乘为因子，反过来不成立。",
    "Larger factorials contain smaller factorials as factors. The converse fails."
   ],
   [
    "逐项去掉所有因子 $2$，仍然按模 $8$ 计算。",
    "Remove all factors of $2$ from each term and keep the modulus $8$.",
    "去掉因子会改变余数，例如 $6$ 与 $3$ 模 $8$ 不同余。",
    "Removing a factor changes the residue. For example, $6$ and $3$ differ modulo $8$."
   ]
  ]
 ],
 "18": [
  [
   [
    "把奇数下标的首尾两项配成一对，再与全部项的中间项比较。",
    "Pair the first and last odd-indexed terms, then work inwards. Compare each pair’s mean with the middle term of the full sequence."
   ]
  ],
  [
   [
    "四十七项中，奇数下标项与偶数下标项一样多。",
    "There are equally many odd and even indices among the first 47 positions.",
    "首尾下标都是奇数，奇数下标多一个。",
    "Both endpoints have odd indices. There is one more odd index."
   ],
   [
    "每隔一项取一次，所得数列的公差仍为原公差。",
    "Taking every other term leaves the common difference unchanged.",
    "每次跨过两段，公差要乘二。",
    "Each step skips two index intervals, doubling the common difference."
   ],
   [
    "奇数下标的项一定都是奇数。",
    "Every term with an odd index must itself be odd.",
    "下标与项的取值是不同的概念。题目没有规定每项为整数。",
    "An index does not determine the parity of its value. The terms need not even be integers."
   ],
   [
    "已知奇数下标各项的和后，将它乘二就是全部项的和。",
    "Double the odd-indexed sum to get the full sum.",
    "两组平均值相同，但项数不同。",
    "The two groups have the same mean but different sizes."
   ]
  ]
 ],
 "24": [
  [
   [
    "对目标数 $n$ 作强归纳。按 $n$ 除以 $3$ 的余数，寻找能经一两步变成 $n$ 的较小整数。",
    "Use strong induction on the target $n$. Split by its residue modulo $3$ and search for a smaller number that leads to $n$ in one or two moves."
   ],
   [
    "从目标倒推。哪些整数除以二后向下取整得到 $n$？其中哪些还能写成 $3k+1$？",
    "Work backwards. Which integers give $n$ after halving and rounding down? Which can be written as $3k+1$?"
   ]
  ],
  [
   [
    "若向下取整后得到 $n$，上一步只能是 $2n$。",
    "If halving and rounding down gives $n$, the previous value must have been $2n$.",
    "$2n+1$ 也可以。",
    "The value $2n+1$ also works."
   ],
   [
    "把 $x$ 换成 $3x+1$ 后，所得数可被 $3$ 整除。",
    "Replacing $x$ by $3x+1$ gives a multiple of $3$.",
    "所得数除以 $3$ 余 $1$。",
    "Its remainder modulo $3$ is $1$."
   ],
   [
    "从 $1$ 出发反复只用向下取整的操作就能得到所有正整数。",
    "Iterate only the halving move from $1$ to reach all positive integers.",
    "第一次就得到 $0$，继续除以二也还是 $0$。",
    "The first move gives $0$, which remains $0$ under repeated halving."
   ],
   [
    "用强归纳法时，假设 $2n$ 可达，再把它除以二得到 $n$。",
    "In strong induction assume $2n$ is reachable, then halve it to obtain $n$.",
    "按目标数归纳只能使用小于 $n$ 的已证情形。",
    "Induction on the target only gives previous cases below $n$."
   ],
   [
    "证明所有正整数都能从 $1$ 出发得到，只需说明每个正整数都能变回 $1$。",
    "Show every positive integer can reach $1$. This proves reachability from $1$.",
    "题目给出的是有方向的操作，反向不一定合法。",
    "These are directed moves. Reversing a legal move need not be legal."
   ],
   [
    "对任意 $n$ 都直接选 $k=(n-1)/3$，再走 $3k+1$。",
    "For every $n$ take $k=(n-1)/3$ and apply $3k+1$.",
    "当 $n$ 除以 $3$ 不余 $1$ 时，$k$ 不是整数。",
    "This $k$ is not an integer unless $n$ leaves remainder $1$ modulo $3$."
   ]
  ]
 ],
 "26": [
  [
   [
    "先判断已知的立方与四次幂能否是同一项。若不同，用两项的差研究公差。",
    "First check whether the cube and fourth power could be the same term. Otherwise use their difference to investigate the common difference."
   ],
   [
    "把公差写成既约分数，研究如何构造落在同一剩余类中的十二次幂。",
    "When the two given powers differ, write the common difference in lowest terms. Seek a twelfth power in the required residue class."
   ]
  ],
  [
   [
    "数列中已有两个整数，所以它的公差一定是整数。",
    "Two integer terms force the common difference to be an integer.",
    "两项未必相邻。公差可以是分数。",
    "The two terms need not be consecutive. The difference per step can be fractional."
   ],
   [
    "任何立方数与四次幂的乘积都是十二次幂。",
    "The product of a cube and a fourth power is always a twelfth power.",
    "例如 $2^3$ 与 $3^4$ 的乘积中，素因子指数都不是十二的倍数。",
    "In $2^3\\cdot3^4$, neither prime exponent is a multiple of twelve."
   ],
   [
    "若一个正整数既是立方也是四次幂，则它的每个素因子指数一定是七的倍数。",
    "For a number that is both a cube and a fourth power, all prime exponents must be multiples of seven.",
    "指数分别被三和四整除，需要考虑最小公倍数。",
    "The exponents must be divisible by both three and four, so consider their least common multiple."
   ],
   [
    "只要构造一个比数列首项大的十二次幂，它就一定在数列中。",
    "Any twelfth power exceeding the first term must belong to the progression.",
    "还需要验证它与首项之差是公差的整数倍。",
    "The difference from the first term must be an integer multiple of the step size."
   ],
   [
    "已知两个幂都是正整数，所以可以默认它们分别是这个数列的第一项和第二项。",
    "Assume the two powers are the first and second terms because both are positive integers.",
    "题中没有指定它们在数列中的位置。",
    "The positions of the given terms are unspecified."
   ],
   [
    "只要数列中出现一个立方数，后面的每一项也都是立方数。",
    "Once a cube appears, every later term is a cube.",
    "正整数构成的数列中有 $1$ 和 $8$，但 $2$ 不是立方数。",
    "The positive integers form an arithmetic progression containing $1$ and $8$, but $2$ is not a cube."
   ]
  ]
 ],
 "29": [
  [
   [
    "从首项 $1$ 出发，先列第二项的所有可能值，按开头的形状分类计数。",
    "Start at $1$. List the possible second entries and count permutations by how they begin."
   ],
   [
    "算出几个小规模的结果，再研究哪些开头删去后可化为更短的合法排列。",
    "List the small cases. Which initial blocks can you remove to leave a shorter valid permutation after relabeling?"
   ],
   [
    "先建立 $f(n)$ 的递推关系，再在模 $3$ 下跟踪连续若干项，检查余数何时重复。",
    "Build a recurrence for $f(n)$. Track consecutive residues modulo $3$ and look for a repeated state."
   ]
  ],
  [
   [
    "第二项可以是任意未用的数，不受首项影响。",
    "The second entry can be any unused number, regardless of the first one.",
    "相邻两项的差的绝对值不能超过二。",
    "Consecutive entries cannot differ by more than two."
   ],
   [
    "每一步都有两个选择，因此可以把各步的选择数都记作二。",
    "There are always two choices for the next entry, so multiply by two at every step.",
    "有些候选数已经用过，靠近端点时还有范围限制。",
    "Some candidates are already used and others may lie outside the range."
   ],
   [
    "把一个合法排列倒序写出，一定仍然合法。",
    "Reversing any valid permutation gives another valid one.",
    "倒序后首项不一定是 $1$。",
    "The first term must still be $1$ after reversal."
   ],
   [
    "既然问题只问能否被 $3$ 整除，可以把排列中的每个数直接换成模 $3$ 的余数再检查相邻差。",
    "Since the question asks about divisibility by $3$, reduce every entry modulo $3$ before testing the step sizes.",
    "取余会改变实际差值。例如 $1$ 与 $5$ 取余后相差一，原数相差四。",
    "Residues lose the actual distances. For instance, $1$ and $5$ differ by four but their residues differ by one."
   ],
   [
    "两个连续的 $f(n)$ 值模 $3$ 相同，就说明后面的余数都相同。",
    "Two consecutive equal residues of $f(n)$ force every later residue to agree.",
    "要看递推需要多少项，单个相等关系不够。",
    "A recurrence can depend on several earlier terms. A single equality is insufficient."
   ],
   [
    "任意删掉首项后，把剩余每项减一，都能让新排列的首项为一。",
    "After deleting the first entry, subtracting one from each remaining entry always puts one first.",
    "若原第二项是 $3$，这样得到的首项为 $2$。",
    "If the original second entry is $3$, the new first entry is $2$."
   ]
  ]
 ],
 "34": [
  [
   [
    "设 $R$ 为 $P$ 的复根集。比较把 $R$ 左右各平移一个单位所得两集合的并集与 $zP(z)-1$ 的根数。",
    "Let $R$ be the complex roots of $P$. Compare the union of the two unit shifts of $R$ with the number of roots of $zP(z)-1$."
   ],
   [
    "先处理常数情形。对非常数多项式，研究哪些根平移后重合，按根之间的差组成链。",
    "Check constants first. For nonconstant polynomials, find which roots overlap after shifting and arrange those roots in chains."
   ]
  ],
  [
   [
    "因为 $P$ 的根互不相同，所以 $P(z-1)$ 与 $P(z+1)$ 没有公共根。",
    "Since $P$ has no repeated roots, its two shifts cannot share a root.",
    "若两个不同根相差二，平移后可能重合。",
    "Different roots two units apart can coincide after shifting."
   ],
   [
    "题设给出两个零点集合相同，因此对应多项式必逐项相同。",
    "The two zero sets coincide, so the polynomials must be identical.",
    "相同零点集合不决定首项系数与重数。",
    "Equal zero sets do not determine leading coefficients or multiplicities."
   ],
   [
    "因为系数是实数，所有复根都必须是实数。",
    "All roots must be real because the coefficients are real.",
    "实系数多项式也可有非实共轭根。",
    "A real polynomial can have nonreal conjugate roots."
   ],
   [
    "若 $P$ 的次数为 $n\\ge1$，则 $zP(z)-1$ 的次数仍为 $n$。",
    "If $P$ has degree $n\\ge1$, then $zP(z)-1$ also has degree $n$.",
    "乘以 $z$ 产生的最高次项不能被常数抵消。",
    "The constant cannot cancel the leading term introduced by multiplication by $z$."
   ]
  ]
 ],
 "36": [
  [
   [
    "把所有住户按房间号排序，同一房间的多人分别列出。先研究每个位置上的编号能走多远。",
    "Sort the residents’ room numbers, keeping repetitions. Bound how far the entry at each rank can move."
   ],
   [
    "比较一次移动前后的房间号平方和，再想办法给这个量找统一上界。",
    "Compare the sums of squared room numbers before and after one move. Then seek a uniform upper bound."
   ],
   [
    "先检验房间号总和是否变化。两位住户向外移动时，哪个衡量分散程度的量会严格改变？",
    "Check the sum of all room numbers. As two residents move apart, which measure of their spread changes strictly?"
   ]
  ],
  [
   [
    "每移动一次，住户人数就减少两人。",
    "Every move decreases the population by two.",
    "他们只是换房，并未离开宿舍。",
    "They change rooms and remain in the dormitory."
   ],
   [
    "房间号总和保持不变，就说明过程必定停止。",
    "A constant sum of room numbers alone guarantees termination.",
    "不变量本身不能排除循环，还需找到严格变化的量。",
    "An invariant alone does not rule out cycles. A strict change is needed."
   ],
   [
    "因为住户只有有限多人，所以可用的房间也只有有限多间。",
    "Finitely many residents means only finitely many rooms are available.",
    "走廊向两侧无限延伸，需要证明实际到达的房间有界。",
    "The corridor extends indefinitely. The visited room numbers must be bounded by proof."
   ],
   [
    "只统计每间住房一次即可，忽略同一房间的其他住户。",
    "Count each occupied room once and ignore additional residents there.",
    "搬走一人后房间仍可能有人，这会影响后续操作。",
    "A room can remain occupied after one resident leaves. This affects future moves."
   ],
   [
    "每次操作后，两位搬家的住户还住在相邻房间。",
    "After the move the two affected residents still occupy neighboring rooms.",
    "新房间号为 $k-1$ 和 $k+2$，两者相差三。",
    "The new rooms are $k-1$ and $k+2$, three apart."
   ],
   [
    "只要两间房都有人，不论距离多远都可以移动。",
    "Any two occupied rooms allow a move, regardless of distance.",
    "移动要求原来的房间号相邻。",
    "The original rooms must be adjacent."
   ]
  ]
 ],
 "41": [
  [
   [
    "把排好序的数从中间分成两组。先数有多少个差由一左一右两个元素给出。",
    "Split the ordered numbers into two nearly equal groups. Count the differences with one endpoint in each group."
   ],
   [
    "若两个跨组差相等，把等式移项，比较两组内部各自出现的那个差。",
    "Take two equal differences across the split. Rearrange their equality to compare one internal difference from each group."
   ],
   [
    "先把所有出现一次和两次的差分别计数，再用跨组数对为不同差值的总数求下界。",
    "Separate differences occurring once from those occurring twice. Use cross-group pairs to bound the number of distinct values."
   ]
  ],
  [
   [
    "原来各数互异，所以所有正差一定互异。",
    "Distinct entries force distinct positive differences.",
    "例如 $1,2,3$ 产生两个相等的差。",
    "The entries $1,2,3$ give two equal differences."
   ],
   [
    "若一个跨组差重复两次，再出现一次组内的同值差也无妨。",
    "After a cross-group difference occurs twice, the same value may still occur within a group.",
    "题目限制的是全部数对合计至多两次。",
    "The limit of two applies to the entire list."
   ],
   [
    "数所有正差时，把两个端点交换后应当再计一次。",
    "Count every difference a second time after swapping its endpoints.",
    "题设要求下标 $i<j$，每对只出现一次。",
    "The rule $i<j$ includes each pair once."
   ],
   [
    "把数分成左右两组后，任一跨组差都大于每个组内差。",
    "Every difference across the split exceeds every internal difference.",
    "取 $1,10$ 在左，$11,13$ 在右，跨组差可以只有一。",
    "With $1,10$ on the left and $11,13$ on the right, a cross-group difference can be just one."
   ],
   [
    "若一个正差重复两次，给出它的两个数对不能有公共端点。",
    "Two pairs giving an equal positive difference must have disjoint endpoints.",
    "在 $1,2,3$ 中，相邻的两个差共用中间那个数。",
    "The two equal adjacent differences in $1,2,3$ share the middle entry."
   ],
   [
    "只要某个差在跨组数对中只出现一次，它在全部差中就只出现一次。",
    "Any difference occurring once across the split must occur once overall.",
    "这个差还可能在同组两个数之间出现。例如把 $1,2,3$ 分成 $1$ 和 $2,3$。",
    "It could also occur within a group. Split $1,2,3$ into $1$ and $2,3$ to see this."
   ]
  ]
 ]
};
 const ids={
 "e1d10d0c693a315216": 1,
 "3cf90b9f1b868216e6": 2,
 "8747df53076a3f59aa": 3,
 "9a8f14c1ca20f71d1b": 4,
 "345e86ab306645107e": 5,
 "a500995b729becb095": 6,
 "84472d61a921f59ef6": 7,
 "b8b976786f3bc98bf5": 8,
 "f1bc224b5fe053b1df": 9,
 "9b3eaedbf37405c736": 10,
 "037d617868fa65767e": 11,
 "3af1f509e8ed70e9ae": 12,
 "37bad4a485c7f660e0": 13,
 "ba069754dba47204c3": 14,
 "90f59ff9e321319767": 15,
 "d5d777528a285b7830": 16,
 "94d340629983a4a9eb": 17,
 "909fcfe6b23aed2c89": 18,
 "136336c39d65650fa6": 19,
 "2b92e3873aa7996dab": 20,
 "40f99182b779da4089": 21,
 "1d9da7a5fd0d5628b0": 22,
 "5aeb0601f5e2e9b92d": 23,
 "1224f2d9135ff4fe29": 24,
 "75b3f433cd1cae8ca5": 25,
 "8f40e112efb3fdf378": 26,
 "de509495e06b4b0286": 27,
 "44bf41869743c74b1c": 28,
 "0f4a47d946dfe085e5": 29,
 "f45ef8ca7301e6d2ba": 30,
 "81c6a23fc0d932357c": 31,
 "7ad6d1c5979ef18d1a": 32,
 "34b5962ad2e0261870": 33,
 "b00afd811460aa5df1": 34,
 "6407f3ae61c4e98ffa": 35,
 "c117df7419a2155415": 36,
 "7e37f58cb686966ca5": 37,
 "a84a8c362f894c2f85": 38,
 "b5d7276bf9610ab159": 39,
 "a1f21d139a0d61940a": 40,
 "56a201479f1541bff2": 41,
 "dbf6d5f9abd6f28da9": 42,
 "10ef3f75cb57cce3ca": 43,
 "fd5ed8caf9a876f95a": 44,
 "de8e7a2b2159ba5122": 45
};
 function edit(o,pairs){
  if(!o)return;
  for(const key of ['text','ask','why','setup','derivation','hint']){
   if(typeof o[key]!=='string')continue;
   for(const [from,to]of pairs)o[key]=o[key].replaceAll(from,()=>to);
  }
 }
 const changes={
  20:[["By x,y,z>0 and the three equations, each denominator is positive. Therefore x,y,z is greater than","Since x, y and z are positive, all three denominators must be positive. Each of x, y and z is therefore greater than"],["In the domain of positive real numbers, only t=1 holds. Substituting into the three original equations, all denominators are 1, and the equation holds.","The only positive root is t=1. Substitution in all three equations confirms the solution."]],
  33:[["Directly compute","A direct calculation gives"]],
  38:[["when n=1 and m are arbitrary, there is no degeneracy issue.","for n=1 the inequality holds for any m."]],
  7:[['Twelve children each grow 8 cm and the others stay the same. Which record is right?','Each of the 12 children grows 8 cm. The others stay the same height. Choose one correct statement about the total increase.']],
  11:[['If Bella tells the truth, which person is lying?','Suppose Bella tells the truth. Choose one person who must be lying.']],
  15:[['The right end contains prime factor $13$, and does not contain $17$,','The prime factorization on the right contains $13$ but not $17$,'],['Among these four integers, $15!$ has exponent','The exponent of $2$ in $15!$ is'],[' for $2$, and $16!$ has exponent',' and the exponent in $16!$ is'],['$n!=2^{15}3^65^37^2\\cdot11\\cdot13$','$n!=2^{15}\\cdot3^6\\cdot5^3\\cdot7^2\\cdot11\\cdot13$']],
  16:[['$k!$ has factor','$k!$ contains the factor'],['$, the remainder is $1$. The answer is 1.','$. The remainder is $1$.']],
  17:[['The difference being odd requires one odd and one even.','An odd difference requires one odd factor and one even factor.'],['odd factors can be taken as any positive divisor of $75$.','the odd factor can be any positive divisor of $75$.'],['Therefore, there are exactly $6$ pairs. The answer is 6.','Thus there are exactly $6$ ordered pairs.']],
  18:[['By symmetry of indices, the average of each pair $t_j,t_{48-j}$ is $t_{24}$. $24$ odd-numbered terms pair exactly, hence','The terms $t_j$ and $t_{48-j}$ have mean $t_{24}$. The $24$ odd-indexed terms form $12$ such pairs, so']],
  21:[['Defines the letter pair','For ordered pairs of letters, define'],['Definition of w=w_1⋯w_l is I(w)=','For a word w=w_1⋯w_l, define I(w)='],['Define w=w_1⋯w_l by I(w)=','For a word w=w_1⋯w_l, define I(w)=']],
  23:[['Temporarily preserve the order of the three coordinates. Each operation adds 3 to the remainders of all three numbers modulo 1, so "which coordinate\'s remainder differs from the other two" remains unchanged.','For now, keep the three entries in order. Since $-2\\equiv1\\pmod3$, each move increases all three residues by $1$ modulo $3$. The position of the one residue that differs from the other two stays fixed.'],
      ['From any such state, as long as the maximum coordinate a≥35, perform the operation on it.','While the largest entry a is at least 35, subtract 2 from a and add 1 to each other entry.'],
      ['Fixed c=0,…,33, b can take c,…,⌊(100−c)/2⌋, total','For each fixed c from 0 through 33, b ranges from c to ⌊(100−c)/2⌋. This gives'],
      ['c=2j and 2j+1 pair, j=0,…,16, corresponding pairs are','Pair the cases c=2j and c=2j+1 for j=0,…,16. Their counts are'],
      ['Total is ∑_{j=0}^{16}(100−6j)=','Before removing the unreachable triple, the count is ∑_{j=0}^{16}(100−6j)='],
      ['. minus the unique forbidden unordered triple (100,0,0) yields 883.','. Excluding the one unreachable unordered triple (100,0,0) leaves 883.']],
  24:[['Strong induction on the target n, n=1 requires no operation.','Use strong induction on the target n. No move is needed for n=1.']],
  26:[['In the usual sense of an arithmetic sequence, let it be an infinite sequence u_j=u_0+jd (j≥0, d>0).','Write the progression as u_j=u_0+jd for j≥0, where d>0.'],['Let among them be A^3 and B^4, A, B are positive integers.','Suppose the progression contains A^3 and B^4 for positive integers A and B.']],
  29:[['Prove closed. For n=1,2,3 list directly','List the valid permutations for $n=1,2,3$ to obtain'],['The following proves that for n≥4,','We will show that for $n\\ge4$,'],['$$ starting from 1, the second term can only be 2 or 3.','$$ Since the first entry is 1, the second is either 2 or 3.'],['valid arrangements of scale n−1','valid permutations of length n−1']],
  31:[['Let the initial number of pieces a_j=(2n+1)·1_{j=0}.','Write a_j for the initial number of discs at position j. Thus a_0=2n+1 and all other a_j are zero.'],['Define integer budget u_j=','For each position j, define a proposed number of moves u_j='],['and |j|>n when u_j=0.','and put u_j=0 for |j|>n.'],['b_j: =','b_j=']],
  32:[['For any positive integer $a,b$,','For any positive integers $a,b$,'],['$ combines the sizes of each branch inversely, obtaining','$ Apply this to the component sizes two at a time to get'] ],
  34:[['The bidirectional condition in the hypothesis states that this union is exactly the set of distinct roots of','By the given equivalence, the union $(R-1)\\cup(R+1)$ is the set of distinct roots of'],['$, which can be written\n','$.\n'],['The union has $n+1$ distinct roots, fully occupying the degree of $F$.','This accounts for all $n+1$ roots of $F$.']],
  36:[['Let the number of households be N. When N=0 or 1, no adjacent households can be selected, and the conclusion holds directly. Below assume N≥2.','Let N be the number of residents. No move is possible for N=0 or N=1, so assume N≥2.'],['the house numbers of all households (repeating for those sharing a house)','the room numbers of all residents, counting a shared room once for each occupant'],['households','residents'],['house numbers','room numbers']],
  37:[['Positive integers are used in this problem according to N={0,1,2,…}. (a) if there exists such a f, then by','Here $\\mathbb N$ includes zero. (a) Suppose such a function exists. From'],['the L-adic expansion of these two numbers is unique','uniqueness of the base-L expansion applies'],['For 1≤n≤k, define f(n)=','Let p_1,…,p_s be the primes up to k and put L=k+1. For n from 1 through k, define f(n)=']],
  41:[['Recall from yesterday’s paper that','Here'],['If n=1, there is no difference, the conclusion is 0≥0. Below assume n≥2, let k=floor(n/2).','When n=1, the empty list satisfies the claim. Assume n≥2 and put k=floor(n/2).'],['By the assumption no difference appears three times, the total number of distinct differences across groups is','Since no difference occurs three times, the number of distinct cross-group differences is']],
  42:[['Contradiction dᵢ has only finitely many zero terms.','Suppose, for a contradiction, that only finitely many terms dᵢ are zero.'],['The central condition accurately specifies','The defining condition gives'],['Arbitrarily take a central sequence','Take any central sequence'],['the unified sequence b satisfies all requirements','the same sequence b works for every central sequence']]
 };
 const touched=new WeakSet();
 function prepend(row,prefix){
  if(row&&!row.ask.startsWith(prefix))row.ask=prefix+'\n'+row.ask
 }
 return function reviewEnglishRun(c,m){
  if(!c?.id||m?.id&&c.id!==m.id||touched.has(c))return c;
  const n=ids[c.id];
  if(!n)return c;
  const pairs=changes[n]||[];
  edit(c.en,pairs);
  for(const route of c.en.routes)for(const s of route.steps)edit(s,pairs);
  if(n===37){
   const en='Here $\\mathbb N=\\{0,1,2,\\ldots\\}$, and positive integers start at $1$.';
   const zh='本题中自然数集 $\\mathbb N=\\{0,1,2,\\ldots\\}$，正整数从 $1$ 开始。';
   if(!c.en.text.startsWith(en))c.en.text=en+'\n'+c.en.text;
   if(!c.zh.text.startsWith(zh))c.zh.text=zh+'\n'+c.zh.text;
   for(const r of c.zh.routes)for(const s of r.steps){
    if(s.ask.startsWith('对1≤n≤k，定义f(n)'))prepend(s,'设不超过 k 的素数为 p_1,…,p_s，取 L=k+1。');
   }
  }
  if(n===34){
   for(const r of c.en.routes){
    const scored=r.steps.filter(s=>!s.method);
    prepend(scored[0],'Rule out constant polynomials first. Let $P$ have degree $n$ and root set $R$. Join roots differing by $2$ into $h$ disjoint chains. Each of the $n-h$ links gives one overlap of $R-1$ and $R+1$, so their union has $n+h$ elements.');
    prepend(scored[1],'Write $R=\\{r,r+2,\\ldots,r+2(n-1)\\}$ and let $a$ be the leading coefficient of $P$.');
   }
   for(const r of c.zh.routes){
    const scored=r.steps.filter(s=>!s.method);
    prepend(scored[0],'先排除常数多项式。设 $P$ 的次数为 $n$，根集为 $R$。将相差 $2$ 的根连成 $h$ 条链。$R-1$ 与 $R+1$ 的公共元素对应链上的 $n-h$ 条边，因此并集有 $n+h$ 个元素。');
    prepend(scored[1],'记 $R=\\{r,r+2,\\ldots,r+2(n-1)\\}$，并设 $P$ 的首项系数为 $a$。');
   }
  }
  if(n===23){
   for(const l of ['en','zh'])for(const r of c[l].routes){
    const end=r.steps.at(-1);
    const tip=l==='en'?'Count all unordered triples first, including any unreachable ones. Write the entries as $a\\ge b\\ge c$.':'先统计全部无序三元组，包含尚未排除的不可达情形。令 $a\\ge b\\ge c$。';
    const final=l==='en'?'That counts all 884 unordered triples, including (100,0,0). Remove that one unreachable triple to obtain 883.':'这 884 个无序三元组中还包括不可达的 (100,0,0)。排除这一组后得到 883。';
    prepend(end,tip);
    if(!end.why.includes(final))end.why+=' '+final;
   }
  }
  if(n===29)for(const r of c.zh.routes)for(const s of r.steps)edit(s,[['证明闭合。','']]);
  if(n===41)edit(c.zh,[['注：如果你忘了昨天试卷上的说明，','这里']]);
  if(n===44){
   const en='All functions are f(n)=c^{v_p(n)}, where p is any prime, c is any positive integer; c=1 is the constant 1 function. ';
   const zh='全部函数为 f(n)=c^{v_p(n)}，其中 p 为任意素数，c 为任意正整数；c=1即恒1函数。\n';
   for(const [lang,prefix] of [['en',en],['zh',zh]]){
    const q=c[lang].routes[0].steps.find(v=>!v.method);
    if(q?.ask?.startsWith(prefix))q.ask=q.ask.slice(prefix.length);
   }
  }
  if(n===29){
    const verdict='The recurrence gives $f(n+8)\\equiv f(n)\\pmod 3$ by checking the first three repeated residues and then using induction. Since $1996\\equiv4\\pmod 8$ and $f(4)=4$, the requested count is not divisible by $3$.';
    const q=c.en.routes[1].steps.at(-1);
    if(!q.why.includes(verdict))q.why+=' '+verdict;
  }
  if(n===41){
    const verdict='Thus $u=2D-n(n-1)/2\\ge 2k(n-k)-n(n-1)/2$. For both $n=2k$ and $n=2k+1$, this lower bound is $k$.';
    for(const r of c.en.routes){
     const q=r.steps.at(-1);
     if(!q.why.includes(verdict))q.why+=' '+verdict;
    }
  }
  if(n===32){
    const finish='To attain this bound for $n\\ge2$, let one person know all the others and let no other pair be acquainted. The remaining $n-1$ people form $\\binom{n-1}{2}$ qualifying pairs.';
    for(const r of c.en.routes){
      const s=r.steps.at(-1);
      if(!s.why.includes(finish))s.why+=' '+finish;
    }
  }
  const update=newPlans[n];
  if(update&&c.open?.valid?.length===update[0].length&&c.open?.dead?.length===update[1].length){
    update[0].forEach(([zh,en],i)=>Object.assign(c.open.valid[i],{zh,en}));
    update[1].forEach(([zh,en,wz,we],i)=>Object.assign(c.open.dead[i],{zh,en,why:{zh:wz,en:we}}));
  }
  touched.add(c);
  return c;
 };
})();
