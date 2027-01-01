// 2023 China Mathematical Olympiad P1. Decisions before calculations.
const GroupFactors=(()=>{
 const B=(zh,en)=>({zh,en});
 const Y=(zh,en)=>({text:B(zh,en)}),N=(zh,en,a,b)=>({text:B(zh,en),mistake:B(a,b)});
 const Q=(zh,en,why,explain,...items)=>({ask:B(zh,en),why:B(why,explain),items});
 const low=[
 Q('题目允许素数单独成一份，也允许用 $1$ 补位。要迫使某一份是合数，怎样选 $n$ 最有用？',
 'A prime can stand alone, and we may fill empty slots with ones. How can we force a composite factor?',
 '按重数算，一个素数因子只消耗一个位置，而 $1$ 不含质因子。取 $2024$ 个质因子，就不能全都单放。用同一个素数即可。',
 'Count primes with multiplicity. A prime occupies one slot and a one contains none. With 2,024 primes we cannot keep every prime separate. They may all be equal.',
 Y('取 $n=2^{2024}$。底数相同也要按重数计算。','Take $n=2^{2024}$. Count repeated twos separately.'),
 Y('取任意素数 $p$，让 $n=p^{2024}$，比位置数多一个质因子。','For any prime $p$, take $n=p^{2024}$, one prime factor more than there are slots.'),
 N('取 $n$ 为极大的素数，迫使它突破上界。','Choose a very large prime to force a violation of the bound.','素数本来就可以单列，其余位置填 $1$。','A prime is exempt. It can occupy one slot, leaving ones elsewhere.'),
 N('取 $n=2^{2023}$，因为每个位置都不能空。','Use $2^{2023}$ because no slot can be empty.','每个位置恰好放一个 $2$ 就够了。','A single two fits in every slot.'),
 N('只要 $n$ 本身是合数，就至少有一份是合数。','Any composite number must have a composite part in this factorization.','例如 $n=6$ 可以拆成 $2$、$3$ 和若干个 $1$。','For instance, six splits into two, three and a string of ones.')),

 Q('取 $n=p^{2024}$，其中 $p$ 是素数。怎样从任意一种分法中得到对 $\\lambda$ 的必要条件？',
 'For a prime $p$, set $n=p^{2024}$. Which argument yields a necessary condition on $\\lambda$ for every factorization?',
 `写 $x_i=p^{a_i}$，其中 $a_i$ 是非负整数。由于 $\\sum_i a_i=2024$，至少有一个 $a_i\\ge 2$。这一份是合数，必须满足 $p^2\\le x_i\\le p^{2024\\lambda}$，故 $\\lambda\\ge 1/1012$。`,
 `Write $x_i=p^{a_i}$ with nonnegative integer exponents. Since $\\sum_i a_i=2024$, some $a_i\\ge2$. This part is composite. Thus $p^2\\le x_i\\le p^{2024\\lambda}$, so $\\lambda\\ge1/1012$.`,
 Y('至少两个 $p$ 落在同一份中，这一份非素数，必须受上界约束。','At least two copies of $p$ share a slot. That part is composite, so the bound applies.'),
 Y('若上界小于 $p^2$，每一份只能是 $1$ 或 $p$，不可能凑齐总指数。','If the bound is below $p^2$, each slot holds only $1$ or $p$, too few to reach the required exponent.'),
 N('合并两个 $p$ 能拼出一种分法，所以其他分法的最大因子不会更小。','Exhibit a split with one pair. This alone proves no other split has a smaller maximum.','一个例子只说明可以这样分。要排除更小的上界，必须对所有分法论证。','One example gives feasibility. A lower bound must rule out every split with a smaller cap.'),
 N('每一份都必须小于等于上界，直接把所有上界相乘。','Apply the bound to every factor and multiply the bounds.','题目给素数留了例外，不能对所有因子直接套用。','There is an explicit exception for prime factors.'),
 N('指数平均值大于 $1$，所以每一份都含至少两个 $p$。','The average exponent exceeds one, so each exponent is at least two.','平均值只能保证至少有一个指数不小于平均值。','An average bounds some entry from below, not every entry.'))
 ];

 const start=Q('下界已经找到，令 $B=n^{1/1012}$。对一般的 $n>1$，如果素因子比 $B$ 还大，怎样构造分法？',
 'Set $B=n^{1/1012}$. For general $n>1$, what if a prime factor exceeds $B$?',
 '先把 $n$ 完全分解，保留重数。素数可以单列，和大于 $1$ 的因子相乘才成为合数。因此只需要检查合并后产生的新因子。',
 'Start with the prime factorization, keeping multiplicities. A prime may stand alone, but combining it with a factor greater than one makes a composite. Check the bound on newly formed groups.',
 Y('让超过 $B$ 的素数单列。合并其他素因子时检查上界。','Leave oversized primes alone. Check the bound when merging the others.'),
 Y('先把所有素因子分别列出。只合并乘积不超过 $B$ 的两份。','List every prime separately. Allow a merge only when its product is at most $B$.'),
 N('把大素数和最小的素数搭配，靠小因子把乘积降下来。','Pair an oversized prime with the smallest prime to bring the product down.','乘以任何素数都会使乘积变大，还会失去素数豁免。','Any prime multiplier increases the product and destroys the exemption.'),
 N('不把超过 $B$ 的素因子计入总份数。','Omit the large primes from the total count.','它们不受大小约束，但仍各占一份。','These primes are exempt from the bound, but still use slots.'));


 const finish=Q('现在有不超过 $2023$ 份合法因子。怎样满足确切份数，并处理 $n=1$？',
 'We have at most 2,023 legal factors. How do we get the exact count and also handle $n=1$?',
 '不足的份数补 $1$。因 $B\\ge1$，这些因子符合上界。$n=1$ 时全部取 $1$。结合下界，最小值为 $\\boxed{1/1012}$。',
 'Pad with ones. Since $B\\ge1$, the added factors are legal. For $n=1$ use only ones. Together with the lower bound, this gives the minimum $\\boxed{1/1012}$.',
 Y('补足够多的 $1$。它们不改变乘积，且不超过 $B$。','Pad with ones. They preserve the product and do not exceed $B$.'),
 N('反复拆分剩下的合数，总能凑到指定份数。','Keep splitting composites. There must be enough to reach the target count.','若 $n$ 是一个素数，一开始就没有合数可拆。','For prime $n$ there is no composite to split.'),
 N('少放几份无妨，题目只要求至多 $2023$ 份。','Stop early. The problem requires at most 2,023 factors.','题目规定恰有 $2023$ 个正整数因子。','The required count is exact.'),
 N('补 $1$ 就行，因为 $1$ 是最小的素数。','Pad with ones because one is the smallest prime.','$1$ 不是素数。还要用 $B\\ge1$ 确认它合法。','One is not a prime. Check $B\\ge1$ instead.'));
 const merge=[...low,start,

 Q('现在有 $r\\ge2024$ 个大于 $1$ 的因子，乘积为 $n$。要减掉一份，选最小的两个 $a\\le b$ 有什么特别的好处？',
 'There are $r\\ge2024$ factors greater than one with product $n$. Why pick the two smallest, $a\\le b$, for a merge?',
 '除 $a$ 外的每个因子都至少为 $b$，所以 $n\\ge ab^{r-1}\\ge ab^{2023}$。即使两者相等，这个估计也不受影响。',
 'All factors except $a$ are at least $b$. Hence $n\\ge ab^{r-1}\\ge ab^{2023}$. Ties do not affect this estimate.',
 Y('其余因子都不小于 $b$，总乘积能给 $ab$ 提供上界。','Every remaining factor is at least $b$, so the total product can bound $ab$ from above.'),
 Y('任取两个不同位置上的因子，它们的乘积都至少为 $ab$，可以成对比较。','Any pair of distinct positions has product at least $ab$, so compare disjoint pairs.'),
 N('两数分别都不超过 $n^{1/r}$，相乘即可。','Both are at most $n^{1/r}$, so multiply the two bounds.','若一个因子是 $2$，其余全是 $3$，次小值 $3$ 大于几何平均数。','With one two and all other factors threes, the second smallest exceeds the geometric mean.'),
 N('最小的两个一定都是素数，相乘后仍享受素数的例外。','They must be primes and their product is still exempt.','两个大于 $1$ 的正整数相乘一定是合数。','A product of two integers greater than one is composite.')),

 Q('要判定这次合并是否合法，需把 $ab$ 的 $1012$ 次方和总乘积 $n$ 比较。哪一个论证足够？',
 'To justify this merge, compare $(ab)^{1012}$ with the total product $n$. Which argument suffices?',
 '取 $2024$ 个因子，两两配成 $1012$ 对，每对乘积至少为 $ab$。其余因子至少为 $1$，故 $n\\ge(ab)^{1012}$。也可利用 $ab^{2023}/(ab)^{1012}=(b/a)^{1011}\\ge1$。',
 'Pair any 2,024 factors. Each of the 1,012 products is at least $ab$ and any leftovers are at least one. Hence $n\\ge(ab)^{1012}$. Alternatively, $ab^{2023}/(ab)^{1012}=(b/a)^{1011}\\ge1$.',
 Y('从因子中取出 $1012$ 对互不重叠的因子，每对用 $ab$ 作下界。','Take 1,012 disjoint pairs and bound each product below by $ab$.'),
 Y('将 $ab^{2023}$ 中的 $1011$ 个 $b$ 换成 $a$，只会使这个下界不增。','In $ab^{2023}$ replace 1,011 copies of $b$ by $a$. The lower bound cannot increase.'),
 N('只需找到一对乘积不小于 $ab$ 的因子，就能断定 $n$ 不小于这一对乘积的 $1012$ 次方。','It suffices to find one pair with product at least $ab$. Then $n$ is at least the 1,012th power of that pair’s product.','一对大因子不能代表全部。取一个很大的素数和 $2023$ 个 $2$，含大素数的那一对就不满足此估计。','One large pair cannot stand for all the others. Take a large prime and 2,023 twos. The pair that contains the prime fails this estimate.'),
 N('去掉 $a$ 后还有 $2023$ 个因子，因此 $n\\ge b^{2024}$。','At least 2,023 factors remain after removing $a$, so $n\\ge b^{2024}$.','若恰有 $2024$ 份，且 $a<b$、其余全等于 $b$，这个不等式不成立。','It fails with exactly 2,024 entries if $a<b$ and all other entries equal $b$.')),

 Q('新因子可能在下一轮又被选中。怎样保证算法一路合法，而且一定会停？',
 'A new composite may itself be picked again. What keeps the process legal, and why must it stop?',
 '合并不改变总乘积，也不会产生 $1$。每次在份数超过 $2023$ 时重选最小的两份，都适用同一个估计。新合数不超过 $B$，其余因子照旧合法。每次少一份，必然终止。',
 'The total product is unchanged and every factor stays greater than one. While there are more than 2,023 factors, choose the two smallest again. The same estimate applies even to composites. Each step removes one slot, so the process stops.',
 Y('重新排序后重用乘积估计。它只依赖当前份数与大小次序，没有用到素性。','Sort again and reuse the product bound. It uses the count and order of the factors, not primality.'),
 N('已证明每个合数都不超过 $B$，所以两个合数相乘也不会超过 $B$。','Each composite is at most $B$, so the product of two composites is also at most $B$.','两个上界相乘只能直接得到 $B^2$。','Multiplying the bounds gives only $B^2$.'),
 N('规定新合数永远不许再合并，剩下的素数一定足够。','Forbid reusing any composite. There will always be enough primes left.','如果一开始有 $5000$ 个素因子，仅用互不重叠的两两合并，最少还有 $2500$ 份。','Starting from 5,000 primes, disjoint pairings alone leave at least 2,500 factors.')),finish];


 const pack=[...low,start,
 Q('把素因子按任意顺序排成一列，准备从左往右装组。希望用总乘积限制组数，怎样让每道分界都提供信息？',
 'List the primes in any order and form consecutive groups. To bound the group count from the product, how can we make each boundary useful?',
 '大于 $B$ 的素数单列。遇到其余素数，就在乘积不超过 $B$ 的条件下尽量多装。这样每次换组都有一个明确的原因。',
 'Isolate primes larger than $B$. Otherwise extend a group as far as its product permits. Every new group now has a reason for starting.',
 Y('只有当再放一个就会超界时才另起一组。超过上界的素数单列。','Start a new group only when the next prime would break the cap. Leave oversized primes on their own.'),
 N('固定每两项一组，无须检查大小。','Always use groups of two without checking the product.','当 $n=6$ 时把两个质因子合成一组，所得 $6$ 已超过 $B$。','For $n=6$, combining the two primes gives $6>B$.'),
 N('每个素数单列。单列合法，就已经保证组数足够少。','Leave every prime alone. Legality alone ensures few enough groups.','可以有任意多个素因子，例如 $n=2^{5000}$。','The list may be arbitrarily long, as for $n=2^{5000}$.'),
 N('每组先装到刚超过 $B$，再开始下一组。','Let a group just exceed $B$, then start another.','若最后放入的素数不是该组唯一的因子，就得到了超界的合数。','A group containing more than one prime would then be an oversized composite.')),

 Q('设相邻两组的乘积分别为 $u,v$。为什么一定有 $uv>B$，而且必须是严格不等式？',
 'Let $u,v$ be the products of adjacent groups. Why is $uv$ strictly greater than $B$?',
 '若 $u>B$，结论直接成立。否则后一组的第一个素因子 $p$ 之所以另起一组，正因为 $up>B$。再用 $v\\ge p$ 即可。',
 'If $u>B$, the claim is immediate. Otherwise the first prime $p$ in the next group started that group because $up>B$. Now $v\\ge p$.',
 Y('若 $uv\\le B$，第一组至少能多放后一组的第一个素数，与分组规则矛盾。','If $uv\\le B$, the first group could have taken at least the first prime of the next group, contrary to the rule.'),
 Y('若前组本身没超界，就用迫使它停下来的那个素数来估计下一组。','If the first group is within the cap, bound the next group using the prime that forced the break.'),
 N('每一组都超过 $B$，所以两组相乘一定超界。','Every group exceeds $B$, so each adjacent pair does too.','由多个素数构成的组恰好要求不超过 $B$。','Groups made of multiple primes have to stay under the cap.'),
 N('只要两组各自都不超过 $B$，乘积就一定严格超过 $B$。','Any two products each at most $B$ must multiply to more than $B$.','取 $B=10$、$u=v=2$ 即可否定这条推断。还得用到分组规则。','Take $B=10$ and $u=v=2$. You need the grouping rule as well.')),

 Q('假设分出了至少 $2024$ 组。怎样把相邻两组的估计用于总乘积，且不重复计算？',
 'Suppose there are at least 2,024 groups. How do we apply the adjacent-pair bound to the total product without double counting?',
 '取前 $2024$ 组，两两相邻配成 $1012$ 对。未配对部分的乘积至少为 $1$，因此 $n>B^{1012}=n$，矛盾。',
 'Pair the first 2,024 groups consecutively to get 1,012 pairs. Leftovers have product at least one. Then $n>B^{1012}=n$, a contradiction.',
 Y('用第 $1,2$ 组、第 $3,4$ 组，依此配满 $1012$ 对。其余组不会使总乘积变小。','Pair groups 1 and 2, then 3 and 4, and so on for 1,012 pairs. Any leftovers cannot decrease the product.'),
 Y('从最后两组起往前配，每次用掉两组，共取 $1012$ 对。','Work back from the last two groups, using two new groups each time until you have 1,012 pairs.'),
 N('把所有相邻组的乘积连乘，这恰好等于 $n$。','Multiply all adjacent products. This gives exactly $n$.','中间的每组会出现两次。','Each internal group would occur twice.'),
 N('只配 $1011$ 对，得到 $n>B^{1011}$ 就已经矛盾。','Use only 1,011 pairs. Already $n>B^{1011}$ is impossible.','当 $n>1$ 时 $B^{1011}<n$，这个估计不够。','For $n>1$ we have $B^{1011}<n$, so this is too weak.')),finish];


 const least=[...low,start,
 Q('不指定合并顺序，直接在合法分解中选一个份数最少的。为什么一定选得到？此时先不限制总份数。','Leave the merge order open. Among all legal factorizations, without a cap on their length yet, why does one have the fewest parts?',
 '素因数分解本身合法。所有合法分解的份数构成非空的正整数集合，故有最小值。','The prime factorization is legal. The possible counts form a nonempty set of positive integers and therefore have a minimum.',
 Y('素因数分解给出一个可行分解，再用正整数的良序性。','Start with the prime factorization and use well-ordering of the positive integers.'),
 Y('只考虑份数不超过原素因子个数的合法分解，候选份数有限且至少有一种可行。','Restrict counts to at most the original number of prime factors. The list is finite and one count already works.'),
 N('即使允许任意补 $1$，固定 $n$ 的所有分解也总是有限的。','All factorizations of a fixed integer form a finite set even with arbitrary padding by ones.','任意添加 $1$ 就能写出无限多种长度。','Padding with ones produces infinitely many lengths.'),
 N('可行分解至少有一种，因为题目已经保证这个下界总能取到。','The problem guarantees the lower bound is attainable.','下界只排除了更小的参数，能否取到还没有证明。','A lower bound rules out smaller values. Attainment is what remains to prove.')),
 Q('在这份最短分解中，如果发现两份的乘积不超过 $B$，会发生什么？',
 'What if two parts of this shortest factorization have product at most $B$?',
 '可以用它们的乘积替代两者，仍满足上界，份数却少了一份。因此任意两份的乘积都严格大于 $B$。',
 'We could replace them with their product and keep the bound, using one fewer slot. Thus every pair has product strictly greater than $B$.',
 Y('合并这两份会得到更短的合法分解，与最少性矛盾。','Merging them would yield a shorter legal factorization, contradicting minimality.'),
 N('只有这两份都是素数时才允许合并。','We may merge only if both parts are prime.','新因子只要不超过 $B$ 就合法，与原来两份是否为素数无关。','The bound alone makes the new factor legal regardless of primality.'),
 N('若乘积恰好等于 $B$，就不能合并。','A product equal to $B$ prevents merging.','条件允许等号。','Equality is allowed.')),

 Q('现在任意两份的乘积都大于 $B$。若这份最短分解仍有至少 $2024$ 份，怎样推出矛盾？','Every two parts now have product greater than $B$. How do we get a contradiction if the shortest factorization still has at least 2,024 parts?',
 '取互不相交的 $1012$ 对，将乘积估计相乘，得到 $n>B^{1012}=n$。因此最少份数不超过 $2023$。',
 'Form 1,012 disjoint pairs and multiply their bounds. This gives $n>B^{1012}=n$, hence the minimum count is at most 2,023.',
 Y('任取 $2024$ 份配成 $1012$ 对，剩余的因子全都至少为 $1$。','Pair any 2,024 parts into 1,012 pairs. Each leftover factor is at least one.'),
 Y('把所有无序对的乘积再相乘。若有 $r$ 份，每份恰好出现 $r-1$ 次，故 $n^{r-1}>B^{r(r-1)/2}$。','Multiply over all unordered pairs. With $r$ parts each appears exactly $r-1$ times, giving $n^{r-1}>B^{r(r-1)/2}$.'),
 N('每一份都大于 $B$，直接相乘。','Every part exceeds $B$. Multiply these bounds.','两两乘积大于 $B$ 不能推出每一项都大于 $B$。','A lower bound on pair products is not a lower bound of that size on each part.'),
 N('每份都不得是素数，否则还可以继续拆分。','No part can be prime, or we could split it further.','质数不能拆成两个大于 $1$ 的整数，而且这里追求的是更少的份数。','Primes have no nontrivial split. We want fewer parts anyway.')),finish];
 const valid=[
  {i:0,...B('先找会挤满所有位置的数，再研究怎样把过多的因子逐个合并。','Find a number that overfills the slots, then look for a safe way to merge two factors at a time.')},
  {i:1,...B('把素因子排成一列再分组，利用相邻两组为什么分开来控制组数。','Pack a list of primes into groups. Use the reason each new group starts to bound their number.')},
  {i:2,...B('暂时不限制份数，在所有合法分解里选一份最短的，研究它不能再缩短的原因。','Ignore the slot limit at first. Choose a shortest legal factorization and examine why no further shortening is possible.')}
 ];

 const dead=[
 {i:0,...B('把每一份都按同一个上界估计，连单独出现的素数也算进去，再把不等式相乘。','Impose a common upper bound on all parts, including every unpaired prime, then multiply.'),why:B('素数不受大小限制。特别地，$n$ 为素数时可以直接单列 $n$。','The bound does not apply to primes. If $n$ is prime we can use $n$ itself.')},
 {i:1,...B('先任意两两配对，把每对的乘积与所有对的几何平均数比较，断定每对都不超过平均数。','Pair factors arbitrarily. Conclude that every pair product is at most the geometric mean of all pair products.'),why:B('不同的正数不可能全都不超过它们的几何平均数。平均数只保证存在较小的一对。','Unequal positive numbers cannot all be at most their geometric mean. It bounds some pair from above, not every pair.')},
 {i:2,...B('只数互不相同的素因子，把每个素数的所有幂次算成一份，仍作为素数处理。','Count distinct prime divisors only. Group each prime power into a single part and treat that part as prime.'),why:B('例如 $2^3$ 只有一个素因子，但它本身是合数，必须检查上界。','For example, $2^3$ has only one distinct prime divisor but is composite and must satisfy the bound.')},
 {i:1,...B('将相邻两组的乘积全部连乘，直接把这个乘积认作原来的 $n$。','Multiply every pair of neighboring groups and identify this product with $n$.'),why:B('在三个以上的组中，每个中间组都重复出现。应配成不相交的对。','With three or more groups, every internal group gets counted twice. Use disjoint pairs.')},
 {i:0,...B('只考察 $n$ 是素数的情况取得正下界，再用素因数分解把它推广到一般整数。','Obtain a positive lower bound from prime inputs alone and extend it by factorization.'),why:B('对于素数，取它自身并补 $1$ 就能满足参数为零的情形，无法得到正下界。','A prime and 2,022 ones work even when the exponent is zero. Prime inputs alone cannot force a positive bound.')}
 ];

 const names=[B('合并最小的两份','Merge the smallest two'),B('把相邻的组配对','Pair consecutive groups'),B('选最短的合法分解','A shortest legal factorization')];
 const list=[merge,pack,least];
 function make(base){
   const result={...base,open:{origin:'curated',valid,dead}};
   for(const l of ['zh','en']){
     const routes=list.map((road,i)=>({mode:i?'alternative':'forward',title:names[i][l],steps:road.map(v=>({
       ask:v.ask[l],why:v.why[l],options:v.items.map(k=>k.text[l]),feedback:v.items.map(k=>k.mistake?.[l]||''),
       ok:v.items.flatMap((k,i)=>k.mistake?[]:[i]),multi:false,decision:true
     }))}));
     result[l]={...base[l],routes,derivation:routes[0].steps.map(s=>s.why).join('\n\n'),
       hint:B('如果每个位置只允许单放一个素因子，最早什么时候不够放？','When do you first run out of slots if each can hold just one prime?')[l]}
   }
   return result
 }
 return {make}
})();
