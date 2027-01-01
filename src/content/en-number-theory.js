// Number theory, proof cards only. English statements and literal corrections keyed by public card ID.
const ntEnglishStatements={
  "73e849f05493678ef4":"Find a real number $r$ such that for every positive integer $n$, the absolute difference between $\\lceil r^n\\rceil$ and the nearest perfect square is $2$. Here $\\lceil x\\rceil$ is the least integer greater than or equal to $x$.",
  "d1a38b5c8240c5617f":"For a positive integer $n$, take the 200th digit after the decimal point in each of $\\sqrt{n}$, $\\sqrt{n+1}$, $\\sqrt{n+2}$, …, $\\sqrt{n+999}$. Is there an $n$ for which each decimal digit occurs exactly 100 times among these 1000 digits?",
  "28d3d06745bbc543db":"Find all positive composite integers $n$ such that for every pair of integers $a>1,b>1$ with $ab=n$, we have $$(a+b)^2\\mid a^{n-1}+b^{n-1}.$$",
  "1c0152ba754e65af8f":"For each positive integer $n$, let $P(n)$ be the product of its decimal digits. Starting from any positive integer $m$, set $a_1=m$ and $a_{k+1}=a_k+P(a_k)$. Is there a choice of $m$ for which this sequence is unbounded?",
  "239545a9174c8d74e7":"Find all functions f from the positive integers to the real numbers satisfying both conditions.\n(i) f(n+1) ≥ f(n) for every positive integer n.\n(ii) f(mn) = f(m)f(n) for all coprime positive integers m and n.",
  "6d28709875faf9934e":"Find all nonnegative integer solutions of the equation $$x^2 + y^2 + xy(x - y) = 17.$$",
  "233d456579ac4b0d28":"Find the greatest positive integer n such that the sum of the fourth powers of any n primes greater than 10 is divisible by n.",
  "a2cc2aad6870297da6":"How many distinct residue classes modulo $2^n$ contain a perfect square? Include the zero residue class.",
  "db687a53ccc5c36b43":"Prove that no four-digit decimal number of the form $\\overline{xyxy}$ is a perfect cube, where $x$ and $y$ are digits and $x\\ne0$. Find the smallest integer base $b>1$ in which there is a four-digit perfect cube of the form $\\overline{xyxy}$.",
  "89b92a983679f9e550":"Let P be a polynomial with positive integer coefficients. Set a_0=0 and a_n=P(a_(n−1)) for n≥1. Prove that gcd(a_m,a_k)=a_d for all positive integers m,k with gcd(m,k)=d.",
  "0f124d3f4429a60127":"A positive integer n has three proper positive divisors d₁,d₂,d₃ such that d₁+d₂+d₃≥n and none of the three divides either of the others. Prove that 30 divides n.",
  "4450f72eb57abb978f":"The decimal representation of an integer has at least ten digits. It uses exactly two distinct digits, and no two adjacent digits are the same. What is the highest power of $2$ that divides at least one such integer?",
  "290e7ed09dded9f08e":"Let $n$ be a positive integer. Prove that there exist $n$ integers whose sum is $0$ and whose product is $n$ if and only if $n$ is divisible by $4$.",
  "1b34ff128d421950fc":"Do there exist decimal digits $a,b$ with $a\\ne0$ such that $\\overline{abbabbaabaab}$ is the square of a positive integer?",
  "8a6625c0bd202030ba":"For each positive integer $n$ and each odd integer $k>1$, find the largest nonnegative integer $N$ such that $2^N$ divides $k^n-1$.",
  "0fff846b9536a4de9b":"To test whether a positive integer is divisible by $19$, remove the units digit and add twice that digit to the remaining number. Repeat until the result is less than $20$. The original number is divisible by $19$ if and only if the final result is $19$.\n- Starting with $67944$, we get $6794+8=6802$, $680+4=684$, $68+8=76$, $7+12=19$.\n- Starting with $44976$, we get $4497+12=4509$, $450+18=468$, $46+16=62$, $6+4=10$.\nFind a similar test for divisibility of a positive integer by $29$ and prove that it works.",
  "4dea1ae91e86daee9a":"Initially, 1 and 2 are written on a board. In each move, choose two numbers m and n already on the board, possibly with m=n, and write down mn+m+n. Can 2008 appear after finitely many moves?",
  "ff5c5f764572cfdd96":"In each case, do there exist integers $a$ and $b$ with the stated property? (a) The equation $x^2 + ax + b = 0$ has no real root, while $[x^2] + ax + b = 0$ has a real root. (b) The equation $x^2 + 2ax + b = 0$ has no real root, while $[x^2] + 2ax + b = 0$ has a real root.",
  "e272134d934511bb6f":"A positive integer $n$ is called perfect if the sum of its positive divisors is $2n$. Prove that every odd perfect number has at least three distinct prime factors.",
  "48bc8a572926ff4603":"For a positive integer $n$, let $S(n)$ be the sum of its decimal digits and put $f(n)=n+S(n)$. (1) Is there a positive integer $n$ with $f(n)=1980$? (2) Show that, for every positive integer $m$, there is a positive integer $n$ with $f(n)=m$ or $f(n)=m+1$.",
  "3d6e33be380d764837":"Let x and y be positive integers such that 360x is a perfect square and 360y is a perfect cube. (a) Find the least possible value of x and the least possible value of y. (b) Find the least possible value of x+y if xy is also a perfect cube.",
  "26c01e6d9ce9ebf337":"A polynomial p(x) with integer coefficients takes the value 1 at more than three distinct integers. Prove that p(x) never takes the value −1 at an integer.",
  "e1f4a18a209a28e76a":"A positive integer $N$ is written on the board in decimal notation. As long as it has at least two digits, remove its units digit $c$ and replace the remaining number $m$ by $|m-3c|$. For example, starting with $1204$ gives $120-3\\cdot4=108$ after one step. Find all starting values $N$ for which this process ends at $0$.",
  "f206612ee23c537c8f":"A pupil receives 17 marks in a week. Each mark is 2, 3, 4 or 5, and the mean of the 17 marks is an integer. Prove that at least one of the four possible marks occurs at most twice. A mark that never occurs is counted as occurring zero times.",
  "a809845307da852b58":"Prove that the tens digit of every positive integer power of $3$ is even. For example, the tens digit of $3^6=729$ is $2$.",
  "ea7d7abe80c1ff02ec":"Replace the stars in *+*+*+*+*+*+*+*=** with distinct digits to make the equality true. The two stars on the right give the tens and units digits of a two-digit number, in that order.",
  "45e5fbb73e2a436beb":"Let a,b,c be integers. Prove that 7 divides a²+b²+c² if and only if 7 divides a⁴+b⁴+c⁴.",
  "3ed4073e6afc7cb571":"Let $k,n$ be natural numbers with $k\\le n$. (a) If $k$ and $n$ are coprime, is $\\binom{n}{k}$ necessarily divisible by $n$? (b) If $\\binom{n}{k}$ is divisible by $n$, are $k$ and $n$ necessarily coprime? Here $\\binom{n}{k}$ is the number of ways to choose $k$ elements from a set of $n$ elements.",
  "63bd34af268708b2f5":"Let $a$ and $b$ be positive integers such that $a + b + 1$ is a prime factor of $4ab - 1$. Prove that $a = b$.",
  "535ef5075cbbdf1384":"Prove that for every natural number $n$, the number $n^2-n+36$ is divisible by neither **(a)** $165$ nor **(b)** $169$.",
  "577830a2e6146cb154":"For a fixed positive integer $m$, consider positive integers $n$ such that $kn$ is a perfect $k$th power for every integer $k=2,\\ldots,m$. Thus $2n$ must be a perfect square, $3n$ a perfect cube, and so on up to $mn$. Find the greatest $m$ for which such an $n$ exists.",
  "9db02d09012f011f3a":"Prove that for every positive integer $n$ there exists a subset $A$ of $\\{1,2,\\cdots,2^n\\}$ with $n$ elements such that, for any two distinct nonempty subsets of $A$, neither of their element sums divides the other.",
  "8553e0ae5deb3d78ef":"Call a positive integer $N$ good if its decimal representation can be split into at least $5$ blocks, each containing at least one nonzero digit, with the following property. Read the blocks as positive integers, ignoring leading zeros. These integers can be divided into two groups, each of which can be ordered to form a geometric progression. Groups of one or two terms also count.\nFor example, $20240327$ is good. The split $2\\mid02\\mid403\\mid2\\mid7$ gives the two progressions $(2,2,2)$ and $(7,403)$.\nLet $a>1$ and $m>2$ be integers such that $p=1+a+a^2+\\dots+a^m$ is prime. Prove that $\\frac{10^{p-1}-1}{p}$ is good.",
  "52486e2c48a00c8c94":"Suppose an integer $n>1$ divides $2^{\\varphi(n)}+3^{\\varphi(n)}+\\cdots+n^{\\varphi(n)}$. Let $p_1,p_2,\\ldots,p_k$ be all the distinct prime factors of $n$. Prove that $\\frac1{p_1}+\\frac1{p_2}+\\cdots+\\frac1{p_k}+\\frac1{p_1p_2\\cdots p_k}$ is an integer. Here $\\varphi(n)$ counts the positive integers at most $n$ that are coprime to $n$."
};
const ntEnglishPhrases={
  "b191d44d7e97f44340":[[", floor(x²)floor(y²) are perfect squares, then",", and the product floor(x²)floor(y²) is a perfect square, then"],["if x,y≥1, and ","if x,y≥1, "],["Inductive proof for all j≥0,","Prove by induction that for all j≥0,"]],
  "fd2550a7f21cbf0026":[["Condition statement 2 the multiplicative order of p modulo p−1:","The hypothesis implies that the multiplicative order of 2 modulo p is p−1."]],
  "6d9b26f8c3d38e096f":[["by layering the count of multiples of p^j dividing i","by counting, for each j≥1, the integers i from 1 to d divisible by p^j,"]],
  "ff6da564bfc7af3cb2":[["standard baseline is linearly independent","The standard basis vectors are linearly independent"],["The vector e,Se,…,S^{n−1}e is exactly n standard basis vectors","The vectors e,Se,…,S^{n−1}e are precisely the n standard basis vectors"]],
  "4581703c748efe4de5":[["$6q-5$ does not divide 3, hence is coprime with 9","$6q-5$ is not divisible by 3 and is therefore coprime to 9"]],
  "d49a7a5cd3abc125e2":[["For each nonempty subset of divisors of the number $n$","For each nonempty subset of the positive divisors of $n$"],["Prove that we have not written any number more than once.","Prove that all the numbers written on the board are distinct."]],
  "46a48e75323263bdb3":[["k some term is divisible by k","k at least one term is divisible by k"]],
  "a6e04977ea6c4e708b":[["every N consecutive terms contain a term","every block of N consecutive terms contains at least one term"]],
  "8795dcd9eff7dba7b5":[["$c$ is relatively prime either to $a$ or $b$","$c$ is coprime to at least one of $a$ and $b$"],["there are an infinity of positive integer triples","there are infinitely many positive integer triples"]],
  "2783827c7b785ff7b9":[["Prove that either\n- ","Prove that at least one of the following holds.\n- "],[", or\n- ",".\n- "]],
  "be9f6b37ef9fdf82a4":[["form an increasing sequence from left to right","form a nondecreasing sequence from left to right"],["for all $i$.","for all $i=1,\\ldots,n-1$."]],
  "d5e7e3cbbef0fa71af":[["Find all such positive integers $n$ such that","Find all positive integers $n$ such that"]],
  "2ae361ee24424634ef":[["e and the difference with two odd numbers is 1/3/5, and is not divisible by 3/5, hence they are coprime, two odds are coprime.","The absolute differences between e and the two odd numbers belong to {1,3,5}. Since neither 3 nor 5 divides e, both odd numbers are coprime to e. The two odd numbers are also coprime to each other."],["e and the differences between the two odd numbers are 1/3/5, and are not divisible by 3/5, so they are all coprime, and the two odds are also coprime.","The absolute differences between e and the two odd numbers belong to {1,3,5}. Since neither 3 nor 5 divides e, both odd numbers are coprime to e. The two odd numbers are also coprime to each other."],["and no two are coprime, hence f>=F","so the three cannot be pairwise coprime, hence f>=F"]],
  "ec2d6fdae361b438de":[["one of them is coprime with any of the other two","at least one of them is coprime to each of the other two"]],
  "e13de2dabe3eba142a":[["The final integer R=∑c_j10^j satisfies","Assume that 10^m−1 divides N. The final integer R=∑c_j10^j satisfies"]],
  "f71cc80800b5ec50b3":[["so they do not change whether p divides; n/2 is even, and it preserves the parity of a.","so p divides a if and only if it divides n/2−a. Since n/2 is even, a and n/2−a have the same parity."]],
  "6c81c074d54eb7cdc2":[["4995 does not divide 10","4995 is not divisible by 10"],["inserting three $0$ between","inserting three zeros between"]],
  "c84d5d1337b2bac492":[["127 does not divide 2, 3, 5, 7, 11","None of 2, 3, 5, 7, 11 divides 127"],["$$ divides out $p$ to get $$","$$ Divide both sides by $p$ to get $$"]],
  "4df2400a541491aabe":[["the numerator is exactly divisible by n+N","divisibility forces the numerator to equal n+N"],["the numerator divides exactly to n+N","divisibility forces the numerator to equal n+N"],["(containing n1)","(including n=1)"]],
  "c3fd247c6396b99bc6":[["there exists two strictly increasing sequences","there exist two strictly increasing sequences"],["for every natural $n$","for every positive integer $n$"]],
  "5ffe05d0a58ca38bb6":[["every number written is not less than $2$","every number written is an integer at least $2$"]],
  "b4d9217be03e84277d":[["Does there exist $102$ consecutive","Do there exist $102$ consecutive"]],
  "1c66b4e6ac93592239":[["Since P contains a+1 through a+k, these k consecutive integers, each not exceeding k, are divisible by P.","The product P contains the k consecutive integers a+1 through a+k as factors. Thus every prime at most k divides P."],["The following let b>a.","Now suppose b>a."]],
  "e11e2c1dbb0cd68197":[["Does there exist a positive integer $a,b,c$","Do there exist positive integers $a,b,c$"]],
  "31d1fa195a092c2092":[["Let $d$ be the multiplicative order of the odd prime $p$ modulo $d\\mid p-1$. $p-1=dt$, denote","Let $d$ be the multiplicative order of 2 modulo the odd prime $p$. Since $d\\mid p-1$, write $p-1=dt$. Factor"],["$$. Factor $p$ modulo $t$, and $1\\le t\\le p-1$, not divisible by $p$.","$$ The second factor is congruent to $t$ modulo $p$. Since $1\\le t\\le p-1$, this factor is not divisible by $p$."],["$p$ divides but does not divide $p^2$, contradicting the above lemma.","is divisible by $p$ but not by $p^2$, contradicting the lemma."],["again contradiction","again a contradiction"]],
  "bc34bb851c26c9d15b":[["x,y divides 6","Both x and y are divisible by 6"],["x,y are all divisible by 6","Both x and y are divisible by 6"],["gcd(u,v) is neither even nor not divisible by 3, must be 5","gcd(u,v) is neither even nor divisible by 3, so it must be 5"]],
  "eee7cf57e788bf5c6b":[["Find one positive integer $k$","Find at least one positive integer $k$"],["infinitely many such $k$.","infinitely many such $k$, allowing $a,b,c$ to depend on $k$."]],
  "dc75c43d0ac87b6747":[["Prove that\n- ","Prove that at least one of the following holds.\n- "],["; or\n- ",".\n- "]],
  "98551b8ef164e20e07":[["Determine all integers $k$ for which there exists $f:","Let $\\mathbb N$ denote the set of positive integers. Determine all integers $k$ for which there exists a function $f:"]],
  "a101f2312eec46e807":[["the required prefix sum $1,3,6$ is also divisible by $6$","the required prefix sums $1,3,6$ all divide $6$"]],
  "9f7768fb53a22350bf":[["if one of the numbers $a$, $a^2$ or $a^3$ is rational","if at least one of $a$, $a^2$ and $a^3$ is rational"]],
  "38a1ca8611d01f4dab":[["the largest integer that is certain to divide","the largest positive integer that is certain to divide"]],
  "c6a8aea4082f76e6ea":[["If p divides u, from u divides p^23-q^23 we get p divides q^23, contradicting that p and q are distinct primes.","Suppose p divides u. Since u divides p^23-q^23, it follows that p divides q^23. This is impossible because p and q are distinct primes."]],
  "c496701cb651c78118":[["The remaining set is p∣S.","It remains to consider the case p∣S."],["the sum of all strictly less than q primes","the sum of all primes strictly less than q"],["then p,q is given by distinct primes pq∣T","then, since p and q are distinct primes, pq∣T"]],
  "75918bbc0c113d596e":[["You do not have to write down the number! In fact, please don't!","You need not write down the number."]],
  "ee66dcef5c7acea171":[["994x+993y also divides M","994x+993y is also divisible by M"]],
  "7cb44285511a993b20":[["equal to average weight","equal to the average weight"]],
  "564e0d555f7ad96732":[["Under the original condition take m=c,n=1, we get c²+c divides c f(c)+1.","Taking m=c and n=1 in the given condition shows that c²+c divides c f(c)+1."]],
  "75f55abb2b2f3061e3":[["of a natural number $n$. Find all natural $n$","of a positive integer $n$. Find all positive integers $n$"]],
  "2b134221a0eca417bb":[["so it does not divide 16; also $t<16$, so 16 does not divide $t$.","so $t$ does not divide 16. Since $t<16$, we also know that 16 does not divide $t$."]],
  "8093be610297c2c9c6":[["the reverse of M=215 is odd","the reversed number M=215 is odd"]],
  "34f4b71c6dfc931f8c":[["write $a^{-1}$ for the inverse of $a$ modulo $p$","and an integer $a$ not divisible by $p$, let $a^{-1}$ denote the multiplicative inverse of $a$ modulo $p$"]],
  "35221abd933bae2caa":[["the sum of all digits is nm","the sum of all n numbers is nm"]],
  "f77f12a13db7b16206":[["a positive integer $n$. Evaluate","a positive integer $n$. For example, $S(327)=3+2+7=12$. Evaluate"]],
  "98731aeecb4189142f":[["For $n\\in\\mathbb N$, consider","Let $\\mathbb N$ denote the set of nonnegative integers. For $n\\in\\mathbb N$, consider"]],
  "5a57ea830d21e2f725":[["A positive number is divisible by its positive multiples, and such multiples are at most equal to the number itself, so","A positive multiple of a positive integer cannot be smaller than that integer. The upper bound therefore forces"]],
  "596702a4e73112bd74":[["1-1/(6n)$.","1-1/(6n)$, where $\\{x\\}$ denotes the fractional part of $x$."]],
  "d131eb89471bbb0e10":[["b) Prove that there exist infinitely many magic numbers.","b) Prove that for each natural number n there is a magic number with at least n digits."]],
  "47e5a5a3fca405488d":[["(c) 1 is a digit of $N$.","(c) At least one digit of $N$ is 1."]],
  "c25064ec8194befbd3":[["prove that three numbers $A$","prove that three positive integers $A$"]],
  "d6c8a8c09df05049b0":[["q does not divide p.","q is not divisible by p."],["the number is not divisible by 3, hence the exponent","The factor in parentheses is not divisible by 3, hence the exponent"]],
  "1e8b98779bb14fa68d":[["there does not exist a prime $p,q$","there are no primes $p,q$"]],
  "78251c3d2d52757990":[["The condition d² divides 3(m−n) is equivalent to d divides 3(a−b).","Cancelling d in the divisibility condition d² | 3(m−n) gives the equivalent condition d | 3(a−b)."]],
  "e1b3a8b90f1dec5f8d":[["contradicting the assumption that n is not divisible by any integer","contradicting the assumption that d never divides F(n) for an integer n"]],
  "99d382fc1bb94b9149":[["there exists an integer $a,b$","there exist integers $a,b$"],["-x_n.$$. Prove","-x_n.$$ Prove"]],
  "07fe2fa28e9095e9f5":[["the smallest integer that becomes one fifth of itself","the smallest positive integer that becomes one fifth of itself"]],
  "dab81b4c8d03a8ebab":[["Another p does not divide 3","Also, p is not divisible by 3"]],
  "8beaab7e7f5de2f233":[["the highest power of n that divides 2","the highest power of 2 that can divide n"]],
  "7dd347b3c5abb35ed0":[["designate the center as a number that is divisible by the other two","choose a center so that each of the other two numbers is a divisor or a multiple of it"],["designate the center number that is divisible by the other two","choose a center so that each of the other two numbers is a divisor or a multiple of it"],["centered at the median y,","If the center is the middle number y,"]],
  "97010d187b9053d8d1":[["For example, $a_5=0$ and $a_{20}=2$.","For example, the binary representations of $5$ and $20$ are $101$ and $10100$, so $a_5=0$ and $a_{20}=2$."]],
  "0b6d350ac5be79d5e1":[["Starting with a number, repeatedly add the squares of its digits.","Start with a number and repeatedly replace it by the sum of the squares of its digits."]],
  "c6279ca26216cb571c":[["The change in digit sum at this step is","The change in the sum of all the numbers at this step is"],["Let the product of the number of plates 2025 be P.","Let P be the product of the 2025 numbers on the board."],["the total sum of all digits is at most 2025P","the sum of all the numbers on the board is at most 2025P"]],
  "9cacd4f51246037260":[["there is one which is coprime with each of the other integers","at least one integer is coprime to each of the others"]],
  "91d142d9becc98a97e":[["A positive integer coefficient polynomial","A polynomial with integer coefficients"]],
  "7ff8162c9da5120d5d":[["then prime p does not divide 3","then the prime p is not divisible by 3"]],
  "b540068838f39e4701":[["Negative integers are also classified as odd or even.","Nonpositive integers are also classified as odd or even."]],
  "5400341f10a28ad240":[["noninteger numbers","nonintegers"]],
  "afa11495844170821a":[["Does there exist an integer $x,y$","Do there exist integers $x,y$"]],
  "9e5e7b581850a901f2":[["Find all tuples of positive integers","Find all triples of positive integers"],["= (k! + k).$$","= (k! + k).$$ Here $k!=1\\cdot2\\cdot3\\cdots k$ for every positive integer $k$."]],
  "b569e7014904ac9d04":[["Positive integer $n$ satisfies the equation","Suppose that for an integer $n$ the equation"]],
  "b156398b96955c843a":[["b divides ad, hence b divides d; similarly d divides b.","b divides ad, so gcd(a,b)=1 implies that b divides d. Similarly, d divides b."],["two coprime fractions","two reduced fractions"]],
  "43efaf816ec5bfa6fe":[["indeed divides $p+n$","which is indeed divisible by $p+n$"],["there exists $p+n=p^2$","we have $p+n=p^2$"]],
  "100ff9ea751d65d807":[["There are $11$ positive integers arranged in a circle.","There are $11$ integers arranged in a circle."]],
  "960f924964cd2116ec":[["positive integer $a,b,c,d$ satisfying","Let $a,b,c,d$ be integers satisfying"],["1.$$ prove","1.$$ Prove"]],
  "0cd897a9b25333d7ef":[["Any prime p>4 is odd and does not divide 3","Every prime p>4 is odd and is not divisible by 3"],["By the preceding relations and the preceding relations,","Combining these results,"]],
  "003a20907f0378a7cf":[["Is 2 $M$ necessarily divisible by $24$?","2. Is $M$ necessarily divisible by $24$?"],["a) divides 12.","a) M is always divisible by 12."],["b) does not always divide 24.","b) M need not be divisible by 24."]],
  "1217db44330ccedd93":[["there exists an irrational number $\\alpha,\\beta$","there exist irrational numbers $\\alpha,\\beta$"],["(a) prove","(a) Prove"],["(b) prove","(b) Prove"]],
  "89ec76cf326435b3ea":[["Then Bob finds a $N$ satisfying the condition","Then Bob chooses an $N$ satisfying the condition"],["such that Alice guarantees that she can guess $N$","for which Alice can always determine $N$"]],
  "884fcdc6d61b2bfd9d":[["(the empty product is taken according to 1)","(the empty product is 1)"]],
  "d134d58027f2b0ed3f":[["then each m,n is a nonzero square modulo 3","then both m and n are nonzero squares modulo 3"]],
  "5da0ca4d8931111657":[["right-hand p-order","p-adic valuation of the right-hand side"],["right-hand p order","p-adic valuation of the right-hand side"],["c and 2t have the same 2 order","c and 2t have the same 2-adic valuation"],["the order of c+2t on 2","the 2-adic valuation of c+2t"]]
};

// Wording alone. Preserve every slot, draw, decision key, route and formula option.
// No persistent state, network or database access. Match only the packed game's public IDs.
function improveNTEnglish(c,m){
  if(m?.group!=='proof'||m?.sub!=='N'||!c?.en||!c.zh)return c;
  const id=c.id||m.id;
  if(id==='44aef4f8ea3e2b5202')return ntTstDigitIteration(c);
  if(id==='d782fe33b59d3372be')return ntTstFactorial(c);
  const manual=ntEnglishPhrases[id];
  const edit=(v,z,gate=false)=>{
    if(typeof v!=='string'||!/[a-z]{2}/i.test(v))return v;
    if(manual)for(const [from,to] of manual)if(v.includes(from)&&(!to.includes(from)||!v.includes(to)))v=v.split(from).join(to);
    if(gate&&id==='ff6da564bfc7af3cb2'&&v.startsWith('m=1, that is,')&&z?.includes('因而整除')){
      v='The polynomial q divides x^n−1 and hence (1+x)^t. Its only possible irreducible factor is x+1, contrary to q(1)≠0. Thus '+v;
    }
    if(gate&&id==='2ae361ee24424634ef'&&v.includes('1. f6')&&z?.includes('两奇数之差')){
      v=v.replace('1. f6','1. Choose the even number e divisible by neither 3 nor 5. Its differences from the two odd numbers have absolute value 1, 3 or 5. Both are coprime to e and to each other. Thus f6');
    }
    if(/\b(?:is|be|has|are)\b/.test(v)&&v.includes(',')&&!/\b(?:of|each)\s+\$?[a-z](?:_\d+)?,[a-z]/i.test(v)){
      v=v.replace(/(^|[\s:;])(\$?[a-z](?:_\d+)?(?:,[a-z](?:_\d+)?)+\$?) (is|be|must be|are) an? ((?:(?:positive|negative|fixed|arbitrary|non-negative|nonnegative|nonzero|non-zero|odd|even|real|rational|natural|coprime|distinct|different) ){0,4})(integer|number|prime|digit)\b(?! (?:factor|divisor|power|sum|product|coefficient|solution|sequence|root|multiple|pair|tuple|polynomial))/gi,
        (_,prefix,vars,verb,qualifier,noun)=>prefix+vars+' '+(verb==='is'?'are':verb)+' '+qualifier+noun+'s')
        .replace(/(^|[\s:;])(\$?[a-z](?:_\d+)?(?:,[a-z](?:_\d+)?)+\$?) is (coprime|relatively prime|odd|even|both)\b/gi,'$1$2 are $3')
        .replace(/(^|[\s:;])(\$?[a-z](?:_\d+)?(?:,[a-z](?:_\d+)?)+\$?) has (opposite parity|the same parity|the same remainder)\b/gi,'$1$2 have $3');
    }
    if(/there exist/i.test(v)){
      v=v.replace(/\b([Dd])oes there exist (two|three|four|(?:distinct |coprime )?(?:positive |negative )?integers)\b/g,'$1o there exist $2')
        .replace(/\bthere exists (infinitely many|two strictly increasing sequences)\b/g,'there exist $1');
    }
    if(/theorem|identity|lemma|postulate/i.test(v)){
      v=v.replace(/\b(Euler|Wilson|Zsigmondy|Legendre|Dirichlet|Bertrand|Bézout|Bezout|Fermat|Lagrange|Kummer) (theorem|identity|lemma|postulate|little theorem)\b/gi,"$1's $2");
      if(z?.includes('费马小定理'))v=v.replace(/\bFermat's theorem\b/g,"Fermat's little theorem");
    }
    if(v.includes('relations'))v=v.replace(/\b([Tt])he (?:preceding|previous) relations and the (?:preceding|previous) relations\b/g,'$1he preceding relations');
    return v.replace(/\bReversely,/g,'Conversely,');
  };
  const en=c.en,zh=c.zh;
  if(ntEnglishStatements[id])en.text=ntEnglishStatements[id];
  for(const k of ['text','topic','hint','derivation'])if(typeof en[k]==='string')en[k]=edit(en[k],zh[k]);
  for(const [i,r]of (en.routes||[]).entries()){
    const zr=zh.routes?.[i];
    if(typeof r.title==='string')r.title=edit(r.title,zr?.title);
    for(const [j,s]of (r.steps||[]).entries()){
      const zs=zr?.steps?.[j];
      for(const k of ['title','ask','why','setup'])if(typeof s[k]==='string')s[k]=edit(s[k],zs?.[k]);
      for(const [k,option]of (s.options||[]).entries())if(typeof option==='string'&&/[a-z]{3}\s/i.test(option))s.options[k]=edit(option,zs?.options?.[k]);
    }
  }
  for(const key of ['valid','dead'])for(const v of c.open?.[key]||[]){
    if(typeof v.en==='string')v.en=edit(v.en,v.zh,true);
    if(typeof v.why?.en==='string')v.why.en=edit(v.why.en,v.why.zh,true);
  }
  return c;
}

// Keep the packed cards' existing route numbers, openings, answer positions, blank
// locations and draw sizes. In particular, a draft correction has the same locations
// as the corresponding prompt in saved games.
function ntProofTools(c){
  const pair=(zh,en,k,z,e)=>{zh[k]=z;en[k]=e};
  const gates=(good,bad)=>{
    for(const [i,v] of c.open.valid.entries()) [v.zh,v.en]=good[i];
    for(const [i,v] of c.open.dead.entries()) [v.zh,v.en,v.why.zh,v.why.en]=bad[i];
  };
  const give=(i,j,z,e,proof,values)=>{
    const l=c.zh.routes[i].steps[j],r=c.en.routes[i].steps[j],count=l.ok.length;
    const label=k=>count===1?'':'①②③'[k]+'　';
    if(values){
      const choices=values.flatMap((row,k)=>row.map(x=>label(k)+x));
      for(const s of [l,r])for(const [k,v] of choices.entries())s.options[k]=v;
    }
    const draft=l.ok.map(k=>l.options[k+1]).join('　');
    const zEnd=i?'草稿中写成了 '+draft+'。选择一项正确的修改。':count>1?'任选一处正确补全。':'空格里应填什么？';
    const eEnd=i?'The draft uses '+draft+'. Choose a valid correction.':count>1?'Choose a correct entry for one of the gaps.':'What fills the gap?';
    pair(l,r,'ask',z.replace(/\[(\d)\]/g,'【$1】')+'\n'+zEnd,e+'\n'+eEnd);
    pair(l,r,'why',...proof);
  };
  return {pair,gates,give};
}
// China TST 1986, first test, Q3. A is 19 to the power 86, not a four-digit year.
function ntTstDigitIteration(c){
  const {pair,gates,give}=ntProofTools(c),z=c.zh,e=c.en;
  e.text='Let $a_n,a_{n-1},\\ldots,a_0$ be the decimal digits of a natural number $A$, in order from left to right. Define\n$$f(A)=2^na_0+2^{n-1}a_1+\\cdots+a_n.$$\nSet $A_1=f(A)$ and $A_{i+1}=f(A_i)$ for each positive integer $i$.\n1. Prove that there is a positive integer $k$ such that $A_{k+1}=A_k$.\n2. When $A=19^{86}$, find the value of this $A_k$.';
  pair(z,e,'hint','先找出满足 f(B)=B 的数。再比较 f(B) 和 2^n B 除以 19 的余数。','First find the fixed points of f. Then compare f(B) and 2^n B modulo 19.');
  const proof=[
    ['若 B 是一位数，则 f(B)=B。若 B=10a+b 是两位数，1≤a≤9，0≤b≤9，则 f(B)=a+2b，故 B−f(B)=9a−b≥0。等号要求 a=1、b=9，故两位数中只有 19 是不动点。',
     'For a single digit B we have f(B)=B. For a two-digit number B=10a+b with 1≤a≤9 and 0≤b≤9, we have f(B)=a+2b. Thus B−f(B)=9a−b≥0. Equality forces a=1 and b=9, so 19 is the only two-digit fixed point.'],
    ['若 B 有 n+1≥3 位，则 B≥10^n。各位数字都不超过 9，所以 f(B)≤9(2^(n+1)−1)<18·2^n<10^n。最后一步用到 5^n≥25>18。',
     'If B has n+1≥3 digits, then B≥10^n. Each digit is at most 9, so f(B)≤9(2^(n+1)−1)<18·2^n<10^n. The last inequality follows from 5^n≥25>18.'],
    ['由此 f(B)≤B，故各项构成非增的非负整数列。每次严格下降至少减少 1，不可能一直下降。于是某个正整数 k 满足 A_(k+1)=A_k，此后各项相等。',
     'Thus f(B)≤B, so the iterates are nonincreasing nonnegative integers. Each strict decrease is at least 1, so the sequence cannot decrease forever. For some positive integer k, A_(k+1)=A_k, and the sequence stays constant thereafter.'],
    ['设 B 的十进制数字从低位到高位为 a_0,…,a_n。对每个 i，2^n·10^i=2^(n−i)·20^i≡2^(n−i) (mod 19)。各项乘以 a_i 再相加，得 2^n B≡f(B) (mod 19)。',
     'Write the digits of B as a_0,…,a_n from right to left. For each i, 2^n·10^i=2^(n−i)·20^i≡2^(n−i) (mod 19). Multiplying by a_i and summing gives 2^n B≡f(B) (mod 19).'],
    ['当 A=19^86 时，A 是 19 的正倍数。由上式，每一步都保持被 19 整除，且正数的像仍为正。正不动点只有 1 到 9 和 19，其中只有 19 能被 19 整除。因此 A_k=19。',
     'For A=19^86 the starting value is a positive multiple of 19. Each step preserves divisibility by 19 and sends positive integers to positive integers. The positive fixed points are 1 through 9 and 19. Only 19 is divisible by 19, so A_k=19.']
  ];
  pair(z,e,'derivation',...[0,1].map(k=>proof.map(a=>a[k]).join('\n\n')));
  const l=z.routes[0].steps[0],r=e.routes[0].steps[0];
  pair(l,r,'title','比较余数','Compare remainders');
  pair(l,r,'ask','下列哪个数除以 19 余 1？','Which number leaves a remainder of 1 when divided by 19?');
  for(const entry of [l,r])['20','18','39','40','57','58'].forEach((v,k)=>{entry.options[k]=v});
  pair(l,r,'why','20=19+1，39=2·19+1，58=3·19+1。','We have 20=19+1, 39=2·19+1 and 58=3·19+1.');
  const digits=[['a+2b','2a+b','a+b','a+2b+1','2a+2b'],['9a−b','9a+b','8a−b','9a−2b','a−9b']];
  const least=['25','5','10','20','125'];
  give(0,1,'一位数不变。对每个两位数 B=10a+b，有 f(B)=[1]，B−f(B)=[2]。差为 0 的两位数只有 [3]。','Single digits stay fixed. For every two-digit number B=10a+b, f(B)=[1] and B−f(B)=[2]. The only two-digit number for which this difference is zero is [3].',proof[0],[...digits,['19','18','20','29','91']]);
  give(0,2,'若 B 有 n+1≥3 位，则 B≥10^n。每位数字的最大值为 [1]。由等比数列求和，1+2+⋯+2^n=[2]。此时 5^n 的最小值为 [3]，所以 f(B)<10^n。','Let B have n+1≥3 digits, so B≥10^n. The largest possible digit is [1]. The geometric sum 1+2+⋯+2^n equals [2]. The minimum possible value of 5^n is [3]. These bounds give f(B)<10^n.',proof[1],[['9','8','10','11','18'],['2^(n+1)−1','2^n−1','2^(n+1)','2^n+1','2^(n+1)+1'],least]);
  give(0,3,'迭代得到一个非增的非负整数列。每次严格下降至少减少 1。因此从某一项开始，始终有 A_(k+1)=[1]。','The iterates form a nonincreasing sequence of nonnegative integers. Each strict decrease is at least 1. For all sufficiently large k we must therefore have A_(k+1)=[1].',proof[2],[['A_k','A_k−1','A_k+1','A_k−2','A_k+2']]);
  give(0,4,'设 B 有 n+1 位。对 0≤i≤n，恒有 2^n·10^i=2^(n−i)·[1]^i。这里的底数是正整数，除以 19 的余数为 [2]。将等式乘以相应数字再相加，就得到 f(B)≡[3] (mod 19)。','Let B have n+1 digits. For every n and 0≤i≤n we have 2^n·10^i=2^(n−i)·[1]^i. This positive base leaves remainder [2] modulo 19. Multiply each identity by the corresponding digit and sum to get f(B)≡[3] (mod 19).',proof[3],[['20','10','12','2','19'],['1','18','2','0','10'],['2^n B','2^n B+1','2^n B−1','2^n B+2','2^n B−2']]);
  give(0,5,'当 A=19^86 时，数列中每一项都是 19 的正倍数。结合已求出的不动点可知 A_k=[1]。','For A=19^86 every iterate is a positive multiple of 19. Which fixed point is possible? A_k=[1].',proof[4],[['19','7','9','38','1']]);
  give(1,0,'一位数不变。对每个两位数 B=10a+b，检查两个恒等式 f(B)=[1]，B−f(B)=[2]。','Single digits stay fixed. For every two-digit number B=10a+b, check the identities f(B)=[1] and B−f(B)=[2].',proof[0],digits);
  give(1,1,'若 B 有 n+1≥3 位，则 f(B)≤9(2^(n+1)−1)<18·2^n。此时 5^n 的最小值为 [1]，故 f(B)<10^n≤B。','If B has n+1≥3 digits, then f(B)≤9(2^(n+1)−1)<18·2^n. The least possible value of 5^n is [1], so f(B)<10^n≤B.',proof[1],[least]);
  const induction=[
    '一位数满足 f(B)≡B (mod 19)。归纳假设给出 f(Q)≡2^(n−1)Q (mod 19)。因为 f(10Q+r)=f(Q)+2^n r，且 2·10=20≡1 (mod 19)，故 f(B)≡2^n B (mod 19)。',
    'For a single digit B we have f(B)≡B (mod 19). Inductively, f(Q)≡2^(n−1)Q (mod 19). Since f(10Q+r)=f(Q)+2^n r and 2·10=20≡1 (mod 19), we get f(B)≡2^n B (mod 19).'
  ];
  give(1,2,'非增的非负整数列最终不变。要找出所到的不动点，可按位数归纳。写 B=10Q+r，Q 是 n 位正整数，r 是个位数字。则 f(B)=f(Q)+[1]·r。归纳假设是 f(Q)≡[2]·Q (mod 19)。因为 2·10=[3]，可推出 f(B)≡2^n B (mod 19)。','The nonincreasing sequence of nonnegative integers stabilizes. To identify its limit, induct on the number of digits. Write B=10Q+r, with Q a positive n-digit number and r the units digit. Then f(B)=f(Q)+[1]·r. Assume f(Q)≡[2]·Q (mod 19). Since 2·10=[3], this gives f(B)≡2^n B (mod 19).',induction,[['2^n','2^(n−1)','10^n','2^(n+1)','1'],['2^(n−1)','2^n','2^(n+1)','2^(n−1)+1','2^(n−1)−1'],['20','10','19','12','21']]);
  give(1,3,'从 A=19^86 出发，到达的不动点必须是 19 的正倍数。因此 A_k=[1]。','Starting from A=19^86, the fixed point must be a positive multiple of 19. Thus A_k=[1].',proof[4],[['19','7','0','38','91']]);
  const two=['代入 B=12，按定义 f(12)=2·2+1=5。','Substitute B=12. By definition f(12)=2·2+1=5.'];
  const five=['取 n=2，5^2=25。此后每次乘以 5。','At n=2 we have 5^2=25. Each later power is five times the preceding one.'];
  const last=['取 B=12，Q=1，r=2，n=1，则 f(B)−f(Q)=5−1=4。','Taking B=12, Q=1, r=2 and n=1 gives f(B)−f(Q)=5−1=4.'];
  gates([
    ['对两位数 B=10a+b，先算 f(B)=a+2b，再比较 f(B) 和 B。','For B=10a+b with two digits, first compute f(B)=a+2b and compare it with B.'],
    ['若 B 有 n+1≥3 位，用 5^n≥25 来比较 18·2^n 与 10^n。','For B with n+1≥3 digits, use 5^n≥25 to compare 18·2^n and 10^n.'],
    ['把 n+1 位数写成 B=10Q+r，r 是个位数字。先用 f(B)=f(Q)+2^n r。','Write an (n+1)-digit number as B=10Q+r, where r is the units digit. Start from f(B)=f(Q)+2^n r.']
  ],[
    ['对每个两位数 B=10a+b，都有 f(B)=2a+b。','For every two-digit number B=10a+b, f(B)=2a+b.',...two],
    ['对所有 n≥2，5^n 都小于 18。','For all n≥2, we have 5^n<18.',...five],
    ['对每个 n+1 位数 B=10Q+r，都有 f(B)=f(Q)+r。','Every (n+1)-digit number B=10Q+r satisfies f(B)=f(Q)+r.',...last],
    ['对每个两位数 B=10a+b，都有 f(B)=a+b。','For every two-digit number B=10a+b, f(B)=a+b.',...two],
    ['当 n≥2 时，5^n 的最小值为 125。','For n≥2 the minimum of 5^n is 125.',...five],
    ['对每个 n+1 位数 B=10Q+r，都有 f(B)=f(Q)+10^n r。','Every (n+1)-digit number B=10Q+r satisfies f(B)=f(Q)+10^n r.',...last]
  ]);
  return c;
}

// China TST 2004, Q2. Bound n first, then recover both exponents.
function ntTstFactorial(c){
  const {pair,gates,give}=ntProofTools(c),z=c.zh,e=c.en;
  z.text='设 $u$ 为给定的正整数。证明方程 $n!=u^a-u^b$ 至多有有限多组正整数解 $(n,a,b)$。';
  e.text='Let $u$ be a fixed positive integer. Prove that the equation $n!=u^a-u^b$ has only finitely many solutions $(n,a,b)$ in positive integers.';
  pair(z,e,'hint','当 u≥2 时，令 c=a−b，把右边分解为 u^b(u^c−1)。用一个不整除 u 的奇素数估计 n! 中该素数的指数。','For u≥2 set c=a−b and factor the right side as u^b(u^c−1). Compare the exponents of an odd prime that does not divide u.');
  const proof=[
    ['若 u=1，右边是 0，无解。固定 u≥2。因 n!>0，必有 a>b。令 c=a−b≥1，则 n!=u^b(u^c−1)≥u(u−1)≥2，故 n≥2。',
     'If u=1, the right side is zero and there is no solution. Fix u≥2. Since n!>0, we have a>b. Put c=a−b≥1. Then n!=u^b(u^c−1)≥u(u−1)≥2, so n≥2.'],
    ['取 2u+1 的一个素因子 q，则 q 是奇素数且 q∤u。用 v_q(N) 表示正整数 N 中 q 的指数。由费马小定理，H=v_q(u^{q−1}−1)≥1。若 X>1、q|X−1、m≥1，则 v_q(X^m−1)=v_q(X−1)+v_q(m)。事实上，写 m=s·q^t，q∤s。因 (X^s−1)/(X−1)≡s (mod q)，取 s 次幂不改变指数。若 v_q(Y−1)=h≥1，将 Y=1+(Y−1) 代入 Y^q−1，首项 q(Y−1) 的指数为 h+1。其余项都含 q^{h+2}，因为 q 是奇素数。重复 t 次即得公式。',
     'Choose a prime factor q of 2u+1. It is odd and does not divide u. Let v_q(N) be the exponent of q in a positive integer N. By Fermat’s little theorem, H=v_q(u^{q−1}−1)≥1. For integers X>1 and m≥1 with q|X−1, we have v_q(X^m−1)=v_q(X−1)+v_q(m). To see this, write m=s·q^t with q∤s. Since (X^s−1)/(X−1)≡s (mod q), raising X to the power s does not change the valuation of the difference from 1. If v_q(Y−1)=h≥1, expand Y^q−1 about 1. Its first term q(Y−1) has valuation h+1. Every other term is divisible by q^{h+2} because q is an odd prime. Repeat this step t times.'],
    ['因为 u^c−1 整除 u^{(q−1)c}−1，把公式用于 X=u^{q−1}、m=c，得 v_q(u^c−1)≤H+v_q(c)。再由 q∤u 及 n!=u^b(u^c−1)，得 v_q(n!)=v_q(u^c−1)。',
     'Since u^c−1 divides u^{(q−1)c}−1, apply the formula with X=u^{q−1} and m=c to obtain v_q(u^c−1)≤H+v_q(c). As q does not divide u and n!=u^b(u^c−1), we have v_q(n!)=v_q(u^c−1).'],
    ['从 1 到 n 恰有 ⌊n/q⌋ 个 q 的倍数，故 v_q(n!)≥⌊n/q⌋。于是 q^{⌊n/q⌋}≤q^H q^{v_q(c)}≤q^H c。',
     'There are ⌊n/q⌋ multiples of q from 1 to n, so v_q(n!)≥⌊n/q⌋. Thus q^{⌊n/q⌋}≤q^H q^{v_q(c)}≤q^H c.'],
    ['由 n≤2^{n−1}，有 2^c≤u^c=1+n!/u^b≤n!+1≤2n^n≤2^{1+n(n−1)}≤2^{n²}。故 c≤n²，进而 q^{⌊n/q⌋}≤q^H n²。',
     'Using n≤2^{n−1}, we obtain 2^c≤u^c=1+n!/u^b≤n!+1≤2n^n≤2^{1+n(n−1)}≤2^{n²}. Hence c≤n², and q^{⌊n/q⌋}≤q^H n².'],
    ['令 k=⌊n/q⌋。由 n<q(k+1) 得 q^k/(k+1)²<q^{H+2}。当 k≥2 时，左边数列的相邻两项之比为 q(k+1)²/(k+2)²≥27/16>1，故左边趋于无穷大。因 u、q、H 固定，k 有界，n 也有界。',
     'Put k=⌊n/q⌋. Since n<q(k+1), we get q^k/(k+1)²<q^{H+2}. For k≥2, the ratio of successive terms on the left is q(k+1)²/(k+2)²≥27/16>1, so the left side tends to infinity. Since u, q and H are fixed, k is bounded, and so is n.'],
    ['固定 n，取任一素数 p|u。由于 p∤u^c−1，必有 b·v_p(u)=v_p(n!)。这至多确定一个正整数 b。再由 u^c=1+n!/u^b 及 u≥2，至多有一个正整数 c，故 a=b+c 也至多有一个可能值。因此正整数解 (n,a,b) 只有有限多组。',
     'Fix n and take a prime p dividing u. Since p does not divide u^c−1, we obtain b·v_p(u)=v_p(n!), which determines at most one positive integer b. The equation u^c=1+n!/u^b then determines at most one positive integer c because u≥2. Thus there is at most one value of a=b+c for each n, and only finitely many triples (n,a,b).']
  ];
  const pieces=(i,j)=>[0,1].map(k=>proof.slice(i,j+1).map(v=>v[k]).join(' '));
  pair(z,e,'derivation',...[0,1].map(k=>proof.map(v=>v[k]).join('\n\n')));
  const l=z.routes[0].steps[0],r=e.routes[0].steps[0];
  pair(l,r,'title','比较素因子的指数','Compare prime exponents');
  pair(l,r,'ask','设 q 是素数，v_q(x) 表示正整数 x 中素因子 q 的指数。对所有正整数 x,y，哪条等式恒成立？','For a prime q, let v_q(x) be the exponent of q in a positive integer x. Which identity holds for every pair of positive integers x,y?');
  const rules=['v_q(xy)=v_q(x)+v_q(y)','v_q(xy)=v_q(x)v_q(y)','v_q(x+y)=v_q(x)+v_q(y)','v_q(x²)=2v_q(x)','v_q(qx)=1+v_q(x)','v_q(x²)=v_q(x)+2'];
  for(const a of [l,r])rules.forEach((v,k)=>{a.options[k]=v});
  pair(l,r,'why','分解质因数可知，乘积中 q 的指数等于两因数中 q 的指数之和。再取 y=x 或 y=q 即得另外两个等式。','Prime factorization shows that multiplication adds the two exponents of q. Set y=x or y=q to obtain the other two identities.');
  give(0,1,'若 u=1，则右边为 0，无解。固定 u≥2。由 n!>0 得 a>b。令 c=a−b≥1，则 u^b(u^c−1)[1]，且 u^b(u^c−1)[2]≥2，所以 n≥2。','If u=1, the right side is zero and there is no solution. Fix u≥2. As n!>0, we have a>b. Write c=a−b≥1. Then u^b(u^c−1)[1] and u^b(u^c−1)[2]≥2, so n≥2.',proof[0]);
  give(1,0,'若 u=1，无解。固定 u≥2。因 n!>0，有 a>b。令 c=a−b≥1，得 [1]n!。又 u^b(u^c−1)≥u(u−1)[2]，故 n≥2。','There is no solution for u=1. Fix u≥2. Since n!>0, a>b. Put c=a−b≥1. Then [1]n!. Also u^b(u^c−1)≥u(u−1)[2], so n≥2.',proof[0]);
  const qz='取 2u+1 的素因子 q，它是奇素数且 q∤u。记 v_q(N) 为 q 在正整数 N 中的指数。费马小定理给出 H=v_q(u^{q−1}−1)≥1。';
  const qe='Take a prime factor q of 2u+1. It is odd and does not divide u. Let v_q(N) denote the exponent of q in N. Fermat’s little theorem gives H=v_q(u^{q−1}−1)≥1. ';
  give(0,2,qz+'对整数 X>1、m≥1，若 q|X−1，则 v_q(X^m−1)[1]。先处理 q∤m 的情形，再逐次取 q 次幂。定义 h 为 X−1 中 q 的指数，即 [2]h≥1，二项式展开给出 v_q(X^q−1)=[3]。',qe+'For integers X>1 and m≥1 with q|X−1, we have v_q(X^m−1)[1]. First consider q∤m and then take successive qth powers. Define h as the exponent of q in X−1, so [2]h≥1. The binomial expansion gives v_q(X^q−1)=[3].',proof[1]);
  give(1,1,qz+'若整数 X>1、m≥1 且 q|X−1，则 [1]v_q(X−1)+v_q(m)。当 q∤s 时，(X^s−1)/(X−1)≡s (mod q)。若 v_q(X−1)=h≥1，则二项式展开给出 [2]h+1。',qe+'For integers X>1 and m≥1 with q|X−1, we have [1]v_q(X−1)+v_q(m). If q∤s, then (X^s−1)/(X−1)≡s (mod q). If v_q(X−1)=h≥1, the binomial expansion gives [2]h+1.',proof[1]);
  for(const [i,j]of [[0,3],[1,2]]){
    pair(z.routes[i].steps[j],e.routes[i].steps[j],'setup',qz+'对 X>1、q|X−1、m≥1，有 v_q(X^m−1)=v_q(X−1)+v_q(m)。',qe+'For X>1, q|X−1 and m≥1, we have v_q(X^m−1)=v_q(X−1)+v_q(m).');
  }
  give(0,3,'因 u^c−1 整除 u^{(q−1)c}−1，把后一个数写成 X^c−1，其中 X[1]。由上式得 v_q(u^c−1)[2]。再由 q∤u 和 n!=u^b(u^c−1)，得 v_q(n!)[3]。','The number u^c−1 divides u^{(q−1)c}−1. Write the latter as X^c−1, where X[1]. The formula gives v_q(u^c−1)[2]. As q∤u and n!=u^b(u^c−1), we also have v_q(n!)[3].',proof[2]);
  give(1,2,'因 u^c−1 整除 u^{(q−1)c}−1，取 X=u^{q−1}、m=c 得 [1]H+v_q(c)。由 q∤u 和 n!=u^b(u^c−1) 得 [2]v_q(u^c−1)。再用 v_q(n!)≥⌊n/q⌋，得 q^{⌊n/q⌋}≤q^H q^{v_q(c)}[3]。','Since u^c−1 divides u^{(q−1)c}−1, taking X=u^{q−1} and m=c gives [1]H+v_q(c). As q∤u and n!=u^b(u^c−1), we have [2]v_q(u^c−1). Using v_q(n!)≥⌊n/q⌋ gives q^{⌊n/q⌋}≤q^H q^{v_q(c)}[3].',pieces(2,3));
  give(0,4,'又 v_q(n!)≥⌊n/q⌋，故 q^{⌊n/q⌋}[1]≤q^H c。由 n≤2^{n−1}，得 2^c≤u^c[2]≤n!+1≤2n^n≤2^{1+n(n−1)}≤2^{n²}。所以 c≤n²，进而 q^{⌊n/q⌋}[3]。','Since v_q(n!)≥⌊n/q⌋, we have q^{⌊n/q⌋}[1]≤q^H c. Using n≤2^{n−1} gives 2^c≤u^c[2]≤n!+1≤2n^n≤2^{1+n(n−1)}≤2^{n²}. Hence c≤n² and q^{⌊n/q⌋}[3].',pieces(3,4));
  give(1,3,'由 n≤2^{n−1}，得 2^c≤[1]1+n!/u^b≤n!+1≤2n^n≤2^{1+n(n−1)}≤2^{n²}。所以 c≤n²，进而 [2]q^H n²。','Using n≤2^{n−1}, we obtain 2^c≤[1]1+n!/u^b≤n!+1≤2n^n≤2^{1+n(n−1)}≤2^{n²}. Hence c≤n², which gives [2]q^H n².',proof[4]);
  give(0,5,'令 k=⌊n/q⌋，则 n[1]。结合 q^k≤q^H n²，得 q^k/(k+1)²[2]。用这个估计限制 n，再由 n!=u^b(u^c−1) 确定指数。','Set k=⌊n/q⌋. Then n[1], which together with q^k≤q^H n² gives q^k/(k+1)²[2]. This bounds n. The equation n!=u^b(u^c−1) then constrains both exponents.',pieces(5,6));
  give(1,4,proof[5][0]+'固定 n，取素数 p|u。因为 p∤u^c−1，等式 n!=u^b(u^c−1) 给出 [1]v_p(n!)。',proof[5][1]+' Fix n and choose a prime p dividing u. Since p does not divide u^c−1, the equation n!=u^b(u^c−1) yields [1]v_p(n!).',proof[6]);
  const start=['若 u=1 无解。以下设 u≥2，并令 c=a−b。','There is no solution for u=1. Suppose u≥2 and put c=a−b. '];
  const first=['u^b(u^c−1)=u^a−u^b，按原方程恰等于 n!。','The product u^b(u^c−1) equals u^a−u^b, which is exactly n!.'];
  const second=['u≥2 且 b,c≥1，所以 u^b≥2，u^c−1≥1，乘积至少是 2。','As u≥2 and b,c≥1, we have u^b≥2 and u^c−1≥1. Their product is at least 2.'];
  const third=['取 X=q+1、m=1，两边都等于 1。','Take X=q+1 and m=1. Both sides equal 1.'];
  const lift=['取素数 q|2u+1。若 X>1、q|X−1、m≥1，则 v_q(X^m−1)','Choose a prime q dividing 2u+1. For X>1, q|X−1 and m≥1, we have v_q(X^m−1)'];
  const formula=sign=>[lift[0]+sign+'v_q(X−1)+v_q(m)。',lift[1]+sign+'v_q(X−1)+v_q(m).'];
  const basic=sign=>[start[0]+'先分解为 u^b(u^c−1)'+sign+'n!。',start[1]+'Factor to obtain u^b(u^c−1)'+sign+'n!.'];
  const limit=tail=>[start[0]+'由 b,c≥1 得 u^b(u^c−1)'+tail+'。',start[1]+'Since b,c≥1, we get u^b(u^c−1)'+tail+'.'];
  gates([basic('='),limit('≥u(u−1)≥2'),formula('=')],[[...basic('<'),...first],[...limit('≥u(u−1)<2'),...second],[...formula('>'),...third],[...basic('>'),...first],[...limit('≥u(u−1)=1'),...second],[...formula('≠'),...third]]);
  return c;
}
