// Bilingual algebra corrections for the shipped exercises. Numeric answers, choice
// order, draw tables, route ids and saved progress use the original indices.
function improveAlgebraEnglish(c,m){
 if(!c||!c.en||!c.zh||m?.group!=='proof'||m.sub!=='A'||m.id!==c.id)return c;
 switch(c.id){
  case "0d5d4305f08511483a":
   c.en.text="a) Let $f_1,\\ldots,f_n:\\mathbb R\\to\\mathbb R$ be periodic functions, and put $f=f_1+\\cdots+f_n$. Prove that if $f$ has a finite limit at $+\\infty$, then $f$ is constant.\nb) Let $a_1,a_2,a_3$ be real numbers. Suppose the following inequality holds for every real $x$.\n$$\\begin{aligned}\n&a_1\\cos a_1x+a_2\\cos a_2x\\\\\n&\\quad+a_3\\cos a_3x\\ge0,\n\\end{aligned}$$\nProve that $a_1a_2a_3=0$.";
   break;
  case "36f91d299c778347fc":
   c.en.text="Let $a_k>0$ for $k=1,\\ldots,2008$. Prove that $\\sum_{k=1}^{2008}a_k>1$ if and only if there exists a real sequence $(x_n)_{n\\ge0}$ satisfying all three conditions below. Write $f(n)=x_n$.\n(1) $0=x_0<x_n<x_{n+1}$ for every integer $n\\ge1$.\n(2) The sequence has a finite limit as $n\\to\\infty$.\n(3) For every integer $n\\ge1$,\n$$\\begin{aligned}\nx_n-x_{n-1}\n&=\\sum_{k=1}^{2008}a_kx_{n+k}\\\\\n&\\quad-\\sum_{k=0}^{2007}a_{k+1}x_{n+k}.\n\\end{aligned}$$";
   c.zh.text="设 $a_k>0$，$k=1,2,\\ldots,2008$。证明当且仅当下式成立时，存在数列 $\\{x_n\\}$ 满足下列三项条件。也可记 $f(n)=x_n$。\n$$\\sum_{k=1}^{2008}a_k>1.$$\n1. $0=x_0<x_n<x_{n+1}$，$n=1,2,3,\\ldots$。\n2. $\\displaystyle\\lim_{n\\to\\infty}x_n$ 存在。\n3. 对所有 $n=1,2,3,\\ldots$，有下式。\n$$\\begin{aligned}\nx_n-x_{n-1}\n&=\\sum_{k=1}^{2008}a_kx_{n+k}\\\\\n&\\quad-\\sum_{k=0}^{2007}a_{k+1}x_{n+k}.\n\\end{aligned}$$";
   break;
  case "bd83954ebb9201bdc3":
   c.en.text="Does there exist a nonnegative integer $a$ for which the equation\n$$\\begin{gathered}\n\\Bigl\\lfloor\\tfrac{m}{1}\\Bigr\\rfloor+\n\\Bigl\\lfloor\\tfrac{m}{2}\\Bigr\\rfloor+\n\\Bigl\\lfloor\\tfrac{m}{3}\\Bigr\\rfloor+\\cdots+\n\\Bigl\\lfloor\\tfrac{m}{m}\\Bigr\\rfloor\\\\\n= n^2+a\n\\end{gathered}$$\nhas more than one million different solutions $(m, n)$ where $m$ and $n$ are positive integers?\nThe expression $\\lfloor x\\rfloor$ denotes the integer part (or floor) of the real number $x$. Thus $\\lfloor\\sqrt{2}\\rfloor = 1, \\lfloor\\pi\\rfloor =\\lfloor 22/7 \\rfloor = 3, \\lfloor 42\\rfloor = 42,$ and $\\lfloor 0 \\rfloor = 0$.";
   break;
  case "d270d851c383d5c713":
   c.en.text="Two sequences $(a_n)$ and $(b_n)$ of positive real numbers satisfy $a_0=1\\ge a_1$. For every integer $n\\ge1$,\n$$\\begin{aligned}\na_n(b_{n-1}+b_{n+1})\n&=a_{n-1}b_{n-1}\\\\\n&\\quad+a_{n+1}b_{n+1},\n\\end{aligned}$$\nand $\\sum_{i=1}^n b_i\\le n^{3/2}$. Find a formula for $a_n$.";
   break;
  case "84e7b5217c9ceb93cd":
   c.en.text="Find all functions $f:\\mathbb R\\to\\mathbb R$ such that, for all real numbers $x,y$,\n$$\\begin{aligned}\n&f(x^2-y)+2yf(x)\\\\\n&=f(f(x))+f(y).\n\\end{aligned}$$";
   break;
  case "be925be0af6563479f":
   c.en.text="Let $a,b,c,d \\in [0,1]$. Prove that\n$$\\frac{1}{1+a+b}+\\frac{1}{1+b+c}+\\frac{1}{1+c+d}+\\frac{1}{1+d+a}\\leq \\frac{4}{1+2\\sqrt[4]{abcd}}$$";
   break;
  case "3b187c55e5bddfadd5":
   c.en.text="Initially the pair $(1,1)$ is written on a board. The following moves are allowed.\n(a) If either $(x,y-1)$ or $(x+y,y+1)$ is on the board, one may write down the other.\n(b) If either $(x,xy)$ or $(1/x,y)$ is on the board, one may write down the other.\nProve that the first coordinate of every pair written on the board remains positive, no matter how many moves are made.";
   break;
  case "2211e33e3019c1d4e5":
   c.en.text="Let $\\mathbb N_0^+$ denote the nonnegative integers. Define $f:\\mathbb N_0^+\\to\\mathbb Q$ by $f(0)=0$ and\n$$f(3n+k)=-\\frac{3f(n)}{2}+k$$\nfor every nonnegative integer $n$ and $k\\in\\{0,1,2\\}$. Prove that $f$ is injective and determine its range.";
   break;
  case "33a119586195f99fd3":
   c.en.text="Let $a_1,\\ldots,a_9$ be nonnegative real numbers with sum $1$, and set $a_{10}=a_1$. Define\n$$\\begin{aligned}\nS&=\\sum_{i=1}^9 i\\min\\{a_i,a_{i+1}\\},\\\\\nT&=\\sum_{i=1}^9 i\\max\\{a_i,a_{i+1}\\}.\n\\end{aligned}$$\nFind all possible values of $T$ when $S$ attains its maximum.";
   break;
  case "e405c111266b17d960":
   c.en.text="Let $n\\ge2$ be an integer. As $x_1,\\ldots,x_n$ range over the real numbers, find the maximum of\n$$2\\sum_{1\\leq i<j\\leq n}\\lfloor x_i x_j\\rfloor-(n-1)\\sum_{i=1}^{n}\\lfloor x_i^2\\rfloor$$\nHere $\\lfloor x\\rfloor$ denotes the greatest integer not exceeding $x$.";
   break;
  case "7eb6a34a901405dfd4":
   c.en.text="Find the smallest $k$ such that for every real polynomial $f$ of degree $100$ there is a real polynomial $g$ of degree at most $k$ whose graph intersects the graph of $f$ in exactly $100$ points.";
   break;
  case "60c855697611dd64b2":
   c.en.text="The equation $t^4+at^3+bt^2=(a+b)(2t-1)$ has four positive roots $t_1<t_2<t_3<t_4$. Prove that $t_1t_4>t_2t_3$.";
   break;
  case "d4f1f777677605cd50":
   c.en.text="Let $0<a<1$. Positive numbers $x_0,x_1,\\ldots,x_n$ satisfy\n$$\\begin{aligned}\nx_0+x_1+\\cdots+x_n&=n+a,\\\\\n\\frac1{x_0}+\\frac1{x_1}+\\cdots+\\frac1{x_n}&=n+\\frac1a.\n\\end{aligned}$$\nFind the minimum of $x_0^2+x_1^2+\\cdots+x_n^2$.";
   break;
  case "71b67457f366403a6a":
   c.en.text="Positive numbers $a_1,\\ldots,a_n$ are written in a row. Vasya wants to write a number $b_i\\ge a_i$ below each $a_i$ so that for any two of the $b_i$, one divided by the other is an integer. Prove that Vasya can do this while also satisfying\n$$\\begin{aligned}\n&b_1b_2\\cdots b_n\\\\\n&\\quad{}\\le 2^{(n-1)/2}a_1a_2\\cdots a_n.\n\\end{aligned}$$";
   break;
  case "c190dfb9ac9803dd2d":
   c.en.text="Let $P(x)$ be a monic real polynomial of degree $10^5$. Find the smallest possible degree of the polynomial\n$$R(x)=P(x^{1000}+1)-P(x)^{1000}$$";
   break;
  case "a9bd5c7a1e1b9d6a0e":
   c.en.text="Let $k\\ge2$ be a fixed integer. Show that there is an irrational number $r$ such that\n$$\\lfloor r^m\\rfloor\\equiv-1\\bmod k$$\nfor every positive integer $m$. Here $\\lfloor y\\rfloor$ denotes the integer part of the real number $y$.";
   break;
  case "934afa51f713b04981":
   c.en.text="Let $\\mathbb Q_+$ be the set of positive rational numbers. Find all functions $f:\\mathbb Q_+\\to\\mathbb Q_+$ such that for all $x,y\\in\\mathbb Q_+$,\n$$\\begin{gathered}\nf(x)+f(y)+2xyf(xy)\\\\\n{}=\\frac{f(xy)}{f(x+y)}.\n\\end{gathered}$$";
   break;
  case "283e0859f518d8f832":
   c.en.text="Find the largest real number $m$ such that, for all positive real numbers $a,b,c$ with $a+b+c=1$,\n$$\\begin{gathered}\n\\sqrt{\\frac{ab}{c+ab}}+\\sqrt{\\frac{bc}{a+bc}}\\\\\n+\\sqrt{\\frac{ca}{b+ca}}\\geqslant m.\n\\end{gathered}$$";
   break;
  case "63ee998702f8a96cd8":
   c.en.text="Let $a,b,c$ be nonzero real numbers. Any two of the following equations have a common root.\n$$\\begin{gathered}\nax^{11}+bx^4+c=0,\\\\\nbx^{11}+cx^4+a=0,\\\\\ncx^{11}+ax^4+b=0.\n\\end{gathered}$$\nProve that all three equations have a common root.";
   break;
  case "6a27325d5dd8b9fddb":
   c.en.text="Let $a_0,a_1,a_2,\\ldots$ be a sequence of positive real numbers satisfying $a_{i-1}a_{i+1}\\le a_i^2$ for $i=1,2,3,\\ldots$. (Such a sequence is said to be log concave.) Show that for each integer $n>1$,\n$$\\begin{aligned}\n&\\frac{a_0+\\cdots+a_n}{n+1}\\cdot\\frac{a_1+\\cdots+a_{n-1}}{n-1}\\\\\n&\\quad\\ge\\frac{a_0+\\cdots+a_{n-1}}{n}\\cdot\\frac{a_1+\\cdots+a_n}{n}.\n\\end{aligned}$$";
   break;
  case "9227a3f720cb058e4d":
   c.en.text="Petya and Kolya each have two numbers in a notebook. They start with $1,2$ and $3,4$, respectively. Once a minute Petya chooses a quadratic polynomial $f$ whose roots are his two numbers, and Kolya similarly chooses a quadratic $g$. If $f(x)=g(x)$ has two distinct roots, one of the boys replaces his two numbers with those roots. Otherwise neither pair changes. When one of Petya's numbers becomes $5$, what can his other number be?";
   break;
  case "bbe794776391216073":
   c.en.text="A polynomial $P(x)$ of degree $n$ has $n$ distinct real roots. What is the greatest possible number of zero coefficients of $P$?";
   break;
  case "cd1bda53e166b07fbe":
   c.en.text="Find all real $a$ for which there exists a function $f:\\mathbb R\\to\\mathbb R$ such that $f(x-f(y))=f(x)+a[y]$ for every real $x,y$ ($[y]$ denotes the greatest integer not exceeding $y$).";
   break;
  case "9578b54019505bc101":
   c.en.text="Does there exist a positive real number $a$ such that the following inequality holds for every real $x$?\n$$|\\cos x|+|\\cos ax|>\\sin x+\\sin ax.$$";
   break;
  case "87e2ff0610b78d0c46":
   c.en.text="Prove that $a=\\frac49$ is the largest real number for which the inequality\n$$\\sum_{i=1}^n\\frac1{x_i-x_{i-1}}\\ge a\\sum_{i=1}^n\\frac{i+1}{x_i}$$\nholds for every positive integer $n$ and all real numbers $x_0,\\ldots,x_n$ satisfying $0=x_0<x_1<\\cdots<x_n$.";
   break;
  case "fe2ea4462ba5d11eb5":
   c.en.text="(a) Let $f(x,y)=x^2+xy+y^2$. Prove that for every pair of real numbers $(x,y)$ there are integers $m,n$ such that $f(x-m,y-n)\\le\\frac12$.\n(b) Write $\\bar f(x,y)=\\min_{m,n\\in\\mathbb Z}f(x-m,y-n)$. Prove the sharper bound $\\bar f(x,y)\\le\\frac13$ and find all points of equality.\n(c) Let $f_a(x,y)=x^2+axy+y^2$ for $0\\le a\\le2$ and define $\\bar f_a$ analogously. Find a bound $c$ depending only on $a$ such that $|\\bar f_a(x,y)|\\le c$ for all $(x,y)$. Try to find the best possible bound.";
   break;
  case "5fca019c6d24162ebb":
   c.en.text="Let $\\mathbb N_0$ be the set of nonnegative integers. Find all functions $f:\\mathbb N_0\\to\\mathbb N_0$ satisfying $2f(n^2+m^2)=f(n)^2+f(m)^2$ for all $n,m\\in\\mathbb N_0$, and $f(m^2)\\ge f(n^2)$ whenever $m\\ge n$.";
   break;
  case "937514ce2199841fd7":
   c.en.text="Let $f_1$ be a quadratic polynomial with positive leading coefficient. For each positive integer $n$, define $f_{n+1}(x)=f_1(f_n(x))$. Suppose that $f_2$ has four distinct nonpositive real roots. Prove that $f_n$ has $2^n$ distinct real roots for every positive integer $n$.";
   break;
  case "f20da9ec54dbded55b":
   c.en.text="Let $a,b,c,d$ be positive real numbers with sum $3$. Prove that\n$$\\frac{1}{a^2}+\\frac{1}{b^2}+\\frac{1}{c^2}+\\frac{1}{d^2}\n\\le\\frac{1}{a^2b^2c^2d^2}.$$";
   break;
  case "d4bf0719c1858c078d":
   c.en.text="Fix $0<\\alpha<\\pi$. For each integer $n\\ge3$, let\n$$\\begin{aligned}\nP_n(x)={}&x^n\\sin\\alpha-x\\sin(n\\alpha)\\\\\n&+\\sin((n-1)\\alpha).\n\\end{aligned}$$\n(a) Prove that exactly one polynomial of the form $f(x)=x^2+ax+b$ with real coefficients divides $P_n(x)$ for every $n\\ge3$.\n(b) Prove that no polynomial of the form $g(x)=x+c$ with real $c$ divides $P_n(x)$ for every $n\\ge3$.";
   c.zh.text="给定 $0<\\alpha<\\pi$。以下多项式的系数均为实数。对每个整数 $n\\ge3$，令\n$$\\begin{aligned}\nP_n(x)={}&x^n\\sin\\alpha-x\\sin(n\\alpha)\\\\\n&+\\sin((n-1)\\alpha).\n\\end{aligned}$$\n1. 证明恰有一个形如 $f(x)=x^2+ax+b$ 的多项式，能整除所有 $n\\ge3$ 对应的 $P_n(x)$。\n2. 证明不存在形如 $g(x)=x+c$ 的多项式，能整除所有 $n\\ge3$ 对应的 $P_n(x)$。";
   break;
  case "d9d05c0e9216e11fe6":
   c.en.text="Consider the polynomial\n$$P(x,y)=4+x^2y^4+x^4y^2-3x^2y^2.$$\n(a) Find the minimum of $P(x,y)$ over all real $x,y$.\n(b) Prove that $P(x,y)$ cannot be written as a sum of squares of polynomials in $x,y$ with real coefficients.";
   break;
  case "1dfadd0841a7f28560":
   c.en.text="Find all functions $f:\\mathbb Z_{>0}\\to\\mathbb Z_{>0}$ satisfying the following equation for all positive integers $m,n$.\n$$f(m^3+f(n))=f(m)^3+n.$$";
   break;
  case "007d9f9dc05b3e1be2":
   c.en.text="Let $n$ be a positive integer. For positive real numbers $a_1,\\ldots,a_n$, define $A_k=(a_1+\\cdots+a_k)/k$ for $1\\le k\\le n$, $g_n=(a_1\\cdots a_n)^{1/n}$, and $G_n=(A_1\\cdots A_n)^{1/n}$. Prove $n(G_n/A_n)^{1/n}+g_n/G_n\\le n+1$, and determine the equality cases.";
   break;
  case "8c2dfea7faa6964348":
   c.en.text="Let $I$ be an open interval of real numbers such that every monic polynomial of degree $2008$ whose other coefficients all lie in $I$ has no real roots. Find the greatest possible length of $I$ and justify your answer.";
   break;
  case "305ea7ead55f6c0b83":
   c.en.text="Let $f:\\mathbb Z_{>0}\\to\\mathbb Z_{>0}$ be a function such that\n$$f(ab) = f(a+b)$$\nfor all positive integers $a \\ge 4$ and $b \\ge 4$.\nProve that $f(n) = f(8)$ for all positive integers $n \\ge 8$.";
   break;
  case "7c1c17db2cc4223053":
   c.en.text="Fix an integer $n>1$. Let $A$ and $B$ be finite sets of positive real numbers, each with at least $n$ elements. The product of any $n$ distinct numbers in $A$ belongs to $B$, and the sum of any $n$ distinct numbers in $B$ belongs to $A$. If their cardinalities are $k,l$, find the greatest possible $k+l$.";
   break;
  case "aac28a4b137e8a2cad":
   c.en.text="Find all positive real solutions $(a,b,c,d)$ of the system\n$$\\begin{aligned}\n9a\\bigl(\\sqrt[3]{bc}-1\\bigr)&=c(3d+c),\\\\\n9b\\bigl(\\sqrt[3]{cd}-1\\bigr)&=d(3d+a),\\\\\n9c\\bigl(\\sqrt[3]{da}-1\\bigr)&=a(3b+a),\\\\\n9d\\bigl(\\sqrt[3]{ab}-1\\bigr)&=b(3b+c).\n\\end{aligned}$$";
   break;
  case "7ea68deb909d571a85":
   c.en.text="For arbitrary positive numbers $a_1,\\ldots,a_n$, prove that\n$$\\begin{aligned}\n&\\frac1{a_1}+\\frac2{a_1+a_2}+\\frac3{a_1+a_2+a_3}+\\cdots\\\\\n&\\qquad+\\frac{n}{a_1+a_2+\\cdots+a_n}\\\\\n&\\qquad<4\\left(\\frac1{a_1}+\\frac1{a_2}+\\cdots+\\frac1{a_n}\\right).\n\\end{aligned}$$";
   break;
  case "d453d0f4c85851ee88":
   c.en.text="A sequence of real numbers $(x_n)$ is defined by $x_1=1$ and, for each integer $n\\ge1$,\n$$x_{n+1}=\\frac{n^2}{x_n}+\\frac{x_n}{n^2}+2.$$\nProve both assertions for every integer $n\\ge4$.\n(a) $x_{n+1}\\ge x_n$.\n(b) $\\lfloor x_n\\rfloor=n$, where $\\lfloor a\\rfloor$ is the greatest integer not exceeding $a$.";
   break;
  case "dee15a5529bc595bad":
   c.en.text="Let $0<a<1$ and let $x_0=a$. For every integer $n\\ge0$, define\n$$\\begin{aligned}\nx_{n+1} & = \\frac{4}{\\pi^2}\\left(\\arccos x_n+\\frac{\\pi}{2}\\right)\\\\\n&\\qquad{}\\cdot\\arcsin x_n.\n\\end{aligned}$$\nProve that the sequence converges and find its limit.";
   break;
  case "65d5bf978569f7225f":
   c.en.text="The sequence $(x_n)$ of positive real numbers is defined by\n$$\\begin{gathered}\nx_1=1,\\ x_2=9,\\ x_3=9,\\ x_4=1,\\\\\nx_{n+4}=\\sqrt[4]{x_nx_{n+1}x_{n+2}x_{n+3}}\\\\\n(n\\ge 1).\n\\end{gathered}$$\nProve that this sequence converges and find its limit.";
   break;
  case "2783c247169d63177c":
   c.en.text="Find all functions $f:\\mathbb Z\\to\\mathbb Z$ satisfying the following equation for every integer $n$.\n$$2f(f(n))=5f(n)-2n.$$";
   break;
  case "d9eaa17ac1d6d4e267":
   c.en.text="Find all strictly increasing functions $f:\\mathbb R\\to\\mathbb R$ with an inverse $g:\\mathbb R\\to\\mathbb R$ such that $f(x)+g(x)=2x$ for every real $x$. Here $g$ is the inverse of $f$ if and only if $f(g(x))=g(f(x))=x$ for every real $x$.";
   break;
  case "d32292188fd8ac04fd":
   c.en.text="Let $n$ be a positive integer and $x_1,\\ldots,x_{n+1},p,q$ be positive real numbers such that $p<q$ and\n$$x_{n+1}^p>x_1^p+x_2^p+\\cdots+x_n^p.$$\nProve both inequalities.\n(1)\n$$x_{n+1}^q>x_1^q+x_2^q+\\cdots+x_n^q.$$\n(2)\n$$\\begin{aligned}\n&\\left(x_{n+1}^p-x_1^p-x_2^p-\\cdots-x_n^p\\right)^{1/p}\\\\\n&\\quad<\\left(x_{n+1}^q-x_1^q-x_2^q-\\cdots-x_n^q\\right)^{1/q}.\n\\end{aligned}$$";
   break;
  case "b98090109f2735e06c":
   c.en.text="Find all functions $f:\\mathbb R\\to\\mathbb R$ satisfying the following equation for all real $x,y$.\n$$f(xy+f(y))=yf(x).$$";
   break;
  case "b903515917895204d5":
   c.en.text="Initially $1-\\sqrt2$, $\\sqrt2$ and $1+\\sqrt2$ are written on a board. Every minute the three current numbers $x,y,z$ are simultaneously replaced by $x^2+xy+y^2$, $y^2+yz+z^2$ and $z^2+xz+x^2$. Can all three numbers ever be rational at the same time?";
   break;
  case "f1fce0c53e0925017f":
   c.en.text="Let $f_1(x)=\\dfrac{3x-1}{x+1}$ and $f_{n+1}(x)=f_n(f_1(x))$ for each positive integer $n$, wherever the compositions are defined. Compute the limit\n$$\\lim_{k\\to\\infty}\\sum_{n=4}^k\\frac{f_n(n-2)-1}{n-3}.$$";
   break;
  case "fad34b49dfedf4712e":
   c.en.text="Let $p$ be a given positive integer and define\n$$x_n=\\frac1{\\sqrt[p]{n}}\\sum_{k=1}^n\\frac1{(\\sqrt[p]k)^{p-1}}.$$\nProve that $x_n$ converges. Denoting its limit by $a$, prove that $y_n=\\sqrt[p]n(x_n-a)$ also converges.";
   break;
  case "6a48c26eed89096571":
   c.en.text="A sequence $(a_n)$ has a negative first term $a_1$ and satisfies\n$$a_{n+1}=\\frac{3a_n-1}{3-a_n}.$$\nExpress $a_n$ in terms of $n$ and $a_1$, and find $\\lim_{n\\to\\infty}a_n$.";
   break;
  case "5a2cf8b6eeb7ce67b4":
   c.en.text="Let $\\mathbb N$ denote the nonnegative integers, including $0$. Let $A$ be a finite subset of $\\mathbb N$. Find all functions $f:\\mathbb N\\to A$ such that $f(|x-y|)=|f(x)-f(y)|$ for all $x,y\\in\\mathbb N$.";
   break;
  case "6203b0d5b36499b850":
   c.en.text="Let $f:\\mathbb R\\to\\mathbb R$ be given by $f(x)=ax^2+bx+c$, with integer coefficients $a,b,c$. Determine all such triples $(a,b,c)$ for which $f(f(1))=f(f(2))=f(f(3))$.";
   break;
  case "70c2cf956f77efbcb1":
   c.en.text="For any positive real numbers $x,y,z$, prove that\n$$\\begin{aligned}\n &(x-y)\\sqrt{3x^2+y^2} \\\\\n &\\quad +(y-z)\\sqrt{3y^2+z^2}\\\\\n &\\quad +(z-x)\\sqrt{3z^2+x^2}\\geqslant 0.\n\\end{aligned}$$";
   break;
  case "3b7a5b329a02ee7b83":
   c.en.text="Positive real numbers $a,b,c$ satisfy $a^2b+b^2c+c^2a=2$ and $ab^2+bc^2+ca^2=4$. Prove that two of them differ by more than $2$.";
   break;
  case "e6ebb8bd23fdcf1f0b":
   c.en.text="Does there exist a non-constant polynomial $p(x)$ with real coefficients such that it can be represented as the sum $a(x)+b(x)$, where $a(x)$ and $b(x)$ are the squares of some polynomials with real coefficients,\n(a) in one way only?\n(b) in exactly two ways?\nWays that differ only in the order of their terms are considered to be the same.";
   break;
  case "5f1ca5cd763b2ebdeb":
   c.en.text="Let $a,b,c$ be nonzero real numbers. Prove that\n$$\\left|\\frac ba-\\frac bc\\right|+\n\\left|\\frac ca-\\frac cb\\right|+|bc+1|>1.$$";
   break;
  case "a72771b76d4f0b9a22":
   c.en.text="Suppose that $T$ and $1$ are periods of a function $f$, with $0<T<1$. Prove the following.\n(a) If $T$ is rational, then $1/p$ is a period of $f$ for some prime $p$.\n(b) If $T$ is irrational, then there exists a sequence of irrational numbers $(a_n)$ such that $1>a_n>a_{n+1}>0$ for every positive integer $n$ and every $a_n$ is a period of $f$.";
   break;
  case "969c63d6e7f6ad26ef":
   c.en.text="Find the sum of the smallest and largest real roots of the equation\n$$9^{x+1}+2187=3^{6x-x^2}$$";
   break;
  case "3da7844589096a3ba1":
   c.en.text="Let $a\\le1$ be real and define a sequence by\n$$x_0=0,\\quad x_{n+1}=1-ae^{x_n}\\ (n\\ge 0).$$\nHere $e$ is the base of the natural logarithm. Prove that $x_n\\ge0$ for every nonnegative integer $n$.";
   break;
  case "a901cd172598c60807":
   c.en.text="There are $2011$ real numbers on a board. The sum of the numbers in any three distinct positions is also on the board. What is the smallest possible number of zeros on the board?";
   break;
  case "44038aea8939833cf7":
   c.en.text="Let $a_0,a_1,a_2,\\ldots$ be a sequence such that, for all nonnegative integers $m,n$ with $m\\ge n$,\n$$a_{m+n}+a_{m-n}=\\frac{1}{2}(a_{2m}+a_{2n}).$$\nGiven $a_1=1$, find $a_{1995}$.";
   break;
  case "9931dc77a6bdf88bd6":
   c.en.text="An infinite sequence $(a_n)$ with real initial values $x,y$ satisfies\n$$\\begin{aligned}\na_0&=x,\\qquad a_1=y,\\\\\na_{n+1}&=\\frac{a_na_{n-1}+1}{a_n+a_{n-1}},\\quad n=1,2,\\ldots .\n\\end{aligned}$$\n(a) For which pairs $(x,y)$ does there exist a positive integer $n_0$ such that $a_n$ is constant for all $n\\ge n_0$?\n(b) Find a formula for $a_n$.";
   break;
  case "af6a0cdbbf39f0f52b":
   c.en.text="Let $n\\ge4$. Two lists of real numbers $\\alpha_1,\\ldots,\\alpha_n$ and $\\beta_1,\\ldots,\\beta_n$ satisfy $\\sum_{j=1}^n\\alpha_j^2<1$ and $\\sum_{j=1}^n\\beta_j^2<1$. Put\n$$\\begin{gathered}\nA^2=1-\\sum_{j=1}^{n}\\alpha_j^2,\\\\\nB^2=1-\\sum_{j=1}^{n}\\beta_j^2,\\\\\nW=\\frac12\\left(1-\\sum_{j=1}^{n}\\alpha_j\\beta_j\\right)^2.\n\\end{gathered}$$\nFind all real $\\lambda$ for which the equation\n$$\\begin{gathered}\nx^n+\\lambda\\bigl(x^{n-1}+\\cdots+x^3\\\\\n{}+Wx^2+ABx+1\\bigr)=0\n\\end{gathered}$$\nhas only real roots.";
   break;
  case "89d6994557d217610f":
   c.en.text="The monic cubic polynomials $F$ and $G$ are distinct. The equations $F(x)=0$, $G(x)=0$ and $F(x)=G(x)$ have eight distinct real roots in total. Prove that the greatest and least of these eight numbers cannot both be roots of $F$.";
   break;
  case "050b46049d32e5317e":
   c.en.text="Find all real solutions of the system\n$$\\begin{aligned}\nx^3+x(y-z)^2&=2,\\\\\ny^3+y(z-x)^2&=30,\\\\\nz^3+z(x-y)^2&=16.\n\\end{aligned}$$";
   break;
  case "b031d47a5e06a9f6a8":
   c.en.text="Let $a,b$ be coprime positive integers and $c=a+b$. Define\n$$\\begin{aligned}\nA&=\\left\\{\\frac1a,\\frac2a,\\ldots,\\frac{a-1}a\\right\\},\\\\\nB&=\\left\\{\\frac1b,\\frac2b,\\ldots,\\frac{b-1}b\\right\\},\\\\\nC&=\\left\\{\\frac1c,\\frac2c,\\ldots,\\frac{c-1}c\\right\\}.\n\\end{aligned}$$\nProve that between any two distinct elements of $C$ lies at least one element of $A\\cup B$.";
   break;
  case "5c322beba3c6549efc":
   c.en.text="Suppose that $\\sin x+\\tan x$ and $\\cos x+\\cot x$ are both rational. Prove that $\\sin 2x$ is a root of a quadratic equation with integer coefficients.";
   break;
  case "5c22220699512fd482":
   c.en.text="Positive real numbers $a_1,\\ldots,a_n,k$ satisfy\n$$\\begin{aligned}\na_1+\\ldots+a_n&=3k,\\\\\na_1^2+\\ldots+a_n^2&=3k^2,\\\\\na_1^3+\\ldots+a_n^3&>3k^3+k.\n\\end{aligned}$$\nProve that two of $a_1,\\ldots,a_n$ differ by more than $1$.";
   break;
  case "5dcbe02c48d2564e9a":
   c.en.text="Find all real triples $(x,y,z)$ satisfying\n$$\\begin{aligned}\n1+x^4&\\le2(y-z)^2,\\\\\n1+y^4&\\le2(z-x)^2,\\\\\n1+z^4&\\le2(x-y)^2.\n\\end{aligned}$$";
   break;
  case "7d917573317b1e94dd":
   c.en.text="A sequence $a_1,a_2,\\ldots$ satisfies $1<a_1<2$ and $a_{k+1}=a_k+k/a_k$ for each positive integer $k$. Prove that there is at most one pair of indices $i<j$ for which $a_i+a_j$ is an integer.";
   break;
  case "47272678ab21c8508a":
   c.en.text="Let $f(x)=x^2+bx+1$ for some real number $b$. Across all possible values of $b$, find all possible values for the number of integers $x$ that satisfy $f(f(x)+x)<0$. That is, if some values of $b$ give $180$ integer solutions for $x$ and other values of $b$ give $314$ integer solutions for $x$, and these are the only possibilities, the two answers would be $180$ and $314$.";
   break;
  case "9282f3d69775ce3c07":
   c.en.text="The sum of $n$ real numbers is $0$, and the sum of their squares is $1$. Prove that there exist two numbers whose product is at most $-\\dfrac1n$.";
   break;
  case "2154e17c3038d9efef":
   c.en.text="Two sequences $(a_n)$ and $(b_n)$ satisfy $a_1=1$, $b_1=2$ and\n$$\\begin{gathered}\na_{n+1}=\\frac{1+a_n+a_nb_n}{b_n},\\\\\nb_{n+1}=\\frac{1+b_n+a_nb_n}{a_n}.\n\\end{gathered}$$\nProve that $a_{2008}<5$.";
   break;
  case "5ca8a52526104bf52a":
   c.en.text="For a fixed positive integer $n$, find the largest real constant $k$, possibly depending on $n$, such that the following inequality holds for all real $x_1,\\ldots,x_n$.\n$$\\begin{aligned}\n&\\sqrt{x_1^2+x_2^2+\\cdots+x_{n-1}^2+x_n^2}\\\\\n&\\quad\\ge k\\min\\left(\n\\begin{array}{l}\n|x_1-x_2|,\\\\\n|x_2-x_3|,\\ \\ldots,\\\\\n|x_{n-1}-x_n|,\\\\\n|x_n-x_1|\n\\end{array}\n\\right).\n\\end{aligned}$$\nHere $\\min$ denotes the least of the listed numbers.";
   break;
  case "355442368c993adf03":
   c.en.text="Denote by $\\lfloor x\\rfloor$ the greatest integer less than or equal to $x$. Let $m\\ge2$ be an integer, and let $s$ be a real number between $0$ and $1$. Define an infinite sequence of real numbers $a_1,a_2,a_3,\\ldots$ by setting $a_1=s$ and\n$$a_k=ma_{k-1}-(m-1)\\lfloor a_{k-1}\\rfloor$$\nfor all $k\\ge2$. For example, if $m=3$ and $s=\\frac58$, then we get\n$$\\begin{aligned}\na_1&=\\frac58,&a_2&=\\frac{15}{8},\\\\\na_3&=\\frac{29}{8},&a_4&=\\frac{39}{8},\\ldots\n\\end{aligned}$$\nand so on.\nCall the sequence $a_1,a_2,a_3,\\ldots$ orderly if we can find rational numbers $b,c$ such that $\\lfloor a_n\\rfloor=\\lfloor bn+c\\rfloor$ for all $n\\ge1$. With the example above where $m=3$ and $s=\\frac58$, we get an orderly sequence since\n$$\\lfloor a_n\\rfloor=\\left\\lfloor\\frac{3n}{2}-\\frac32\\right\\rfloor$$\nfor all $n$. Show that if $s$ is an irrational number and $m\\ge2$ is any integer, then the sequence $a_1,a_2,a_3,\\ldots$ is not an orderly sequence.";
   break;
  case "35fbc1c6119d9535ed":
   c.en.text="Consider real sequences $(a_n)_{n\\ge0}$ with $a_0=1$, $a_1=3$ and $a_0+\\cdots+a_{n-1}\\ge3a_n-a_{n+1}$ for each integer $n\\ge1$. Find the largest constant $M$ such that every such sequence satisfies $a_{n+1}/a_n>M$ for every integer $n\\ge0$.";
   break;
  case "917e62455eb946c637":
   c.en.text="Let $n$ be a positive integer and $x_1,\\ldots,x_n$ belong to $[-1,\\infty)$, with $\\sum x_i=\\sum x_i^{2025}=0$. What is the greatest possible number of these numbers equal to $-1$?";
   break;
  case "06ee1e92ffcdf9f128":
   c.en.text="Let $f$ be a cubic polynomial. Call a triple $(a,b,c)$ of distinct numbers a cycle if $f(a)=b$, $f(b)=c$ and $f(c)=a$. Suppose there are eight cycles $(a_i,b_i,c_i)$, $1\\le i\\le8$, with all $24$ numbers distinct. Prove that the sums $a_i+b_i+c_i$ take at least three distinct values.";
   break;
  case "35acc03a837a3b5ad9":
   c.en.text="Real numbers $a,b,c,d$ all have absolute value greater than $1$ and satisfy\n$$\\begin{aligned}\n&abc+abd+acd+bcd\\\\\n&\\quad+a+b+c+d=0.\n\\end{aligned}$$\nProve that\n$$\\begin{aligned}\n&\\frac1{a-1}+\\frac1{b-1}\\\\\n&\\quad+\\frac1{c-1}+\\frac1{d-1}>0.\n\\end{aligned}$$";
   break;
  case "c79b9b710ea3065ec3":
   c.en.text="Let $a_1,\\ldots,a_{2n}$ be positive real numbers. Set $s=a_1+a_3+\\cdots+a_{2n-1}$, $t=a_2+a_4+\\cdots+a_{2n}$, and $x_k=a_k+a_{k+1}+\\cdots+a_{k+n-1}$ for $1\\le k\\le2n$, with $a_{2n+j}=a_j$ for $1\\le j\\le n-1$. Prove that $s/x_1+t/x_2+s/x_3+t/x_4+\\cdots+s/x_{2n-1}+t/x_{2n}>2n^2/(n+1)$.";
   break;
  case "edd1cf9b56850740b1":
   c.en.text="Let $\\lambda_1,\\ldots,\\lambda_n$ be real numbers and define\n$$g(\\theta)=\\sum_{k=1}^n\\lambda_k\\cos(k\\theta).$$\nSuppose $g(\\theta)\\ge-1$ for every real $\\theta$. Prove that\n$$\\sum_{k=1}^n\\lambda_k\\le n.$$";
   if(c.zh.derivation)c.zh.derivation=c.zh.derivation.replace('而g(0)=Σa_k，','而 g(0)=Σλ_k，故结论成立。');
   break;
  case "ca740b7b533205465e":
   c.en.text="Write $\\mathbb N$ for the positive integers. For a real number $\\alpha$, call $q\\in\\mathbb N$ a good denominator if there is an integer $p$ with $|\\alpha-p/q|\\le1/q^2$. Let $D_\\alpha$ be the set of all good denominators. Prove that if $2^k+1\\in D_\\alpha$ for every $k\\in\\mathbb N$, then $D_\\alpha=\\mathbb N$.";
   break;
  case "8a8035533297dd4618":
   c.en.text="Two sequences $(a_n)_{n\\ge0}$ and $(b_n)_{n\\ge0}$ have initial values $a_0=1$ and $b_0=0$. For every integer $n\\ge0$,\n$$\\begin{cases}\na_{n+1}=7a_n+6b_n-3,\\\\\nb_{n+1}=8a_n+7b_n-4.\n\\end{cases}$$\nProve that $a_n$ is a perfect square for every nonnegative integer $n$.";
   {
    const sync=s=>s.replace('n=0时第一递推式与a_1=4迫b_0=0。','由初值 b_0=0，在第一式中取 n=0 即得 a_1=4。').replace('因此原额外初值一致','与原递推式算出的前两项相符');
    if(c.zh.derivation)c.zh.derivation=sync(c.zh.derivation);
    for(const r of c.zh.routes)for(const step of r.steps)for(const k of ['ask','why','setup'])if(step[k])step[k]=sync(step[k]);
   }
   break;
  case "d0743471e2a88b219f":
   c.en.text="Find all triples $(x,y,z)$ of positive integers such that $x^{y^z}=y^{x^z}$. Exponentiation associates to the right, so $4^{3^2}=4^9=262144$.";
   break;
  case "7ee9dc8ea00b5b5d02":
   c.en.text="Let $n$ be a positive integer. Consider a polynomial\n$$\\begin{aligned}\nP(x)&=a_{2n}x^{2n}+a_{2n-1}x^{2n-1}\\\\\n&\\quad +\\cdots+a_1x+a_0,\n\\end{aligned}$$\nwhose coefficients $a_i$ all lie in $[100,101]$. What is the smallest $n$ for which such a polynomial can have a real root?";
   break;
  case "d370c7da1631eda756":
   c.en.text="Ten distinct positive integers $a_1,\\ldots,a_{10}$ are each at least $3$ and have sum $678$. Can the sum of the remainders obtained by dividing the same positive integer $n$ by the following $20$ numbers equal $2012$?\n$$\\begin{gathered}\na_1,a_2,\\ldots,a_{10},\\\\\n2a_1,2a_2,\\ldots,2a_{10}\n\\end{gathered}$$";
   break;
  case "d0793431d019ce55d8":
   c.en.text="For all positive real numbers $b,c$, prove that\n$$\\begin{aligned}\n&(b-c)^{2011}(b+c)^{2011}(c-b)^{2011}\\\\\n&\\quad\\geqslant (b^{2011}-c^{2011})(b^{2011}+c^{2011})\\\\\n&\\qquad {}\\cdot(c^{2011}-b^{2011}).\n\\end{aligned}$$";
   break;
  case "7239f19137a93f8942":
   c.en.text="Determine whether there exists a function $f$ defined on the set of all positive real numbers and taking positive values such that\n$$f(x+ y) \\geq y f(x)+ f(f(x))$$\nfor all positive $x$ and $y$?";
   break;
  case "ea1f044e35f9afc52b":
   c.en.text="Let $n$ be a positive integer. Find all pairs of nonzero real polynomials $f,g$ of degrees $n,n+1$ respectively such that $f(x)^2-f(x^2)=g(x)$ for every real $x$.";
   break;
  case "90a3d4b923f31486f1":
   c.en.text="Let $P(x)$ be a polynomial with integer coefficients. Suppose that for all polynomials $F,G,Q$ with integer coefficients, if\n$$P(Q(x))=F(x)G(x),$$\nthen at least one of $F$ and $G$ is constant. Prove that $P$ is constant.";
   break;
  case "2c469dc6ffa40c4c08":
   c.en.text="Find all functions $f:\\mathbb R\\to\\mathbb R$ satisfying the following equation for all real $x,y$.\n$$\\begin{aligned}\n&f(f(y))+f(x-y)\\\\\n&\\qquad=f(xf(y)-x).\n\\end{aligned}$$";
   break;
  case "f879c7fbd61e156d79":
   c.en.text="Find all ordered pairs of distinct real numbers $(x,y)$ satisfying\n$$\\begin{aligned}\nx^{100}-y^{100}&=2^{99}(x-y),\\\\\nx^{200}-y^{200}&=2^{199}(x-y).\n\\end{aligned}$$";
   break;
  case "41f2762ace19971547":
   c.en.text="A function $f$ maps ordered pairs of nonzero real numbers to positive real numbers. The following identities hold whenever all terms are defined.\n$$\\begin{aligned}\nf(ab,c)&=f(a,c)f(b,c),\\\\\nf(a,bc)&=f(a,b)f(a,c),\\\\\nf(a,1-a)&=1.\n\\end{aligned}$$\nProve that\n$$\\begin{gathered}\nf(a,a)=f(a,-a)=1,\\\\\nf(a,b)f(b,a)=1.\n\\end{gathered}$$";
   break;
  case "4d9eab89f42ad04941":
   c.en.text="Let $M$ be the set of all functions $f:\\mathbb R\\to\\mathbb R$ for which $f(2f(x)+x)+f(x)=4x-4$ for every real $x$.\n(a) Prove that $M$ is nonempty.\n(b) Find all real $a$ such that $f(a)=0$ for at least one $f\\in M$.\n(c) Find all real $a$ such that $f(a)=0$ for every $f\\in M$.";
   break;
  case "07567c16b3de0b92b7":
   c.en.text="Let $f(x)=x-\\frac1x$, $f^1(x)=f(x)$ and $f^n(x)=f(f^{n-1}(x))$ for $n\\ge2$. For each positive integer $n$, let $d_n$ be the least possible degree of $q$ among all representations $f^n(x)=p(x)/q(x)$ by polynomials $p,q$ with $q\\not\\equiv0$. Find $d_n$.";
   break;
  case "66f354f0ed12eb0623":
   c.en.text="A function $f:\\mathbb R\\to\\mathbb R$ satisfies $f(x)^2\\le f(y)$ for all real numbers $x>y$. Prove that the range of $f$ is contained in $[0,1]$.";
   break;
  case "b8dcbed2361d4dabfb":
   c.en.text="Find all triples of real numbers $(a,b,c)$ such that for all real $x,y,z$,\n$$\\begin{aligned}\n&|ax+by+cz|+|bx+cy+az|\\\\\n&\\qquad{}+|cx+ay+bz|\\\\\n&\\qquad=|x|+|y|+|z|.\n\\end{aligned}$$";
   break;
  case "de309fdff6456b4645":
   c.en.text="An infinite real sequence satisfies the following for every positive integer $n$:\n$$\\begin{aligned}\na_{n+7}&=a_{n+6}-a_{n+4}+a_{n+3}\\\\\n&\\quad-a_{n+1}+a_n.\n\\end{aligned}$$\nWith $S_n=a_1+\\cdots+a_n$, prove that $S_n/n$ converges.";
   break;
  case "1307e1b47828ddb682":
   c.en.text="Let $x_0,x_1,\\ldots,x_{2014}$ be real numbers such that $x_i+x_j\\le 2j$ whenever $i<j$. Find the greatest possible value of $x_0+x_1+\\cdots+x_{2014}$.";
   break;
  case "15468721927d532bee":
   c.en.text="Let $f:\\mathbb R\\to\\mathbb R$. Suppose that, for all real numbers $x,y$, the function $f$ satisfies\n$$\\begin{aligned} f(2x)={}& f\\left(\\sin\\left(\\frac{\\pi x}2+\\frac{\\pi y}2\\right)\\right) \\\\ &+f\\left(\\sin\\left(\\frac{\\pi x}2-\\frac{\\pi y}2\\right)\\right),\\end{aligned}$$\n$$\\begin{aligned}f(x^2-y^2)={}&(x+y)f(x-y)\\\\ &+(x-y)f(x+y).\\end{aligned}$$\nShow that these conditions uniquely determine\n$$f(1990+1990^{1/2}+1990^{1/3})$$\nand give its value.";
   break;
  case "7bff14a325803dd898":
   c.en.text="For a real number $x$, let $[x]$ be the greatest integer not exceeding $x$ and let $\\{x\\}=x-[x]$ be its fractional part. For instance, $[2.5]=2$. Suppose that $a>1$ and\n$$[a-1]\\cdot[a^2+a+1]=[a^3-1].$$\nProve that $3\\{a\\}[a]^2<1$.";
   break;
  case "b281c29ece09beeefb":
   c.en.text="Let $a,b,c$ be positive real numbers satisfying $ab+bc+ca=1$. Prove that\n$$\\begin{aligned}\n&\\sqrt{a+\\frac1a}+\\sqrt{b+\\frac1b}+\\sqrt{c+\\frac1c}\\\\\n&\\qquad\\ge 2(\\sqrt a+\\sqrt b+\\sqrt c).\n\\end{aligned}$$";
   break;
  case "af5c828115f51c48e6":
   c.en.text="Let $a,b$ be positive integers. Prove that for every positive integer $n$, the number $(a^2+b^2)^n$ can be expressed as a sum of $n+1$ positive integers, each of which is a perfect square or twice a perfect square.";
   break;
  case "5e5ccdb50d84f19f71":
   c.en.text="For $x>0$, find all possible values of\n$$[1000x]\\cdot\\left[\\frac1x\\right].$$\nHere $[a]$ denotes the greatest integer not exceeding $a$.";
   break;
  case "e770122f163cd813d7":
   c.en.text="Positive real numbers $a,b,c,d$ satisfy $abc+abd+acd+bcd=1$. Find all possible values of\n$$\\begin{gathered}\n(ab+cd)(ac+bd)\\\\\n{}\\cdot(ad+bc)\n\\end{gathered}.$$";
   break;
  case "30270c8f892805282f":
   c.en.text="Let $x,y$ be real numbers with $x,y\\ge1$. Suppose that for every positive integer $n$,\n$$\\left[\\frac xy\\right]=\\frac{[nx]}{[ny]}.$$\nHere $[a]$ denotes the greatest integer not exceeding $a$. Prove that either $x=y$ or $x,y$ are integers and $y$ divides $x$.";
   break;
  case "838ad49d427309d5af":
   c.en.text="Consider all quadratic functions $f(x)=ax^2+bx+c$ such that $a<b$ and $f(x)\\ge0$ for every real $x$. Find the minimum of\n$$\\frac{a+b+c}{b-a}$$";
   break;
  case "70901fdfaeeabc6795":
   c.en.text="Write $n$ real numbers $x_1<\\cdots<x_n$ in a row. Write a permutation $y_1,\\ldots,y_n$ of these numbers in a second row. Suppose $x_1+y_1<\\cdots<x_n+y_n$. Prove that $x_i=y_i$ for every $1\\le i\\le n$.";
   break;
  case "7f1b8583735c72e604":
   c.zh.text="设实数 $p_1,p_2,q_1,q_2$（也可依次记为 $a,A,b,B$）满足\n$$\\begin{aligned}\n&(q_1-q_2)^2\\\\\n&\\quad{}+(p_1-p_2)(p_1q_2-p_2q_1)<0.\n\\end{aligned}$$\n证明二次多项式 $x^2+p_1x+q_1$ 和 $x^2+p_2x+q_2$ 都有实根，并且每个多项式的两个根之间有另一个多项式的一个根。";
   break;
  case "cccf337768ff4b9e91":
   c.en.text="Let $n$ be a positive integer that can be represented both as $[a\\sqrt{10}]$ for some positive integer $a$ and as $[b\\sqrt{11}]$ for some positive integer $b$. Prove that $n$ can also be represented as $[c(11\\sqrt{10}-10\\sqrt{11})]$ for some positive integer $c$. Here $[x]$ denotes the greatest integer not exceeding $x$.";
   break;
  case "09eaad3ade2e74ca76":
   c.en.text="For every pair of nonzero integers $a,b$, must the following system have at least one solution?\n$$\\begin{cases}\n\\tan(13x)\\tan(ay)=1,\\\\\n\\tan(21x)\\tan(by)=1\n\\end{cases}$$";
   break;
  case "7984a640a18adc25c8":
   c.en.text="Find the greatest real $c$, or prove none exists, such that every root $\\alpha$ of every polynomial $P(x)=a_nx^n+\\cdots+a_1x+a_0$ with complex coefficients, positive integer $n$, and $|a_0|=\\cdots=|a_n|>0$ satisfies $|\\alpha|>c$.";
   break;
  case "3e2f1361808dfbed93":
   c.en.text="Real numbers $a,b,c,d$ satisfy $abcd=1$ and $a+b+c+d=1/a+1/b+1/c+1/d$. Prove that at least two of the six numbers $ab,ac,ad,bc,bd,cd$ are equal.";
   break;
  case "b1247fa0847962aca4":
   c.en.text="Find all positive integer solutions of the system\n$$\\begin{cases}\n3x^2+6y^2+5z^2=1997,\\\\\n3x+6y+5z=161.\n\\end{cases}$$";
   break;
  case "013e4fc6c1bab1ed3a":
   c.en.text="Let $a_1,a_2,a_3$ be arbitrary real numbers. For $n>3$, define $a_n$ by\n$$a_n=\\frac{a_{n-1}+a_{n-2}+a_{n-3}}{3}.$$\nProve that $(a_n)$ converges.";
   break;
  case "72aa21045f51b3716c":
   c.en.text="Let $f:\\mathbb R\\to\\mathbb R$ satisfy $f(1)=2$ and, for all real $x,y$,\n$$f(xy)=f(x)f(y)-f(x+y)+1.$$\n(a) Determine $f(m)$ for every integer $m$.\n(b) Determine $f(r)$ for every rational number $r$.";
   break;
  case "dc09537389520024c7":
   c.en.text="Let $(a_n)_{n\\ge1}$ be an infinite sequence of positive numbers. Call the sequence lacunary if there exists $q>1$ such that $a_{n+1}/a_n\\ge q$ for every positive integer $n$. Call it sparse if some positive integer $k$ bounds the number of terms in every open interval $(x,2x)$ with $x>0$.\n(a) Is every lacunary sequence sparse?\n(b) Is every strictly increasing sparse sequence lacunary?";
   break;
  case "ce51e94f6daeb3c8e9":
   c.en.text="Let $(a_n)_{n\\ge0}$ and $(b_n)_{n\\ge0}$ be sequences defined by $a_{n+2}=a_{n+1}+a_n$, $n=0,1,\\ldots$, $a_0=1$, $a_1=2$, and $b_{n+2}=b_{n+1}+b_n$, $n=0,1,\\ldots$, $b_0=2$, $b_1=1$. How many distinct integers do the sequences have in common?";
   break;
  case "87b9a9928121b6fd27":
   c.en.text="Positive real numbers $a,b,c,d$ satisfy\n$$2(a+b+c+d)\\ge abcd.$$\nProve that\n$$a^2+b^2+c^2+d^2\\ge abcd.$$";
   break;
  case "59c5567e62e89aa452":
   c.en.text="Define a sequence by $f_1=1$, $f_2=2$ and $f_{n+2}=f_{n+1}+f_n$ for every positive integer $n$. What is the greatest possible number of consecutive terms of a strictly increasing arithmetic progression that can all belong to this sequence?";
   break;
  case "f0c82ffb3adaf40bd3":
   c.zh.text="设 $x_1,x_2,x_3,x_4,x_5$ 为正实数，依次记为 $a,b,c,d,e$。证明\n$$\\begin{aligned}\n&(x_1+x_2+x_3+x_4+x_5)^2\\\\\n&\\quad\\geq 4\\bigl(x_1x_2+x_2x_3+x_3x_4\\\\\n&\\qquad\\quad{}+x_4x_5+x_5x_1\\bigr).\n\\end{aligned}$$";
   break;
  case "7f31f0ec6223974b36":
   c.en.text="Let $a,b,c\\in[0,1]$. Prove that\n$$\\begin{aligned}\n&a^{14}-a^9b^5+b^{14}-b^9c^5\\,\\\\\n&\\qquad{}+c^{14}-c^9a^5\\leq 1.\n\\end{aligned}$$";
   break;
  case "8a50061af9c4932504":
   c.en.text="In each part, determine whether there exist real numbers $a,b$ with the stated properties.\n(a) $a+b$ is rational, but $a^n+b^n$ is irrational for every integer $n\\ge2$.\n(b) $a+b$ is irrational, but $a^n+b^n$ is rational for every integer $n\\ge2$.";
   break;
  case "02867f476746b36eff":
   c.en.text="Consider a sequence $a_1,a_2,\\ldots$.\n(a) Prove that it is an arithmetic progression if $\\frac{a_{i-1}+a_i+a_{i+1}}3=a_i$ for every integer $i>1$.\n(b) Must it be an arithmetic progression if $\\frac{a_{i-2}+a_{i-1}+a_i+a_{i+1}+a_{i+2}}5=a_i$ for every integer $i>2$?";
   break;
  case "775f0d74345e2d38f7":
   c.en.text="Let $f:(\\mathbb R\\setminus\\{0\\})^2\\to\\mathbb R_{>0}$. Suppose that for all nonzero real numbers $x,y,z$,\n(i) $f(xy,z)=f(x,z)f(y,z)$,\n(ii) $f(x,yz)=f(x,y)f(x,z)$,\nand that, for all real $x\\notin\\{0,1\\}$,\n(iii) $f(x,1-x)=1$.\nProve both conclusions.\n(a) $f(x,x)=f(x,-x)=1$ for every nonzero real $x$.\n(b) $f(x,y)f(y,x)=1$ for all nonzero real numbers $x,y$.";
   break;
  case "5f8488e50dcfb1171b":
   c.en.text="Let $\\mathbb R_{>0}$ denote the set of positive real numbers. Find all pairs of functions $f,g:\\mathbb R_{>0}\\to\\mathbb R_{>0}$ satisfying both equations for every $x,y>0$.\n$$\\begin{gathered}\n(f(x)+y-1)(g(y)+x-1)\\\\\n{}=(x+y)^2,\n\\end{gathered}$$\n$$\\begin{aligned}&(-f(x)+y)(g(y)+x)\\\\&\\quad=(x+y+1)(y-x-1).\\end{aligned}$$";
   break;
  case "7a83b24e2a3cf6a9ee":
   c.en.text="For any three distinct positive integers $a,b,c$, does there always exist a quadratic polynomial with integer coefficients and positive leading coefficient that takes the values $a^3,b^3,c^3$ at three integer arguments, respectively?";
   break;
  case "21f048cf0c688db6fa":
   c.en.text="Arrange $2026$ distinct irrational numbers in a circle. For every neighboring pair $a,b$, compute $ab/(a-b)$. Can exactly one of the $2026$ results be irrational?";
   break;
  case "bb6b9a3be84cd30069":
   c.en.text="Find the number of real roots of the equation\n$$\\begin{aligned}\n&|x|+|x+1|+\\cdots+|x+2018|\\\\\n&\\quad{}=x^2+2018x-2019.\n\\end{aligned}$$";
   break;
  case "6e38f8944b461f1a2d":
   c.en.text="An infinite increasing arithmetic progression has the property that the product of any two distinct terms is also a term. Prove that all its terms are integers.";
   break;
  case "048dda41349dda91e2":
   c.en.text="Let $a_1,a_2,\\ldots,a_{2016}$ be real numbers satisfying $9a_i>11a_{i+1}^2$ for $i=1,2,\\ldots,2015$.\nFind the maximum value of\n$$\\begin{aligned}\n&(a_1-a_2^2)(a_2-a_3^2)\\cdots\\\\\n&\\quad\\cdot(a_{2015}-a_{2016}^2)\\\\\n&\\quad\\cdot(a_{2016}-a_1^2).\n\\end{aligned}$$";
   {
    // The given inequality is strict. Its witness also satisfies the strict bound.
    const witness=s=>s.replace(/(9a_i=(?:9\/2|\{\\boxed\{\\color\{#066359\}\{\\scriptsize [1-9]\}\}\}))\\ge(?=11\/4=11a_|\{\\boxed)/g,'$1>');
    for(const text of [c.zh,c.en]){
     if(text.derivation)text.derivation=witness(text.derivation);
     for(const r of text.routes)for(const step of r.steps)for(const k of ['ask','why','setup'])if(step[k])step[k]=witness(step[k]);
    }
   }
   break;
  case "7fe7e2d8e03f223594":
   c.en.text="Let $0<\\alpha<1$ be irrational. Prove that no positive integers $m,n$ satisfy $\\lfloor m/\\alpha\\rfloor=\\lfloor n/(1-\\alpha)\\rfloor$. Here $\\lfloor x\\rfloor$ denotes the greatest integer not exceeding $x$.";
   break;
  case "c7e99031f004ab5951":
   c.en.text="Let $a>0$. The first three terms of a sequence $(x_n)$ are given below. Each subsequent term is obtained by adding $a$ to the preceding term and taking the square root.\n$$\\begin{aligned}\nx_1&=\\sqrt{a+\\sqrt a},\\\\\nx_2&=\\sqrt{a+\\sqrt{a+\\sqrt a}},\\\\\nx_3&=\\sqrt{a+\\sqrt{a+\\sqrt{a+\\sqrt a}}}.\n\\end{aligned}$$\nFind $\\lim_{n\\to\\infty}x_n$.";
   break;
  case "487e68faa9194c18c4":
   c.en.text="A sequence $(x_n)_{n\\ge1}$ has $x_1>1$ and satisfies\n$$x_{n+1}=\\frac{x_n^2}{x_n-1}.$$\nFind $\\lim_{n\\to\\infty} n/x_n$.";
   break;
  case "01f42078b693bd8433":
   c.en.text="Find all real polynomials $P$ satisfying the identity $P(x)-P'(x)=x^2$, where $P'$ is the derivative of $P$.";
   break;
  case "c03096405d85034436":
   c.en.text="Let $f,g$ be continuous periodic functions on $\\mathbb R$ with a common period $T$. Suppose that\n$$\\lim_{x\\to+\\infty}\\bigl(f(x)-g(x)\\bigr)=0.$$\nProve that $f(x)=g(x)$ for every real $x$.";
   break;
  case "eda35210a05e41b8b2":
   c.en.text="Evaluate the limit\n$$\\lim_{x\\to0}\\frac{1-\\cos x\\cos 2x\\cos 3x}{1-\\cos x}.$$";
   break;
  case "317e4680f557b53ebc":
   c.en.text="Determine all functions $f:\\mathbb R\\to\\mathbb R$ that satisfy the inequality\n$$|f(x+h)-f(x)|\\le h^2$$\nfor all real numbers $x$ and $h$.";
   break;
  case "06f8dea2e63226f849":
   c.en.text="Quadratic polynomials $P,Q,R$ have positive leading coefficients and each has two distinct roots. The polynomial $P+Q$ takes equal values at the roots of $R$, $Q+R$ takes equal values at the roots of $P$, and $P+R$ takes equal values at the roots of $Q$. Prove that the sum of the two roots is the same for all three polynomials.";
   break;
  case "4e1b932efa886a2dde":
   c.en.text="Let $[x]$ be the greatest integer not exceeding $x$.\n(a) Find all real solutions of $[x]^2-x=-0.99$.\n(b) Prove that for every $a\\le-1$, the equation $[x]^2-x=a$ has no real solutions.";
   break;
  case "c3348b7666352fafb9":
   c.en.text="Find all functions $f:\\mathbb R\\to\\mathbb R$ satisfying the following equation for all real $x,y$.\n$$\\begin{aligned}\n&f\\big((x-y)^2\\big)\\\\\n&\\quad=x^2-2yf(x)+\\big(f(y)\\big)^2.\n\\end{aligned}$$";
   break;
  case "a3fc265f615223f709":
   c.en.text="Anya's home, Borya's home and their school lie on a straight road. Anya leaves home at 8 a.m. every day and walks to school. One morning Borya starts running toward school at 8 a.m. and catches up with her after $30$ minutes. The next morning he starts at 8:10 a.m. and catches up with her $40$ minutes after leaving home. When should Borya leave to reach Anya just as she steps out of her house? Each travels at a constant speed.";
   break;
  case "f58ab9e50bb09a013d":
   c.en.text="Let $0<a<1$. Find all real solutions of $a^{[x]}+\\log_a\\{x\\}=x$. Here $[x]=\\lfloor x\\rfloor$ and $\\{x\\}=x-[x]$ denote the integer and fractional parts of $x$, respectively.";
   break;
  case "0da85415927b048fc2":
   c.en.text="For a real number $x$, both $S=\\sin 64x+\\sin 65x$ and $C=\\cos 64x+\\cos 65x$ are rational. Prove that at least one of these sums has two rational summands.";
   break;
  case "9588eb57973f4e041b":
   c.en.text="Find all real numbers $x$ such that $3^x+3^{[x]}+3^{\\{x\\}}=4$. Here $[x]=\\lfloor x\\rfloor$ and $\\{x\\}=x-[x]$ denote the integer and fractional parts of $x$, respectively.";
   break;
  case "616d0065bf6ebeff16":
   c.en.text="Seven distinct numbers with sum $10$ are written on a board. Petya multiplies each number by the sum of the other six. The seven products take exactly four distinct values. Determine one of the numbers on the board.";
   break;
  case "268a8953e90d526bc0":
   c.en.text="Rabbit was hurrying to meet Eeyore when Winnie-the-Pooh and Piglet unexpectedly visited. Rabbit offered them refreshments. Pooh tied Piglet's mouth with a napkin and ate all $10$ pots of honey and $22$ cans of condensed milk himself, taking $2$ minutes per pot and $1$ minute per can. On learning there were no more sweets, he left with Piglet. Rabbit realized he would not have been late if Pooh had shared with Piglet, who takes $5$ minutes per pot of honey and $3$ minutes per can of milk. Find the least time in which the two guests could have consumed these supplies. A pot or a can may be divided into arbitrary portions.";
   break;
  case "f93ec6832770cbd80b":
   c.en.text="The numbers $3,9,15$ are on a board. In one move, add two of the current numbers, subtract the third, and replace that third number with the result. After several moves the smallest number on the board is $2013$. Find the other two numbers.";
   break;
  case "db3b975a26b8a62e62":
   c.en.text="A function $f$ is defined on $\\mathbb R$. For every real $x$,\n$$\\begin{aligned}\nf(x+2)&=f(2-x),\\\\\nf(x+7)&=f(7-x).\n\\end{aligned}$$\nProve that $f$ is periodic.";
   break;
  case "bfe03c22dcaf573c20":
   c.en.text="Suppose that $x^3+ax^2+bx+c=0$ has three real roots. Prove that if $-2\\le a+b+c\\le0$, at least one of its roots lies in $[0,2]$.";
   break;
  case "b7a8e6fa94dd0d4123":
   c.en.text="Three distinct real numbers have sum $6$, and the sum of their pairwise products is $9$. Prove that all three numbers are positive.";
   break;
  case "2b0f4845b822d7c207":
   c.en.text="Suppose that $x^2+ax+b=0$ has two distinct real roots. Prove that the following equation has four distinct real roots.\n$$x^4+ax^3+(b-2)x^2-ax+1=0$$";
   break;
  case "49f634c6d3d29ccfa9":
   c.en.text="Nonzero real numbers $x,y$ satisfy $x^4-y^4>x$ and $y^4-x^4>y$. Determine all possible signs of $xy$.";
   break;
  case "3a52dc5a0fb649fcdf":
   c.en.text="Nine monic quadratics are written on a board.\n$$\\begin{gathered}\nx^2+a_1x+b_1,\\qquad x^2+a_2x+b_2,\\\\\n\\ldots,\\qquad x^2+a_9x+b_9.\n\\end{gathered}$$\nThe coefficients $a_1,\\ldots,a_9$ and $b_1,\\ldots,b_9$ each form an arithmetic progression. The sum of the nine polynomials has at least one real root. What is the greatest possible number of these quadratics that have no real roots?";
   break;
  case "b3922e5b53276849ef":
   c.en.text="Three pirates divide their diamonds at dusk. Bill and Sam take $12$ each, and John gets the rest. During the night Bill steals one diamond from Sam, Sam steals one from John, and John steals one from Bill. As a result, the average weight of Bill's diamonds decreases by $1$ carat, Sam's decreases by $2$ carats, and John's increases by $4$ carats. How many diamonds did John receive?";
   break;
  case "c2f0a3972764b522d1":
   c.en.text="A fraction has positive integer numerator and denominator. Adding $3$ to the numerator and $2$ to the denominator makes the fraction smaller. Give an example and explain why the value decreases.";
   break;
  case "de837964863744acce":
   c.en.text="Real numbers $x,y,z$ satisfy $x^2+y^2+z^2=1$. Prove that\n$$(x-y)(y-z)(x-z)\\leqslant\\frac1{\\sqrt 2}.$$";
   break;
  case "37956fe7ce6a328abf":
   c.en.text="The sequence $(x_n)$ is defined by\n$$\\begin{aligned}\nx_1&=x_2=1,\\\\\nx_{n+2}&=x_{n+1}+x_n\\\\\n&\\quad{}+2\\sqrt{x_{n+1}x_n+3}.\n\\end{aligned}$$\nProve that all its terms are integers.";
   break;
  case "90339a9bc270c16c3e":
   c.en.text="Petya arranges ten cards numbered $1$ through $10$ in a row. For each adjacent pair bearing numbers $x,y$, he writes down $1/(x+y)$. Prove that the sum of the numbers he writes down is greater than $0.75$.";
   break;
  case "4337c83e7b0a02222f":
   c.en.text="For a complex number $\\omega$ of modulus $1$, let $z=(\\omega+2)^3(\\omega-3)^2$. Find the largest possible value of $|z|$.";
   break;
  case "3c5f6015b4bfa7b91b":
   c.en.text="Find all solutions of the following system with $x,y,z\\in[0,\\pi/2]$.\n$$\\begin{cases}\n\\sin x\\cos y=\\sin z,\\\\\n\\cos x\\sin y=\\cos z.\n\\end{cases}$$";
   break;
  case "c601c4da1fb5de8b16":
   c.en.text="Solve the equation\n$$\\begin{aligned}\n&\\sin x+\\sin^3 x+2008\\sin^5 x\\\\\n&=\\cos 2x+\\cos^3 2x\\\\\n&\\quad+2008\\cos^5 2x.\n\\end{aligned}$$";
   break;
  case "37e2ce3016fd850b6e":
   c.en.text="Let $(a_n)_{n\\ge0}$ be a real sequence with $a_0=3$, $a_1=2$, $a_2=12$ and, for every integer $n\\ge0$,\n$$2a_{n+3}-a_{n+2}-8a_{n+1}+4a_n=0.$$\nProve that every term is a positive integer.";
   break;
  case "4e7bca49f7a2377fe6":
   c.en.text="Prove that $\\sum_{k=1}^{n^2}\\lfloor2\\sqrt{k}\\rfloor$ can be expressed as a polynomial in the positive integer $n$. Here $\\lfloor x\\rfloor$ denotes the greatest integer not exceeding $x$.";
   break;
  case "bb0f182c162c0c187e":
   c.en.text="Let $f$ be a quadratic polynomial such that $(f(x))^5-f(x)$ has exactly three distinct real roots. Find the $y$-coordinate of the vertex of the graph of $f$.";
   break;
  case "66d4abba51d5a19427":
   c.en.text="Let $f:\\mathbb R\\to\\mathbb R$ satisfy the following identity for all real $x,y$.\n$$\\begin{gathered}\nf(x)+f(y)\\\\\n=2f\\left(\\frac{x+y}{2}\\right)f\\left(\\frac{x-y}{2}\\right).\n\\end{gathered}$$\nMust $f$ be even?";
   break;
  case "869a2b592cf66c58a2":
   c.en.text="Let $p(x)=ax^2+bx+c$ with $a>100$. Over all such quadratic polynomials, what is the greatest possible number of integers $x$ satisfying $|p(x)|\\le50$?";
   break;
  case "9bfd766e2aace100f9":
   c.en.text="A set of $21$ distinct integers has the property that the sum of any $11$ of them is greater than the sum of the other $10$.\n(a) Prove that all $21$ integers are greater than $100$.\n(b) Find every such set containing $101$.";
   break;
  case "52eb20e702e108e352":
   c.en.text="A sequence of positive integers starts with $1$, followed by the next two even numbers $2,4$, the next three odd numbers $5,7,9$, and the next four even numbers $10,12,14,16$. Continue alternating odd and even blocks. Each new block contains one more term than the last and starts above the preceding term. Find the $n$th term.";
   break;
  case "ed9d38963c7c9053db":
   c.en.text="For a positive integer $n$, evaluate the sum\n$$\\begin{aligned}&1\\cdot1!+2\\cdot2!+3\\cdot3!+\\cdots\\\\&\\qquad+(n-1)(n-1)!+n\\cdot n!,\\end{aligned}$$\nwhere $n!=n(n-1)(n-2)\\cdots2\\cdot1$.";
   break;
  case "f4ef856124293de09d":
   c.en.text="Find all functions $f:\\mathbb R\\to\\mathbb R$ such that, for all real $x,y$,\n$$\\begin{gathered}\nf(f(y)+2+x)+f(f(y)-x)\\\\\n=yf(y)(x+1).\n\\end{gathered}$$";
   break;
  case "7666a9cf9fff17bfc7":
   c.en.text="A quadratic polynomial $f$ has two distinct real roots and satisfies $f(a^2+b^2)\\ge f(2ab)$ for all real $a,b$. Prove that $f$ has at least one negative root.";
   break;
  case "e97b8d7d5828aa47e0":
   c.en.text="For a polynomial $P$, both $P(P(x))$ and $P(P(P(x)))$ are strictly monotone on $\\mathbb R$. Prove that $P$ is strictly monotone on $\\mathbb R$.";
   break;
  case "7693f2ff65b04aedfc":
   c.en.text="For a positive integer $n$, put $(n!)^n$, $n^{n!}$ and $(n^n)!$ in order of magnitude and determine all cases of equality. Here $m!=1\\cdot2\\cdots m$ for each positive integer $m$.";
   break;
  case "2735d97039afb1d49b":
   c.zh.text="设 $f$ 为二次函数，$x,y,z$ 为两两不同的实数，依次记为 $a,b,c$，且 $f(x)=yz$、$f(y)=zx$、$f(z)=xy$。用 $x,y,z$ 显式表示 $f(x+y+z)$。";
   break;
  case "d624f58b72f1453b62":
   c.en.text="A real-valued function $f$ on $[1,+\\infty)$ satisfies the following inequalities for all $x\\ge1$.\n$$\\frac{f(2x)}{\\sqrt2}\\le f(x)\\le x.$$\nProve that $f(x)<\\sqrt{2x}$ for all $x\\ge1$.";
   break;
  case "516c699c9ea3169f4b":
   c.en.text="Suppose $a^2+b^2<(a-b)^2$ and $b^2+c^2<(b-c)^2$. Prove that $a^4+c^4<(a+c)^4$.";
   break;
  case "d0b1f96293262760e5":
   c.en.text="Monic quadratic polynomials $P,Q$ each have two distinct roots. The sum of the values of $Q$ at the roots of $P$ equals the sum of the values of $P$ at the roots of $Q$. Prove that $P$ and $Q$ have the same discriminant.";
   break;
  case "f3732d4b380c505266":
   c.en.text="On Mars a machine exchanges $m$ turiks for $m^2$ rubles for any integer $m\\ge35$. It also exchanges $n^2$ rubles for $n$ turiks for any positive integer $n\\le34$. Sasha starts with exactly $79$ turiks and no rubles. Can a finite sequence of exchanges leave Sasha with $2007$ rubles and no turiks?";
   break;
  case "b6fcb259c4612e26ea":
   c.en.text="Find all real pairs $(x,y)$ satisfying $x^3+y^3=1$ and $x^4+y^4=1$.";
   break;
  case "e0748d8f82891bd512":
   c.en.text="Consider the three quadratic polynomials with real coefficients\n$$\\begin{aligned}\nf_1(x)&=x^2+2a_1x+b_1,\\\\\nf_2(x)&=x^2+2a_2x+b_2,\\\\\nf_3(x)&=x^2+2a_3x+b_3.\n\\end{aligned}$$\nSuppose that $a_1a_2a_3=b_1b_2b_3>1$. Prove that at least one of them has two distinct real roots.";
   break;
  case "e6513ff2b1cb4d83cc":
   c.en.text="Let $x,y,z$ be positive real numbers with $xyz\\ge xy+yz+zx$. Prove that\n$$\\sqrt{xyz}\\ge\\sqrt{x}+\\sqrt{y}+\\sqrt{z}.$$";
   break;
  case "bfe3fee51b6883b96d":
   c.en.text="Find all real triples $(x,y,z)$ satisfying the system\n$$\\begin{aligned}\nx^3-y^2&=z^2-x,\\\\\ny^3-z^2&=x^2-y,\\\\\nz^3-x^2&=y^2-z.\n\\end{aligned}$$";
   break;
  case "5aba225960bd34ba5d":
   c.en.text="Let $f(x)=ax^2+bx+c$ be a quadratic polynomial. Suppose that $f(x)=x$ has no real solutions. Prove that $f(f(x))=x$ also has no real solutions.";
   break;
  case "c5636a24a5f1259a4f":
   c.en.text="Sergey claims to have found three distinct real numbers $x,y,z$ satisfying\n$$\\begin{gathered}\n\\frac{1}{x^2+x+1}+\\frac{1}{y^2+y+1}\\\\\n+\\frac{1}{z^2+z+1}=4.\n\\end{gathered}$$\nCan his claim be true?";
   break;
  case "d7b3bebd8aac741878":
   c.en.text="Let $u,v,w$ be positive real numbers satisfying\n$$u\\sqrt{vw}+v\\sqrt{wu}+w\\sqrt{uv}\\geq1.$$\nFind the minimum value of $u+v+w$.";
   break;
  case "9c84bc4879fe19ab17":
   c.en.text="Let $a,b$ be real numbers with $b>0$. The polynomial $x^2+ax+b$ has two distinct real roots, exactly one of which lies in $[-1,1]$. Prove that exactly one of the roots lies in the open interval $(-b,b)$.";
   break;
  case "4b32e98e72544d86d1":
   c.en.text="Let $a,b,c$ be real numbers in $[0,1]$. Prove that\n$$9abc+9\\geqslant 2(a+b+c)^2.$$";
   break;
  case "d07658fa8aca94169f":
   c.en.text="Write $1,\\frac12,\\frac13,\\ldots,\\frac1{1998},\\frac1{1999}$ on a blackboard. At each step erase two numbers $a,b$ and replace them by $ab+a+b$. Repeat until one number remains. Can that number be $2000$? Justify your answer.";
   break;
  case "e75e2d0eb2f1f47e12":
   c.en.text="Let $\\mathbb N$ be the set of positive integers. A function $f:\\mathbb N\\to\\mathbb N$ satisfies $f(1)=1$ and, for every positive integer $n$, $f(2n)=f(n)$ and $f(2n+1)=f(2n)+1$.\n(a) Find the maximum value $M$ of $f(n)$ for $1\\le n\\le1995$.\n(b) Find every $n$ in this range for which $f(n)=M$.";
   break;
  case "07c7ffff2cf66988e8":
   c.en.text="(a) Prove that for every integer $n\\ge2$,\n$$\\begin{aligned}\n&2\\sqrt{n+1}-2\\\\\n&\\quad\\le \\frac{1}{\\sqrt1}+\\frac{1}{\\sqrt2}+\\cdots+\\frac{1}{\\sqrt n}\\\\\n&\\quad<2\\sqrt n-1.\n\\end{aligned}$$\n(b) Find the largest positive integer $n$ satisfying\n$$\\begin{aligned}\n&n\\le \\frac{1}{\\sqrt1}+\\frac{1}{\\sqrt2}+\\cdots\\\\\n&\\quad{}+\\frac{1}{\\sqrt{1\\,000\\,000}}.\n\\end{aligned}$$";
   break;
  case "2c37eca4f8a471e350":
   c.en.text="Find all functions $f:\\mathbb Z\\to\\mathbb Z$ such that for all integers $m$ and $n$ the following equality holds:\n$$\\begin{gathered}\nf(n|m|) + f(n(|m|+2))\\\\\n= 2f(n(|m|+1)).\n\\end{gathered}$$";
   break;
  case "b4c8b0718688387c6a":
   c.en.text="Let $r_1,\\ldots,r_m$ be positive rational numbers with sum $1$. For each positive integer $n$, define\n$$\\begin{aligned}\nf(n)={}&n-\\lfloor r_1n\\rfloor\\\\\n&-\\cdots-\\lfloor r_mn\\rfloor.\n\\end{aligned}$$\nFind the minimum and maximum of $f$. Here $\\lfloor x\\rfloor$ denotes the greatest integer not exceeding $x$. For example, $\\lfloor3.7\\rfloor=3$ and $\\lfloor-3.7\\rfloor=-4$.";
   break;
  case "ed432ba4478e304343":
   c.en.text="Compare the two numbers\n$$\\begin{gathered}\n\\sqrt{2016}+\\sqrt{2015+\\sqrt{2016}}\\,,\\\\\n\\sqrt{2015}+\\sqrt{2016+\\sqrt{2015}}\\,.\n\\end{gathered}$$";
   break;
  case "ac8991ff0cb52f7f20":
   c.en.text="Find all real numbers $k$ such that, for all $a,b\\in[0,1]$,\n$$0\\le a+b-kab\\le1.$$";
   break;
  case "51787c577ffcb6a462":
   c.en.text="Real numbers $a,b,c$ satisfy\n$$|a-b|\\geq|c|,\\quad |b-c|\\geq|a|,\\quad |c-a|\\geq|b|.$$\nHere $|x|$ is the absolute value of $x$, equal to $x$ if $x\\ge0$ and to $-x$ if $x<0$. Prove that one of $a,b,c$ is the sum of the other two.";
   break;
  case "df66789cef48bc5649":
   c.en.text="Express $(x^2+1)(x^2+4)$ as the sum of the squares of two polynomials with integer coefficients.";
   break;
  case "b3f51d7e368dedc73a":
   c.en.text="Two quadratic polynomials $p,q$ satisfy\n$$\\frac{p(3)}{q(3)}=\\frac{p(4)}{q(4)}=3.$$\nGiven $p(1)=3$, $p(2)=7$ and $q(2)=4$, find $q(1)$.";
   break;
  case "95cb846e0ecace04b8":
   c.en.text="Two quadratic polynomials $p,q$ satisfy\n$$\\frac{p(3)}{q(3)}=\\frac{p(4)}{q(4)}=3.$$\nGiven $p(2)=3$, $p(5)=7$ and $q(5)=4$, find $q(2)$.";
   break;
  case "6d2692b98bab6f3ca1":
   c.en.text="A monic quadratic polynomial $P$ has a root in common with $P(P(P(x)))$. Prove that $P(0)P(1)=0$.";
   break;
  case "18dfd8d856c60b2b79":
   c.en.text="Real numbers $a,b$ satisfy $|7+9a+18b|\\le2$. Prove that $x^2+ax+b=0$ has\n(a) two distinct real roots;\n(b) at least one root in $[0,1]$.";
   break;
  case "93e62e3d198976e457":
   c.en.text="In each of two sequences $(a_n)$ and $(b_n)$, every term from the third onward is the sum of the two preceding terms. Given $a_1=1$, $a_2=2$, $b_1=2$ and $b_2=1$, how many distinct values occur in both sequences?";
   break;
  case "742cb0dc51cfba2c91":
   c.en.text="Find the minimum of $x^{\\lfloor x\\rfloor}+y^{\\lfloor y\\rfloor}$ over positive reals $x,y$ with $xy=8$. Here $\\lfloor t\\rfloor$ is the greatest integer at most $t$. For example, $\\lfloor5.4\\rfloor=5$, $\\lfloor7\\rfloor=7$ and $\\lfloor\\pi\\rfloor=3$.";
   break;
  case "f24f1e6764ec18e8c2":
   c.en.text="Let $m_1,m_2$ be the roots of $f(x)=x^2+bx+c$ and $k_1,k_2$ the roots of $g(x)=x^2+px+q$. Prove that\n$$\\begin{aligned}\n&f(k_1)+f(k_2)\\\\\n&\\quad+g(m_1)+g(m_2)\\geqslant0.\n\\end{aligned}$$";
   break;
  case "8fb595a5b2702c613e":
   c.en.text="Nonzero real numbers $x,y$ satisfy $x^4-y^4>x$ and $y^4-x^4>y$. Can $xy$ be negative?";
   break;
  case "e1f2de13bf72dc0463":
   c.en.text="Prove that\n$$\\sqrt{2+\\sqrt[3]{3+\\cdots+\\sqrt[1993]{1993}}}<2.$$\nThe nested radical on the left is $R_2$, where $R_{1993}=\\sqrt[1993]{1993}$ and $R_k=\\sqrt[k]{k+R_{k+1}}$ for $k=1992,1991,\\ldots,2$.";
   break;
  case "5072840ed6b171d6ac":
   c.en.text="Let $a,b,c$ be positive real numbers satisfying $abc=1$. Prove that\n$$\\frac{1+ab}{1+a}+\\frac{1+bc}{1+b}+\\frac{1+ac}{1+c}\\ge3.$$";
   break;
  case "9c9a4f1b1c4ee02287":
   c.en.text="Four consecutive integers greater than $100$ are given. Prove that three of them can be chosen so that their sum is the product of three distinct integers greater than $1$.";
   break;
  case "1b452934739caf768c":
   c.en.text="An airport hall has $n$ parallel markings of lengths $a_1\\le a_2\\le\\cdots\\le a_n$. The architect wants all the markings to have the same length. If extending and shortening a marking cost the same per meter, which common length minimizes the total cost?";
   break;
  case "7de9d814d70ab0d252":
   c.en.text="Cubic polynomials $p,q$ satisfy the condition that $p(|x|)+q(x)=0$ has exactly six distinct real roots. How many distinct real roots does $p(x)+q(|x|)=0$ have?";
   break;
  case "7df1ea446872846d08":
   c.en.text="Let $x$ be real and define\n$$\\begin{gathered}\nx_0=1+\\sqrt{1+x},\\\\\nx_{j+1}=2+\\frac{x}{x_j}\\qquad(0\\le j<1985).\n\\end{gathered}$$\nFind all real $x$ for which the terms through $x_{1985}$ are defined and $x_{1985}=x$.";
   break;
  case "cdf9ec8da7e653ac64":
   c.en.text="Find all real solutions of the system\n$$\\begin{cases}\nx^3+2x^2+2x=y,\\\\\ny^3+2y^2+2y=z,\\\\\nz^3+2z^2+2z=x.\n\\end{cases}$$";
   break;
  case "ae25fba65046a556fe":
   c.en.text="Let $a_1=0$ and\n$$a_k=\\frac{2}{3-a_{k-1}},\\qquad k=2,3,\\ldots.$$\nFind $a_{1993}$.";
   break;
  case "1f2e2511b459e3cad7":
   c.en.text="There are $74$ real numbers, not necessarily distinct, in $[4,10]$. Their sum is $356$. Find the greatest possible sum of their squares.";
   break;
  case "83a864584241b493c7":
   c.en.text="Solve the equation\n$$\\begin{aligned}\n&(x+1)^{99}+(x+1)^{98}(x+2)\\\\\n&\\quad +(x+1)^{97}(x+2)^2\\\\\n&\\quad +\\cdots+(x+2)^{99}=0.\n\\end{aligned}$$";
   break;
  case "fe991343d9ee8bccb2":
   c.en.text="The quadratic polynomial $f(x)=x^2+ax+b$ has one root in $(-1,0)$ and the other outside that interval. Prove that $f(-b)\\le0$.";
   break;
  case "104404998be92dcdd5":
   c.en.text="Positive real numbers $x,y$ satisfy $x^5-y^3\\ge 2x$. Prove that $x^3\\ge 2y$.";
   break;
  case "2d1fcd20e44565fbfe":
   c.en.text="Let $x_1,\\ldots,x_n$ be nonnegative real numbers with sum $1$. Find the maximum of\n$$\\sum_{1\\le i<j\\le n}x_i x_j(x_i+x_j).$$";
   break;
  case "762e149ed5aef472e1":
   c.zh.text="实数 $a,b,c$ 都在区间 $(0,\\pi/2)$ 内，且\n$$\\begin{gathered}\n\\cos a=a,\\\\\n\\sin(\\cos b)=b,\\qquad \\cos(\\sin c)=c.\n\\end{gathered}$$\n将这三个数按从小到大的顺序排列。也可将 $a,b,c$ 依次记为 $x,y,z$。";
   break;
  case "8cd20658a720e5116b":
   c.en.text="School 1 has $800$ places and $1250$ pupils. School 2 has $700$ places and $1350$ pupils. If one fifth of the boys in School 2 moved to School 1, the two schools would exceed their capacities by the same number of pupils. A boys' school with $1300$ places is then built, and the pupils can be redistributed among the three schools without exceeding any capacity. What is the smallest possible number of boys originally in School 1?";
   break;
  case "c8425fdb9f6619e42d":
   c.en.text="Let $p(t)=\\alpha t^2+\\beta t+\\gamma$ where $\\alpha,\\beta,\\gamma$ are positive and $\\alpha+\\beta+\\gamma=1$. Prove that $p(x_1)\\cdots p(x_n)\\ge1$ for all positive real numbers $x_1,\\ldots,x_n$ with $x_1\\cdots x_n=1$.";
   break;
  case "3f1b3bc4ffd7ab4c91":
   c.en.text="Find all pairs of quadratic polynomials $x^2+ax+b$ and $x^2+cx+d$ such that $a,b$ are the roots of the second polynomial and $c,d$ are the roots of the first.";
   break;
  case "6a79648aa913ee12ab":
   c.en.text="Given a positive integer $n$, determine the smallest positive integer $a$ for which the system\n$$\\begin{aligned}x_1+x_2+\\cdots+x_n&=a,\\\\\nx_1^{2014}+x_2^{2014}+\\cdots+x_n^{2014}&=a\\end{aligned}$$\nhas no solution in integers $x_1,\\ldots,x_n$.";
   break;
  case "c754a7c371365413d3":
   c.en.text="Let $a,b,c$ be distinct positive numbers and let $P$ be a polynomial of degree six. Suppose $P(a)=P(-a)$, $P(b)=P(-b)$ and $P(c)=P(-c)$. Prove that $P(x)=P(-x)$ for every real $x$.";
   break;
  case "62fd651a16776f595a":
   c.en.text="Real numbers $x,y,z$ satisfy\n$$\\frac1{x-y}+\\frac1{y-z}+\\frac1{z-x}=\\frac32.$$\nFind all possible values of\n$$\\frac1{(x-y)^2}+\\frac1{(y-z)^2}+\\frac1{(z-x)^2}.$$";
   break;
  case "b26730ea7a7d54687b":
   c.en.text="For all positive real numbers $x,y$, prove that\n$$\\frac{x}{x^4+y^2}+\\frac{y}{y^4+x^2}\\le\\frac{1}{xy}.$$";
   break;
  case "8d2a19d7aeee0866b9":
   c.en.text="Each of $10$ numbers has absolute value at least as large as the absolute value of the sum of the other $9$. Prove that the $10$ numbers sum to $0$.";
   break;
  case "a033d08a148ec7662a":
   c.en.text="Numbers are written on a board one at a time, starting with $1$. Each new number is the sum of the squares of all the numbers already on the board plus the number of entries already there. Prove that $1$ is the only perfect square that ever appears.";
   break;
  case "027a423d8f01bab1d6":
   c.en.text="Call distinct numbers equally spaced if, when written in increasing order, all consecutive differences are equal. For instance, $3,11,7$ are equally spaced because the gaps after sorting are both $4$.\n(a) Kees takes three distinct numbers and forms their three pairwise sums. Jan claims that the sums can be equally spaced only if the original numbers are equally spaced. Prove the claim or give a counterexample.\n(b) Jan takes four distinct numbers. Can the six pairwise sums be equally spaced? Give an example or prove that this is impossible.";
   break;
  case "ad4c2a29cfd33dd527":
   c.en.text="Let $f(x)=ax^2+bx+c$. Suppose $|f(x)|\\le1$ for every $x\\in[-1,1]$. Prove that $2a+b\\le4$.";
   break;
  case "7f25c00d13e98c7891":
   c.en.text="The quadratic polynomial $ax^2+2bx+c$ has two distinct real roots, while $a^2x^2+2b^2x+c^2$ has no real roots. Prove that the roots of the first polynomial have opposite signs.";
   break;
  case "5b8d341a921afe6544":
   c.en.text="Rational numbers $a,b$ satisfy\n$$\\begin{aligned}\n&a^3b+ab^3+2a^2b^2\\\\\n&\\quad+2a+2b+1=0.\n\\end{aligned}$$\nProve that $1-ab$ is the square of a rational number.";
   break;
  case "c48f8ba0d68d1b9a3a":
   c.en.text="The product of three real numbers $a,b,c$ is $1$, and their sum is equal to the sum of their reciprocals. Prove that at least one of them is $1$.";
   break;
  case "789e7f6b96c9e6f144":
   c.en.text="A quadratic polynomial $f(x)=ax^2+bx+c$ has two distinct real roots $x_1,x_2$ and satisfies $f(x_1+x_2)=2025$. Find all possible values of $c$.";
   break;
  case "2e5328519d48ac9ddd":
   c.en.text="Find all real solutions of $\\frac{x^2}{2}=1-2^x$.";
   break;
  case "faa48afcc922e1e4e6":
   c.en.text="Two sequences $(a_n),(b_n)$ satisfy $a_1=3$, $b_1=1$ and, for each positive integer $n$,\n$$\\begin{aligned}\na_{n+1}&=\\frac{a_n^2+b_n^2}{2},\\\\\nb_{n+1}&=a_n b_n.\n\\end{aligned}$$\nFind all distinct prime divisors of $a_{2000}+b_{2000}$.";
   break;
  case "bdd1dcd0181a1701c5":
   c.en.text="Several distinct positive integers are written on a board. Their sum is divided by their product. After the smallest number is erased, the same calculation with the remaining numbers gives a quotient $3$ times the original one. Which number was erased?";
   break;
  case "e15ff435ff29e66f27":
   c.en.text="Consider the following quadratic polynomials.\n$$\\begin{gathered}\nx^2+b_1x+c_1,\\qquad x^2+b_2x+c_2,\\\\\nx^2+\\frac{b_1+b_2}{2}x+\\frac{c_1+c_2}{2}.\n\\end{gathered}$$\nTheir sum has a real root, possibly a double root. Prove that at least two of the three quadratics also have a real root, possibly a double root.";
   break;
  case "f4b87dd806ca731178":
   c.en.text="Ida arranges $27$ positive integers in a row in nondecreasing order, with the first number being $1$ and the last number being $25$. She tells Emil that the sum of these $27$ numbers is $127$, the sum of the first nine numbers is $21$, and the sum of the last nine numbers is $65$. Does this information allow Emil to determine the middle number?";
   c.zh.text="Ida 将 $27$ 个正整数按非递减顺序排成一行，第一个数为 $1$，最后一个数为 $25$。她告诉 Emil，这 $27$ 个数的和为 $127$，最前面九个数的和为 $21$，最后面九个数的和为 $65$。这些信息足以让 Emil 确定正中间的数吗？";
   break;
  case "088ce0a8213238b233":
   c.en.text="A school principal plans to hire more teachers. Hiring $10$ new teachers would reduce the average number of pupils per teacher by $5$. Hiring $20$ instead would reduce it by $8$. How many pupils and teachers does the school have now?";
   break;
  case "284866fb38bd25198f":
   c.en.text="A real number $x$ satisfies $x^4+5x^3-4x^2+5x+1=0$. Determine all possible values of $x+\\frac1x$, then solve the equation.";
   break;
  case "0ef944981422ac40c2":
   c.en.text="Prove that there is no function $f:\\mathbb R\\to\\mathbb R$ satisfying the following equation for every integer $x$.\n$$f(-x^2+2x+1)=f(x)^2+1.$$";
   break;
  case "41905ee14cd80e61db":
   c.en.text="Find all values of $c$ for which $\\sin\\alpha$ and $\\cos\\alpha$ are the two roots of $5x^2-3x+c=0$ for some angle $\\alpha$.";
   break;
  case "9d5f9a9046b5c3ddc5":
   c.en.text="Let $f$ and $g$ be quadratic polynomials. The polynomials $f+g$ and $f-3g$ are both quadratic and each has exactly one real root. Given that $f$ has two real roots, prove that $g$ has no real roots.";
   break;
  case "2a1b080377b33e7741":
   c.en.text="The angles $\\alpha,\\beta,\\gamma$ satisfy\n$$\\sin\\alpha+\\sin\\beta+\\sin\\gamma\\ge 2.$$\nProve that\n$$\\cos\\alpha+\\cos\\beta+\\cos\\gamma\\le\\sqrt{5}.$$";
   break;
  case "1284923efbd398c912":
   c.en.text="Let\n$$f(x)=\\frac{1}{\\sqrt[3]{1-x^3}}.$$\nStart at $19$ and apply $f$ successively $95$ times. Find the resulting number.";
   break;
  case "5ca84b10c2841494e5":
   c.en.text="A function $f$ satisfies $f(x)\\ne0$ and $f(x+2)=f(x-1)f(x+5)$ for every real $x$. Prove that $f(x+18)=f(x)$ for every real $x$.";
   break;
  case "81a506b160e91e1ff4":
   c.en.text="Find the smallest positive integer $n$ for which there exist real numbers $x_1,\\ldots,x_n$ satisfying\n$$\\begin{aligned}\n&\\sum_{i=1}^n\\sin x_i=0,\\\\\n&\\sum_{i=1}^n i\\sin x_i=100.\n\\end{aligned}$$";
   c.zh.text="求最小的正整数 $n$，使下列关于实数 $x_1,\\ldots,x_n$ 的方程组有解。\n$$\\begin{aligned}\n&\\sum_{i=1}^n\\sin x_i=0,\\\\\n&\\sum_{i=1}^n i\\sin x_i=100.\n\\end{aligned}$$";
   break;
  case "bea248ad7d3f1becb0":
   c.en.text="Rational numbers $a_1,\\ldots,a_n$ satisfy $\\sum_{i=1}^n\\{ka_i\\}<n/2$ for every positive integer $k$, where braces denote fractional part.\n(a) Prove that at least one $a_i$ is an integer.\n(b) Can the bound $n/2$ be replaced by a larger number and the statement remain true?";
   break;
  case "305e0b27c758fcb2a3":
   c.en.text="Find all real triples $(a,b,c)$ satisfying\n$$\\begin{cases}\nab-1=c,\\\\\nbc-1=a,\\\\\nca-1=b.\n\\end{cases}$$";
   break;
  case "63395486bb70daa6b8":
   c.en.text="Positive real numbers $a,b,c$ satisfy $ab+bc+ca>a+b+c$. Prove that $a+b+c>3$.";
   break;
  case "574f56a51b75358ed4":
   c.en.text="Find all pairs $(x,y)$ satisfying\n$$x^2+(1-y)^2+(x-y)^2=\\frac13.$$";
   break;
  case "01faf3c5f6f6924eba":
   c.en.text="Let $a,b,c$ be real numbers in $[0,1)$ with $a^2+b^2+c^2=1$. Find the minimum value of\n$$\\frac{a}{\\sqrt{1-a^2}}+\\frac{b}{\\sqrt{1-b^2}}+\\frac{c}{\\sqrt{1-c^2}}.$$";
   break;
  case "b30db7859876aaf45f":
   c.en.text="Let $a$ be real. Suppose that for every real $p>0$ all roots of the following equation are positive real numbers.\n$$ax^2-3x+p=0$$\nWhen $a=0$, count only the unique root of the resulting linear equation. Prove that $a=0$.";
   break;
  case "41dccfc825515e8fcb":
   c.en.text="Let $a,b,c$ be real numbers. Prove that at least one of the following three equations has a real solution.\n$$\\begin{gathered}\nx^2+(a-b)x+(b-c)=0,\\\\\nx^2+(b-c)x+(c-a)=0,\\\\\nx^2+(c-a)x+(a-b)=0.\n\\end{gathered}$$";
   break;
  case "436d97389f13a7be0b":
   c.en.text="Let $f(x)=\\frac{x^2}{1+x^2}$. Evaluate\n$$\\begin{aligned}\n&f\\left(\\frac1{2000}\\right)+f\\left(\\frac2{2000}\\right)+\\cdots\\\\\n&+f\\left(\\frac{1999}{2000}\\right)+f\\left(\\frac{2000}{2000}\\right)\\\\\n&+f\\left(\\frac{2000}{1999}\\right)+\\cdots+f\\left(\\frac{2000}{1}\\right)\n\\end{aligned}$$";
   break;
  case "f551ab3d94fb2a841a":
   c.en.text="Both of the following quadratic polynomials are positive for every real $x$.\n$$\\begin{gathered}\na_1x^2+2b_1x+c_1,\\\\\na_2x^2+2b_2x+c_2.\n\\end{gathered}$$\nProve that the following polynomial is also positive for every real $x$.\n$$a_1a_2x^2+2b_1b_2x+c_1c_2.$$";
   break;
  case "92291987ffae8f52db":
   c.en.text="Find all real solutions of the equation\n$$\\begin{aligned}\n&\\sqrt{x-4-2\\sqrt{x-5}}\\\\\n&\\qquad+\\sqrt{x+4-6\\sqrt{x-5}}=2.\n\\end{aligned}$$";
   break;
  case "9e7d141d0cd932a5c2":
   c.en.text="A polynomial in two variables is homogeneous if all its terms have the same total degree. In the notation\n$$P(x,y)=a_1x^{i_1}y^{j_1}+\\cdots+a_mx^{i_m}y^{j_m}$$\nthis means $i_1+j_1=\\cdots=i_m+j_m$.\nLet $P(x,y)$ be a nonconstant homogeneous polynomial with real coefficients such that $P(\\sin t,\\cos t)=1$ for every real $t$. Prove that there exists a positive integer $k$ such that\n$$P(x,y)=(x^2+y^2)^k.$$";
   break;
  case "c347d0cee2bcce932b":
   c.en.text="Evaluate\n$$\\sum_{k=-2006}^{2006}\\frac1{1+2^k}.$$";
   break;
  case "7321206ce83277d0c8":
   c.en.text="Let $n$ be a positive integer. What is the first digit after the decimal point in the decimal expansion of $\\sqrt{n^2+n}$?";
   break;
  case "a671eaf0b5e8630c3f":
   c.en.text="Real numbers $x,y,z$ satisfy $x^2+y^2=1$. If $x+yz$, $y+zx$ and $z+xy$ are all rational, prove that $xyz^2$ is rational.";
   break;
  case "d65c3a81d4eaaf6e49":
   c.en.text="Let $a,b,c,d$ be real numbers satisfying\n$$\\begin{cases}\na^2+b^2=2cd,\\\\\nb^2+c^2=2da,\\\\\nc^2+d^2=2ab.\n\\end{cases}$$\nProve that $a=b=c=d$.";
   break;
  case "fe77cee97f520ca191":
   c.en.text="Find all positive integers $n$ satisfying\n$$\\sqrt{\\frac{1+\\frac1{2^{n-1}}}2}<1-\\frac2n.$$";
   break;
  case "569d5b3f57c85be048":
   c.en.text="Let $a,b$ be real numbers satisfying $0<a,b<1$. Prove that\n$$\\frac{ab(1-a)(1-b)}{(1-ab)^2}<\\frac{1}{4}.$$";
   break;
  case "451d984591f745d67a":
   c.en.text="Find all values of $a$ for which $x^3-x+a=0$ has three distinct integer roots.";
   break;
  case "54a4a609d91eb5aaff":
   c.en.text="(a) Let $k$ be a positive integer. Express $A=k^4+4$ as a product of two factors, each of which is a sum of two squares of integers.\n(b) Simplify\n$$K=\\frac{\\displaystyle\\prod_{j=1}^{n}\n \\left((2j)^4+\\tfrac14\\right)}\n {\\displaystyle\\prod_{j=1}^{n}\n \\left((2j-1)^4+\\tfrac14\\right)}.$$\nand write the result as the sum of the squares of two consecutive positive integers.";
   break;
  case "6569d74987c5db65b7":
   c.en.text="Let $x,y,z$ be pairwise distinct real numbers. Prove that\n$$\\begin{aligned}\n&\\frac{x(y+z)}{(x-y)(x-z)}+\\frac{y(z+x)}{(y-z)(y-x)}\\\\\n&\\qquad+\\frac{z(x+y)}{(z-x)(z-y)}=-1.\n\\end{aligned}$$";
   break;
  case "d04cc71c603c60e5d1":
   c.en.text="A function $f$ satisfies $f(x+1)=f(x)+2x+3$ for every $x$. Given $f(0)=1$, find $f(2012)$.";
   break;
  case "32171f980153c95a60":
   c.en.text="Let $a,b$ be nonzero numbers. Suppose that the equation\n$$a(x-a)^2+b(x-b)^2=0$$\nhas exactly one solution. Prove that $|a|=|b|$.";
   break;
  case "867058dbab9171e877":
   c.en.text="For a nonzero real number $a$, set $f_1(a)=2$ and, for every positive integer $k$, define\n$$f_{k+1}(a)=2-\\frac{a}{f_k(a)}.$$\nUse the conventions $a/0=\\infty$ and $a/\\infty=0$. Call $a$ a periodic point if there is a positive integer $n$ such that $f_{n+k}(a)=f_k(a)$ for every positive integer $k$.\nProve that for a fixed positive integer $n$, the identity $f_{n+k}(a)=f_k(a)$ holds for every positive integer $k$ if and only if $p_n(a-1)=0$, where\n$$p_n(x)=\\sum_{j=0}^{\\left\\lfloor(n-1)/2\\right\\rfloor}(-1)^j\\binom{n}{2j+1}x^j.$$";
   break;
  case "7daec465c56eb9a9c5":
   c.en.text="Find all functions $f:[0,+\\infty)\\to[0,+\\infty)$ such that, for all nonnegative real numbers $x,y$,\n$$f(f(x)+f(y))=xyf(x+y).$$";
   break;
  case "c29a3a323c0fdd3754":
   c.en.text="For a positive integer $n$, let $a_n=n\\sqrt5-\\lfloor n\\sqrt5\\rfloor$, where $\\lfloor x\\rfloor$ denotes the greatest integer not exceeding $x$. Determine the largest and smallest of $a_1,\\ldots,a_{2009}$.";
   break;
 }
 // Match specific mathematical mistranslations in the complete explanation
 // and in the same passage when it appears on a shorter card.
 let fixes;
 switch(c.id){
  case "b0da5077760a689e59": fixes=[["Define k≥0 as h_k(x)=","For each integer k≥0, define h_k(x)="],["particularly g is continuous in 0","in particular, g is continuous at 0"]]; break;
  case "e637c40f80b040651c": fixes=[["the scalability gives that","contractibility implies that"],["g be continuous, and zero only at x_0","so g is continuous and vanishes only at x_0"],["f is shrinkable","f is contractible"]]; break;
  case "36f91d299c778347fc": fixes=[["Strictly increasing sequence dₙ>0","Strict increase of f gives dₙ>0"]]; break;
  case "c563dfd378042295fb": fixes=[["Assume by contradiction that f, let","Suppose such a function f exists. Let"],["Assume for contradiction that f, let","Suppose such a function f exists. Let"],["let g(x)=x²−2, then f∘f=g.","let g(x)=x²−2. Then f∘f=g."],["Let g(x)=x²−2, then f∘f=g.","Let g(x)=x²−2. Then f∘f=g."]]; break;
  case "b38a93239e5cbc4127": fixes=[["the multiplicity of non-conjugate real roots is equal","the two conjugate nonreal roots have equal multiplicity"],["Combining the leading coefficient of the relation obtained earlier is 1, there exists","Since the leading coefficient is 1, there exists"]]; break;
  case "7eb6a34a901405dfd4": fixes=[["Therefore 97 and subsequent cases are not always feasible, combined with the earlier derived relations, the minimum k is 98.","Thus no k at most 97 works for every polynomial. Together with the construction above, this proves that the least possible k is 98."],["97 and subsequent cases are not always feasible","no degree bound at most 97 works in all cases"],["Let f(x)=a x^100+b x^99+ be the lower-degree terms, a≠0.","Write f(x)=a x^100+b x^99+ lower-degree terms, with a≠0."]]; break;
  case "60c855697611dd64b2": fixes=[["Let the elementary symmetric sum of the roots of t be","Denote the elementary symmetric sums of the four roots by"],["Its basic symmetric sum is denoted by Eᵣ, we have","Denote the elementary symmetric sums of the reciprocals by Eᵣ. Then"],["the first polynomial ∏(z−vᵢ)","the monic polynomial ∏(z−vᵢ)"],["has both its cubic and linear terms equal to 0, is an even polynomial","has cubic and linear coefficients both equal to 0, so it is even"]]; break;
  case "c3cd0e046fe90995ac": fixes=[["the resulting function is strictly positive on x>0","the resulting function has strictly positive derivative for x>0"],["then x>0 the polynomial is positive","then the polynomial is positive for x>0"],["The required real number is only λ=−1.","The only possible value is λ=−1."]]; break;
  case "7c0737d0d25f1a1f94": fixes=[["there are no fixed integers","there are no integer fixed points"]]; break;
  case "5c550fce821c5d05e8": fixes=[["Contradiction assumes that such a f exists","Suppose, for a contradiction, that such a function f exists"]]; break;
  case "9e7a0abd0cc59eb7e5": fixes=[["maximum value is a when 1/2 is odd","The maximum is 1/2 when a is odd"]]; break;
  case "28377788b90dfbe592": fixes=[["Contradiction assumes only finitely many","Suppose, for a contradiction, that only finitely many"]]; break;
  case "35acc03a837a3b5ad9": fixes=[["Therefore the inequality is strictly positive,","The expression is therefore strictly positive."]]; break;
  case "edd1cf9b56850740b1": fixes=[["Prove: Take x_j=","Take x_j="],["and g(0)=Σa_k,","Since g(0)=Σλ_k, this proves the claim."]]; break;
  case "8a8035533297dd4618": fixes=[["n=0 the first recurrence relation forces a_1=4 to b_0=0.","At n=0 the first recurrence gives a_1=4 because b_0=0."],["therefore the original additional initial values are consistent","consistent with the first terms of the given recurrence"],["And u_1=2,u_2=7 indeed gives","Also, u_1=2 and u_2=7 give"],["Define the integer sequence u_0=1,v_0=0, and let","Define two integer sequences by u_0=1,v_0=0 and"]]; break;
  case "90a3d4b923f31486f1": fixes=[["Contradiction Assume the multiplicity of $P$ is","Suppose, for a contradiction, that the degree of $P$ is"],["The first degree is","The first factor has degree"]]; break;
  case "635b322a25a2a49157": fixes=[["1/z_i= are conjugate to z_i","1/z_i=conj(z_i), where conj denotes complex conjugation"],["The zeros of the linear factor −1 obviously have modulus 1.","The linear factor has the root −1, of modulus 1."]]; break;
  case "9a48cfb44d0733ab53": fixes=[["both are equal,","The two expressions are equal."]]; break;
  case "c5287eaea71e0e025c": fixes=[["Contradiction assumes existence, let","Suppose such a pair exists. Let"]]; break;
  case "1e407e286f597aa155": fixes=[["Fixed real number a, define","Fix a real number a and define"],["the square root is defined means","the fact that all the square roots are defined means"]]; break;
  case "6df21943052fd810e6": fixes=[["For each real number x, there exist cos x","For each real number x, we have cos x"],["is rational, contradicting A.","is rational, contradicting the irrationality of A."]]; break;
  case "dc09537389520024c7": fixes=[["(a) is.","(a) Yes."],["(b) is false.","(b) No."],["Define $m=1,2,\\ldots$","For $m=1,2,\\ldots$, define"],["the sequence is rare","the sequence is sparse"],["the sequence is not lacunar.","the sequence is not lacunary."],["If a double interval","If such an open interval"]]; break;
  case "853e68718a0795becb": fixes=[["hence at least two higher-order terms strictly decrease in the previous relation, the original inequality is strict","so the bound for the quadratic term alone is strict. Hence the original inequality is strict"],["at least two higher-order terms strictly decrease","the quadratic term in particular strictly decreases"]]; break;
  case "4bd9fc53f4fb779fe8": fixes=[["The entire argument does not use the non-negativity of the square of complex numbers.","The argument does not assume that the square of a complex number is nonnegative."]]; break;
  case "048dda41349dda91e2": fixes=[["each divisor is $1/4$","each factor is $1/4$"]]; break;
  case "9c512ce172c7be3d18": fixes=[["The following let $s>0$.","Now suppose $s>0$."],["discard non-positive terms","discard nonnegative terms"]]; break;
  case "2735d97039afb1d49b": fixes=[["directly substitute to get","Direct substitution gives"],["The cycle also holds","Cyclic substitution also gives"]]; break;
  case "b2c5f6c092e9361388": fixes=[["Let two integer values be non-negative integers k, then","Let k be the common nonnegative value of the two floors. Then"]]; break;
  case "2f20616d7cf74bd3e5": fixes=[["P is first, hence","P is monic, hence"],["P is first, so","P is monic, so"]]; break;
  case "718a1a3c46ace5e13a": fixes=[["g be strictly decreasing","g is strictly decreasing"]]; break;
  case "83df7c923ddba56689": fixes=[["hence it is actually strictly greater than,","so the inequality is strict."]]; break;
  case "0eb2fc56a3bc81384c": fixes=[["leading-one polynomial","monic polynomial"]]; break;
  case "c8425fdb9f6619e42d": fixes=[["written as $p(t)=","Write $p(t)="]]; break;
  case "b746dc29aa281356b3": fixes=[["Contradiction assumes certain a,b such that the function range is exactly","Suppose, for a contradiction, that there are constants a,b for which the range is exactly"]]; break;
 }
 const hint=c.en.hint?.match(/^Try applying the idea behind “([^”]+)” to one condition\.$/);
 if(hint)switch(hint[1]){
  case "Absolute values": c.en.hint="Try expressing a condition involving an absolute value as an interval."; break;
  case "Special inputs": c.en.hint="Which special values simplify the functional equation?"; break;
  case "Iterating a function": c.en.hint="Can you simplify a condition by composing the function with itself or studying its iterates?"; break;
  case "Floor function endpoints": c.en.hint="Use the defining interval of the floor function. Check which endpoint belongs to it."; break;
  case "Use prefix sums": c.en.hint="Can you express a sum over consecutive terms as a difference of two prefix sums?"; break;
  case "Arithmetic progressions": c.en.hint="Can you apply the formula for the sum of an arithmetic progression?"; break;
  case "Strict monotonicity": c.en.hint="Can strict monotonicity show that a solution is unique?"; break;
  case "Proving a minimum": c.en.hint="Try proving a lower bound and constructing an example that attains it."; break;
  case "Using injectivity": c.en.hint="Could you use injectivity to deduce that two inputs are equal?"; break;
  case "Attaining a bound": c.en.hint="Look for a bound and check when equality can occur."; break;
  case "Compare coefficients": c.en.hint="Can you compare coefficients of the same power on both sides of a polynomial identity?"; break;
  case "Clear denominators": c.en.hint="Check for zero denominators before using a common denominator or cross-multiplying."; break;
  case "Elimination": c.en.hint="Can a linear combination of the given equations eliminate a variable?"; break;
  case "Recover a total": c.en.hint="Can you recover the total from the average and the number of terms?"; break;
  case "Percentage changes": c.en.hint="Which quantity is the base for each percentage?"; break;
  case "Evaluate a definite integral": c.en.hint="Can you evaluate the definite integral using an antiderivative?"; break;
  case "Squaring and extra roots": c.en.hint="If you square an equation, check the candidate roots in the original equation."; break;
 }
 function tune(s){
  if(!s||typeof s!=='string')return s;
  if(fixes)for(const [from,to] of fixes)if(s.includes(from))s=s.replaceAll(from,()=>to);
  if(!/[A-Za-z]/.test(s))return s;
  return s
   .replace(/\bdecimal parts?\b/g,w=>w.endsWith("s")?"fractional parts":"fractional part")
   .replace(/Contradiction assumption /g,'Suppose, for a contradiction, that ')
   .replace(/Contradiction assumes that /g,'Suppose, for a contradiction, that ')
   .replace(/Contradiction assumes /g,'Suppose, for a contradiction, that ')
   .replace(/([.,?!]\$\$)[.,](?=\s|$)/g,'$1')
   .replace(/([.?!](?:\$\$)?) (thus|therefore|hence|suppose|assume|otherwise|conversely|similarly|since|because|consequently|firstly|indeed|finally|likewise|moreover|given|substituting|multiplying|dividing|adding|subtracting|combining|expanding|comparing|applying|taking|when|then|but|if|now|by|let|from|for|in particular|we obtain|we have|this|these|both|all|the)\b/g,(_,end,w)=>end+' '+w[0].toUpperCase()+w.slice(1));
 }
 c.en.text=c.en.text.replace(/\*\* *([^*\n]{1,90}?) *\*\*/g,'$1');
 if(c.en.derivation){
  c.en.derivation=tune(c.en.derivation).replace(/,\s*$/,'.');
  c.zh.derivation=c.zh.derivation.replace(/，\s*$/,'。');
 }
 for(const route of c.en.routes)for(const s of route.steps){
  s.ask=tune(s.ask);
  s.why=tune(s.why);
  if(s.setup)s.setup=tune(s.setup);
 }
 for(const list of [c.open?.valid,c.open?.dead])for(const entry of list||[]){
  entry.en=tune(entry.en);
  if(entry.why?.en)entry.why.en=tune(entry.why.en);
 }
 return c;
}
