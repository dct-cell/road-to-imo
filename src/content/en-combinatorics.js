// English display only. IDs belong to the packed proof bank, independent of sort order.
const comboEnglishText = Object.freeze({
 "6f0e399af367ad4d22": "Let $n\\ge1$ be an integer. Suppose $(a_1,a_2,\\ldots,a_{2n})$ is a permutation of $1,2,\\ldots,2n$ and the $2n-1$ numbers $|a_{i+1}-a_i|$ for $1\\le i\\le2n-1$ are pairwise distinct.\nProve that $a_1-a_{2n}=n$ if and only if $1\\le a_{2k}\\le n$ for every $k=1,2,\\ldots,n$.",
 "8e2d823852b6eb4860": "Let $0<x<1$ have decimal expansion $x=0.a_1a_2a_3a_4\\ldots$. As $k$ ranges over the positive integers, at most $2004$ distinct blocks of consecutive digits of the form\n$$a_ka_{k+1}a_{k+2}\\ldots a_{k+2003}$$\noccur. Prove that $x$ is rational.",
 "c1b7bb7f8e7ad5d950": "Players $A$ and $B$ take turns removing stones from a heap that initially contains $n\\ge2$ stones. On the first move $A$ takes at least one and at most $n-1$ stones. On each subsequent move a player must take at least one stone and no more than the opponent took on the previous move. Whoever takes the last stone wins. Which player has a winning strategy?",
 "b241e5be1f544ddc44": "Twenty-one students take a test with $15$ true-or-false questions. For any two students, there is at least one question that both answered correctly. For each question, count the students who answered it correctly. What is the smallest possible value of the largest of these counts? Justify your answer.",
 "3639855440851a2def": "Let $a,b$ be positive integers, and let $A,B$ be finite sets of integers satisfying both conditions below.\n**(i)** The sets $A$ and $B$ are disjoint.\n**(ii)** For every $i\\in A\\cup B$, at least one of $i+a\\in A$ and $i-b\\in B$ holds.\nProve that $a|A|=b|B|$, where $|X|$ is the number of elements of $X$.",
 "e32b0cb297461d9268": "A collection of banknotes has pairwise distinct positive integer face values, and exactly $N$ notes are counterfeit. In one test, we select any subset of the notes and a detector reports the sum of the face values of the genuine notes in that subset. Prove that $N$ tests suffice to identify all the counterfeits in each case.\n(a) $N=2$.\n(b) $N=3$.",
 "d29125fe02c8ae30f2": "Let $k$ be a positive integer. Call $A\\subseteq\\mathbb Z$ a $k$-set if there are integers $x_1,\\ldots,x_k$ for which the translates $x_1+A,\\ldots,x_k+A$ are pairwise disjoint, where $x+A=\\{x+a:a\\in A\\}$.\nSuppose $A_i$ is a $k_i$-set for $1\\le i\\le t$ and $A_1\\cup\\cdots\\cup A_t=\\mathbb Z$. Prove that\n$$\\frac1{k_1}+\\frac1{k_2}+\\cdots+\\frac1{k_t}\\ge1.$$",
 "a452f26711364a54c8": "Initially the $n+1$ monomials $1,x,x^2,\\ldots,x^n$ are written on a board. A group of $k$ boys agree on a plan in advance. Every minute, each boy picks two polynomials already on the board and writes down their sum. They act simultaneously, so the new sums become available only in the next minute.\nAfter $m$ minutes, the board contains all the polynomials $S_i=1+x+\\cdots+x^i$ for $1\\le i\\le n$. Prove that $m\\ge\\frac{2n}{k+1}$.",
 "cbc2ff87d724be515b": "Twelve vessels stand in four rows of three. Each vessel may contain any nonnegative amount of water, provided the total in each row is one litre. Determine all real numbers $\\alpha$ for which every such distribution has two distinct vessels whose water volumes differ by at most $\\alpha$ litres.",
 "c221c0b137e7b97332": "At a mathematics camp, there are $99$ children and exactly $333$ unordered pairs of friends. Can the organizers give out single-colour T-shirts subject to all three rules below?\n- Each child may receive any number of shirts, including none, with no two of the same colour.\n- No two children receive the same set of colours.\n- For every pair of friends, one child's set of colours contains the other's and has exactly one extra colour.",
 "d06073a7b4f7ab7b60": "For a permutation $\\tau=(x_1,\\ldots,x_{10})$ of $1,2,\\ldots,10$, put $x_{11}=x_1$ and define\n$$S(\\tau)=\\sum_{k=1}^{10}|2x_k-3x_{k+1}|.$$\nFind the maximum and minimum values of $S(\\tau)$. For each extreme, describe all permutations attaining it and determine how many there are.",
 "773471101c02a2aa31": "Choose eight distinct integers $a_1,\\ldots,a_8$ from $\\{1,2,\\ldots,17\\}$.\n1. Prove that some positive integer $k$ yields at least three distinct ordered pairs $(i,j)$ satisfying $a_i-a_j=k$.\n2. Find seven distinct integers from the same set such that for every positive integer $k$ the corresponding equation has fewer than three solutions $(i,j)$.",
 "962427db36fb804c93": "Let $n$ be a positive integer. There are $n$ coins worth $1,2,\\ldots,n$ monetary units. Player $A$ arranges them in a row. Starting with $B$, the players take turns removing one coin from either end of the row until no coins remain. Both play optimally to maximize the total value they collect. Who collects more, and by how much?",
 "a054f50620c7f8a131": "A collection of weights has total mass $200$ grams, and each weight has an integer mass in grams. Call the collection qualified if, for every integer mass from $1$ to $200$ grams, an object of that mass on one pan of a balance can be balanced in exactly one way by some of the weights on the other pan. Exchanging weights of equal mass does not count as a different way.\n(a) (4 points) Give an example of a qualified collection with at least one weight whose mass is not $1$ gram.\n(b) (8 points) How many qualified collections are there? Two collections differ if the number of weights of some mass differs.",
 "4f9874b69f51b70941": "Kati writes the following numbers on a board.\n$$\\begin{gathered}\n2^0,2^1,\\ldots,2^{100},\\\\\n3^0,3^1,\\ldots,3^{100},\\\\\n6^0,6^1,\\ldots,6^{100}.\n\\end{gathered}$$\nAt each step she may perform either of the following operations.\n1. Replace two numbers by their greatest common divisor and their least common multiple.\n2. Choose two numbers such that one divides the other. Replace them by two positive integers whose greatest common divisor and least common multiple are the two numbers she removed.\nFind the minimum and maximum possible sums of all the numbers on the board after finitely many steps.",
 "f335361e72bd562f78": "Let $M=\\{2,3,\\ldots,1000\\}$. Find the smallest positive integer $n$ such that each $n$-element subset of $M$ contains three pairwise disjoint four-element subsets $S,T,U$ satisfying the following conditions.\n(i) Of any two elements of the same subset, one divides the other.\n(ii) For all $s\\in S$ and $t\\in T$, $\\gcd(s,t)=1$.\n(iii) For all $s\\in S$ and $u\\in U$, $\\gcd(s,u)>1$.",
 "bf4dc8a17e6b599f71": "The $1994$ students in a set $S$ stand in a circle. Each student exchanges high fives with each of their two neighbours. Let $f(x)$ be the total number of high fives in which student $x$ takes part. For example, in a circle of just three students, if pairs $AB,BC,CA$ exchange two, three and five high fives respectively, then $f(A)=7$, $f(B)=5$ and $f(C)=8$.\n1. Prove that $\\{f(x):x\\in S\\}\\ne\\{2,3,\\ldots,1995\\}$.\n2. Give an example in which $\\{f(x):x\\in S\\}=\\{2,4,5,\\ldots,1996\\}$.",
 "99cf085795fa0abf26": "Eight chess players play a round-robin tournament, with each pair playing once. A win scores $1$ point, a draw $\\frac12$ point for each player and a loss $0$ points. Any two players who drew against each other finished with different total scores. What is the greatest possible number of draws? (S. Tokarev)",
 "30092c6127ed172762": "Using each digit $1,2,3,4,5$ exactly once gives $120$ five-digit numbers. Prove that these numbers can be partitioned into two groups with equal sums of squares.",
 "b73941ae2ad9bbd8d6": "A pirate has $1000$ gold coins, each weighing at least $1$ gram, with a total mass of $2$ kilograms. Prove that he can divide them into two piles so that each pile weighs within $1$ gram of $1$ kilogram.",
 "70a6ade76221990c6e": "Six hockey teams play a round-robin tournament, with each pair playing once. A win earns $3$ points, a draw $1$ point for each team and a loss $0$ points. The final totals are all distinct, and each team except the last has exactly $2$ more points than the team immediately below it. Prove that the fourth-place team won two games and lost three.",
 "b9a80d549541f7abd2": "Arrange $n\\ge3$ positive integers $a_1,\\ldots,a_n$ in a circle. For each entry, the sum of its two neighbours divided by the entry itself is a positive integer. Prove that the sum of these quotients is\n(a) at least $2n$ and\n(b) strictly less than $3n$.",
 "922f796f6dbec7db1b": "Each of $9$ judges ranks $20$ figure skaters from first to twentieth, with no ties. The ranks given to any one skater differ by at most $3$. Add the nine ranks for each skater and list the sums as $c_1\\le c_2\\le\\cdots\\le c_{20}$. What is the largest possible value of $c_1$?",
 "6f589e12620c2063ed": "Today, September 23, 2023, twins Mari and Jüri turn $10$ and receive $5000$ candies in total. Starting today, Mari takes a turn each day, followed by Jüri. On each turn, as long as any candies remain, the child must take at least one candy but fewer than their age in completed years. On a birthday the new age applies.\nWhoever takes the last candy must buy more. Which child can avoid taking the last candy regardless of how the other plays?",
 "cb05427cb514c65186": "Three integers are written on a blackboard. At each step one is erased and replaced by the sum of the other two minus $1$. After several steps the board shows $17$, $1967$ and $1983$. Could the initial numbers have been\n1. $2,2,2$?\n2. $3,3,3$?",
 "63ff657422a6548ce1": "Fifteen classmates went mushroom picking over a weekend. Each collected more porcini on Sunday than on Saturday, and no one collected more than $20$ on either day. Seven classmates each collected the same two-day total. Prove that on at least one of the two days, two classmates collected the same number of porcini.",
 "9a4b85a8e872fbd085": "Starting with a list of $3n$ numbers $a_1,a_2,\\ldots,a_{3n}$, one special shuffle concatenates the following three rows in the order shown.\n$$\\begin{gathered}\na_3,a_6,\\ldots,a_{3n},\\\\\na_2,a_5,\\ldots,a_{3n-1},\\\\\na_1,a_4,\\ldots,a_{3n-2}.\n\\end{gathered}$$\nCan finitely many such shuffles transform $1,2,3,\\ldots,192$ into $192,191,190,\\ldots,1$?",
 "2e78a555c0318f680b": "Let $n\\ge2$ be an integer. Prove that\n$$\\sum_{p,q}\\frac{1}{pq}=\\frac12,$$\nwhere the sum is over all pairs of integers $(p,q)$ such that $0<p<q\\le n$, $p+q>n$ and $\\gcd(p,q)=1$.",
 "5717d70267d906017b": "Write all integers from $1$ to $1995$ in order, concatenating them to form $N_1=1234567891011\\ldots19941995$. Erase the digits in even positions to form $N_2$ from the remaining digits in order. Now erase the digits in odd positions of $N_2$ to obtain $N_3$, then those in even positions of $N_3$ to obtain $N_4$. Continue alternating until one digit remains. Find that digit.\nCount positions from the left, starting at $1$. For example, the first digit of $12345$ is $1$.",
 "6f513ac300a598d03c": "Write each positive integer from $1$ to $2024^2$ on a separate card. Their sum is $2024A$. Manuel chooses $2024$ cards whose numbers sum to $A$. Prove that Neva can partition the remaining cards into $2023$ groups of $2024$ cards each, with sum $A$ in every group.",
 "ffc1c977d810d5ca8f": "For each nonempty set $S$ of numbers, write $\\sigma(S)$ and $\\pi(S)$ for the sum and product of its elements, respectively. Let $n$ be a positive integer. Prove that\n$$\\begin{aligned}\n\\sum_{S}\\frac{\\sigma(S)}{\\pi(S)}&=n^2+2n\\\\\n&\\quad-(n+1)\\left(1+\\frac12+\\frac13+\\cdots+\\frac1n\\right),\n\\end{aligned}$$\nwhere the sum ranges over all nonempty subsets $S$ of $\\{1,2,\\ldots,n\\}$.",
 "4744ec0f5018eaa9b4": "Let $k$ be a positive integer. Call a graph $G=(V,E)$ $m$-good if there is a map $f:V\\to\\{1,2,\\ldots,m\\}$ with $f(u)\\ne f(v)$ for every pair of adjacent vertices $u,v$. Call each such map $m$-good.\nSuppose $G$ is $k$-good but not $(k-1)$-good, and $f$ is a $k$-good map on $G$. Prove that there exist vertices $x_1,\\ldots,x_k$ such that $f(x_i)=i$ for $1\\le i\\le k$ and $x_i$ is adjacent to $x_{i+1}$ for $1\\le i<k$.",
 "73083a0539a89c5e87": "In a sequence $a_1,\\ldots,a_n$, a move chooses an index $k$ with $1\\le k\\le n-2$ and performs one of these operations.\n1. Add $1$ to each of $a_k,a_{k+2}$ and subtract $1$ from $a_{k+1}$.\n2. Subtract $1$ from each of $a_k,a_{k+2}$ and add $1$ to $a_{k+1}$.\nStarting from $1,2,\\ldots,2022$, can a finite sequence of moves make all entries equal?",
 "94330234d2293c5a3f": "Let $X$ be a finite set of positive integers such that distinct subsets have distinct sums. Prove that\n$$\\sum_{x\\in X}\\frac1x<\\frac52.$$\nFor example, if $X=\\{1,2,5\\}$, the seven nonempty subset sums $1,2,5,1+2,1+5,2+5,1+2+5$ are all distinct, and $1+\\frac12+\\frac15=1.7<2.5$.",
 "af986dd07846f7fa55": "A mint plans to issue coins in $12$ denominations, each worth a positive integer number of rubles. Can it choose the denominations so that every whole amount from $1$ to $6543$ rubles can be paid exactly with at most $8$ coins? Coins of the same denomination may be used more than once.",
 "ea3ef7adf352688143": "Let $n$ be a positive integer. A sequence of length $n$ consists entirely of zeros and ones. A move replaces two adjacent entries $x,y$ by the single entry $(x+y)\\bmod 2$. Find the largest $k$, in terms of $n$, such that every starting sequence can be transformed into one containing at least $k$ consecutive equal entries.",
 "ed86fcd8ef8ee4a351": "Place each integer from $51$ to $150$ exactly once in a $10\\times10$ array, one per cell. Can this be done so that for every pair of numbers $a,b$ in cells sharing a side, at least one of the equations\n$$x^2-ax+b=0,\\qquad x^2-bx+a=0$$\nhas two integer roots?",
 "0867644ffd78459ff7": "Mykolka and Andriyko take turns writing positive integers $a_1,a_2,\\ldots,a_{2006}$. Mykolka begins by writing $a_1=1$. Each subsequent entry must satisfy $a_n\\le a_{n+1}\\le3a_n$ for $1\\le n\\le2005$.\nAndriyko wins if the sum of the first $2005$ entries and the sum of all $2006$ entries are relatively prime. Otherwise Mykolka wins. Who has a winning strategy? Justify your answer.",
 "1315df58fd3b944860": "One alien arrives on Earth. Starting that day, each alien independently takes one of four actions each day, each with probability $\\frac14$.\n1. It disappears.\n2. It splits into two aliens.\n3. It splits into three aliens.\n4. It does nothing.\nNew aliens start acting on the following day. Find the probability that eventually no aliens remain on Earth.",
 "e23765fe2973a30518": "Four countries each have several cities. Any two cities are joined by at most one road. For each pair of distinct countries, at least $\\frac56$ of all possible roads between their cities exist. Prove that one city can be chosen from each country so that every pair of chosen cities is joined by a road.",
 "9db5d9b314e81b3f21": "Eight poles stand in a row along a road. A sparrow starts at the first pole and flies to a neighbouring pole every minute. Let $a(n)$ count the ways it can reach the last pole after exactly $2n+1$ flights. Set $a(m)=0$ for $m<3$.\nProve that for every $n\\ge4$,\n$$\\begin{aligned}\na(n)&-7a(n-1)+15a(n-2)\\\\\n&-10a(n-3)+a(n-4)=0.\n\\end{aligned}$$",
 "dfbce0909cf314e234": "There are $2010$ positive integers on a blackboard. A move erases two numbers $x,y$ with $y>1$ and writes $2x+1$ and $y-1$. If $4$ divides $y-1$, the player may instead write $2x+1$ and $\\frac{y-1}{4}$.\nFor example, erasing $3$ and $5$ allows the pairs $(7,4)$ or $(7,1)$ if $x=3$, and $(11,2)$ if $x=5$. Several moves are made, with $2006$ and $2008$ erased on the first move. Prove that the original multiset of numbers never reappears.",
 "546ccedff09d0aeacb": "There are $n$ countries on planet S8Q, where $50<n<80$. Every pair of countries is either friendly or hostile. All relationships are mutual. For any three distinct countries $A,B,C$ the following rules hold.\n1. If $A$ and $B$ are friendly and $B$ and $C$ are friendly, then $A$ and $C$ are friendly.\n2. If $A$ and $B$ are hostile and $B$ and $C$ are hostile, then $A$ and $C$ are friendly.\nExactly half the pairs of countries are friendly and the other half are hostile. How many countries are there on S8Q?",
 "50faa31a543b134ac1": "A fair coin is tossed $n$ times. Let $P_n$ be the probability that the number of heads is a multiple of $4$. Find all positive integers $n$ for which $P_n=\\frac14$.",
 "cc21ad617eb1863ed5": "Call a sequence of positive integers $a_1,\\ldots,a_{1000}$ wise if every entry belongs to $\\{1,2,3,4\\}$ and $\\sum_{i=1}^{1000}a_i=2024$. For each wise sequence, write $3^X$ on the board, where $X$ counts the entries equal to either $2$ or $3$. Find the sum of all the numbers written.",
 "4c98c6869849db2237": "Let $n$ be a positive integer. Coins come in all integer denominations from $1$ to $n$. A collector with an ample supply of every denomination wants to fill five boxes as follows.\n- Each box contains at most one coin of each denomination.\n- All boxes have the same number of coins and the same total value.\n- Every pair of boxes together contains at least one coin of every denomination.\n- No denomination occurs in all five boxes.\nIs this possible for (a) $n=109$ and (b) $n=110$?",
 "b55302e55f60e7593a": "Forty thieves divide $4000$ leva among themselves. Call a group of five thieves poor if they receive at most $500$ leva in total. Of all the groups of five thieves, what is the smallest possible number of poor groups?",
 "3a7ebda414479dd2c1": "Some boys in Class 5A sign up for sports. The five lists are numbered $1$ to $5$ for athletics, basketball, volleyball, gymnastics and the decathlon, respectively. Each boy may join any number of lists. For any two different lists $i,j$, exactly $i+j$ boys appear on both. For instance, $1+3=4$ boys sign up for both athletics and volleyball, and $2+5=7$ for both basketball and the decathlon.\nWhat is the smallest possible number of boys who sign up? Give an example attaining this minimum.",
 "fa2179be8034deaa0e": "Colour each integer from $1$ to $25$ blue or red. Determine all colourings satisfying the following rules.\n- The number $5$ is red.\n- If $x,y$ have different colours and $x+y\\le25$, then $x+y$ is blue.\n- If $x,y$ have different colours and $xy\\le25$, then $xy$ is red.",
 "da77867a358774d8ac": "Call a polynomial $p(x)$ admissible if each coefficient belongs to $\\{0,1,2,3\\}$. For a given positive integer $n$, how many admissible polynomials satisfy $p(2)=n$?",
 "98d2c78e1717199eb7": "A shipment bound for the Salyut space station consists of at least $35$ containers with a total mass of $18$ tonnes. Each of seven Progress spacecraft can carry at most $3$ tonnes. The seven spacecraft can transport any chosen $35$ containers in a single trip. Prove that they can transport all the containers in a single trip.",
 "4e44fbb2e5bc8dd995": "Call an integer $n\\ge2$ a college number if $\\{1,2,\\ldots,n\\}$ can be partitioned into two disjoint sets $\\mathcal S,\\mathcal P$ such that the sum of the elements of $\\mathcal S$ equals the product of the elements of $\\mathcal P$. For example, $7$ is a college number because $2+4+5+7=1\\cdot3\\cdot6$.\n1. Prove that $4$ is not a college number.\n2. Is $5$ a college number? What about $6$?\n3. Prove that every integer $n\\ge7$ is a college number.",
 "92d095aef8403a89a4": "Call a nine-digit positive integer beautiful if all its digits are distinct. Prove that at least $2018$ beautiful numbers are multiples of $37$.",
 "f9cc946adf2f36939c": "Eleven olympiad committee members keep the problems in a locked chest. No five members can open it by combining their keys, but any six members can. How many locks are needed, and how many keys should each member receive?",
 "d5dad14155fd7d86b5": "Let $a_1,a_2,a_3,a_4,a_5$ be real numbers. At least $N$ of the ten sums $a_i+a_j$ with $i<j$ are integers. What is the greatest possible $N$ if at least one of the sums is not an integer?",
 "1d513e5b2b09202ea6": "Fill a table with $9$ rows and $2001$ columns using the positive integers $1,2,\\ldots,2001$, each exactly $9$ times. The absolute difference between any two entries in the same column is at most $3$. The column sum is the sum of all entries in that column. What is the largest possible value of the smallest column sum?",
 "0345cb08d7c7af8f22": "Transform a number by writing down, in order, its total number of digits, the number of even digits and the number of odd digits. Concatenate these three counts to form the new number. For example, $11223344556677$ becomes $1468$, and $200000$ becomes $660$.\nRepeat this operation. Prove that every starting number with at most $18$ digits reaches a fixed point in at most $3$ steps.",
 "5c11de4060275118ba": "A host writes $100$ distinct natural numbers on $100$ tokens that feel identical. The player knows neither the largest nor the smallest number in advance. The host draws the tokens uniformly at random without replacement and announces each number. The player may stop immediately after any announcement and wins if that number is the largest of all. Stopping on another number or never stopping is a loss. The host claims that the player can win with probability greater than $\\frac14$.\n**Part A.** Petros first considers four tokens carrying numbers $j_1>j_2>j_3>j_4$. Find the winning probability for each strategy.\n- $S_1$ stops at the first number.\n- $S_2$ listens to the first number, then stops at the first later number greater than it.\n- $S_3$ listens to the first two numbers, then stops at the first later number greater than both.\n- $S_4$ listens to the first three numbers and stops at the fourth only if it exceeds all three.\n**Part B.** Describe a strategy for the $100$ tokens and prove that it wins with probability greater than $\\frac14$.",
 "d34a5f6054df0229f9": "The kingdom of Sanjiu has $2005$ cities, some connected by one-way roads. For each pair of cities, there is a directed path from one to the other in at least one of the two directions.\nThe king wants to station governors so that every city without a governor can be reached by a single road from a city with a governor. Prove that $1003$ governors suffice.",
 "bd76dab0ec0dca7a90": "There are $n+1$ weights with positive integer masses totalling $2n$. A two-pan balance is initially empty and level. At each step, place a heaviest remaining weight on the lighter pan, or on either pan if the balance is level. Prove that the balance is level again after all the weights have been placed.",
 "5736801e71bb82e9ab": "Five chess players each play every other player once. All five final scores are distinct. Determine the result of every game, given the following facts.\n1. The winner of the tournament drew no games.\n2. The runner-up lost no games.\n3. The fourth-place player won no games.",
 "c67e949a29b8983f74": "At the start of the Mighty Mathematicians' first football match of the season, the $22$ players on the field, $11$ per team, wear all jersey numbers from $1$ to $22$ exactly once. At half-time the coach replaces the goalkeeper, who wears number $1$, with a reserve player. After the change the jersey numbers on the field are still pairwise distinct, and the two teams have equal sums of jersey numbers.\nWhat are (a) the smallest and (b) the largest possible positive jersey numbers of the reserve player?",
 "93abf21fb4839b73e3": "Each of $100$ ribbons is held at its two ends by two different children from a group of $20$. No two children share more than one ribbon. There are exactly $4050$ ways to choose two ribbons whose four ends are held by four different children. Prove that every child holds the same number of ribbons. (Iran 2003)",
 "0dd7e3f50c9082a141": "Each week the Joker lottery draws a sequence of seven digits. The digits are chosen independently and uniformly from $0,1,\\ldots,9$, and the first digit may be $0$. What is the probability that the sequence contains at most five distinct digits?",
 "f3bd58ad600aefaf51": "In a volleyball tournament, each pair of the $73$ teams plays exactly once. After the tournament, the teams are partitioned into two nonempty groups. Each team in the first group won $n$ matches, and each team in the second won $m$ matches. Is it possible that $m\\ne n$?",
 "fda5d55fd9ccc42994": "A binary word is a sequence $(a_0,a_1,\\ldots,a_n)$ of zeros and ones. Call a word of even length dyadic if entries equally far from opposite ends sum to $1$, so that $a_i+a_{n-i}=1$ for every $i$. For example, $(1,0,0,1,1,0)$ is dyadic.\nHow many binary words of length $16$ are not themselves dyadic but can be split into four consecutive dyadic blocks of length $4$?",
 "eedb80cd39211e1f84": "Let $G$ be a graph with at least two vertices. For each vertex $v$, let $n(v)$ be the sum of the degrees of its neighbours. Suppose $G$ has no cycle of length $3$ or $4$. Prove that there are distinct vertices $u,v$ with $n(u)=n(v)$.\nThe degree of a vertex is its number of neighbours. A cycle of length $k$ consists of distinct vertices $v_1,\\ldots,v_k$ with edges between successive vertices and an edge from $v_k$ to $v_1$.",
 "bd1deb409e988606ac": "Five $n$-digit numbers are written using only the digits $1$ and $2$. Every pair agrees in exactly $m$ positions, and no position has the same digit in all five numbers. Prove that\n$$\\frac25\\le\\frac mn\\le\\frac35.$$",
 "380f26c5ddde97f994": "There are $50$ clubs on an island. Each inhabitant belongs to one or two clubs. Each club has at most $55$ members, and any two clubs have at least one member in common. Find all possible numbers of inhabitants.",
 "4e23f6b943fa117b3b": "Is there a positive integer $n$ such that more than half of the integers $1,2,\\ldots,n$ have an even digit sum?",
 "c2a34f61e25980fdb6": "Let $n$ be a positive integer. Marko has $2n$ cards, two labelled with each integer from $1$ to $n$. He shuffles them and lays them in a row. For every $k\\in\\{1,2,\\ldots,n\\}$, exactly $k$ other cards lie between the two cards labelled $k$. Prove that $4\\mid n^2+n$.",
 "61e7a837628c9502cc": "A teacher repeats the digits $1,2,\\ldots,9$ in that order to form a $2018$-digit number. Andriy and Olesya take turns crossing out two digits, with Andriy moving first. On each turn they may remove the first two digits, the last two digits, or the first and last digits of the current number.\nThe game ends when two digits remain. Olesya wins if this two-digit number is divisible by $3$. Otherwise Andriy wins. Who wins with optimal play?",
 "38360816c5d63f8520": "For each positive integer $n$, let $d(n)$ be the number of positive divisors of $n$, and let $e(n)=\\left\\lfloor\\frac{2000}{n}\\right\\rfloor$. Prove that\n$$d(1)+d(2)+\\cdots+d(2000)=e(1)+e(2)+\\cdots+e(2000).$$",
 "98f79c5f46d4c03100": "Each of nine people gives $100$ forints to each of exactly five other people. Prove that by the end of the exchanges at least two people have experienced the same net change in wealth.",
 "a326a46a969dc8aeec": "A keyboard has ordinary keys and modifier keys. A shortcut consists of one ordinary key together with any number of modifier keys, possibly none. Each shortcut can launch at most one program. What is the smallest total number of keys needed to launch at least $100$ different programs?",
 "2ab2f4c22c4efe0720": "Fewer than $10$ students play in a chess tournament. Two are in Grade 7 and the rest are in Grade 8. Each pair plays exactly once. A win scores $1$ point, a draw $0.5$ and a loss $0$. The two Grade 7 students score $8$ points in total, and all Grade 8 students have equal scores. Find all possible numbers of Grade 8 students.",
 "81a888934f52f755b8": "In a round-robin football tournament with $n\\ge5$ teams, each pair plays once. A win earns $3$ points, a draw $1$ point and a loss $0$ points.\nThe team finishing third from last scores strictly fewer points than every team above it and strictly more than each of the two teams below it. It wins more matches than each team above it and fewer than each team below it. Find the smallest possible value of $n$.",
 "f2e79bf40594747931": "A country has $N$ cities. Some pairs are connected by direct, two-way air routes. For every integer $k$ with $2\\le k\\le N$, any set of $k$ cities has at most $2k-2$ routes between them. Prove that the routes can be assigned to two airlines so that no cycle consists entirely of routes operated by the same airline.",
 "fccb7bbe5b75e99ad8": "Prove that the integers greater than $1$ cannot be partitioned into two nonempty sets such that whenever $a$ and $b$ belong to the same set, $ab-1$ also belongs to that set.",
});

// The same sentence may appear in the derivation, a masked question, a
// worked step, or the explanation on both a sound and a faulty opening.
const comboEnglishPhrases = Object.freeze({
 "d4cde5be16001be11c": [
  ["minimum is 408. First provide a counterexample coloring from 1 to 407:","The minimum is 408. First give a counterexample on the integers from 1 to 407. To do so,"],
  ["Suppose 1 to 408 exist with a coloring avoiding both inequalities.","Suppose a coloring of the integers from 1 to 408 avoids both inequalities."],
  ["a forbidden pair with the first 8","a forbidden set of nine numbers together with the first eight"],
  ["Suppose the red reaches 8 first at time r=8+m, where there were previously m blue numbers","Suppose the eighth red number occurs first, at r=8+m, with m earlier blue numbers"],
  ["Suppose that 9 blue is first reached at moment r=9+m, where there were previously m red numbers","Suppose the ninth blue number occurs first, at r=9+m, with m earlier red numbers"],
  ["Assume that 9 blue is first reached at moment r=9+m, where previously there were m red numbers","Suppose the ninth blue number occurs first, at r=9+m, with m earlier red numbers"],
  ["$$ is substituted into the expression of R, the coefficient of S is","$$ Substituting the expression for R gives the coefficient of S as"],
  ["Substitute the expression of R, the coefficient of S is","Substituting the expression for R gives the coefficient of S as"],
  ["then use the lower bound of S, obtain","so the lower bound for S gives"],
  ["$$ uses first the coefficient","$$ Here we use the coefficient"],
  ["the second-order adjacent increments are","the successive differences of the quadratic are"],
 ],
 "45a1a18ebf93fe11d8": [
  ["together with S1, the minimum is","and the counterexample for 1007 shows that the minimum is"],
 ],
 "93e60cb3f7fa577b4d": [
  ["S3 thus cannot occur","An infinite descending sequence is therefore impossible"],
  ["both satisfying S5","each with no adjacent indices and with the same weighted sum"],
  ["together with S4","together with termination"],
 ],
 "c1b7bb7f8e7ad5d950": [
  ["the largest 2 power dividing","the largest power of 2 dividing"],
  ["the lowest 2 power divisor of","the largest power of 2 dividing"],
  ["by S2 and induction it is a winning state.","so by the induction hypothesis the opponent can win."],
  ["With r=1 as the base case, S2–S3 is completed by r induction.","With r=1 as the base case, this completes the induction on r."],
  ["The upper bound of A is n−1.","A may take at most n−1 stones initially."],
  ["ℓ(n)=n and A are in losing positions, and B is in winning position","ℓ(n)=n, so A loses and B wins with optimal play"],
  ["A can win by S2 taking ℓ(n) first","A wins by taking ℓ(n) first"],
  ["the lowest 2 power factor of the remaining number on each turn until all are taken; S2–S3 ensures that this move never exceeds the opponent's previous move.","as many stones as the largest power of 2 dividing the number remaining. The argument above shows this is legal after each opposing move."],
 ],
 "5f531680608b0a58c2": [
  ["The P in S3 may also take","An alternative choice of P is"],
  ["and S4–S5 holds entirely as before","so the same remainder calculations apply"],
 ],
 "37b943f3098a372715": [
  ["If r=0, then n=1 and u are always 0, and s=c_0 is at most 1 at each point.","If r=0, then n=1 and u vanishes identically, so s=c_0 is at most 1 at each point."],
 ],
 "7b159e6f188e08b352": [
  ["combined with S1","combined with the construction for powers of 2"],
 ],
 "e32b0cb297461d9268": [
  ["The strict equality threshold does not fall at the midpoint of a pair of distinct numbers","Neither of two distinct values is equal to their midpoint"],
  ["the aforementioned genuine counterfeits","the actual counterfeit notes"],
  ["Thus (a) at most 2 times, (b) at most 3 times hold.","Thus at most 2 tests are needed in (a) and at most 3 in (b)."],
 ],
 "d29125fe02c8ae30f2": [
  ["Let C be the maximum of the absolute values of these finitely many integers. For any positive integer N, denote aᵢ(N)=|Aᵢ∩[−N,N]|. Translate this finite portion by xᵢⱼ, and it remains pairwise disjoint, and entirely contained in the integer interval [−N−C,N+C], thus","For each i choose shifts xᵢⱼ, 1≤j≤kᵢ, giving disjoint translates of Aᵢ. Let C be the maximum of their absolute values over all i,j. For a positive integer N put aᵢ(N)=|Aᵢ∩[−N,N]|. Fix i. The kᵢ translates of this finite subset are pairwise disjoint and all lie in [−N−C,N+C]. Counting their elements gives"],
  ["Since Aᵢ cover all integers, every integer in interval [−N,N] is counted at least once by one of them, so","The sets Aᵢ cover the integers. Summing the bounds over i and counting each integer in [−N,N] at least once gives"],
 ],
 "d1c6826ccd8e3080c4": [
  ["pairing is adopted using S1, S2, S3 respectively","use the corresponding one of the three pairings just constructed"],
 ],
 "0af6b424d9f12619f1": [
  ["maximum is $\\boxed{(n+1)/n}$.","The greatest possible characteristic is $\\boxed{(n+1)/n}$."],
  ["** upper bound. ** assumes that the eigenvalues of a permutation are strictly greater than","**Upper bound.** Suppose the characteristic of an arrangement is strictly greater than"],
  ["The largest $n$ number of $$","Consider the largest $n$ numbers, $$"],
  ["The largest $n$ number in $$","Consider the largest $n$ numbers, $$"],
  ["$$ such that the ratio of any two numbers does not exceed","$$ The ratio of any two of them is at most"],
  ["The last strict equality is equivalent to","The last strict inequality is equivalent to"],
  ["The last strict mark is equivalent to","The last strict inequality is equivalent to"],
  ["hence $m$ in the row and column where it lies must have the large number $n^2$.","Thus both the row and the column containing $m$ must contain $n^2$."],
  ["but two rows each containing $n^2$ intersect only at $n^2$'s own cell and cannot also contain $m$, a contradiction.","These two lines intersect only in the cell occupied by $n^2$, leaving no place for $m$. This is a contradiction."],
  ["** construction. The ** rows are labeled with","**Construction.** Label the rows and columns by"],
  ["in each row, the second term traverses","as the row index varies, the second term runs through"],
  ["The constructed eigenvalue is therefore at least the sought upper bound.","Thus the characteristic of this matrix attains the upper bound."],
 ],
 "cbc2ff87d724be515b": [
  ["is guaranteed to hold if and only if α≥1/17 increases.","The guarantee holds if and only if α≥1/17, with volumes measured in litres."],
  ["This 12 rank 0,1,…,11 is distributed across four rows, three per row, with a total rank sum of 66.","The twelve ranks 0,1,…,11 are distributed among the four rows, three per row, and sum to 66."],
  ["at least one row has a sum of its three integer ranks at least","the ranks in at least one row sum to at least"],
  ["The following four lines (each number given in 1/17 liters) give extremal distributions:","The following four rows give an extremal distribution in units of 1/17 litre."],
  ["The sum of every three numbers in each row is 17, so each row has exactly 1 units increased.","The three numbers in every row sum to 17, so each row contains exactly one litre."],
  ["the smallest positive gap exactly 1 units","the smallest positive gap exactly one unit"],
  ["Therefore, any α<1/17 cannot be guaranteed, and the closed endpoint 1/17 itself may be taken.","Thus no α<1/17 works, and α=1/17 does work."],
 ],
 "408b0989a5939b8a79": [
  ["g=5 and 7 are forbidden by themselves","g=5 and g=7 are themselves prime"],
 ],
 "53b058def1f68a1823": [
  ["In S3 take","In this bound take"],
  ["The right end of S2","The right-hand side of the counting bound"],
  ["S1 has guaranteed that B contains none of A_i","By construction, B contains none of the sets A_i"],
  ["S1 takes on B=A, the empty count of S2 still holds","we have B=A and the counting bound remains valid"],
 ],
 "5769c5db0d413aef9c": [
  ["Designate the set A as the three genuine coins from Pinocchio","Let A consist of the three coins offered to Pinocchio"],
  ["The second A is strictly heavier and equivalent to","A is strictly heavier in the second weighing if and only if"],
  ["If A are all genuine","If all the coins in A are genuine"],
  ["the second A must be strictly heavier","A must be strictly heavier in the second weighing"],
  ["Conversely, if in the second weighing A is strictly heavier than k≥1, then","Conversely, suppose A is strictly heavier in the second weighing but k≥1. Then"],
  ["Because t≤1, hence h≥1, thereby","Since t≤1, we get h≥1 and hence"],
  ["at the second balance or A lighter, the previous relation must not be fully true","if the second weighing balances or A is lighter, A contains at least one counterfeit"],
 ],
 "c741e34cbe7f219f39": [
  ["By [S2–S3]","Combining the two counts"],
 ],
 "848a19a03e373d1324": [
  ["its run length (the number of maximal consecutive segments of identical characters)","its number of runs (maximal consecutive blocks of identical symbols)"],
  ["There is $|D(w)|","We have $|D(w)|"],
  ["r(w)$: deleting","r(w)$. Deleting"],
  ["if deleting position $i<j$ results in the same word, then compare the output from position $i$ to position $j-1$, enforce","if deleting either of two positions $i<j$ gives the same word, comparing output positions $i$ through $j-1$ forces"],
  ["** upper bound. ** For each binary word $n-1$ of length $x$, take a word $n+1$ of length $x01$.","**Upper bound.** For each binary word $x$ of length $n-1$, take the word $x01$ of length $n+1$."],
  ["** lower bound. **","**Lower bound.**"],
  ["any two completely alternating words of length $n+1$ have at least two 0 and two 1, so $U,V$ cannot be a completely alternating word.","each fully alternating word of length $n+1$ has at least two zeros and two ones. Hence neither $U$ nor $V$ is fully alternating."],
 ],
 "8dc3cd0962698043b9": [
  ["S2 and S3 complete strong induction","The two cases complete the strong induction"],
 ],
 "d06073a7b4f7ab7b60": [
  ["The following gives a complete structural description of all equality-reaching arrangements, including all cyclic rotations.","We classify the permutations attaining each extreme, including all cyclic rotations."],
  ["Identity |z|=-z+2z_+ and each number exactly once as a preceding, following term given S","Use |z|=-z+2z_+. Each number occurs once as a predecessor and once as a successor, giving S"],
  ["Consider the predecessor a of number 1.","Consider the predecessor a of 1."],
  ["this side contributes","this edge contributes"],
  ["Among the (a₁,…,a₆), 5,6,7,8,9,10 is a permutation of a₆∈{5,6}.","Here (a₁,…,a₆) is a permutation of 5,6,7,8,9,10 with a₆∈{5,6}."],
  ["The difference between 38 and ","The gap below 38 is "],
  [", for non-negative integer k, is 0, and only when k=4.",". For integer k in this range, the product on the right is nonnegative and vanishes only at k=4."],
  ["The equality requires k=4 and the above two sets' sums achieve their maximum and minimum","Equality requires k=4 and the sums over U and V to be maximal and minimal, respectively"],
  ["so in the maximum arrangement each of the four large numbers","Thus in every maximizing permutation each of the four large numbers"],
  ["the other predecessors have at most 6","the other predecessors are at most 6"],
  ["Therefore all maximal permutations can be generated and generated in exactly this way:","Each maximizing permutation arises uniquely by the following procedure."],
  ["The previous relations and this structure pertain to directed back edges, without assuming reverse order invariance; zero-contribution edges such as 3→2, 6→4 are included in non-positive branches.","The direction of each edge matters. Edges such as 3→2 and 6→4 have zero contribution.\n\nTo count the minima, first rotate so that 1 comes first. If the six-term block ends in 5, the preceding term is 6 or 7. In either case there are $4!$ orders of the other terms, of which $3!$ contain the forbidden adjacency 10→6. This gives $2(4!-3!)=36$ orders. If the block ends in 6, the 5 must either come first or immediately follow 7. In each case there are $4!$ orders before excluding the $3!$ that place 10 immediately before the final 6. This gives another 36 orders. Restoring all ten rotations gives $10(36+36)=720$ minimizing permutations.\nFor the maximum, choose the four directed pairs in $4!$ ways, arrange the six distinct blocks around a circle in $5!$ ways and choose any of the ten starting positions. Thus $4!\\cdot5!\\cdot10=28800$ permutations attain the maximum."],
 ],
 "7719bcda8636bf4c5a": [
  ["Combined with S3, the smallest k is exactly 63.","The matching construction shows that the smallest k is exactly 63."],
 ],
 "5e3fb3bdac804b787d": [
  ["By S1,","By the formula for iterated powers of F,"],
  ["then S1 also gives","then the same formula gives"],
 ],
 "a054f50620c7f8a131": [
  ["The first c1 weights of 1 grams enable unique representations for each weight from 0 to c1.","The c1 one-gram weights uniquely represent every mass from 0 to c1."],
  ["Suppose the smaller weight has been uniquely represented 0 to S","Suppose the smaller weights uniquely represent every mass from 0 to S"],
  ["Adding ci of a_i, the representation interval of j of a_i is","After adding ci copies of a_i, the masses represented using exactly j of these copies form the interval"],
  ["the ordered decomposition of","the ordered factorizations of"],
  [", 3, and 67 are all prime, so there are only [201], [3,67], [67,3] three ordered decompositions.",". Both 3 and 67 are prime, so the only ordered factorizations are [201], [3,67] and [67,3]."],
  ["Corresponding to three groups are: 200 pieces of 1 grams; 2 pieces of 1 grams and 66 pieces of 3 grams; 66 pieces of 1 grams and 2 pieces of 67 grams.","The three collections are 200 one-gram weights, 2 one-gram weights with 66 three-gram weights, and 66 one-gram weights with 2 weights of 67 grams each."],
  ["The last two groups satisfy (a) requirement; (b)'s answer is 3 groups.","The last two collections each solve part (a). The answer to part (b) is 3."],
 ],
 "f335361e72bd562f78": [
  ["Since $b\\le37$ and $b$ are odd and $3\\nmid b$, $b$ have","Since $b$ is odd, $b\\le37$ and $3\\nmid b$, it has"],
 ],
 "0145416f966b68395a": [
  ["At 100 dollars per 1 unit.","Measure the pot in units of 100 dollars."],
  ["100 dollars per 1 unit.","One unit is 100 dollars."],
  ["State (r,j) means still able to withstand r negative outcomes, currently has j units in the pot; r=0 has ended with gain 0.","In state (r,j), the pot contains j units and the game ends after r more tails. At r=0 the payoff is zero."],
  ["The following non-negative functions are defined:","Use the following nonnegative functions."],
  ["there exists U_r(j)≥j, and","we have U_r(j)≥j and"],
  ["Substitute j=0 and 1 directly into the table above; for j≥2, the right-hand side =","For j=0,1, substitute the values defining U_r directly. For j≥2, the expected potential after a flip is "],
  ["for j≥2, the right-hand side =","For j≥2, the expected potential after a flip is "],
  ["r=1,j=1 when equality holds, the other listed lower states can be directly verified.","Equality holds at r=1, j=1. The remaining small states follow by direct substitution."],
  ["the payoff obtained upon stopping j","the payoff j obtained by stopping"],
  ["apply the non-negative variable Fatou inequality","apply Fatou’s lemma for nonnegative random variables"],
  ["The third negative outcome appears almost surely in infinite tossing","In an infinite sequence of flips, the third tail occurs almost surely"],
  ["when 2 or 3 negative face opportunities remain, stop after 2 consecutive positive outcomes; when only 1 negative face opportunities remain, stop after 1 positive outcomes.","with two or three strikes left, stop after two consecutive heads. With one strike left, stop after one head."],
  ["After each negative outcome, the pot resets and the problem reduces to the same type with 1 fewer opportunities.","Each tail empties the pot and leaves one fewer strike."],
  ["Let the gain starting from an empty pot be V_r, then","Let V_r be the expected payoff from an empty pot with r strikes left. Then"],
  ["; one round waits for 2 consecutive positive outcomes and ends the round if a negative outcome occurs during the wait, with success probability 1/4, thus",". With at least two strikes left, a round ends with two heads or the first tail, whichever occurs first. The probability of two heads is 1/4, so"],
  ["Finitely many such rounds all almost surely terminate, the strategy is valid.","There are at most three rounds, each of which ends almost surely."],
  ["Continuing once when there are 1 units in the pot is also optimal, but does not affect the expected value.","With one strike left and one unit in the pot, flipping once more has the same expected payoff as stopping."],
 ],
 "e2eb49376a73f7b929": [
  ["by S2, these values","by the ordering of entries of a fixed rank, these values"],
 ],
 "946c2fb5ebe5281a7f": [
  ["chooses each time the previous relation to ensure the existence of another person's distribution, A increases 1 per step. A initially has 4 pens, so","At each step let one of these other children distribute pencils. A gains one pencil per step. Starting with 4 pencils, A needs"],
  [" steps are required to reach 299 pens; in each prior step, the previous relation has been proven valid."," steps to reach 299 pencils. The preceding argument guarantees a legal move at each step."],
  ["This is a finite process, together with an upper bound from the previous relation, the sought maximum value is 299.","The process is finite and attains the upper bound of 299."],
 ],
 "6e53dc77b69e463299": [
  ["all of which are first fixed strings of S3","all of which are among the fixed strings just described"],
  ["by S2, the entire sequence","by the criterion for losing positions, the entire sequence"],
 ],
 "5a2b1cd4198b8f4d98": [
  ["by S1's points formula","by the formula for a player’s score"],
 ],
 "a05b58108b21eabdcd": [
  ["Together with S1, the answer is","Combining this with the initial values gives"],
 ],
 "b9a80d549541f7abd2": [
  ["lower bound need not be integrality: rewrite the sum as","The lower bound does not require the quotients to be integers. Rewrite their sum as"],
  [", the sum of each pair of proportional values ≥2, obtain",". Each reciprocal pair sums to at least 2, giving"],
  ["if all aᵢ are not equal","if the aᵢ are not all equal"],
 ],
 "d91691597d27e2ae49": [
  ["Extended by S2, the entire set is covered.","Extending by blocks of 2p covers the entire set."],
 ],
 "35b7884a36a08f3729": [
  ["decomposed by S2","decomposed by the chain construction"],
  ["The S1 pigeonhole argument","The pigeonhole argument"],
 ],
 "10fc149563ed06fecd": [
  ["Divide 50 silver coins by weight into increasing order and denote them as A1<⋯<A50, divide 51 gold coins as B1<⋯<B51;","Label the silver coins A1<⋯<A50 and the gold coins B1<⋯<B51 in increasing order of weight. Here"],
  ["Divide 50 silver coins by weight in increasing order as A1<⋯<A50, and denote 51 gold coins as B1<⋯<B51;","Label the silver coins A1<⋯<A50 and the gold coins B1<⋯<B51 in increasing order of weight. Here"],
  ["51 lightest coin.","51st lightest coin."],
  ["For algorithm clarity, formally define P(0)= as true, P(51)= as false, without corresponding actual coins.","For convenience, define P(0) to be true and P(51) to be false. Neither requires an actual coin comparison."],
  ["Always P(l) is true and P(r) is false; at each step, the interval length","Throughout the search, P(l) is true and P(r) is false. At each step, the interval length"],
  ["then from P(i+1) it is false that A(i+1)>B(51−i).","then P(i+1) is false, so A(i+1)>B(51−i) because the weights are distinct."],
  ["Therefore, L is the lightest among all 51 coins.","Thus L consists of the 51 lightest coins."],
  ["the 51-lightest among all","the 51st lightest overall"],
  ["Weigh these two coins once to determine their identities.","Compare these two coins once to find the heavier one."],
  ["The algorithm performs only one comparison between a silver coin and a gold coin at each step, without utilizing the additional capability of weighing multiple coins at once.","Each weighing compares just one silver coin with one gold coin."],
 ],
 "1e814d3a781520c9ce": [
  ["and z are respectively even, odd.","with z even in the first case and odd in the second."],
  ["then recovered by S1 to (a,b,c,d).","then the original parametrization recovers (a,b,c,d)."],
 ],
 "43cb5a0e45a9cde546": [
  ["S1–S4 completes two parts.","This proves both parts."],
 ],
 "8d7ba815407c9edf57": [
  ["contradicting S1.","contradicting the distinctness of the pair sums."],
 ],
 "465e090097a015a8e8": [
  ["only changes S2's a_1≥1 to a_1≥0","only replaces a_1≥1 by a_1≥0"],
  ["subtracting 1 from each term in S3","subtracting 1 from each term in the construction"],
 ],
 "c68dfddd43916beb1e": [
  ["In the non-empty range of decimal digits 1 to m, 1≤m≤9 and n are positive integers.","Since 1 through m must be decimal digits, we have 1≤m≤9. The number n of copies of each digit is a positive integer."],
 ],
 "6d3342622307f2f574": [
  ["By S1, different powers","Since (x,2x) contains at most one power of 2, different powers"],
  ["Combining S2 yields","Combining this with the upper bound gives"],
 ],
 "00d9acbe0c9ee2eab4": [
  ["Prove closure. ",""],
  ["The optimal game value is the lower bound strategy of","The value of the game under optimal play is"],
  ["**Petya. ** chooses a 0, a $1/2$,","**Lower bound.** Petya chooses one 0, one $1/2$,"],
  ["**Vasya for any input upper bound strategy. ** arranges the numbers by size as","**Upper bound.** For any input, Vasya sorts the numbers in increasing order, allowing ties, as"],
  ["** arranges the numbers by size as","Vasya orders the numbers by size as"],
  ["$$ for each $r=1,","$$ For each $r=1,"],
  ["$$ from the $r+1$-th to the $2n-r$-th term consist of $2(n-r)$ terms, each at least u; finally, the r-th term each at least v. Remove the first r non-negative terms, obtain","$$ The $2(n-r)$ terms in positions $r+1$ through $2n-r$ are at least u, and the final r terms are at least v. Dropping the first r nonnegative terms gives"],
  ["which is exactly the product of (2) and $r=","which is the product bounded in (2) for $r="],
 ],
 "4e2e2f3a8cd6f2f1f9": [
  ["Suppose there exists A_1,…,A_5 unordered pairs each with distance at least 5, then the sum of distances among 10 points is","Suppose five points A_1,…,A_5 have pairwise distances at least 5. Summing the distances over all 10 unordered pairs gives"],
  ["Fix a coordinate, suppose 5 points have k 1 at this coordinate, then exactly k(5−k) unordered point pairs have different coordinates.","Fix a coordinate. If k of the five points have a 1 there, then exactly k(5−k) unordered pairs differ in that coordinate."],
  ["contradicting S1","contradicting the lower bound D≥50"],
 ],
 "3b88ff73c4dbe31949": [
  ["construct n rounds of matches using S2–S3 for n+1 even teams","apply the even-team construction to n+1 teams to get n rounds"],
  ["construct a n-round schedule for n+1 even teams using S2–S3","apply the even-team construction to schedule n+1 teams in n rounds"],
  ["Together with S1, all lower bounds are achieved.","These schedules attain the lower bounds."],
 ],
 "34b5962ad2e0261870": [
  ["By S2, these m covering classes","By maximality, these m classes"],
 ],
 "ebb14636186aae399c": [
  ["the sum over S1","the sum over the teams beaten by K"],
  ["If in case S2 there is no team","If there is no team"],
  ["By S1, n(n−1)","Counting each game once, n(n−1)"],
  ["By S1, [2]2(n−1)","Counting each game once, [2]2(n−1)"],
 ],
 "9708f3dc0df15a72a2": [
  ["S3 classes of final states","The resulting classes of final states"],
  ["Coverage is guaranteed by S2, realizability, and no duplicates within classes by S3, no duplicates between classes by S4.","The construction covers every possible outcome. Each class has no duplicates, and different classes are disjoint."],
 ],
 "8b95db05ffa05dd5e8": [
  ["** odd losing state. **","**Odd positions lose.**"],
  ["** is a losing position when odd. **","**Odd positions lose.**"],
  ["**2's odd powers are losing states.","**Odd powers of 2 lose."],
  ["**2 to an odd power is a losing position.","**Odd powers of 2 lose."],
  ["** assuming $n=2^e$, where","** Let $n=2^e$, where"],
  ["Remaining numbers are","The number of candies left is"],
  ["** even and not a 2 power is a winning state. ** is written as","**Even numbers that are not powers of 2 win.** Write"],
  ["** is even and not a power of 2, it is a winning state. ** is written as","**Even numbers that are not powers of 2 win.** Write"],
  ["** is written as","For an even number that is not a power of 2, write"],
  ["and $m>1$ are odd numbers.","and $m>1$ is odd."],
  ["and $m>1$ are odd.","and $m>1$ is odd."],
  ["Removing $d=m$ candies, legally leaving","Remove $d=m$ candies. This leaves"],
  ["which is a positive odd number, is a losing state.","a positive odd number and hence a losing position."],
  ["**2 has a winning state for even positive powers. ** if","**Positive even powers of 2 win.** If"],
  ["thus the classification and corresponding first-player strategy holds.","so the classification and the corresponding strategy follow."],
 ],
 "af2360ef9478488709": [
  ["When k≥K and k are even","For even k≥K"],
  ["when k≥K and k are odd","for odd k≥K"],
 ],
 "1ef215b177e562bdea": [
  ["**3, 4 are red. **","**Both 3 and 4 are red.**"],
  ["** is blue from","** The following sums must be blue:"],
  ["**3 is red, 4 is blue. ** is obtained from","**3 is red and 4 is blue.** Start with"],
  ["**3 blue, 4 red. ** is obtained from","**3 is blue and 4 is red.** Start with"],
  ["**3, 4 are both blue. **","**Both 3 and 4 are blue.**"],
  ["$3+4=7$ force 7 to be red","$3+4=7$ forces 7 to be red"],
  ["but $2+11=","But $2+11="],
  ["but $4+9=","But $4+9="],
  ["** is composed of","** The sums are"],
  ["is obtained from $2+4=6$ yielding 6 blue","Since 2 and 4 are red, $2+4=6$ makes 6 blue"],
  [", 5, 6, 7. From",". From"],
  ["5, 6, 7, all blue.","all of which are blue."],
 ],
 "34f19aaf3aa351d1ef": [
  ["But n>m and m are the largest elements of S(A), which is a contradiction.","But n>m, contradicting the maximality of m in S(A)."],
 ],
 "9db5d9b314e81b3f21": [
  ["Let $v_n$ record the number of paths that reach the $2,4,6,8$-th stick after $2n+1$ flights","Let the four coordinates of $v_n$ count walks ending at poles $2,4,6,8$, respectively, after $2n+1$ flights"],
  [", with coordinates representing the four coordinates of $v_0=",". The initial vector is $v_0="],
  ["Expand the top-left principal minor of $tI-T$ along the last row to obtain","Expand each leading principal minor of $tI-T$ along its last row to obtain"],
  ["By Cayley -- Hamilton theorem","By the Cayley–Hamilton theorem"],
  ["the eighth rod","the eighth pole"],
 ],
 "1aae9435665990e695": [
  ["The minimum number of $\\boxed{2}$ is required. Two ** are sufficient. ** records the first block to be authenticated as $A$.","The minimum number of moves is $\\boxed{2}$. **Two moves suffice.** Denote the first piece by $A$."],
  ["The only common metal blocks between the two groups are $A$, and both weigh exactly $11$, so neither causes the bag to break.","The two groups share only piece $A$. Each group weighs exactly $11$ kg, so neither test breaks the bag."],
  ["Two unbroken bags imply","The bag survives both tests, so"],
  ["Given that the weight of all blocks is a positive integer, it determines $a=1$.","Since each weight is a positive integer, $a=1$."],
  ["** once is not enough. **","**One move is insufficient.**"],
 ],
 "40e065e4d4c14644d7": [
  ["If n=2^k and k are odd","If n=2^k with k odd"],
 ],
 "202d247c9dbd0bdcb8": [
  ["S1 chooses A simultaneously satisfying size and no-prohibited-group","The maximal set A satisfies both the size and exclusion"],
 ],
 "546ccedff09d0aeacb": [
  ["the unique answer is 64 nation.","there must be exactly 64 countries."],
 ],
 "a983f0043498baf362": [
  ["according to S4, thereafter each day the number decreases by at least 1","the number of intact wires decreases by at least 1 each day"],
  ["at most 578 morning for reaching the goal","at most 578 mornings to reach the goal"],
 ],
 "4ba8a92048c224fc9d": [
  ["If n=2m and m are odd","If n=2m with m odd"],
  ["If n=2m and m are even","If n=2m with m even"],
 ],
 "b55302e55f60e7593a": [
  [" euros"," leva"],
  ["All shares are positive integers, so even if requiring each person to receive a positive integer euro, this construction remains valid.","All shares are positive integers, so this construction also works if everyone must receive a positive whole number of leva."],
 ],
 "23044db3b27e4763b7": [
  ["Combine S3, the sought smallest N is 3.","Together with the preceding bound this gives the least value N=3."],
 ],
 "06891fb05fcf91598c": [
  ["the bound for S1 is","the partial-sum bound gives"],
  ["S1 is bounded by","the partial-sum bound gives"],
  ["Combined with S2,","Combining this with the upper bound,"],
  ["Combining S2 yields","The upper and lower bounds give"],
 ],
 "4e44fbb2e5bc8dd995": [
  ["empty P even if the empty product is agreed to be 1 cannot satisfy 10; empty S is impossible to equal a positive product.","Even with the empty product defined as 1, an empty P cannot give 10. An empty S would have sum 0, which cannot equal a positive product."],
  ["is not académique","is not a college number"],
  ["are both académique","are both college numbers"],
  ["n=5 when taking P={1,2,4}, S={3,5}, there is","For n=5, take P={1,2,4} and S={3,5}. Then"],
  ["When n=6, taking P={1,2,6}, S={3,4,5}, there is","For n=6, take P={1,2,6} and S={3,4,5}. Then"],
  [", therefore holds.",", as required."],
  ["Then k≥4, three distinct elements and valid, and","Since k≥4, these three elements are distinct and lie in the required range. We have"],
  ["Therefore, each n≥7 can be realized. All four questions are completed, and both groups are defined by complementation, ensuring no overlap and no omission.","This gives a partition for every n≥7. Since S is the complement of P, every integer appears exactly once."],
 ],
 "7c123713581c7703f4": [
  ["where t≥0 and u are positive odd integers not divisible by 3","where t is a nonnegative integer and u is a positive odd integer not divisible by 3"],
 ],
 "9f4d9f3b2f7ad06222": [
  ["Combined with S2, the lower and upper bounds are consistent, and","The upper and lower bounds agree, so"],
 ],
 "ac37072d3644a15aae": [
  ["Apply S3 to all k matching edges, obtain","Summing this bound over the k matched edges gives"],
  ["Apply S3 to all k matching edges, obtaining","Summing this bound over the k matched edges gives"],
 ],
 "eff14ab83c9f3dc070": [
  ["First prove: when N=2n≥6 and G are nonempty, there exists an edge","We first show that if N=2n≥6 and G has at least one edge, then there is an edge"],
 ],
 "63451b81444a7d69e0": [
  ["By S1–S4, the necessary and sufficient condition holds.","This establishes both necessity and sufficiency."],
 ],
 "5c11de4060275118ba": [
  ["Consider first hearing m (m=1,2,3), and then stop at the first number greater than this m.","For m=1,2,3, first observe m numbers and then stop at the first subsequent number greater than the maximum of those m numbers."],
  ["the 51-th number","the 51st number"],
  ["L, L' are in 100×99 possible ordered distinct position pairs, among which E corresponds to 50×50.","The positions of L and L' form one of 100×99 equally likely ordered pairs. Exactly 50×50 of them satisfy E."],
 ],
 "0e29e7c9b0082b21a5": [
  ["Compare with S1 to arrive at the conclusion.","Compare the two counts of |M| to obtain the result."],
 ],
 "c67e949a29b8983f74": [
  ["Let the sum of 10 original numbers still on the field after substitution be $S$, and the substitute numbers be $r$.","Let $S$ be the sum of the ten unchanged jersey numbers on the goalkeeper’s team and let $r$ be the reserve player’s number."],
 ],
 "5c2a506d10845a7476": [
  ["For the required union containing x, let k=⌊x⌋. Since x>0 and x⌊x⌋ are positive integers, k≥1.","For x in the required union, let k=⌊x⌋. Since x>0 and x⌊x⌋ is a positive integer, k≥1."],
 ],
 "3739e1c33e609635bd": [
  ["The empty set is included in S3","The complement count includes the empty set"],
 ],
 "93abf21fb4839b73e3": [
  ["Treat the child as 20 vertices, and the ribbon as 100 edges; the problem guarantees this is a graph without self-loops or multiple edges.","Represent the 20 children by vertices and the 100 ribbons by edges. This graph has no loops or multiple edges."],
  ["Treat the child as 20 vertices, the ribbon as 100 edges; the problem ensures this is a graph without self-loops or multiple edges.","Represent the 20 children by vertices and the 100 ribbons by edges. This graph has no loops or multiple edges."],
  ["Let the degree of each vertex be $d_1,\\ldots,d_{20}$, then","Write $d_1,\\ldots,d_{20}$ for the vertex degrees. Then"],
  ["$$ expands to","$$ Expanding gives"],
  ["$$ each square is non-negative","$$ Each square is non-negative"],
 ],
 "b70cdab49f77cec849": [
  ["$n+1$ are positive divisors of 52 not less than 3","$n+1$ is a positive divisor of 52 and is at least 3"],
 ],
 "0dd7e3f50c9082a141": [
  ["Exactly 7 types appear when the seven digits are distinct; the number of such sequences is","With 7 distinct digits, the number of sequences is"],
  ["the number of such sequences is 10·9·8·7·6·5·4","With 7 distinct digits, the number of sequences is 10·9·8·7·6·5·4"],
  ["Exactly 6 types appear when exactly one digit appears twice and the other five digits appear once.","With 6 distinct digits, one occurs twice and the other five occur once each."],
  ["First choose 10 types for the repeated digit, then choose C(7,2)=21 ways to assign its positions, and then place the remaining five distinct digits in the other ordered positions, all different from the repeated digit, in","The repeated digit can be chosen in 10 ways, and its two positions in C(7,2)=21 ways. Fill the five remaining positions with distinct digits from the other nine in"],
  ["Each repeated digit and its position are unique, so there is no double counting, totaling","Each such sequence determines its repeated digit and both positions uniquely, so the count is"],
 ],
 "fda5d55fd9ccc42994": [
  ["A positive integer 4 of length dyadic must and can only be written as","A binary block of length 4 is dyadic if and only if it has the form"],
  ["Four blocks are positioned fixed and choices are mutually independent, so the number of words composed of four specified-length blocks is","The four blocks occupy fixed positions and can be chosen independently, so the number of words is"],
  ["The definition T is \"first reverse, then replace each 0 with 1 and each 1 with 0\".","Let T reverse a word and then interchange 0 and 1."],
  ["The definition of T is \"first reverse, then replace each 0 with 1 and each 1 with 0\".","Let T reverse a word and then interchange 0 and 1."],
  ["among these 256 words, the words with total dyadic can be freely chosen by B_1 and B_2, and then B_4 and B_3 are uniquely determined, giving a total of","the dyadic words among these 256 can be counted by choosing B_1 and B_2 freely. These determine B_4 and B_3 uniquely, giving a total of"],
  ["The number of words whose total is not dyadic is","The number of words that are not themselves dyadic is"],
 ],
 "0b683cc665335aef7e": [
  ["By S1 and the recurrence","Using the bound for F and the recurrence"],
 ],
 "74500520ed464d7d18": [
  ["Given a non-negative integer n. Since T_0=0 and T_s are strictly increasing and unbounded","Fix a nonnegative integer n. Since T_0=0 and the sequence T_s is strictly increasing and unbounded"],
 ],
 "ba91b7203547204ab7": [
  ["together with S1 yields","which together with the size bound gives"],
 ],
 "5e6d8be87177bffe00": [
  ["the number of disabled individuals","the number of students unavailable"],
  ["new entries—any two original duty assignments that are at most ten days apart—will be excluded in S2; two new duty assignments that are at most ten days apart will have the later one excluded in S3.","a new assignment too close to an original assignment is excluded by the ten-day window. For two new assignments within ten days of each other, the later one is excluded by the same rule."],
 ],
 "bd1deb409e988606ac": [
  ["Arrange five numbers digit by digit into five rows n columns, count the associations of","Write the five numbers as the rows of an array with n columns. Count instances of"],
  ["If a column has r of 1","If a column has r ones"],
  ["the number of identical row pairs is","the number of row pairs agreeing in that column is"],
  ["r=1 or 4 when the value is 6, r=2 or 3 when the value is 4.","This is 6 when r=1 or 4, and 4 when r=2 or 3."],
  ["$$, which is merely a count based on the 0, 1 data at each position, independent of the magnitude of the numbers or any additional assumptions about the leading digits, and no extra proof of boundary achievability is needed.","$$ The argument uses only whether two digits agree. Their numerical values do not matter."],
 ],
 "c382d55d4567d7eeee": [
  ["and $a$ are even","and $a$ is even"],
 ],
 "899daff56d0f22c144": [
  ["The first player cannot prevent. The second player, Wa Xia, adopts the following strategy: whenever Kolya writes the number d∈{1,2,3,4,5}, immediately writes 6-d.","Kolya cannot prevent this. Whenever Kolya writes a digit d∈{1,2,3,4,5}, Vasha replies with 6-d."],
  ["30 digits are composed of 15 such consecutive digit pairs","The 30 digits form 15 such consecutive pairs"],
 ],
 "ad742282e886758cc6": [
  ["Since 0≤m≤101 and m are even","Since 0≤m≤101 and m is even"],
 ],
 "8cc131b79581738ef3": [
  ["uses S1 as a response to win","wins by responding with the move that brings each pair of moves to 6"],
  ["By S1, the first player takes all the candies and wins.","By always restoring a multiple of 6, the first player takes the last candies and wins."],
 ],
 "98f79c5f46d4c03100": [
  ["For the i-th person, let r_i be the number of people who gift 100 Ft to him.","Let r_i count the people who give 100 Ft to person i."],
  ["The total number of gift distributions ","Each of the "],
  [" occurs, each time granting one person an additional gift share, therefore"," gifts has one recipient, so"],
 ],
 "202bb4ac51a5605a06": [
  ["Because the indices in a_k<1 and S_λ are both less than 1/λ, S_λ is finite.","For k∈S_λ we have kλ=a_k<1, so k<1/λ. Thus S_λ is finite."],
 ],
 "81c6a23fc0d932357c": [
  ["the final state given by S3","the terminal configuration"],
  ["S2 ensures the total number of emissions is finite","the budget bound gives only finitely many moves"],
 ],
 "dce10e28ca17326b70": [
  ["Together with S1, the answer is","Combining this with the guarantee gives"],
 ],
 "fe9b1e0c9e36968990": [
  ["By S1 we have","By invariance of the alternating sum at the four corners of a rectangle, we have"],
  ["by feature p under","and in characteristic p we have"],
  ["Prove that U,V is irreducible over the rational field.","We prove that U and V are irreducible over the rationals."],
  [", we obtain V(t+1)≡",". Thus V(t+1)≡"],
 ],
 "8633f28ce4c5ea4d54": [
  ["Prove closure. ",""],
  ["after each of its own moves","after each of her moves"],
  ["First show that this symbolic form has at most one positive real root: for T>0,","First, a polynomial of this form has at most one positive real root. For T>0, the expression"],
  ["$$ strictly increasing, because","$$ is strictly increasing because"],
  ["Thus the expression is at most 0 once.","Thus the expression can equal zero at most once."],
  ["If Artur is multiplied by X, then Maryam is multiplied by Y; if Artur is multiplied by Y, then she is multiplied by X.","If Artur multiplies the polynomial by X, Maryam multiplies it by Y. If he multiplies by Y, she multiplies by X."],
  ["If Artur is added to an integer a≤2025, then Maryam selects","If Artur adds an integer a≤2025, Maryam chooses"],
  ["the coefficient sign shape remains unchanged","the coefficients retain the required signs"],
  ["Such u exists: write ","To see that such a u exists, put "],
  ["$, T≥1 when ","$. For T≥1 we have "],
  ["hence F along positive integer squares tends to positive infinity","so F tends to infinity along the positive integer squares"],
  ["The final positive integer solution is exactly the ordered positive integer pair","The positive integer solutions are precisely the ordered pairs satisfying"],
  ["and diagonal solutions have exactly one (s,s). Thus the number of solutions is finite and odd, Maryam wins.","and the only diagonal solution is (s,s). Thus the number of solutions is finite and odd, so Maryam wins."],
 ],
 "e6a6e3bc32579e9488": [
  ["S3 further ensures that","The bound on piece sizes further ensures that"],
 ],
 "395003a2c1a3775211": [
  ["chooses a decreasing sequence from S2 that does not increase K, with boundary conditions applied as per S3","chooses a permitted decrease that does not increase K, using the boundary rule when one of g and p equals 1"],
 ],
 "b32fb8318edd78082d": [
  ["into B, C, D, E, F five groups","into five groups B, C, D, E, F"],
  ["the difference is positive when t=1, the difference is negative when t=0.","A positive difference implies t=1, and a negative difference implies t=0."],
  ["If the first balance is even","If the first weighing balances"],
  ["the number of counterfeit coins","the number of heavy coins"],
  ["number of genuine coins","number of heavy coins"],
  ["If S4 is unbalanced the second time","If the second weighing of A+F against C+E is unbalanced"],
  ["If S4 is balanced on the second weighing","If A+F and C+E balance on the second weighing"],
  ["If S4 is balanced the second time","If A+F and C+E balance on the second weighing"],
  ["where S4 balanced equations are used","using the two balance equations"],
  ["S3, S5, and S6 cover","These three cases cover"],
  ["in the two already determined branches of S3","when the coin has already been identified after two weighings"],
  ["among which S4 balanced equations are used","using the two balance equations"],
  ["If unbalanced, directly conclude A.","If the pans do not balance, the heavier of A and B is the heavy coin."],
  ["10g's base weight cancels out","the base weight of 10 g per coin cancels out"],
 ],
 "5db111ebb317173062": [
  ["reverse insert S1 removed ones","reinsert the removed vertices in reverse order"],
  ["reverse-complement back S1 removed","reinsert the removed vertices in reverse order"],
 ],
 "fccb7bbe5b75e99ad8": [
  ["and $q$ are odd","and $q$ is odd"],
 ],
});

function completeComboCTST1999(c){
 if(!c.zh)return;
 c.zh.derivation=String.raw`把排列首尾相接，按原方向读。对于相邻的 $a\to b$，记 $z_+=\max(z,0)$，并令 $T$ 为十个 $(2a-3b)_+$ 的和。由 $|z|=-z+2z_+$，每个数都恰好作一次前项、一次后项，故
$$S(\tau)=\sum_{j=1}^{10}x_j+2T=55+2T.$$

**最小值与取等排列。** 设 $1$ 的前一项为 $a$。由于 $a\ge2$，这一对的贡献为 $2a-3\ge1$，故 $S(\tau)\ge57$。排列 $(1,10,9,8,7,6,5,4,3,2)$ 达到这个下界。等号成立当且仅当出现 $2\to1$，其余相邻对都满足 $2a\le3b$。

由此，$2$ 的前一项只能是 $1$ 或 $3$。若为 $1$，则 $1,2$ 自成一个小圈，故只能是 $3$。同理，$3$ 的前一项至多为 $4$，其中 $2$ 已有后继，$1$ 会使 $1,3,2$ 自成小圈，故只能是 $4$。再看 $4$ 的前一项，它至多为 $6$，只能是 $5$ 或 $6$。于是循环移动到 $1$ 开头后，排列必为
$$(1,a_1,a_2,a_3,a_4,a_5,a_6,4,3,2),$$
其中 $(a_1,\ldots,a_6)$ 是 $5,6,7,8,9,10$ 的排列，末项为 $5$ 或 $6$。在这六项内部，违反 $2a\le3b$ 的有向相邻对只有
$$8\to5,\quad9\to5,\quad10\to5,\quad10\to6.$$
反过来，只要末项符合要求且避开这四对，其余接缝都满足不等式，故这些排列及其全部循环移动恰好给出所有最小值排列。

若六项的末项是 $5$，倒数第二项只能是 $6$ 或 $7$。以 $6,5$ 结尾时，前四项不能以 $10$ 收尾，有 $4!-3!$ 种排法。以 $7,5$ 结尾时，前四项不能出现 $10\to6$，把这对看成一块可知仍有 $4!-3!$ 种。合计 $36$ 种。

若六项的末项是 $6$，则 $5$ 或者排在六项之首，或者紧跟 $7$。前一种情形排其余四项，后一种把 $7,5$ 视为一块，均有 $4!$ 种初排。两种情形都必须扣除 $10$ 紧挨在末项 $6$ 之前的 $3!$ 种，故又有 $36$ 种。十个数互不相同，每个有向圆排列有十种起点，故最小值 $57$ 共由 $10(36+36)=720$ 个排列达到。

**最大值与取等排列。** 设共有 $k$ 对相邻项满足 $2a-3b>0$。记这些对的前项集合为 $U$，后项集合为 $V$，两者都恰有 $k$ 个元素。用最大的 $k$ 个数估计前项之和，用最小的 $k$ 个数估计后项之和，得到
$$\begin{aligned}
T&=2\sum_{a\in U}a-3\sum_{b\in V}b\\
&\le2\sum_{a=11-k}^{10}a-3\sum_{b=1}^k b\\
&=\frac{39k-5k^2}{2}\le38.
\end{aligned}$$
最后一步是因为
$$38-\frac{39k-5k^2}{2}=\frac{(k-4)(5k-19)}2.$$
整数 $k\le3$ 时两因子都为负，$k\ge4$ 时两因子都非负，故仅 $k=4$ 时取等号。于是 $S(\tau)\le131$。

要使 $T=38$，还必须有 $U=\{7,8,9,10\}$ 和 $V=\{1,2,3,4\}$。因此每个大数后面要紧跟一个小数，且四个小数各用一次。反过来，满足这一条件时，这四对都有 $2a-3b\ge14-12>0$。其余各对满足 $a\le6$ 和 $b\ge5$，因而 $2a-3b\le12-15<0$。故
$$T=2(7+8+9+10)-3(1+2+3+4)=38.$$
这就刻画了所有达到最大值 $131$ 的排列。

给四个大数分别指定后继有 $4!$ 种方法。把每一对按大数在前、小数在后的顺序视为一块，连同单独的 $5,6$ 共六块。固定 $5$ 的位置，再按原方向排列其余五块，有 $5!$ 种圆排列。展开后可从十个数中任选一个起点，包括一块中的第二个数。由最终排列可以唯一还原四个配对、六块的圆周次序和起点，故没有重计。达到最大值的排列共有 $4!\cdot5!\cdot10=28800$ 个。`;
 // The scored cards refer to k, U and V without the intervening argument.
 // Keep their numbered blanks and the original choice arrays intact.
 const boundZh='令 $k$ 为满足 $2a-3b>0$ 的有向相邻对数，前项集合、后项集合分别记为 $U,V$。各有 $k$ 项，故 $T=2\\sum_{a\\in U}a-3\\sum_{b\\in V}b$ 不超过取最大的 $k$ 个前项和最小的 $k$ 个后项得到的 $(39k-5k^2)/2$。\n';
 const boundEn='Let $k$ count the directed adjacent pairs with $2a-3b>0$, and let $U,V$ be their sets of first and second entries, respectively. Each set has $k$ elements. Using the largest $k$ first entries and the smallest $k$ second entries bounds $T=2\\sum_{a\\in U}a-3\\sum_{b\\in V}b$ above by $(39k-5k^2)/2$.\n';
 const introZh='设 $U,V$ 分别为正贡献相邻对的前项集合和后项集合，$k=|U|=|V|$。由 $T\\le(39k-5k^2)/2\\le38$ 和 $S=55+2T$ 可知，';
 const introEn='Let $U,V$ be the sets of first and second entries in the positive-contribution pairs, and put $k=|U|=|V|$. Using $T\\le(39k-5k^2)/2\\le38$ and $S=55+2T$, we get ';
 for(const [lang,bound,intro] of [['zh',boundZh,introZh],['en',boundEn,introEn]]){
  for(const route of c[lang]?.routes||[]){
   const steps=route.steps,mid=steps.at(-2),last=steps.at(-1);
   if(!mid.ask.startsWith(bound))mid.ask=bound+mid.ask;
   if(!last.ask.startsWith(intro))last.ask=intro+last.ask.replace(/^(?:因此|Therefore )/,'');
  }
 }
}

function improveComboEnglish(c,m){
 if(!c?.en||m?.group!=='proof'||m.sub!=='C'||m.id!==c.id)return c;
 const id=m.id,statement=comboEnglishText[id],phrases=comboEnglishPhrases[id];
 if(statement)c.en.text=statement;
 const fix=s=>{
  if(typeof s!=='string')return s;
  if(phrases)for(const [before,after] of phrases)if(s.includes(before))s=s.split(before).join(after);
  return s.replace(/\bReversely,/g,'Conversely,').replace(/\breversely,/g,'conversely,')
   .replace(/^(?:minimum|maximum|smallest constant)(?: value)? is /,start=>'The '+start)
   .replace(/^the (minimum|maximum|smallest|largest)\b/,'The $1')
   .replace(/\bprevious derived relation/g,'previously derived relation')
   .replace(/\b([Tt]he) (?:previous|preceding)(?:ly)?(?: derived)? relation(?:ship)?s?(?:(?:, and | and |, |\s*[–—]\s*| with )(?:the )?(?:previous|preceding)(?:ly)?(?: derived)? relation(?:ship)?s?)+/g,
    (match,article)=>article+(/relations(?:hips)?\b/.test(match)?' preceding results':' preceding argument'))
   .replace(/(Combining|Substituting) the preceding results yield /g,'$1 the preceding results gives ')
   .replace(/hence by the preceding results yield /g,'so the preceding results give ')
   .replace(/according to the previous relation –\./g,'as above.')
   .replace(/^\*\* (?![^*\n]*\*\*)/,'')
   .replace(/\*\*Odd powers of 2 lose\.\n+\*\* /g,'**Odd powers of 2 lose.** ')
   .replace(/,\$\$\.\s/g,match=>'.$$'+match.slice(-1));
 };
 const fields=(row,keys)=>{if(row)for(const key of keys)if(typeof row[key]==='string')row[key]=fix(row[key])};
 fields(c.en,['hint','derivation']);
 for(const route of c.en.routes||[]){
  fields(route,['title']);
  for(const step of route.steps||[]){
   fields(step,['title','ask','why','setup']);
   if(phrases&&step.options)for(let j=0;j<step.options.length;j++)step.options[j]=fix(step.options[j]);
  }
 }
 for(const key of ['valid','dead'])for(const option of c.open?.[key]||[]){
  fields(option,['en']);
  fields(option.why,['en']);
 }
 if(id==='d06073a7b4f7ab7b60')completeComboCTST1999(c);
 return c;
}
