function improveShortEnglish(c,m){
  if(!c?.en || !['short','written'].includes(m?.group))return c
  const statements=improveShortEnglish.statements || (improveShortEnglish.statements=Object.freeze({
    "2a5ed6720d16738a69": "Segments CD and CE are perpendicular and each has length 30. F is the midpoint of CE, and GDCF is a rectangle. Two circular sectors each have a central angle of 90°. The larger sector has center C and arc endpoints D and E. The smaller has center F and arc endpoints E and the midpoint of FG. Let x be the area of the rectangle outside the larger sector and y the area of the larger sector outside both the rectangle and the smaller sector. Find the integer nearest to |x − y|.",
    "85f5d54866b4eed865": "A hemisphere of radius 200 rests with its base on a concentric horizontal disk of radius 200. Let T be the set of points P on the disk at which a ball of radius 42 can be tangent to the disk while lying entirely inside the hemisphere. The ratio of the area of T to that of the disk is p/q, where p and q are relatively prime positive integers. Find p + q.\nThe diagram shows a vertical cross section through the center O of the disk and the center S of the ball.",
    "6d20b811f9f447c4a1": "Points $A,B$ in the plane satisfy $AB=1$. Rotate $A$ counterclockwise about $B$ through an acute angle $\\theta$ to obtain $A'$. Then rotate $B$ clockwise about $A'$ through $\\theta$ to obtain $B'$. Given $AB'=4/3$ and $\\cos\\theta=m/n$, where $m,n$ are relatively prime positive integers, find $m+n$.",
    "b90a9667e8630ae2f0": "In triangle ABC, AB = 5, BC = 9 and CA = 10. The tangents to the circumcircle at B and C meet at D. Line AD meets the circle again at P. Given AP = m/n, where m and n are relatively prime positive integers, find m + n.",
    "b9842a355ac8db0941": "Consider all real values of $k$ for which $|25+20i-z|=5$ and $|z-4-k|=|z-3i-k|$ have exactly one common complex solution $z$, where $i=\\sqrt{-1}$. The sum of these values of $k$ is $m/n$, where $m,n$ are relatively prime positive integers. Find $m+n$.\nThe points $W,U,V$ represent $25+20i$, $k+4$ and $k+3i$, respectively. The position of $UV$ is illustrative.",
    "8289a2b052bf35bb65": "In rhombus $ABCD$, $\\angle BAD<90^\\circ$. A point $P$ on its incircle is at distances $9,5,16$ from the lines $DA,AB,BC$, respectively. Find the perimeter of $ABCD$.",
    "3fda48b557ad1480c1": "An equilateral triangle $ABC$ is inscribed in a circle $\\omega$ of radius $18$. Circle $\\omega_A$ is tangent to sides $AB,AC$ and internally tangent to $\\omega$. Define $\\omega_B,\\omega_C$ similarly. Each pair of smaller circles intersects in two points, giving six points in all. The three points closest to the vertices of $ABC$ form the larger of two inner equilateral triangles. The remaining three form the smaller one. Its side length is $\\sqrt a-\\sqrt b$, where $a,b$ are positive integers. Find $a+b$.\nThe smaller equilateral triangle is shaded.",
    "b704319d6675053181": "How many noncongruent isosceles triangles have perimeter 23 and positive integer side lengths?",
    "0b45687726a0e3acab": "Three circles with radii 2, 3 and 3 are pairwise externally tangent. What is the area of the triangle formed by their centers? In the diagram, A and B are the centers of the two larger circles.",
    "cf62fcb2ecca7d220e": "Let $\\alpha$ be real and let $m,n$ be positive integers such that $\\sin(m\\alpha)\\sin(n\\alpha)\\ne0$. Prove that $\\frac{1}{|\\sin(m\\alpha)|}+\\frac{1}{|\\sin(n\\alpha)|}>\\frac{1}{m|\\sin(m\\alpha)\\sin(n\\alpha)|+|\\sin(mn\\alpha)|}$.",
    "2ee2713201e1bee748": "For a natural number $n$ and $x\\notin\\{0,1,-1\\}$, define $f_n(x)=\\frac{x^{n+1}-x^{-n-1}}{x-x^{-1}}$. Set $y=x+1/x$.\n(1) Prove that $f_{n+1}(x)=y f_n(x)-f_{n-1}(x)$ for $n>1$.\n(2) Use mathematical induction to prove that $f_n(x)=\\sum_{i=0}^{\\lfloor n/2\\rfloor}(-1)^i\\binom{n-i}{i}y^{n-2i}$. The last term is $(-1)^{n/2}$ for even $n$ and $(-1)^{(n-1)/2}\\frac{n+1}{2}y$ for odd $n$.",
    "b66b5bb1f124975b53": "Let $f$ be a function on $\\mathbb R$ and define $g(x)=(x-1)f(x)$ and $h(x)=f(x)+x$. If $g$ is odd and $h$ is even, find $\\frac{f(1)f(3)\\cdots f(99)}{f(2)f(4)\\cdots f(100)}$.",
    "538fb5ca23bb1b0660": "An infinite geometric sequence $\\{a_n\\}$ has common ratio $q$ with $0<|q|<1$. If the sum of its terms equals the sum of their squares, find the range of $a_2$.",
    "e8ada98f7b5753dd47": "Prove that $16<\\sum_{k=1}^{80}\\frac1{\\sqrt k}<17$.",
    "de351d54f999220b49": "Let $a,b$ be positive real numbers such that $1/a+1/b=1$. Prove that $(a+b)^n-a^n-b^n\\ge2^{2n}-2^{n+1}$ for every positive integer $n$.",
    "621f1e56144a3f3ac0": "Suppose that $a_n>0$ and $\\sum_{j=1}^n a_j^3=\\left(\\sum_{j=1}^n a_j\\right)^2$ for every positive integer $n$. Prove that $a_n=n$ for every positive integer $n$.",
    "a93b989cf64affcfef": "Let $a>b$ be positive integers and let $0<\\theta<\\pi/2$ satisfy $\\sin\\theta=\\frac{2ab}{a^2+b^2}$. Set $A_n=(a^2+b^2)^n\\sin(n\\theta)$. Prove that $A_n$ is an integer for every natural number $n$.",
    "02acea3d47117c9839": "The sequence $a_0,a_1,a_2,\\ldots$ satisfies $a_0=a_1=1$ and $\\sqrt{a_na_{n-2}}-\\sqrt{a_{n-1}a_{n-2}}=2a_{n-1}$ for $n\\ge2$. Find a formula for $a_n$.",
    "db9cfac9335f0d8319": "List the positive real solutions of $\\sin x+\\cos x=\\sqrt2/2$ in increasing order as $x_1,x_2,x_3,\\ldots$. Find $x_1+x_2+\\cdots+x_{20}$.",
    "e53b70cd785a1e37ae": "Solve the equation $|\\lg(10x)|=|\\lg(x^2)|-1$, where $\\lg$ denotes the base-10 logarithm.",
    "3f8b5c1e4d0b8da3d2": "The $n^2$ positive entries $a_{ij}$ of an $n\\times n$ array form an arithmetic progression in every row and a geometric progression in every column. All columns have the same common ratio. Given $a_{2,4}=1$, $a_{4,2}=1/8$ and $a_{4,3}=3/16$, find $a_{1,1}+a_{2,2}+\\cdots+a_{n,n}$.",
    "d82db214a523f3a213": "Given $0<a<1$ and $x^2+y=0$, prove that $\\log_a(a^x+a^y)\\le\\log_a 2+\\frac18$.",
    "642440c8190f54ef3c": "A factory assembles three products using parts of types $A,B,C$. The first product needs two parts of each of types $A$ and $B$. The second needs one each of types $B$ and $C$. The third needs two of type $A$ and one of type $C$. After the factory makes $p,q,r$ units of the three products, respectively, two parts of type $A$ and one of type $B$ remain, with no parts of type $C$ left. Prove that no choice of production quantities would use up the original stock exactly.",
    "dc40e383759d90f140": "How many three-element subsets $\\{a,b,c\\}$ of $\\{1,2,\\ldots,100\\}$ have $a+b+c$ divisible by $6$? For example, $\\{1,2,3\\}$ and $\\{2,6,10\\}$ both qualify. Order does not matter.",
    "a6961236ef32e62fd3": "Jacob has a machine that dispenses coins independently. Each coin is worth $5$ cents with probability $\\frac17$, and each of the values $10$, $25$ and $50$ cents has probability $\\frac27$. If the machine dispenses four coins, what is the probability that their total value is less than one dollar? Round to the nearest whole percent.",
    "c1e522b21a66af22bf": "Each day you arrive at a music practice room at a random time between midnight and 8 a.m. and practice for 3 hours. Your friend arrives at a random time between 5 a.m. and 11 a.m. and practices for 1 hour. Either session may extend beyond its arrival window. What is the probability that your sessions overlap on at least two of five consecutive days?",
    "67b129a0e0dabcccc8": "Frederick and Amy play table tennis. They alternate serves, starting with Frederick. When Frederick serves, each player has a 50% chance of winning the point. When Amy serves, she has a 70% chance of winning the point and Frederick has a 30% chance. The game ends when either player reaches 4 points. What is the probability that Frederick serves at most 3 times? Give your answer as a fraction in lowest terms.",
    "03fa753e70d163fcc2": "In a circle of 2048 frogs, each frog starts with a one-dollar bill. Every minute each frog passes each of its bills to one of its two immediate neighbors. For each bill the two directions are equally likely and the choices are independent. A frog with no bills passes none but can still receive bills. After 3 minutes, the expected number of frogs with at least 1 dollar is $a/b$ in lowest terms. Find $a+b$.",
    "a9e1075cee4981ffdf": "Let $S$ and $T$ be disjoint nonempty sets with $S\\cup T=\\mathbb R$. Define $f(x)=x+3$ for $x\\in S$ and $f(x)=2^x+2^{-x}$ for $x\\in T$. If $f$ is even, what is the largest possible number of elements in $S$?",
    "5b973a7dd8697a7038": "The groups of people $X,Y,Z$ are pairwise disjoint. Their mean ages are $37,23,41$, respectively. The mean ages of $X\\cup Y$, $X\\cup Z$ and $Y\\cup Z$ are $29,39.5,33$, respectively. Find the mean age of $X\\cup Y\\cup Z$.",
    "2558d28f1e97d0906f": "A positive integer whose decimal representation consists entirely of the digit 1 is called a repunit. The first five repunits are $1,11,111,1111,11111$. Let $S$ be the sum of the first 100 repunits. Find the sum of the digits of $S$.",
    "9d025f925d91c335d7": "Let $\\omega$ be a primitive $2018$th root of unity. Michael chooses a subset of $\\{1,\\omega,\\omega^2,\\ldots,\\omega^{2017}\\}$ uniformly at random. Let $S$ be the sum of its elements, with $S=0$ for the empty set. Find the expected value of $|S|^2$.",
    "f5cdf700f9574c9df6": "Lang and Lucas are each assigned a random integer from 1 through 100, with no repeats. Each sees only his own number. Lang first decides whether to swap numbers with Lucas. If he swaps, both see the numbers they receive. Whether or not Lang swaps, Lucas then decides whether to swap numbers with Lang. The player with the higher final number wins. If both play optimally, the probability that Lang wins is $m/n$ in lowest terms. Find $m+n$.",
    "469ffb985d49aa6dfb": "Of the $50$ students in a class, $40$ earned an A in English, $45$ earned an A in mathematics and $42$ earned an A in science. What is the smallest possible number of students who earned an A in all three subjects?",
    "f01e0af7a93c9df22e": "The French Revolution began in 1789. In that year, exactly three adjacent digits form an increasing run of consecutive integers, namely 7, 8, 9. The entire four-digit number does not form such a run. How many years from 1000 through 9999 inclusive have this property?",
    "ab2b8e35555c54ebe2": "The Dunbar family consists of a mother, a father and several children. Their average age is 20 years. The father is 48, and the mother and children together have an average age of 16 years. How many children are in the family?",
    "b0828e944b3d89dd3f": "A bag contains 3 red balls and 4 blue balls. Three balls are drawn at random, one at a time, without replacement. What is the probability that the colors, in order, are red-blue-red or blue-red-blue? Express your answer as a common fraction.",
    "89da44f4626057aaa4": "The faces of a six-sided die are labeled $2,3,5,8,13,21$. The die is rolled twice. What is the probability that the sum of the two rolls is one of the numbers on the die?",
    "ed47b4c2e5aeba9e3f": "Professor Laplace rides his bike to class every day. He locks it with a four-digit combination lock and scrambles the digits at random. Each dial has the digits $0$ through $9$. One move turns one dial by one step in either direction, with $0$ and $9$ adjacent. If he always unlocks his bike in the fewest possible moves, what is the expected number of moves?",
    "ab803575588b47eecd": "Professor Laplace writes $z=0$ on a blank board. Each of his $2025$ students adds one term at the left end, giving $x_1y_1+z=0$, then $x_2y_2+x_1y_1+z=0$, and so on. How many characters are in the final equation? Count every digit, variable letter, operation sign and equals sign. For example, $x_{12}y_{12}+z=0$ contains $10$ characters.",
    "56188f64327f9b887c": "Write every date in 2023 in month/day/year order as MM/DD/YY. On how many dates do these three numbers increase strictly from left to right? For instance, 06/18/23 qualifies because $6<18<23$, but 11/11/23 does not.",
    "b8245a6f3151e60446": "Jemima took $n$ exams with the same maximum score. Her average on the first $n-2$ exams was $m$. She earned full marks on the next exam, raising her average by $4$ points. Full marks on the last exam raised her average by another $3$ points. How many exams did she take?",
    "43ccd9a287490a11e2": "Each student taking a test receives a grade of A, B or C. The mean scores of the three groups are $91,80,70$, respectively. Each group contains a prime number of students. The sum of all the scores is $1785$. How many students took the test?",
    "0ef867f350d4ed724b": "In $1770$, Joseph-Louis Lagrange proved that every positive integer is a sum of four squares of integers. For example, $13=0^2+0^2+2^2+3^2$. How many of the first $15$ positive integers are sums of three squares of integers?",
    "9a3d7204801e68a52b": "Bethany's wallet holds 11 one-pound coins, some 20-pence coins and some 50-pence coins. The mean value of the coins is 52 pence. Which of the following cannot be the total number of coins?",
    "e5fe9302324f5e4ea0": "Box A contains one 100-gram block, one 20-gram block and three 5-gram blocks. Box B contains one 50-gram block and three 10-gram blocks. Jasmine moves some blocks from A to B and some from B to A. As a result, the total mass in A decreases by 65 grams and the total mass in B increases by 65 grams. What is the fewest blocks she could have moved from A to B?",
    "496710825c5c174148": "On this day in 2008, Andy and his younger cousin Alice are both celebrating their birthdays. Each person's age equals the sum of the digits of their own birth year. How many years older is Andy than Alice?",
    "f89ebc3f1c180c8491": "Della has only 1-cent, 5-cent, 10-cent and 25-cent coins, worth 1.18 dollars in all. What is the smallest possible number of coins she has?",
    "fb83b70c1619f74c26": "In the column subtraction below, $P,Q,R,S,T$ are digits. Find $P+Q+R+S+T$.\n$\\begin{array}{rccccc} &7&Q&2&S&T\\\\ -&P&3&R&9&6\\\\ \\hline &2&2&2&2&2\\end{array}$",
    "8d5be30a1cdbb1c3a2": "The Perseverance rover was launched on July 30, 2020. It traveled 292,526,838 miles before landing in Jezero Crater on Mars about 6.5 months later. Which choice is closest to its average speed during the journey, in miles per hour?",
    "59ca6dc068bfa68999": "Erin's scores on four quizzes are $14,17,11,x$. The mean of the four scores equals their median. Find the sum of the three possible positive integer values of $x$.",
    "8cf398bf24f9251c29": "Mary is $20\\%$ older than Sally, and Sally is $40\\%$ younger than Danielle. Their ages sum to $23.2$ years. How old will Mary be on her next birthday?",
    "96a9c8b95661b0815e": "A year is a leap year if it is divisible by $4$ but not by $100$, or if it is divisible by $400$. For example, $2000,2004,2400$ are leap years, but $2006,2100,2200$ are not. How many leap years are there from $2000$ through $4000$ inclusive?",
    "90748eef2046ec41f7": "To celebrate the year 2019, Faraz received four sandwiches shaped like the digits 2, 0, 1 and 9. He rearranged them on a plate without flipping or rotating them to form a four-digit multiple of 7. What is the largest number he could have made?",
    "6ee3b1487b49b8d967": "Write April 29 as the month $4$ followed by the day $29$. Insert two positive decimal digits $x,y$ between them to form $\\overline{4xy29}$. This five-digit number is the square of a positive integer $T$ associated with a child's birthday. Find $T$.",
    "0c504222f7f5634e2d": "Penny's piggy bank contains only 1-cent, 5-cent and 10-cent coins. There are twice as many 10-cent coins as 5-cent coins and five times as many 5-cent coins as 1-cent coins. The coins are worth 8.82 dollars in all. How many 5-cent coins are there?",
    "f7d33cf067c214f831": "Adult cicadas lay eggs and die within a few weeks. Their offspring spend several years underground before emerging together as adults to begin the next cycle. All members of the same species emerge in the same year. Four species have life cycles of 2, 4, 13 and 17 years. All four emerged in 2000. What is the next year in which exactly three of them will emerge?",
    "64bffd774103df0d3b": "Noor is the youngest of five sisters. Their ages in whole years are all different and average 12 years. How old can Noor be at most?",
    "5c04497be773f1f2c2": "How many combinations of 1p, 2p and 5p coins total 11 pence? A combination may use any one, two or all three denominations.",
    "5aecd24e85c8f8e7c3": "Carl's car travels 35 miles on 1 gallon of fuel and has a 14-gallon tank. He starts with a full tank, drives 350 miles, adds 8 gallons of fuel and continues to his destination. The tank is half full when he arrives. How many miles did he drive in all?",
    "6c3e8d8841e091750a": "Throughout March, April and May, my lawn grows $0.7$ centimeters a day. On each day the grass reaches $20$ centimeters, I cut it back to $2.5$ centimeters. I mowed the lawn on March 1. Including that day, how many times do I mow it during these three months?",
    "b090efa6afa22a4d51": "A 30-liter mixture of paint contains 25% red pigment, 30% yellow pigment and 45% water. Another 5 liters of yellow pigment are added. What percentage of the new mixture is yellow pigment?",
    "024188deeb7dbb2eef": "Angelo has a bucket containing 50 liters of water. He has large and small containers, each with a capacity of a whole number of liters. He fills three large containers but does not have enough water to fill a fourth. With the water left, he fills three small containers but does not have enough to fill a fourth. How many liters does one small container hold?",
    "039916877bec61d3c0": "The digits of the year $2000$ sum to $2$. How many other years from the year $1$ through $2000$ have digit sum $2$?",
    "3397dd05a2c000f31b": "Casey leaves Escanaba at 8:30 a.m. and cycles toward Marquette at 12 miles per hour. Brian leaves Marquette at 9:00 a.m. and cycles toward Escanaba along the same route at 16 miles per hour. The two cities are 62 miles apart along this route. At what time that morning do they meet?",
    "1121482f3b4bc1d981": "A carpenter sells armchairs, bookshelves and cabinets. One customer buys $8$ armchairs, $11$ bookshelves and $2$ cabinets for a total of $875$ yuan. Another buys $3$ armchairs, $2$ bookshelves and $5$ cabinets for $343$ yuan. What is the total price of one of each item?",
    "f637c55fcb799f9fc2": "A digital clock displays two digits for the hour and two for the minute. For how many minutes between 15:00 and 16:30 does the digit $2$ appear on the display?",
    "b22d996397e3c4c496": "A standard deck of $52$ playing cards contains four aces. Two cards are drawn at random without replacement. What is the probability that both are aces? Express your answer as a common fraction.",
    "0860334b856ce27b77": "Five tiles are labeled $G,A,U,S,S$, one letter per tile. Amy draws two tiles at random without replacement. What is the probability that both tiles show $S$?",
    "54a549230cfa50924f": "Alice starts a game with $2015$ stones. In each round, if $N$ stones remain, she chooses $k$ uniformly at random from $1,\\ldots,N$ and removes $k$ stones. She continues until no stones remain. Let $p$ be the probability that the number remaining after every round is a multiple of $5$. If $p=5^a\\cdot31^b\\cdot\\frac cd$, where $a,b$ are integers and $c,d$ are positive integers each coprime to $5\\cdot31$, find $a+b$.",
    "142b536471f566225c": "At the start of the PUMaC opening ceremony, 90 people are in the audience. Each minute exactly one person enters or leaves the auditorium. There are 100 arrivals and 100 departures, and the maximum audience size is exactly 100. Let $N$ be the number of possible sequences of arrivals and departures. Find the largest integer $m$ such that $2^m\\mid N$.",
    "056011edfc9778a4e3": "The game Boddle uses eight cards labeled $6,11,12,14,24,47,54,n$, with $0\\le n\\le56$. Given an integer $D$, the player chooses two cards in order, possibly choosing the same card twice. The first label minus the second must be congruent to $D$ modulo $57$. For instance, $24$ and $54$ work for $D=27$ because $24-54\\equiv27\\pmod{57}$. If this is possible for every $D$, find $n$.",
    "8f1759a1a6669bd7ba": "Writing February 29, 2024 in day-month-year order with two digits for each part gives $290224$. Find the sum of all two-digit positive divisors of $290224$.",
    "9df0582b2e7cb607f6": "A runner’s pedometer displays a distance of $40$ km rounded to the nearest kilometer and an average speed of $10$ km/h rounded to the nearest kilometer per hour. The difference between the upper and lower bounds on the possible running time, in hours, is $a/b$ in lowest terms. Find $a+2b$.",
    "149e4f1c23e114b5c2": "Rashawn, Sylvia and Ted each start with 1 dollar. Every 15 seconds a bell rings. Each player who has money independently chooses one of the other two players at random, with equal probabilities, and gives that player 1 dollar. The transfers happen simultaneously. For example, if Rashawn and Ted both give to Sylvia and she gives to Ted in the first round, their balances in dollars are 0, 2 and 1, respectively. Rashawn then has nothing to give. If the other two exchange money in the next round, the balances stay the same. After 2019 rings, what is the probability that each player has 1 dollar?",
    "2bf47e6ec484ad66ef": "A four-digit password must satisfy all four conditions below.\n(i) The digit $4$ occurs at least once, but neither the second nor the fourth digit is $4$.\n(ii) The digit $2$ occurs exactly once, but not in the first position.\n(iii) The digit $7$ occurs exactly once.\n(iv) The password contains a $1$, a $6$ or two copies of $4$.\nHow many such passwords are there?",
    "747026db519c5a4223": "How many ways are there to choose $3$ distinct numbers from $0,1,\\ldots,9$ so that their sum is even and at least $10$? Count each set only once.",
    "3d1acfd23a9376e5cb": "At the start of the year, Zoe chooses three of the seven days of the week at random. Every week she swims on exactly those three days. What is the probability that her schedule leaves at least three consecutive days without swimming?",
    "9231ed0facdbc09810": "A positive divisor of $8!$ is chosen uniformly at random. What is the probability that it is a perfect square? Express your answer as a common fraction.",
    "73762d040be5c2c86f": "Betty has a box of chocolates arranged in a $4\\times4$ array. Each time she eats one chocolate from any row with the greatest number of remaining chocolates. How many different ordered sequences of $5$ chocolates can she eat?",
    "bec9525864eba025b8": "In Australian rules football a goal earns 6 points and a behind earns 1 point. Vladislav records each scoring play in order as either a 6 or a 1. Exactly three sequences total 7 points, namely $6,1$, $1,6$ and $1,1,1,1,1,1,1$. How many different sequences total 20 points?",
    "0dabf9badaa2f7544c": "February 22, 2022 is written as $\\texttt{02/22/2022}$ in MM/DD/YYYY format, using just two distinct digits. Consider the first later date that also uses exactly two distinct digits in this format. What is the sum of its eight digits?",
    "994fb150dc147f5310": "William wants to share his candies equally among the children of one of three families. Families $A$, $B$ and $C$ have 13, 11 and 7 children, respectively. In family $C$ each child must receive an even number of candies. If William gives out as many candies as possible under the rules for each family, he has 7, 5 and 8 candies left over, respectively. What is the smallest possible number of candies he has?",
    "7ea2d4faecfc6514ae": "Let $A_0=1$ and, for each positive integer $n$, define $A_n=A_{\\lfloor n/2023\\rfloor}+A_{\\lfloor n/2023^2\\rfloor}+A_{\\lfloor n/2023^3\\rfloor}$. Find $A_{2023^{3^2}+20}$.",
    "4fb20bfdf7e927d648": "Find the largest positive integer $n$ for which $n!$ has exactly $100$ trailing zeros.",
    "9b38e6606b768ab8a8": "In 1991 the population of a town was a perfect square. Ten years later it had grown by 150 and was 9 more than a perfect square. By 2011 it had grown by another 150 and was again a perfect square. Which percentage is closest to the population increase over the twenty years?",
    "b90ba7b643ca94d9c5": "Veronica runs on a treadmill at 5 miles per hour for 1 minute. She then increases her speed by $x$ miles per hour for 30 seconds before returning to 5 miles per hour for 1 minute. She keeps alternating 1 minute at the slower speed with 30 seconds at the faster speed. All speed changes are instantaneous. She stops after covering exactly 5 miles in 55 minutes. Find $x$, rounded to one decimal place.",
    "e1a56944e3c0baf5f7": "Starting with 2, divide consecutive positive even numbers into 100 groups in order. The first three groups are $2,4,6$, then $8,10,12,14$, then $16,18,20,22,24$. Each group contains one more number than the previous group. Find the sum of the numbers in group 100.",
    "aff2336c54da64fa7a": "How many trailing zeros are there in the decimal representation of the product $1\\cdot2\\cdot3\\cdot4\\cdots2008$?",
    "9c3d2d983a2d212c71": "A positive divisor of $11!$ is chosen uniformly at random. What is the probability that this divisor is prime? Express your answer as a common fraction.",
    "472ea8f32042814e73": "Alice draws three cards with replacement from a standard $52$-card deck. An ace counts as $1$, cards numbered $2$ through $10$ count at face value, and jacks, queens and kings each count as $10$. The probability that the three values sum to a multiple of $10$ is $m/n$ in lowest terms, where $m$ and $n$ are positive integers. Find $100m+n$.",
    "48420a873dbec5390d": "A student spent d days on vacation. It rained during exactly 7 half-days, each a morning or an afternoon. Whenever it rained in the afternoon, that morning was clear. There were 5 clear afternoons and 6 clear mornings. How many days was the vacation?",
    "15f2c2b4182c6692cd": "An integer is chosen uniformly at random from 1000 through 9999 inclusive. What is the probability that it is odd and that all four of its digits are distinct?",
    "f76c3c5e1bcf319ea4": "Start with infinitely many copies of $1$. For each positive integer $k$, insert $k$ copies of $2$ between the $k$th and $(k+1)$st copies of $1$. The resulting sequence is $1,2,1,2,2,1,2,2,2,1,2,2,2,2,1,\\ldots$. If its $n$th term is $a_n$, find $a_1a_2+a_2a_3+\\cdots+a_{2013}a_{2014}$.",
    "edf1751497aafcc063": "What is the second-smallest positive integer with exactly $6$ positive divisors, including itself?",
    "2dcbd8c11abf4bab50": "Tanner can fill a swimming pool using two hoses, A and B, each with a constant flow rate. Hose A alone takes $a$ hours and hose B alone takes $b$ hours, where $a$ and $b$ are positive integers. Together they fill the pool in $6$ hours. How many different values can $a$ take?",
    "c41b307f3a02e31a6b": "February 2004 had five Sundays. What is the next year in which February has five Sundays? Enter the last two digits of the year.",
    "a2627cb1414e6de73e": "A deck of $16$ cards contains four aces, four kings, four queens and four jacks. After the deck is thoroughly shuffled, your opponent draws two cards at random. He truthfully tells you that at least one is an ace. Given this information, what is the probability that both are aces?",
    "98fe9eb69bb8576459": "Starting in $1970$, I collect one calendar each year. I stop as soon as every future year can use one of the calendars I have collected. Which year's calendar is the last one I need to collect?",
    "20d6267f583d1917da": "In 2016, Damián Sack and Luke Simmons set a world record in Sheffield by running 5000 meters in a three-legged race in 19 minutes 6 seconds. Approximately how fast did they run, in kilometers per hour?",
    "d5e64b77ea32d18292": "In January 1980, the Mauna Loa Observatory recorded a carbon dioxide concentration of 338 ppm. It then rose by an average of about 1.515 ppm per year. What concentration in ppm would this trend predict for January 2030? Round to the nearest integer.",
    "14f502178478d922de": "In the 1990s, when the World Wide Web was first becoming popular, the maximum download speed was about 56 kilobits per second. At that speed, about how many minutes would it take to download a 4.2-megabyte song? Use 1 megabyte = 8000 kilobits.",
    "e7071e5e35783ecbf1": "Bryn's savings fell by 20% in July and then grew by 50% in August. What percentage of the original amount does she now have?",
    "1095972136f68e1ff9": "The digits $a$ and $b$ satisfy the multiplication shown below. Find $a+b$.\n$\\displaystyle\\begin{array}{rrr}&2&a\\\\\\times&b&3\\\\\\hline&6&9\\\\9&2&\\\\\\hline9&8&9\\end{array}$",
    "333fa5eebbbe62758d": "An integer is drawn uniformly at random from 3 through 20 inclusive. What is the probability that it is a perfect square?",
    "ff8e0e9cbc97a8ef18": "Each of the $300$ students in the third year at a middle school takes geography, biology or both. If $80\\%$ of the students take geography and $50\\%$ take biology, how many take both?",
    "3afe0f68d7477eeac6": "The Edmonston Eulers hockey team scored an average of 3 goals per game in its first 5 games. How many goals must the team score in game 6 to raise its average to 4 goals per game?",
    "9a23e5b37ac5107561": "At the Make-a-Monkey store, a toy monkey costs 29.99 dollars. Each monkey has one type of fur, one accessory and one sound effect. There are 4 choices of fur, 4 accessories and 3 sound effects. Bob buys one monkey for each possible combination. How much does he spend, rounded to the nearest dollar?",
    "556b42cc5c684def5c": "The Misty Moon open-air theater has 33 seats in each row. A youth club reserves every seat in rows 12 through 22 inclusive. How many seats does the club reserve?",
    "9ebfc205785f337a33": "Each of Dr. Rundell’s six students gives one presentation. The six presentations take three hours in total. One lasts 45 minutes and another lasts 35 minutes. What is the average length, in minutes, of the other four presentations?",
    "96ee6e70128ecc6cc6": "A box contains $1$ gray ball, $2$ white balls and $3$ black balls. John draws one ball at random without looking. What is the probability that it is not gray?",
    "910e7ad3b40b5fe831": "The 6 people in room A have an average age of 40 years. The 4 people in room B have an average age of 25 years. What is the average age, in years, of all 10 people?",
    "c14149ff7fa6eedbdf": "At a school with 1200 students, each student attends 5 classes a day. Each class has 30 students and 1 teacher. Each teacher teaches 4 classes a day. How many teachers does the school have?",
    "0b70aee1d5269b1f3c": "A fair coin is tossed five times independently. What is the probability that the five outcomes are not all tails?",
    "923710a8da07a5ab53": "There are $9$ teams in a soccer tournament. Each pair of teams plays two games. How many games are played in all?",
    "ee89525a51e412bf02": "Five people attend a party. A pair can shake hands at most once, and each handshake counts once. Amrita shakes hands with exactly $1$ person, Bin and Carlos with $2$ people each, Dennis with $3$ people, and Eloise with nobody. How many handshakes take place?",
    "f6758ac836433f13b1": "Russell's tuba lesson starts at 4:28 p.m. and ends at 5:05 p.m. How many minutes does it last?",
    "7a8fc0b26cdfffdbba": "A jar contains 267 coins, each worth 0.25 Canadian dollars. How many more coins of the same denomination must be added to bring the total value to 100.00 Canadian dollars?",
    "0e58b62545cd7830a5": "December 31, 1997 was a Wednesday. How many Wednesdays were there in 1997?",
    "31a0ba91e7f06eb6ae": "A cell phone plan costs 20 dollars per month plus 5 cents per text message. Calls beyond 30 hours in a month cost an extra 10 cents per minute. In January, Michelle sent 100 text messages and made 30.5 hours of calls. What was her total bill in dollars?",
    "b1c3fb3ff8888cbbc4": "Steve rides his motorcycle 150 miles on 10 liters of gasoline. Given that 1 gallon is approximately 4.5 liters, about how many miles per gallon does he average?",
    "dbd50b5a4be835f70b": "A scout troop buys 1000 candy sticks at 2 dollars for every five sticks. The scouts sell all of them at 1 dollar for every two sticks. Find the profit in dollars.",
    "c5a6eae5c1339046e9": "Carl counts the positive integers in order starting at $1$, skipping all multiples of $3$ and all multiples of $5$. What is the $15$th number he says?",
    "f1b990a17ee2340b0f": "The year 2010 is divisible by the sum of its digits. How many years after 2010 will this next happen?",
    "19fa14b8f0461e0393": "The year $2025$ is a perfect square. In $n$ years the year number will again be a perfect square. Find the smallest possible positive integer $n$.",
    "4c2f66e5243815caf5": "Cody was born after 1950 and before 2000. The year in which he turned 26 was a perfect square. In what year was he born?",
    "6eb993aeb228005ac2": "Starting in $2003$, count backward in steps of $11$ years. Which of the following years will you reach?",
    "1bc29a086dc319ec65": "Virginia cycles every day. She rides 12 miles on Mondays, 5 on Tuesdays, 15 on Saturdays and 6 on each other day. May 1, 2023 was a Monday. How many miles did she ride that May?",
    "5274706ffc72e8924d": "The number of letters in Mr. L's first name is exactly $55\\%$ of the number in his surname. What is the smallest possible number of letters in his first name?",
    "48047ab25750d9240c": "All the bakers at a pastry school work at the same rate. 10 bakers make 4 cakes in 3 hours. How many hours would 5 bakers need to make 8 cakes?",
    "b0e4c7dc24bcf20b08": "After lunch, Jack and Paul leave the same place at the same time and walk in opposite directions. Jack walks $0.75$ miles every $15$ minutes and Paul walks $2.5$ miles every $30$ minutes. How many miles apart are they after $1.5$ hours?",
    "ea365fadb7e810ddd3": "On a standard six-sided die, the numbers on opposite faces add to 7. After a roll, multiply the four numbers on the faces between the top and bottom. What is the largest possible product?",
    "7a132dcf3c11330239": "Cathy the cat drinks $60$ milliliters of milk on an idle day. On a day when she chases mice, she drinks one third more than on an idle day. On a day when a dog chases her, she drinks 50% more milk than on a day when she chases mice. In a two-week period she chased mice every other day and was chased by a dog on two of the other days. How many milliliters of milk did she drink in those two weeks?",
    "4f0099e1bd141e6125": "Registration for the Advanced Mathematics Challenge rose from 87400 participants in 2007 to 92690 in 2008. What was the approximate percentage increase?",
    "226da461edb11955e0": "Anurag leaves home at 8:00 a.m. for school, 1 kilometer away. He walks at 4 kilometers per hour or cycles at 15 kilometers per hour. Walking gets him there 5 minutes early. How many minutes early will he arrive if he cycles?",
    "2c5506e0c6763950f5": "Mary's height increased by $30\\%$ between her fifth and tenth birthdays, then by $20\\%$ between her tenth and fifteenth birthdays. By what percentage did her height increase between her fifth and fifteenth birthdays?",
    "603661c07c0a917838": "In $1998$ a newspaper reported that the world record for reciting $\\pi$ was $40000$ decimal places. The record holder recited the digits in $17$ hours and $21$ minutes. Approximately how many digits did he recite per minute on average?",
    "66419fc43adcd4e2d8": "At 3 p.m. on February 1, the temperature outside Jacinta's house was $16.2^\\circ\\text{C}$. At 2 a.m. on February 2, it was $-3.6^\\circ\\text{C}$. If it fell at a constant rate, by how many degrees Celsius did it fall each hour?",
    "0857453f59a6b70b6a": "The mean of 10 numbers is 9.5. Add 1 to the first number, 2 to the second, and so on, up to 10 added to the tenth. What is the mean of the 10 new numbers?",
    "fb3d84b9d19a732225": "Mr. Rasmussen is 84 years old and has a son and a grandson. When he was as old as his son is now, his grandson was 2 years old. His age and his grandson's age now add up to 114. How old is his son now?",
    "eb1ec15c599a161d32": "The seven numbers $18,p,13,q,15,r,7$ have mean 11. What is the mean of $p,q,r$?",
    "73a5baa6707073c5ad": "Three sisters have different ages and an average age of 10 years. One pair has an average age of 11 years and another pair has an average age of 12 years. How old is the eldest sister?",
    "c8400f7882bd58350c": "The planet Zigzag has two units of currency, zig and zag. If 3 zig are worth 5.4 zag, how many zag are worth 25 zig?",
    "ee2aab24e9f7b54cc4": "Three prizewinners share 1500 dollars in the ratio $3:2:1$. How many dollars does the winner with the largest share receive?",
    "b1f846ea02e52da0ef": "Take $\\frac15$ of a number, then $\\frac14$ of that result, then $\\frac13$ of the new result, and finally $\\frac12$ of what remains. The final result is $2$. What was the original number?",
    "343eb726e8e920cb3e": "A theater has $600$ seats, exactly $25\\%$ of which are occupied. Everyone seated there moves to a previously empty theater with $200$ seats. What percentage of the seats in the second theater are now occupied?",
    "2287d10c9cb6d1ed66": "In $2007$ a satellite tag recorded a bar-tailed godwit flying $11500$ kilometers in eight days. What was its approximate average speed in kilometers per hour?",
    "593de7d9c86a6a9ecb": "At Gauss Public School the ratio of boys to girls is $8:5$. If there are $128$ boys, how many students attend the school in all?",
    "d47344b4f9f3041ba7": "At the 2007 Mathematical Olympiad, the Canadian team won $17$ of the $100$ medals. Which of the following fractions is closest to the proportion of medals the team won?",
    "b52bb7f9ca17ec2d76": "Elisa practices swimming laps in a pool. At first she swam 10 laps in 25 minutes. Now she swims 12 laps in 24 minutes. By how many minutes has her average time per lap decreased?",
    "8a11ce44194920911a": "In this ratio problem, the stated amount of a medicine is $2.5$ milligrams for every $3$ kilograms of body weight. What amount, in milligrams, corresponds to a child weighing $16.5$ kilograms?",
    "f4e7a1cd6850db6ebe": "The Ladybirds have six players on their five-a-side team. The five ladybugs on the field have $2,10,14,18,24$ spots, respectively. A pine ladybug sits on the bench. The six players average $12$ spots each. How many spots does the pine ladybug have?",
    "bc9b68115db9b6725e": "Walter gets up at 6:30 a.m. and boards his school bus at 7:30 a.m. At school he has six 50-minute classes, a 30-minute lunch and 2 additional hours on campus. He takes the bus home and arrives at 4:00 p.m. How many minutes does he spend on the bus in all?",
    "3ec4d0ed32d2f5bb48": "For this problem, an athlete's estimated maximum heart rate in beats per minute is 220 minus the athlete's age in years. The target is 80% of that estimate. For a 26-year-old athlete, what is the target in beats per minute, rounded to the nearest integer?",
    "3fd09c68e49d4994b4": "Each of the $25$ students in a class has at most one pet. Of the students, $\\frac35$ have cats, $20\\%$ have dogs, and $3$ students have elephants. The rest have no pets. How many students have no pets?",
    "6a6cc71f51f5fde358": "Recycling $1$ ton of paper saves $24$ trees. If each of four schools recycles $\\frac34$ of a ton of paper, how many trees do they save in all?",
    "564bfd46e3a7898032": "Each time Claire buys three chocolates at full price, she can buy a fourth for $25$ fen. She buys $12$ chocolates for a total of $6.15$ yuan. What is the full price of one chocolate in fen?",
    "c77eed0c719793dfac": "Gil leaves Lille by train at $9{:}00$ a.m. The train travels $27$ kilometers at $96$ kilometers per hour, stops in Lens for $3$ minutes and then travels the final $29$ kilometers to Lillers at $96$ kilometers per hour. When does Gil arrive in Lillers?",
    "575cc5e6fbd2f5f8b2": "Nicky selects $7$ distinct positive integers with an average of $7$. What is the largest possible value of the greatest of these integers?",
    "6330ce656535f54d06": "A car travels 80 miles in 1.5 hours, stops for half an hour in a traffic jam and then travels 100 miles in 2 hours. What is its average speed in miles per hour over the full 4 hours?",
    "4c0d3684943e16889e": "Peter picked a peck of pickled peppers. One peck equals $\\frac14$ of a bushel, and one bushel equals $\\frac19$ of a barrel. How many more pecks must he pick to fill one barrel?",
    "0ba85723c45afb01d4": "The members of a jazz band have an average age of $21$ years. The saxophonist, singer and trumpeter are aged $19,20,21$, respectively. The other three musicians are all the same age. How old is each of them?",
    "3ef8ba1d034b668101": "Last year John Isner and Nicolas Mahut played an $11$-hour, $5$-minute tennis match at Wimbledon, breaking the previous record for match duration. The fifth set lasted $8$ hours and $11$ minutes. Which of the following fractions is closest to the portion of the match spent playing the fifth set?",
    "a5ed757c2f00e4e469": "In the United States, the average price of a long-distance call fell from 41 cents per minute in 1985 to 7 cents per minute in 2005. What was the approximate percentage decrease in the price per minute?",
    "e981cf6a0987008173": "At 10:00 p.m. last night, the temperature in Jindabyne was $7.6^\\circ\\mathrm C$. By 5:00 a.m. today it had fallen by $16.7^\\circ\\mathrm C$. What was the temperature at 5:00 a.m.?",
    "9d9605f8e9dca7b3f1": "An oak tree was planted to celebrate Oliver Albert King's birth. He died in 1911 at the age of 62. How old was the tree in 1998?",
    "7ef3018525c25da6e1": "A milkshake uses $3$ times as much ice cream as syrup and $7\\frac12$ times as much milk as syrup. How many times as much milk does it use as ice cream?",
    "ca5f7388dbbda0511e": "Jasmine estimates her maximum heart rate in beats per minute by subtracting her age from $220$. She sets her exercise range at $50\\%$ to $85\\%$ of that estimate. If she is 20, what is the upper end of her range, in beats per minute? Round to the nearest integer.",
    "27c4d0466fb66b4238": "One bottle of Jungle Monster Crush (JMC) concentrate makes $60$ cups of drink when mixed in the ratio of $1$ part concentrate to $4$ parts water. How many cups will the same bottle make with $1$ part concentrate to $5$ parts water?",
    "014a09147d39462065": "In Ms. Freize's class, 11 students are wearing sneakers and 9 are not. One student is chosen at random. What is the probability that the student is not wearing sneakers? Express your answer as a percentage.",
    "15e6e46f55972f3bf7": "Pearl digs $4$ holes in $7$ days and Miguel digs $2$ holes in $3$ days. How many holes can they dig in $21$ days if they work together at their original rates?",
    "42b5b166f4f3de9068": "Sterling Library has $12$ study rooms. Each room has a capacity of either $6$ or $8$ people. Their combined capacity is $74$ people. How many rooms have a capacity of $6$ people?",
    "4ba50ad51cf561b31a": "Radford Motors sold $4050$ trucks. Of these, $32\\%$ were white, $24\\%$ were gray and $44\\%$ were black. If $\\frac14$ of the gray trucks were electric, how many gray electric trucks were sold?"
  }))
  // Keys are stable question ids. Preserve printed ABCDE choices byte for byte.
  const english=c.en, id=c.id
  const section=english.text.match(/\n[ \t]*A[.．][\s\S]*$/u)?.[0]||''
  const revised=Object.prototype.hasOwnProperty.call(statements,id)?statements[id]:null
  const narrow=s=>{
    switch(id){
      case 'a6961236ef32e62fd3':
        return s.replace('selecting one from seven equally likely labeled','selecting one of seven equally likely labels')
        .replace(/With no (\$[^$]+\$) cents, only when all four are (\$[^$]+\$) cents does it fail the requirement, thus there are /g,'With no $1-cent coin, only four $2-cent coins would reach the limit. This leaves ')
        .replace('Exactly one $50$ cent, the other three have at most one $25$ cent, this condition also ensures the total is less than $100$ cents.','With exactly one $50$-cent coin, the total is less than $100$ cents if and only if the other three include at most one $25$-cent coin.')
        .replace(/Among the three, none having (\$[^$]+\$) cents has (\$[^$]+\$) cases, exactly one having (\$[^$]+\$) cents\./g,'For the three remaining coins, the numbers of outcomes with no $1-cent coin and with exactly one such coin are $2 and $3, respectively.')
        .replace('Consider the four positions and two labels of $50$ cent coins, there are','Accounting for the four possible positions and two labels of the $50$-cent coin gives')
        .replace('Two or more $50$ cents are all unacceptable.','Two or more $50$-cent coins would reach or exceed the limit.')
      case '2558d28f1e97d0906f':
        return s.replace(/(th|st|nd|rd) 1 number\b/g,'$1 repunit').replace('there are consecutively 11 nine-digit blocks','there are 11 consecutive nine-digit blocks').replace('multiplying externally by 10','the final multiplication by 10')
      case 'd5fdc88184ba3c39df':
        return s.replace('the birth year is 2015 years','the birth year is 2015')
      case 'dda0f1ada345ad51a1':
        return s.replace('Let the main course have m kinds, then there are','With m choices of main course, there are').replace('kinds of dinner. 2003 years have','possible dinners. The year 2003 had')
      case 'b028e0fbcf90b5cec7':
        return s.replace('1 to 12 contains no 1 hours is 2 to 9, totaling','Among the hours from 1 to 12, only the hours from 2 to 9 contain no digit 1. Their count is').replace('Morning and afternoon each repeated once, the correct ratio is','The same pattern occurs before and after noon, so the correct fraction is')
      case '906238e27e264d4e8a':
        return s.replace('possible equal-outcome results','equally likely outcomes')
          .replace(/There are exactly (\$[^$]+\$) ways to have four or five heads, respectively (\$[^$]+\$)(?: ways)?/g,'The numbers of outcomes with exactly four heads and exactly five heads are $1 and $2, respectively')
          .replace(/Exactly four or five heads respectively have (\$[^$]+\$) ways and (\$[^$]+\$) ways, the required is/g,'Exactly four and exactly five heads occur in $1 and $2 outcomes, respectively. The probability is')
      case '5d2529de6f75dd6381':
        return s.replace(/The girl with golden hair has (\$[^$]+\$) people, among whom/g,'There are $1 girls with blond hair, of whom')
      case '2f2b52e048f99cf075':
        return s.replace('$2026$ has exactly $2027,2029$ years in $2029$.','From $2026$ through $2029$, only $2027,2029$ qualify.').replace('$2030$ has four years in each of the seven full decades in $2099$,','From $2030$ through $2099$, each of the seven full decades contributes four years,')
      case 'e5fe9302324f5e4ea0':
        return s.replace(/A boxes must remove 100 grams of blocks, otherwise the remaining blocks total (.*?) grams, unable to net reduce (.*?) grams\./g,'The 100-gram block must leave box A. The other blocks together weigh only $1 grams, too little for a net decrease of $2 grams.')
        .replace('The total mass transferred in by B','The total mass transferred from B to A').replaceAll('50 grams brick','the 50-gram block').replace('when the 50-gram block is not taken','without the 50-gram block').replace('achieving three pieces','so three blocks from A suffice')
      case '496710825c5c174148':
        return s.replace(/If born in (\$[^$]+\$) year,/g,'For a birth year of $1,')
      case 'f89ebc3f1c180c8491':
        return s.replace('1 the number of cent coins modulo 5 is','The number of 1-cent coins modulo 5 is').replace('the total amount must exceed 8','the total number of coins must exceed 8').replace('If there are 3 coins,','If there are 3 one-cent coins,').replaceAll('pennies of','coins of').replace('totaling 9 pennies','totaling 9 coins')
      case '4d24e41ab4ac0b60f3':
        return s.replace('the added $1$ cups are given','the extra $1$ cup is given')
      case 'fb83b70c1619f74c26':
        return s.replace('Rewrite subtraction as','Rewrite the subtraction as').replace(/Give (\$[^$]+\$) to the units place\./g,'The units column gives $1.')
          .replace(/The hundreds digit of (\$[^$]+\$) units digit is (\$[^$]+\$), can only be /g,'In the hundreds column the sum $1 must end in $2, so it can only be ')
          .replace(', continue carry ','. Carry ').replace('Thousands digit ','The thousands column gives ').replace(/ten thousand (\$[^$]+\$), get /gi,'In the ten-thousands column, $1 gives ')
      case '527f3a44221a57de8e':
        return s.replace('1994 at the end of the year','At the end of 1994').replace('By the end of 1999 year','By the end of 1999')
      case '0c504222f7f5634e2d':
        return s.replace('If 1 cent coins have $p$ pieces, and another two types have $5p,10p$ pieces each.','If there are $p$ one-cent coins, the counts of five-cent and ten-cent coins are $5p,10p$, respectively.')
          .replace(/[Ss]o 5 cent coins have (\$[^$]+\$) pieces\./g,'So there are $1 five-cent coins.')
      case 'f7d33cf067c214f831':
        return s.replace('the answer is 2052 years','the answer is 2052')
      case '5c04497be773f1f2c2':
        return s.replace('Classified by the number of $5$ pence coins.','Group the possibilities by the number of $5$p coins.')
          .replace(/When using (\$[^$]+\$) coins, (\$[^$]+\$) pence coins can be used from (\$[^$]+\$) to (\$[^$]+\$), there are /g,'With $1 five-pence coins, the number of $2p coins can range from $3 to $4, giving ')
          .replace(/When using (\$[^$]+\$) coins, (\$[^$]+\$) to (\$[^$]+\$) coins can be used, there are /g,'With $1 five-pence coin, the number of two-pence coins can range from $2 to $3, giving ')
          .replace(/Using (\$[^$]+\$) pennies, only (\$[^$]+\$) pennies (\$[^$]+\$) can be used again, there are (\$[^$]+\$) ways\./g,'With $1 five-pence coins, only $2 coin worth $3 penny can be added. The number of ways is $4.')
          .replace('number of $1$ pence coins','number of $1$p coins')
      case '6c3e8d8841e091750a':
        return s.replace('After each cut, the hair grows','After each cut, the grass needs to grow').replace('centimeters, exactly using','centimeters, which takes exactly').replace('Three months have','These three months have').replace(/days, starting from day one, cutting on the (\$[^$]+\$)-th day, the fifth cut occurs on the/g,'days. The cuts fall on days $1. The fifth cut would fall on the').replace('So there are exactly four times.','So the lawn is mowed four times.')
      case 'b22d996397e3c4c496':
        return s.replaceAll('card is A is','card is an ace is').replace(/there are additionally (\$[^$]+\$) cards of A/g,'there are $1 aces left').replace('. the product is ','. The product is ')
      case '2cfef56e8c753e1615':
        return s.replace('The 1 hours of usage consume','The 1 hour of active use consumes').replace('of power remains','of the charge remains')
      case '9de8c2acb4dfb6ce4c':
        return s.replace(/The sum of (\$[^$]+\$-?th roots of unity) and (\$[^$]+\$-?th roots of unity) overlap exactly (\$[^$]+\$) times, and the two factors of (\$[^$]+\$) have already been canceled by (\$[^$]+\$)/g,'The $1 and $2 have only $3 in common. The two factors corresponding to the root $4 have already been canceled by $5')
          .replace('exactly composed of the remaining two sets of roots of unity','the remaining roots of unity in those two sets')
      case '8f1759a1a6669bd7ba':
        return s.replace(/contains (\$[^$]+\$) has (only )?(\$[^$]+\$)/g,'those divisible by $1 are $2$3').replace('$. those divisible by','$. Those divisible by')
      case '2bf47e6ec484ad66ef':
        return s.replace('The password contains $1$, contains $6$, or contains two $4$.','The password contains a $1$, a $6$ or two copies of $4$.')
          .replace('If there are two $4$, they are in the first and third positions, $2,7$ swapping positions gives','If there are two copies of $4$, they occupy the first and third positions. Interchanging the digits $2,7$ gives')
          .replace('the remaining digits are one of $2,7$ or $1,6$.','the other digits are $2,7$ and exactly one of the digits $1,6$.')
      case '747026db519c5a4223':
        return s.replace(/The number of groups of three even numbers whose sum is less than (\$[^$]+\$) is exactly/g,'The only triples of even numbers with sum less than $1 are').replace('the only possible odd pair is','the possible odd pairs are')
      case '3d1acfd23a9376e5cb':
        return s.replace('Swimming no more than three consecutive days','Going at least three consecutive days without swimming').replace('a starting-equipped arrangement','a schedule with a designated starting day').replace('the number of gaps can be directly compared','it suffices to count the ordered gap triples')
      case '86efacc596775d522e':
        return s.replace('person-times are required','driver shifts are required').replace('After assigning one time to each person','After assigning each driver one shift').replace('additional repetitions','additional shifts').replace('is counted twice, at most','covers two additional shifts, so there can be at most')
      case '0dabf9badaa2f7544c':
        return s.replace('In $2022$, only ','In $2022$, the only possible digits are ').replace(' is allowed, the month can only be ','. The month can only be ').replace('there is no suitable date this year','there is no later suitable date that year').replace('$2023$ to $2099$ years ending with $20$ all still require a third digit.','Every year from $2023$ to $2099$ starts with $20$ and requires at least one more distinct digit.').replace('$2100$ to $2110$ years all contain','The years from $2100$ through $2110$ all contain').replace('$2111$ year allows use of $1,2$, with the earliest month and date being','In $2111$, only $1,2$ are needed. The earliest possible month and day are both')
      case 'dbc5f85264738a90d6':
        return s.replace('make the two sequences of powers congruent modulo','give a constant remainder modulo $n$ within each parity class')
      case '994fb150dc147f5310':
        return s.replace(/Let there be (?:exactly )?\$N\$ lines\./g,'Let $N$ be the number of candies.').replace('both remainders can be written as','both congruences hold with residue')
          .replace('$C$ family 7 children each receive an even number of pieces; the actual number of pieces distributed is a multiple of 14, thus','Each of the 7 children in family $C$ receives an even number of candies. The total distributed is a multiple of 14, so')
          .replace(/a common multiple of (\$[^$]+\$) and (\$[^$]+\$) that is coprime,/g,'a common multiple of the coprime integers $1 and $2,')
          .replace('When taking $N=1996$','For $N=1996$').replace(' strips, satisfying',' candies, satisfying')
      case 'f47a0d518e90acbc07':
        return s.replace('i.e., 2001 years','giving the year 2001')
      case '472ea8f32042814e73':
        return s.replace('drawing a number from A to 10','drawing a card from ace through 10').replace(', given that the remainder is uniformly distributed on ','. Given such a draw, the remainder is uniform on ')
          .replace('is A at most 10','is in the range from ace through 10').replace(/first specify which group each card belongs to, then use one uniform (?:residue|remainder), and the sum of three numbers is also uniform/g,'condition on which group each draw belongs to. At least one independent remainder is uniform, so the sum modulo 10 is uniform')
          .replace(/probability that the sum is \$0\$(?! modulo 10)/,'probability that the sum is $0$ modulo 10')
      case '0b95c895ab88b1d20d':
        return s.replace('rides every three days','rides on all three days')
      case 'c41b307f3a02e31a6b':
        return s.replace('2 the month has exactly five Sundays only when it is a leap year and 2 month 1 day is a Sunday.','February has five Sundays only in a leap year when February 1 is a Sunday.').replace('2004 years later, before 2100 years, the 2 month 1 day of consecutive leap years','From 2004 until just before 2100, the dates of February 1 in consecutive leap years').replace('differs by','differ by').replace('the weekday moves backward by 5 days','the weekday advances by 5 days').replace(/(next occurrence (?:is )?in \$[^$]+\$) year/g,'$1')
      case '98fe9eb69bb8576459':
        return s.replace('By whether it is a leap year and the weekday of $1$ month $1$ day, the date arrangement of the entire year can be determined.','A calendar is determined by whether the year is a leap year and the day of the week on January 1.').replace(/(\$\d{4}\$) year\b/g,'$1')
      case 'a2627cb1414e6de73e':
        return s.replace('The combination of two unordered cards is equally likely.','All unordered pairs of cards are equally likely.').replaceAll('exactly one A is','exactly one ace is').replaceAll('two A is','two aces is').replaceAll('card is A,','card is an ace,').replaceAll('cards are A is','cards are aces is')
      case 'e7071e5e35783ecbf1':
        return s.replace('First multiply 0.80, then multiply 1.50, totaling originally','The two changes multiply the original balance by')
      case 'ff8e0e9cbc97a8ef18':
        return s.replace('When the number of students taking two courses is added','When we add the two enrollment counts')
      case '4c2f66e5243815caf5':
        return s.replace('He was 26 years old in a year that is between 1977 and 2025','He turned 26 in a year from 1977 through 2025 inclusive').replace('so only 2025 year is possible','so only 2025 is possible').replace(/He was born in (\$[^$]+\$) year\./g,'He was born in $1.')
      case '6eb993aeb228005ac2':
        return s.replace('$2003$ and the differences with five years are sequentially','Subtracting each choice from $2003$ gives the differences').replace('so it will reach $1805$ year','so counting backward reaches $1805$')
      case '1bc29a086dc319ec65':
        return s.replace('Every week rides','Each full week she rides').replace(/5 months 31 days, starting from Monday, (?:there are|has)/g,'May has 31 days and starts on a Monday, so there are').replace('additional Mondays, Tuesdays, Wednesdays','one extra Monday, Tuesday and Wednesday')
      case '48047ab25750d9240c':
        return s.replace(/Doing 4 items requiring (.+?) people, therefore (.+?) items require (.+?) people\./g,'Making 4 cakes takes $1 baker-hours, so making $2 cakes takes $3 baker-hours.').replace('5 people working together','5 bakers working together')
      case '2c5506e0c6763950f5':
        return s.replace(/\$10\$ years old, the height is (.+?) times the initial height, \$15\$ years old it is (.+?) times that of \$10\$ years old\./g,'At age 10, Mary was $1 times as tall as at age five. At age 15, she was $2 times as tall as at age 10.')
      case '66419fc43adcd4e2d8':
        return s.replace("From afternoon $3$ o'clock to midnight","From $3$ p.m. to midnight").replace("to early morning $2$ o'clock","to $2$ a.m.")
      case '8a11ce44194920911a':
        return s.replace(/(\$[^$]+\$) kilograms is (\$[^$]+\$) kilograms' (\$[^$]+\$) times/g,'The ratio of $1 kilograms to $2 kilograms is $3')
      case 'bc9b68115db9b6725e':
        return s.replace('From morning 7: 30 to afternoon 4: 00 is','From 7:30 a.m. to 4:00 p.m. there are').replace('minutes, school time total','minutes. The time at school totals')
      case '564bfd46e3a7898032':
        return s.replace(/\bbeads\b/g,'chocolates').replace(/\bbead\b/g,'chocolate').replace(/, one (?:of which|chocolate) is settled at (\$[^$]+\$)\./g,'. In each group one chocolate costs $1 fen.')
      case 'a769dd8b35be0b5b7c':
        return s.replace(/At a rate of approximately (.+?) seconds per (.+?) stations, approximately (.+?) stations pass in (.+?) seconds\./g,'At about $1 seconds per $2 carriages, in $3 seconds we expect about $4 carriages to pass.').replace(/The one closest to 100(?: season)?\./g,'The closest choice is 100 carriages.')
      case '4c0d3684943e16889e':
        return s.replace(/\bpck\b/g,'peck')
      case '9d9605f8e9dca7b3f1':
        return s.replace(/1911 years old, the oak tree had (\$[^$]+\$) years, and by 1998 years,/g,'In 1911 the oak tree was $1 years old. By 1998,')
      default: return s
    }
  }
  const edit=s=>{
    if(!s||typeof s!=='string')return s
    return narrow(s)
      .replace(/(?<![\dA-Za-z_$^{}.+−=\/\-])(\$\d+\$|\d+)[ -](?:th|st|nd|rd)\b/g,(_,n)=>{
        const v=Number(n.replace(/\$/g,'')),last=v%100
        return n+(last>=11&&last<=13?'th':({1:'st',2:'nd',3:'rd'}[v%10]||'th'))
      })
      .replace(/\b(\d{1,2}): (\d\d)\b/g,'$1:$2')
      .replace(/(?<=\p{L}) · (?=\p{Lu})/gu,' ')
      .replace('Anakin · and Obi-Wan · each','Anakin and Obi-Wan each')
      .replace(/\$([a-zA-Z](?:,\s*[a-zA-Z])+)\$ is a positive integer\b/g,(_,v)=>'$'+v+'$ are positive integers')
      .replace(/(?<![a-zA-Z\d.+−=\/\-])(\$1\$|1) (points|dollars|minutes|hours|balls|ways|people|times|coins|cents|meters|years|days|students|cards|grams|numbers|cans|instances|person-trips|miles|choices|kilometers|units|pounds|items|tails|cases|groups|roads|goalkeepers|tokens|outliers|euros|arrangements|aces|mappings|strokes|types|legs|teachers|slices|steps|kilograms|millimeters|tons|parts|multiples)\b/g,(_,n,unit)=>n+' '+(unit==='people'?'person':unit.slice(0,-1)))
      .replace(/\b(there|There) are (\$1\$|1) (way|person|ball|coin|student|card|number|choice|case|outlier|ace|item|group|token)\b/g,'$1 is $2 $3')
      .replace(/\b1 person (remain|die|buy)\b/g,'1 person $1s')
  }
  english.text=(revised??edit(english.text.slice(0,english.text.length-section.length)))+section
  const fixStrings=(o,keys)=>{for(const key of keys)if(typeof o?.[key]==='string')o[key]=edit(o[key])}
  fixStrings(english,['topic','hint','derivation'])
  for(const route of english.routes||[]){
    fixStrings(route,['title','setup'])
    for(const step of route.steps||[])fixStrings(step,['ask','why','setup','title'])
  }
  for(const group of ['valid','dead'])for(const entry of c.open?.[group]||[]){
    fixStrings(entry,['en'])
    fixStrings(entry.why,['en'])
  }
  return c
}
