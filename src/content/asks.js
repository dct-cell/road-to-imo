// Bilingual, problem-specific first steps. @n indicates an existing option group.
const reviewedFirstAsks={
 "82c5b78f262ffc195c":{
  "1":[0,["①　$r\\cdot\\frac{b-y}{y}\\cdot\\frac{x}{c-x}=$","②　$rbx-cy+(1-r)xy=$"],10,61,"由 $KL\\parallel EF$，令 $\\lambda=AF/AL=AE/AK$。记 $r=BD/DC$，$AB=c$，$AC=b$，$AL=x$，$AK=y$。三条线段 $AD,BK,CL$ 交于 $P$。由塞瓦定理，$$@11.$$ 清去分母并合并同类项，得 $$@20.\\tag{1}$$","Since $KL\\parallel EF$, put $\\lambda=AF/AL=AE/AK$. Put $r=BD/DC$, $AB=c$, $AC=b$, $AL=x$ and $AK=y$. Since $AD,BK,CL$ meet at $P$, Ceva’s theorem gives $$@11.$$ Clearing denominators and collecting terms gives $$@20.\\tag{1}$$"]
 },
 "40ea2697e655b43fe1":{
  "1":[0,["①　$\\le r!$","②　$Q(k)=$","③　$R(0)=$"],15,60,"若 $P$ 不恒为零，取使 $P(k)\\ne0$ 的最小非负整数 $k$。前 $k$ 个零点给出 $P(x)=(x)_kQ(x)$，其中 $(x)_k=\\prod_{j=0}^{k-1}(x-j)$，空积为 $1$，$Q$ 的系数为整数。同理，若整系数多项式 $F$ 在 $0,\\ldots,m-1$ 都为零，则 $m!\\mid F(m)$。对整数 $r\\ge0$，将 $P(k+r)$ 的界除以 $(k+r)!/r!$，得 $$0\\le Q(k+r)@1.$$ 由于 $P(k)>0$，有 $@21$。令 $R(x)=Q(k+x)$，则 $@31$。","For a nonzero $P$, let $k$ be the first nonnegative integer with $P(k)\\ne0$. Its first $k$ zeros give $P(x)=(x)_kQ(x)$, where $(x)_k=\\prod_{j=0}^{k-1}(x-j)$, the empty product is $1$, and $Q$ has integer coefficients. The same factorization shows that $m!\\mid F(m)$ whenever an integer polynomial $F$ vanishes at $0,\\ldots,m-1$. For integers $r\\ge0$, divide the bounds on $P(k+r)$ by $(k+r)!/r!$ to obtain $$0\\le Q(k+r)@1.$$ Since $P(k)>0$, we have $@21$. Setting $R(x)=Q(k+x)$ gives $@31$."]
 },
 "df4bd9a6e8af205665":{
  "0":[1,["$-3-\\frac6t$"],5,7,"令 $T(x)=3x-1-f(x)$。题设等式即 $$f(T(x))=-3T(x)-6.\\tag{1}$$ 记 $C=\\{f(x)/x:x\\ne0\\}$，$E=T(\\mathbb R)$。对 $E$ 中任意非零的 $t$，由 (1) 得 $$\\frac{f(t)}t=@1\\in C.$$","Set $T(x)=3x-1-f(x)$. The equation becomes $$f(T(x))=-3T(x)-6.\\tag{1}$$ Put $C=\\{f(x)/x:x\\ne0\\}$ and $E=T(\\mathbb R)$. For any nonzero $t$ in $E$, (1) gives $$\\frac{f(t)}t=@1\\in C.$$"],
  "1":[0,["$\\frac{f(t)}t=$"],5,7,"令 $T(x)=3x-1-f(x)$。题设等式即 $$f(T(x))=-3T(x)-6.\\tag{1}$$ 记 $C=\\{f(x)/x:x\\ne0\\}$，$E=T(\\mathbb R)$。对 $E$ 中任意非零的 $t$，由 (1) 得 $$@1-3-\\frac6t\\in C.$$","Set $T(x)=3x-1-f(x)$. The equation becomes $$f(T(x))=-3T(x)-6.\\tag{1}$$ Put $C=\\{f(x)/x:x\\ne0\\}$ and $E=T(\\mathbb R)$. For any nonzero $t$ in $E$, (1) gives $$@1-3-\\frac6t\\in C.$$"]
 },
 "6ab6913ac938db21c5":{
  "1":[0,["$xyf(x+y)=$"],5,7,"固定 $t\\ne0$。由于 $f(t)\\ne0$，可取 $y=1/f(t)$。若 $t\\ne y$，令 $x=t-y$，则 $x,y,x+y$ 都不为零。此时原式右边的自变量满足 $$@1\\left(t-\\frac1{f(t)}\\right)\\frac1{f(t)}f(t)=x.$$","Fix $t\\ne0$. Since $f(t)\\ne0$, set $y=1/f(t)$. If $t\\ne y$, put $x=t-y$ so that $x,y,x+y$ are all nonzero. The argument of $f$ on the right then satisfies $$@1\\left(t-\\frac1{f(t)}\\right)\\frac1{f(t)}f(t)=x.$$"]
 },
 "42b23b6172e03ac10d":{
  "0":[1,["①　$f(tx)+1$","②　$1$"],10,61,"记题设为 $P(x,y)$，令 $t=f(1)$。在 $P(x,1)$ 中约掉 $f(x)$，得 $$@1=f(x+t).$$ 若 $t\\ne1$，取 $x=t/(t-1)$，则 $tx=x+t$，产生矛盾。因此 $f(1)=@2$。","Write $P(x,y)$ for the given equation and put $t=f(1)$. Cancel $f(x)$ in $P(x,1)$ to get $$@1=f(x+t).$$ If $t\\ne1$, taking $x=t/(t-1)$ gives $tx=x+t$, a contradiction. Hence $f(1)=@2$."]
 },
 "64a38e9545cd75f9e9":{
  "0":[1,["$i-1+k$"],5,7,"记筹码总数为 $T$，前 $j$ 个位置上的筹码总数为 $C_j$，约定 $C_0=0$。起初每个 $1\\le j\\le T$ 都有 $C_j\\ge j$。假设移动前仍有此性质。位置 $i$ 有 $k\\ge2$ 枚筹码，移出的筹码将到达 $q=i+k-1$。用前 $i-1$ 个位置的筹码估计，得 $$T\\ge C_{i-1}+k\\ge @1=q.$$","Let $T$ be the total number of chips and let $C_j$ count chips at the first $j$ positions, with $C_0=0$. Initially $C_j\\ge j$ for $1\\le j\\le T$. Assume this still holds before a move. A stack of $k\\ge2$ chips at position $i$ sends a chip to $q=i+k-1$. Counting chips through position $i$ gives $$T\\ge C_{i-1}+k\\ge @1=q.$$"]
 },
 "4a0cc2206cfa418717":{
  "0":[1,["①　$\\ge2$","②　$\\ge n+1$","③　$g(n)^2-n-1$"],15,60,"令 $g(n)=\\sqrt{f(n)+n+1}$，它是正整数。由于 $f$ 非降，$g$ 严格递增，每步至少增加 $1$。又 $f(1)+2\\ge3$，所以 $g(1)@1$，故 $g(n)@2$，进而 $$f(n)=@3\\ge n(n+1).\\tag{1}$$","Set $g(n)=\\sqrt{f(n)+n+1}$, a positive integer. Since $f$ is nondecreasing, $g$ increases by at least one at each step. From $f(1)+2\\ge3$ we obtain $g(1)@1$, hence $g(n)@2$, and therefore $$f(n)=@3\\ge n(n+1).\\tag{1}$$"],
  "1":[0,["①　$g(1)\\ge$","②　$g(n)\\ge$","③　$f(n)=$"],15,60,"令 $g(n)=\\sqrt{f(n)+n+1}$，它是正整数。由于 $f$ 非降，$g$ 严格递增，每步至少增加 $1$。又 $f(1)+2\\ge3$，所以 $@12$，故 $@2 n+1$，进而 $$@3g(n)^2-n-1\\ge n(n+1).\\tag{1}$$","Set $g(n)=\\sqrt{f(n)+n+1}$, a positive integer. Since $f$ is nondecreasing, $g$ increases by at least one at each step. From $f(1)+2\\ge3$ we obtain $@12$, hence $@2 n+1$, and therefore $$@3g(n)^2-n-1\\ge n(n+1).\\tag{1}$$"]
 },
 "83ee6fd15a3ac57e48":{
  "1":[0,["①　$>\\frac1{27}$","②　√2>","③　1369"],15,60,"令 $\\varepsilon=|\\sqrt2-a/q|$。由题设及 $q^6\\le n$，有 $\\varepsilon\\le q^{-3}$。又 $a^2-2q^2$ 是非零整数，故 $1\\le q^2\\varepsilon(a/q+\\sqrt2)\\le(2\\sqrt2+1)/q<4/q.$ 于是 $q<4$。先考察 $q=3$。离 $3\\sqrt2$ 最近的整数是 $4$，所以 $$\\left|\\sqrt2-\\frac a3\\right|\\ge\\sqrt2-\\frac43@1.$$ 最后的比较等价于 $@2\\frac{37}{27}$，可比较平方验证，$2\\cdot27^2=1458>@3=37^2$。","Let $\\varepsilon=|\\sqrt2-a/q|$. Since $q^6\\le n$, we have $\\varepsilon\\le q^{-3}$. As $a^2-2q^2$ is a nonzero integer, $1\\le q^2\\varepsilon(a/q+\\sqrt2)\\le(2\\sqrt2+1)/q<4/q.$ Thus $q<4$. Test $q=3$ first. The nearest integer to $3\\sqrt2$ is $4$, so $$\\left|\\sqrt2-\\frac a3\\right|\\ge\\sqrt2-\\frac43@1.$$ The last comparison is equivalent to $@2\\frac{37}{27}$. Check the squares using $2\\cdot27^2=1458>@3=37^2$."]
 },
 "0292c27bb470a2fa70":{
  "0":[1,["①　$\\le\\left\\lfloor\\frac N{a_k}\\right\\rfloor$","②　$\\ge k+1$"],10,61,"称满足第二个条件的 $N$ 为好下标。任意两个不同下标都能放进同一个好前缀，故对应的数不同。固定 $k$，取好下标 $N\\ge k(k+1)$。前 $N$ 项中，下标为 $k$ 的倍数的项是互不相同的 $a_k$ 的倍数，且不超过 $N$。比较个数，得 $$\\left\\lfloor\\frac Nk\\right\\rfloor@1.$$ 若 $a_k>k$，由整数性可得 $a_k@2$。","Call $N$ good if the first $N$ terms form a permutation of $1,\\ldots,N$. Every two indices lie in a common good prefix, so their terms differ. Fix $k$ and choose a good $N\\ge k(k+1)$. Among the first $N$ terms, those with indices divisible by $k$ are distinct multiples of $a_k$ at most $N$. Counting them gives $$\\left\\lfloor\\frac Nk\\right\\rfloor@1.$$ If $a_k>k$, integrality gives $a_k@2$."],
  "1":[0,["$\\left\\lfloor\\frac Nk\\right\\rfloor\\le$"],5,7,"称满足第二个条件的 $N$ 为好下标。任意两个不同下标都能放进同一个好前缀，故对应的数不同。固定 $k$，取好下标 $N\\ge k(k+1)$。前 $N$ 项中，下标为 $k$ 的倍数的项是互不相同的 $a_k$ 的倍数，且不超过 $N$。比较个数，得 $$@1\\left\\lfloor\\frac N{a_k}\\right\\rfloor.$$","Call $N$ good if the first $N$ terms form a permutation of $1,\\ldots,N$. Every two indices lie in a common good prefix, so their terms differ. Fix $k$ and choose a good $N\\ge k(k+1)$. Among the first $N$ terms, those with indices divisible by $k$ are distinct multiples of $a_k$ at most $N$. Counting them gives $$@1\\left\\lfloor\\frac N{a_k}\\right\\rfloor.$$"]
 },
 "ba1ac9241faa8ad38c":{
  "0":[1,["①　$4$","②　$2+f(2y)$","③　$2n+2$"],15,60,"记题设为 $P(x,y)$。由 $P(0,0)$ 得 $f(2)=@1$，由 $P(0,y)$ 得 $$f(f(2y))=@2.\\tag{1}$$ 从 $f(0)=2$ 出发，用 (1) 归纳，可得对每个非负整数 $n$ 都有 $f(2n)=@3$。","Write $P(x,y)$ for the given equation. Evaluating $P(0,0)$ gives $f(2)=@1$, and $P(0,y)$ gives $$f(f(2y))=@2.\\tag{1}$$ Starting from $f(0)=2$, use (1) and induction to obtain $f(2n)=@3$ for each nonnegative integer $n$."],
  "1":[0,["①　$f(2)=$","②　$f(f(2y))=$","③　$f(2n)=$"],15,60,"记题设为 $P(x,y)$。由 $P(0,0)$ 得 $@14$，由 $P(0,y)$ 得 $$@22+f(2y).\\tag{1}$$ 从 $f(0)=2$ 出发，用 (1) 归纳，可得对每个非负整数 $n$ 都有 $@32n+2$。","Write $P(x,y)$ for the given equation. Evaluating $P(0,0)$ gives $@14$, and $P(0,y)$ gives $$@22+f(2y).\\tag{1}$$ Starting from $f(0)=2$, use (1) and induction to obtain $@32n+2$ for each nonnegative integer $n$."]
 },
 "f3b0220957237d9120":{
  "0":[1,["①　$12$","②　$\\le13$"],10,61,"学生 $s$ 解出 $r_s$ 道题。选一道 $s$ 没有解出的题 $Q$。对 $s$ 解出的每一道题，它与 $Q$ 的共同解题者必须是不同的人，否则有两题同时被 $s$ 和另一人解出。故 $r_s\\le4$。固定一题，以其四名解题者 $s_1,\\ldots,s_4$ 给其余各题分组。若有 $v$ 题，则 $$v-1=\\sum_{j=1}^4(r_{s_j}-1)\\le4(4-1)=@1,$$ 因而 $v@2$。","Student $s$ solves $r_s$ problems. Choose one unsolved by $s$, say $Q$. Each problem solved by $s$ shares a different solver with $Q$, since otherwise two problems would share both $s$ and another solver. Thus $r_s\\le4$. Fix one problem and group the others by which of its four solvers $s_1,\\ldots,s_4$ they share. For $v$ problems this gives $$v-1=\\sum_{j=1}^4(r_{s_j}-1)\\le4(4-1)=@1,$$ so $v@2$."]
 },
 "89b1646b1dfbba56ab":{
  "0":[1,["$2t+1$"],5,7,"先按同余条件筛选。若 $4\\mid m$，要表示 $n=1$，则两个平方之和须模 $4$ 余 $3$，这不可能。再试 $m=2$。对奇数 $n=2t+1$ 且 $t\\ge1$，取 $(x,y,z)=(t+1,t+1,t)$。此时 $$2x^2-y^2-z^2=(t+1)^2-t^2=@1.$$ 其他正整数还需另行验证。","First use congruences to screen candidates. If $4\\mid m$, representing $n=1$ would require a sum of two squares congruent to $3$ modulo $4$, which is impossible. Try $m=2$ next. For odd $n=2t+1$ with $t\\ge1$, take $(x,y,z)=(t+1,t+1,t)$. Then $$2x^2-y^2-z^2=(t+1)^2-t^2=@1.$$ The other positive integers still need to be checked."]
 },
 "fe827334280021b1f5":{
  "0":[1,["①　$4$","②　$\\le4\\left(\\frac{u+v+w+z}{4}\\right)^3$"],10,61,"记目标式为 $F$。先设 $k\\ge2$。由幂平均不等式，$$a^2+b^2+c^2+d^2\\le4\\left(\\frac{a^k+b^k+c^k+d^k}{4}\\right)^{2/k}=@1.$$ 为了估计 $F$，先找出对任意非负数 $u,v,w,z$ 成立的上界 $$uvw+uvz+uwz+vwz@2.\\tag{1}$$","Write $F$ for the expression to be bounded. For $k\\ge2$, the power mean inequality gives $$a^2+b^2+c^2+d^2\\le4\\left(\\frac{a^k+b^k+c^k+d^k}{4}\\right)^{2/k}=@1.$$ To estimate $F$, seek a bound valid for all nonnegative $u,v,w,z$. $$uvw+uvz+uwz+vwz@2.\\tag{1}$$"],
  "1":[0,["①　$4\\left(\\frac{a^k+b^k+c^k+d^k}{4}\\right)^{2/k}=$","②　$uvw+uvz+uwz+vwz\\le$"],10,61,"记目标式为 $F$。先设 $k\\ge2$。由幂平均不等式，$$a^2+b^2+c^2+d^2\\le@14.$$ 为了估计 $F$，先找出对任意非负数 $u,v,w,z$ 成立的上界 $$@24\\left(\\frac{u+v+w+z}{4}\\right)^3.\\tag{1}$$ 将 (1) 用于 $a^2,b^2,c^2,d^2$。另在 $k=1$ 时，固定 $s=a+b$ 和 $c,d$，令 $p=ab$，便可把目标式写成 $$\\begin{aligned} F&=(c^2+d^2)p^2-2c^2d^2p+s^2c^2d^2,\\\\ &\\qquad0\\le p\\le s^2/4.\\end{aligned}\\tag{2}$$","Write $F$ for the expression to be bounded. For $k\\ge2$, the power mean inequality gives $$a^2+b^2+c^2+d^2\\le@14.$$ To estimate $F$, seek a bound valid for all nonnegative $u,v,w,z$. $$@24\\left(\\frac{u+v+w+z}{4}\\right)^3.\\tag{1}$$ Apply (1) to $a^2,b^2,c^2,d^2$. For the separate case $k=1$, fix $s=a+b$ and $c,d$, and let $p=ab$. This gives $$\\begin{aligned} F&=(c^2+d^2)p^2-2c^2d^2p+s^2c^2d^2,\\\\ &\\qquad0\\le p\\le s^2/4.\\end{aligned}\\tag{2}$$"]
 },
 "bb7f2619f67bd5ab6d":{
  "0":[1,["①　>k(k+1)","②　$=k(2k^2+3k+3)$"],10,61,"将各数递增排列，记中间项为 $m$，前 $k+1$ 项之和为 $U$，后 $k$ 项之和为 $T$。由 $2T\\le N<U+T$ 可知 $U>T$。相邻两数至少相差 $1$，所以 $$U\\le(k+1)m-\\frac{k(k+1)}2,\\quad T\\ge km+\\frac{k(k+1)}2.$$ 因此 $m@1$。利用 $m$ 是整数，得到 $$N\\ge2T\\ge2k(k^2+k+1)+k(k+1)@2.$$","Order the numbers increasingly. Let $m$ be the middle entry, $U$ the sum of the first $k+1$ and $T$ the sum of the last $k$. As $2T\\le N<U+T$, we have $U>T$. Consecutive entries differ by at least one, so $$U\\le(k+1)m-\\frac{k(k+1)}2,\\quad T\\ge km+\\frac{k(k+1)}2.$$ Hence $m@1$. Since $m$ is an integer, $$N\\ge2T\\ge2k(k^2+k+1)+k(k+1)@2.$$"]
 },
 "b98090109f2735e06c":{
  "0":[0,["$=cy$"],5,7,"记原式为 $P(x,y)$。先讨论 $f$ 不恒为零的情形。取 $t$ 使 $f(t)\\ne0$。当 $y$ 遍历实数时，$P(t,y)$ 右边的 $yf(t)$ 遍历实数，所以 $f$ 是满射。令 $c=f(0)$，由 $P(0,y)$ 得 $$f(f(y))@1.\\tag{1}$$","Write $P(x,y)$ for the given equation. First suppose $f$ is not identically zero. Choose $t$ with $f(t)\\ne0$. As $y$ runs over the reals, the right side of $P(t,y)$, namely $yf(t)$, takes every real value. Thus $f$ is onto. Put $c=f(0)$ and use $P(0,y)$ to obtain $$f(f(y))@1.\\tag{1}$$"],
  "1":[0,["$f(f(y))=$"],5,7,"记原式为 $P(x,y)$。先讨论 $f$ 不恒为零的情形。取 $t$ 使 $f(t)\\ne0$。当 $y$ 遍历实数时，$P(t,y)$ 右边的 $yf(t)$ 遍历实数，所以 $f$ 是满射。令 $c=f(0)$，由 $P(0,y)$ 得 $$@1cy.\\tag{1}$$","Write $P(x,y)$ for the given equation. First suppose $f$ is not identically zero. Choose $t$ with $f(t)\\ne0$. As $y$ runs over the reals, the right side of $P(t,y)$, namely $yf(t)$, takes every real value. Thus $f$ is onto. Put $c=f(0)$ and use $P(0,y)$ to obtain $$@1cy.\\tag{1}$$"]
 },
 "c34cba9329d2cb0d9a":{
  "0":[1,["=U−L"],5,7,"作对称点把整数 $a,b$ 变为整数 $2b-a$，故所有标记点都是整数。对目标整数 $n$，记 $m=\\max(n,1-n)$。要限制一次操作能将标记范围扩大多少，先取当前最左和最右两点 $L,U$。它们之间的距离为 $d@1$。","Reflection sends integers $a,b$ to the integer $2b-a$, so all marked points are integers. For the target integer $n$, put $m=\\max(n,1-n)$. To bound the growth of the marked interval in one move, let $L,U$ be its current left and right endpoints. Its length is $d@1$."]
 },
 "5717d70267d906017b":{
  "0":[1,["①　$=r_{t-1}+2^{t-1}$","②　$1+2+8+32+128+512+2048$"],10,61,"原串有 $6873$ 位。按原来的位置编号，第 $t$ 轮后剩余位置构成公差为 $2^t$ 的等差数列，首项记为 $r_t$。起初 $r_0=1$。奇数轮保留第一项，故 $r_t=r_{t-1}$。偶数轮从第二项开始保留，故 $r_t@1$。于是 $$r_{12}=@2=2731.$$","The original string has $6873$ digits. In the original numbering, the positions left after round $t$ form an arithmetic progression of common difference $2^t$. Denote its first term by $r_t$, with $r_0=1$. Odd rounds keep the first position, so $r_t=r_{t-1}$. Even rounds keep the second position first, so $r_t@1$. Hence $$r_{12}=@2=2731.$$"]
 },
 "12878de87e5cb13d2c":{
  "0":[1,["$=c d_v$"],5,7,"用无孤立点的简单图表示朋友关系。客人 $v$ 有 $d_v$ 位朋友，初始水量为 $w_v$，每杯水量为 $y_v=w_v/d_v$。若无人改变水量，则 $d_vy_v=\\sum_{u\\sim v}y_u$。每个连通分量中，$y$ 取最大值的点和它的邻点有相同的 $y$ 值。沿路径逐个比较，整个分量的 $y$ 值相同，记为 $c$。故 $w_v@1$。","Use a simple graph with no isolated vertices. Guest $v$ has $d_v$ friends and starts with $w_v$ units of water, so each cup holds $y_v=w_v/d_v$. If no amount changes, $d_vy_v=\\sum_{u\\sim v}y_u$. At a vertex of maximum $y$ in a component, the average of the neighbors equals that maximum. All neighbors attain it too. Following paths gives a common value $c$ in the component. Hence $w_v@1$."]
 },
 "1aae9435665990e695":{
  "0":[1,["$21$"],5,7,"把要验证的金属锭记为 $A$。试用两组金属锭，重量分别为 $1,2,3,5$ 和 $1,4,6$，只有 $A$ 在两组中都出现。两组都没有撑破袋子。若六块不同金属锭共重 $U$，$A$ 重 $a$，则 $U+a\\le22$。六个互异正整数之和至少为 $$1+2+3+4+5+6=@1.$$","Call the target ingot $A$. Test two sets with weights $1,2,3,5$ and $1,4,6$. Only $A$ occurs in both. Neither test breaks the bag. If the six distinct ingots together weigh $U$ and $A$ weighs $a$, then $U+a\\le22$. The sum of six distinct positive integers is at least $$1+2+3+4+5+6=@1.$$"]
 },
 "d20b2b6b2c738e37dc":{
  "1":[0,["①　$(a-c)^2+(b-c)^2\\ge$","②　$=504.5$"],10,61,"记 $U$ 为四个数的六个两两差的平方和。由各项的系数，$E\\ge2U-(a-b)^2$。利用平方和估计，$$@1\\frac{(a-b)^2}{2},\\qquad (a-d)^2+(b-d)^2\\ge\\frac{(a-b)^2}{2}.$$ 因此 $U\\ge2(a-b)^2$，从而 $E\\ge3U/2$。再算四个数的平均值 $m=2018/4@2$。","Let $U$ be the sum of all six squared differences. The coefficients give $E\\ge2U-(a-b)^2$. Bounding the sums of two squares gives $$@1\\frac{(a-b)^2}{2},\\qquad (a-d)^2+(b-d)^2\\ge\\frac{(a-b)^2}{2}.$$ Hence $U\\ge2(a-b)^2$ and $E\\ge3U/2$. The mean of the four numbers is $m=2018/4@2$."]
 },
 "a26262b3d209dc06cc":{
  "0":[1,["$3$"],5,7,"引入向量 $$\\begin{aligned}U&=\\left(\\sqrt3 x+\\frac{\\sqrt3 z}{2},\\frac z2\\right),\\\\ V&=\\left(\\frac{\\sqrt3(y+z)}2,\\frac{3y+z}2\\right).\\end{aligned}$$ 展开平方并代入题设，得 $|U|^2=1$，$|V|^2=4$，$|U-V|^2=3t$。由三角不等式及其反向形式得 $$1=\\bigl||V|-|U|\\bigr|\\le|U-V|\\le |U|+|V|=@1.$$","Introduce the vectors $$\\begin{aligned}U&=\\left(\\sqrt3 x+\\frac{\\sqrt3 z}{2},\\frac z2\\right),\\\\ V&=\\left(\\frac{\\sqrt3(y+z)}2,\\frac{3y+z}2\\right).\\end{aligned}$$ Expanding squares and using the given equations yields $|U|^2=1$, $|V|^2=4$ and $|U-V|^2=3t$. Apply the triangle inequality and its reverse to get $$1=\\bigl||V|-|U|\\bigr|\\le|U-V|\\le |U|+|V|=@1.$$"],
  "1":[0,["$1$"],5,7,"引入向量 $$\\begin{aligned}U&=\\left(\\sqrt3 x+\\frac{\\sqrt3 z}{2},\\frac z2\\right),\\\\ V&=\\left(\\frac{\\sqrt3(y+z)}2,\\frac{3y+z}2\\right).\\end{aligned}$$ 展开平方并代入题设，得 $|U|^2=1$，$|V|^2=4$，$|U-V|^2=3t$。由三角不等式及其反向形式得 $$@1=\\bigl||V|-|U|\\bigr|\\le|U-V|\\le |U|+|V|=3.$$","Introduce the vectors $$\\begin{aligned}U&=\\left(\\sqrt3 x+\\frac{\\sqrt3 z}{2},\\frac z2\\right),\\\\ V&=\\left(\\frac{\\sqrt3(y+z)}2,\\frac{3y+z}2\\right).\\end{aligned}$$ Expanding squares and using the given equations yields $|U|^2=1$, $|V|^2=4$ and $|U-V|^2=3t$. Apply the triangle inequality and its reverse to get $$@1=\\bigl||V|-|U|\\bigr|\\le|U-V|\\le |U|+|V|=3.$$"]
 },
 "dfd85bb33414a13858":{
  "0":[1,["①　$0$","②　$=x f(x)$"],10,61,"记原式为 $P(x,y)$。若 $a\\ne0$ 且 $f(a)=0$，则 $f(a^2)=af(a+y)$ 对所有 $y$ 成立，故 $f$ 恒为零。以下设 $f$ 不恒为零。令 $c=f(0)$，由 $P(0,0)$ 得 $f(c^2)=0$，故 $c=0$。于是 $$f(t)=@1\\quad\\Longleftrightarrow\\quad t=0.\\tag{1}$$ 再用 $P(x,0)$ 和 $P(-x,0)$，得 $$f(x^2)@2=-xf(-x).$$","Write $P(x,y)$ for the equation. If $a\\ne0$ and $f(a)=0$, then $f(a^2)=af(a+y)$ for all $y$, forcing $f$ to vanish identically. Now suppose $f$ is not identically zero. Put $c=f(0)$. From $P(0,0)$ we get $f(c^2)=0$, hence $c=0$. Thus $$f(t)=@1\\quad\\Longleftrightarrow\\quad t=0.\\tag{1}$$ Using $P(x,0)$ and $P(-x,0)$ yields $$f(x^2)@2=-xf(-x).$$"],
  "1":[0,["①　$f(a^2)=$","②　f(a)="],10,61,"记原式为 $P(x,y)$。若存在 $a\\ne0$ 使 $f(a)=0$，则 $P(a,y)$ 给出 $$@1a f(a+y)\\qquad(y\\in\\mathbb R).$$ 由于 $a+y$ 遍历实数，$f$ 是常函数。再由 $@20$ 确定这个常数。","Write $P(x,y)$ for the equation. Suppose $a\\ne0$ and $f(a)=0$. Substituting into $P(a,y)$ gives $$@1a f(a+y)\\qquad(y\\in\\mathbb R).$$ Since $a+y$ takes all real values, $f$ is constant. Determine that constant using $@20$."]
 },
 "407ad9f24e969f5dc4":{
  "0":[1,["$\\ge-1$"],5,7,"实数范围内，四次根的被开方数须满足 $4x+4\\ge0$。因此 $x@1$。","For the fourth root to be real we need $4x+4\\ge0$. Hence $x@1$."],
  "1":[0,["①　$=4t^4$","②　$\\sqrt[4]{4x+4}=$"],10,61,"先由 $4x+4\\ge0$ 得 $x\\ge-1$。令 $$t=\\sqrt[4]{\\frac{x+1}{4}}\\ge0.$$ 由定义，$x+1@1$，且 $@22t$。","The condition $4x+4\\ge0$ gives $x\\ge-1$. Put $$t=\\sqrt[4]{\\frac{x+1}{4}}\\ge0.$$ By definition, $x+1@1$ and $@22t$."]
 },
 "09b33d73d634afa514":{
  "0":[1,["$x^3+2x^2+2x+1$"],5,7,"记 $D_k=x^k+x+1$。模 $D_k$ 有 $x^k\\equiv-x-1$。因此 $$\\begin{aligned}x^{2k+1}+x+1&\\equiv x(x+1)^2+x+1\\\\&=@1\\\\&=(x+1)(x^2+x+1).\\end{aligned}\\tag{1}$$","Put $D_k=x^k+x+1$. Modulo $D_k$ we have $x^k\\equiv-x-1$. Hence $$\\begin{aligned}x^{2k+1}+x+1&\\equiv x(x+1)^2+x+1\\\\&=@1\\\\&=(x+1)(x^2+x+1).\\end{aligned}\\tag{1}$$"]
 },
 "914bb2bf00db75fd12":{
  "1":[0,["①　$\\gcd(p^n+3^n,3)=$","②　$>|p-3|$"],10,61,"从 $p^{n+1}+3^{n+1}$ 中减去 $p(p^n+3^n)$，得 $$p^n+3^n\\mid(3-p)3^n.\\tag{1}$$ 若 $3\\nmid p$，则 $@11$，由 (1) 可得 $p^n+3^n\\mid p-3$。但 $p^n+3^n\\ge p+3@2$，矛盾。故可令 $p=3k$，将原条件化为 $k^n+1\\mid3(k^{n+1}+1)$。","Subtract $p(p^n+3^n)$ from $p^{n+1}+3^{n+1}$ to obtain $$p^n+3^n\\mid(3-p)3^n.\\tag{1}$$ If $3\\nmid p$, then $@11$, so (1) gives $p^n+3^n\\mid p-3$. But $p^n+3^n\\ge p+3@2$, a contradiction. Thus write $p=3k$ to reduce the original condition to $k^n+1\\mid3(k^{n+1}+1)$."]
 },
 "60dcdb60263d226642":{
  "1":[0,["$P(x)=$"],5,7,"常数多项式不能取遍有理数。设 $\\deg P=d\\ge1$。对 $i=0,1,\\ldots,d$，取有理数 $x_i$ 使 $P(x_i)=i$。函数值各异，故这些 $x_i$ 两两不同。拉格朗日插值公式给出 $$@1\\sum_{i=0}^d i\\prod_{j\\ne i}\\frac{x-x_j}{x_i-x_j}.$$","A constant polynomial cannot attain every rational value. Let $\\deg P=d\\ge1$. For $i=0,1,\\ldots,d$, choose a rational $x_i$ with $P(x_i)=i$. Distinct values give distinct inputs. Lagrange interpolation yields $$@1\\sum_{i=0}^d i\\prod_{j\\ne i}\\frac{x-x_j}{x_i-x_j}.$$"]
 },
 "701d07d1524e66c0bf":{
  "0":[1,["①　$=t^2$","②　$m^5+487$"],10,61,"模 $16$ 时，若 $a_n$ 为偶数，则 $a_{n+1}\\equiv7$。若 $a_n$ 为奇数，则 $a_n^4\\equiv1$，故 $a_{n+1}\\equiv a_n+7$。从 $a_2$ 起，余数只会在 $7$ 和 $14$ 之间交替，两者都不是平方剩余。若前两项同时为平方，则对某些正整数 $t,u$，有 $m@1$ 和 $@2=u^2$。","Work modulo $16$. If $a_n$ is even, then $a_{n+1}\\equiv7$. If it is odd, $a_n^4\\equiv1$, so $a_{n+1}\\equiv a_n+7$. From $a_2$ onward the residues alternate between $7$ and $14$, neither a square modulo $16$. For the first two terms both to be squares, we need $m@1$ and $@2=u^2$ for some positive integers $t,u$."],
  "1":[0,["$=u^2$"],5,7,"模 $16$ 时，若 $a_n$ 为偶数，则 $a_{n+1}\\equiv7$。若 $a_n$ 为奇数，则 $a_n^4\\equiv1$，故 $a_{n+1}\\equiv a_n+7$。从 $a_2$ 起，余数只会在 $7$ 和 $14$ 之间交替，两者都不是平方剩余。若前两项同时为平方，则对某些正整数 $t,u$，有 $m=t^2$ 和 $m^5+487@1$。","Work modulo $16$. If $a_n$ is even, then $a_{n+1}\\equiv7$. If it is odd, $a_n^4\\equiv1$, so $a_{n+1}\\equiv a_n+7$. From $a_2$ onward the residues alternate between $7$ and $14$, neither a square modulo $16$. For the first two terms both to be squares, we need $m=t^2$ and $m^5+487@1$ for some positive integers $t,u$."]
 },
 "2c469dc6ffa40c4c08":{
  "0":[1,["$0$"],5,7,"记原式为 $P(x,y)$，令 $c=f(0)$。先代入 $x=y=0$，约去两边相同的项，得到 $f(c)=@1$。","Write $P(x,y)$ for the equation and put $c=f(0)$. Substitute $x=y=0$ and cancel the common term to get $f(c)=@1$."]
 },
 "fa051582e7c09ca670":{
  "0":[1,["$1/2$"],5,7,"当 $n\\ge3$ 时，先观察原式在交换 $x$ 与 $1-x$ 后是否改变。若最大值只能在一个点取得，那么这个点必须满足 $x=@1$。是否确实取到最大值还需证明。","For $n\\ge3$, compare the expression at $x$ and $1-x$. If there is a unique maximizer, symmetry forces it to satisfy $x=@1$. We still need to prove that it gives the maximum."],
  "1":[0,["①　$x+y=$","②　$=(x+y)\\sum_{k=1}^{n-1}\\binom nk x^{k-1}y^{n-k-1}$"],10,61,"设 $n\\ge2$，令 $y=1-x>0$，记 $m=n-1$。利用 $@11$，对 $(x+y)^n$ 作二项式展开，约去首尾项后得到 $$\\frac{1-x^n-y^n}{xy}@2.$$","For $n\\ge2$ put $y=1-x>0$ and $m=n-1$. Use $@11$ and expand $(x+y)^n$. Removing the first and last terms gives $$\\frac{1-x^n-y^n}{xy}@2.$$"]
 },
 "2f204646830dbf7fb3":{
  "0":[1,["①　$\\le S(u)+S(v)$","②　$=S\\!\\left(\\sum_j d_jc10^j\\right)$"],10,61,"非负整数 $u,v$ 相加时，每进一位会使各位数字之和减少 $9$，所以 $$S(u+v)@1.$$ 设 $m=\\sum_j d_j10^j$ 为十进制展开。乘以 $10^j$ 不改变数字和，故对正整数 $c$ 有 $$S(cm)@2\\le\\sum_j d_jS(c)=S(c)S(m).$$","Each carry when adding nonnegative integers $u,v$ reduces the digit sum by $9$, so $$S(u+v)@1.$$ Write $m=\\sum_j d_j10^j$ in decimal. Since multiplying by $10^j$ preserves digit sums, for any positive integer $c$ we have $$S(cm)@2\\le\\sum_j d_jS(c)=S(c)S(m).$$"],
  "1":[0,["①　$S(u+v)\\le$","②　$\\sum_j d_jS(c)=$"],10,61,"非负整数 $u,v$ 相加时，每进一位会使各位数字之和减少 $9$，所以 $$@1 S(u)+S(v).$$ 设 $m=\\sum_j d_j10^j$ 为十进制展开。乘以 $10^j$ 不改变数字和，故对正整数 $c$ 有 $$S(cm)=S\\!\\left(\\sum_j d_jc10^j\\right)\\le@2 S(c)S(m).$$","Each carry when adding nonnegative integers $u,v$ reduces the digit sum by $9$, so $$@1 S(u)+S(v).$$ Write $m=\\sum_j d_j10^j$ in decimal. Since multiplying by $10^j$ preserves digit sums, for any positive integer $c$ we have $$S(cm)=S\\!\\left(\\sum_j d_jc10^j\\right)\\le@2 S(c)S(m).$$"]
 },
 "1bab1d378b0dafb3c0":{
  "0":[1,["$\\le\\sum_{i=1}^{100}x_i$"],5,7,"将第 $i$ 个约束乘以非负数 $x_i$。把一百个不等式相加，按模 $100$ 处理下标，可得 $$\\sum_{i=1}^{100}x_i^2+\\sum_{i=1}^{100}x_ix_{i+1}+S@1.$$","Multiply the $i$th constraint by the nonnegative number $x_i$. Sum all one hundred inequalities with subscripts taken modulo $100$ to obtain $$\\sum_{i=1}^{100}x_i^2+\\sum_{i=1}^{100}x_ix_{i+1}+S@1.$$"]
 },
 "a65719079189e98aff":{
  "1":[0,["$q^q>$"],5,7,"先比较不同底数的幂。若 $q>p\\ge2$ 是整数，则 $q^q>q^p$。再比较 $q^p$ 与 $p^p$，可得 $$@1p^p.$$ 这将帮助我们把形如 $p^p$ 的候选数按大小排列。","First compare powers with different bases. For integers $q>p\\ge2$ we have $q^q>q^p$. Comparing $q^p$ with $p^p$ then gives $$@1p^p.$$ This orders candidates of the form $p^p$."]
 },
 "17dcdd958bb621bb7b":{
  "0":[1,["$=x(x+2)P(x-2)$"],5,7,"先将等式两边的二次因式分别分解，为代入特殊值做准备。原等式变为 $$(x-2)(x-4)P(x)@1.$$","Factor the two quadratic multipliers before substituting special values. The equation becomes $$(x-2)(x-4)P(x)@1.$$"],
  "1":[0,["$(x-2)(x-4)P(x)=$"],5,7,"先将等式两边的二次因式分别分解，为代入特殊值做准备。原等式变为 $$@1x(x+2)P(x-2).$$","Factor the two quadratic multipliers before substituting special values. The equation becomes $$@1x(x+2)P(x-2).$$"]
 },
 "883581525e01e3d23b":{
  "0":[1,["①　$\\le f(x)+1/n$","②　$\\le f(x+1/n)-1/n$"],10,61,"取非零整数 $n$，题设给出 $$f(x+1/n)@1.$$ 再把 $x,n$ 同时换成 $x+1/n,-n$，得到 $$f(x)@2.$$","For a nonzero integer $n$, the assumption gives $$f(x+1/n)@1.$$ Now replace $x,n$ simultaneously by $x+1/n,-n$ to obtain $$f(x)@2.$$"],
  "1":[0,["①　$f(x+1/n)\\le$","②　$f(x)\\le$"],10,61,"取非零整数 $n$，题设给出 $$@1 f(x)+1/n.$$ 再把 $x,n$ 同时换成 $x+1/n,-n$，得到 $$@2 f(x+1/n)-1/n.$$","For a nonzero integer $n$, the assumption gives $$@1 f(x)+1/n.$$ Now replace $x,n$ simultaneously by $x+1/n,-n$ to obtain $$@2 f(x+1/n)-1/n.$$"]
 },
 "7db59a1ac39fc8f582":{
  "0":[1,["$9$"],5,7,"先估计取整前的和。由柯西不等式及 $a+b+c=1$ 得 $$\\frac1a+\\frac1b+\\frac1c\\ge\\frac{(1+1+1)^2}{a+b+c}=@1.$$","Estimate the sum before taking floors. Cauchy–Schwarz and $a+b+c=1$ give $$\\frac1a+\\frac1b+\\frac1c\\ge\\frac{(1+1+1)^2}{a+b+c}=@1.$$"],
  "1":[0,["$\\frac{(1+1+1)^2}{a+b+c}=$"],5,7,"先估计取整前的和。由柯西不等式及 $a+b+c=1$ 得 $$\\frac1a+\\frac1b+\\frac1c\\ge@19.$$","Estimate the sum before taking floors. Cauchy–Schwarz and $a+b+c=1$ give $$\\frac1a+\\frac1b+\\frac1c\\ge@19.$$"]
 },
 "88258868e94f1b637f":{
  "0":[1,["①　$=10^r u$","②　$=10^s v$"],10,61,"分别将 $2^n$ 和 $5^n$ 写成十进制科学记数法。设对应的指数为 $r,s$，有效数字部分为 $u,v$，其中 $1\\le u,v<10$。于是 $$2^n@1,\\qquad 5^n@2.$$","Write $2^n$ and $5^n$ in decimal scientific notation, in that order. Let $r,s$ be their exponents and $u,v$ their significands, with $1\\le u,v<10$. Then $$2^n@1,\\qquad 5^n@2.$$"],
  "1":[0,["①　$2^n=$","②　$5^n=$"],10,61,"分别将 $2^n$ 和 $5^n$ 写成十进制科学记数法。设对应的指数为 $r,s$，有效数字部分为 $u,v$，其中 $1\\le u,v<10$。于是 $$@110^r u,\\qquad @210^s v.$$","Write $2^n$ and $5^n$ in decimal scientific notation, in that order. Let $r,s$ be their exponents and $u,v$ their significands, with $1\\le u,v<10$. Then $$@110^r u,\\qquad @210^s v.$$"]
 },
 "191e5fe4bd5095a9ee":{
  "0":[1,["$=x+y'$"],5,7,"将七个正数排列成 $a_1<\\cdots<a_7$。固定和 $z=a_k$，两个加数都须取自前 $k-1$ 个数。若两种表示有共同的加数 $x$，则 $x+y@1=z$，从而 $y=y'$。因此不同的无序加数对互不相交。","Order the seven positive numbers as $a_1<\\cdots<a_7$. For a fixed sum $z=a_k$, both summands are among the first $k-1$ entries. If two representations share $x$, we have $x+y@1=z$, so $y=y'$. Thus distinct unordered pairs are disjoint."],
  "1":[0,["$x+y=$"],5,7,"将七个正数排列成 $a_1<\\cdots<a_7$。固定和 $z=a_k$，两个加数都须取自前 $k-1$ 个数。若两种表示有共同的加数 $x$，则 $@1x+y'=z$，从而 $y=y'$。因此不同的无序加数对互不相交。","Order the seven positive numbers as $a_1<\\cdots<a_7$. For a fixed sum $z=a_k$, both summands are among the first $k-1$ entries. If two representations share $x$, we have $@1x+y'=z$, so $y=y'$. Thus distinct unordered pairs are disjoint."]
 },
 "57b34541b36a7331cf":{
  "1":[0,["16·22"],5,7,"把 $1,2,4,5,7,8$ 配成三对，每对的余数分别为 $1,2$。选完 $j$ 对后，和模 $3$ 余 $0,1,2$ 的子集数记为 $A_j,B_j,B_j$。由每对的余数分布 $(2,1,1)$ 得 $$A_{j+1}=2A_j+2B_j,\\quad B_{j+1}=A_j+3B_j.$$ 从 $(1,0)$ 出发，三次递推得到 $(22,21)$。再从 $\\{0,3,6,9\\}$ 任取子集。尚未扣除空集时，和为 $3$ 的倍数的选法有 $@1$ 种。","Pair $1,2,4,5,7,8$ so each pair has residues $1,2$ modulo $3$. After $j$ pairs let the counts for sums of residues $0,1,2$ be $A_j,B_j,B_j$. Each pair contributes counts $(2,1,1)$, giving $$A_{j+1}=2A_j+2B_j,\\quad B_{j+1}=A_j+3B_j.$$ Three steps from $(1,0)$ give $(22,21)$. Choose any subset of $\\{0,3,6,9\\}$ independently. Including the empty set, there are $@1$ choices with sum divisible by $3$."]
 },
 "1a8f190688ea288902":{
  "0":[1,["$\\le40$"],5,7,"先检查 $n\\le40$ 的可能性。由于 $|a_i|<1$，得到 $$\\sum_{i=1}^n a_i^2<n@1.$$ 这与给定的平方和矛盾。","First test $n\\le40$. Since $|a_i|<1$, we have $$\\sum_{i=1}^n a_i^2<n@1.$$ This contradicts the required sum of squares."],
  "1":[0,["①　$\\min(p,q)\\le$","②　$\\sum|a_i|=$"],10,61,"由 $\\sum a_i^2<n$ 知 $n>40$。若 $n=41$，记正项、负项的个数为 $p,q$。正项的和与负项绝对值的和相等，记为 $S$。由 $p+q\\le41$ 及 $|a_i|<1$，有 $$S<p,\\quad S<q,\\quad @120.$$ 非零项满足 $a_i^2<|a_i|$，故 $$\\sum a_i^2<@22S<2\\min(p,q)\\le40.$$","As $\\sum a_i^2<n$, we have $n>40$. If $n=41$, let $p,q$ count positive and negative terms. Let $S$ be the sum of the positive terms, equal to the sum of the absolute values of the negative ones. From $p+q\\le41$ and $|a_i|<1$, $$S<p,\\quad S<q,\\quad @120.$$ For nonzero terms, $a_i^2<|a_i|$, so $$\\sum a_i^2<@22S<2\\min(p,q)\\le40.$$"]
 },
 "519be2efc230365cb9":{
  "0":[1,["①　$\\frac{13}{476}$","②　$119$"],10,61,"先约分，再从分母中分离出 $2$ 的幂，最后分解剩下的奇因数。$$\\frac{39}{1428}=@1=\\frac14\\cdot\\frac{13}{119},\\qquad @2=7\\cdot17.$$","Reduce the fraction, separate the power of two in its denominator and factor the remaining odd part. $$\\frac{39}{1428}=@1=\\frac14\\cdot\\frac{13}{119},\\qquad @2=7\\cdot17.$$"],
  "1":[0,["①　$\\frac{39}{1428}$","②　$=7\\cdot17$"],10,61,"先约分，再从分母中分离出 $2$ 的幂，最后分解剩下的奇因数。$$@1=\\frac{13}{476}=\\frac14\\cdot\\frac{13}{119},\\qquad119@2.$$","Reduce the fraction, separate the power of two in its denominator and factor the remaining odd part. $$@1=\\frac{13}{476}=\\frac14\\cdot\\frac{13}{119},\\qquad119@2.$$"]
 },
 "8beff02cfea7436746":{
  "1":[0,["$\\equiv25$"],5,7,"记题中的乘积为 $M$。因为其中有因子 $5^2$，故 $25\\mid M$。又因每个奇数的平方模 $4$ 都余 $1$，故 $M\\equiv1\\pmod4$。在 $0,25,50,75$ 中找出同时满足这两个条件的余数，得 $$M@1\\pmod{100}.$$","Write $M$ for the product. Its factor $5^2$ gives $25\\mid M$. Every odd square is $1$ modulo $4$, so $M\\equiv1\\pmod4$. Select the residue among $0,25,50,75$ satisfying both conditions. Thus $$M@1\\pmod{100}.$$"]
 },
 "3739e1c33e609635bd":{
  "1":[0,["①　5·3·3·2","②　1+12+90"],10,61,"先数不含整除对的子集，包括空集。含 $1$ 的只有 $\\{1\\}$。含 $2$ 而不含 $1$ 时，禁止其他偶数，且 $3,9$ 不可同选，故有 $3\\cdot2^2=12$ 种。若两者都不含，将剩下的数分成 $\\{3,6,9\\},\\{4,8\\},\\{5,10\\},\\{7\\}$。组间没有整除关系，第一组可单选 $3$ 或任取 $6,9$ 的子集。此类共有 $@1$ 种。三类合计 $@2$ 种。","Count subsets with no divisibility pair, including the empty set. Only $\\{1\\}$ contains $1$. If $2$ is present but $1$ is absent, no other even number is allowed, and $3,9$ cannot both occur. This gives $3\\cdot2^2=12$ choices. If neither is present, group the rest as $\\{3,6,9\\},\\{4,8\\},\\{5,10\\},\\{7\\}$. No divisibility crosses groups. In the first group choose $3$ alone or any subset of $\\{6,9\\}$. This case gives $@1$ choices. The three cases together give $@2$."]
 },
 "67d994fc4f08a1b52a":{
  "0":[1,["$4060$"],5,7,"先不限制三个顶点之间的边。每个无序三元组只计一次，故总共有 $\\binom{30}{3}=@1$ 个三元组。","Ignore edges for the moment. Counting each unordered triple of distinct vertices once gives $\\binom{30}{3}=@1$ triples in total."]
 },
 "c382d55d4567d7eeee":{
  "0":[1,["①　$41$","②　$2050$","③　$32$"],15,60,"改数未选中的水晶。允许的重量共有 $(90-10)/2+1=@1$ 种，每种取一颗，总重为 $$\\frac{(10+90)\\cdot41}{2}=@2.$$ 要选出总重 $2018$ 克的水晶，未选中的应重 $2050-2018=@3$ 克。","Count the omitted crystals. There are $(90-10)/2+1=@1$ possible weights. Taking one of each gives a total weight in grams of $$\\frac{(10+90)\\cdot41}{2}=@2.$$ To select $2018$ grams, omit crystals weighing $2050-2018=@3$ grams in total."]
 },
 "d8afad3cc4885f5981":{
  "0":[1,["$8$"],5,7,"由条件可知，$f(3)$ 是正整数。为了检验题设给出的下界能否达到，先对 $f(3)$ 从小到大逐个试值。满足 $f(3)\\ge7$ 的前两个整数候选分别为 $7$ 和 $@1$。","The function takes positive integer values. To test the given lower bound, examine integer candidates for $f(3)$ in increasing order. The first two allowed by $f(3)\\ge7$ are $7$ and $@1$."]
 },
 "fc1599888b6ecfb078":{
  "0":[0,["①　$=h(x)+h(y)$","②　$=h(x)$"],10,61,"对非零实数 $x$，令 $g(x)=f(1/x)$。则 $g$ 为偶函数，且 $xy(x+y)\\ne0$ 时有 $$g(x+y)=g(x)+g(y)+2xy-2000.$$ 令 $h(x)=g(x)-x^2-2000$。在同样条件下，展开 $(x+y)^2$ 并利用偶性，得到 $$h(x+y)@1,\\qquad h(-x)@2.$$","For nonzero $x$ set $g(x)=f(1/x)$. The function $g$ is even, and for $xy(x+y)\\ne0$ it satisfies $$g(x+y)=g(x)+g(y)+2xy-2000.$$ Let $h(x)=g(x)-x^2-2000$. Under the same conditions expand $(x+y)^2$ and use evenness to get $$h(x+y)@1,\\qquad h(-x)@2.$$"],
  "1":[0,["①　$h(x+y)=$","②　$h(-x)=$"],10,61,"对非零实数 $x$，令 $g(x)=f(1/x)$。则 $g$ 为偶函数，且 $xy(x+y)\\ne0$ 时有 $$g(x+y)=g(x)+g(y)+2xy-2000.$$ 令 $h(x)=g(x)-x^2-2000$。在同样条件下，展开 $(x+y)^2$ 并利用偶性，得到 $$@1h(x)+h(y),\\qquad @2h(x).$$","For nonzero $x$ set $g(x)=f(1/x)$. The function $g$ is even, and for $xy(x+y)\\ne0$ it satisfies $$g(x+y)=g(x)+g(y)+2xy-2000.$$ Let $h(x)=g(x)-x^2-2000$. Under the same conditions expand $(x+y)^2$ and use evenness to get $$@1h(x)+h(y),\\qquad @2h(x).$$"]
 },
 "1f564ae205da54c798":{
  "0":[1,["≥1"],5,7,"令 $k=\\lfloor\\sqrt n\\rfloor$。先确认分母不会为零。由于 $n$ 是正整数，$\\sqrt n\\ge1$，从而 $k@1$。","Let $k=\\lfloor\\sqrt n\\rfloor$. First check that the denominator is nonzero. Since $n$ is a positive integer, $\\sqrt n\\ge1$, so $k@1$."],
  "1":[0,["①　$k^2\\le$","②　$\\lfloor\\sqrt n\\rfloor=$"],10,61,"令 $k=\\lfloor\\sqrt n\\rfloor$。因为 $n$ 是正整数，$k\\ge1$ 且 $$@1 n\\le(k+1)^2-1.$$ 若 $n<(k+1)^2-1$，则 $n$ 与 $n+1$ 在同一个平方区间内，因此 $$@2\\lfloor\\sqrt{n+1}\\rfloor=k.$$","Set $k=\\lfloor\\sqrt n\\rfloor$. As $n$ is a positive integer, $k\\ge1$ and $$@1 n\\le(k+1)^2-1.$$ If $n<(k+1)^2-1$, then both $n$ and $n+1$ lie between the same consecutive squares, giving $$@2\\lfloor\\sqrt{n+1}\\rfloor=k.$$"]
 },
 "67dd50914a5dbfe12d":{
  "1":[0,["①　$t^2+t+1$","②　$t^2-3t+1$"],10,61,"设 $t=x+1\\ne0$、$u=t+1/t$。代入得到 $u^2-2u=3$，所以 $u=-1$ 或 $u=3$。分别乘以 $t$ 消去分母。若 $u=-1$，则 $@1=0$，判别式为负。若 $u=3$，则 $@2=0$。","Set $t=x+1\\ne0$ and $u=t+1/t$. Substitution gives $u^2-2u=3$, so $u=-1$ or $u=3$. Multiply through by $t$ in each case. For $u=-1$ we get $@1=0$, whose discriminant is negative. For $u=3$ we get $@2=0$."]
 },
 "84c814bbf65d19a71f":{
  "1":[0,["$16383-4096$"],5,7,"先确定二进制位数的上限。考虑一个恰有一位是 $0$ 的十四位二进制数。首位必须为 $1$。从全为 $1$ 的数出发，把允许的最高一位改成 $0$，所得最小值为 $$@1=12287>9999.$$","First bound the binary length. Consider a fourteen-digit binary number with exactly one zero. Its leading digit must be one. Start with fourteen ones and turn the highest permitted digit into zero. The smallest value is $$@1=12287>9999.$$"]
 },
 "e01292e3e3db27e292":{
  "0":[1,["①　$=c\\prod_{i=1}^d(x-r_i)$","②　$-1$"],10,61,"由于 $P(0)\\ne P(3)$，设 $\\deg P=d\\ge1$，首项系数为 $c$，整数根按重数列为 $r_1,\\ldots,r_d$。分解 $P$ 并令 $x=0$，得 $$P(x)@1,\\qquad c\\prod_{i=1}^d(-r_i)=@2.$$","Since $P(0)\\ne P(3)$, write $d=\\deg P\\ge1$. Let $c$ be the leading coefficient and list the integer roots $r_1,\\ldots,r_d$ with multiplicity. Factor $P$ and evaluate at zero to get $$P(x)@1,\\qquad c\\prod_{i=1}^d(-r_i)=@2.$$"],
  "1":[0,["①　$P(x)=$","②　$c\\prod_{i=1}^d(-r_i)=$"],10,61,"由于 $P(0)\\ne P(3)$，设 $\\deg P=d\\ge1$，首项系数为 $c$，整数根按重数列为 $r_1,\\ldots,r_d$。分解 $P$ 并令 $x=0$，得 $$@1c\\prod_{i=1}^d(x-r_i),\\qquad @2-1.$$","Since $P(0)\\ne P(3)$, write $d=\\deg P\\ge1$. Let $c$ be the leading coefficient and list the integer roots $r_1,\\ldots,r_d$ with multiplicity. Factor $P$ and evaluate at zero to get $$@1c\\prod_{i=1}^d(x-r_i),\\qquad @2-1.$$"]
 },
 "ba0a4ad056f4a957f4":{
  "1":[0,["①　$2n-p=$","②　$=\\frac{p^2-1}{4}$"],10,61,"设 $s=\\sqrt{n^2-np}$ 是正整数，则 $n>p$。由 $(2n-p)^2-(2s)^2=p^2$，记 $u=2n-p-2s$，$v=2n-p+2s$。两者均为正整数且 $u<v$，故 $uv=p^2$ 迫使 $(u,v)=(1,p^2)$。对两式作加减，得到 $$@1\\frac{p^2+1}{2},\\qquad s@2.$$","Let $s=\\sqrt{n^2-np}$ be a positive integer. Then $n>p$. In $(2n-p)^2-(2s)^2=p^2$, set $u=2n-p-2s$ and $v=2n-p+2s$. They are positive integers with $u<v$, so $uv=p^2$ forces $(u,v)=(1,p^2)$. Adding and subtracting gives $$@1\\frac{p^2+1}{2},\\qquad s@2.$$"]
 },
 "8f15576399eb4664cd":{
  "0":[0,["$a+1$"],5,7,"把三个相同的数按两种次序加括号。结合律允许改变括号，交换律也可以交换最外层的两个运算对象。先构造一个反例所需的运算。要求 $a*b$ 只依赖第一个输入，且对每个实数 $a$ 都满足 $a*a=a+1$。那么对任意实数 $a,b$，运算规则必须是 $$a*b=@1.$$","Compare the two ways of grouping three identical inputs. Associativity lets us regroup them, while commutativity lets us swap the two outer operands. Start by constructing an operation for a counterexample. Require $a*b$ to depend only on its first input and satisfy $a*a=a+1$ for every real $a$. For arbitrary real $a,b$, the rule must then be $$a*b=@1.$$"],
  "1":[0,["①　$a*b=$","②　$x*x=$","③　$(x*x)*x=$"],15,60,"把三个相同的数按两种次序加括号。结合律允许改变括号，交换律也可以交换最外层的两个运算对象。试用一个忽略第二个输入、把第一个输入增加 $1$ 的运算。按定义，$@1a+1$。先算一次运算，再按两种顺序计算，可得 $$@2x+1,\\qquad x*(x*x)=x+1,\\qquad @3x+2.$$","Compare the two ways of grouping three identical inputs. Associativity lets us regroup them, while commutativity lets us swap the two outer operands. Test the operation that ignores its second input and increases its first input by one. By definition, $@1a+1$. Evaluate the inner operation and then the two possible groupings to get $$@2x+1,\\qquad x*(x*x)=x+1,\\qquad @3x+2.$$"]
 },
 "116268162d448172ed":{
  "1":[0,["①　$b^2+b+1$","②　$=7\\cdot343$"],10,61,"设 $N=m^4$，其中 $m$ 为正整数。在 $b$ 进制下展开 $777$，提取公因数 $7$。若先检验最小的正四次方候选 $7^4$，则要让余下的因式等于 $7^3$。对应的两个式子为 $$@1=343,\\qquad N@2=7^4.$$","Write $N=m^4$ for a positive integer $m$. Expand $777$ in base $b$ and factor out $7$. To test the smallest candidate positive fourth power divisible by $7$, namely $7^4$, the remaining factor must equal $7^3$. The two equations are $$@1=343,\\qquad N@2=7^4.$$"]
 },
 "919a10daa1fa5e222a":{
  "1":[0,["①　$n^2+3$","②　$(n+1)^2+3$"],10,61,"检查一个具体的正整数能否提供公共素因子。取 $n=6$，代入题中的两个表达式，分别得到 $$@1=39,\\qquad @2=52.$$ 还需证明其他 $n$ 不会给出新的公共素因子。","Test a positive integer for a common prime divisor. Substitute $n=6$ into the two expressions to obtain $$@1=39,\\qquad @2=52.$$ We still need to rule out any other common prime divisor as $n$ varies."]
 },
 "43efaf816ec5bfa6fe":{
  "0":[1,["$=p^2$"],5,7,"若 $p+n\\mid pn$，它也整除 $p(p+n)-pn$。将这个差展开，消去含 $n$ 的项，得 $$p+n\\mid p(p+n)-pn@1.$$","If $p+n\\mid pn$, the same divisor divides $p(p+n)-pn$. Expand the difference to cancel the terms in $n$, obtaining $$p+n\\mid p(p+n)-pn@1.$$"]
 },
 "d5cacaaeeaa57f5ad4":{
  "0":[1,["$12k+10$"],5,7,"先模 $3$ 考察。若 $p,q,r$ 都不为 $3$，它们模 $3$ 为 $\\pm1$，则 $pq+qr+rp$ 只能余 $0$ 或 $2$。若至少两个为 $3$，则左边余 $0$。右边余 $1$，故恰有一个为 $3$。不妨令 $r=3$，移项配成乘积，得到 $$(p+3)(q+3)=@1\\equiv2\\pmod4.$$","Work modulo $3$. If none of $p,q,r$ equals $3$, each is $\\pm1$ modulo $3$, so $pq+qr+rp$ is $0$ or $2$ modulo $3$. If two or more equal $3$, the left side is $0$ modulo $3$. As the right side is $1$ modulo $3$, exactly one prime is $3$. Take $r=3$ by symmetry and complete the product to obtain $$(p+3)(q+3)=@1\\equiv2\\pmod4.$$"]
 },
 "102d889cfb12316e92":{
  "1":[0,["①　$9-16$","②　$x^2-6x+5$"],10,61,"先检查两个较小的正整数。若 $n=1$，判别式为 $@1$。若 $n=2$，方程为 $@2=0$。检验这两种情形后，还需排除更大的 $n$。","Test the first two positive integers. When $n=1$ the discriminant is $@1$. When $n=2$ the equation becomes $@2=0$. After checking these cases, we still need to exclude larger $n$."]
 },
 "fe3415f22f20592971":{
  "0":[1,["$1$"],5,7,"先固定正整数 $m$。将 $2011=30\\cdot67+1$ 代入，按模 $30$ 计算可得 $$2011^m\\equiv@1\\pmod{30}.$$","Fix a positive integer $m$. Substitute $2011=30\\cdot67+1$ and reduce modulo $30$ to get $$2011^m\\equiv@1\\pmod{30}.$$"],
  "1":[0,["$\\equiv1$"],5,7,"先固定正整数 $m$。将 $2011=30\\cdot67+1$ 代入，按模 $30$ 计算可得 $$2011^m@1\\pmod{30}.$$","Fix a positive integer $m$. Substitute $2011=30\\cdot67+1$ and reduce modulo $30$ to get $$2011^m@1\\pmod{30}.$$"]
 },
 "a10bc32b601f924327":{
  "0":[1,["$k+2-x+\\frac{(x-1)^2}{x+k}$"],5,7,"对每个 $k=1,\\ldots,n$，把 $k+1$ 写成 $(x+k)-(x-1)$。展开平方再除以 $x+k$，得到 $$\\frac{(k+1)^2}{x+k}=@1.$$","For each $k=1,\\ldots,n$, write $k+1$ as $(x+k)-(x-1)$. Expand the square and divide by $x+k$ to obtain $$\\frac{(k+1)^2}{x+k}=@1.$$"],
  "1":[0,["$\\frac{(k+1)^2}{x+k}=$"],5,7,"对每个 $k=1,\\ldots,n$，把 $k+1$ 写成 $(x+k)-(x-1)$。展开平方再除以 $x+k$，得到 $$@1k+2-x+\\frac{(x-1)^2}{x+k}.$$","For each $k=1,\\ldots,n$, write $k+1$ as $(x+k)-(x-1)$. Expand the square and divide by $x+k$ to obtain $$@1k+2-x+\\frac{(x-1)^2}{x+k}.$$"]
 }
};
// Additional route-specific corrections include clipped context and later
// prompts that formerly stated the result next to the requested blank.
const reviewedLinkedAsks={
 "6e2ebab305e5301923":{
  "0-5":[5,["①　$25$","②　$=30/\\sqrt{109}$","③　$=25/\\sqrt{109}$"],15,60,"远端顶点在半径为 $5$ 的圆上，因此 $$\\left(\\frac s2\\right)^2+\\left(\\frac53s\\right)^2=@1.$$ 取正根得 $s@2$。近端顶点到 $O$ 的距离为 $5s/6@3<5$。","The far vertices lie on a circle of radius $5$, so $$\\left(\\frac s2\\right)^2+\\left(\\frac53s\\right)^2=@1.$$ Taking the positive root gives $s@2$. Each near vertex is at distance $5s/6@3<5$ from $O$.","",""],
  "1-3":[3,["①　$\\left(\\frac s2\\right)^2+\\left(\\frac53s\\right)^2=$","②　$\\frac{109}{36}s^2=$","③　$5s/6=$"],15,60,"用远端顶点的坐标写圆的方程，再合并同类项，得到 $$@125,\\qquad @225.$$ 正根为 $s=30/\\sqrt{109}$，近端顶点到 $O$ 的距离为 $@325/\\sqrt{109}<5$。","Use the coordinates of a far vertex in the circle equation and collect terms. This gives $$@125,\\qquad @225.$$ The positive root is $s=30/\\sqrt{109}$. Each near vertex is at distance $@325/\\sqrt{109}<5$ from $O$.","",""]
 },
 "02b0ff7117dbf6e972":{
  "1-1":[1,["$=AB'$"],5,7,"将 $B$ 关于 $EC$ 反射到 $B'$。因 $E$ 为 $AB$ 中点，$AB'\\parallel EC$。由角条件，$MB'\\parallel CA$。四边形 $AB'MC$ 的对边相等，故 $MC@1$。","Reflect $B$ across $EC$ to $B'$. Since $E$ is the midpoint of $AB$, we have $AB'\\parallel EC$. The angle condition gives $MB'\\parallel CA$. Opposite sides of the parallelogram $AB'MC$ are equal, so $MC@1$.","",""]
 },
 "8d14bcb8376863c545":{
  "0-2":[2,["$=\\frac b4(2a)$"],5,7,"唯一性使 $F,H$ 分别为 $BC,DA$ 的中点。把四个角的直角三角形面积相加，得 $$\\frac b4(AE+EB+CG+GD)@1.$$ 再从外矩形面积中减去这部分。","Uniqueness forces $F,H$ to be the midpoints of $BC,DA$. The four corner triangles have total area $$\\frac b4(AE+EB+CG+GD)@1.$$ Subtract this from the area of the outer rectangle.","",""],
  "1-1":[1,["$=\\frac{ab}{2}$"],5,7,"唯一性使 $F,H$ 分别为 $BC,DA$ 的中点。把四个角的直角三角形面积相加，得 $$\\frac b4(AE+EB+CG+GD)=\\frac b4(2a)@1.$$ 再从外矩形面积中减去这部分。","Uniqueness forces $F,H$ to be the midpoints of $BC,DA$. The four corner triangles have total area $$\\frac b4(AE+EB+CG+GD)=\\frac b4(2a)@1.$$ Subtract this from the area of the outer rectangle.","",""]
 },
 "b5f73b4f5260e26388":{
  "0-4":[4,["①　$=3\\cdot2^{a-1}$","②　$=2^{a-1}$","③　$2^{a-1}-1$"],15,60,"第二问中，距离函数在相邻两幂 $2^a,2^{a+1}$ 的中点改变斜率。记中点为 $h@1$。若 $a\\ge3$，比较中点和左右相邻整数到最近的幂的距离，得 $$f(h)@2,\\quad f(h\\pm1)=@3.$$","For part (b), the distance function changes slope midway between $2^a$ and $2^{a+1}$. Write $h@1$ for the midpoint. For $a\\ge3$, compare the distances at this point and its two neighbors to the nearest power of two. $$f(h)@2,\\quad f(h\\pm1)=@3.$$","",""],
  "1-3":[3,["①　$f(h)=$","②　$f(h\\pm1)=$"],10,61,"第二问中，距离函数在相邻两幂 $2^a,2^{a+1}$ 的中点改变斜率。记中点为 $h=3\\cdot2^{a-1}$。若 $a\\ge3$，比较中点和左右相邻整数到最近的幂的距离，得 $$@12^{a-1},\\quad @22^{a-1}-1.$$","For part (b), the distance function changes slope midway between $2^a$ and $2^{a+1}$. Write $h=3\\cdot2^{a-1}$ for the midpoint. For $a\\ge3$, compare the distances at this point and its two neighbors to the nearest power of two. $$@12^{a-1},\\quad @22^{a-1}-1.$$","",""]
 },
 "0c43d7c6d0a16556df":{
  "0-5":[5,["$3$"],5,7,"考察 $\\varphi(n)=2$ 的候选数 $3,6$。它们都满足 $2^{\\varphi(n)}-1=@1$。再检查此值是否整除相应的 $n^n$。","For the candidates $3,6$ with $\\varphi(n)=2$, both give $2^{\\varphi(n)}-1=@1$. Check whether this divides the corresponding $n^n$.","",""],
  "1-3":[3,["①　$=3$","②　$2^{\\varphi(n)}-1$"],10,61,"取满足 $\\varphi(n)=2$ 的最小正整数及其两倍，分别为 $n@1,6$。这两种情形中，题设的除数满足 $@2=3$。","Take the smallest positive integer with $\\varphi(n)=2$ and its double. These are $n@1,6$. In both cases the divisor in the problem satisfies $@2=3$.","",""]
 },
 "fafd0934270feae781":{
  "1-2":[2,["$10^{3000}\\le$"],5,7,"令 $N=9\\cdot1000^{1000}$。根据前面得到的增量估计，把 $a_N$ 夹在相邻两个 $10$ 的幂之间，$$@1 a_N<10^{3001}.$$","Set $N=9\\cdot1000^{1000}$. Use the preceding increment estimates to locate $a_N$ between consecutive powers of ten. $$@1 a_N<10^{3001}.$$","",""]
 },
 "99b9fa19a930065791":{
  "0-5":[5,["①　$-3/4$","②　$27/8$","③　$0$"],15,60,"取 $(x,y,z)=(3/2,-3/8,-1/4)$。令 $A=x,B=2y,C=3z$，则 $A=3/2$，$B=C=@1$。核验约束及等号条件，得 $$A^2+B^2+C^2=@2=4ABC,\\qquad A+B+C=@3.$$","Test $(x,y,z)=(3/2,-3/8,-1/4)$. Set $A=x,B=2y,C=3z$. Then $A=3/2$ and $B=C=@1$. Checking the constraint and the equality condition gives $$A^2+B^2+C^2=@2=4ABC,\\qquad A+B+C=@3.$$","",""],
  "1-4":[4,["①　$=-3/4$","②　$=4ABC$","③　$A+B+C=$"],15,60,"取 $(x,y,z)=(3/2,-3/8,-1/4)$。令 $A=x,B=2y,C=3z$，则 $A=3/2$，$B=C@1$。核验约束及等号条件，得 $$A^2+B^2+C^2=27/8@2,\\qquad @30.$$","Test $(x,y,z)=(3/2,-3/8,-1/4)$. Set $A=x,B=2y,C=3z$. Then $A=3/2$ and $B=C@1$. Checking the constraint and the equality condition gives $$A^2+B^2+C^2=27/8@2,\\qquad @30.$$","",""]
 },
 "90dae6c65824a431e4":{
  "0-3":[3,["①　$=m-a^2$","②　$=(a-b)(a+b-1)$"],10,61,"第二问中，若 $m=a^2+b$ 且 $a>b\\ge1$，令 $T(m)=b^2+a$。此时 $a=\\lfloor\\sqrt m\\rfloor$，所以 $b@1$ 也唯一。又 $$m-T(m)@2>0.$$ 因此可以不断下降，直到无法继续，记终点为 $\\rho(m)$。","For part (b), if $m=a^2+b$ with $a>b\\ge1$, set $T(m)=b^2+a$. Then $a=\\lfloor\\sqrt m\\rfloor$, so $b@1$ is uniquely determined too. Also $$m-T(m)@2>0.$$ Thus descent ends at a positive integer, denoted by $\\rho(m)$.","",""],
  "1-1":[1,["$m-T(m)=$"],5,7,"第二问中，若 $m=a^2+b$ 且 $a>b\\ge1$，令 $T(m)=b^2+a$。此时 $a=\\lfloor\\sqrt m\\rfloor$，所以 $b=m-a^2$ 也唯一。又 $$@1(a-b)(a+b-1)>0.$$ 因此可以不断下降，直到无法继续，记终点为 $\\rho(m)$。","For part (b), if $m=a^2+b$ with $a>b\\ge1$, set $T(m)=b^2+a$. Then $a=\\lfloor\\sqrt m\\rfloor$, so $b=m-a^2$ is uniquely determined too. Also $$@1(a-b)(a+b-1)>0.$$ Thus descent ends at a positive integer, denoted by $\\rho(m)$.","",""]
 },
 "10e60356a60b4afc0a":{
  "0-5":[5,["①　$1$","②　$23$","③　$529+49$"],15,60,"由 $p=2x^2-49$ 检验两个候选整数，$$p=@1\\quad(x=5),\\qquad p=@2\\quad(x=6).$$ 对第二种情形，还应计算 $p^2+49=@3=578$，并与 $2\\cdot17^2$ 比较。","Check both candidate integers using $p=2x^2-49$. $$p=@1\\quad(x=5),\\qquad p=@2\\quad(x=6).$$ In the second case compute $p^2+49=@3=578$ and compare it with $2\\cdot17^2$.","",""],
  "1-4":[4,["①　$=1$","②　$=23$","③　$578$"],15,60,"由 $p=2x^2-49$ 检验两个候选整数，$$p@1\\quad(x=5),\\qquad p@2\\quad(x=6).$$ 对第二种情形，还应计算 $p^2+49=529+49=@3$，并与 $2\\cdot17^2$ 比较。","Check both candidate integers using $p=2x^2-49$. $$p@1\\quad(x=5),\\qquad p@2\\quad(x=6).$$ In the second case compute $p^2+49=529+49=@3$ and compare it with $2\\cdot17^2$.","",""]
 },
 "aac9aae6cde21dee9b":{
  "0-5":[5,["$1936$"],5,7,"按指标奇偶分别应用前面的估计，用两个相邻平方数夹住 $a_{2000}^2$，$$44^2=@1<2000\\le a_{2000}^2\\le2001<45^2.$$","Apply the preceding bounds for odd and even indices. Compare $a_{2000}^2$ with consecutive squares. $$44^2=@1<2000\\le a_{2000}^2\\le2001<45^2.$$","",""],
  "1-4":[4,["$2025$"],5,7,"按指标奇偶分别应用前面的估计，用两个相邻平方数夹住 $a_{2000}^2$，$$44^2<2000\\le a_{2000}^2\\le2001<@1=45^2.$$","Apply the preceding bounds for odd and even indices. Compare $a_{2000}^2$ with consecutive squares. $$44^2<2000\\le a_{2000}^2\\le2001<@1=45^2.$$","",""]
 },
 "ade33b78f1d5b8e74c":{
  "0-5":[5,["①　$=5\\cdot\\frac16$","②　$=2\\cdot\\frac13$","③　$=\\frac12$"],15,60,"取前面参数的最小可能值，逐对核对倒数和与剩余倒数的倍数关系，$$\\begin{aligned}\\frac12+\\frac13&@1,\\\\\\frac12+\\frac16&@2,\\\\\\frac13+\\frac16&@3.\\end{aligned}$$","Take the smallest candidate parameter. Check each pair of reciprocals against a multiple of the remaining reciprocal. $$\\begin{aligned}\\frac12+\\frac13&@1,\\\\\\frac12+\\frac16&@2,\\\\\\frac13+\\frac16&@3.\\end{aligned}$$","",""],
  "1-2":[2,["①　$\\frac12+\\frac13=$","②　$\\frac12+\\frac16=$","③　$\\frac13+\\frac16=$"],15,60,"取前面参数的最小可能值，逐对核对倒数和与剩余倒数的倍数关系，$$\\begin{aligned}@1&5\\cdot\\frac16,\\\\@2&2\\cdot\\frac13,\\\\@3&\\frac12.\\end{aligned}$$","Take the smallest candidate parameter. Check each pair of reciprocals against a multiple of the remaining reciprocal. $$\\begin{aligned}@1&5\\cdot\\frac16,\\\\@2&2\\cdot\\frac13,\\\\@3&\\frac12.\\end{aligned}$$","",""]
 },
 "0c233bb1c20463f4c3":{
  "0-4":[4,["$9$"],5,7,"在候选排法中，$C$ 在百米赛跑得第三，在其余四项各得第二。第二名得 $2$ 分，第三名得 $1$ 分，所以 $C$ 的总分为 $1+4\\cdot2=@1$。检验它是否符合题设。","In the proposed arrangement, $C$ finishes third in the sprint and second in four other events. Second earns $2$ points and third earns $1$, so the total for $C$ is $1+4\\cdot2=@1$. Compare this with the given score.","",""],
  "1-3":[3,["$1+4\\cdot2$"],5,7,"在候选排法中，$C$ 在百米赛跑得第三，在其余四项各得第二。第二名得 $2$ 分，第三名得 $1$ 分，所以 $C$ 的总分为 $@1=9$。检验它是否符合题设。","In the proposed arrangement, $C$ finishes third in the sprint and second in four other events. Second earns $2$ points and third earns $1$, so the total for $C$ is $@1=9$. Compare this with the given score.","",""]
 },
 "162b36140eac4bc164":{
  "0-2":[2,["$56$"],5,7,"让各国都不选第九题。这样任意三国必有共同未选的题目。前八题中每个三元子集对应一种不同的选法，故可容纳 $\\binom83=@1$ 个国家。","Leave problem nine unselected by every country. Any three countries then miss a common problem. Each three-element subset of the first eight gives a distinct choice, accommodating $\\binom83=@1$ countries.","",""],
  "1-1":[1,["$\\binom83=$"],5,7,"让各国都不选第九题。这样任意三国必有共同未选的题目。前八题中每个三元子集对应一种不同的选法，故可容纳 $@156$ 个国家。","Leave problem nine unselected by every country. Any three countries then miss a common problem. Each three-element subset of the first eight gives a distinct choice, accommodating $@156$ countries.","",""]
 },
 "79b788a85fa75bf8c4":{
  "0-2":[2,["$733$"],5,7,"先统计 $(0,100]$ 内不同的跳点。由容斥原理，跳点数为 $$400+300+166-100-33-33+33=@1.$$ 最后还要单独计入 $f(0)$。","Count distinct jumps in $(0,100]$. Inclusion–exclusion gives $$400+300+166-100-33-33+33=@1.$$ Count $f(0)$ separately afterward.","",""]
 },
 "8b2960da42a0cfbfc3":{
  "0-4":[4,["$90$"],5,7,"把二十支队分成两组，每组十支。只在组内安排每两队比赛一次。任取三支队，至少两支同组。这个安排共需要 $2\\binom{10}{2}=@1$ 场比赛。","Divide the twenty teams into two groups of ten. Play every pair in a group once, with no games between groups. Any three teams include two in the same group. This schedule uses $2\\binom{10}{2}=@1$ games.","",""]
 },
 "914b29561ce1087863":{
  "0-3":[3,["$2^{2009}$"],5,7,"首位是 $4$ 的二的幂翻倍后首位是 $8$ 或 $9$，反过来也成立。要检查端点，注意首项为 $1$，末项 $@1=2^{2010}/2$ 的首位在 $5$ 到 $9$ 之间。","Doubling a power of two with leading digit $4$ gives one beginning with $8$ or $9$, and conversely. Check the endpoints. The first term is $1$ and the last term $@1=2^{2010}/2$ begins with a digit from $5$ to $9$.","",""],
  "1-2":[2,["$=2^{2010}/2$"],5,7,"首位是 $4$ 的二的幂翻倍后首位是 $8$ 或 $9$，反过来也成立。要检查端点，注意首项为 $1$，末项 $2^{2009}@1$ 的首位在 $5$ 到 $9$ 之间。","Doubling a power of two with leading digit $4$ gives one beginning with $8$ or $9$, and conversely. Check the endpoints. The first term is $1$ and the last term $2^{2009}@1$ begins with a digit from $5$ to $9$.","",""]
 },
 "5949a56fa9a1316fa0":{
  "0-4":[4,["$510050$"],5,7,"取 $(a,b,c,d)=(1010,506,505,-2021)$。四个数之和为零，两个分母分别为 $1011$ 和 $-1011$，满足原比例式。此时 $ac=1010\\cdot505=@1$。","Take $(a,b,c,d)=(1010,506,505,-2021)$. Their sum is zero and the denominators are $1011$ and $-1011$, so the ratio condition holds. The product is $ac=1010\\cdot505=@1$.","",""],
  "1-2":[2,["$ac$"],5,7,"取 $(a,b,c,d)=(1010,506,505,-2021)$。四个数之和为零，两个分母分别为 $1011$ 和 $-1011$，满足原比例式。此时 $@1=1010\\cdot505$。","Take $(a,b,c,d)=(1010,506,505,-2021)$. Their sum is zero and the denominators are $1011$ and $-1011$, so the ratio condition holds. The product is $@1=1010\\cdot505$.","",""]
 },
 "44038aea8939833cf7":{
  "1-2":[2,["$=\\frac{(2m)^2+(2n)^2}{2}$"],5,7,"用 $a_k=k^2$ 检验递推式。它满足 $a_1=1$，且 $$\\begin{aligned}(m+n)^2+(m-n)^2&=2m^2+2n^2\\\\&@1.\\end{aligned}$$","Test $a_k=k^2$ in the recurrence. It satisfies $a_1=1$, and $$\\begin{aligned}(m+n)^2+(m-n)^2&=2m^2+2n^2\\\\&@1.\\end{aligned}$$","",""]
 },
 "41994a872393abf2b3":{
  "0-5":[5,["$f(k)=$"],5,7,"在 $f(k)=dk+b$ 中代入原条件，比较相邻两个 $m+n$ 的取值，得 $d^2=1$。结合 $d\\ge1$，可得 $d=1$，再得 $b=0$。于是 $@1k$。","Substitute $f(k)=dk+b$ into the equation. Comparing consecutive values of $m+n$ gives $d^2=1$. Since $d\\ge1$, we have $d=1$ and then $b=0$. Thus $@1k$.","",""]
 },
 "07a5ecef8dfb724922":{
  "0-3":[3,["①　$f(n)=$","②　$=m+n$"],10,61,"最小反例的假设导致矛盾，故对每个正整数 $n$ 都有 $@1n$。代回原条件，$f(m)+f(n)@2\\mid m+n$。","The least-counterexample argument leads to a contradiction. Thus $@1n$ for each positive integer $n$. Substitution gives $f(m)+f(n)@2\\mid m+n$.","",""],
  "1-2":[2,["$f(m)+f(n)=$"],5,7,"验证候选函数的充分性。代回题设，需核对 $$@1m+n\\mid m+n.$$","Check that the candidate satisfies the required divisibility. Substitution gives $$@1m+n\\mid m+n.$$","",""]
 },
 "a98fdf33f7e029fb5e":{
  "0-5":[5,["①　$0$","②　$=n+\\sqrt n$","③　$=t^2+t$"],15,60,"前面的反证排除了 $k\\ne0$，故 $k=@1$。此时 $a@2$，所以 $\\sqrt n=a-n$ 为正整数。记它为 $t$，则 $n=t^2$，$a@3$。再将所得结果代入 $4a+1$。","The preceding contradiction rules out $k\\ne0$, so $k=@1$. Then $a@2$ and $\\sqrt n=a-n$ is a positive integer. Denote it by $t$. We have $n=t^2$ and $a@3$. Substitute this in $4a+1$.","",""]
 },
 "3e1aae4b2352efce76":{
  "1-4":[4,["$f(t)=$"],5,7,"利用 $f(t+m)=f(t)$，分别取整数 $m$ 使 $t+m<1$ 和 $t+m>1$。将 $(1-x)f(x)\\ge0$ 用于两种情形，得到 $f(t)\\ge0$ 和 $f(t)\\le0$。于是 $@10$。","Using $f(t+m)=f(t)$, choose integer shifts with $t+m<1$ and with $t+m>1$. In the two cases $(1-x)f(x)\\ge0$ gives $f(t)\\ge0$ and $f(t)\\le0$. Thus $@10$.","",""]
 },
 "22456a7fc952bdfc9c":{
  "0-5":[5,["$0.05$"],5,7,"把 $n=4$ 代入分母，得到 $1/20=@1$。这验证了该候选能写成有限小数。","Substitute $n=4$ in the denominator. We obtain $1/20=@1$, confirming a terminating decimal for this candidate.","",""],
  "1-4":[4,["$1/20$"],5,7,"把 $n=4$ 代入分母，得到 $@1=0.05$。这验证了该候选能写成有限小数。","Substitute $n=4$ in the denominator. We obtain $@1=0.05$, confirming a terminating decimal for this candidate.","",""]
 },
 "5d4277500470b908e6":{
  "0-5":[5,["①　$=2n$","②　$=3n^2$","③　$=(2n)^2$"],15,60,"设 $m^2=n^2+d$。前面得到约分后的比 $m:n=2:1$，故 $m@1$，进而 $d@2$。代回检验时应有 $n^2+d@3$。","Let $m^2=n^2+d$. The reduced ratio $m:n=2:1$ gives $m@1$, hence $d@2$. Substitution must give $n^2+d@3$.","",""]
 },
 "5a64688a045c4a2c93":{
  "0-5":[5,["①　6","②　$100$"],10,61,"对正整数分支，取剩下的参数 $a=d=2$。由指数关系，$n=2a+d=@1$。代入原式并检验，$$2^n+n^2=@2=10^2.$$","In the positive branch take the remaining parameters $a=d=2$. The exponent relation gives $n=2a+d=@1$. Substitute in the original expression to check $$2^n+n^2=@2=10^2.$$","",""],
  "1-4":[4,["①　=2a+d","②　$10^2$"],10,61,"对正整数分支，取剩下的参数 $a=d=2$。由指数关系，$n@1=6$。代入原式并检验，$$2^n+n^2=100=@2.$$","In the positive branch take the remaining parameters $a=d=2$. The exponent relation gives $n@1=6$. Substitute in the original expression to check $$2^n+n^2=100=@2.$$","",""]
 },
 "1f6c16f51ecef69f55":{
  "0-4":[4,["①　<401","②　(u-1)/2"],10,61,"递推得到的 $u$ 依次为 $1,7,41,239,1393$，以后继续增大。由 $u=2n+1$ 和 $n<200$ 可知 $u@1$。用 $n=@2$ 恢复原变量，并去掉零。","The growing sequence of $u$ begins $1,7,41,239,1393$. Since $u=2n+1$ and $n<200$, we need $u@1$. Recover the original variable via $n=@2$ and exclude zero.","",""],
  "1-3":[3,["=(u-1)/2"],5,7,"由 $u=2n+1$，只需保留 $1<u<401$ 的候选。对每一个 $u$，用 $n@1$ 恢复原数。","Since $u=2n+1$, retain the candidates with $1<u<401$. For each, recover the original integer via $n@1$.","",""]
 },
 "309a0b14dd802d2dc9":{
  "0-5":[5,["①　$196$","②　$1296$","③　$36-14$"],15,60,"记 $N=\\overline{acd}$，$M=\\overline{abcd}$。由 $\\sqrt N=14$、$\\sqrt M=36$，得 $N=@1$，$M=@2$。再核对 $\\sqrt M-\\sqrt N=@3=22$。","Write $N=\\overline{acd}$ and $M=\\overline{abcd}$. From $\\sqrt N=14$ and $\\sqrt M=36$, we obtain $N=@1$ and $M=@2$. Check the difference $\\sqrt M-\\sqrt N=@3=22$.","",""],
  "1-4":[4,["①　$=196$","②　$=1296$","③　$22$"],15,60,"记 $N=\\overline{acd}$，$M=\\overline{abcd}$。由 $\\sqrt N=14$、$\\sqrt M=36$，得 $N@1$，$M@2$。再核对 $\\sqrt M-\\sqrt N=36-14=@3$。","Write $N=\\overline{acd}$ and $M=\\overline{abcd}$. From $\\sqrt N=14$ and $\\sqrt M=36$, we obtain $N@1$ and $M@2$. Check the difference $\\sqrt M-\\sqrt N=36-14=@3$.","",""]
 },
 "e676a8da92f89d30de":{
  "0-5":[5,["①　$3+1$","②　$2+2$"],10,61,"比较两个相邻整数的值，$P(3)+\\lfloor\\sqrt3\\rfloor=@1$，而 $P(4)+\\lfloor\\sqrt4\\rfloor=@2$。","Compare consecutive inputs. We have $P(3)+\\lfloor\\sqrt3\\rfloor=@1$ and $P(4)+\\lfloor\\sqrt4\\rfloor=@2$.","",""],
  "1-4":[4,["$=4$"],5,7,"比较两个相邻整数的值，$P(3)+\\lfloor\\sqrt3\\rfloor=3+1@1$，而 $P(4)+\\lfloor\\sqrt4\\rfloor=2+2$。","Compare consecutive inputs. We have $P(3)+\\lfloor\\sqrt3\\rfloor=3+1@1$ and $P(4)+\\lfloor\\sqrt4\\rfloor=2+2$.","",""]
 },
 "cfce7a1094f4302e77":{
  "0-5":[5,["$9^3$"],5,7,"取候选 $n=5$，试用 $a=2,b=3$。需要核对的等式是 $27^2=@1$。","Test the candidate $n=5$ using $a=2,b=3$. Check the identity $27^2=@1$.","",""],
  "1-4":[4,["$27^2$"],5,7,"取候选 $n=5$，试用 $a=2,b=3$。需要核对的等式是 $@1=9^3$。","Test the candidate $n=5$ using $a=2,b=3$. Check the identity $@1=9^3$.","",""]
 },
 "a123b6514631985235":{
  "0-5":[5,["$9^3$"],5,7,"检验最后一组候选指数 $r=s=3$，此时两个底数分别为 $27$ 和 $9$。需要核对的等式是 $27^2=@1$。","Test the last candidate with $r=s=3$. The two bases are $27$ and $9$. Check the identity $27^2=@1$.","",""],
  "1-3":[3,["$27^2$"],5,7,"检验最后一组候选指数 $r=s=3$，此时两个底数分别为 $27$ 和 $9$。需要核对的等式是 $@1=9^3$。","Test the last candidate with $r=s=3$. The two bases are $27$ and $9$. Check the identity $@1=9^3$.","",""]
 },
 "2f42b5d3476b777390":{
  "0-5":[5,["$2025$"],5,7,"记 $s=x+y+z$，$Q=x^2+y^2+z^2-xy-yz-zx$。将每个候选三元组代回 $x^3+y^3+z^3-3xyz=sQ$，都应得到 $sQ=@1$。","Put $s=x+y+z$ and $Q=x^2+y^2+z^2-xy-yz-zx$. Each candidate triple must satisfy $x^3+y^3+z^3-3xyz=sQ$, with $sQ=@1$.","",""]
 },
 "c94053557fca6a4d80":{
  "0-5":[5,["①　$63$","②　$21$"],10,61,"核对 $n=2$ 的情形。左侧的数为 $2^6-1=@1$，素因数为 $3,7$。两者均应整除右侧乘积 $(2^3-1)(2^2-1)=@2$。","Check the candidate $n=2$. The integer on the left is $2^6-1=@1$ with prime factors $3,7$. Both must divide the product $(2^3-1)(2^2-1)=@2$.","",""],
  "1-3":[3,["①　$2^6-1$","②　$(2^3-1)(2^2-1)=$"],10,61,"核对 $n=2$ 的情形。左侧的数为 $@1=63$，素因数为 $3,7$。两者均应整除右侧乘积 $@221$。","Check the candidate $n=2$. The integer on the left is $@1=63$ with prime factors $3,7$. Both must divide the product $@221$.","",""]
 },
 "025301e041f9976e6d":{
  "0-2":[2,["①　$2^{66}$","②　$2^{94}$","③　$2015$"],15,60,"按指数从大到小分配给从小到大的素数，候选分别是 $$2^{2014},\\ 2^{402}3^4,\\ 2^{154}3^{12},\\ 2^{64}3^{30},\\ 2^{30}3^{12}5^4.$$ 最后一项小于 $2^{30+24+12}=@1$，第四项大于 $2^{64+30}=@2$，前三项均大于 $2^{154}$。最后一项的约数个数为 $(30+1)(12+1)(4+1)=@3$。","Assign the largest exponents to the smallest primes. The candidates are $$2^{2014},\\ 2^{402}3^4,\\ 2^{154}3^{12},\\ 2^{64}3^{30},\\ 2^{30}3^{12}5^4.$$ The last is below $2^{30+24+12}=@1$, the fourth exceeds $2^{64+30}=@2$, and each of the first three exceeds $2^{154}$. The last candidate has $(30+1)(12+1)(4+1)=@3$ divisors.","",""],
  "1-1":[1,["$(30+1)(12+1)(4+1)=$"],5,7,"对候选指数 $30,12,4$ 使用正因数个数公式，得到 $@12015$。","Apply the divisor-count formula to exponents $30,12,4$. This gives $@12015$.","",""]
 },
 "88b5e191d402685900":{
  "0-5":[5,["$=d^2+d^6$"],5,7,"检验候选 $n=d^3$。显然 $d\\mid n$，并且 $$d^2+n^2@1=d^2(d^4+1)=d^2(dn+1).$$","Test the candidate $n=d^3$. We have $d\\mid n$ and $$d^2+n^2@1=d^2(d^4+1)=d^2(dn+1).$$","",""]
 },
 "3302ef735b75a2bf53":{
  "0-4":[4,["①　$=(e+1)(f+1)$","②　$8$","③　$40$"],15,60,"设 $\\tau$ 表示正因数个数。指数为 $e,f$ 时，$\\tau(a)@1$。选不同的素数 $p,q$，以 $a=pq^3$ 验证，得 $\\tau(a)=@2$ 及 $\\tau(a^3)=4\\cdot10=@3$。","Write $\\tau$ for the divisor count. With exponents $e,f$, we get $\\tau(a)@1$. For distinct primes $p,q$, test $a=pq^3$. Then $\\tau(a)=@2$ and $\\tau(a^3)=4\\cdot10=@3$.","",""],
  "1-3":[3,["①　$=2\\cdot4$","②　$\\tau(a)=$","③　$=4\\cdot10$"],15,60,"取不同素数 $p,q$，令 $a=pq^3$。按指数计算，$\\tau(a)@1$。利用五倍关系交叉核对，$@240/5$，且 $\\tau(a^3)@3$。","Take distinct primes $p,q$ and put $a=pq^3$. Counting by exponents gives $\\tau(a)@1$. Cross-check the factor of five using $@240/5$ and $\\tau(a^3)@3$.","",""]
 },
 "743faa043e335552ef":{
  "0-3":[3,["①　$\\ge5$","②　$5$","③　$=k+t$"],15,60,"记第一问的二次式为 $F$。由前面的同余限制及 $F\\ne0$ 得 $|F|@1$。取 $(m,n)=(1,0)$，此时 $|F|=@2$。第二问中，令 $k=\\lfloor x\\rfloor$，$t$ 为小数部分，则 $x@3$。","Let $F$ be the quadratic form in part (a). The congruence restrictions and $F\\ne0$ give $|F|@1$. At $(m,n)=(1,0)$ we get $|F|=@2$. For part (b), let $k=\\lfloor x\\rfloor$ and let $t$ be the fractional part. Then $x@3$.","",""]
 },
 "dc2c38e9f07b11eea4":{
  "1-3":[3,["$=0$"],5,7,"以上变形都是有限和恒等式。只剩 $k=0$ 这一项时，对应的上限为 $n@1$。","The transformations are finite-sum identities. In the boundary case where only the term $k=0$ remains, the upper limit satisfies $n@1$.","",""]
 },
 "67e790a85e62050cd3":{
  "0-5":[5,["$1-(2-a-b)$"],5,7,"将候选一次函数代回。内层两个函数值相加得 $2-a-b$，再作用一次 $f$，$$f(f(a)+f(b))=@1=a+b-1.$$","Test the candidate affine function. The two inner values add to $2-a-b$. Applying $f$ again gives $$f(f(a)+f(b))=@1=a+b-1.$$","",""],
  "1-4":[4,["$a+b-1$"],5,7,"将候选一次函数代回。内层两个函数值相加得 $2-a-b$，再作用一次 $f$，$$f(f(a)+f(b))=1-(2-a-b)=@1.$$","Test the candidate affine function. The two inner values add to $2-a-b$. Applying $f$ again gives $$f(f(a)+f(b))=1-(2-a-b)=@1.$$","",""]
 },
 "e175aa21a0a0b600fd":{
  "0-5":[5,["$10/2$"],5,7,"十个合格因子两两配对。唯一可能与自身配对的 $2008$ 模 $3$ 余 $1$，不在其中。每对只取 $u<v$ 的次序，因此所求对数为 $@1$。","The ten eligible factors form pairs. Only $2008$ could pair with itself, but it is $1$ modulo $3$ and is excluded. Count each pair in the order $u<v$. The number of pairs is $@1$.","",""],
  "1-4":[4,["$=\\boxed5$"],5,7,"十个合格因子两两配对。唯一可能与自身配对的 $2008$ 模 $3$ 余 $1$，不在其中。每对只取 $u<v$ 的次序，因此所求对数为 $10/2@1$。","The ten eligible factors form pairs. Only $2008$ could pair with itself, but it is $1$ modulo $3$ and is excluded. Count each pair in the order $u<v$. The number of pairs is $10/2@1$.","",""]
 },
 "982bfd88a54fd6ca4a":{
  "0-4":[4,["①　$=2m+\\frac m{1007}$","②　$2m+2-\\frac{m+1}{1008}$"],10,61,"试用 $n=2m+1$。将候选乘数写为 $2\\cdot1007+1=2\\cdot1008-1$，核对两端，$$\\frac{2015m}{1007}@1<2m+1,$$ $$\\frac{2015(m+1)}{1008}=@2>2m+1.$$","Try $n=2m+1$. Write the candidate multiplier as $2\\cdot1007+1=2\\cdot1008-1$ and check both endpoints. $$\\frac{2015m}{1007}@1<2m+1,$$ $$\\frac{2015(m+1)}{1008}=@2>2m+1.$$","",""],
  "1-2":[2,["①　$\\frac{2015m}{1007}=$","②　$\\frac{2015(m+1)}{1008}=$"],10,61,"试用 $n=2m+1$。将候选乘数写为 $2\\cdot1007+1=2\\cdot1008-1$，核对两端，$$@12m+\\frac m{1007}<2m+1,$$ $$@22m+2-\\frac{m+1}{1008}>2m+1.$$","Try $n=2m+1$. Write the candidate multiplier as $2\\cdot1007+1=2\\cdot1008-1$ and check both endpoints. $$@12m+\\frac m{1007}<2m+1,$$ $$@22m+2-\\frac{m+1}{1008}>2m+1.$$","",""]
 },
 "e5eee53cb2c41533b9":{
  "1-2":[2,["①　$v_2(3^m-1)=$","②　$3^2-1$","③　$\\equiv1$"],15,60,"第二问取 $k=3$ 检验必要条件。若 $m=2^su$，$s\\ge1$ 且 $u$ 为奇数，目标是证明 $@1s+2$。从 $@2=8$ 出发，注意 $3^{2^s}@3\\pmod8$，所以 $3^{2^s}+1$ 恰含一个因子 $2$。","In part (b) take $k=3$ to obtain a necessary condition. Write $m=2^su$, where $s\\ge1$ and $u$ is odd. We aim to prove $@1s+2$. Begin with $@2=8$. Since $3^{2^s}@3\\pmod8$, exactly one factor of $2$ divides $3^{2^s}+1$.","",""]
 },
 "fc77d2bab2df1cd4a0":{
  "0-5":[5,["$130$"],5,7,"核对候选数的素因数分解，$@1=2\\cdot5\\cdot13$。它的最小四个正因数是 $1,2,5,10$。再检验它们的平方和是否等于候选数。","Check the proposed factorization $@1=2\\cdot5\\cdot13$. Its four smallest positive divisors are $1,2,5,10$. Check whether their squares sum to the candidate.","",""]
 },
 "ae8b085119aa8ab4e8":{
  "0-2":[2,["①　$=2n(2n-1)$","②　$=2n^2+2n(2n-1)$"],10,61,"同性比赛全是平局。男生在异性比赛中还须各得 $2n$ 分，故各胜 $n$ 场，平 $n$ 场。异性平局共 $2n^2$ 场。同性比赛有 $2\\binom{2n}{2}@1$ 场，总平局数满足 $$P@2.$$","Every same-sex game is drawn. Each boy still needs $2n$ points in mixed games and hence has $n$ wins and $n$ draws there. This gives $2n^2$ mixed draws. There are $2\\binom{2n}{2}@1$ same-sex games. The total draw count satisfies $$P@2.$$","",""],
  "1-1":[1,["①　$2\\binom{2n}{2}=$","②　$=2n(3n-1)$"],10,61,"同性比赛全是平局。男生在异性比赛中还须各得 $2n$ 分，故各胜 $n$ 场，平 $n$ 场。异性平局共 $2n^2$ 场。同性比赛有 $@12n(2n-1)$ 场，总平局数满足 $$P=2n^2+2n(2n-1)@2.$$","Every same-sex game is drawn. Each boy still needs $2n$ points in mixed games and hence has $n$ wins and $n$ draws there. This gives $2n^2$ mixed draws. There are $@12n(2n-1)$ same-sex games. The total draw count satisfies $$P=2n^2+2n(2n-1)@2.$$","",""]
 },
 "c999bd7b76c256ba40":{
  "0-2":[2,["①　$3$","②　$\\ge12C$"],10,61,"比较平方差分解中括号项的系数，得到候选 $C=@1$，此处不需要假设括号项非负。再令六个变量全为 $1$，任何可行常数必须满足 $36@2$。","Compare coefficients in the sum of squares to obtain the candidate $C=@1$. No sign assumption on the bracketed expression is needed. Setting all six variables to $1$ requires $36@2$ for any admissible constant.","",""],
  "1-1":[1,["①　$=3$","②　$36\\ge$"],10,61,"比较平方差分解中括号项的系数，得到候选 $C@1$，此处不需要假设括号项非负。再令六个变量全为 $1$，任何可行常数必须满足 $@212C$。","Compare coefficients in the sum of squares to obtain the candidate $C@1$. No sign assumption on the bracketed expression is needed. Setting all six variables to $1$ requires $@212C$ for any admissible constant.","",""]
 },
 "42f6ea19358ce91b78":{
  "0-3":[3,["$=t^2/2$"],5,7,"由辅助函数的结论还原 $f$。对任意 $t>0$，所得式子为 $f(t)@1$。再检查正性及原等式。","Recover $f$ from the auxiliary function. For every $t>0$ the resulting identity is $f(t)@1$. Check positivity and substitute into the original equation.","",""],
  "1-2":[2,["$f(t)=$"],5,7,"由辅助函数的结论还原 $f$。对任意 $t>0$，所得式子为 $@1t^2/2$。再检查正性及原等式。","Recover $f$ from the auxiliary function. For every $t>0$ the resulting identity is $@1t^2/2$. Check positivity and substitute into the original equation.","",""]
 },
 "b2f81d4db971a0966f":{
  "0-2":[2,["1/3"],5,7,"均值不等式取等时 $y/x=z/y=x/z=1$，故 $x=y=z$。由 $x+y+z=1$ 可得 $x=y=z=@1$。再将三个变量换回 $a,b,c$。","Equality in AM–GM gives $y/x=z/y=x/z=1$, so $x=y=z$. Since $x+y+z=1$, we have $x=y=z=@1$. Translate this condition back to $a,b,c$.","",""],
  "1-1":[1,["=1/3"],5,7,"均值不等式取等时 $y/x=z/y=x/z=1$，故 $x=y=z$。由 $x+y+z=1$ 可得 $x=y=z@1$。再将三个变量换回 $a,b,c$。","Equality in AM–GM gives $y/x=z/y=x/z=1$, so $x=y=z$. Since $x+y+z=1$, we have $x=y=z@1$. Translate this condition back to $a,b,c$.","",""]
 },
 "0437abafabf672af9c":{
  "0-3":[3,["$m-1$"],5,7,"设 $Q>1$ 是各个 $r_k$ 的公共分母，且 $m>1$。此时 $0<r_k<1$，所以 $r_k(Q-1)$ 的小数部分为 $1-r_k$。因此 $$f(Q-1)=\\sum_{k=1}^m(1-r_k)=@1.$$","Let $Q>1$ be a common denominator of the $r_k$ and suppose $m>1$. Then $0<r_k<1$, so the fractional part of $r_k(Q-1)$ is $1-r_k$. Hence $$f(Q-1)=\\sum_{k=1}^m(1-r_k)=@1.$$","",""],
  "1-2":[2,["$=\\sum_{k=1}^m(1-r_k)$"],5,7,"设 $Q>1$ 是各个 $r_k$ 的公共分母，且 $m>1$。此时 $0<r_k<1$，所以 $r_k(Q-1)$ 的小数部分为 $1-r_k$。因此 $$f(Q-1)@1=m-1.$$","Let $Q>1$ be a common denominator of the $r_k$ and suppose $m>1$. Then $0<r_k<1$, so the fractional part of $r_k(Q-1)$ is $1-r_k$. Hence $$f(Q-1)@1=m-1.$$","",""]
 },
 "25c34438d2c6a3be3d":{
  "0-5":[5,["$f(x)=$"],5,7,"将前面得到的上界与 $f(x)\\ge x$ 合并，可知所有正整数 $x$ 都满足 $@1x$。再代回原不等式检验。","Combine the previous upper bound with $f(x)\\ge x$. For every positive integer $x$ we obtain $@1x$. Check this candidate in the original inequality.","",""]
 },
 "112f00b84cc4f27c6b":{
  "0-2":[2,["$300$"],5,7,"若同一对成员出现在两个组中，两组至少重合两人，故成员对不能重复。每组含 $\\binom52=10$ 对，全部可用成员对共有 $\\binom{25}{2}=@1$ 对。由此估计组数上界。","No pair of members can belong to two groups, since those groups would share two members. Each group uses $\\binom52=10$ pairs. The available number of pairs is $\\binom{25}{2}=@1$. Use this to bound the number of groups.","",""],
  "1-1":[1,["$\\binom{25}{2}=$"],5,7,"每组用了十个不同的成员对，且各组用过的成员对互不重复。二十五人共有 $@1300$ 对，故可用这些成员对的总数来限制组数。","Each group uses ten pairs of members, and no pair is repeated across groups. The twenty-five people give $@1300$ pairs, which limits the number of groups.","",""]
 },
 "2ed4cfd6bde17985fa":{
  "0-2":[2,["$9$"],5,7,"每次操作保持数字总和模 $13$ 的余数不变。剩下的第三个数是一次操作所得的余数 $r$。计算 $$\\frac{2009\\cdot2010}{2}-99-999\\pmod{13}$$ 并取 $0\\le r<13$，得 $r=@1$。","Every move preserves the sum modulo $13$. The third remaining number is a residue $r$ produced by a move. Evaluate $$\\frac{2009\\cdot2010}{2}-99-999\\pmod{13}$$ and take $0\\le r<13$ to get $r=@1$.","",""],
  "1-1":[1,["$=9$"],5,7,"每次操作保持数字总和模 $13$ 的余数不变。剩下的第三个数是一次操作所得的余数 $r$。计算 $$\\frac{2009\\cdot2010}{2}-99-999\\pmod{13}$$ 并取 $0\\le r<13$，得 $r@1$。","Every move preserves the sum modulo $13$. The third remaining number is a residue $r$ produced by a move. Evaluate $$\\frac{2009\\cdot2010}{2}-99-999\\pmod{13}$$ and take $0\\le r<13$ to get $r@1$.","",""]
 },
 "3e67cce8f5312e3b94":{
  "0-4":[4,["①　$0$","②　$1$"],10,61,"在 $m=0$ 的分支，若 $t=|x|>0$，则第一式推出 $y>1$，与第二式矛盾。故 $t=@1$，代回第一式可得 $y=@2$。再检查 $m=2$ 时解是否唯一。","For $m=0$, taking $t=|x|>0$ forces $y>1$ by the first equation, contradicting the second. Thus $t=@1$ and substitution in the first equation gives $y=@2$. Check uniqueness separately for $m=2$.","",""],
  "1-2":[2,["①　$=0$","②　$=1$"],10,61,"在 $m=0$ 的分支，若 $t=|x|>0$，则第一式推出 $y>1$，与第二式矛盾。故 $t@1$，代回第一式可得 $y@2$。再检查 $m=2$ 时解是否唯一。","For $m=0$, taking $t=|x|>0$ forces $y>1$ by the first equation, contradicting the second. Thus $t@1$ and substitution in the first equation gives $y@2$. Check uniqueness separately for $m=2$.","",""]
 },
 "e1c3947b4a04663aa8":{
  "0-4":[4,["$-1$"],5,7,"在前面确定的区间情形下，$x=1$ 必须是二次式的根。代入得 $1-a+2a=0$，所以 $a=@1$。还需将所得区间与 $[0,2]$ 取交集。","In the interval case just obtained, $x=1$ must be a root of the quadratic. Substitution gives $1-a+2a=0$, so $a=@1$. Intersect the resulting interval with $[0,2]$ to check it.","",""],
  "1-3":[3,["$=-1$"],5,7,"在前面确定的区间情形下，$x=1$ 必须是二次式的根。代入得 $1-a+2a=0$，所以 $a@1$。还需将所得区间与 $[0,2]$ 取交集。","In the interval case just obtained, $x=1$ must be a root of the quadratic. Substitution gives $1-a+2a=0$, so $a@1$. Intersect the resulting interval with $[0,2]$ to check it.","",""]
 },
 "f58ab9e50bb09a013d":{
  "0-3":[3,["$=a^m$"],5,7,"设 $m=\\lfloor x\\rfloor$，$t=\\{x\\}$。由前一步所得的对数关系和 $t$ 的取值范围，有 $0<t@1<1$。再利用 $0<a<1$ 限制整数 $m$。","Set $m=\\lfloor x\\rfloor$ and $t=\\{x\\}$. The previous logarithmic relation and the range of the fractional part give $0<t@1<1$. Use $0<a<1$ to restrict the integer $m$.","",""]
 },
 "08f05af6ceee781ad0":{
  "0-3":[3,["①　$5$","②　$-5$"],10,61,"若 $1-2m=-9$，则 $m=@1$，另一个值 $-m=@2>-9$。结合二次式的最小值，核对不同实根的个数。","If $1-2m=-9$, then $m=@1$, and the other value satisfies $-m=@2>-9$. Compare with the minimum of the quadratic to count distinct real roots.","",""],
  "1-3":[3,["①　$=5$","②　$-m=$"],10,61,"若 $1-2m=-9$，则 $m@1$，另一个值 $@2-5>-9$。结合二次式的最小值，核对不同实根的个数。","If $1-2m=-9$, then $m@1$, and the other value satisfies $@2-5>-9$. Compare with the minimum of the quadratic to count distinct real roots.","",""]
 },
 "a8980e3790506a543b":{
  "0-4":[4,["①　0","②　−2","③　−1/2"],15,60,"记原分式的值为 $a$。若 $a=-1$，配方得 $(x+2)^2=@1$，所以 $x=@2$。若 $a=0$，分子 $2x+1=0$，故 $x=@3$。","Write $a$ for the value of the fraction. For $a=-1$, completing the square gives $(x+2)^2=@1$, hence $x=@2$. For $a=0$, the numerator satisfies $2x+1=0$, so $x=@3$.","",""],
  "1-3":[3,["①　=−2","②　2x+1","③　=−1/2"],15,60,"若分式等于 $-1$，则 $(x+2)^2=0$，所以 $x@1$。若分式等于 $0$，分子满足 $@2=0$，所以 $x@3$。","If the fraction is $-1$, then $(x+2)^2=0$, so $x@1$. If it is $0$, the numerator satisfies $@2=0$, hence $x@3$.","",""]
 },
 "7f819f75704b9ecf23":{
  "0-3":[3,["2/(1−r)−1"],5,7,"取任一根 $r$。由于 $1$ 不是根，可把对应的分式拆成 $(1+r)/(1-r)=@1$，再对三根求和。","Take any root $r$. Since $1$ is not a root, decompose the corresponding fraction using $(1+r)/(1-r)=@1$, then sum over the three roots.","",""],
  "1-2":[2,["(1+r)/(1−r)"],5,7,"取任一根 $r$。由于 $1$ 不是根，可把对应的分式拆成 $@1=2/(1-r)-1$，再对三根求和。","Take any root $r$. Since $1$ is not a root, decompose the corresponding fraction using $@1=2/(1-r)-1$, then sum over the three roots.","",""]
 },
 "de6ec71ffe57d7dd32":{
  "0-5":[5,["①　$2019/2020$","②　$-1/2020$"],10,61,"考察整数部分为 $-1$ 的情形。令小数部分为 $t$，则 $-t=2019(t-1)$。解得 $t=@1$，进而 $x=@2$。还要检查 $0\\le t<1$。","Consider an integer part of $-1$. If the fractional part is $t$, then $-t=2019(t-1)$. Thus $t=@1$ and $x=@2$. Check that $0\\le t<1$.","",""],
  "1-2":[2,["①　$=2019/2020$","②　$=-1/2020$"],10,61,"考察整数部分为 $-1$ 的情形。令小数部分为 $t$，则 $-t=2019(t-1)$。解得 $t@1$，进而 $x@2$。还要检查 $0\\le t<1$。","Consider an integer part of $-1$. If the fractional part is $t$, then $-t=2019(t-1)$. Thus $t@1$ and $x@2$. Check that $0\\le t<1$.","",""]
 },
 "c79f4e714b252a1ab5":{
  "0-4":[4,["$39$"],5,7,"代入候选公差 $d=38$，计算最后一项的平方根。由 $a_1=1$ 和项数为 $41$ 可得 $\\sqrt{1+40d}=@1$。将它代回相消后的和。","Test the candidate difference $d=38$. Since the progression starts at $1$ and contains $41$ terms, the square root of its last term satisfies $\\sqrt{1+40d}=@1$. Use it in the telescoped sum.","",""],
  "1-3":[3,["$\\sqrt{1+40d}=$"],5,7,"代入候选公差 $d=38$，计算最后一项的平方根。由 $a_1=1$ 和项数为 $41$ 可得 $@139$。将它代回相消后的和。","Test the candidate difference $d=38$. Since the progression starts at $1$ and contains $41$ terms, the square root of its last term satisfies $@139$. Use it in the telescoped sum.","",""]
 },
 "567fbbe015299a4867":{
  "0-4":[4,["①　$37$","②　$33/2$"],10,61,"令 $b=t$。第三小的和是 $a+d=39$ 和 $b+c=2t+4$ 中较小的一个。由于 $39>37$，应有 $2t+4=@1$，解得 $t=@2$。用 $c+e=48$ 还原 $e$。","Set $b=t$. The third-smallest sum is the smaller of $a+d=39$ and $b+c=2t+4$. As $39>37$, we have $2t+4=@1$, giving $t=@2$. Recover $e$ from $c+e=48$.","",""],
  "1-2":[2,["①　$2t+4$","②　$=33/2$"],10,61,"令 $b=t$。第三小的和是 $a+d=39$ 和 $b+c=2t+4$ 中较小的一个。由于 $39>37$，应有 $@1=37$，解得 $t@2$。用 $c+e=48$ 还原 $e$。","Set $b=t$. The third-smallest sum is the smaller of $a+d=39$ and $b+c=2t+4$. As $39>37$, we have $@1=37$, giving $t@2$. Recover $e$ from $c+e=48$.","",""]
 },
 "97d6a195f477bb9163":{
  "0-2":[2,["①　$(x^2+1)^2+1$","②　$(x^2+1)^4+2(x^2+1)^2+2$"],10,61,"记 $f(x)=x^2+1$ 的一次、二次迭代分别为 $P_2,P_3$。将 $x^2+1$ 代入它们的展开式，得到 $$P_2(x^2+1)=@1,\\qquad P_3(x^2+1)=@2.$$","Let $P_2,P_3$ be the first and second iterates of $f(x)=x^2+1$. Substitute $x^2+1$ into their expanded forms to obtain $$P_2(x^2+1)=@1,\\qquad P_3(x^2+1)=@2.$$","复合一次的结果是函数本身，复合两次时把第一次的输出作为第二次的输入。","The first iterate is the map itself. For the second iterate, use the first output as the next input."],
  "1-1":[1,["①　$P_i\\circ f=$","②　$P_1(x)^2+1$"],10,61,"令 $f(x)=x^2+1$，取 $P_1$ 为恒等映射，再逐次与 $f$ 复合。由复合的结合律，$@1f\\circ P_i$。对第一个候选直接核对，$P_1(x^2+1)=x^2+1=@2$。","Let $f(x)=x^2+1$ and start with the identity map $P_1$. Compose successively with $f$. By associativity, $@1f\\circ P_i$. For the first candidate, $P_1(x^2+1)=x^2+1=@2$.","",""]
 },
 "679f28e2dfe68e5ae5":{
  "0-4":[4,["$<3$"],5,7,"用前面求得的 $c=2a-b$，将 $m$ 的分母乘以三，再减去分子，得 $5a+4b+3>0$。分母为正，因此 $m@1$。再结合第一问及整数性。","Use $c=2a-b$ from the previous step. Three times the denominator of $m$ minus its numerator is $5a+4b+3>0$. Since the denominator is positive, $m@1$. Apply part (a) and integrality.","",""]
 },
 "8c9ff0b069272a9223":{
  "0-3":[3,["①　$\\ge2$","②　$\\le1000$","③　$2^2-1$"],15,60,"候选为 $n=r^2-1$，其中 $r$ 为正整数。由 $n>0$ 得 $r@1$，由 $r^2<1000001$ 得 $r@2$。按递增顺序，第一个候选为 $n=@3$。","The candidates have the form $n=r^2-1$ for positive integers $r$. From $n>0$ we get $r@1$, and from $r^2<1000001$ we obtain $r@2$. The smallest candidate is $n=@3$.","",""]
 },
 "a1f7825f369c608551":{
  "0-4":[4,["①　$37$","②　$0$","③　$3$"],15,60,"取 $v-u=1$，将 $v=u+1$ 代入立方差，得到 $3u^2+3u+1=@1$。移项并分解，得 $(u-3)(u+4)=@2$。因此 $u=@3,-4$。最后用 $u=x-2$ 还原。","With $v-u=1$, substitute $v=u+1$ into the difference of cubes to obtain $3u^2+3u+1=@1$. Rearrange and factor to get $(u-3)(u+4)=@2$. Thus $u=@3,-4$. Recover $x$ from $u=x-2$.","",""],
  "1-3":[3,["①　$3u^2+3u+1$","②　$(u-3)(u+4)=$","③　$=3$"],15,60,"取 $v-u=1$，将 $v=u+1$ 代入立方差，得到 $@1=37$。移项并分解，得 $@20$。因此 $u@3,-4$。最后用 $u=x-2$ 还原。","With $v-u=1$, substitute $v=u+1$ into the difference of cubes to obtain $@1=37$. Rearrange and factor to get $@20$. Thus $u@3,-4$. Recover $x$ from $u=x-2$.","",""]
 },
 "914daaf28d9ba43ae0":{
  "0-4":[4,["$8-2A$"],5,7,"由 $f(x)=Ax^2+Bx+2$ 及 $f(3)=20$ 得 $B=6-3A$，因此 $f(1)=@1$。接下来用 $A=(w-26)/4$ 分别代入 $w=202,2022$。","From $f(x)=Ax^2+Bx+2$ and $f(3)=20$ we have $B=6-3A$. Hence $f(1)=@1$. Now substitute $w=202,2022$ in $A=(w-26)/4$.","",""],
  "1-3":[3,["$f(1)=$"],5,7,"由 $f(x)=Ax^2+Bx+2$ 及 $f(3)=20$ 得 $B=6-3A$，因此 $@18-2A$。接下来用 $A=(w-26)/4$ 分别代入 $w=202,2022$。","From $f(x)=Ax^2+Bx+2$ and $f(3)=20$ we have $B=6-3A$. Hence $@18-2A$. Now substitute $w=202,2022$ in $A=(w-26)/4$.","",""]
 },
 "fe7e0ba348f8addd44":{
  "0-5":[5,["$4+5$"],5,7,"检验前后两部分分别为 $20$ 和 $25$ 的候选。差满足 $25-20=3+2$，而 $$\\sqrt{20-4}+\\sqrt{25}=@1=3^2.$$","Test the candidate whose two parts are $20$ and $25$. Their difference satisfies $25-20=3+2$, and $$\\sqrt{20-4}+\\sqrt{25}=@1=3^2.$$","",""],
  "1-4":[4,["$3^2$"],5,7,"检验前后两部分分别为 $20$ 和 $25$ 的候选。差满足 $25-20=3+2$，而 $$\\sqrt{20-4}+\\sqrt{25}=4+5=@1.$$","Test the candidate whose two parts are $20$ and $25$. Their difference satisfies $25-20=3+2$, and $$\\sqrt{20-4}+\\sqrt{25}=4+5=@1.$$","",""]
 },
 "a53a718aaa4a827129":{
  "0-5":[5,["$2016$"],5,7,"取 $74$ 个完整循环节，数字和为 $1998$。再取下一个循环节的前四位，得 $1998+18=@1<2021$。接着检查第五位，确定首次达到要求的位置。","The first $74$ full periods have digit sum $1998$. With the next four digits it is $1998+18=@1<2021$. Check the fifth digit to find the first qualifying position.","",""],
  "1-4":[4,["$=3\\cdot400+2$"],5,7,"每个循环节有两位，数字和为 $3$。将 $1202$ 分成完整循环节的贡献及剩下的数字，得 $1202@1$。","Each period has two digits summing to $3$. Separate the contribution of complete periods and the remaining digit to write $1202@1$.","",""]
 },
 "67d03068ab47f5b884":{
  "0-5":[5,["①　$9$","②　$36$"],10,61,"将两个候选代回 $p^m+4$，检验是否为完全平方数。对应的两式为 $5^1+4=@1$ 和 $2^5+4=@2$。","Check whether $p^m+4$ is a square for each proposed pair. The two checks are $5^1+4=@1$ and $2^5+4=@2$.","",""],
  "1-4":[4,["①　$5^1+4$","②　$2^5+4$"],10,61,"将两个候选代回 $p^m+4$，检验是否为完全平方数。对应的两式为 $@1=9$ 和 $@2=36$。","Check whether $p^m+4$ is a square for each proposed pair. The two checks are $@1=9$ and $@2=36$.","",""]
 },
 "53f71846e4a53a6423":{
  "0-3":[3,["①　$2401$","②　$4\\cdot504+2$","③　$42$"],15,60,"按模 $100$ 计算，$7^4=@1\\equiv1$，又有 $2018=@2$。利用等比求和，得到 $$6n\\equiv7^2-7=@3\\pmod{100}.$$","Modulo $100$, we have $7^4=@1\\equiv1$ and $2018=@2$. The geometric sum then gives $$6n\\equiv7^2-7=@3\\pmod{100}.$$","",""]
 },
 "927e323dc0f77f7476":{
  "0-2":[2,["①　$504t-2$","②　$8\\cdot62+6$"],10,61,"三个模数两两互质，且 $N+2$ 是它们的公倍数，所以 $N=@1$，其中 $t$ 是正整数。取 $t=1$，可用 $504-2=@2$ 检查一个余数条件。","The three moduli are pairwise coprime and $N+2$ is a common multiple. Thus $N=@1$ for a positive integer $t$. At $t=1$ one remainder can be checked using $504-2=@2$.","",""],
  "1-1":[1,["①　$=504t-2$","②　$7\\cdot71+5$"],10,61,"三个模数两两互质，且 $N+2$ 是它们的公倍数，所以 $N@1$，其中 $t$ 是正整数。取 $t=1$，可用 $504-2=@2$ 检查一个余数条件。","The three moduli are pairwise coprime and $N+2$ is a common multiple. Thus $N@1$ for a positive integer $t$. At $t=1$ one remainder can be checked using $504-2=@2$.","",""]
 },
 "44b5773840f429d038":{
  "0-4":[4,["①　=F(x)","②　<50"],10,61,"记左边为 $F(x)$。将每个下标 $i$ 换为 $100-i$，得到 $F(100-x)@1$。若 $x_0>50$ 是解，则 $100-x_0@2$ 也是解。","Call the left side $F(x)$. Replacing each index $i$ by $100-i$ gives $F(100-x)@1$. If $x_0>50$ is a solution, then $100-x_0@2$ gives another solution.","",""]
 },
 "117b9317e449d1ce5c":{
  "0-4":[4,["①　$=(x-4)^3$","②　$-125$"],10,61,"检验三个根相等的情形。由常数项可知公共根是 $4$，故 $f(x)@1$。代入 $-1$ 得 $f(-1)=@2$。","Check the equal-root case. The constant term forces the common root to be $4$, so $f(x)@1$. Evaluate at $-1$ to get $f(-1)=@2$.","",""],
  "1-3":[3,["①　$f(x)=$","②　$f(-1)=$"],10,61,"检验三个根相等的情形。由常数项可知公共根是 $4$，故 $@1(x-4)^3$。代入 $-1$ 得 $@2-125$。","Check the equal-root case. The constant term forces the common root to be $4$, so $@1(x-4)^3$. Evaluate at $-1$ to get $@2-125$.","",""]
 },
 "2f6ea08ec66c9162a6":{
  "0-4":[4,["①　$15$","②　$27$"],10,61,"根据两组候选数码，逐个核对首尾都计入的整数和，$$1+2+3+4+5=@1,\\qquad 2+3+4+5+6+7=@2.$$","For the two candidate digit pairs, check the sums including both endpoints. $$1+2+3+4+5=@1,\\qquad 2+3+4+5+6+7=@2.$$","",""],
  "1-3":[3,["①　$1+2+3+4+5$","②　$2+3+4+5+6+7$"],10,61,"根据两组候选数码，逐个核对首尾都计入的整数和，$$@1=15,\\qquad @2=27.$$","For the two candidate digit pairs, check the sums including both endpoints. $$@1=15,\\qquad @2=27.$$","",""]
 },
 "53a92d88355b45f734":{
  "0-3":[3,["①　$1/4$","②　$1993-436$"],10,61,"由于 $1308/1993$ 在 $1/3$ 和 $2/3$ 之间，利用缩放关系得到 $F(436/1993)=@1$。又有 $1557=@2$，可以用反射关系处理 $F(1557/1993)$。","Since $1308/1993$ is between $1/3$ and $2/3$, scaling gives $F(436/1993)=@1$. We also have $1557=@2$, so use reflection for $F(1557/1993)$.","",""],
  "0-5":[5,["①　$(1+y)/2$","②　$1$"],10,61,"设 $y=F(1/13)$。前面得到 $4y=1-F(4/13)$ 和 $F(4/13)=(1-y)/2$。消去后得 $4y=@1$，移项后得 $7y=@2$。","Let $y=F(1/13)$. We have $4y=1-F(4/13)$ and $F(4/13)=(1-y)/2$. Substitution gives $4y=@1$. Rearranging yields $7y=@2$.","",""],
  "1-2":[2,["①　$<\\frac23$","②　$F(436/1993)=$","③　$1557$"],15,60,"先检查 $\\frac13<\\frac{1308}{1993}@1$。缩放得到 $@21/4$。再用 $@3=1993-436$ 将所需的函数值关联起来。","Check $\\frac13<\\frac{1308}{1993}@1$ first. Scaling gives $@21/4$. Use $@3=1993-436$ to relate the function values.","",""],
  "1-4":[4,["①　$4y=$","②　$7y$"],10,61,"设 $y=F(1/13)$，则 $4y=1-F(4/13)$，且 $F(4/13)=(1-y)/2$。代入并移项，得到 $@1(1+y)/2$ 和 $@2=1$。","Let $y=F(1/13)$. Then $4y=1-F(4/13)$ and $F(4/13)=(1-y)/2$. Substitution and rearrangement give $@1(1+y)/2$ and $@2=1$.","",""]
 },
 "ccb2aed3880ccfd9eb":{
  "0-5":[5,["$-1$"],5,7,"令 $\\theta$ 为三个反正切之和。利用根与系数关系，正切加法公式的分子为 $11/3$，分母为 $-11/3$，故 $\\tan\\theta=@1$。再用 $0<\\theta<3\\pi/2$ 确定角度。","Let $\\theta$ denote the sum of the three inverse tangents. The root–coefficient relations give numerator $11/3$ and denominator $-11/3$ in the tangent addition formula, so $\\tan\\theta=@1$. Use $0<\\theta<3\\pi/2$ to determine the angle.","",""],
  "1-4":[4,["$\\tan\\theta=$"],5,7,"令 $\\theta$ 为三个反正切之和。利用根与系数关系，正切加法公式的分子为 $11/3$，分母为 $-11/3$，故 $@1-1$。再用 $0<\\theta<3\\pi/2$ 确定角度。","Let $\\theta$ denote the sum of the three inverse tangents. The root–coefficient relations give numerator $11/3$ and denominator $-11/3$ in the tangent addition formula, so $@1-1$. Use $0<\\theta<3\\pi/2$ to determine the angle.","",""]
 },
 "649534b46fa2c03c32":{
  "0-3":[3,["①　$=n^2\\prod_{j=1}^t\\left(1-p_j^{-(a_j+1)}\\right)$","②　$\\ge\\frac2{\\sqrt{\\varphi(n)\\sigma(n)}}$"],10,61,"对 $n>1$，从素因子分解得到 $$\\varphi(n)\\sigma(n)@1<n^2.$$ 对两个正数应用均值不等式，$$\\frac1{\\varphi(n)}+\\frac1{\\sigma(n)}@2>\\frac2n.$$ 再单独检查最小正整数。","For $n>1$, prime factorization gives $$\\varphi(n)\\sigma(n)@1<n^2.$$ Apply AM–GM to the two positive terms to obtain $$\\frac1{\\varphi(n)}+\\frac1{\\sigma(n)}@2>\\frac2n.$$ Check the smallest positive integer separately.","",""],
  "1-2":[2,["①　$\\varphi(n)\\sigma(n)=$","②　$>\\frac2n$"],10,61,"对 $n>1$，从素因子分解得到 $$@1 n^2\\prod_{j=1}^t(1-p_j^{-(a_j+1)})<n^2.$$ 对两个正数应用均值不等式，$$\\frac1{\\varphi(n)}+\\frac1{\\sigma(n)}\\ge\\frac2{\\sqrt{\\varphi(n)\\sigma(n)}}@2.$$ 再单独检查最小正整数。","For $n>1$, prime factorization gives $$@1 n^2\\prod_{j=1}^t(1-p_j^{-(a_j+1)})<n^2.$$ Apply AM–GM to the two positive terms to obtain $$\\frac1{\\varphi(n)}+\\frac1{\\sigma(n)}\\ge\\frac2{\\sqrt{\\varphi(n)\\sigma(n)}}@2.$$ Check the smallest positive integer separately.","",""]
 },
 "d51c7dbceaa6f07d5f":{
  "0-3":[3,["①　$\\le21$","②　$2021$"],10,61,"对求和范围内的 $i$ 有 $1\\le i@1<2000\\le2021-i$。因此每个差 $1/i-1/(2021-i)$ 都为正，它们的和不为零。令另一因子等于零，得到 $x=@2$。","For every index in the sum, $1\\le i@1<2000\\le2021-i$. Thus $1/i-1/(2021-i)$ is positive and the sum of these differences is nonzero. The other factor must vanish, so $x=@2$.","",""],
  "1-2":[2,["①　$<2000$","②　$=2021$"],10,61,"对求和范围内的 $i$ 有 $1\\le i\\le21@1\\le2021-i$。因此每个差 $1/i-1/(2021-i)$ 都为正，它们的和不为零。令另一因子等于零，得到 $x@2$。","For every index in the sum, $1\\le i\\le21@1\\le2021-i$. Thus $1/i-1/(2021-i)$ is positive and the sum of these differences is nonzero. The other factor must vanish, so $x@2$.","",""]
 },
 "63ec98bc847d5de840":{
  "0-3":[3,["①　$=\\frac{u-u^{-1}+u^{-1}-u}{2}$","②　$1$"],10,61,"由 $uv=1$ 得 $v=u^{-1}$。将它代入已知的差式，得 $$x+y@1.$$ 再用共轭相乘检查 $(\\sqrt{1+x^2}+x)(\\sqrt{1+x^2}-x)=@2$。","From $uv=1$ we get $v=u^{-1}$. Substitute into the difference formulas to obtain $$x+y@1.$$ Check the product of conjugates using $(\\sqrt{1+x^2}+x)(\\sqrt{1+x^2}-x)=@2$.","",""],
  "1-1":[1,["①　$=\\boxed0$","②　$(\\sqrt{1+x^2}+x)(\\sqrt{1+x^2}-x)=$"],10,61,"由 $uv=1$ 得 $v=u^{-1}$。将它代入已知的差式，得 $$x+y=\\frac{u-u^{-1}+u^{-1}-u}{2}@1.$$ 再用共轭相乘检查 $@21$。","From $uv=1$ we get $v=u^{-1}$. Substitute into the difference formulas to obtain $$x+y=\\frac{u-u^{-1}+u^{-1}-u}{2}@1.$$ Check the product of conjugates using $@21$.","",""]
 },
 "7df1ea446872846d08":{
  "0-4":[4,["①　$1+x$","②　$0$"],10,61,"在 $x\\ge1$ 的条件下平方，得 $(x-1)^2=@1$，即 $x(x-3)=@2$。还要根据原式定义域筛选候选根，并检验递推。","Square under the condition $x\\ge1$ to obtain $(x-1)^2=@1$, or $x(x-3)=@2$. Check the domain and the recurrence for each remaining candidate.","",""]
 },
 "35568871e734a17055":{
  "0-3":[3,["$0$"],5,7,"对 $0<x<1$，有 $x(1-x)\\le1/4$ 且 $x^6+2x^4+3x^2+4<10$。把多项式重写并估计，$$P(x)=\\frac52-x(1-x)(x^6+2x^4+3x^2+4)>\\frac52-\\frac14\\cdot10=@1.$$","For $0<x<1$, we have $x(1-x)\\le1/4$ and $x^6+2x^4+3x^2+4<10$. Rewrite the polynomial and bound it as follows. $$P(x)=\\frac52-x(1-x)(x^6+2x^4+3x^2+4)>\\frac52-\\frac14\\cdot10=@1.$$","",""],
  "1-2":[2,["$=\\frac52-x(1-x)(x^6+2x^4+3x^2+4)$"],5,7,"对 $0<x<1$，有 $x(1-x)\\le1/4$ 且 $x^6+2x^4+3x^2+4<10$。把多项式重写并估计，$$P(x)@1>\\frac52-\\frac14\\cdot10=0.$$","For $0<x<1$, we have $x(1-x)\\le1/4$ and $x^6+2x^4+3x^2+4<10$. Rewrite the polynomial and bound it as follows. $$P(x)@1>\\frac52-\\frac14\\cdot10=0.$$","",""]
 },
 "c31b663d469e4d7598":{
  "0-4":[4,["①　a+5","②　≤7","③　≤2"],15,60,"将里程差确定的关系 $c=@1$ 代入数码和限制 $a+b+c@2$，整理后得到 $2a+b@3$。最后结合 $a\\ge1$ 和 $b\\ge0$ 判断可行数码。","Substitute the relation $c=@1$ from the distance traveled into the digit-sum bound $a+b+c@2$. Simplifying gives $2a+b@3$. Use $a\\ge1$ and $b\\ge0$ to find the possible digits.","",""],
  "1-3":[3,["①　=a+5","②　a+b+c≤","③　2a+b≤"],15,60,"将里程差确定的关系 $c@1$ 代入数码和限制 $@27$，整理后得到 $@32$。最后结合 $a\\ge1$ 和 $b\\ge0$ 判断可行数码。","Substitute the relation $c@1$ from the distance traveled into the digit-sum bound $@27$. Simplifying gives $@32$. Use $a\\ge1$ and $b\\ge0$ to find the possible digits.","",""]
 },
 "ffcea918e02098933f":{
  "0-3":[3,["①　$32$","②　$32^3$"],10,61,"设删去末三位后的数为 $m$，则 $n=m^3$。根据前面缩小的范围确定 $m=@1$，进而 $n=@2$。最后按十进制位数验证。","Let $m$ be the integer left after removing the final three digits. Then $n=m^3$. The preceding bounds give $m=@1$ and hence $n=@2$. Verify this by deleting the final digits.","",""],
  "1-2":[2,["①　$=32$","②　$=32768$"],10,61,"设删去末三位后的数为 $m$，则 $n=m^3$。根据前面缩小的范围确定 $m@1$，进而 $n@2$。最后按十进制位数验证。","Let $m$ be the integer left after removing the final three digits. Then $n=m^3$. The preceding bounds give $m@1$ and hence $n@2$. Verify this by deleting the final digits.","",""]
 },
 "5fd867230e30ae6c96":{
  "0-3":[3,["①　$1+\\frac{169}{a}$","②　$1$","③　$\\frac{2a+338}{2a+338}$"],15,60,"对每个候选 $a$ 取 $b=a+169$、$c=a+69$。三式依次化为 $$\\frac ba=@1,\\qquad\\frac{c+100}{b}=@2,\\qquad\\frac{a+b+169}{2c+200}=@3.$$","For each candidate $a$ put $b=a+169$ and $c=a+69$. Simplify the three fractions. $$\\frac ba=@1,\\qquad\\frac{c+100}{b}=@2,\\qquad\\frac{a+b+169}{2c+200}=@3.$$","",""]
 },
 "6d5ef71a7270722793":{
  "0-3":[3,["①　$0$","②　$1$"],10,61,"若只有一组解，关于 $x$ 的对称性要求 $x=@1$。在候选 $a=0$ 的分支中，第一式进一步给出 $y=@2$。检查该点是否在单位圆上。","If the solution is unique, symmetry in $x$ forces $x=@1$. For the candidate $a=0$, the first equation then yields $y=@2$. Check that the point is on the unit circle.","",""],
  "1-1":[1,["①　$=0$","②　$=1$"],10,61,"若只有一组解，关于 $x$ 的对称性要求 $x@1$。在候选 $a=0$ 的分支中，第一式进一步给出 $y@2$。检查该点是否在单位圆上。","If the solution is unique, symmetry in $x$ forces $x@1$. For the candidate $a=0$, the first equation then yields $y@2$. Check that the point is on the unit circle.","",""]
 },
 "436d97389f13a7be0b":{
  "0-3":[3,["①　$1/2$","②　$3999$"],10,61,"每个真分数都能和它的倒数配对，只有中间的自变量 $1$ 不成对。这个中间项为 $f(1)=@1$，原式的项数为 $1999+1+1999=@2$。","Each proper fraction pairs with its reciprocal. The only unpaired input is $1$. The middle term satisfies $f(1)=@1$, and the total number of terms is $1999+1+1999=@2$.","",""],
  "1-2":[2,["①　$f(1)=$","②　$1999+1+1999$"],10,61,"每个真分数都能和它的倒数配对，只有中间的自变量 $1$ 不成对。这个中间项为 $@11/2$，原式的项数为 $@2=3999$。","Each proper fraction pairs with its reciprocal. The only unpaired input is $1$. The middle term satisfies $@11/2$, and the total number of terms is $@2=3999$.","",""]
 },
 "d3cea0efe8ca31c11f":{
  "0-3":[3,["$1$"],5,7,"下标为 $n$ 的角没有配对。令 $k=n$，由题设得 $\\tan a_n=@1$。利用给定角度范围确定 $a_n$，再将它与另外 $n$ 对角的和相加。","The angle with index $n$ is unpaired. Set $k=n$ to obtain $\\tan a_n=@1$. Use the specified interval to identify $a_n$, then add it to the sums of the other $n$ pairs.","",""],
  "1-2":[2,["$\\tan a_n=$"],5,7,"下标为 $n$ 的角没有配对。令 $k=n$，由题设得 $@11$。利用给定角度范围确定 $a_n$，再将它与另外 $n$ 对角的和相加。","The angle with index $n$ is unpaired. Set $k=n$ to obtain $@11$. Use the specified interval to identify $a_n$, then add it to the sums of the other $n$ pairs.","",""]
 },
 "ffdef76f11e3b517ec":{
  "0-2":[2,["①　$16$","②　$2$"],10,61,"前面的估计要求 $a=3$ 且 $b=c$ 时才可能取等。代入约束得 $b^2+6b=@1$。取正根，得 $b=@2$。再检查取等情形。","The preceding bound can be attained only with $a=3$ and $b=c$. The constraint becomes $b^2+6b=@1$. Taking the positive root gives $b=@2$. Check that equality is attained.","",""],
  "1-1":[1,["①　$b^2+6b=$","②　$=2$"],10,61,"前面的估计要求 $a=3$ 且 $b=c$ 时才可能取等。代入约束得 $@116$。取正根，得 $b@2$。再检查取等情形。","The preceding bound can be attained only with $a=3$ and $b=c$. The constraint becomes $@116$. Taking the positive root gives $b@2$. Check that equality is attained.","",""]
 },
 "e2a2bda576b0b09591":{
  "0-2":[2,["$0$"],5,7,"将 $f(t)=t+c$ 代回原式，左边为 $x+y+3c$，右边为 $x+y+c$。比较常数项，得到 $2c=@1$。","Substitute $f(t)=t+c$. The left side becomes $x+y+3c$ and the right side $x+y+c$. Comparing constant terms gives $2c=@1$.","",""],
  "1-1":[1,["①　$2c=$","②　$=0$"],10,61,"将 $f(t)=t+c$ 代回原式，左边为 $x+y+3c$，右边为 $x+y+c$。比较常数项，得到 $@10$，即 $c@2$。","Substitute $f(t)=t+c$. The left side becomes $x+y+3c$ and the right side $x+y+c$. Comparing constant terms gives $@10$, so $c@2$.","",""]
 },
 "34338117a6b59a71d9":{
  "1-4":[4,["$h(t)=$"],5,7,"由 $H_n=H_0/h(t)^n$ 和 $0<H_n<2$，若 $h(t)<1$，则 $H_n$ 无界，矛盾。故对所有正输入有 $h(t)\\ge1$，特别地 $H_n\\ge1$。若 $h(t)>1$，则 $H_n$ 趋于零，仍矛盾。因此 $@11$。","Since $H_n=H_0/h(t)^n$ and $0<H_n<2$, taking $h(t)<1$ would make $H_n$ unbounded. Thus $h(t)\\ge1$ for every positive input, so $H_n\\ge1$. If $h(t)>1$, then $H_n$ tends to zero, again impossible. Consequently $@11$.","定义 $h(t)=t f(t)$ 和 $H_n=h(f(t^{2^n}))$。","Define $h(t)=t f(t)$ and $H_n=h(f(t^{2^n}))$."]
 },
 "d3ae26891268451a10":{
  "0-1":[1,["$=\\frac{(n-1)^n+(n-1)(-1)^n}{n}$"],5,7,"第一问中令 $d_i=a_i-a_{i-1}$、$b_i=d_i-i$，都按模 $n$ 计算。因 $n$ 为奇数，$\\sum i\\equiv0$，所以要数各项非零、和为零的 $n$ 元有序组 $(b_i)$。令 $\\zeta=e^{2\\pi\\mathrm i/n}$。利用单位根求和，分 $j=0$ 和 $j\\ne0$ 两种情形，所得增量组数为 $$\\frac1n\\sum_{j=0}^{n-1}\\left(\\sum_{b=1}^{n-1}\\zeta^{jb}\\right)^n@1.$$ 每组还可搭配 $n$ 种初值。","For part (a) put $d_i=a_i-a_{i-1}$ and $b_i=d_i-i$, working modulo $n$. Since $n$ is odd, $\\sum i\\equiv0$. Count ordered $n$-tuples $(b_i)$ of nonzero residues with sum zero. Let $\\zeta=e^{2\\pi\\mathrm i/n}$. Use the roots of unity filter, separating $j=0$ from $j\\ne0$. The number of increment tuples is $$\\frac1n\\sum_{j=0}^{n-1}\\left(\\sum_{b=1}^{n-1}\\zeta^{jb}\\right)^n@1.$$ Each tuple allows $n$ choices for the initial term.","",""],
  "0-2":[2,["①　$-1$","②　$1$"],10,61,"第二问中令 $p=n$，$\\zeta=e^{2\\pi\\mathrm i/p}$。用单位根筛选增量和为零的情形。固定 $1\\le j<p$，第 $i<p$ 个因子去掉两个禁用类后为 $-\\zeta^{ji}(1+\\zeta^{ji})$，第 $p$ 个因子为 $-1$。利用 $ji$ 遍历非零剩余类和 $p\\mid\\sum_{i=1}^{p-1}i$，化简 $$-\\prod_{i=1}^{p-1}(1+\\zeta^{ji})=@1,\\qquad\\zeta^{j\\sum_{i=1}^{p-1}i}=@2.$$","In part (b) put $p=n$ and $\\zeta=e^{2\\pi\\mathrm i/p}$. Filter for increment sums equal to zero modulo $p$. Fix $1\\le j<p$. Removing the forbidden residues gives $-\\zeta^{ji}(1+\\zeta^{ji})$ for $i<p$ and $-1$ for $i=p$. Since $ji$ runs through the nonzero residues and $p\\mid\\sum_{i=1}^{p-1}i$, simplify $$-\\prod_{i=1}^{p-1}(1+\\zeta^{ji})=@1,\\qquad\\zeta^{j\\sum_{i=1}^{p-1}i}=@2.$$","",""],
  "1-0":[0,["①　$-\\prod_{i=1}^{p-1}(1+\\zeta^{ji})=$","②　$\\zeta^{j\\sum_{i=1}^{p-1}i}=$"],10,61,"第二问设 $n=p$ 为奇素数，$\\zeta=e^{2\\pi\\mathrm i/p}$。固定 $1\\le j<p$，按模 $p$ 计算时，$ji$ 随 $i=1,\\ldots,p-1$ 遍历非零剩余类。用 $x^p-1$ 的分解式和 $p\\mid\\sum_{i=1}^{p-1}i$ 核对单位根乘积中的两步 $$@1-1,\\qquad @21.$$","For part (b) let $n=p$ be an odd prime and put $\\zeta=e^{2\\pi\\mathrm i/p}$. For $1\\le j<p$, the residues $ji$ with $1\\le i<p$ run through all nonzero classes modulo $p$. Check two lines in the roots of unity calculation using the factorization of $x^p-1$ and $p\\mid\\sum_{i=1}^{p-1}i$. $$@1-1,\\qquad @21.$$","",""],
  "0-3":[3,["①　$-1$","②　$1$"],10,61,"仍取奇素数 $p$ 与 $\\zeta=e^{2\\pi\\mathrm i/p}$。在恒等式 $$\\frac{x^p-1}{x-1}=\\prod_{r=1}^{p-1}(x-\\zeta^r)$$ 中选取 $x$，使右边各因子化成 $-(1+\\zeta^r)$。代入 $x=@1$，并利用 $p-1$ 为偶数，得到 $$\\prod_{i=1}^{p-1}(1+\\zeta^i)=@2.$$","Keep $p$ an odd prime and $\\zeta=e^{2\\pi\\mathrm i/p}$. In the identity $$\\frac{x^p-1}{x-1}=\\prod_{r=1}^{p-1}(x-\\zeta^r)$$ choose $x$ so that each factor on the right becomes $-(1+\\zeta^r)$. Substitute $x=@1$ and use the fact that $p-1$ is even to obtain $$\\prod_{i=1}^{p-1}(1+\\zeta^i)=@2.$$","",""],
  "1-1":[1,["①　$=-1$","②　$\\prod_{i=1}^{p-1}(1+\\zeta^i)=$"],10,61,"仍取奇素数 $p$ 与 $\\zeta=e^{2\\pi\\mathrm i/p}$。在恒等式 $$\\frac{x^p-1}{x-1}=\\prod_{r=1}^{p-1}(x-\\zeta^r)$$ 中选取 $x$，使右边各因子化成 $-(1+\\zeta^r)$。代入 $x@1$，并利用 $p-1$ 为偶数，得到 $$@21.$$","Keep $p$ an odd prime and $\\zeta=e^{2\\pi\\mathrm i/p}$. In the identity $$\\frac{x^p-1}{x-1}=\\prod_{r=1}^{p-1}(x-\\zeta^r)$$ choose $x$ so that each factor on the right becomes $-(1+\\zeta^r)$. Substitute $x@1$ and use the fact that $p-1$ is even to obtain $$@21.$$","",""]
 },
 "21b18b26bca456a94e":{
  "0-2":[2,["①　8","②　12"],10,61,"暂不区分起点，保留圆周方向。把 $5,6$ 插入四个有序块之间的空隙。在同一空隙有 $4\\cdot2=@1$ 种插法，在不同空隙有 $4\\cdot3=@2$ 种插法。","Keep the orientation and ignore rotations. Insert $5,6$ into the gaps between four ordered blocks. There are $4\\cdot2=@1$ insertions in a shared gap and $4\\cdot3=@2$ in distinct gaps.","将每个绝对值写成较大数减较小数。所有参与比较的数为 $2i,3i$，其中 $1\\le i\\le10$，按出现次数计。最小十项与最大十项之间有严格间隔 $12<14$。达到排序上界时，每条边都将两组中的数各取一个。故 $H=\\{7,8,9,10\\}$ 中每个数后面紧跟 $L=\\{1,2,3,4\\}$ 中不同的数，两者合并成一个有序块。","Write each absolute value as the larger term minus the smaller. The entries are $2i,3i$ for $1\\le i\\le10$, counted with multiplicity. The lower ten and upper ten are separated by $12<14$. Equality in the sorting bound requires one entry of each group on every edge. Thus each element of $H=\\{7,8,9,10\\}$ is followed by a different element of $L=\\{1,2,3,4\\}$, forming one ordered block."],
  "0-3":[3,["①　$2880$","②　$131$"],10,61,"记达到上界的有向圆周排列数为 $C$。配对、排块、插入 $5,6$ 后，$$C=4!\\,3!\\cdot20=@1.$$ 用二十个数的总和及最小十项之和核对极值，$S=275-2\\cdot72=@2$。最后还须给圆周排列选起点。","Let $C$ count oriented circular orders attaining the bound, ignoring rotations. After pairing, arranging the blocks and inserting $5,6$, $$C=4!\\,3!\\cdot20=@1.$$ Check the maximum from the total and the ten smallest entries, $S=275-2\\cdot72=@2$. Each circular order still needs a starting point.","",""],
  "1-0":[0,["①　$4!\\,3!\\cdot20=$","②　$=131$"],10,61,"记达到上界的有向圆周排列数为 $C$，旋转视为相同。四个有序块需先配对，再排成一个圆。剩下的 $5,6$ 按有无共用空隙来计数。核对圆周排列数和排序上界，$$@1C,\\qquad S@2.$$ 将圆周排列还原为题中的排列时，还需选定起点。","Let $C$ count oriented circular orders attaining the upper bound, ignoring rotations. Pair the high and low entries to form four blocks, then arrange the blocks in a circle. Insert $5,6$ by considering whether they share a gap. Check the count and the sorting bound, $$@1C,\\qquad S@2.$$ Recovering a linear order also requires choosing a starting point.","将每个绝对值写成较大数减较小数。所有参与比较的数为 $2i,3i$，其中 $1\\le i\\le10$，按出现次数计。最小十项与最大十项之间有严格间隔 $12<14$。达到排序上界时，每条边都将两组中的数各取一个。故 $H=\\{7,8,9,10\\}$ 中每个数后面紧跟 $L=\\{1,2,3,4\\}$ 中不同的数，两者合并成一个有序块。","Write each absolute value as the larger term minus the smaller. The entries are $2i,3i$ for $1\\le i\\le10$, counted with multiplicity. The lower ten and upper ten are separated by $12<14$. Equality in the sorting bound requires one entry of each group on every edge. Thus each element of $H=\\{7,8,9,10\\}$ is followed by a different element of $L=\\{1,2,3,4\\}$, forming one ordered block."],
  "1-1":[1,["①　4·2","②　4·3"],10,61,"有序块之间有四个空隙。把不同的 $5,6$ 插入同一空隙时要区分先后，插法数为 $@1=8$。插入不同空隙时，先选 $5$ 的位置，再选 $6$ 的位置，插法数为 $@2=12$。","There are four gaps between consecutive blocks. If $5,6$ share a gap, their order matters, giving $@1=8$ insertions. For distinct gaps choose a position for $5$ and then for $6$, giving $@2=12$ insertions.","",""],
  "1-2":[2,["275−2·72"],5,7,"每条边贡献一个正项和一个负项。二十项之和为 $275$，最小十项之和为 $72$。先从总和中扣掉这十项，再把它们按负项计入。由此得到排序上界 $S\\le@1$。","Each edge contributes one positive term and one negative term. The twenty entries sum to $275$ and the ten smallest sum to $72$. Remove those ten from the total, then subtract them as negative contributions. This gives the sorting bound $S\\le@1$.","",""]
 },
 "d8e9b6742fdc25d7c9":{
  "0-1":[1,["$=\\bigl((m+1)(4m+1)\\bigr)^2$"],5,7,"先要求 $n+1=(m+1)l^2$，使第二个乘积成为完全平方。若试取 $l=4m+1$，得到 $$(m+1)(n+1)@1.$$ 还需检查 $mn$ 是否为完全平方以及 $n>m$。","Start by requiring $n+1=(m+1)l^2$ so that the second product is a square. Testing $l=4m+1$ gives $$(m+1)(n+1)@1.$$ We must still check that $mn$ is a square and $n>m$.","若两个正整数都等于同一正整数乘以一个完全平方数，则它们的积是完全平方数。","If two positive integers are each the same positive integer times a square, their product is a square."],
  "1-0":[0,["$(m+1)(n+1)=$"],5,7,"先要求 $n+1=(m+1)l^2$，使第二个乘积成为完全平方。若试取 $l=4m+1$，得到 $$@1\\bigl((m+1)(4m+1)\\bigr)^2.$$ 还需检查 $mn$ 是否为完全平方以及 $n>m$。","Start by requiring $n+1=(m+1)l^2$ so that the second product is a square. Testing $l=4m+1$ gives $$@1\\bigl((m+1)(4m+1)\\bigr)^2.$$ We must still check that $mn$ is a square and $n>m$.","若两个正整数都等于同一正整数乘以一个完全平方数，则它们的积是完全平方数。","If two positive integers are each the same positive integer times a square, their product is a square."],
  "0-2":[2,["①　=mk²","②　n+1","③　1"],15,60,"为使两个乘积同时为完全平方，尝试用正整数 $k,l$ 表示 $n@1$ 和 $@2=(m+1)l^2$。两式相减，要求 $$(m+1)l^2-mk^2=@3.$$","To make both products squares, seek positive integers $k,l$ with $n@1$ and $@2=(m+1)l^2$. Subtracting gives $$(m+1)l^2-mk^2=@3.$$","",""],
  "0-3":[3,["0"],5,7,"取 $k=l+2$，代入 $(m+1)l^2-mk^2=1$ 并移项，得到 $$(l-(4m+1))(l+1)=@1.$$ 取正根后，检查 $k>1$ 能否保证 $n=mk^2>m$。","Set $k=l+2$ and substitute in $(m+1)l^2-mk^2=1$. Moving all terms to one side gives $$(l-(4m+1))(l+1)=@1.$$ Choose the positive root and check that $k>1$ gives $n=mk^2>m$.","",""],
  "1-1":[1,["①　=(m+1)l²","②　(m+1)l²−mk²=","③　(l−(4m+1))(l+1)="],15,60,"设 $n=mk^2$，并要求 $n+1@1$。两式相减得到 $@21$。再令 $k=l+2$，代入并分解，得到 $@30$。取正根后还需验证 $k>1$。","Set $n=mk^2$ and require $n+1@1$. Subtract to get $@21$. Set $k=l+2$, substitute and factor to obtain $@30$. After choosing the positive root, check that $k>1$.","",""]
 },
 "64a38e9545cd75f9e9":{
  "1-1":[1,["$i-1+k=$"],5,7,"记筹码总数为 $T$，前 $j$ 个位置上的筹码总数为 $C_j$，约定 $C_0=0$。起初每个 $1\\le j\\le T$ 都有 $C_j\\ge j$。假设移动前仍有此性质。位置 $i$ 有 $k\\ge2$ 枚筹码，移出的筹码将到达 $q=i+k-1$。用前 $i-1$ 个位置的筹码估计，得 $$T\\ge C_{i-1}+k\\ge @1q.$$","Let $T$ be the total number of chips and let $C_j$ count chips at the first $j$ positions, with $C_0=0$. Initially $C_j\\ge j$ for $1\\le j\\le T$. Assume this still holds before a move. A stack of $k\\ge2$ chips at position $i$ sends a chip to $q=i+k-1$. Counting chips through position $i$ gives $$T\\ge C_{i-1}+k\\ge @1q.$$"]
 },
 "f3b0220957237d9120":{
  "1-1":[1,["$v-1$"],5,7,"学生 $s$ 解出 $r_s$ 道题。选一道 $s$ 没有解出的题 $Q$。对 $s$ 解出的每一道题，它与 $Q$ 的共同解题者必须是不同的人，否则有两题同时被 $s$ 和另一人解出。故 $r_s\\le4$。固定一题，以其四名解题者 $s_1,\\ldots,s_4$ 给其余各题分组。若有 $v$ 题，则 $$@1=\\sum_{j=1}^4(r_{s_j}-1)\\le4(4-1).$$","Student $s$ solves $r_s$ problems. Choose one unsolved by $s$, say $Q$. Each problem solved by $s$ shares a different solver with $Q$, since otherwise two problems would share both $s$ and another solver. Thus $r_s\\le4$. Fix one problem and group the others by which of its four solvers $s_1,\\ldots,s_4$ they share. For $v$ problems this gives $$@1=\\sum_{j=1}^4(r_{s_j}-1)\\le4(4-1).$$"]
 },
 "89b1646b1dfbba56ab":{
  "1-2":[2,["$=(t+1)^2-t^2$"],5,7,"先按同余条件筛选。若 $4\\mid m$，要表示 $n=1$，则两个平方之和须模 $4$ 余 $3$，这不可能。再试 $m=2$。对奇数 $n=2t+1$ 且 $t\\ge1$，取 $(x,y,z)=(t+1,t+1,t)$。此时 $$2x^2-y^2-z^2@1=2t+1.$$","First use congruences to screen candidates. If $4\\mid m$, representing $n=1$ would require a sum of two squares congruent to $3$ modulo $4$, which is impossible. Try $m=2$ next. For odd $n=2t+1$ with $t\\ge1$, take $(x,y,z)=(t+1,t+1,t)$. Then $$2x^2-y^2-z^2@1=2t+1.$$"]
 },
 "5717d70267d906017b":{
  "1-2":[2,["$=2731$"],5,7,"用原串位置给各位编号，记 $r_t$ 为第 $t$ 轮后留下的首位位置。初值 $r_0=1$。奇数轮首位保留，偶数轮从原等差数列第二项开始保留，故首位后移 $2^{t-1}$。于是 $$r_{12}=1+2+8+32+128+512+2048@1.$$","Number the digits by their original positions. Let $r_t$ be the first surviving position after round $t$, with $r_0=1$. Odd rounds retain the first digit. Even rounds begin at the second surviving digit, increasing the first position by $2^{t-1}$. Hence $$r_{12}=1+2+8+32+128+512+2048@1.$$"]
 },
 "1aae9435665990e695":{
  "1-1":[1,["$1+2+3+4+5+6$"],5,7,"把要验证的金属锭记为 $A$。试用两组金属锭，重量分别为 $1,2,3,5$ 和 $1,4,6$，只有 $A$ 在两组中都出现。两组都没有撑破袋子。若六块不同金属锭共重 $U$，$A$ 重 $a$，则 $U+a\\le22$。六个互异正整数之和至少为 $$@1=21.$$","Call the target ingot $A$. Test two sets with weights $1,2,3,5$ and $1,4,6$. Only $A$ occurs in both. Neither test breaks the bag. If the six distinct ingots together weigh $U$ and $A$ weighs $a$, then $U+a\\le22$. The sum of six distinct positive integers is at least $$@1=21.$$"]
 },
 "09b33d73d634afa514":{
  "1-1":[1,["$x(x+1)^2+x+1$"],5,7,"记 $D_k=x^k+x+1$。模 $D_k$ 有 $x^k\\equiv-x-1$。因此 $$\\begin{aligned}x^{2k+1}+x+1&\\equiv @1\\\\&=x^3+2x^2+2x+1\\\\&=(x+1)(x^2+x+1).\\end{aligned}\\tag{1}$$","Put $D_k=x^k+x+1$. Modulo $D_k$ we have $x^k\\equiv-x-1$. Hence $$\\begin{aligned}x^{2k+1}+x+1&\\equiv @1\\\\&=x^3+2x^2+2x+1\\\\&=(x+1)(x^2+x+1).\\end{aligned}\\tag{1}$$"]
 },
 "a65719079189e98aff":{
  "0-3":[3,["①　$27$","②　$3125$","③　$>p^p$"],15,60,"筛选形如 $p^p$ 的候选数。先算 $2^2=4$、$3^3=@1$ 和 $5^5=@2$，再与 $2015$ 比较。对 $q>p\\ge2$，有 $q^q@3$。这就能按素数从小到大的顺序检查。","Test candidates of the form $p^p$. Compare $2^2=4$, $3^3=@1$ and $5^5=@2$ with $2015$. Since $q^q@3$ for $q>p\\ge2$, we may test primes in increasing order."]
 },
 "57b34541b36a7331cf":{
  "0-2":[2,["352"],5,7,"把 $1,2,4,5,7,8$ 配成三对，每对的余数分别为 $1,2$。选完 $j$ 对后，和模 $3$ 余 $0,1,2$ 的子集数记为 $A_j,B_j,B_j$。由每对的余数分布 $(2,1,1)$ 得 $$A_{j+1}=2A_j+2B_j,\\quad B_{j+1}=A_j+3B_j.$$ 从 $(1,0)$ 出发，三次递推得到 $(22,21)$。再从 $\\{0,3,6,9\\}$ 任取子集。尚未扣除空集时，和为 $3$ 的倍数的选法有 $16\\cdot22=@1$ 种。最后应删去空集，保留单元素集合 $\\{0\\}$。","Pair $1,2,4,5,7,8$ so each pair has residues $1,2$ modulo $3$. After $j$ pairs let the counts for sums of residues $0,1,2$ be $A_j,B_j,B_j$. Each pair contributes counts $(2,1,1)$, giving $$A_{j+1}=2A_j+2B_j,\\quad B_{j+1}=A_j+3B_j.$$ Three steps from $(1,0)$ give $(22,21)$. Choose any subset of $\\{0,3,6,9\\}$ independently. Including the empty set, there are $16\\cdot22=@1$ choices with sum divisible by $3$. Finally exclude the empty set and keep the singleton $\\{0\\}$."]
 },
 "8beff02cfea7436746":{
  "0-2":[2,["$25$"],5,7,"记题中的乘积为 $M$。因为其中有因子 $5^2$，故 $25\\mid M$。又因每个奇数的平方模 $4$ 都余 $1$，故 $M\\equiv1\\pmod4$。在 $0,25,50,75$ 中找出同时满足这两个条件的余数，得 $$M\\equiv@1\\pmod{100}.$$","Write $M$ for the product. Its factor $5^2$ gives $25\\mid M$. Every odd square is $1$ modulo $4$, so $M\\equiv1\\pmod4$. Select the residue among $0,25,50,75$ satisfying both conditions. Thus $$M\\equiv@1\\pmod{100}.$$"]
 },
 "3739e1c33e609635bd":{
  "0-2":[2,["①　90","②　103"],10,61,"先数不含整除对的子集，包括空集。含 $1$ 的只有 $\\{1\\}$。含 $2$ 而不含 $1$ 时，禁止其他偶数，且 $3,9$ 不可同选，故有 $3\\cdot2^2=12$ 种。若两者都不含，将剩下的数分成 $\\{3,6,9\\},\\{4,8\\},\\{5,10\\},\\{7\\}$。组间没有整除关系，第一组可单选 $3$ 或任取 $6,9$ 的子集。此类共有 $5\\cdot3\\cdot3\\cdot2=@1$ 种。三类合计 $1+12+90=@2$ 种。","Count subsets with no divisibility pair, including the empty set. Only $\\{1\\}$ contains $1$. If $2$ is present but $1$ is absent, no other even number is allowed, and $3,9$ cannot both occur. This gives $3\\cdot2^2=12$ choices. If neither is present, group the rest as $\\{3,6,9\\},\\{4,8\\},\\{5,10\\},\\{7\\}$. No divisibility crosses groups. In the first group choose $3$ alone or any subset of $\\{6,9\\}$. This case gives $5\\cdot3\\cdot3\\cdot2=@1$ choices. The three cases together give $1+12+90=@2$."]
 },
 "67d994fc4f08a1b52a":{
  "1-1":[1,["$\\binom{30}{3}=$"],5,7,"先不限制三个顶点之间的边。每个无序三元组只计一次，故总共有 $@14060$ 个三元组。","Ignore edges for the moment. Counting each unordered triple of distinct vertices once gives $@14060$ triples in total."]
 },
 "c382d55d4567d7eeee":{
  "1-2":[2,["①　$(90-10)/2+1$","②　$\\frac{(10+90)\\cdot41}{2}=$","③　$2050-2018$"],15,60,"按等差数列计数，所有可用重量共有 $@1=41$ 种，各取一次时总重量为 $@22050$ 克。若选出的水晶重 $2018$ 克，剩下的水晶共重 $@3=32$ 克。","The available weights form an arithmetic progression with $@1=41$ terms. Taking one of each gives a total in grams of $@22050$. If the selected crystals weigh $2018$ grams, the rest weigh $@3=32$ grams."]
 },
 "67dd50914a5dbfe12d":{
  "0-2":[2,["$0$"],5,7,"令 $t=x+1\\ne0$、$u=t+1/t$。在 $u=-1$ 的分支，所得二次方程的判别式为负。另一分支为 $u=3$，乘以 $t$ 并移项，得到 $t^2-3t+1=@1$。解这个方程后应再换回 $x$。","Put $t=x+1\\ne0$ and $u=t+1/t$. The branch $u=-1$ gives a quadratic with negative discriminant. For the other branch, $u=3$, multiply by $t$ and move all terms to obtain $t^2-3t+1=@1$. Solve for $t$ and then recover $x$."]
 },
 "84c814bbf65d19a71f":{
  "0-2":[2,["$\\le23$"],5,7,"全为 $1$ 的 $k$ 位二进制数等于 $2^k-1$，先用四位十进制数的范围确定 $k$。第二问中，将非首位的一位改为 $0$，数值变为 $2^k-1-2^j$，其中 $0\\le j\\le k-2$。当 $k=10$ 时，由 $1023-2^j\\ge1000$ 得 $2^j@1$。","A string of $k$ ones in binary has value $2^k-1$. First bound $k$ using the four-digit decimal range. For part (b), changing one nonleading digit to zero gives $2^k-1-2^j$ with $0\\le j\\le k-2$. For $k=10$, the condition $1023-2^j\\ge1000$ gives $2^j@1$."],
  "1-2":[2,["$2^j\\le$"],5,7,"全为 $1$ 的 $k$ 位二进制数等于 $2^k-1$，先用四位十进制数的范围确定 $k$。第二问中，将非首位的一位改为 $0$，数值变为 $2^k-1-2^j$，其中 $0\\le j\\le k-2$。当 $k=10$ 时，由 $1023-2^j\\ge1000$ 得 $@123$。","A string of $k$ ones in binary has value $2^k-1$. First bound $k$ using the four-digit decimal range. For part (b), changing one nonleading digit to zero gives $2^k-1-2^j$ with $0\\le j\\le k-2$. For $k=10$, the condition $1023-2^j\\ge1000$ gives $@123$."],
  "0-4":[4,["$12287$"],5,7,"考虑二进制有十四位且只含一个 $0$ 的数。要使它尽可能小，必须把最高位之后的第一位改成 $0$，故最小值为 $16383-4096=@1$。再和 $9999$ 比较，决定这个长度是否会贡献答案。","Consider a fourteen-digit binary number with exactly one zero. Its minimum occurs when the digit immediately after the leading one is zero, giving $16383-4096=@1$. Compare this with $9999$ to decide whether this length contributes."]
 },
 "116268162d448172ed":{
  "0-2":[2,["①　$324+18+1$","②　$7^4$"],10,61,"设 $N=m^4$。先测试最小的正四次方候选 $7^4$。要使 $N=7(b^2+b+1)$ 成立，需把 $343$ 写成等比数列的三项 $b^2,b,1$ 的和。核对 $$b^2+b+1=@1=343,\\qquad N=7\\cdot343=@2.$$","Write $N=m^4$. Test the smallest positive fourth power divisible by $7$, namely $7^4$. Since $N=7(b^2+b+1)$, express $343$ as a square plus its positive square root plus one. Check $$b^2+b+1=@1=343,\\qquad N=7\\cdot343=@2.$$"]
 },
 "d5cacaaeeaa57f5ad4":{
  "1-1":[1,["①　$5q+6$","②　$5(q+1)=$"],10,61,"模 $3$ 比较可知 $p,q,r$ 中恰有一个为 $3$，不妨令 $r=3$。由于 $(p+3)(q+3)\\equiv2\\pmod4$，$p,q$ 不会都是奇素数。令 $p=2$，将原式整理成 $$@1=12k+1,\\qquad @212k.$$","Reducing modulo $3$ shows that exactly one of $p,q,r$ equals $3$. Take $r=3$. Since $(p+3)(q+3)\\equiv2\\pmod4$, the primes $p,q$ cannot both be odd. Set $p=2$. The equation becomes $$@1=12k+1,\\qquad @212k.$$"]
 },
 "102d889cfb12316e92":{
  "0-2":[2,["①　$-7$","②　$0$"],10,61,"检查两个候选值。代入 $n=1$，判别式为 $9-16=@1$。代入 $n=2$，方程变为 $x^2-6x+5=(x-1)(x-5)=@2$。据此判断哪些候选值满足要求。","Check both candidates. At $n=1$ the discriminant is $9-16=@1$. At $n=2$ the equation becomes $x^2-6x+5=(x-1)(x-5)=@2$. Use these checks to decide which candidates work."]
 }
};
// The legacy cards below had no post-submission derivation.
const reviewedAskDerivations={"025301e041f9976e6d":["若 $N=\\prod p_i^{e_i}$，则 $\\prod(e_i+1)=2015=5\\cdot13\\cdot31$。给定各指数后，使用最小的连续几个素数，并把最大的指数给最小素数，可以使乘积最小。将三个素因子分组后，需比较的候选为\n$$2^{2014},\\quad 2^{402}3^4,\\quad 2^{154}3^{12},\\quad 2^{64}3^{30},\\quad 2^{30}3^{12}5^4.$$\n最后一项小于 $2^{66}$，第四项大于 $2^{94}$，前三项都大于 $2^{154}$。因此所求数为 $2^{30}3^{12}5^4=356644017930240000$，其正因数个数为 $31\\cdot13\\cdot5=2015$。","Writing $N=\\prod p_i^{e_i}$ gives $\\prod(e_i+1)=2015=5\\cdot13\\cdot31$. For fixed exponents, the minimum uses the smallest primes with the largest exponent on the smallest prime, and so on. Grouping the three prime factors of $2015$ gives the candidates\n$$2^{2014},\\quad 2^{402}3^4,\\quad 2^{154}3^{12},\\quad 2^{64}3^{30},\\quad 2^{30}3^{12}5^4.$$\nThe last is below $2^{66}$, the fourth exceeds $2^{94}$ and each of the first three exceeds $2^{154}$. Thus the minimum is $2^{30}3^{12}5^4=356644017930240000$, with $31\\cdot13\\cdot5=2015$ positive divisors."],"112f00b84cc4f27c6b":["第一问中，每次会议包含 $\\binom{10}{2}=45$ 对委员。任意一对至多出现一次，故至少有 $40\\cdot45=1800$ 对不同的委员。若只有 $60$ 人或更少，则委员对至多有 $\\binom{60}{2}=1770$ 对，矛盾。\n第二问中，每个小组含 $\\binom52=10$ 对成员，同一成员对不能同时属于两个小组。若有 $k$ 个小组，则 $10k\\le\\binom{25}{2}=300$，故 $k\\le30$。","In part (a), each meeting contains $\\binom{10}{2}=45$ pairs. Each pair occurs at most once, so the meetings require at least $40\\cdot45=1800$ distinct pairs. With at most $60$ members there would be at most $\\binom{60}{2}=1770$ pairs, a contradiction.\nIn part (b), each group contains $\\binom52=10$ pairs, and no pair belongs to two groups. For $k$ groups we have $10k\\le\\binom{25}{2}=300$, so $k\\le30$."],"bb7f2619f67bd5ab6d":["将数递增排列，记中间项为 $m$，前 $k+1$ 项和为 $U$，后 $k$ 项和为 $T$。由 $2T\\le N<U+T$ 得 $U>T$。相邻两数至少差 $1$，故\n$$U\\le(k+1)m-\\frac{k(k+1)}2,\\qquad T\\ge km+\\frac{k(k+1)}2.$$\n因此 $m>k(k+1)$。由整数性，$m\\ge k^2+k+1$，从而\n$$N\\ge2T\\ge k(2k^2+3k+3).$$\n取从 $k^2+1$ 到 $(k+1)^2$ 的连续整数。此时 $m=k^2+k+1$，上述两个和的界均取等，且 $U-T=1$。取 $N=2T$，任意 $k$ 项之和至多为 $T$，而总和为 $2T+1>N$。故最小值为 $k(2k^2+3k+3)$。","Order the numbers increasingly. Let $m$ be the middle entry, $U$ the sum of the first $k+1$ and $T$ the sum of the last $k$. Since $2T\\le N<U+T$, we have $U>T$. Consecutive entries differ by at least one, so\n$$U\\le(k+1)m-\\frac{k(k+1)}2,\\qquad T\\ge km+\\frac{k(k+1)}2.$$\nThus $m>k(k+1)$. Since $m$ is an integer, $m\\ge k^2+k+1$, so\n$$N\\ge2T\\ge k(2k^2+3k+3).$$\nChoose all consecutive integers from $k^2+1$ through $(k+1)^2$. Then $m=k^2+k+1$. Both bounds on the sums are attained, and $U-T=1$. Set $N=2T$. Any $k$ entries sum to at most $T$, and the full sum is $2T+1>N$. Hence the minimum is $k(2k^2+3k+3)$."],"d8e9b6742fdc25d7c9":["尝试取 $n=mk^2$ 且 $n+1=(m+1)l^2$。为此只需 $(m+1)l^2-mk^2=1$ 且 $k>1$。令 $k=l+2$，移项后得到\n$$(l-(4m+1))(l+1)=0.$$\n取 $l=4m+1$ 和 $k=4m+3$，则 $n=m(4m+3)^2>m$，且\n$$mn=\\bigl(m(4m+3)\\bigr)^2,\\qquad (m+1)(n+1)=\\bigl((m+1)(4m+1)\\bigr)^2.$$\n故所取的 $(m,n)$ 为好数对。","Seek $n=mk^2$ and $n+1=(m+1)l^2$. It suffices to solve $(m+1)l^2-mk^2=1$ with $k>1$. Substituting $k=l+2$ gives\n$$(l-(4m+1))(l+1)=0.$$\nChoose $l=4m+1$ and $k=4m+3$. Then $n=m(4m+3)^2>m$ and\n$$mn=\\bigl(m(4m+3)\\bigr)^2,\\qquad (m+1)(n+1)=\\bigl((m+1)(4m+1)\\bigr)^2.$$\nThus $(m,n)$ has both required properties."]};
// Update the first scored question in both languages as one operation.
// Save files refer to step and option indices. Never sort, remove, re-score,
// or copy the choices. The per-route key protects variants with other layouts.
function improveAsks(c,m){
 if(!c?.id||(m?.id&&c.id!==m.id))return c;
 const withLinked=Object.prototype.hasOwnProperty.call(reviewedLinkedAsks,c.id);
 if(!withLinked&&!Object.prototype.hasOwnProperty.call(reviewedFirstAsks,c.id))return c;
 const plan=withLinked?{...reviewedFirstAsks[c.id],...reviewedLinkedAsks[c.id]}:reviewedFirstAsks[c.id];
 let revised=false;
 for(const [slot,[j,key,count,draw,zh,en,zhNote,enNote]] of Object.entries(plan)){
  const i=slot.split('-')[0],linked=slot.includes('-');
  const pair=[c.zh?.routes?.[i],c.en?.routes?.[i]];
  const valid=pair.every(r=>{
   const s=r?.steps?.[j];
   return s&&!s.method&&!s.final&&!s.multi&&s.draw===draw&&s.options?.length===count&&
    (linked||r.steps.findIndex(v=>!v.method)===j)&&s.ok?.length===key.length&&
    s.ok.every((v,n)=>s.options[v]===key[n])&&typeof s.ask==='string'&&
    (linked||/\\boxed[ {]*(?!\\color)(?:-?\d|\\frac|\\dfrac|[a-zA-Z])/.test(s.ask));
  });
  if(!valid)continue;
  revised=true;
  // Plain-text options on a few older cards need math symbols when inserted
  // into the worked line. Their original button labels and positions stay put.
  const fills=key.map(v=>v.replace(/^[①②③]\s*/u,'').replace(/^\$|\$$/g,'')
   .replace(/\\boxed(\d)/g,'$1').replace(/≤/g,'\\le ').replace(/²/g,'^2').replace(/−/g,'-').replace(/√2/g,'\\sqrt{2}').replace(/≥/g,'\\ge ').replace(/·/g,'\\cdot '));
  for(let l=0;l<2;l++){
   const s=pair[l].steps[j],text=l?en:zh;
   const prompt=key.length>1?(l?'Choose a correct entry for any one numbered gap.':'任选一处，选出能正确补全该处的式子。'):
    (l?'What fills the gap?':'空格里应填什么？');
   if(zhNote&&enNote)s.setup=l?enNote:zhNote;
   s.ask=text.replace(/@([123])/g,(_,n)=>'{\\boxed{\\color{#066359}{\\scriptsize '+n+'}}}')+'\n'+prompt;
   s.why=text.replace(/@([123])/g,(_,n)=>' '+fills[n-1]+' ');
  }
 }
 if(revised&&Object.prototype.hasOwnProperty.call(reviewedAskDerivations,c.id)){
  const [zh,en]=reviewedAskDerivations[c.id];
  c.zh.derivation??=zh;
  c.en.derivation??=en;
 }
 return c;
}
