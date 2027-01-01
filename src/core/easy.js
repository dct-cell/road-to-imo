// Original short questions with just a final answer need a method decision.
// Select using the local statement and derivation, never the answer value.
const MethodChoices=(()=>{
 const book={};
 function add(key,zh,en){
   const z=zh.split('|'),e=en.split('|');
   if(z.length!==7||e.length!==7)throw Error('Method set '+key);
   const why={zh:z[6],en:e[6]};
   const rows=z.slice(0,6).map((value,k)=>({zh:value,en:e[k],i:0,...(k<2?{}:{why})}));
   book[key]={valid:rows.slice(0,2),dead:rows.slice(2),origin:'curated'}
 }
 add('circle',
 '连圆心与有关端点，利用半径相等寻找等腰三角形。|用半弦和弦心距的平方和表示半径的平方。|把过弦中点的任意直线当成弦的中垂线。|把整条弦当作端点处半径在弦上的投影。|将同一条弦两侧的圆周角直接判为相等。|用弧长代替对应的弦长列式。|垂径平分弦，半弦与弦心距垂直。弧长与弦长有别，圆周角取决于所对的弧。',
 'Join the center to points on the circle and use equal radii to identify isosceles triangles.|Express the squared radius as the sum of the squares of the half-chord and its distance from the center.|Take any line through the midpoint of a chord for its perpendicular bisector.|Project an endpoint radius onto the chord to obtain the entire chord length.|Equate inscribed angles subtended by a chord on opposite sides of it.|Use the arc length in place of the corresponding chord.|The perpendicular from the center bisects a chord. Arc and chord lengths differ, and inscribed angles depend on the intercepted arc.');
 add('similar',
 '按相等的角配对顶点，再写出对应边的比。|长度按相似比变化，面积按它的平方变化。|由两角分别相等判定三角形全等。|把最长边与另一个图形的最短边配对。|把相似比直接用作面积比。|用两组对应边成比例判相似，不检查夹角。|相似保角，面积比是相似比的平方。用两边判相似时还要核对夹角。',
 'Match vertices by equal angles before comparing corresponding sides.|Scale lengths by the similarity ratio and areas by its square.|Use two matching angles to prove congruence.|Match the longest side to the shortest of the other figure.|Use the linear scale factor directly as the area ratio.|Infer similarity from two proportional pairs of sides without comparing the included angles.|Similarity preserves angles. Areas scale by the square of the similarity ratio. SAS similarity requires equal included angles.');
 add('right',
 '找出直角对面的斜边，用两直角边的平方和表示斜边的平方。|把距离分解到两个垂直方向上，再由平方和恢复长度。|把两直角边之和作为斜边长。|用两直角边的平方差表示斜边的平方。|从斜边长减去已知直角边长求另一条边。|作斜边上的高，把垂足当成斜边中点。|勾股定理相加的是两直角边长的平方。斜边上的高一般不平分斜边。',
 'Identify the hypotenuse opposite the right angle and express its square as the sum of the squared legs.|Resolve the length into perpendicular components and recover it from their squared lengths.|Add the legs to obtain the hypotenuse.|Subtract the squared legs to obtain the squared hypotenuse.|Subtract a known leg from the hypotenuse to obtain the other leg.|Drop the altitude to the hypotenuse and use its foot as the midpoint.|The Pythagorean theorem adds the squared legs. The altitude need not bisect the hypotenuse.');
 add('area',
 '把区域分成内部互不相交的几块，分别求面积。|从外部图形的面积中扣去补集，分块时检查是否重叠。|将分块后的周长之和当作原图周长。|把周长相同的区域按等面积处理。|将边长和面积都按相同倍数放大。|用斜边的长度代替它在底边垂直方向的投影来算高。|面积可按不重叠的部分相加。周长不能决定面积，长度放大两倍时面积放大四倍。高取垂直距离。',
 'Divide the region into pieces with disjoint interiors and add their areas.|Subtract the complement from an enclosing figure, checking for overlaps.|Add the perimeters of the pieces to get the original perimeter.|Assign equal areas to figures of equal perimeter.|Scale sides and areas by the same factor.|Use an oblique side for the height instead of its perpendicular projection.|Areas add over disjoint interiors. Perimeter does not determine area. Doubling lengths quadruples area. Height is a perpendicular distance.');
 add('coord',
 '用坐标差表示水平和竖直位移，保留方向符号。|将点的限制写成坐标条件，代回原条件核对候选点。|用横坐标之比表示水平位移。|将两坐标差的绝对值相加作为直线距离。|用斜率互为倒数判两直线垂直。|求中点时横坐标取平均，纵坐标取差的一半。|位移取坐标差，中点的两个坐标都取平均。欧氏距离用平方和开方，非竖直垂线的斜率之积为负一。',
 'Use differences of coordinates for signed horizontal and vertical displacements.|Write the constraints in coordinates and test candidate points against the givens.|Use the ratio of horizontal coordinates for horizontal displacement.|Add absolute coordinate differences to get the straight-line distance.|Use reciprocal slopes as a test for perpendicularity.|Average the horizontal coordinates but halve the difference of the vertical coordinates for the midpoint.|Displacements use differences. Midpoints use two averages. Euclidean distance uses a sum of squares. Finite perpendicular slopes multiply to negative one.');
 add('solid',
 '取经过关键线段的截面，先解决截面内的平面几何问题。|选择三个互相垂直的方向，用坐标表示距离和垂直关系。|将空间线段正投影到平面，按投影长等于原长列式。|把异面直线当成相交直线求交点。|把两条空间直线的投影垂直作为原直线垂直的充分条件。|按线性比例换算相似立体的体积。|投影一般不保长也不保角，必须说明截面包含所用的线段。体积比是相似比的立方。',
 'Cut a section containing the key segments and solve the resulting plane problem.|Choose three mutually perpendicular axes to express distances and perpendicularity.|Project a segment onto a plane and equate the projected and original lengths.|Find the intersection of two skew lines as for coplanar lines.|Infer perpendicularity in space from perpendicular projections alone.|Scale the volumes of similar solids by the linear ratio.|Projection need not preserve lengths or angles. A section must contain the segments used. Volumes scale with the cube of the linear ratio.');
 add('G',
 '把题设中的长度与角分别标出，只使用给定或能证明的等量关系。|给关键点设置坐标，把图形条件改写成等式和范围限制。|用图上量出的比例代替题设中未给的长度比。|从两条线段等长推断其中点重合。|从两条直线垂直推断它们平分彼此所在线段。|以周长相同作为判定图形全等的条件。|示意图不保证按比例绘制。等长不确定位置，垂直不保证平分，周长也不能唯一确定形状。',
 'Mark given lengths and angles and use only equalities that are given or proved.|Assign coordinates to the key points and translate the constraints into equations and bounds.|Measure the diagram and use the observed ratio for the missing length ratio.|Infer coincident midpoints from equality of lengths.|Infer that perpendicular lines bisect the segments they contain.|Use equality of perimeters to prove congruence.|Diagrams need not be to scale. Equal lengths do not fix positions. Perpendicularity does not imply bisection, and perimeter does not determine shape.');
 add('prob',
 '把事件拆成互斥的情况，分别计算概率后求和。|先求不满足条件的概率，用一减去它。|把不同结果的名称列出来，按每种名称等可能计算。|把互斥的两个非零概率事件按独立事件相乘求交集。|把有公共结果的两个事件的概率相加求并集。|按两次试验的成功率相加计算同时成功的概率。|直接按个数求比要求等可能。求并集时重叠部分不能重复计入，同时发生可用条件概率计算。',
 'Split the event into disjoint cases and sum their probabilities.|Compute the probability of the complementary event and subtract it from one.|List the distinct types of result and give each type equal probability irrespective of frequency.|Multiply the probabilities of disjoint positive-probability events to find their intersection.|Sum probabilities of overlapping events to find the union without any correction.|Add two success probabilities to obtain the probability of both successes.|Counting requires equally likely outcomes. Overlaps must be counted only once. Conditional probabilities handle joint events.');
 add('C',
 '先确定一个对象如何被记录，按互不相交的情形逐类计数。|分步列出合法选择，跟踪每个完整对象被数了几次。|把每一步可以做的选择数相加，作为整段过程的方案数。|把互斥情形中的方案数相乘求总数。|把有共同元素的两类大小直接相加求并集。|去掉一个限制，按放宽条件后的方案数作为原题总数。|互斥的类可直接相加。分步计数要看前一步选择如何限制下一步，还需排除重计与非法情况。',
 'Decide what represents a single object and split the count into disjoint cases.|List allowed choices in stages and track how often each complete object appears.|Add the numbers of choices at successive stages to count complete histories.|Multiply the counts of mutually exclusive cases to obtain the total.|Add the sizes of overlapping classes to count their union.|Drop one restriction and use the unrestricted count for the original question.|Disjoint cases add. For successive choices, account for earlier restrictions, repeated objects and inadmissible outcomes.');
 add('digits',
 '按位值展开整数，分清一个数字与它对整个数的贡献。|按末位或前缀分类，逐步应用数位限制并检查首位。|交换两位数字，认为数值不变，因为数字和不变。|用各位数字的乘积代替原数来判断整除性。|在十进制数末尾添一位，将原数加上该数字。|把开头为零的串也计为相同位数的正整数。|十进制每向左一位权值乘十。末尾添数字要把原数乘十再加新数字，首位不能是零。',
 'Expand the integer by place value, distinguishing a digit from its contribution.|Group candidates by final digit or prefix. Check digit restrictions and the leading place.|Swap two digits and retain the value because the digit sum is unchanged.|Replace the integer by the product of its digits to test divisibility.|Append a decimal digit by adding it to the original integer.|Count strings starting with zero as positive integers with the same number of digits.|Decimal place values increase by factors of ten. Appending a digit means multiplying by ten and adding it. A leading zero does not count.');
 add('mod',
 '把数写成除数的倍数加余数，按余数分类。|先在有关模数下化简和与积，再检查范围和原条件。|同余式两端有相同因子就约去，模数保持不变。|将两个整数同余直接改成这两个整数相等。|用两数余数之积直接当作最小非负余数，不再化简。|用模数减一作为一切整数幂的周期。|同余只表明差为模数的倍数，约去非互质因子时要调整模数。余数还须落在指定范围，幂的周期另需证明。',
 'Write each number as a multiple of the divisor plus a remainder and split into residue classes.|Reduce sums and products modulo the relevant number before checking bounds and the original conditions.|Cancel any common factor in a congruence and keep the modulus unchanged.|Replace congruence by equality of the integers.|Use the product of two residues as the least nonnegative remainder without further reduction.|Take the modulus minus one as a period for powers of every integer.|Congruence means the difference is divisible by the modulus. Cancelling a nonunit can change the modulus. Reduce the final remainder and justify any period.');
 add('N',
 '分解有关正整数，按素因子的指数比较整除条件。|用余数给整数分类，先排除不合条件的类，再逐一核对。|从一个数整除两数之积推出它必整除其中一个因子。|把两数的公因数相加，取这个和作最大公因数。|把两个数的乘积直接作为最小公倍数，保留公共因子两次。|若一个数整除两数之和，就判定它也整除其中每一项。|例如六整除二与三的积，却不整除其中任一数。公因数和公倍数要逐素因子比较指数，和的整除性也不能拆给每项。',
 'Factor the positive integers and compare prime exponents for divisibility.|Group integers by residue, discard impossible classes and verify the remaining cases.|Infer that a divisor of a product divides one of its factors.|Sum the common divisors to get the greatest common divisor.|Multiply the two integers to get the least common multiple, counting shared factors twice.|If a number divides a sum, conclude that it divides every summand.|Six divides the product of two and three but neither factor. Compare prime exponents for gcd and lcm. Divisibility of a sum does not imply divisibility of each term.');
 add('powers',
 '把能写成同底的幂统一底数，再按乘积或商合并指数。|先看指数中有无公因子，利用幂的乘方把它提出。|将同底数的幂相乘，把指数相乘。|将一个幂再乘方，把内外指数相加。|把和的平方拆成各项的平方和。|把同底数两幂相加，保留底数并把指数相加。|同底相乘才把指数相加，幂的乘方要把指数相乘。乘方对加法没有分配律。',
 'Use a common base when possible, then combine exponents for products or quotients.|Look for a common factor in the exponents and use the power-of-a-power rule.|Multiply the exponents when multiplying powers of the same base.|Add the two exponents when raising a power to a power.|Split the square of a sum into the sum of the squares.|Add powers of the same base by adding their exponents.|Exponents add in a product of like bases and multiply for a power raised to a power. Powers do not distribute over addition.');
 add('sequence',
 '从初始条件出发逐项推导，保留题设下标的起点。|先算前几项寻找关系，再用定义验证关系能否一直保持。|前两项确定后，直接按等差数列延长。|相邻两项相等一次就判定以后不再变化。|从有限项符合某个公式推出每一项都符合。|写出相邻关系相减的结果，舍去最初的条件，认为新关系唯一确定各项。|有限个样本只能启发猜测。递推要保留必要的初值，并说明规律如何从一项传到下一项。',
 'Derive terms from the initial conditions, tracking the starting index.|Use the first few terms to suggest a pattern and test it against the defining rule.|Continue arithmetically once the first two terms are known.|Assume the sequence is constant after one pair of equal consecutive terms.|Infer a universal formula from agreement on finitely many terms.|Subtract adjacent relations and assume the new recurrence determines every term without initial values.|Examples suggest a pattern but do not prove it. Keep the necessary initial conditions and justify propagation to later terms.');
 add('rate',
 '统一单位，选定参照量后把各项写成它的倍数。|先求每一份代表的量，再按实际份数还原总量。|把先上升再下降同一百分比看成恰好抵消。|把比的前项直接当作它占总量的比例。|将所有分量同时加上一个正数，认为它们的比保持不变。|不论各组人数如何，直接平均各组的平均数求总平均。|比例取决于基准量，连续变化要逐次更新基准。总平均还要考虑各组权重。',
 'Convert to common units and express the quantities as multiples of a chosen reference.|Find the amount in one share and scale by the actual number of shares.|Cancel a percentage increase with a decrease by the same percentage.|Use the first number of a ratio directly as its fraction of the whole.|Add the same positive amount to every quantity and keep all ratios unchanged.|Average the group means without regard to the group sizes.|Ratios need a reference quantity. Successive percentages can use different bases. An overall mean requires the group weights.');
 add('A',
 '先括出重复出现的部分，用等价的式子逐项替换。|从已知量出发列等式，化简时保留原式的取值限制。|把和的平方逐项展开为各项平方之和。|在分式的分子和分母中同时减掉相同的项，认为分式不变。|把等式两边同时平方，认为所得解全部满足原条件。|把等式两边相同的因子直接约去，包括因子为零的情形。|平方和约分都要留意等价条件。和的平方有交叉项，约分只能约去非零公因子。',
 'Group repeated expressions and replace each by an equivalent form.|Translate the known quantities into equalities and retain the original domain while simplifying.|Expand the square of a sum as the sum of the individual squares.|Cancel the same additive term from a numerator and a denominator.|Accept every root obtained after squaring both sides as a solution of the original equation.|Cancel a common factor on both sides even when it may vanish.|Squaring can introduce extra solutions. A squared sum includes cross terms. Only a nonzero common factor can be cancelled.');
 add('log',
 '先限定真数为正，换成同一底数后用指数关系比较。|把同底对数的差改写真数之商的对数，保留两个真数都为正的条件。|把两个对数相加改成真数之和的对数。|从对数值为负推断真数是负数。|比较同底对数时无论底数多大都保留原不等号。|允许真数取零，把对数值记为零。|实对数要求真数为正。对数和对应乘积，底数在零和一之间时对数函数递减。',
 'Restrict arguments to positive values. Compare using a common base and the corresponding powers.|Combine a difference of logs of the same base as the log of a quotient, keeping both arguments positive.|Replace a sum of logs by the log of a sum.|Infer that a negative logarithm has a negative argument.|Keep the direction of an inequality between arguments for every valid logarithmic base.|Allow a zero argument by assigning it logarithm zero.|Real logarithms require positive arguments. Sums correspond to products. For a base strictly between zero and one the logarithm decreases.');
 add('complex',
 '写成实部与虚部的形式，用虚数单位的平方为负一来化简。|将复数乘以它的共轭来表示模的平方。|把复数的模平方直接换成这个复数的平方。|算共轭时将实部变号，虚部保持不动。|将两个复数之和的模改为两个模的和。|比较两个复数时只比较模，模相等就判为相等。|共轭改变虚部的符号。一个数乘以共轭才得到模的平方。模相同的数可以有不同的辐角。',
 'Separate real and imaginary parts and use the fact that the imaginary unit squares to minus one.|Express a squared modulus by multiplying a number by its conjugate.|Use the square of the complex number in place of its squared modulus.|Negate the real part and keep the imaginary part to form the conjugate.|Replace the modulus of a sum by the sum of the moduli.|Infer equality of complex numbers from equal moduli alone.|Conjugation changes the sign of the imaginary part. Multiplying by the conjugate gives the squared modulus. Equal moduli permit different arguments.');
 add('poly',
 '用代入计算函数值。若某处的值为零，就可提取相应的一次因式。|写出各项系数，遇到恒等式时逐次比较同次项。|只在一个数处取值相同就令两个多项式的系数分别相等。|把一个根的相反数也当作根，不检查奇偶性。|按多项式的次数直接确定不同实根的个数。|把所有整系数多项式的根都限定为整数。|一次取值相同不代表恒等。非零多项式的次数只给出不同根数的上限，实根未必为整数，也未必成相反数出现。',
 'Evaluate by substitution. A zero gives a corresponding linear factor.|Write down the coefficients and compare equal powers in a polynomial identity.|Equate coefficients when the polynomials agree at one input.|Count the negative of every root as another root without checking symmetry.|Use the degree as the exact number of distinct real roots.|Restrict all roots of integer polynomials to integers.|Agreement at one input does not imply an identity. The degree of a nonzero polynomial bounds the number of distinct roots. Real roots need not be integers or occur in opposite pairs.');
 add('function',
 '按照定义从内到外计算函数值，检查每层输入是否在定义域内。|把题设允许的输入代入已知关系，保留函数值之间的联系。|把函数在两数之和处的值拆成两个函数值之和。|交换两层函数的次序，认为复合结果不变。|从两个函数值相等推出输入相等，不检查单射性。|先取几个值，再把相邻样本点用直线连接作为原函数。|函数关系要按定义使用。可加、可交换和单射都需要依据，有限个函数值也无法确定任意函数。',
 'Evaluate from the inside out using the definition and checking the domain at each stage.|Substitute allowed inputs into the defining relations and track the resulting function values.|Evaluate a function at a sum by adding the two separate function values.|Reverse the order of composition without changing the result.|Deduce equal inputs from equal images without checking injectivity.|Join sampled points with straight lines and use that interpolant as the function.|The definition must justify additivity, commutation or injectivity. Finitely many values do not specify an arbitrary function.');
 add('inequality',
 '把两边移到一侧，分情况判断差的符号。|先确定未知量的范围，再检查各个边界值能否取到。|两边同乘一个未知符号的式子，保留不等号方向。|把两边同时平方，认为大小关系不受符号影响。|把严格不等式的边界也计入可行范围。|把两边分别取倒数并保留原来的大小关系。|乘负数时不等号反向，平方和倒数的单调性都受区间限制。严格不等式要排除等号。',
 'Bring both sides together and study the sign of the difference in cases.|Bound the unknowns first and check whether each boundary can be attained.|Multiply by an expression of unknown sign and keep the inequality direction.|Square both sides assuming the order is independent of signs.|Include the endpoints where equality holds in a strict inequality.|Take reciprocals on both sides while preserving the original order.|A negative multiplier reverses order. Squaring and reciprocation depend on the interval. A strict inequality excludes equality.');
 add('logic',
 '将假设与结论分开，逐个核对满足假设的情况。|把条件逐条列出，用矛盾排除无法同时成立的组合。|把一个成立的蕴含命题直接反过来使用。|以一个正面例子证明命题对所有情况都成立。|把两个命题至少有一个成立解释为恰有一个成立。|否定“所有对象都满足”时改为“所有对象都不满足”。|蕴含关系不一定可逆。全称命题的否定只要求有一个反例。至少一个还包括两个都成立。',
 'Separate the hypotheses and the conclusion. Check the cases satisfying the hypotheses.|List the constraints and use contradictions to eliminate incompatible combinations.|Reverse a true implication to obtain another valid implication.|Use one positive example to establish a universal claim.|Interpret at least one of two statements as exactly one.|Negate a universal claim by requiring every instance to fail.|An implication need not be reversible. A single counterexample negates a universal claim. At least one includes both.');
 add('graph',
 '将相连关系画成图，按边的方向和使用限制逐步追踪。|把相邻对象列成表，再按题设限制检查每个对象的选择。|把所有顶点的度之和直接当成无向图的边数。|只要图中每个点都连出一条边，就判定整张图连通。|把可以经过的点数当成不同路径数。|把沿同一条无向边的两个方向算作两条不同的边。|无向边对度数和贡献两次，没有孤立点的图仍可不连通。顶点、边和路径是不同的计数对象。',
 'Model the connections by a graph and track the allowed directions and uses of each edge.|List the neighbors of each object and apply the restrictions to its choices.|Use the degree sum as the edge count of an undirected graph.|Declare a graph connected if every vertex has a neighbor.|Count the reachable vertices as the number of distinct paths.|Count the two directions of travel on an undirected edge as distinct edges.|Each undirected edge contributes twice to the degree sum. A graph without isolated vertices can still be disconnected. Vertices, edges and paths count different things.');
 add('angle',
 '把已知角和待求角按位置标出，利用三角形内角和或平角列关系。|沿相关直线追踪角度，遇到外角先检查它与哪个内角互补。|将任意两个有一条公共边的角判为互补。|仅凭内错角的位置，不检查平行条件就令它们相等。|把三角形的一个外角写成另外两个内角的差。|把三角形的角平分线同时当作中线和高。|邻角的非公共边要互为反向射线才构成平角。内错角相等需要平行，三角形外角等于两个不相邻内角之和，角平分线不一定是中线。',
 'Label the known and required angles. Use a triangle angle sum or straight angle to relate them.|Trace angles along the relevant lines, checking which interior angle supplements an exterior angle.|Treat any pair of angles sharing a side as supplementary.|Equate alternate interior angles by position alone, without proving parallelism.|Use the difference of the two remote interior angles for an exterior angle.|Treat an angle bisector as both a median and an altitude in every triangle.|A linear pair needs opposite outer rays. Alternate interior angles require parallel lines for equality. An exterior angle sums the remote angles, and a bisector need not be a median.');
 add('choose',
 '先说明交换两次选择的次序是否会得到新结果。|按第一个选取的对象分情况，统计一个结果对应多少个选取顺序。|把所有对象看成互异，去掉顺序时无论重数如何都除以同一个阶乘。|无放回抽取时仍把每次可选的对象数固定为初始个数。|两种互斥的选取方式，按两种方法数相乘求总数。|用最终选到的物品数直接代表选取方式的总数。|必须按题目区分对象与顺序。只有每个结果都被算了相同次数，才可统一除去这个倍数。互斥的情形用加法。',
 'Determine whether reversing two choices creates a distinct outcome.|Condition on the first choice and count how many orders produce the same result.|Ignore repeated objects and divide by the full factorial in every unordered count.|Keep the initial number of choices at each draw without replacement.|Multiply the counts of two mutually exclusive ways to select an object.|Use the number of items selected as the total number of ways to choose them.|Identify which objects and orders are distinct. A common divisor for overcounting needs uniform multiplicity. Disjoint cases add.');
 add('fraction',
 '先把各分母分解，约分时只约去分子分母共有的非零因子。|有加减时先通分，遇到除以非零分数时再改为乘它的倒数。|把两分数相加时将分子相加、分母也相加。|将分母与分子和式中的一项约掉，其余项照抄。|给分子分母同加一个数，保持分数值不变。|把除以一个分数改成分子相除、分母相乘。|分数相加要用公分母。约分作用于整个分子的因子，除以非零分数等于乘它的倒数。',
 'Factor denominators and cancel only nonzero factors of the whole numerator and denominator.|Use common denominators for sums, and multiply by the reciprocal when dividing by a nonzero fraction.|Add both numerators and both denominators to add two fractions.|Cancel the denominator against just one summand and copy the other terms unchanged.|Add the same amount to both numerator and denominator to preserve the fraction.|Divide fractions by dividing their numerators and multiplying their denominators.|Addition needs a common denominator. Cancellation applies to a factor of the entire numerator. Division by a nonzero fraction uses its reciprocal.');
 add('scaleArea',
 '把长和宽都换成目标长度单位，再相乘求出面积。|先在同一种长度单位下求面积，再按长度换算倍数的平方换成目标单位。|长度每换算一次，面积也只乘相同的倍数。|换算宽度后直接和原单位的长度相乘，把结果当作平方单位。|先将两个长度相加，再对和做一次单位换算求面积。|把长方形对角线的平方作为长和宽的乘积。|同一单位下长乘宽才是这个平方单位下的面积。例如一厘米等于十毫米，一平方厘米等于一百平方毫米。',
 'Convert both dimensions to the target length unit before multiplying to find the area.|Compute area using one length unit, then apply the square of the length conversion factor.|Scale the area by the same factor as the length in a unit conversion.|Convert just the width, multiply by a length in different units and read the product in square units of the width.|Add the two lengths and convert the sum once to find the area.|Use the square of the diagonal as the product of the sides of a rectangle.|Multiply dimensions in matching units. One centimeter is ten millimeters, so a square centimeter is one hundred square millimeters.');
 add('fractionCount',
 '把每个分数改写成最简形式，按分母的素因子寻找公分母。|把各分母的最小公倍数作为公分母，分子也乘相应倍数。|用分母的最大公因数作为各个分数的公分母。|把各项分子相加后直接除以各项分母之和。|把分母统一成最小公倍数，分子保持原值。|只把分母中最大的一个当成公分母，不核对整除关系。|公分母应是每个最简分母的倍数。分母扩大时分子也要按相同比例扩大。',
 'Reduce the fractions first and use prime factors of the denominators to find a common denominator.|Use the least common multiple of the denominators and scale each numerator accordingly.|Use the greatest common divisor of the denominators as the common denominator.|Divide the sum of numerators by the sum of denominators to add the fractions.|Change each denominator to the least common multiple while leaving numerators unchanged.|Take the largest denominator for a common denominator without checking divisibility.|A common denominator must be divisible by each reduced denominator. Scale each numerator by the same factor as its denominator.');
 function classify(card,m){
   const q=card.zh.text.split(/\n\s*A[.．]/)[0],w=card.zh.routes[0].steps.at(-1)?.why||'',s=q+'\n'+w;
   const tag=m.tags?.[0];
   if(/平方厘米|平方毫米|平方米|平方英寸|平方英尺/.test(q)&&/毫米|厘米|英寸|英尺/.test(q)&&/长|宽/.test(q)&&!/圆|半径|梯形|三角形|菱形|对角线/.test(q))return 'scaleArea';
   if(/公分母|通分/.test(w)&&/分[子母数]|最简/.test(q))return 'fractionCount';
   if(/概率|等可能/.test(s)||tag==='PROB')return 'prob';
   if(tag==='LOGIC')return 'logic';
   if(tag==='GRAPH'&&/连|路径|道路|边|顶点|朋友/.test(s))return 'graph';
   if(m.sub==='C'&&/取出|抽取|选择|选出|选取|挑选|任选|分配|安排|排列/.test(q))return 'choose';
   if(m.sub==='G'){
     if(tag==='SOLID'||/正方体|体积|立方体|棱柱|棱锥|球体|长方体|圆柱|圆锥|正四面体|球面|空间直线/.test(s))return 'solid';
     if(/面积|阴影|涂色/.test(q)&&/扇形|圆环|同心圆|半圆|阴影|圆形/.test(s))return 'area';
     if(/相似|位似/.test(w))return 'similar';
     if(/勾股|直角边|斜边/.test(w))return 'right';
     if(tag==='COORD'||/坐标|斜率|距离公式/.test(s))return 'coord';
     if(/圆的面积|圆周长|圆盘/.test(q))return 'area';
     if(/半径|直径|圆心|弦长|圆周角|作圆|切线/.test(s))return 'circle';
     if(/面积/.test(s))return 'area';
     if(/直角三角形/.test(s))return 'right';
     if(/外角|角度|内角|平分线|\\angle|∠|\\circ/.test(q))return 'angle';
   }
   if(tag==='SEQ'||/数列|递推|相邻两项|通项|等差|等比数列/.test(s))return 'sequence';
   if(m.sub==='N'){
     if(/数位|位数|末位|个位|数字和|十位/.test(s))return 'digits';
     if(/余数|同余|\\pmod|\\equiv|模数|模[ $]*\d/.test(s))return 'mod'
   }
   if(m.sub==='A'){
     if(tag==='COMPLEX'||/复数|虚部|实部/.test(q))return 'complex';
     if(/\\log|对数|\\ln\b/.test(s))return 'log';
     if(tag==='POLY'||/多项式/.test(q))return 'poly';
     if(['FE','FUNC'].includes(tag)||/函数/.test(q))return 'function';
     if(tag==='INEQ'&&/不等|范围|区间|大于|小于|[><≤≥]|\\[lg]e/.test(q))return 'inequality';
     if(tag==='WORD'||/百分|平均数|平均值|速度|单价|折扣|每小时|浓度|\\%/.test(s))return 'rate';
     if(tag==='ARITH'&&/\\[dt]?frac|\d\s*\/\s*\d/.test(q))return 'fraction';
     if(/同底|指数|乘方|幂次|\d\^\{?[\dA-Za-z]{2,}/.test(s))return 'powers'
   }
   return book[m.sub]?m.sub:'A'
 }
 function forProblem(card,m){
   const deck=book[classify(card,m)];
   const task=card.zh.text.split(/\n\s*A[.．]/)[0].replace(/最小公倍数|最大公[因约]数/g,'').trim().split(/[。？\n]/).filter(Boolean).at(-1)||'';
   const r=/求|问|能有|多少|几[个种]|为[何几]|的[值和]|可能值|最大值|最小值/.test(task)&&
     !/不[可存]|不在|几[个种].*之和|[最][大小]的[一二三四五六七八九十\d ]+[个项]|不是|哪[个一]|最[大小].*之和/.test(task)&&ReasonPatterns.forExtremum(task);
   if(!r)return deck;
   const items=rows=>rows.map(([zh,en])=>({zh,en,i:0,why:{zh:r.why[0],en:r.why[1]}}));
   return {origin:'curated',valid:items(r.yes),dead:[...items(r.no),...deck.dead.slice(0,1)]}
 }
 function foils(card,m,key){
   const d=book[classify(card,m)],rest=book[m.sub]||book.A;
   return shuffle(d.dead,seedRand(key^486213)).concat(rest.dead,book.A.dead)
 }
 return {forProblem,foils}
})();
;
// Derive a bilingual hand from the issued question alone. No dependency on
// the current player when importing, validating or restoring another career.
const Easy=(()=>{
 // 练习里用哪种方式作答，记在本机。生涯的方式在开局时定。
 const prefKey=STORE+':practice-easy',pref=()=>readLocal(prefKey)==='1',setPref=on=>storeLocal(prefKey,on?'1':'0');
 const ways=()=>[[false,t('标准','Standard'),t('一步一步把题写出来','Write out each step')],[true,t('简单','Easy'),t('每题只选用什么方法','Just pick the method')]];
 const picker=(act,on)=>`<div class="modePick" role="group" aria-label="${t('作答方式','How you answer')}">${ways().map(([easy,zh,z])=>btn(act+':'+(easy?'easy':'standard'),`<strong>${zh}</strong><small>${z}</small>`,easy===!!on?'on':'',false,`aria-pressed="${easy===!!on}"`)).join('')}</div>`;
 const name=easy=>easy?t('简单模式','Easy mode'):t('标准模式','Standard mode');
 const rules=train=>t('每题只选一个方法，选对就得满分。可行的方法可能不止一个。','Pick one method per problem. A valid one earns full marks. More than one may work.')+' '+
  (train?t('练习不计时，选完就知道对错，可以改选。','Practice is untimed. You see the result at once and can choose again.'):t('确认才扣时间，改选要再扣一次。交卷后公布对错。','Confirming costs time, and so does each change. Results come after you submit.'));
 const skills=()=>t('能力和精力越好，用时越少，可行的方法也可能更多。简单模式没有分步特技和白分。','Better skills and energy save time and may reveal more valid methods. Easy mode has no step-by-step moves or Second Chance.');
 function target(a){
   const m=currentMeta(a);
   return m.kind==='p'?(m.d>=5.5?6:m.d>=4.5?5:m.d>=3?4:3):
     m.group==='young'?3:m.r>=2400?5:m.r>=1500?4:3
 }
 function count(a,info){
   const total=Math.min(target(a),info.valid.length+info.dead.length);
   // Guarantee a viable plan and a foil. Reuse the same independent
   // rolls for remaining slots at every readiness level.
   const cap=Math.min(info.valid.length,total-1),rng=seedRand(a.key^0x5e12ab3);
   const p=clamp(.025+.95*Math.pow(a.lens.score/100,1.55)+
      (a.perk==='break'? .27:a.perk==='detour'?-.26:0),.01,.99);
   let good=Math.max(1,total-info.dead.length);
   for(let i=good;i<cap;i++)if(rng()<p)good++;
   return {good,bad:total-good}
 }
 function deal(card,a){
   let open=card.open,stem=null;
   if(!open?.valid?.length||!open.dead?.length){
      const first=card.zh.routes[0].steps[0],en=card.en.routes[0].steps[0];
      if(!first.final&&!first.method&&!first.multi&&first.ok.length<first.options.length){
        const valid=[],dead=[];
        first.options.forEach((zh,i)=>{
          const item={i:0,zh,en:en.options[i]};
          if(first.ok.includes(i))valid.push(item);
          else dead.push({...item,why:{zh:first.feedback?.[i]||first.why,en:en.feedback?.[i]||en.why}})
        });
        stem={zh:[first.setup,first.ask].filter(Boolean).join('\n'),en:[en.setup,en.ask].filter(Boolean).join('\n')};
        open={valid,dead,origin:'curated'}
      }else open=MethodChoices.forProblem(card,currentMeta(a),a.key);
   }
   if(!stem&&open.valid.length===1&&currentMeta(a).kind==='q'){
     const plan=MethodChoices.forProblem(card,currentMeta(a));
     const seen=new Set(open.valid.concat(open.dead).flatMap(v=>[v.zh,v.en]));
     const extra=plan.valid.find(v=>!seen.has(v.zh)&&!seen.has(v.en));
     if(extra)open={...open,valid:open.valid.concat({...extra,i:open.valid[0].i})}
   }
   if(!stem&&open.dead.length<target(a)-1){
     const dead=[...open.dead],seen=new Set([...open.valid,...dead].flatMap(v=>[v.zh,v.en]));
     for(const v of MethodChoices.foils(card,currentMeta(a),a.key)){
       if(dead.length>=target(a)-1)break;
       if(seen.has(v.zh)||seen.has(v.en))continue;
       dead.push({...v,i:open.valid[0].i,reviewed:true});seen.add(v.zh);seen.add(v.en)
     }
     open={...open,dead}
   }
   return dealOpenings({...card,open,easyStem:stem},a)
 }
 function choose(a,i){
   if(game?.phase!=='exam'||currentPaper().closed||!Number.isInteger(i)||a!==currentQ()||!currentText(a).routes[i]?.move||a.path===i)return;
   const b=currentPaper(),price=entryDue(a,i);
   if(price>b.mins-b.spent)return toast(t('时间不够了，原来的选择不变。','Not enough time. Your choice is unchanged.'));
   if(a.path>=0){a.changes=(a.changes||0)+1;a.retried=true}
   b.spent+=price;a.paid+=price;a.path=i;paperDraft=[];
   refresh(false)
 }
 const award=(a,r,event)=>!r?blankCredit(event,a.points):r.dead?0:a.points;
 // 题目自带的铺垫：第一步的问法，或起点用到的记号。
 function prompt(a){
   const stem=currentRecord(a).easyStem;
   return stem?'<div class="setup mat">'+math(L(stem))+'</div>':openingNotation(a)
 }
 // 短答题的答案，讲评时给出。
 function answer(a){
   if(!currentPaper().closed||!quickKind(a.kind))return '';
   const final=currentText(a).solutions[0].steps.at(-1);
   return final.ok.map(i=>{
      const raw=final.integer??final.options[i];
      return a.digits&&/^\d{1,3}$/.test(String(raw))?String(raw).padStart(a.digits,'0'):math(shownOption(a,final.options[i]))
   }).join(t(' 或 ',' or '))
 }
 function solutions(a,q){
   const selected=q.routes[a.path];
   const idx=selected&&!selected.dead?selected.original:-1;
   return q.solutions.map((r,j)=>({r,i:j===idx?a.path:-2-j})).sort((x,y)=>+(y.i===a.path)-+(x.i===a.path))
 }
 return {pref,setPref,picker,name,rules,skills,deal,count,choose,award,prompt,answer,solutions,target}
})();
