// Localised log lines only. No training effects, clock changes or random draws.
// Grades 1–3, 4–6, 7–9, 10–12. Each subject has three questions followed
// by three observations, all usable without accessing an exercise or answer.
const PracLines=(()=>{
  const topics=[
    {
      A:[
        ["你有九颗珠子，还要添几颗才凑到十颗？","You have nine beads. How many more make ten?"],
        ["盒里有几颗糖，拿走三颗还剩五颗？","You took three sweets from a box and five are left. How many did you start with?"],
        ["两边各有四支笔，左边添一支，右边要添几支才一样多？","Each row has four pens. Add one to the left row. How many do you add to the right?"],
        ["九颗黄豆旁边添一颗红豆，正好凑成十颗。","One red bean beside nine yellow ones makes ten."],
        ["两排积木头对头摆好，长的那排刚好多出两块。","You line up the blocks in two rows. One row has two more blocks than the other."],
        ["先把八和二凑成十，再加三就快多了。","It’s quicker to add eight and two first. That makes ten, then you add three."]
      ],
      G:[
        ["把正方形纸片对折，哪两条边能正好碰在一起？","Fold a paper square in half. Which edges can you line up?"],
        ["两块一样大的正方形拼在一起，能拼出长方形吗？","Can you fit two identical squares together to make a rectangle?"],
        ["从正方形的一个角直直剪到对面的角，会有几个三角形？","Cut a paper square from corner to corner. How many triangles do you get?"],
        ["小纸片转了半圈，原先朝上的小红点跑到了下面。","You turn the card halfway round. The red dot at the top is now at the bottom."],
        ["正方形纸片角对角折起来，两个三角形恰好叠在一起。","Fold a square from corner to corner and the two triangles match exactly."],
        ["三根一样长的小棒首尾相接，桌上多了个三角形。","You join the ends of three equal sticks to make a triangle."]
      ],
      N:[
        ["七只小鸭两只一排，最后有几只没有同伴？","Seven ducks line up in pairs. How many are left without a partner?"],
        ["从二开始，每次往前数两个，能数到九吗？","Starting at two and counting by twos, will you ever land on nine?"],
        ["六枚扣子平分给两只小熊，每只拿几枚？","Two toy bears share six buttons equally. How many does each bear get?"],
        ["九颗棋子两两配对，总有一颗落单。","Pair up nine counters and one is always left over."],
        ["你给第 1、3、5、7、9 格涂上颜色，第 10 格正好空着。","You colour boxes 1, 3, 5, 7 and 9. Box 10 stays blank."],
        ["十支铅笔两支一捆，桌上刚好排出五捆。","Ten pencils tied in pairs make five little bundles."]
      ],
      C:[
        ["两顶帽子和两件上衣，各选一件，有几种穿法？","Pick one of two hats and one of two tops. How many outfits can you make?"],
        ["三只小熊排队，最小的站第一，后面两个能怎么换？","Three bears line up. The smallest goes first. How can the other two line up?"],
        ["左右各一张卡，每张都能画星星或圆点。有几种画法？","Each card shows a star or a dot. What can you see on the left and right cards?"],
        ["三张不同的卡片，第一张摆好后，剩下两张可以互换位置。","Put down the first of three different cards. The other two can go either way round."],
        ["三种颜色各挑两支笔，一共要拿六支。","Taking two pencils in each of three colours gives six pencils."],
        ["三只小熊两两打招呼，每一对只说一次，一共说三次。","Three bears greet each other once per pair. That makes three greetings in all."]
      ]
    },
    {
      A:[
        ["两段绳子共长十八米，一段比另一段长十米，短的有几米？","Two ropes measure 18 metres in all. One is 10 metres longer. How long is the shorter one?"],
        ["姐弟共存了三十枚硬币，姐姐有弟弟的两倍，弟弟有几枚？","A girl and her brother have 30 coins. She has twice as many as he does. How many are his?"],
        ["三辆车平均坐八人，前两辆坐了十五人，第三辆坐几人？","Three vans carry an average of eight people. Two carry 15 in all. How many are in the third?"],
        ["把较长的纸条剪掉多出的那一截，剩下的就能平分了。","Trim the extra bit off the longer strip. Now the two strips are the same length."],
        ["把每人的分数都减去五十，只算多出来的部分，数字一下小了。","You take 50 off each score. Now the numbers are easier to work with."],
        ["一到二十首尾配对，每一对的和都是二十一。","Pair 1 with 20, then 2 with 19, and so on. Each pair adds up to 21."]
      ],
      G:[
        ["正方形的边长翻倍，能铺进几个原来的正方形？","Double the side length of a square. How many of the old squares fit in the new one?"],
        ["长方形剪掉一个小角，周长一定变短吗？","If you cut a piece out of one corner of a rectangle, must the perimeter shrink?"],
        ["两个一样的直角三角形能拼出一个长方形吗？","Can two identical right triangles make a rectangle?"],
        ["把三角形复制一份再拼成平行四边形，原来的面积正好占一半。","Fit two copies of the triangle together to form a parallelogram. Each copy covers half."],
        ["格纸上的长方形沿对角线分开，两边各占一半。","A diagonal divides the rectangle on the grid into two equal areas."],
        ["长方形的一角挖掉一个小正方形，绕一圈的路程没变。","Cut a small square out of a corner of a rectangle and the perimeter stays the same."]
      ],
      N:[
        ["一只钟每三秒响一次，另一只每四秒响一次。一起响过后多久又会同响？","One bell rings every 3 seconds, one every 4. Both ring now. When will they next ring together?"],
        ["一个数除以五余二，再加八，能被五整除吗？","A number leaves a remainder of 2 when divided by 5. If you add 8, will 5 divide it exactly?"],
        ["二十四枚棋子排成一样长的几行，每行可以有几枚？","You arrange 24 counters in equal rows. How many counters could there be in a row?"],
        ["十二的因数配成三对，分别是一和十二、二和六、三和四。","The factor pairs of 12 are 1 and 12, 2 and 6, and 3 and 4."],
        ["奇数个棋子添两颗，配完对子还是会剩一颗。","Add two counters to an odd number of counters. After pairing them up, one is still left."],
        ["两盏灯分别每四秒和六秒闪一次，一起闪过后十二秒又碰上了。","One light flashes every 4 seconds, one every 6. They flash together again after 12 seconds."]
      ],
      C:[
        ["从五个人里选两人搭档，同一对搭档会不会数了两次？","You’re listing all the pairs you can make from five people. Have you counted any twice?"],
        ["小棋盘上向右走两步、向上走一步，有几条不同的路？","On a grid you take two steps right and one up. How many different paths are there?"],
        ["四个人互相握一次手，一共要握几次？","Four friends each shake hands with every other friend once. How many handshakes is that?"],
        ["每条路都得先向右或向上走。按第一步分开数，就不会算重。","These paths all start with a step right or up. Sorting by that step avoids counting any twice."],
        ["把已经连过的两点划上一道短线，就不会把同一对再数一遍。","You tick off each pair of dots as you join them so you don’t count a pair twice."],
        ["第一位有三种选法，第二位有两种，六种排法刚好写满两行。","Three choices for the first spot and two for the next give six arrangements."]
      ]
    },
    {
      A:[
        ["两个正数的和固定，一个增大时，它们的积一定变大吗？","If two positive numbers have a fixed sum, does increasing one always raise their product?"],
        ["把等式两边同时平方，会多出哪些解？","After squaring both sides, which roots might not satisfy the original equation?"],
        ["分母在哪些地方等于零？这些数能留在答案里吗？","Which values make the denominator zero? Can any of them be solutions?"],
        ["把二次式配成一个平方再加常数，最小值就有了着落。","Completing the square shows how small the quadratic can get."],
        ["两边除以同一个式子之前，还得单独看看它等于零的情形。","Before you divide by an expression, check when it could be zero."],
        ["把求出的两个数代回原式，只有较小的那个符合题意。","You try both values in the original equation. Only the smaller one works."]
      ],
      G:[
        ["两个三角形共用一条底边，什么时候面积相等？","Two triangles share a base. When do they have equal areas?"],
        ["把中线延长一倍，能拼出怎样的平行四边形？","Extend a median beyond the midpoint by its own length. Where’s the parallelogram?"],
        ["三角形的顶点沿着与底边平行的直线移动，面积会变吗？","One vertex slides along a line parallel to the opposite side. Does the triangle’s area change?"],
        ["同一条弦所对的两个圆周角，顶点若在弦的同一侧，两角就相等。","Angles on the same chord are equal when their vertices lie on the same side of the chord."],
        ["把图转过来，一对相似三角形的对应边就容易认了。","You turn the page round. Now it’s easier to match up the sides of the similar triangles."],
        ["过顶点作一条平行线，两个分开的角就挪到了一起。","You draw a parallel line through the vertex. The two angles now sit side by side."]
      ],
      N:[
        ["平方数除以四，余数可能是二吗？","Can a perfect square leave a remainder of 2 when you divide it by 4?"],
        ["连续三个整数的乘积，为什么一定是六的倍数？","Why is the product of three consecutive integers always a multiple of six?"],
        ["一个质数大于三，除以六只能余几？","What remainders are possible when you divide a prime greater than 3 by 6?"],
        ["把整数按奇偶分成两类，平方除以四就只会余零或一。","Check even and odd numbers separately. Their squares leave remainders of 0 and 1 modulo 4."],
        ["连续两个整数如果有公因数，它也一定整除它们的差。","A number dividing two consecutive integers also divides their difference."],
        ["两个正整数同时除以最大公因数，得到的两个数互质。","Divide both positive integers by their greatest common divisor. The results are coprime."]
      ],
      C:[
        ["黑白相间的棋盘上，一块盖住相邻两格的骨牌会盖住几种颜色？","You lay a domino over two chessboard squares sharing an edge. How many colours are underneath?"],
        ["按最后一步的方向分类，每条路径都会恰好出现一次吗？","If you group paths by the direction of the last step, does each path appear exactly once?"],
        ["从十三个人中，为什么一定能找到两个同月出生的人？","Why must at least two people in a group of thirteen have birthdays in the same month?"],
        ["统计每个人握手的次数，所有人加起来，每次握手都算了两遍。","Adding up everyone’s handshakes counts each handshake twice."],
        ["每次翻两张牌，正面朝上的张数可能改变，但奇偶性不会变。","Flip two cards. The number of face-up cards can change, but it stays even or stays odd."],
        ["让最小的数坐在指定的座位上，就能避免把圆桌转一圈又数一遍。","Fix the smallest number at one seat so rotations don’t count as new arrangements."]
      ]
    },
    {
      A:[
        ["归一化之前，能否确认所有项的次数都一样？","Before you rescale the variables, have you checked that all terms have the same degree?"],
        ["用均值不等式估计两次，两处的等号能同时成立吗？","After two applications of AM–GM, can both equality conditions hold at once?"],
        ["给函数方程里的两个变量交换位置，相减后还剩下什么？","Swap the variables in the functional equation and subtract the two equations. What cancels?"],
        ["把等号条件逐项列出，两次估计各自都能取等，却不能同时取等。","Each bound can be sharp, but the two equality conditions can’t hold at the same time."],
        ["换元后新变量有了范围限制，纸上那个漂亮的根只能划掉。","The substitution limits the new variable’s range. That neat root falls outside it."],
        ["多项式恒等式两边的最高次项一比较，首项系数的条件就出来了。","Comparing leading terms gives an equation for the leading coefficient."]
      ],
      G:[
        ["要让两个相交的圆都变成直线，反演中心可以选在哪里？","Where can you centre an inversion so that both intersecting circles become lines?"],
        ["把角都改写成有向角，哪几种位置关系能合在一起？","Which cases can you combine if you use directed angles?"],
        ["从同一点向两个圆作切线，切线段等长说明了什么？","Two tangent segments from one point to two circles are equal in length. What follows?"],
        ["把两个圆的公共弦延长，根轴的位置就确定了。","Extending the common chord of two intersecting circles gives their radical axis."],
        ["将切线与弦的夹角换成圆周角，原先分开的两幅小图接上了。","The tangent–chord theorem links the angles in two parts of your diagram."],
        ["先标出相似三角形顶点的对应顺序，写比例时就没再把分子分母颠倒。","You match the vertices of the similar triangles before writing down the ratios."]
      ],
      N:[
        ["从最小的正整数解开始递降，怎样保证下一组解仍是正整数？","In a proof by descent, how do you know every entry in the new solution is a positive integer?"],
        ["两个互质的正整数相乘是平方数，为什么它们各自也得是平方数？","Two coprime positive integers have a square product. Why must each be a square?"],
        ["固定一个素数，两个正整数之和的赋值何时会超过两者赋值中的较小者？","For a fixed prime, when can the valuation of a sum exceed the smaller of the two valuations?"],
        ["把素数二单独列出来，后面每一步用到奇性的地方都清楚了。","You handle the prime 2 separately. Now you can see where the proof needs an odd prime."],
        ["先证模数和底数互质，乘法阶的定义才用得上。","You check that the base and modulus are coprime before using the multiplicative order."],
        ["把递降后的数代回原方程，验过正性和整除性，才在纸上写下“更小”。","You check the signs and divisibility, then test the smaller solution in the original equation."]
      ],
      C:[
        ["把每次操作看成图上的一条边，起点和终点一定连通吗？","If each move gives an edge in a graph, must there be a path from start to finish?"],
        ["若取边数最多的反例，再添一条缺边会怎样？","Take a counterexample with the most edges possible. What happens if you add a missing edge?"],
        ["从两个方向数同一批关联对，两边分别要固定什么？","You want to count the same pairs in two ways. Which member of each pair do you fix first?"],
        ["逐条核对限制后，才发现拼出的例子要交换两个相邻的位置才能达到上界。","Swap two neighbours and your construction meets every condition and reaches the bound."],
        ["把最短路径截去最后一条边，余下的仍是通向前一个顶点的最短路径。","Drop the last edge of a shortest path. What remains is a shortest path to the previous vertex."],
        ["每条边在两个端点各算一次，度数总和必为偶数。","Counting each edge at both ends shows that the sum of the degrees is even."]
      ]
    }
  ];
  // Three prompts, three observation leads, then six self-contained moments.
  // Peer tone changes with rapport. It never promises an extra reward.
  const voices={
    study:[
      ["你把书合上，给自己出了一问。","You close the book and ask yourself a question."],
      ["你在草稿纸上记下一问。","You jot a question in the margin."],
      ["你把题目改得短一些，读给自己听。","You strip the problem down to one question and read it aloud."],
      ["你在草稿本上试了两遍。","You work it through twice on paper."],
      ["这一页你只留下一句提醒。","You keep one line from the whole page."],
      ["把每一步分开写，原先卡住的地方就清楚了。","It makes sense once you write out the missing steps."],
      ["橡皮屑堆了一小撮。你把刚才擦掉的那行写回来，接着往下做。","Bits of eraser cover the desk. You put back the line you rubbed out and carry on."],
      ["你把例题的答案折到背面，做完才展开。开头不一样，最后一行却一样。","You unfold the answer sheet. Two different starts, exactly the same last line."],
      ["草稿纸快用完了。你翻到背面，发现半页前已经写出了最有用的那句话。","You turn the sheet over. Halfway up the page is the idea you needed."],
      ["解答写到第三行，你停下来，把题目里的“每个”圈了两遍。","Three lines into your solution, you stop and circle “every” twice."],
      ["你把同一题抄在两页纸上，第一张从已知出发，第二张从要找的东西往回想。","On one page you start with what you know. On the next you work backwards from the goal."],
      ["第一种办法写得满满一页。第二遍你换了个开头，空出来半页纸。","Your first solution fills a page. A different opening saves you half of it."]
    ],
    mock:[
      ["计时刚开始，你先读完纸上的第一问。","The timer starts. You read the first question all the way through."],
      ["还剩两分钟，你决定先弄清这一问。","Two minutes left. You decide to settle this one first."],
      ["你把最想回头检查的一问圈了起来。","You circle the question you most want to check."],
      ["计时结束，你回看刚才写得最快的一步。","Time’s up. You go back to the step you rushed."],
      ["还剩半分钟，你在卷边添了一句说明。","With half a minute left, you add a note in the margin."],
      ["第二遍计时，你把最有用的一步写在最前面。","On the next timed attempt, you put the key step first."],
      ["你把最费时间的一题留到最后，回来时，旁边那行小字正好提醒了你。","You leave the hardest problem until last. A note in the margin tells you where to pick up."],
      ["计时器响了。你记下停笔的位置，下次就从这里接着写。","The timer rings. You mark where you stopped so you can pick up there next time."],
      ["还剩一分钟，你把答案和题号从头对了一遍，终于把笔放下。","With a minute left, you match your answers to the problem numbers and put down the pencil."],
      ["这一遍你先把题读完再碰笔。和上回比，橡皮几乎没动过。","This time you finish reading before you start writing. You barely touch the eraser."],
      ["你在题号旁画了两颗星。回头补完第一题时，第二颗星还在等你。","You put stars beside two questions. One down, one to go."],
      ["还剩十秒，你把最后一行歪歪扭扭的数字重新写清楚了。","Ten seconds left. You write the last few numbers again so the marker can read them."]
    ],
    video:[
      ["问题刚写完，你就按了暂停。","You pause as soon as the question appears."],
      ["你把进度条拖回去，又听了一遍这句话。","You rewind to hear the question again."],
      ["画面停在黑板上，你把问题念了出来。","You pause and read the question aloud."],
      ["你把刚才那十秒重放了一遍。","You replay the last ten seconds."],
      ["关掉录播，你凭记忆写下刚才那一步。","You close the video and write out the step from memory."],
      ["把录播放慢，你看清了黑板角落里的一行字。","At half speed you can just read the line in the corner."],
      ["老师让大家暂停试一试。等你再点播放时，纸上已经写了半页。","The teacher asks you to try it. By the time you press play again, you’ve filled half a page."],
      ["你记下最难懂的那一分钟，下次点开就能从这里看。","You note the time on the video so you can go straight back to the tricky bit."],
      ["屏幕上的答案刚露出一角，你用手挡住它，先把最后一步写完。","The answer starts to appear. You cover it with your hand and finish the last step."],
      ["同一段录播看了两遍。第一遍你跟着抄，第二遍只听，自己往下写。","You copy the steps on the first viewing. On the second, you listen and work them out yourself."],
      ["你关掉声音，猜老师下一笔会写什么。按下播放，猜中了半句。","You mute the video and guess what comes next. Half a sentence, word for word."],
      ["直到画面切到下一页，你才发现一直攥着的笔还没摘帽。","The slide changes. You realise the pen in your hand still has its cap on."]
    ],
    online:[
      ["直播小班的白板上跳出一道问题。","A question pops up on the shared whiteboard."],
      ["轮到你开麦，老师又把问题念了一遍。","You unmute. The teacher repeats the question."],
      ["讨论区有人追问了一句。","A classmate asks a follow-up question in the chat."],
      ["小班里有人把刚才那一步说得很清楚。","A classmate sums up that step in a few words."],
      ["你打开麦克风，讲了讲自己的发现。","You unmute and explain what you noticed."],
      ["直播结束时，白板上还留着一句话。","The teacher leaves one line on the board as class ends."],
      ["你在聊天框里打好答案，有人比你早发了一秒。你又补上一句理由。","A classmate posts the same answer a second before you do. You add the reasoning."],
      ["线上小组轮流讲题，刚好轮到你接着上一位同学往下说。","It’s your turn. You pick up the solution where your classmate left off."],
      ["你刚把草稿举到摄像头前，就听见一片笑声。纸拿反了。","You hold your work up to the camera. Everyone laughs. It’s upside down."],
      ["老师把白板分成两半，你和另一位同学一人写一种办法。","You split the whiteboard with a classmate and try different approaches side by side."],
      ["直播快结束时，你举起小手图标，问清了开头那句一直没听懂的话。","You click “Raise hand” and finally ask about the first line."],
      ["你讲了半天，大家只听见笔划过纸的声音。把耳机扶正，再来一遍。","All anyone can hear is your pencil scratching. You adjust your headset and try again."]
    ],
    letter:[
      ["作业发回来了，页边多了一道小问题。","Your work comes back with a question in the margin."],
      ["老师在最后一行下面又问了一句。","Your teacher adds a question below your last line."],
      ["批注里有一道留给你自己试的小题。","There’s a question for you at the end of the comments."],
      ["顺着批注的箭头，你把这一步写完整了。","You follow the arrow in the margin and fill in the gap."],
      ["老师在这一句下面画了两道线。","Your teacher has underlined one sentence twice."],
      ["改完作业，你把最有用的那句话留在页边。","You jot a reminder beside the corrected solution."],
      ["批注只写了“为什么”。你把前后两行分开，在中间补上了一句话。","One word in the margin. “Why?” You squeeze an explanation between two lines."],
      ["老师把两个相同的答案圈起来。你重新读题，划去了重复的那一个。","Two identical answers are circled. You reread the question and cross out the duplicate."],
      ["作业末尾有一颗小星星。顺着箭头往回看，老师喜欢的是你自己画的那张图。","A star in the margin points back to your sketch. Your teacher liked that bit."],
      ["你把旧解答和改过的那份并排放着。这次，每个数是从哪儿来的都写清了。","You put both drafts side by side. This time every number is accounted for."],
      ["老师圈出了一个写得太像六的零。你认认真真把整行数字重写了一遍。","Your teacher circles a zero that looks like a six. You rewrite the line carefully."],
      ["一句批注让你回头看了两遍。题目问的是“一共多少”，你只算了一半。","A comment makes you look twice. The question asks for the total, and you’ve only counted half."]
    ],
    coach:[
      ["{coach}把刚才的题改了一点，等你开口。","{coach} changes one detail and waits for your answer."],
      ["{coach}把草稿推到你面前，轻声问了一句。","{coach} slides the paper back and asks a question."],
      ["这次一对一，{coach}只在纸上留了一问。","{coach} writes down a single question."],
      ["{coach}停下笔，让你把刚才那一步再说一遍。","{coach} asks you to explain the step again."],
      ["你把刚才的发现讲给{coach}听。","You tell {coach} what you noticed."],
      ["{coach}点点头，在你刚写的一行旁边画了颗星。","{coach} nods and gives the line a star."],
      ["你刚想翻答案，{coach}把空白纸递了过来。“先把你知道的画给我看。”","You reach for the answer. {coach} hands you a blank page. “Show me what you know.”"],
      ["{coach}故意把两个数写反了。你一指出来，老师就笑着把笔交给了你。","{coach} swaps two numbers on purpose. You catch it and get a smile and the pen."],
      ["讲到一半，{coach}换到你的位置坐下。这一回，轮到你来讲。","Halfway through the lesson, {coach} takes your seat. Your turn to teach."],
      ["{coach}没有打断你。说着说着，你自己停下来，把开头那句话改了。","{coach} waits. Before you finish explaining, you go back and correct the first line."],
      ["你试了两种办法，{coach}把它们共同用到的那一步画进同一个框里。","You try two approaches. {coach} boxes the step they have in common."],
      ["临下课，{coach}把题里一个数字改了。你发现前面三行还可以照用。","Just before the lesson ends, {coach} changes one number. Your first three lines still work."]
    ],
    new:[
      ["你把练习本递给{friend}，试着问了一句。","You show {friend} your notebook and ask a question."],
      ["{rival}给你看一道题，问你愿不愿意一起试。","{rival} brings a problem for the two of you to try."],
      ["你和{friend}各出一问，先看这一道。","You and {friend} each bring a question. This one goes first."],
      ["你把这一行读给{friend}听，等对方点头。","You read a line to {friend} and wait for a nod."],
      ["和{rival}对过草稿后，你多记了一句话。","You add a note after comparing drafts with {rival}."],
      ["{friend}换了个说法，这次你听懂了。","{friend} puts it another way. This time it makes sense."],
      ["两个人都不太好意思开口。你把最没把握的一行指给{friend}看，话就多了起来。","You’re both quiet until you show {friend} the line you’re least sure of."],
      ["你和{rival}都写出了答案。翻过纸一看，原来两个人绕了同一个弯。","You and {rival} compare notes. You both took the same detour."],
      ["{friend}把草稿上的问号指给你看。你读了两遍才明白，那里确实少了一步。","{friend} points to a question mark. You read the line twice before you spot the gap."],
      ["你们约好一人只提一个问题。{rival}想了想，先问你第一行为什么这么写。","One question each. {rival} wants to know why you started that way."],
      ["你把写得最工整的一页给{friend}看，没想到对方更想看背面的草稿。","You show {friend} your neatest page. It’s the rough work on the back that catches their eye."],
      ["{rival}念题，你把每个条件写在纸上。读到最后，你们发现漏了一个小词。","{rival} reads the problem while you write down the clues. You catch a missing word."]
    ],
    ready:[
      ["{friend}给你留了个问号，你们从这里讲起。","You start at the question mark {friend} left in the margin."],
      ["这回换{rival}坐在旁边出题。","It’s {rival}’s turn to ask."],
      ["你和{friend}交换草稿，各自补上一问。","You and {friend} swap drafts and add a question each."],
      ["你刚说完前半句，{friend}就把后半句补齐了。","You start the sentence. {friend} finishes it."],
      ["{rival}拍了拍这页纸，让你把这一句留下。","{rival} taps the page. This is the line to keep."],
      ["你们对完两份草稿，{friend}把相同的一步圈了出来。","{friend} circles the step that shows up in both drafts."],
      ["你和{friend}各自把最难讲的地方说了一遍，最后选了短一点的说法。","You and {friend} each explain the tricky part. The shorter version goes into your notes."],
      ["{rival}把你的答案遮起来，只看前面的步骤，也算出了同一个数。","{rival} covers your answer and works through your steps. The same number comes out."],
      ["你边讲边画，{friend}一边听一边擦掉用不着的线。最后只剩三条。","As you explain your sketch, {friend} erases the lines you don’t need. Only three are left."],
      ["轮到{friend}挑错。对方第一句话就是“这一步你讲得比上次清楚”。","It’s {friend}’s turn to check. “You made that bit much clearer this time.”"],
      ["{rival}递来一支笔，指着空白处。你们上次也在这一步停了很久。","{rival} points to a gap and hands you a pen. This step took ages last time too."],
      ["你故意把最后一步留空，{friend}补上后，反过来请你讲清第一步。","You leave a gap at the end for {friend} to fill in. Now you have to explain the first line."]
    ],
    close:[
      ["你还没翻到背面，{friend}已经猜到了你的问题。","{friend} guesses your question before you turn the page."],
      ["你把最适合难住{rival}的一问留到最后。","You save a hard one for {rival}."],
      ["今天的老规矩又来了。{friend}先问，你先讲。","As usual, {friend} asks and you explain."],
      ["你画了个箭头，{friend}立刻补上这一句。","You draw an arrow. {friend} fills in the missing line."],
      ["两份草稿到了这一行，写得一模一样。","Different starts, but you both reach the same line."],
      ["你把{rival}那份草稿里的这句话抄进了自己的本子。","You copy one line from {rival}’s notes."],
      ["{friend}只在纸上点了两下，你就知道该回头看哪两个数。","{friend} taps the page twice. You know exactly which two numbers to check."],
      ["{rival}把你的解答从后往前读，刚好找到了你一直说不清的那一句。","Reading your solution backwards, {rival} spots the line you’ve struggled to explain."],
      ["你和{friend}给同一步各画一张图，叠在灯下，两张图居然对上了。","You and {friend} sketch the same step. Held to the light, the drawings line up."],
      ["这次换你当听众。{rival}刚停笔，你就把第二种开头写在了旁边。","This time you listen. As {rival} finishes, you put a different opening beside the first."],
      ["你们轮流擦掉一行，看对方还能不能接着讲。{friend}擦到了最关键的地方。","You take turns hiding a line for the other to explain. {friend} picks the crucial one."],
      ["{friend}在页角画上小旗子。你们约定过，这表示这一步值得再讲一遍。","{friend} draws a tiny flag in the corner, your signal to go over a step again."]
    ],
    max:[
      ["{friend}把你最爱追问的那句话先写好了。","{friend} has already written down the question you always ask."],
      ["一看{rival}画的星号，你就知道该问哪里。","One look at {rival}’s star and you know what to ask."],
      ["你和{friend}背对背写问题，转身一看，连问法都一样。","You and {friend} compare questions. Even the wording matches."],
      ["你们同时在同一行画了圈。","You’ve both circled the very same line."],
      ["{friend}刚说了半句，你已经写到了句号。","{friend} starts to explain. You finish the sentence."],
      ["给别人讲题前，你和{rival}又把这句话改短了一点。","You and {rival} shorten a sentence before presenting it."],
      ["你和{friend}没商量就分好了工。一个找错，一个试着说明为什么没错。","You and {friend} fall into your usual roles. One challenges a step. The other defends it."],
      ["{rival}故意留了个空。你填完才发现，那正是上次你漏写的地方。","{rival} leaves a gap for you. After filling it, you recognise the step you missed last time."],
      ["你把半张草稿交给{friend}。两人各写半页，接起来只多了一个“所以”。","You and {friend} write half a page each. When you join the halves, you spot an extra “so”."],
      ["{friend}一挑眉，你就把“很容易看出”划掉，老老实实补了两行。","{friend} raises an eyebrow. You cross out “clearly” and write two more lines."],
      ["这次你和{rival}交换办法，替对方讲题。两个人都在同一步笑了。","You and {rival} explain each other’s methods. The same step makes you both laugh."],
      ["{friend}在旧错题旁画了两颗星。你们一人讲一种办法，谁也不用看笔记。","{friend} puts two stars by an old mistake. You each explain a method from memory."]
    ]
  };
  const quiet=[
    [
      ["你把铅笔收回小盒子，和{friend}玩了几轮拍手游戏。","You put the pencils away and play a clapping game with {friend}."],
      ["纸飞机飞到了书桌底下。你钻进去捡，顺便找回了丢了好久的橡皮。","Your paper plane flies under the desk. There’s your missing eraser, too."],
      ["你翻开一本图画书，这次可以慢慢看每一页。","You open a picture book and take your time over every page."],
      ["你给书包上的小挂件系好绳子，跑去和{rival}玩捉迷藏。","You fix the charm on your bag and run off to play hide-and-seek with {rival}."],
      ["你趴在桌上眯了一会儿，醒来时脸颊上印着一道袖口的纹路。","You doze off at your desk and wake up with the pattern of your cuff on your cheek."],
      ["你用彩笔给练习本画了个新封面，最中间留给一只大猫。","You draw a new cover for your notebook. A big cat goes right in the middle."]
    ],
    [
      ["你把桌上的纸分成两摞，空出一大片地方，刚好够拼完那幅拼图。","You stack your papers in two piles. Just enough room to finish the jigsaw."],
      ["你和{friend}绕着操场慢慢走了一圈，谁都没提作业。","You and {friend} take a slow walk round the field. Neither of you mentions homework."],
      ["书桌收拾干净了，你终于找到夹在两本书中间的漫画。","Tidying your desk, you find a comic wedged between two books."],
      ["你把书签夹好，去帮忙洗水果。回来的时候，桌上已经多了一小盘。","You help wash the fruit. By the time you’re back, there’s a plateful on your desk."],
      ["你和{rival}交换了两张贴纸，把它们贴在了水壶上。","You and {rival} trade stickers and put them on your water bottles."],
      ["你打了个长长的哈欠。今天早点睡，明天再翻这一页。","You yawn. An early night sounds good. This page can wait."]
    ],
    [
      ["你把闹钟拨晚了一点，拿起压在练习册底下的小说。","You set your alarm a little later and rescue a novel from under the workbooks."],
      ["这次散步，{friend}只讲了最近看的那场球。你听得连路口都走过了。","You’re so caught up in {friend}’s story about the match that you walk past your street."],
      ["你把书包腾空，一张很久以前的电影票从侧袋里滑了出来。","You empty your bag. An old cinema ticket slips out of the side pocket."],
      ["你和{rival}打了一阵乒乓球，最后一局都忘了记分。","You and {rival} play table tennis. By the last game, neither of you is keeping score."],
      ["笔帽扣上，你把桌灯关掉，去客厅和家里人聊了一会儿。","You cap your pen, switch off the lamp and join your family for a chat."],
      ["你给绿植浇了水，把空花盆里冒出来的一棵小苗拍给{friend}看。","You water the plants and send {friend} a photo of a tiny shoot in an old pot."]
    ],
    [
      ["你关掉练习计时器，给{friend}回了那条拖了两天的消息。","You put the timer away and finally reply to the message {friend} sent two days ago."],
      ["难得一次，回家路上你把耳机摘了，慢慢听着街上的声音。","You take off your headphones and listen to the sounds of the street all the way home."],
      ["你把书桌清出来，摊开一张纸。今天只画画，不画辅助线。","You clear your desk and start a sketch. No construction lines today."],
      ["你和{rival}在便利店门口分了一袋饼干，聊到店员换班。","You and {rival} share biscuits outside a shop and chat until the next shift comes on."],
      ["你把第二天要用的东西放进书包，在纸条上写下“睡醒再看”。","You pack your bag for tomorrow and leave yourself a note. “Look again in the morning.”"],
      ["你给自己留了一个没有倒计时的下午。那本读了一半的书终于翻到了结尾。","An afternoon with no ticking clock gives you time to finish the book you put aside."]
    ]
  ];
  const desk=[
    [
      ["你用两只手把桌上的珠子分开，合起来又数一遍。小纸条上记了三种分法。","You count the beads again. Your slip of paper shows three ways to split them into two groups."],
      ["你教毛绒玩具做刚才那道题。讲到一半，你自己把放错的两张卡换了回来。","You explain it to a soft toy. Halfway through, you swap two misplaced cards back."],
      ["计时器一响你就停了笔。翻开答案一看，前面画的小圆点一个也没数错。","You stop at the beep. When you check the little dots on your page, the count is right."],
      ["你给自己一首儿歌的时间，唱到最后一句，三张小卡片都填好了。","Can you beat a nursery rhyme? By the last line you’ve filled in all three cards."]
    ],
    [
      ["原题里的数太大，你先换成十以内的数，画在格纸上试了一遍。","The numbers look huge. You try it on squared paper with numbers smaller than ten."],
      ["你把“比原来多三份”和“一共有三份”各画成一排格子，一看就明白了。","You draw boxes for “three more” and “three in all”. The difference is easy to see."],
      ["你在题号旁写下用时。最慢的一道题，竟然是因为反复数了三遍。","Your timings tell the story. The slowest question was the one you counted three times."],
      ["计时开始，你先把题目问的东西圈出来。这回没有把“相差多少”看成“一共多少”。","You circle what the question asks for. This time you remember to find the difference."]
    ],
    [
      ["你把一个条件从题目里划掉，再试着举反例。刚才看着多余的那行，还真得留着。","You leave out one condition and find a counterexample. The condition stays."],
      ["你把草稿里每个“所以”都换成“为什么”，第二处果然还得多写一行。","You replace every “therefore” with “why?” The second one needs another line."],
      ["你在最后三分钟专查边界。那道题恰好还允许两个数相等。","You save three minutes to check the tricky cases. On one problem the numbers can be equal."],
      ["你把计时卷翻到背面，先写下没做完那题要接着想的地方。","On the back of the timed paper, you jot down where to pick up the unfinished problem."]
    ],
    [
      ["你把今天最顺手的那一步单独写成引理。去掉题目里的数字，还得多加一个条件。","You turn a step into a lemma. Without the specific numbers, it needs one more condition."],
      ["证明写完，你另起一页，只列每段用了哪些条件。第三段绕回了还没证的结论。","You list what each paragraph assumes. The third takes for granted what you’re trying to prove."],
      ["离停笔还有三分钟，你放下最后一道新题，把前面用到的引理补证完。","Three minutes left. You set the last problem aside to prove the lemma you used earlier."],
      ["交模拟卷前，你把分类讨论的小标题顺着读了一遍，补上交界处的等号。","You check the cases on your mock paper and spot where an equals sign is missing."]
    ]
  ];
  const actions=['study','peer','mock','rest','video','online','letter','coach'];
  const names={friend:['朋友','your friend'],rival:['同桌','your classmate'],coach:['老师','your tutor']};
  function local(p,source,key){
    return source.replace(/\{(friend|rival|coach)\}/g,(_,role,index)=>{
      const name=p[role]?.[key];
      if(name)return name;
      const simple=names[role][key==='en'?1:0];
      return key==='en'&&!index?simple[0].toUpperCase()+simple.slice(1):simple;
    })
  }
  function choose(p,action){
    const actionIndex=actions.indexOf(action);
    if(actionIndex<0)throw new RangeError('Unknown training action');
    const grade=Math.max(1,Math.min(12,p.grade||1)),band=Math.floor((grade-1)/3);
    const subject=Object.hasOwn(topics[band],p.subject)?p.subject:'A';
    const sid=p.sid>>>0;
    // The caller has already spent the slot, so left runs from 1 to 0.
    // An unchanged subject and rapport band get 24 different active scenes
    // across each three-grade span. A language change cannot advance the cycle.
    const turn=8*(grade-1)+2*((p.term||1)-1)+1-(p.left??1);
    const salt=sid+Math.floor(sid/29)+Math.floor(sid/683);
    const seat=(turn+salt+actionIndex*5+'AGNC'.indexOf(subject)*5+24)%24;
    const round=Math.floor(seat/8),slot=seat%8;
    let words;
    if(action==='rest'){
      words=quiet[band][(turn+salt+6)%6];
    }else{
      const rapport=p.bond||0;
      const voice=action==='peer'?(rapport>=100?'max':rapport>=70?'close':rapport>=32?'ready':'new'):action;
      const lines=voices[voice];
      if(slot===2||slot===6){
        const n=2*round+(slot===6?1:0);
        const localPage=round===(band+sid)%3&&(action==='study'||action==='mock');
        words=localPage?desk[band][n%2+(action==='mock'?2:0)]:lines[n+6];
      }else{
        const ask=slot===0||slot===3||slot===5;
        const col=[0,0,0,1,1,2,0,2][slot],start=ask?0:3;
        const text=topics[band][subject][start+(col+round+Math.floor(salt/19)+actionIndex)%3];
        const lead=lines[start+(col+2*round+Math.floor(salt/53))%3];
        words=ask?[lead[0]+'“'+text[0]+'”',lead[1]+' “'+text[1]+'”']:[lead[0]+text[0],lead[1]+' '+text[1]];
      }
    }
    return {zh:local(p,words[0],'zh'),en:local(p,words[1],'en')};
  }
  return Object.freeze({choose});
})();

