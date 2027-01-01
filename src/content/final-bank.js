/* Text only, after improveYoungFinal; never change options, solution keys, routes or saved choices. */
const improveFinalBank=(()=>{
 const solved=new WeakSet();
 const pairs=(c,fn)=>{for(const l of ['zh','en'])fn(c[l],(z,e)=>l==='zh'?z:e,l)};
 const fields=(c,l,edit)=>{
   const v=c[l],put=(a,k)=>{if(typeof a?.[k]==='string')a[k]=edit(a[k],k)};
   for(const k of ['text','hint','derivation'])put(v,k);
   for(const r of v.routes)for(const step of r.steps)for(const k of ['ask','why','setup'])put(step,k);
   for(const start of [...c.open.valid,...c.open.dead]){put(start,l);put(start.why,l)}
 };
 function plan(c,good,bad){
   if(good.length!==c.open.valid.length||bad.length!==c.open.dead.length)return;
   good.forEach(([zh,en],j)=>Object.assign(c.open.valid[j],{zh,en}));
   bad.forEach(([zh,en,why,explain],j)=>{const a=c.open.dead[j];Object.assign(a,{zh,en});Object.assign(a.why,{zh:why,en:explain})})
 }
 const metadata={
  'fb524ce2206adbda29':[1,'2907'],
  'ad5dfd0e648ac16b2b':[1,'18564'],
  'e90d1bd8c35c0f225d':[1,'2310'],
  'b2c0ac2cdf0c76ba20':[1,'28501'],
  '7eef22d8bea986e0e2':[1,'8321'],
  'c13ed1fd270a659430':[1,'59955'],
  'be5c77c34f3ccdbe1d':[1,'1155'],
  '3a3d52bace03f6aa5a':[1,'1/60']
 };
 function improveFinalBank(c){
  if(!c?.zh?.routes||!c?.en?.routes||!c.open||solved.has(c))return c;
  solved.add(c);
  if(metadata[c.id]){
   const [j,n]=metadata[c.id];
   pairs(c,(v,t,l)=>{
    const s=v.routes[j].steps.at(-2);
    s.ask=s.ask.replace('='+n,'');
    if(l==='en')s.ask=s.ask
      .replace('The second rope being empty also has so many possibilities, and the two cases are mutually exclusive.', 'The same count applies when the second flagpole is empty. These two cases are disjoint.')
      .replace('These numbers exceeding the upper limit of $44$ have already been counted and should be deducted.', 'Subtract the numbers above the permitted limit that were counted earlier.');
   });
   if(c.id==='be5c77c34f3ccdbe1d'){
    pairs(c,(v,t)=>{
     v.routes[1].steps.at(-2).ask=t('先前的计数也包含了超过题设上限的数。检查末尾一段，要扣除多少个？$N=561+638-$【1】。','The count so far includes numbers above the permitted limit. How many must be removed from the final block? $N=561+638-$[1].');
    });
    fields(c,'en',z=>z.replaceAll('These numbers exceeding the upper limit of $44$ have already been counted and should be deducted.', 'The count includes 44 numbers above the permitted upper limit. Subtract them.'))
   }
   if(c.id==='e90d1bd8c35c0f225d')fields(c,'en',z=>z.replaceAll('The second rope being empty also has so many possibilities, and the two cases are mutually exclusive.', 'The same count applies when the second flagpole is empty. These two cases are disjoint.'));
   return c
  }
  switch(c.id){
   case '0ebc1a2769c1522ed7':
    fields(c,'en',z=>z.replaceAll('a greater odd divisor of $1$','an odd divisor of $124$ greater than $1$').replaceAll('Interchanging both, the required value is','Interchanging $m$ and $n$ gives').replaceAll('Complementing ','Extend the definition by setting '));
    pairs(c,(v,t)=>{
      v.routes[0].steps.at(-1).ask=t('已知 $n(2^m-1)=124$，其中 $2^m-1$ 是 124 的大于 1 的奇因数。求 $m=$【1】，$n=$【2】。互换 $m,n$ 后，原题所求的和为【3】。任选一处补全。','We have $n(2^m-1)=124$, where $2^m-1$ is an odd divisor of 124 greater than 1. Find $m=$[1] and $n=$[2]. Interchanging $m$ and $n$ gives the sum [3]. Fill any one gap.');
      v.routes[1].steps.at(-1).ask=t('已知 $n(2^m-1)=124$，其中 $2^m-1$ 是 124 的大于 1 的奇因数。补全 $m$【1】和 $n$【2】。互换参数后，所求和的算式是【3】。任选一处补全。','We have $n(2^m-1)=124$, where $2^m-1$ is an odd divisor of 124 greater than 1. Complete $m$[1] and $n$[2]. Which expression [3] gives the sum after swapping the parameters? Fill any one gap.');
      for(const r of v.routes)r.steps.at(-1).why=t('124 的唯一大于 1 的奇因数为 31，故 $2^m-1=31$，得到 $m=5,n=4$。互换参数后，所求和为 $5(2^4-1)-1=74$。','The only odd divisor of 124 greater than 1 is 31. Hence $2^m-1=31$, so $m=5$ and $n=4$. Interchanging the parameters gives $5(2^4-1)-1=74$.');
    });break;
   case '9d84af45b91a6bb26c':
    plan(c,[
     ['设想把数列列到某个上限，数清被剔除的平方数、立方数以及两者的重叠。','Count squares, cubes and their overlap up to a trial limit to find how many terms remain.'],
     ['先在接近目标序号的整数处计数，再检查下一段内是否还会跳过某些数。','Count up to a nearby trial integer. Then check which later integers, if any, have to be skipped.']
    ],[
     ['把平方数与立方数的个数直接相加，作为删去的数的个数。','Add the counts of squares and cubes to get the number of deleted integers.','例如 $64=8^2=4^3$ 被两次计入，但只应删除一次。','For example, $64=8^2=4^3$ is counted twice but removed only once.'],
     ['把 1 也当成数列的第一项。','Start the sequence with 1.','1 同时是平方数和立方数，不能入列。','One is both a square and a cube, so it is excluded.'],
     ['只删去既是平方数又是立方数的正整数。','Remove only integers that are both squares and cubes.','4 不是立方数，但它是平方数，仍然要删去。','Four is not a cube, but it is a square and must be removed.'],
     ['把既是平方数又是立方数理解为能被 6 整除。','Identify common squares and cubes with multiples of six.','6 是 6 的倍数，却既不是平方数也不是立方数。这里要找六次幂。','Six is a multiple of six but neither a square nor a cube. Look for sixth powers.'],
     ['从前几项的差看出中间每隔两个数就会删去一个。','Use the first few terms to assume that every third integer is deleted.','连续的 4 和 5 中只删去 4，连续的 8 和 9 却都要删去。删去的位置不按三项循环。','Four is removed while five stays. Eight and nine are both removed. The exclusions have no fixed three-term pattern.'],
     ['在正整数范围内，平方根和立方根都向上取整来数个数。','Count powers below a positive limit by rounding both roots upward.','例如不超过 10 的正平方数有 3 个，不能把 16 算进去。','Up to ten there are three positive squares. Rounding up would incorrectly include sixteen.']
    ]);
    pairs(c,(v,t)=>{
      const x=v.routes[0].steps,y=v.routes[1].steps;
      v.hint=t('先在 520 处数一数，再找下一个完全平方数和完全立方数。','Count up to 520, then locate the next square and the next cube.');
      x[1].ask=t('以 520 为临时上限。1 到 520 中有【1】个完全平方数和【2】个完全立方数，同时属于两类的有【3】个。任选一处补全。','Use 520 as a trial limit. From 1 to 520 there are [1] squares and [2] cubes, with [3] numbers in both groups. Fill any one gap.');
      y[0].ask=t('从 1 到 520 有【1】个完全平方数、【2】个完全立方数。两类重合的是 1 和【3】。任选一处补全。','From 1 to 520 there are [1] squares and [2] cubes. The common values are 1 and [3]. Fill any one gap.');
      x[1].why=y[0].why=t('平方数有 22 个，立方数有 8 个。二者重叠的是六次幂 1 和 64。因此到 520 为止，数列已有 $520-22-8+2=492$ 项。','There are 22 squares and 8 cubes. The overlap consists of the sixth powers 1 and 64. This leaves $520-22-8+2=492$ terms through 520.');
      x[2].ask=t('设目标项是 $N$。若 $520<N<529$，平方数和立方数的个数都未增加。要使 $N$ 位于题目指定的位置，$N-22-8+2$ 应该等于几？','Write $N$ for the desired term. For $520<N<529$, the counts of squares and cubes remain unchanged. What must $N-22-8+2$ equal for $N$ to occupy the requested position?');
      y[1].ask=t('已数出前 520 个正整数中有 492 个能入列。到达题目所求的第 500 项，还要往后数几项？','Of the first 520 positive integers, 492 remain in the sequence. How many more terms are needed to reach the 500th?');
      x[2].why=t('对这一区间中的整数 $N$，容斥计数给出序号 $N-22-8+2$。令它等于 500，再检验解是否在区间内。','In this interval, inclusion–exclusion gives the index $N-22-8+2$. Set it equal to 500 and check that the solution is in the interval.');
      y[1].why=t('还差 $500-492=8$ 项。下一个平方数是 529，下一个立方数是 729。','Another $500-492=8$ terms are needed. The next square is 529 and the next cube is 729.');
      for(const r of v.routes)r.steps.at(-1).why=t('520 之前及 520 本身共入列 492 项。接下来直到 529 之前都不会遇到平方数或立方数，所以第 500 项为 $520+8=528$。','There are 492 terms through 520. No square or cube occurs between 520 and 529, so the 500th term is $520+8=528$.');
    });break;

   case 'cc2b8012b7ef586df4':
    c.en.text=c.en.text.replace('Find the positive number solutions to','Find the positive real solution of');
    pairs(c,(v,t)=>{
     v.routes[0].steps[1].ask=t('把辅助量代回 $t=x^2-10x$ 并移项。应有 $x^2-10x-39=$【1】。','Substitute back into $t=x^2-10x$ and rearrange. Complete $x^2-10x-39=$[1].');
     v.routes[1].steps[1].ask=t('把刚求出的 $t$ 代回，得到一元二次方程。补全 $x^2-10x-$【1】$=0$。','Use the value of $t$ to recover the quadratic equation. Complete $x^2-10x-$[1]$=0$.');
     for(const r of v.routes){
      r.steps[1].why=t('代回后有 $x^2-10x-39=0$，即 $(x-5)^2=64$。下一步还要核对正负与原分母。','Substitution gives $x^2-10x-39=0$, or $(x-5)^2=64$. Check the sign and the original denominators.');
      r.steps.at(-1).why=t('由 $(x-5)^2=64$ 得 $x=13$ 或 $x=-3$。两根都使 $t=39$，均不使分母为零。题目只要正解，故答案为 13。','From $(x-5)^2=64$ we obtain $x=13$ or $x=-3$. Neither makes a denominator vanish, since both give $t=39$. Only 13 is positive.');
     }
    });break;
   case 'd49cd7632015846156':
    pairs(c,(v,t)=>{
     const a=v.routes[1].steps.at(-2);
     a.ask=t('以 $16^3$ 为界，只统计严格小于它的正整数。其中有【1】个奇数的平方和【2】个偶数的立方。按题目规则，入列的数共有【3】个。任选一处补全。','Use $16^3$ as a cutoff and consider only positive integers strictly below it. There are [1] odd squares and [2] cubes of even numbers in this range. The number of terms in the sequence below the cutoff is [3]. Fill any one gap.');
     a.why=t('由于 $16^3=64^2$，可取的奇数平方根为 $1,3,\\ldots,63$，有 32 个。可取的偶数立方根为 $2,4,\\ldots,14$，有 7 个。入列数共 $2048-32+7=2023$ 个，最后再找界限之下最大的入列数。','Since $16^3=64^2$, the odd square roots are $1,3,\\ldots,63$ and the even cube roots are $2,4,\\ldots,14$. That gives 32 excluded odd numbers and 7 added cubes. There are $2048-32+7=2023$ terms. Now find the last one below the cutoff.');
    });break;
   case '0ea6c560b8d6a85c92':
    pairs(c,(v,t)=>{
     v.routes[0].steps.at(-2).ask=t('先把 $4^{1-x}$ 写成 $4/4^x$，再用 $f(x)$ 表示 $f(1-x)$。哪一项成立？','Write $4^{1-x}$ as $4/4^x$. Which expression gives $f(1-x)$ in terms of $f(x)$?');
     v.routes[1].steps.at(-2).ask=t('把下标 $j$ 与 $1001-j$ 配对。令 $x=j/1001$，每一对的和 $f(x)+f(1-x)$ 等于多少？','Pair indices $j$ and $1001-j$. For $x=j/1001$, what is the sum $f(x)+f(1-x)$ of one pair?');
     for(const r of v.routes){
      r.steps.at(-2).why=t('由对称代入得到 $f(1-x)=2/(4^x+2)=1-f(x)$，所以每对的和为 1。两个下标不同，且每个下标都恰好有一个搭档。','Substitution gives $f(1-x)=2/(4^x+2)=1-f(x)$, so the sum in each pair is one. Each index has exactly one distinct partner.');
      r.steps.at(-1).why=t('下标 $j$ 与 $1001-j$ 配对，1000 项共分成 500 对，每对的和为 1。总和是 500。','Pairing $j$ with $1001-j$ splits 1,000 terms into 500 pairs. Each pair contributes one, giving a total of 500.');
     }
    });break;
   case 'c56dfcf5ce99d3a978':
    pairs(c,(v,t)=>{
     v.routes[0].steps.at(-2).ask=t('用数轴上的距离估计。对任意实数 $x$，$|x-11|+|x-27|$ 能达到的最小值是多少？','Interpret the absolute values as distances. What is the least possible value of $|x-11|+|x-27|$?');
     v.routes[1].steps.at(-2).ask=t('在 $11\\le x\\le27$ 内取 $x=4\\pi-\\pi/4044$。此时 $\\sin(2022x)$ 等于多少？','Take $x=4\\pi-\\pi/4044$ in $[11,27]$. What is $\\sin(2022x)$ at that point?');
     const proof=t('两段距离之和至少为 $27-11=16$，且在 $[11,27]$ 上恒为 16。取 $x=4\\pi-\\pi/4044$，此时 $2022x=8088\\pi-\\pi/2$，正弦恰取最小值 $-1$。','The distances sum to at least $27-11=16$, with equality throughout $[11,27]$. The choice $x=4\\pi-\\pi/4044$ lies in this interval and gives $2022x=8088\\pi-\\pi/2$, where the sine equals its minimum of $-1$.');
     for(const r of v.routes){
      r.steps.at(-2).why=proof;
      r.steps.at(-1).why=proof+t('两项可以同时取到下界，故所求最小值为 $16-1=15$。',' Both bounds are attained together, so the minimum is $16-1=15$.');
     }
    });break;
   case '1095972136f68e1ff9':
    pairs(c,(v,t)=>{
     v.routes[0].steps[0].ask=t('先读竖式。用个位上的 3 去乘上面的两位数，所得的部分积为【1】。所以上面的两位数是【2】，它的个位 $a=$【3】。任选一处补全。','Read the multiplication. Multiplying the top number by the units digit 3 gives the partial product [1]. The top number is [2] and its units digit is $a=$[3]. Fill any one gap.');
     v.routes[1].steps[0].ask=t('上面的数由两个十和 $a$ 个一组成。用个位上的 3 去乘它，得到部分积【1】。若把上面的数写成【2】$+a$，则 $a=$【3】。任选一处补全。','The top number has two tens and $a$ ones. Multiplying it by 3 gives partial product [1]. Writing that number as [2]$+a$ gives $a=$[3]. Fill any one gap.');
     v.routes[0].steps[1].ask=t('看第二行部分积。它在左移一位前是【1】，相应的十位数字 $b=$【2】。任选一处补全。','Read the second partial product. Before shifting left by one place it is [1], so the tens digit is $b=$[2]. Fill either gap.');
     v.routes[1].steps[1].ask=t('用十位上的 $b$ 去乘上面的两位数，左移前的部分积是【1】。求 $b$ 时所用的除式为【2】。任选一处补全。','Multiplying the top number by the tens digit $b$ gives [1] before the shift. The division needed to recover $b$ is [2]. Fill either gap.');
     for(const r of v.routes){
      r.steps[0].why=t('竖式中第一个部分积是 69，所以上面的数为 $69/3=23$，即 $a=3$。','The first partial product is 69, so the top number is $69/3=23$ and $a=3$.');
      r.steps[1].why=t('第二个部分积左移前是 92，所以 $b=92/23=4$。','Before the place-value shift, the second partial product is 92. Thus $b=92/23=4$.');
     }
    });break;
   case '2fc0a6fcfd7f8d5be1':
    pairs(c,(v,t)=>{
     const a=v.routes[0].steps.at(-2);
     a.ask=t('从 11 开始，每次把各位数字相加再平方，求 $f_1(11)=$【1】，$f_2(11)=$【2】和 $f_3(11)=$【3】。任选一处补全。','Starting from 11, add the digits and square their sum at each step. Find $f_1(11)=$[1], $f_2(11)=$[2] and $f_3(11)=$[3]. Fill any one gap.');
     a.why=t('前三次依次得到 $4,16,49$。再往后算，找出第一次重复出现的值，并记录它在哪些下标出现。','The first three values are $4,16,49$. Continue until a value repeats and compare its two indices.');
     v.routes[0].steps.at(-1).why=t('第 4、5、6 项依次为 $(4+9)^2=169$、$(1+6+9)^2=256$、$(2+5+6)^2=169$。每次运算相同，从第 4 项开始每两项重复一次。1988 为偶数，故答案为 169。','Terms 4 through 6 are $(4+9)^2=169$, $(1+6+9)^2=256$ and $(2+5+6)^2=169$. The fixed rule now repeats every two steps. Since 1988 is even, the result is 169.');
    });break;

   case '5d72d84932c425a5f0':
    fields(c,'en',s=>s.replaceAll('the smallest divisor of $2013$ that is greater than a divisor of $1$ is $3$','the smallest divisor of $2013$ greater than $1$ is $3$'));
    pairs(c,(v,t)=>{
     v.routes[0].steps.at(-2).ask=t('已知 $m+n=m+2013(m-1/m)$ 随正整数 $m$ 严格递增。取 2013 的最小大于 1 的正因数作为 $m$，求对应的 $n$。','The expression $m+n=m+2013(m-1/m)$ increases with the positive integer $m$. Take the least divisor of 2013 greater than one as $m$. Find the corresponding $n$.');
    });break;
   case '817d370ca81df9c1f6':
    pairs(c,(v,t)=>{
     v.routes[0].steps.at(-2).ask=t('把其中一个数记为 $a$。根据三数之和，其余两数的和等于哪个式子？','Call one number $a$. Which expression gives the sum of the other two?');
     v.routes[1].steps.at(-2).ask=t('固定三数中的一个。它整除其余两个数的和，因此也整除三数的总和。这个总和是多少？','Fix one of the three numbers. It divides the sum of the other two, so it also divides the sum of all three. What is that total?');
     for(const r of v.routes){
       r.steps.at(-2).why=t('由 $a\\mid96-a$ 得 $a\\mid96$，另外两数也一样。三数均为正，所以每个数都是 96 的真因数。试找包含最大真因数的可行三元组。','Since $a$ divides $96-a$, it divides 96. The same holds for the other two. Positivity makes each a proper divisor of 96. Try to realize the largest such divisor.');
       r.steps.at(-1).why=t('每个数都是 96 的真因数，至多为 48。取 16、32、48，三数不同且和为 96，每个数都整除其余两数之和。故最大数为 48。','A proper divisor of 96 is at most 48. The distinct numbers 16, 32 and 48 sum to 96, and each divides the sum of the other two. Thus the largest is 48.');
     }
    });break;
   case '00783047a6cebfccd2':
    fields(c,'en',z=>z.replaceAll('the minimum value is achieved at $x=\\sqrt6$ $3\\sqrt6/2$','the minimum is $3\\sqrt6/2$ at $x=\\sqrt6$'));
    pairs(c,(v,t)=>{
     const r=v.routes[0].steps,a=v.routes[1].steps;
     r[2].ask=t('设 $x=a_1$，已知 $d=x/(x^2-2)$ 且 $x>\\sqrt2$。填出 $a_3$【1】。导数为 $x^2(x^2-6)/(x^2-2)^2$，故最小值在 $x$【2】处取得。任选一处补全。','Put $x=a_1$. Given $d=x/(x^2-2)$ and $x>\\sqrt2$, complete $a_3$[1]. The derivative is $x^2(x^2-6)/(x^2-2)^2$. The minimum occurs at $x$[2]. Fill either gap.');
     r[2].why=t('将 $d$ 代入 $a_3=x+2d$，得到 $a_3=x^3/(x^2-2)$。在 $x>\\sqrt2$ 内，导数在 $\\sqrt6$ 处由负变正，故最小值为 $3\\sqrt6/2$。','Substitute for $d$ in $a_3=x+2d$ to get $a_3=x^3/(x^2-2)$. On $x>\\sqrt2$ the derivative changes from negative to positive at $\\sqrt6$, giving the minimum $3\\sqrt6/2$.');
     r[3].ask=t('取使 $a_3$ 最小的 $x$。由两种数列的定义可得 $d$【1】，$a_2$【2】，$b_2=dx=$【3】。任选一处补全。','Use the minimizing $x$. The two progressions give $d$[1], $a_2$[2] and $b_2=dx=$[3]. Fill any one gap.');
     a[1].ask=t('对 $a_3=x^3/(x^2-2)$ 求导可知最小值在 $x=\\sqrt6$ 处取得。此时 $d=\\sqrt6/4$。由两种数列的定义，$a_2=x+d$【1】，$b_2$【2】。任选一处补全。','The derivative of $a_3=x^3/(x^2-2)$ shows that its minimum occurs at $x=\\sqrt6$, where $d=\\sqrt6/4$. The progressions give $a_2=x+d$[1] and $b_2$[2]. Fill either gap.');
     r[3].why=a[1].why=t('在 $x=\\sqrt6$ 处，$a_3$ 的最小值为 $3\\sqrt6/2$。此时 $d=\\sqrt6/4$，$a_2=x+d=5\\sqrt6/4$，$b_2=dx=3/2$，故 $a_2b_2=15\\sqrt6/8$。','At $x=\\sqrt6$, the minimum of $a_3$ is $3\\sqrt6/2$. Then $d=\\sqrt6/4$, $a_2=x+d=5\\sqrt6/4$ and $b_2=dx=3/2$, so $a_2b_2=15\\sqrt6/8$.');
    });break;
   case '46df05ece05a08602c':
    c.en.text=c.en.text.replace('Find the value of $a_1+a_2+a_3+a_4$.','Find all possible values of $a_1+a_2+a_3+a_4$.');
    c.zh.text=c.zh.text.replace('求 $a_1+a_2+a_3+a_4$ 的值。','求 $a_1+a_2+a_3+a_4$ 的所有可能值。');
    plan(c,[
     ['按乘积的正负确定四个数的符号分布，再用三个乘积求出一个数的平方。','Use the signs of the products to count the positive and negative numbers. Combine three products to find one square.'],
     ['把六个乘积分成三对，每对的乘积都是四个数的积。再用有理性筛选。','Pair up the six products so that the product of each pair equals the product of all four numbers. Then use rationality.']
    ],[
     ['四个乘积是负数，所以四个原数都为负。','Four products are negative, so all four original numbers are negative.','若四数均负，则任意两个的乘积都是正数。','If all four were negative, every product would be positive.'],
     ['把六个乘积相加，得到四个数的和的平方。','Add the six products to obtain the square of the sum of the four numbers.','和的平方还包含四个数各自的平方，且每个两两乘积要算两次。','The square of the sum includes all four squares and twice each pairwise product.'],
     ['有一个乘积为 1，说明它的两个因数都等于 1。','A product is 1, so both its factors must equal 1.','互为倒数的非零有理数也能相乘得 1，例如 $2$ 和 $1/2$。','Any nonzero rational number and its reciprocal have product 1, for example $2$ and $1/2$.'],
     ['六个乘积互不相同，因此把四个数同时变号后，一定不再满足条件。','The six products are distinct, so changing all four signs must violate the condition.','同时变号后，每一对的乘积都保持不变。','Changing both signs in a pair preserves its product.'],
     ['把乘积 $-24$ 和 $-2$ 分给互不重叠的两对数。','Assign the products $-24$ and $-2$ to two disjoint pairs.','两个正乘积来自两对同号的数，故四数之积为 $1\\cdot3=3$，而 $(-24)(-2)=48$。','The two positive products come from the two same-sign pairs. Their product is $1\\cdot3=3$, whereas $(-24)(-2)=48$.'],
     ['只检查每个数的平方为正，就能保证四个数都是有理数。','Check that the four squares are positive to ensure that all four numbers are rational.','正有理数的平方根也可能是无理数，例如 $\\sqrt2$。','A positive rational number can have an irrational square root, such as $\\sqrt2$.']
    ]);
    pairs(c,(v,t)=>{
      const x=v.routes[0].steps,y=v.routes[1].steps;
      const given=t('四个负乘积说明四数两正两负。必要时同时变号，把四数写成 $s,t,-u,-v$，其中 $s,t,u,v>0$ 且 $st=1,uv=3$。调整标号使 $su=24$，则 $tv=1/8$，而 $sv$ 为 2 或 $3/2$。','Four negative products force two positive and two negative numbers. Reverse all signs if necessary and write the numbers as $s,t,-u,-v$, with $s,t,u,v>0$ and $st=1,uv=3$. Relabel so that $su=24$. Then $tv=1/8$, and $sv$ is 2 or $3/2$. ');
      v.hint=t('若有 $k$ 个正数，就有 $k(4-k)$ 个负乘积。再看同时变号对乘积与和各有什么影响。','With $k$ positive numbers there are $k(4-k)$ negative products. What happens to the products and to the sum if all four signs are reversed?');
      x[0].ask=given+t('用三个已知乘积表示 $s^2$，补全 $s^2$【1】。','Express $s^2$ using three pairwise products. Complete $s^2$[1].');
      y[0].ask=given+t('化简右边的式子，补全【1】$(su)(sv)/(uv)$。','Simplify the right-hand side to complete [1]$(su)(sv)/(uv)$.');
      x[0].why=y[0].why=t('由 $s^2=(su)(sv)/(uv)=8sv$ 得 $s^2$ 为 16 或 12。$s$ 是正有理数，故只能取 $s=4$。','Since $s^2=(su)(sv)/(uv)=8sv$, either $s^2=16$ or $s^2=12$. As $s$ is positive and rational, it must equal 4.');
      const next=t('由有理性得 $s=4$。由 $st=1,su=24,uv=3$ 求出其余三个正数。','Rationality gives $s=4$. Use $st=1,su=24,uv=3$ to find the other three positive numbers. ');
      x[1].ask=next+t('补全 $t=$【1】，$u=$【2】，$v=$【3】中的任意一处。','Fill any one gap in $t=$[1], $u=$[2] and $v=$[3].');
      y[1].ask=next+t('补全 $t$【1】，$u$【2】，$v$【3】中的任意一处。','Fill any one gap in $t$[1], $u$[2] and $v$[3].');
      x[1].why=y[1].why=t('得到 $t=1/4,u=6,v=1/2$，故四数为 $4,1/4,-6,-1/2$。这组数满足六个乘积条件，和为 $-9/4$。同时变号保持所有乘积不变，得到另一种和 $9/4$。故所有可能值为 $\\pm9/4$。','We get $t=1/4,u=6,v=1/2$. The numbers $4,1/4,-6,-1/2$ give the six required products and sum to $-9/4$. Reversing all four signs preserves every product and gives $9/4$. These are the only possible sums.');
    });
    break;
   case 'f3282b00a1a883fd0c':
    fields(c,'en',z=>z.replace('Picture returning the borrowed books to restore the full shelf.','Imagine putting the books back. How many books were on the shelf at first?').replace('Add the borrowed books to the original twelve to get the remainder.','Add the four books to 12 to find how many books are left.'));break;
   case '4f734b54e18873ab5f':
    fields(c,'en',z=>z.replace('Test successive multiples of ten after ten.','Count by tens. Try the numbers that come after 10, one at a time.').replace('Add 30 to the first multiple of ten after 10. What do you get?','Count by tens from 10. Take the next number and add 30. What do you get?').replace('The only multiple of ten between 10 and 30 is 20.','When you count by tens, only 20 comes between 10 and 30.').replace('Less than 60 excludes 60.','A total of 60 is too big. It has to be less than 60.').replace('Find the cutoff where adding thirty reaches sixty.','Which number gives exactly 60 when you add 30?').replace('The total must be strictly smaller.','We need a total below 60.'));break;
   case '33d090d54d4f6e864b':
    c.en.hint='Count the empty spaces between the two pieces. Leave out both pieces.';break;
   case '1058b1770bd44e92a3':
    c.en.text='In a booklet, a sun is drawn 3 pages after page 1. A moon is drawn 3 pages after page 7. How many pages come between the two marked pages? Leave out both marked pages.';break;
   case 'e5fa3521b30d1af9c4':
    fields(c,'en',z=>z.replace('Find the gap between consecutive clap numbers.','Count from one clap to the next. How far apart are they?'));break;
   case 'a859acb7d19757c389':
    fields(c,'en',z=>z.replace('List the two-digit possibilities, then apply the bounds.','List the two-digit numbers you can make. Keep the ones from 10 through 31.'));break;
   case 'e08d3a6f1e3478c35e':
    fields(c,'en',z=>z.replace('Work back to noon, then find the remaining interval.','Go back to noon. How much farther back do you need to go?'));break;
   case 'b56ca0354efebf5a52':
    c.en.hint='Find a day with a known height and check whether you also know the height on the next day.';break;
   case '1606fae9477fbc77fb':
    fields(c,'en',z=>z.replaceAll('three consecutive vases','three vases in a row'));break;
  }
  const title=c.zh.topic;
  if(title==='禁区电梯'){
   const a=c.en.routes[1]?.steps[0],b=c.zh.routes[1]?.steps[0];
   const match=a?.ask.match(/^Work with remainders on division by (\d+)\. How many different input remainders can give an output remainder of (\d+) after one button press\?$/);
   if(match&&b){
    const base=+match[1],goal=+match[2];
    b.ask='请自己列表。把 0 到 '+(base-1)+' 作为除以 '+base+' 的可能余数，分别试一试题中的每个按钮。按一次后，有几种起始余数能变为 '+goal+'？';
    a.ask='Make a table of remainders on division by '+base+'. Start with each remainder from 0 to '+(base-1)+' and try each button. How many starting remainders can give '+goal+' after one press?';
    fields(c,'en',z=>z.replace('The table shows that moves from remainder','Your table from the previous step shows that moves from remainder'));
    fields(c,'zh',z=>z.replace('余数表表明，从余数','上一步列出的余数表表明，从余数'));
   }
  }
  if(title==='跨整点计时')fields(c,'en',z=>z.replace('Use the full interval for drawing and reading alone.','Count all the time as drawing and reading time.'));
  if(title==='公园小火车')fields(c,'en',z=>z.replace('Include the first train. One gap lies between two consecutive departures.','Count the first train too. Each wait takes you to the next train.').replace('including both endpoints','counting the first and last times too'));
  if(title==='页码与页数'){
   fields(c,'zh',z=>z.replace(/^严格在第 (\d+) 页和第 (\d+) 页之间的有多少页？$/,'从第 $1 页到第 $2 页，两头都不算，中间有几页？'));
   fields(c,'en',z=>z.replace('A difference of page numbers counts gaps.','The difference tells you how many times you turn from one page to the next.').replace('Count the middle pages first, then restore any included endpoints.','Count the pages in the middle. Add the first or last page only if you read it.'));
  }
  if(title==='按顺序循环'||title==='倒推数字机'||title==='同一个空格'){
   fields(c,'zh',z=>z.replaceAll('候选数','备选的数').replaceAll('候选答案','备选答案').replaceAll('候选结果','要检查的数').replace('每一步都应是整数。倒推时遇到奇数取一半，可以排除这个候选。','每一步都要得到整数。倒着算时，若有一步要把奇数平分成两份，就换个数再试。'));
   fields(c,'en',z=>z.replace('Every step must give a whole number. If you need to halve an odd number when working back, rule out that candidate.','Each step must give a whole number. If you have to cut an odd number in half while working back, try a different answer.').replaceAll('Which candidate result','Which answer').replaceAll('each candidate number','each number you try'));
  }
  if(title==='翻日历'||title==='花绳穿珠'){
   fields(c,'en',z=>z.replace(/Strictly between (\d+) and (\d+), there are (\d+)\./g,'Leave out $1 and $2. There are $3 in between.'));
  }
  if(title==='数表寻踪'){
   fields(c,'en',z=>z.replace('Its entry in column','The number in column').replace('What is the difference between the largest and smallest recorded numbers?','Look at the numbers you wrote down. How much bigger is the largest than the smallest?'));
  }
  if(title==='赛跑名次')fields(c,'en',z=>z.replace(/How many orders satisfy clues (\d+) and (\d+) alone\?/g,'If you use only clues $1 and $2, how many orders fit?'));
  if(title==='来回报数')fields(c,'en',z=>z.replace('Number each entry as you say it.','Keep count of how many numbers you say.').replaceAll(/first (\d+) entries/g,'first $1 numbers you say').replace(/there are (\d+) entries/g,'you say $1 numbers'));
  const noun=({'两位数密码':'codes','彩珠编号':'strings of beads','车次与发车时间':'trains','两轮得分':'players'})[title];
  if(noun)fields(c,'en',z=>z.replaceAll('Among the matching entries,','Among the '+noun+' that fit both clues,').replaceAll('How many entries meet both clues?','How many '+noun+' fit both clues?').replace(/from (\d+) to (\d+) inclusive/g,'from $1 to $2, counting both $1 and $2'));
  return c;
 }
 return improveFinalBank;
})();



// Taiwan TST 2011, Stage 3, independent study 1, Q2.
// Run on the prepared bilingual record before dealOpenings. All keys are unchanged.
function improveMatrixDraft(c){
 if(c?.id!=='c41b0eb8110787b003')return c;
 const R=String.raw;
 const pair=(zh,en)=>({zh,en});
 const introduction=pair(
  R`记 $r_x$ 为含有元素 $x$ 的集合个数。每个 $x$ 都能与另一个元素配对。若只有一个集合含 $x$，它就必须包含所有元素。这样，另一个集合中的任意两个元素都被重复覆盖，矛盾。故 $r_x\ge 2$。`,
  R`Let $r_x$ count the sets containing $x$. Every $x$ can be paired with another element. If only one set contained $x$, that set would have to contain every element. Any pair in another set would then be covered twice. Thus $r_x\ge 2$.`
 );
 const matrix=pair(
  R`设 $M$ 是 $n\times n$ 实矩阵，行对应元素 $x$，列对应集合 $A_i$。当 $x\in A_i$ 时 $M_{xi}=1$，其余位置为 $0$。`,
  R`Let $M$ be the real $n\times n$ matrix whose rows represent elements $x$ and whose columns represent sets $A_i$. Set $M_{xi}=1$ if $x\in A_i$ and $M_{xi}=0$ otherwise.`
 );
 const notation=pair(
  R`令 $D$ 为对角矩阵，$D_{xx}=r_x-1$。记 $\mathbf{1}=(1,\ldots,1)^\top$ 为 $n$ 维全 $1$ 列向量，$J=\mathbf{1}\mathbf{1}^\top$，$I$ 为 $n$ 阶单位矩阵。`,
  R`Let $D$ be diagonal with $D_{xx}=r_x-1$. Write $\mathbf{1}=(1,\ldots,1)^\top$ for the column vector of $n$ ones. Put $J=\mathbf{1}\mathbf{1}^\top$ and let $I$ be the $n\times n$ identity matrix.`
 );
 const product=pair(
  R`矩阵元 $(MM^\top)_{xy}=\sum_{k=1}^n M_{xk}M_{yk}$ 统计同时含有 $x,y$ 的集合个数。当 $x=y$ 时，结果为 $r_x$。当 $x\ne y$ 时，由题设恰为 $1$。$J$ 的每个元素都是 $1$，所以 $MM^\top=D+J$。`,
  R`The entry $(MM^\top)_{xy}=\sum_{k=1}^n M_{xk}M_{yk}$ counts the sets containing both $x$ and $y$. It is $r_x$ if $x=y$ and exactly $1$ if $x\ne y$. Since every entry of $J$ is $1$, we have $MM^\top=D+J$.`
 );
 const quadratic=pair(
  R`对任意非零实列向量 $z=(z_x)_{x\in S}$，有 $z^\top Jz=(\mathbf{1}^\top z)^2$，故
$$z^\top(D+J)z=\sum_{x\in S}(r_x-1)z_x^2+\left(\sum_{x\in S}z_x\right)^2.$$
第一项严格为正，第二项非负。因此 $MM^\top$ 正定且可逆。又因 $M$ 是方阵，故 $M$ 也可逆。`,
  R`For any nonzero real column vector $z=(z_x)_{x\in S}$, we have $z^\top Jz=(\mathbf{1}^\top z)^2$. Thus
$$z^\top(D+J)z=\sum_{x\in S}(r_x-1)z_x^2+\left(\sum_{x\in S}z_x\right)^2.$$
The first term is positive and the second is nonnegative. Thus $MM^\top$ is positive definite and invertible. Since $M$ is square, it too is invertible.`
 );
 const vectors=pair(
  R`令 $w=D^{-1}\mathbf{1}$，$T=\mathbf{1}^\top w=\sum_{x\in S}w_x$。`,
  R`Let $w=D^{-1}\mathbf{1}$ and $T=\mathbf{1}^\top w=\sum_{x\in S}w_x$.`
 );
 const guess=pair(
  R`由 $Dw=\mathbf{1}$ 得 $(r_x-1)w_x=1$，即 $w_x=\dfrac{1}{r_x-1}>0$。因此 $T>0$。从 $D^{-1}$ 中减去 $ww^\top$ 的适当倍数，可以抵消 $J$ 带来的项。要验证的式子为
$$(D+J)^{-1}=D^{-1}-\frac{ww^\top}{1+T}.$$`,
  R`Since $Dw=\mathbf{1}$, we have $(r_x-1)w_x=1$, so $w_x=\dfrac{1}{r_x-1}>0$ and $T>0$. Subtracting a suitable multiple of $ww^\top$ from $D^{-1}$ cancels the contribution of $J$. The formula to verify is
$$(D+J)^{-1}=D^{-1}-\frac{ww^\top}{1+T}.$$`
 );
 const candidate=pair(
  R`记 $c=\dfrac{1}{1+T}$，$B=D^{-1}-cww^\top$。`,
  R`Put $c=\dfrac{1}{1+T}$ and $B=D^{-1}-cww^\top$.`
 );
 const verify=pair(
  R`由 $Dw=\mathbf{1}$ 及 $D^{-1}$ 的对称性，得 $\mathbf{1}^\top D^{-1}=w^\top$。因此 $JD^{-1}=\mathbf{1}w^\top$，$Jw=T\mathbf{1}$。展开乘积得
$$\begin{aligned}
(D+J)B&=I+JD^{-1}-c(Dw+Jw)w^\top\\
&=I+\bigl[1-c(1+T)\bigr]\mathbf{1}w^\top\\
&=I.
\end{aligned}$$
故 $B=(D+J)^{-1}$。`,
  R`We have $Dw=\mathbf{1}$. Since $D^{-1}$ is symmetric, $\mathbf{1}^\top D^{-1}=w^\top$. Hence $JD^{-1}=\mathbf{1}w^\top$ and $Jw=T\mathbf{1}$. Multiplication gives
$$\begin{aligned}
(D+J)B&=I+JD^{-1}-c(Dw+Jw)w^\top\\
&=I+\bigl[1-c(1+T)\bigr]\mathbf{1}w^\top\\
&=I.
\end{aligned}$$
Thus $B=(D+J)^{-1}$.`
 );
 const finish=pair(
  R`由于 $B=(MM^\top)^{-1}=(M^\top)^{-1}M^{-1}$，有 $M^\top BM=I$。记 $s_i=\sum_{x\in A_i}w_x$。矩阵 $M$ 的第 $i$ 列是 $A_i$ 的示性向量。对 $i\ne j$，比较第 $i$ 行第 $j$ 列，得
$$0=\sum_{x\in A_i\cap A_j}w_x-\frac{s_i s_j}{1+T}.$$
每个 $w_x>0$，且 $A_i,A_j$ 均非空，所以 $s_i,s_j>0$。于是
$$\sum_{x\in A_i\cap A_j}w_x=\frac{s_i s_j}{1+T}>0.$$
空集上的和为 $0$，故 $A_i\cap A_j\ne\varnothing$。`,
  R`Since $B=(MM^\top)^{-1}=(M^\top)^{-1}M^{-1}$, we have $M^\top BM=I$. Write $s_i=\sum_{x\in A_i}w_x$. Column $i$ of $M$ is the indicator vector of $A_i$. For $i\ne j$, the entry in row $i$ and column $j$ gives
$$0=\sum_{x\in A_i\cap A_j}w_x-\frac{s_i s_j}{1+T}.$$
The sets $A_i$ and $A_j$ are nonempty and every $w_x$ is positive, so $s_i,s_j>0$. Thus
$$\sum_{x\in A_i\cap A_j}w_x=\frac{s_i s_j}{1+T}>0.$$
An empty sum is zero, so $A_i\cap A_j\ne\varnothing$.`
 );
 const hint=pair(
  R`关联矩阵 $M$ 的两行内积统计什么？要研究两个集合的交，接下来应当比较两列。`,
  R`What does the dot product of two rows of the incidence matrix $M$ count? To study the intersection of two sets, turn next to the columns.`
 );
 const valid=[
  pair(R`把集合的示性向量作为列。先核对两行的内积，再检查由此得到的逆矩阵公式。`,R`Use the sets’ indicator vectors as columns. Check the row dot products, then verify the resulting inverse formula.`),
  pair(R`用关联矩阵先统计每对元素出现的次数，再用正权重计算两个集合交集上的和。`,R`Use an incidence matrix to count occurrences of each pair, then derive a positively weighted sum over the intersection of two sets.`)
 ];
 const dead=[
  [pair(R`行和列的个数相同，所以关联矩阵 $M$ 满足 $MM^\top=M^\top M$。`,R`The incidence matrix $M$ has equally many rows and columns, so $MM^\top=M^\top M$.`),
   pair(R`取 $A_1=\{1,2,3\}$，其余三个集合是 $\{1,4\},\{2,4\},\{3,4\}$。题设成立，但两个乘积的左上角分别为 $2$ 和 $3$。`,R`Take $A_1=\{1,2,3\}$ and the other sets to be $\{1,4\},\{2,4\},\{3,4\}$. The hypotheses hold, yet the top left entries of the two products are $2$ and $3$, respectively.`)],
  [pair(R`每对元素只出现一次，因此每个元素都恰好属于两个集合。`,R`Each pair occurs once, so each element belongs to exactly two sets.`),
   pair(R`在 $\{1,2,3\},\{1,4\},\{2,4\},\{3,4\}$ 中，每一对恰好出现一次，元素 $4$ 却出现了三次。`,R`In $\{1,2,3\},\{1,4\},\{2,4\},\{3,4\}$, each pair occurs once but $4$ occurs three times.`)],
  [pair(R`全 $1$ 矩阵 $J$ 没有零元素，所以可以先求 $J^{-1}$。`,R`The all-ones matrix $J$ has no zero entries, so start by finding $J^{-1}$.`),
   pair(R`$J$ 的各行相同，秩为 $1<n$，所以 $J$ 不可逆。`,R`The rows of $J$ are identical. Its rank is $1<n$, so it has no inverse.`)],
  [pair(R`关联矩阵 $M$ 的每一列都至少有两个 $1$，所以 $M^\top M$ 的对角元都等于 $2$。`,R`Every column of the incidence matrix $M$ has at least two ones, so every diagonal entry of $M^\top M$ equals $2$.`),
   pair(R`第 $i$ 个对角元是 $|A_i|$，它可以大于 $2$。例如 $\{1,2,3\},\{1,4\},\{2,4\},\{3,4\}$ 满足题设，第一个对角元是 $3$。`,R`The diagonal entry in position $i$ is $|A_i|$, which can exceed $2$. For example, $\{1,2,3\},\{1,4\},\{2,4\},\{3,4\}$ satisfy the hypotheses and the first diagonal entry is $3$.`)]
 ];
 const formulas=(...groups)=>groups.flatMap((rows,i)=>rows.map(expr=>(groups.length>1?'①②③'[i]+'　':'')+'$'+expr+'$'));
 const productOptions=formulas([R`MM^\top=D+J`,R`MM^\top=D+I`,R`MM^\top+I=D+J`,R`MM^\top=D+2J`,R`MM^\top-3I=D+J`]);
 const quadraticOptions=formulas([R`z^\top(D+J)z=a+b^2`,R`z^\top(D+J)z=2a+b^2`,R`z^\top(D+J)z=a+b^2+u`,R`z^\top(D+J)z+2=a+b^2`,R`z^\top(D+J)z=a+b^2-u`]);
 const inverseOptions=formulas(
  [R`w_x=\dfrac{1}{r_x-1}`,R`w_x=\dfrac{1}{r_x}`,R`w_x=\dfrac{1}{r_x+1}`,R`w_x=\dfrac{1}{2(r_x-1)}`,R`w_x=\dfrac{r_x}{r_x-1}`],
  [R`(D+J)^{-1}=D^{-1}-\dfrac{ww^\top}{1+T}`,R`(D+J)^{-1}=D^{-1}+\dfrac{ww^\top}{1+T}`,R`(D+J)^{-1}=D^{-1}-\dfrac{ww^\top}{2+T}`,R`(D+J)^{-1}=D^{-1}-\dfrac{ww^\top}{T}`,R`(D+J)^{-1}=D^{-1}-\dfrac{2ww^\top}{1+T}`]
 );
 const dw=[R`Dw=\mathbf{1}`,R`Dw=\mathbf{0}`,R`Dw=-\mathbf{1}`,R`Dw=2\mathbf{1}`,R`Dw=(1+T)\mathbf{1}`];
 const jd=[R`JD^{-1}=\mathbf{1}w^\top`,R`JD^{-1}=-\mathbf{1}w^\top`,R`JD^{-1}=2\mathbf{1}w^\top`,R`JD^{-1}=\mathbf{1}w^\top+I`,R`JD^{-1}=\mathbf{1}w^\top-J`];
 const jw=[R`Jw=T\mathbf{1}`,R`Jw=-T\mathbf{1}`,R`Jw=(T+1)\mathbf{1}`,R`Jw=(T-1)\mathbf{1}`,R`Jw=2T\mathbf{1}`];
 const xb=[R`X=I+[1-c(1+T)]U`,R`X=I+[1+c(1+T)]U`,R`X=I+(1-cT)U`,R`X=I+(1-c)U`,R`X=I+(1+cT)U`];
 const lastOptions=formulas([R`M^\top BM=I`,R`M^\top BM=J`,R`M^\top BM=I+J`,R`M^\top BM=2I`,R`M^\top BM=-I`]);
 for(const [i,item]of c.open.valid.entries())Object.assign(item,valid[i]);
 for(const [i,item]of c.open.dead.entries()){
  Object.assign(item,dead[i][0]);Object.assign(item.why,dead[i][1])
 }
 for(const lang of ['zh','en']){
  const view=c[lang],zh=lang==='zh',say=(u,v)=>zh?u:v;
  const join=(...items)=>items.map(a=>typeof a==='string'?a:a[lang]).join('\n');
  view.hint=hint[lang];
  view.derivation=[introduction,matrix,notation,product,quadratic,vectors,guess,candidate,verify,finish].map(p=>p[lang]).join('\n\n');
  for(const route of view.routes){
   const check=route.mode==='check',steps=route.steps;
   route.title=check?say('校对关联矩阵的推导','Check the matrix argument'):say('从行内积到集合的交','From row products to intersections');
   const draft=(choices,...ids)=>say('草稿中的等式有误。','The following draft is incorrect.')+'\n'+ids.map(i=>choices[i]).join('\n');
   const pick=check?say('选出一条正确的等式来改正草稿。','Choose one correct equation to fix the draft.'):say('选出一条成立的等式。','Choose a valid equation.');
   const set=(i,ask,why,options,setup)=>{
    const step=steps[i];step.ask=ask;step.why=why;step.options=options.slice();if(setup)step.setup=setup
   };
   set(0,join(introduction,matrix,notation,check?draft(productOptions,2):say('分别计算同一行和不同行的内积。','Compare the dot product of a row with itself to that of two different rows.'),pick),
    product[lang],productOptions);
   const premise=say(
    R`取任意非零实列向量 $z=(z_x)_{x\in S}$。记 $a=\sum_{x\in S}(r_x-1)z_x^2$，$b=\sum_{x\in S}z_x$，$u=\sum_{x\in S}z_x^2$。`,
    R`For an arbitrary nonzero real column vector $z=(z_x)_{x\in S}$, put $a=\sum_{x\in S}(r_x-1)z_x^2$, $b=\sum_{x\in S}z_x$ and $u=\sum_{x\in S}z_x^2$.`);
   set(1,join(premise,check?draft(quadraticOptions,3):say('如何验证正定性？','How can we prove positive definiteness?'),pick),
    quadratic[lang],quadraticOptions,join(notation,product));
   set(2,join(vectors,check?draft(inverseOptions,4,6):say(R`① 写出分量 $w_x$。② 求 $(D+J)^{-1}$。`,R`① Find the entry $w_x$. ② Find $(D+J)^{-1}$.`),pick),
    join(vectors,guess),inverseOptions,join(notation,quadratic));
   const setup=join(notation,vectors,guess);
   if(check){
    const options=formulas(dw,jd,jw);
    set(3,join(candidate,draft(options,1,7,13),pick),join(verify,finish),options,setup);
   }else{
    const symbols=say(R`令 $U=\mathbf{1}w^\top$，$X=(D+J)B$。已知 $Jw=T\mathbf{1}$。`,R`Let $U=\mathbf{1}w^\top$ and $X=(D+J)B$. We know that $Jw=T\mathbf{1}$.`);
    set(3,join(candidate,symbols,say(R`① 计算 $Dw$。② 计算 $JD^{-1}$。③ 展开 $X$。`,R`① Compute $Dw$. ② Compute $JD^{-1}$. ③ Expand $X$.`),pick),verify[lang],formulas(dw,jd,xb),setup);
    set(4,join(say(R`已知 $M$ 可逆，且 $B=(MM^\top)^{-1}$。怎样把行内积的结论用到两个不同的列上？`,R`The matrix $M$ is invertible and $B=(MM^\top)^{-1}$. How can we use the row information to compare distinct columns?`),pick),finish[lang],lastOptions,join(matrix,vectors,candidate,verify));
   }
  }
 }
 return c
}

// A few historical conversions split a display across the blank and its choices.
// Keep all existing correct indices, distractor positions and saved answers.
function repairDisplayCards(c){
 if(c.id==='7c3ccb84b084d3a844'||c.id==='fe9b1e0c9e36968990'){
   const clean=t=>c.id==='7c3ccb84b084d3a844'?t.replaceAll('4^6665^666','4^{666}·5^{666}').replaceAll('4^v5^c','4^v·5^c'):
     t.replaceAll('a_i,j₀','a_{i,j₀}').replaceAll('a_i₀,j','a_{i₀,j}').replace(/\ba_ij\b/g,'a_{ij}');
   const fix=o=>{for(const k in o)if(typeof o[k]==='string')o[k]=clean(o[k]);else if(o[k]&&typeof o[k]==='object')fix(o[k])};
   fix(c.zh);fix(c.en);fix(c.open)
 }
 if(c.id==='3622cf6791797da31b')for(const lang of ['zh','en'])c[lang].text=c[lang].text.replace('____',()=>'$\\underline{\\qquad}$');
 if(c.id==='ee8c42690917fa8498'){
   const formula=c.zh.text.match(/\$\$[\s\S]+?\$\$/)?.[0];
   if(formula){
     c.zh.text='设 $a,b,c$ 为正实数。证明\n'+formula+'\n等号何时成立？';
     c.en.text='Let $a,b,c$ be positive real numbers. Prove that\n'+formula+'\nWhen does equality hold?'
   }
 }
 if(c.id!=='62259085b7f374c62d')return;
 const R=String.raw;
 function fix(s){
    return s.split(/(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\\\n])+\$)/g).map((piece,i)=>{
     if(i%2)return piece;
     return piece.replace(/\bt_9\^256\/4\^255|4\^255\/r\^256|r\^256\/4\^255|1\/4\^255|t_\([ij][+−-]1\)²\/4|t_j²\/4|t²\/4|x_j\/x_10/g,term=>{
       const [a,b]=term.split('/');
       return '$\\frac{'+PlainFormula.convert(a)+'}{'+PlainFormula.convert(b)+'}$'
     })
    }).join('')
 }
 for(const lang of ['zh','en']){
   const zh=lang==='zh',v=c[lang];
   v.derivation=fix(v.derivation);
   for(const route of v.routes){
     const check=route.mode==='check',s=route.steps[check?0:1];
     const pre=zh?R`将十个数按 $1\le x_1<\cdots <x_{10}\le M$ 排列。假设不存在符合要求的三元组，则对于每个 $i<j<k$，以 $x_i,x_j,x_k$ 为系数的二次方程都有实根。`:
     R`Write the ten numbers as $1\le x_1<\cdots <x_{10}\le M$. If no triple works, then for every $i<j<k$ the quadratic with coefficients $x_i,x_j,x_k$ has a real root.`;
     s.ask=pre+'\n'+(check?(zh?R`草稿把判别式条件写成了 $x_j^2+1\le4x_ix_k$。请改正下面的空格。`:
     R`The draft gives $x_j^2+1\le4x_ix_k$. Correct the discriminant condition.`)+'\n'+(zh?'【1】':'[1]')+' $4x_ix_k$':
     (zh?'判别式条件给出哪条不等式？':'What inequality follows from the discriminant?'));
     if(!check){
       s.options=s.options.map(o=>'$x_{j}^{2}'+PlainFormula.convert(o)+'$')
     }
     s.why=zh?R`存在实根意味着判别式非负。因此 $x_j^2-4x_ix_k\ge0$，即 $x_j^2\ge4x_ix_k$。`:
     R`A real root requires a nonnegative discriminant, so $x_j^2-4x_ix_k\ge0$, or $x_j^2\ge4x_ix_k$.`;
     for(const step of route.steps){
       for(const k of ['ask','setup','why'])if(step[k])step[k]=fix(step[k]);
       step.options=step.options.map(fix)
     }
   }
 }
}

