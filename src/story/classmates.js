/* One optional, ungraded meeting per term. Only fictional classmates. */
const Classmates=(()=>{
 const id=(p,n)=>n===1?p.rival:p.friend;
 const who=(p,n)=>n===1?'rival':'peer';
 const name=(p,n)=>L(id(p,n));
 const d=(zh,en)=>({zh,en});
 const canMeet=p=>p&&!p.lab&&p.phase==='plan'&&!p.pending;
 const stamp=(p,k)=>p.stats?.[k]||0;
 const step=p=>4*(p.grade-1)+p.term;
 const today=p=>'meetDay'+step(p);
 const visits=(p,n)=>stamp(p,'meetN'+n);
 const near=(p,n)=>stamp(p,'meetHeart'+n);
 const partner=p=>stamp(p,'meetPartner');
 const crush=p=>stamp(p,'meetCrush');
 const friendsOnly=p=>!!stamp(p,'friendsOnly');
 const separate=(p,n)=>!!stamp(p,'meetFriends'+n);
 const chosen=(p,n)=>stamp(p,'meetWay'+n);
 const called=(p,n)=>stamp(p,'meetReply'+n);
 const icon='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 5h20v14H2zM2 5l10 8L22 5"/></svg>';
 const page=(place,zh,en,a,b,c,f,z,y,l,x)=>({place,line:d(zh,en),options:[[d(a,b),d(c,f)],[d(z,y),d(l,x)]]});
 const child=[

  page('origami','我们各折一只纸船，看看能不能装下一样多的豆子。','Let’s each fold a paper boat. Do you think they’ll hold the same number of beans?',
   '交换纸船来试','Swap boats and test them','两只小船都沉了。你们笑了半天，约好明天换张厚纸。','Both boats sink. You laugh and agree to try thicker paper tomorrow.',
   '先折一只给你看','Show your friend how to fold a boat','两道折痕没对齐。你们重新压了压，船底平了。','Two folds don’t line up. You smooth them out together until the bottom of the boat lies flat.'),
  page('library','架子上就剩这一本谜题书了。咱们怎么办？','There’s just one puzzle book left on the shelf. What should we do?',
   '约好一人借一周','Take turns, one week each','轮到你借时，书里夹着一张便签，上面写着同学最喜欢的三道谜题的页码。','When it’s your turn, a note inside lists the page numbers of your classmate’s three favorite puzzles.',
   '坐在窗边一起看','Read together by the window','你们约定，谁先想出来，谁就先捂住嘴。','You agree that whoever solves a puzzle first has to keep the answer a secret.'),
  page('quiet','我画了四条路，哪条能回到起点？','I drew four paths on this map. Which one takes us back to the start?',
   '当一回领路人','Lead the way','你们拿两个小石子当路标，把漏掉的弯也画上了。','You use two pebbles as markers and draw in a turn you missed.',
   '让同学先带路','Let your classmate lead','一路走到树下，你们才发现把地图拿反了。','You get all the way to the tree before you notice the map is upside down.'),
  page('class','我想给社团出一道摆积木的题。你能帮我看看，答案会不会有两个？','I’m making a puzzle with blocks for the club. Could you check whether there’s more than one answer?',
   '试一个最小的例子','Try the smallest example','只用三块积木就能摆出两种样子。你们商量着添了一条规则。','You find two ways to arrange just three blocks, so you add a rule together.',
   '轮流当出题人','Take turns making puzzles','有个词你们理解得不一样。重写以后，答案就对上了。','One word means different things to each of you. You rewrite the clue and get the same answer.'),
  page('teamwork','我在讲台前一紧张就忘词。你能坐第一排吗？','I get so nervous at the board that I forget what to say. Will you sit in the front row?',
   '约定一个提醒的手势','Agree on a quiet signal','讲到最后，你们都没用上那个手势。','Your classmate finishes the whole talk without needing the signal.',
   '先只讲给我听','Offer to listen to a practice run','第一遍卡在开头，第二遍已经能一口气讲完了。','Your classmate gets stuck at the start. On the second try, the whole talk comes out in one go.'),
  page('festival','班里要办数学展，咱们做点什么好呢？','What should we make for our class math fair?',
   '画一张迷宫','Draw a maze','你们在出口旁署了两个名字。','You both sign your names beside the exit.',
   '做一盒拼图','Make a jigsaw puzzle','最后一块一直找不到，原来贴在了盒盖背面。','You hunt for the last piece and finally find it stuck under the lid.')
 ];
 const older=[
  page('sunset','放学后我想多留十分钟，试试这道几何题。你一起来吗？','I’m staying ten minutes after school to try this geometry problem. Want to join me?',
   '并排坐下，各自想一遍','Sit side by side and work independently','十分钟到了。你们把草稿纸放在一起，发现画的是同一条线。','Ten minutes later you compare sketches. You’ve drawn exactly the same line.',
   '从两种不同的开头试起','Try two different starting points','你们各写三行，把纸换过来，接着对方的思路往下走。','You each write three lines, swap papers and pick up where the other left off.'),
  page('bus','这道题我还差一步。坐车的时候，脑子里全是它。','I’m one step away from solving this problem. I can’t stop thinking about it on the bus.',
   '先听听卡在哪儿','Ask where they got stuck','讲到一半，对方停下来，翻出铅笔改了一个符号。','Halfway through the explanation, your classmate pauses, digs out a pencil and changes one sign.',
   '提议今天先聊别的','Suggest a change of subject','聊着聊着，你们才知道彼此都爱坐靠窗的位置。','You discover you both like the window seat.'),
  page('library','我想找一本已经绝版的题集。这周愿意陪我去找找吗？','There’s an out-of-print problem book I’d love to find. Want to help me look this week?',
   '先查馆藏目录','Check the catalog','你们把索书号抄在借书单背面，顺着书架上的号码找过去。','You jot the call number on the back of a library slip and follow the numbers along the shelves.',
   '去翻翻社团的旧书箱','Look through the club’s box of old books','书没找到，倒是翻出一摞学长学姐写的解题札记。','You don’t find the book, but you do find a stack of handwritten solutions from former club members.'),
  page('quiet','这一步我没听懂。刚才教室里人太多，我没好意思问。','I couldn’t follow this step. I was too shy to ask in front of the whole class.',
   '把这一步单独写下来','Write that one step out','你们把“显然”划掉，补上了两行推理。','You cross out “obviously” and replace it with two lines of reasoning.',
   '一起回去问教练','Ask the coach together','教练举了个反例。你们这才明白，那个条件为什么不能省。','The coach gives a counterexample. Now you both see why that missing condition matters.'),
  page('online','我找到一节免费的网课，今晚只能听前半节。你愿意一起听，帮我记几笔吗？','I found a free online lesson. I can only stay for the first half tonight. Would you join me and take a few notes?',
   '留下缺席那半段的提纲','Outline the half they’ll miss','第二天，同学把提纲还给你，背面写着一个更短的证明。','The next day your classmate returns your notes with a shorter proof on the back.',
   '改约十分钟，互相讲一次','Set aside ten minutes to teach each other','你讲后半段，搭档补了前半段里你漏掉的条件。','You explain the second half. Your classmate points out a condition you missed in the first.'),
  page('class','黑板上这道不等式，你想再核一遍，还是先回家？','Want to check the inequality on the board one more time, or head home?',
   '只检查等号条件','Just check when equality holds','你们放下板擦，在黑板一角补了个能取到等号的例子。','You put down the eraser. In one corner of the board you add an example where equality holds.',
   '说好明早再对','Agree to compare notes tomorrow morning','你们把两张没写完的纸夹进同一本书，留了两支铅笔。','You tuck the unfinished pages into the same book and leave two pencils beside it.'),
  page('exams','一想到考试，我就有点紧张。想找个安静的地方坐一会儿。','Just thinking about contests makes me nervous. I’d like to sit somewhere quiet for a bit.',
   '让对方安静一会儿','Give them some space','你坐到旁边的空桌前。过了一会儿，对方端了两杯温水过来。','You sit at the next table. A little later your classmate brings over two cups of warm water.',
   '问对方想不想一起散步','Ask if they’d like to take a walk','你们绕着操场走了一圈，一道题也没聊。','You walk a lap around the track without saying a word about math.'),
  page('teamwork','你看，这两份练习上，同一行都被圈了出来。你觉得这里容易漏掉什么？','The same line is circled on both practice sheets. What’s easy to miss here?',
   '给对方写一句提醒','Write each other a reminder','两个人写的都是“先看清范围”。','Both notes say, “Check which values are allowed first.”',
   '约好下次互当阅卷人','Agree to mark each other’s next drafts','你们定了一条规矩，每个问号旁边都要写清具体理由。','You agree to write a reason beside every question mark.'),
  page('camp','咱们搭档练题吧。要是有个集训营只收我们中的一个，你还愿意一起练吗？','Want to be practice partners? If only one of us got a place at a math camp, would we still work together?',
   '约好拿到资料就分享','Agree to share any study notes','你们在笔记本最后一页留了一块空白，等着写下次的新方法。','You leave room on the last page for the next trick either of you learns.',
   '想赢，也想继续做搭档','Say you want to win and stay partners','你们聊了很久。临走前，一起定好下周练题的时间。','You talk it over for a while. Before you leave, you set a time to practice together next week.'),
  page('leaving','如果有一天我们住在不同的城市，我能给你寄题目吗？','If we end up in different cities, can I still send you problems?',
   '约定每个月一题','Agree to send one problem a month','你们把第一道题写在了信封的背面。','You write the first problem on the back of an envelope.',
   '把旧草稿换给对方做纪念','Swap old drafts as keepsakes','你们轮流讲起纸上那些歪歪扭扭的箭头各是什么意思。','You take turns explaining what all the crooked arrows on your drafts mean.')
 ];
 const together=[
  page('library','窗边正好有两个空位。我们一人挑一道喜欢的题吧。','There are two seats free by the window. Shall we each pick a favorite problem?',
   '交换写满批注的书','Swap books full of notes','你翻到一张书签，上面的小字写着“这一页想和你一起看”。','A tiny note on the bookmark reads, “I’d love to read this page with you.”',
   '各写一页，再合订','Write a page each and bind them together','封面上排着两个名字，装订线有些歪。','Both names are on the cover. The binding is a little crooked.'),
  page('quiet','有时候我只想和你待一会儿，今天可以不讲题吗？','Sometimes I just want to sit here with you. Can we take a break from math?',
   '去操场看台坐坐','Sit in the stands','你们坐在看台上，看跑道上的影子慢慢拉长，直到操场的灯亮起来。','You watch the shadows stretch across the track until the lights come on.',
   '去听社团的露天演出','Catch an outdoor show put on by a school club','你们坐在最后一排。散场时，两人说起的恰好是同一幕。','You sit in the back row. On the way out, you both bring up the very same scene.'),
  page('class','我今天想自己做完这页，不太想一起对答案。','I’d like to finish this page on my own today. Can we skip comparing answers?',
   '点点头，把笔记本收起来','Nod and put away your notebook','这节自习，你们各自做题。放学时，两人在教室门口碰了面。','You each work on your own during study hall and meet at the classroom door afterward.',
   '留下明天一起吃早饭的纸条','Leave a note asking them to breakfast tomorrow','纸条转回来，背面是个小小的对勾。','The note comes back with a tiny check mark.'),
  page('sunset','假如哪天只有我们中的一个通过选拔，放榜那天还一起见个面，好吗？','If only one of us gets through a selection round, could we still meet up the day the results come out?',
   '把见面时间写进日历','Put it on the calendar','你们在日历的空白处写下“放榜那天，下午五点见”。','In the margin of the calendar you write, “Results day, five o’clock.”',
   '给彼此写一封赛后再拆的信','Write letters to open after the contest','你们约好等比赛结束再拆，把两封信收进各自的书包。','You tuck the letters into your bags and agree to wait until the contest is over to open them.')
 ];

 child.push(
  page('class','这盒粉笔有两种颜色。能把我的花样接下去吗？','I’ve got two colors of chalk. Can you keep my pattern going?',
    '向右接着画','Continue to the right','两种颜色一直排到了黑板边上。','The two colors run all the way to the edge of the board.',
    '从左边倒着画','Extend the pattern to the left','你们一看，最左边还能添上一格，花样也对得上。','There’s room for one more square on the left, and it fits the pattern.'),
  page('quiet','听说对着那面墙拍手，能听见回声。试试吗？','I hear that wall makes a good echo. Want to try it?',
    '一起拍两下手','Clap twice together','你们试着听出哪一声是回声。','You listen closely. Which clap was the echo?',
    '猜猜哪里听得清','Guess where the echo will be clearest','你们换了几个地方，最后用粉笔圈出了听得最清楚的位置。','You try a few spots and draw a chalk circle around the best one.'),
  page('teamwork','我的橡皮滚到桌子底下了。怎么让它乖乖待在桌上呢？','My eraser rolled under the desk. How can I get it to stay put?',
    '折个小纸盒','Fold a little paper box','四个角掖好，橡皮有了自己的小窝。','Four folded corners give the eraser a home.',
    '垫张三角纸片','Fold a paper triangle into a wedge','小纸楔挡住了橡皮。你也给自己的桌角折了一块。','The wedge stops the eraser. You fold one for your desk too.'),
  page('sunset','再过一会儿，地上的影子还这么长吗？','Will that shadow still be this long in a little while?',
    '标出影子的尽头','Mark the tip of the shadow','影子慢慢越过了刚才的记号。','The shadow slowly stretches past your mark.',
    '用两支笔做试验','Try it with two pencils','一支笔倾斜了一点，影子也跟着变了。','You tilt one pencil a little. Its shadow changes too.'),

  page('library','我找不到书签了。只记得夹书签的那一页有只蝴蝶。','I can’t find my bookmark. All I remember is a butterfly on the page where I left it.',
    '去找昆虫那一排','Check the shelf of insect books','你翻到一只蓝蝴蝶。旁边夹着的却是另一位同学的借书单。','You find a blue butterfly, but the slip beside it belongs to another reader.',
    '想想有没有对称的图','Look for a picture with matching halves','你们翻开一本剪纸书。对称的蝴蝶翅膀旁，书签露出了一角。','You open a book about paper cutting. A corner of the bookmark peeks out beside two matching butterfly wings.'),
  page('festival','社团的摊位还没名字。摊上只有一把尺子和一包糖。','Our booth at the fair needs a name. All we’ve got is a ruler and a bag of candy.',
    '叫“猜猜有多长”','Call it “Guess the Length”','排在第一位的小朋友量起了自己的鞋带。','The first visitor starts measuring a shoelace.',
    '叫“糖果排排站”','Call it “Candy Parade”','你们商量了好久，到底应该按颜色还是按大小排。','You spend ages deciding whether to line up the candy by color or by size.'),
  page('origami','这张纸折了好几折。剪掉一个角，打开会有几个洞呢？','I’ve folded this paper a few times. If I snip off a corner, how many holes will I see when I open it up?',
    '先点上一个小圆点','Put a dot on the corner first','你们在标好的角上剪了一刀。展开一看，纸边上多了个缺口，中间没有洞。','You snip off the marked corner and unfold the paper. There’s a notch at the edge and no hole in the middle.',
    '我再折一次给你剪','Fold it again and let your friend cut','你又折了一次，同学在两道折痕相交的角上剪了一刀。纸一展开，阳光就从小洞里洒到了桌上。','You make another fold. Your friend snips the corner where two folds meet. When you open the paper, little spots of sunlight fall on the desk.'),
  page('class','我想把今天的日期编成一道算式。','I want to turn the numbers in today’s date into a math puzzle.',
    '我来写数字，你填符号','Write the numbers and let your friend fill in the signs','算了三遍，你们才发现有个数字抄错了。','After three tries you realize you copied one number wrong.',
    '给明天留一道','Leave a puzzle for tomorrow','第二天一早，黑板上已经有人写出了两种填法。','By morning, someone has put two ways to fill in the signs on the board.'),
  page('outdoor','看那条小路，方砖中间夹着几块不一样的。','Look at the path. A few of those square tiles look different.',
    '只踩深色的','Step only on dark tiles','你们走到一半，前面突然全是浅色砖。','Halfway down the path, you run out of dark tiles.',
    '把花样记在本子上','Sketch the pattern','回头对照时，有一块你俩都画反了。','When you look back, you see you both drew the same tile the wrong way around.'),
  page('bus','我总觉得回去比来的时候快。你也觉得吗？','The ride home always feels shorter than the ride to school. Does it feel that way to you?',
    '一人记一趟时间','Time one trip each','你们在红灯前差点按停了表。两趟都记完，时间只差两分钟。','You almost stop the timer at a red light. When you compare the two trips, they’re just two minutes apart.',
    '给每一站起个绰号','Give the stops nicknames','“大树站”的下一站是“两棵大树站”。','After Big Tree comes Two Big Trees.'),
  page('quiet','老师让我们一人带一片形状特别的叶子。','Our teacher wants us each to bring in a leaf with an unusual shape.',
    '找一片边上有锯齿的','Look for a leaf with a sawtooth edge','你们把叶子夹进本子。再打开时，纸上留下了一条浅绿的边。','You press the leaf in a notebook. When you open it again, there’s a pale green outline on the page.',
    '捡两片最像的','Find a matching pair','两片叶子叠起来，叶脉却各走各的。','The leaves line up, but their veins run in different directions.'),
  page('teamwork','这里有一堆积木。你摆好以后，能只用手势告诉我用了几块吗？','Here’s a pile of blocks. Can you build something and tell me how many blocks you used with just your hands?',
    '给每种手势约个数','Pick a number for each hand sign','刚学会这几个手势，你们就用它们问起对方带了几块饼干。','Soon you’re using the signs to ask how many cookies each of you brought.',
    '一只手表示一排','Use one hand for each row','你两只手都用上了。摆到第三排，同学笑着伸手来帮忙。','Both your hands are busy. When you get to the third row, your classmate laughs and lends a hand.'),
  page('online','屏幕上有两张找不同的图，你能看清吗？','Can you see the two pictures in this spot-the-difference puzzle on the screen?',
    '一人只看半张','Take one half of the puzzle each','正中间有一处不同，谁也没发现。','You both miss a difference right in the middle.',
    '先把画面放大','Zoom in','小猫爪子下多了一枚不起眼的纽扣。','There’s an extra button under the kitten’s paw.'),
  page('class','教室后面的时钟停了。下一次铃响时，分针该在哪儿？','The clock at the back of the room has stopped. Where should the minute hand be when the bell rings?',
    '画一只纸钟试试','Draw a clock on paper','你们把指针用一枚纸扣固定好，轮流拨给对方猜。','You attach the hands with a paper fastener and take turns setting the clock for the other person to read.',
    '等铃响再看我的表','Wait for the bell and check your watch','铃刚响，两个脑袋便凑到了一只小小的表盘前。','The bell rings and you both lean over the tiny watch face.'),
  page('library','我读题的时候老是跳过一行。','I keep skipping a line when I read this problem.',
    '用书签遮住下面的字','Cover the lines below with a bookmark','你们在书签边上画了一个向下的小箭头。','You draw a little down arrow on the edge of the bookmark.',
    '我们一人念一句','Take turns reading a sentence each','念到最后那句问话时，两个人居然一起开了口。','When you get to the last question, you both start reading at once.'),
  page('festival','班里拍大合照，怎么让后面的同学也露出脸？','How can we make sure we can see everyone in the back row of our class photo?',
    '拿棋子摆两排试试','Try it with two rows of game pieces','后排错开半格，前排的缝里就露出一个个小圆点。','You shift the back row half a space. Little circles peek through the gaps in the front row.',
    '请大家从后面看镜头','Ask everyone in back if they can see the camera','有个人一直看不到镜头。原来你们举的牌子太高了。','One person can’t see the camera. You’re holding the sign too high.'),
  page('sunset','校门口那盏灯亮了。下一盏会是哪一盏？','The light at the school gate just came on. Which one will be next?',
    '猜远处那盏','Guess the one in the distance','远处那盏还没亮，一排小灯先一起亮了。','A whole string of little lights comes on before that one does.',
    '从近到远数一遍','Count from the nearest light to the farthest','最小的一盏藏在树后。你们走过拐角才看见。','The smallest light is hidden behind a tree. You spot it as you turn the corner.'),
  page('exams','这道积木题我想到了两种做法。你想先听长的还是短的？','I found two ways to solve this puzzle with blocks. Want to hear the long one or the short one first?',
    '先讲长的','Start with the long one','你们一边讲一边摆积木，最后拼出了一座小桥。','You arrange the blocks as you talk. By the end you’ve built a little bridge.',
    '我猜短的只用一句话','Bet the short one fits in a single sentence','讲完只用了一句。为了让你听懂，后面又补了三句。','The short way takes one sentence. Then it takes three more to explain it.')
 );

 older.push(
  page('outdoor','田径队在练接力。我们社团要不要也试一次？','The track team is practicing for a relay. What if our math club tried one too?',
    '每个人只写一步证明','Have each runner write one step of a proof','第三个人只写了一句“由上一步”。交棒的时候，大家都笑了。','The third runner writes, “This follows from the previous step.” Everyone laughs at the handoff.',
    '拿一道题出三道变式','Turn one problem into three variations','最末一棒把所有条件又改回了原题。','The last runner changes every condition back to the original one.'),
  page('quiet','我在想，喜欢数学竞赛，到底是喜欢什么呢？','I’ve been wondering. What is it we like so much about math contests?',
    '讲讲你第一次自己证出一道题','Tell them about your first proof','你在纸上画了两排一样多的小方格，讲起总数为什么一定是偶数。同学在这段小证明旁画了颗星。','You sketch two equal rows of squares to explain why the total has to be even. Your classmate adds a star beside your first proof.',
    '说说一起放学的这段路','Talk about this walk home together','你们放慢脚步。路口的红绿灯要多久才会同时变绿？转眼又多了一道想试的题。','You slow down. How long until the lights at two crossings turn green together? Now you have another problem to try.'),
  page('library','这本书有两页印颠倒了。我还以为是自己没看懂证明。','Two pages in this book are in the wrong order. I thought I’d lost track of the proof.',
    '给图书管理员留张便签','Leave the librarian a note','再翻开书时，里面已经夹好一张写着正确页序的纸条。','The next time you open the book, a slip of paper shows the right order for the pages.',
    '从最后一行倒着读一遍','Work backward from the last line','你们用一页纸，画出了这段证明依赖的三个小结论。','Together you draw a map of the three lemmas the proof relies on.'),
  page('camp','我们来玩一场模拟团体赛吧。先给小组起个队名，限时三分钟！','Let’s try a mock team contest. We’ve got three minutes to think of a team name!',
    '就叫“待证”吧','How about “To Be Proved”?','主持人读到队名，下意识地往后翻了一页。','The announcer reads out your name and turns the page, expecting more.',
    '问问队里最安静的同学','Ask the quietest teammate','对方的本子上已经列了十几个名字，每个旁边还有队徽。','They’ve already sketched a dozen names in their notebook, each with its own emblem.'),
  page('exams','门口有人在对这张练习卷的答案。我还想自己想想。','People by the door are comparing answers to this practice paper. I’d like a bit more time to think.',
    '换一条路出去','Take another way out','走廊尽头有扇窗。站在那里，能看见校门外等人的一排伞。','Through a window at the end of the hall, you see a row of umbrellas outside the school gate.',
    '先约好晚一点再聊','Agree to talk later','晚上，你的手机亮了。屏幕上写着“现在可以聊啦，你想先说哪一题？”','That evening you get a message. “I’m ready now. Which problem should we start with?”'),
  page('online','这段网课录像到最后几分钟就没声音了。','The sound cuts out in the last few minutes of this recorded lesson.',
    '对着板书重新配音','Add your own narration to the board work','你们录了一遍再回放，连老师拿起粉笔前的那一下停顿都学得很像。','You play back your recording. You’ve even caught the little pause before the teacher picks up the chalk.',
    '把听不清的地方列出来','List the parts you couldn’t hear','你们合写了一封短短的邮件。老师回了一张清楚的手稿。','Together you write a short email. The teacher replies with a photo of a handwritten explanation.'),
  page('teamwork','我给低年级同学准备了一道题，能先讲给你听听吗？','I’ve got a problem for some younger students. Could I practice explaining it to you?',
    '假装每一步都要问为什么','Play the student who asks why at every step','讲到最后，你们决定把开头五分钟换成一个小游戏。','By the end you’ve turned the first five minutes into a game.',
    '在旁边帮忙计时','Keep an eye on the time','最久的居然是画圆。下次干脆提前备好圆片。','Drawing the circles takes the longest. You decide to bring paper circles next time.'),
  page('sunset','咱们来场小比赛怎么样？你想比速度，还是比点别的？','How about a little contest? Should we race the clock or try something else?',
    '下一场比谁找的漏洞多','See who can find more gaps in the next round','你们正要交换解答，却各自先在自己的草稿上找出了一个漏洞。','Just as you’re about to swap solutions, you each spot a gap in your own work.',
    '换一场不限时的','Try a round with no time limit','回家前，你们给同一道题起了两个完全不同的名字。','Before you head home, you’ve come up with two completely different names for the same problem.'),
  page('festival','数学展的海报还差一句话。路过的人只有三秒钟能看见。','Our math fair poster needs a line people can read in three seconds.',
    '“你能一笔画完吗？”','“Can you draw it in one stroke?”','有人站在海报前，用手指隔空画了好几遍。','A passerby traces the figure in the air several times.',
    '“这个答案错在哪儿？”','“Can you spot the mistake?”','收摊时，海报下面的便签已经贴了两层。','By closing time there are two layers of sticky notes under the poster.'),
  page('origami','把纸条粘成环，再沿着正中间剪一圈。你猜最后有几个环？','If we join the ends of a paper strip and cut all the way along the middle, how many loops do you think we’ll get?',
    '先看接头有没有拧过','Check whether the strip is twisted','纸带平平整整的。你们把接头拆开，特意拧了半圈再粘回去。','The strip lies flat. You pull the ends apart, give one end a half turn and stick them together again.',
    '做两个不一样的环比一比','Compare two different loops','你们用一条平着粘的、一条拧了半圈的试了试。剪完，桌上一边是两个环，一边是一个长环。','You try a plain loop and one with a half twist. Cutting the first gives you two loops. Cutting the second gives you one long loop.'),
  page('bus','糟了，光顾着看这道证明题，坐过站了。先记下这一步，还是先找回去的车？','Oh no, we were so busy with this proof that we missed our stop. Should we jot down this step or find a bus back first?',
    '把那一步写在车票背面','Jot down the step on the back of the ticket','等车时，你们看着车票上那一行字，一人一句把后半段证明补完了。','While you wait for the bus, the line on the ticket helps you finish the proof together.',
    '先认清回去的车站','Find the stop for the bus back first','回程你们一站不漏地数着。下车时，两个人都忘了题目问的是什么。','You count every stop on the way back. By the time you get off, neither of you remembers the question.'),
  page('class','黑板上写着“请保留”，可这道题已经被擦掉一半了。','The board says “Please leave this up,” but half the solution is already gone.',
    '我画图，你补文字','Draw the diagram while they fill in the text','两种笔迹在黑板中间接上了。有一行还想不起来，你们先画了个框。','Your notes meet in the middle of the board. You leave a box for the one line you can’t remember.',
    '先问问有没有人拍过照','Ask if there’s a photo','有人发来一张照片。最关键的那个角，刚好被前排同学的脑袋挡住了。','Someone sends a photo. A head in the front row is blocking the very angle you need.'),
  page('library','借书卡背面有四个名字，还有一串看不懂的数字。','There are four names and a string of numbers on the back of this library card. Any idea what they mean?',
    '找找对应页码','Try them as page numbers','每一页都有一道没附解答的题。你们各抄了一道。','Each page has a problem with no printed solution. You each copy one down.',
    '问问社团的老成员','Ask a longtime club member','原来是几届学生给同一本书挑的必读题。你们也添了一题。','They’re problems past club members thought everyone should try. You add one of your own.'),
  page('quiet','我这周好像一道题也没做出来。现在连本子都不太想翻开。','I haven’t solved a thing this week. I can hardly bring myself to open my notebook.',
    '今天先把本子合上','Suggest leaving the notebook closed today','你们在长椅上坐到天色暗下来。临走时，身旁的人轻轻说了声谢谢。','You sit on the bench until dusk. As you leave, you hear a quiet thank-you.',
    '翻回第一次做批注的那页','Find the first page they made notes on','当初满页的问号，现在大半已经不用问了。','Most of the questions that once filled the page have answers now.')
 );

 together.push(
  page('festival','学校的露天电影要开始了。你想坐前面还是后面？','The outdoor movie at school is about to start. Want to sit up front or in the back?',
    '坐前面，把手机调静音','Sit up front and silence your phone','散场时你们还在争论，故事里的最后一封信有没有寄出去。','On the walk out you’re still debating whether that last letter was ever sent.',
    '坐后面，带上两瓶水','Sit in the back and bring two bottles of water','片尾字幕都放完了，身边的人还在小声试着念那几个特别长的名字。','Even after the credits roll, you can hear your partner quietly trying to pronounce the longest names.'),
  page('bus','还有两站就到了。要分你一只耳机，听一会儿吗？','Two stops to go. Want one of my earbuds so we can listen together?',
    '听听最近收藏了什么','Listen to something they saved recently','耳机里传来一阵雨声。这段录音只有一分多钟。','You hear rain. The recording lasts just over a minute.',
    '想先把今天的事说完','Finish telling them about your day','车到站了。对方收起耳机，笑着说：“我们还能一起走一段，你接着讲。”','At your stop, your partner puts the earbuds away. “Keep going. We can walk together for a bit.”'),
  page('origami','我在给未来的我们做一张卡片。你想写在里面，还是画在封面上？','I’m making a card for our future selves. Want to write inside or draw on the cover?',
    '在里面写一个约定','Write a promise inside','你们在折好的卡片上标了日期，约好毕业以后一起拆。','You put the date on the card and agree to open it together after graduation.',
    '在封面画今天的天气','Draw today’s weather on the cover','一朵小云底下，挤着两个背书包的小小身影。','Two little figures with schoolbags huddle under a tiny cloud.'),
  page('online','有时候我想专心练题，可能不会马上回消息。你会介意吗？','I sometimes take a while to reply when I’m concentrating on a problem. Would that bother you?',
    '空下来再聊就好','Tell them there’s no rush to reply','晚些时候，你收到一张手绘的小地图。弯弯曲曲的箭头指向一间安静的自习室。','Later you get a hand-drawn map. A winding arrow points to a quiet study room.',
    '约个都方便的时间','Pick a time that works for both of you','日历上多了一个十分钟的小方块，名字叫“随便聊聊”。','You add ten minutes to the calendar and call it “Time to chat.”'),
  page('outdoor','今天想去哪里走走？你来挑吧。','Where should we go for a walk today? You pick.',
    '操场旁边的旧长椅','The old bench by the track','夕阳落在书包上。对方告诉你，小时候一听到跑步就紧张。','Sunlight falls across your bags. You learn that your partner used to dread running as a kid.',
    '去看社团的新海报','Go see the club’s new posters','新海报上有道没写答案的谜语。你们各猜了一个答案，谁也没说服谁。','There’s a riddle on the new poster, but no answer. You have different guesses and neither of you can convince the other.'),
  page('teamwork','训练的时候，我们要不要偶尔和别人一组？','Would you like to work with other people sometimes when we practice?',
    '这次分开，下次互相讲','Work apart this time and teach each other afterward','你们各学到一种新方法。原本说好只聊十分钟，讲完才发现过了半小时。','You each pick up a new method. What you thought would be a ten-minute chat lasts half an hour.',
    '干脆约一次四人讨论','Invite two others to join the discussion','散场后，你们一起收好椅子，约好明天留一点时间，两个人单独聊聊。','You put the chairs away together and agree to make time for a chat tomorrow, just the two of you.'),
  page('library','你这支笔写起来真顺。我记好页码了，现在还给你吗？','Your pen writes so smoothly. I’ve got the page numbers down. Want it back now?',
    '送给你了，我还有一支','Tell them to keep it since you have another','对方给两支笔配了不同颜色的笔帽，一蓝一绿。','Your partner picks a blue cap for one pen and a green one for the other.',
    '先借我写一张纸条吧','Ask to borrow it back for a quick note','你写下下次见面的时间，把纸条和笔一起递了过去。','You write down when you’ll meet next and hand over the pen with the note.'),
  page('leaving','如果以后住得很远，还能一起过周末吗？','If we ever live far apart, could we still spend time together on weekends?',
    '选一本两边都借得到的书','Choose a book you could both borrow','你们把同一页的两个句子分别抄下来，准备周末交换。','You each copy a different sentence from the same page to share over the weekend.',
    '先把这个周末留出来','Start by setting aside this weekend','这个周末的计划写了三行。更远的事，你们决定慢慢商量。','Your plans for this weekend take three lines. You decide to take your time figuring out the rest.')
 );


 const day=p=>stamp(p,today(p))>0;
 // The page numbers are durable save IDs. A classmate may remember earlier
 // meetings even after another classmate becomes the focus of the story.
 const volumes=[child,older,together];
 function remember(p,i){
    const memo=stamp(p,'meetMemo'+i);
    const volume=Math.floor(memo/100)-1,idx=Math.floor(memo%100/2)-1;
    const sheet=volumes[volume]?.[idx],j=memo%2,person=Math.floor(stamp(p,'meetDay'+i)/10);
    if(sheet&&sheet.options[j]&&(person===1||person===2))return {sheet,j,person,volume,idx};
 }
 const choiceStyles=[null,[["Q","E"],["L","QL"],["Q","E"],["Q","EL"],["Q","L"],["E","Q"],["Q","E"],["QL","E"],["EL","L"],["E","QL"],["EL","E"],["L","QL"],["QL","E"],["E","L"],["Q","QL"],["E","L"],["L","QE"],["E","Q"],["E","L"],["Q","E"],["Q","E"],["E","L"],["Q","L"],["Q","L"]],[["L","QE"],["Q","E"],["Q","L"],["E","QL"],["EL","Q"],["Q","L"],["L","E"],["Q","L"],["QL","E"],["QL","E"],["L","E"],["E","Q"]]];
 // Activity preferences are independent of button order and exam RNG.
 const taste=(p,n)=>'QEL'[(Math.floor((p.sid||0)/17)+n-1)%3];
 function preference(p,n){
   const style=taste(p,n);
   return style==='Q'?t('有时我想安静地待一会儿，哪怕只是各看各的书。','Sometimes I like sitting quietly together, even if we’re reading different books.'):
    style==='E'?t('我最喜欢两个人一起试，把不知道的事弄明白。','I like trying things together and figuring out how they work.'):
    t('我喜欢听你讲怎么想的，也想把自己的事告诉你。','I like hearing what’s on your mind and sharing what’s on mine.')
 }
 const fits=(p,n,v,i,j)=>!!choiceStyles[v]?.[i]?.[j]?.includes(taste(p,n));
 function decision(p,n){
    const memories=[];
    for(let i=step(p);i>=25&&memories.length<3;i--){
      const m=remember(p,i);
      if(m?.person===n&&m.volume===1)memories.push(m)
    }
    const matches=memories.filter(m=>fits(p,n,m.volume,m.idx,m.j)).length;
    const chances=memories.filter(m=>[0,1].some(j=>fits(p,n,m.volume,m.idx,j))).length;
    return matches>=2?'yes':chances>=2&&matches===0?'friends':'later'
 }
 function invitation(p,n){
    if(!loveable(p,n)||partner(p)||crush(p)&&crush(p)!==n||!visits(p,n)||p.grade<10||decision(p,n)!=='yes')return '';
    return `<p class="palNote">${t('“下次放学，一起多走一段路，好吗？”','“Could we walk a little farther together after school next time?”')}</p>`
 }
 function waitReply(p,n){
    const line=d('我想再想想。下次见面，先像平常那样相处吧。','I need time to think. Can we just hang out as usual next time?');
    set(p,'meetPause'+n,stamp(p,'meetPal'+n));
    log(p,n,line.zh,line.en);
    return pop(name(p,n),Theatre.duet(p,who(p,n),'quiet',true,'confide')+
      `<p class="palSpeech">${esc(L(line))}</p>`+actions(action(0,'',t('好，慢慢来','Of course. Take your time.'),'inkBtn')))
 }
 function chapter(p,n){
    const volume=p.grade<=6?0:partner(p)===n?2:1,list=volumes[volume];
    const key=['meetKid','meetPal','meetDate'][volume]+n;
    const seen=new Set();
    let last='';
    for(let i=1;i<step(p);i++){
      const m=remember(p,i);
      if(m?.volume===volume){seen.add(m.idx);last=m.sheet.place}
    }
    // Independent of exam randomness and UI language. Both partners draw from
    // the same history so switching friends cannot replay the same conversation.
    const seed=(p.sid||0)^Math.imul(37+step(p),2654435761)^Math.imul(n,175237);
    const order=shuffle(list.map((_,i)=>i),seedRand(seed));
    const fresh=order.filter(i=>!seen.has(i));
    const fitting=volume===1&&!friendsOnly(p)&&!called(p,n)&&
      (stamp(p,key)<2||crush(p)===n)?fresh.filter(i=>fits(p,n,volume,i,0)!==fits(p,n,volume,i,1)):[];
    const candidates=fitting.length?fitting:fresh;
    const i=candidates.find(i=>list[i].place!==last)??candidates[0]??order[0];
    return {sheet:list[i],key,volume,i}
 }
 function moments(p,n){
    const {volume,i}=chapter(p,n);
    return [0,1].map(j=>fits(p,n,volume,i,j))
 }
 function relationship(p,n){
    if(partner(p)===n)return t('恋人','Dating');
    if(crush(p)===n)return t('心动','A crush');
    if(separate(p,n))return t('好朋友','Good friends');
    return visits(p,n)>=2?t('熟悉的搭档','Close friends'):n===1?t('同桌','Deskmate'):t('搭档','Study partner')
 }
 function level(p,n){
    const x=near(p,n);return x>=10?t('心照不宣','In sync'):x>=6?t('互相信任','Trusting'):x>=3?t('渐渐熟悉','Getting closer'):t('刚认识','Just met')
 }
 function menu(p){
    if(!p||p.lab)return '';
    return btn('pals',icon+t('同窗','Friends')+(partner(p)||crush(p)?'<span class="tinyHeart" aria-hidden="true">♥</span>':''),'palLink')
 }
 const action=(n,k,txt,type='',off=false)=>btn('pals:'+n+':'+k,esc(txt),type,off);
 const loveable=(p,n)=>!friendsOnly(p)&&p.grade>=7&&!separate(p,n)&&(!partner(p)||partner(p)===n);
 function set(p,k,v){(p.stats??={})[k]=v}
 function log(p,who,zh,en){
    const pal=id(p,who);
    logPair(pair(`${pal.zh} · ${zh}`,`${pal.en} · ${en}`));
    refresh(false)
 }
 function picker(p){
   const open=canMeet(p)&&!day(p);
   const msg=p.phase!=='plan'?t('在备赛时可以约同学见面。','Meet a classmate while planning your term.'):p.pending?t('先完成眼前的校园故事。','Respond to the school story first.'):day(p)?t('本学段已经见过面了。下学段再约。','You’ve met this term. Make another plan next term.'):t('本学段可以约一位同学，不消耗训练时段。','Meet one classmate this term. No training slot needed.');
   const tile=n=>{
     const show=n===1?'rival':'peer',tagline=relationship(p,n);
     return `<article class="palCard">${Theatre.duet(p,show,n===1?'class':'library',false)}
       <div class="palWords">${btw(`<h3>${esc(name(p,n))}</h3>`,tag(tagline,'ok'))}
       <p>${level(p,n)} · ${t(`相处 ${visits(p,n)} 次`,`${visits(p,n)} ${visits(p,n)===1?'meeting':'meetings'}`)}</p>
       <div class="picHours">${numbers(5).map(i=>`<i class="${near(p,n)>=2*i+1?'met':''}"></i>`).join('')}</div>
       ${p.grade>=7?`<p class="palTaste">${esc(preference(p,n))}</p>`:''}${invitation(p,n)}
       <div class="palActs">${action(n,'visit',partner(p)===n?t('约会','Go on a date'):t('见面','Meet up'),'inkBtn',!open)}
        ${canMeet(p)&&loveable(p,n)&&visits(p,n)&&(!crush(p)||crush(p)===n)?action(n,'feel',partner(p)===n?t('聊聊以后','Talk things over'):crush(p)===n?t('说出心意','Say how you feel'):t('好像有点心动','I might like them'),'palHeart'):''}
        ${action(n,'recall',t('回忆','Memories'),'flat mini',!visits(p,n))}
       </div></div></article>`
   };
   return pop(t('放学以后','After school'),`<div class="palCards">${tile(1)}${tile(2)}</div>`+
   note(esc(msg),'mint')+hint(t('相处经历影响两个人的关系。和教练训练、考试分数及比赛默契分开计算。','Time together shapes your relationship. It has no effect on training, scores or team rapport.'))+
   (friendsOnly(p)?tag(t('本局仅友情','Friendship only')):p.grade<=6?hint(t('小学只发展友情。初中可留意自己的心意，高中可以选择表白。','In primary school, build friendships. You can explore a crush from Grade 7 and ask someone out from Grade 10.')):''))
 }
 function visit(p,n){
   const {sheet}=chapter(p,n);
   const order=seedRand((p.sid||0)^Math.imul(step(p)+n,424153))()<.5?[0,1]:[1,0];
   const answer=order.map(i=>action(n,'say'+i,L(sheet.options[i][0]),'palOption')).join('');
   return pop(name(p,n)+' · '+relationship(p,n),Theatre.duet(p,who(p,n),sheet.place)+
   `<p class="palSpeech">${esc(L(sheet.line))}</p><div class="palAnswers">${answer}</div>`+action(0,'',t('改天再约','Maybe later'),'flat mini'))
 }
 function say(p,n,j){
   if(day(p))return picker(p);
   const {sheet,key,volume,i}=chapter(p,n),[choice,reply]=sheet.options[j];
   const point=1+Number(volume!==0&&fits(p,n,volume,i,j));
   set(p,key,stamp(p,key)+1);set(p,'meetN'+n,visits(p,n)+1);
   set(p,today(p),n*10+j);
   set(p,'meetWay'+n,j+1);set(p,'meetHeart'+n,Math.min(12,near(p,n)+point));
   const diary=step(p);
   const group=p.grade<=6?0:partner(p)===n?2:1;
   const memoryKey=(group+1)*100+(volumes[group].indexOf(sheet)+1)*2+j;
   set(p,'meetMemo'+diary,memoryKey);
   const newPrints=Memories.meeting(p,n);
   log(p,n,'「'+choice.zh+'」 '+reply.zh,'“'+choice.en+'” '+reply.en);
   return pop(name(p,n),Theatre.duet(p,who(p,n),sheet.place,true,j?'b':'a')+
    `<p class="palSpeech">${esc(L(reply))}</p>`+Memories.mini(p,newPrints)+btw(tag(level(p,n),'ok'),action(0,'',t('回到同窗','Back to Friends'),'inkBtn')))
 }
 function memories(p,n){
    const rows=[];
    for(let i=1;i<=48;i++){
      const m=remember(p,i);
      if(!m||m.person!==n)continue;
      const a=m.sheet.options[m.j],g=Math.ceil(i/4),term=1+(i-1)%4;
      const w={...p,grade:g,term},s=Seasons.get(w,(schoolStartMonth(w.id)-1+3*(term-1))%12+1);
      const place=m.sheet.place==='outdoor'?s.place+'-'+s.season:m.sheet.place;
      rows.unshift(`<div class="palMemory">${Theatre.art(place,'memoPic')}<div><strong>${gradeName(g)} · ${t('第 '+term+' 学段','Term '+term)}</strong>`+
        (m.volume===2?' '+tag(t('约会','Date'),'ok'):'')+
        `<p>${esc(L(m.sheet.line))}</p><b>${esc(L(a[0]))}</b><p>${esc(L(a[1]))}</p></div></div>`)
    }
    const heading=name(p,n)+' · '+t('我们的回忆','Memories');
    return pop(heading,rows.join('')+action(0,'',t('同窗','Friends'),'inkBtn'))
 }
 // A keepsake recalls an actual decision, including the player's chosen outcome.
 function keepsake(p,n,first=true){
    for(let i=1;i<=48;i++){
      const j=first?i:49-i,m=remember(p,j);
      if(!m||m.person!==n)continue;
      const g=gradeName(Math.ceil(j/4));
      return `<details class="palKeepsake"><summary>${esc(t(first?'第一次见面':'最近一次见面',first?'Our first meeting':'Last time together'))}　${esc(g)}</summary><p>${esc(L(m.sheet.options[m.j][1]))}</p></details>`
    }
    return ''
 } function heart(p,n){
    const active=partner(p)===n,felt=crush(p)===n,oldEnough=p.grade>=10,ready=stamp(p,'meetPal'+n)>=2,waiting=!!stamp(p,'meetPause'+n)&&stamp(p,'meetPause'+n)>=stamp(p,'meetPal'+n);
    const guidance=active?t('这段时间过得怎么样？你可以继续交往，也可以把自己的想法说清楚。','How have things been? You can stay together or talk about going back to being friends.'):
     !felt?t('你发现自己开始期待每一次见面。现在可以先记下这份心意。','You’ve been looking forward to every meeting. You can keep these feelings in your diary for now.'):
     !oldEnough?t('把这份心意先写在日记里。进入高中后再决定要不要开口。','Keep the feeling in your diary. You can decide whether to say something in high school.'):
     waiting?t('对方想再想想。给彼此一些时间，等下次相处再聊。','They need time to think. Give it another meeting before talking again.'):
     !ready?t('你还想多了解对方。七年级起至少有两次相处的回忆后，可以选择表白。','You want to know them better. Share at least two moments from Grade 7 onward before asking them out.'):
     t('一起活动的日子里，你渐渐确定了自己的心意。说出来，也听听对方怎么想。','You know how you feel. You can tell them and give them room to reply.');
    return pop(name(p,n),Theatre.duet(p,who(p,n),'sunset',true,'confide')+`<p class="palSpeech">${guidance}</p>`+keepsake(p,n)+
     actions((!active&&!felt?action(n,'like',t('写进日记','Write it down'),'palHeart'):'')+
     (!active&&felt&&oldEnough&&ready&&!waiting?action(n,'ask',t('我喜欢你，愿意和我交往吗？','I like you. Would you like to go out with me?'),'palHeart'):'')+
     (active||felt?action(n,'stop',active?t('还是做朋友吧','Stay friends'):t('暂时放下这份心意','Set these feelings aside for now'),'mini'):'')+action(0,'',t('返回','Back'),'flat mini')))
 }
 function act(p,n,k){
   if(ui!=='life'||!p||p.lab||!['plan','year','end'].includes(p.phase))return;
   if(![1,2].includes(n))return picker(p);
   if(k==='recall')return memories(p,n);
   if(!canMeet(p))return picker(p);
   if(k==='visit'&&!day(p))return visit(p,n);
   if(/^say[01]$/.test(k))return say(p,n,Number(k.at(-1)));
   if(!loveable(p,n)||!visits(p,n)||(crush(p)&&crush(p)!==n))return picker(p);
   if(k==='feel')return heart(p,n);
   if(k==='like'&&!crush(p)&&!partner(p)){
      set(p,'meetCrush',n);
      log(p,n,'我在日记里写下了一个喜欢的名字。','I wrote a name in my diary.');
      return heart(p,n)
   }
   if(k==='ask'&&p.grade>=10&&crush(p)===n&&!partner(p)&&stamp(p,'meetPal'+n)>=2&&!called(p,n)){
      if(stamp(p,'meetPause'+n)>=stamp(p,'meetPal'+n))return heart(p,n);
      const stance=decision(p,n);
      if(stance==='later')return waitReply(p,n);
      const both=stance==='yes';
      const line=both?
       n===2?d('我也喜欢你。明天放学在老地方等我吧，这回我想带你去一个新地方。','I like you too. Meet me at our usual spot after school tomorrow. There’s somewhere I’d love to take you.'):
       d('我也喜欢你。下次见面，不用再拿一道不会的题当借口啦。','I like you too. Next time, we won’t need a tricky problem as an excuse to meet.'):
       n===2?d('我一直把你当成很重要的朋友，想和你继续做搭档。你也可以慢慢想。','You’re a dear friend to me. I’d like to stay study partners. Take your time deciding what works for you.'):
       d('谢谢你愿意告诉我。我更想和你做朋友。如果你愿意，我们还是可以像以前那样一起练题。','Thank you for telling me. I’d rather stay friends. I’d still like to work on problems together if you do.');
      set(p,'meetReply'+n,both?1:2);set(p,'meetCrush',0);
      if(both){set(p,'meetPartner',n);set(p,'meetStarted',p.grade);set(p,'meetSince'+n,step(p))}else set(p,'meetFriends'+n,1);
      log(p,n,line.zh,line.en);
      return pop(name(p,n),Theatre.duet(p,who(p,n),both?'festival':'quiet',true,both?'yes':'no')+`<p class="palSpeech">${esc(L(line))}</p>`+keepsake(p,n,false)+
        actions(action(0,'',both?t('约好下次见面','Make another plan'):t('谢谢你告诉我','Thanks for being honest'),'inkBtn')))
   }
   if((k==='stop'||k==='agree')&&(partner(p)===n||crush(p)===n)){
      if(crush(p)===n&&!partner(p)){
         set(p,'meetCrush',0);
         log(p,n,'这页日记先合上。等自己想清楚，再决定要不要说。','I closed my diary. I can decide what to say when I’m ready.');
         return picker(p)
      }
      if(k==='stop')return ask(t('回到朋友关系？','Stay friends?'),hint(t('你仍然可以和对方一起学习，这段友谊会继续。本局不再向这位同学表白。','This friendship will continue. You can still study together, but you won’t ask this classmate out again this run.')),'pals:'+n+':agree');
      set(p,'meetFriends'+n,1);set(p,'meetUntil'+n,step(p));set(p,'meetCrush',0);set(p,'meetPartner',0);
      log(p,n,'我们决定继续做朋友。','We decided to stay friends.');
   }
   return picker(p)
 }
 function epilogue(p){
    const n=partner(p)||crush(p)||([1,2].sort((a,b)=>visits(p,b)-visits(p,a))[0]);
    if(!visits(p,n))return '';
    const other=name(p,n);
    let label=partner(p)?
      t(`你和${other}从${gradeName(p.stats.meetStarted)}开始交往。你们把下一次见面的地点，写在了同一本练习册的扉页上。`,`You and ${other} have been dating since ${gradeName(p.stats.meetStarted)}. Your next meeting place is written inside the front cover of the notebook.`):
      crush(p)?t(`那句没说出口的喜欢，还留在日记里。${other}送来的最后一张纸条上写着“下次换我来出题”。`,`Your feelings are still in your diary. The last note from ${other} says, “I’ll set the next problem.”`):
      t(`${other}在旧草稿上留了一句话：“以后有好题，记得给我也留一份。”`,`${other} leaves a note on an old draft. “Save me a copy if you find a really good problem.”`);
    if(partner(p)&&n===2)label=t(`从${gradeName(p.stats.meetStarted)}开始交往时起，你和${other}就有一条约定。无论成绩单上写着什么，都留出一天去逛没去过的地方。`,`Since you and ${other} started dating in Grade ${p.stats.meetStarted}, you’ve had a pact. Whatever the results, you save a day to explore somewhere new together.`);
    return `<p class="palFinal">${esc(label)}</p>`
 }
 function setting(p){
   return field(t('同窗支线','Classmate stories'),select('relations',{0:t('可发展感情（自愿）','Optional romance'),1:t('只发展友情','Friendship only')},+friendsOnly(p)))
 }

 function safe(p){
    const s=p.stats||{};
    const range=(key,n)=>s[key]===undefined||(Number.isInteger(s[key])&&s[key]>=0&&s[key]<=n);
    if(!range('friendsOnly',1)||!range('meetPartner',2)||!range('meetCrush',2))return false;
    const fields=Object.keys(s).filter(k=>k.startsWith('meet'));
    if(!fields.length)return true;
    const now=step(p);
    if(!Number.isInteger(now)||now<1||now>48)return false;
    const stampKey=/^meet(?:Day|Memo)([1-9]|[1-3]\d|4[0-8])$/;
    const valueKey=/^meet(?:Started|Crush|Partner|(?:Heart|Way|Kid|Pal|Date|Reply|Friends|N|Since|Until|Pause)[12])$/;
    if(fields.some(k=>!stampKey.test(k)&&!valueKey.test(k)))return false;
    if(!range('meetStarted',p.grade)||s.meetStarted!=null&&s.meetStarted<10)return false;
    if(partner(p)&&(p.grade<10||!(s.meetStarted>=10)||called(p,partner(p))!==1||crush(p)))return false;
    if(crush(p)&&p.grade<7||friendsOnly(p)&&(partner(p)||crush(p)||s.meetStarted))return false;
    const totals=[null,[0,0,0],[0,0,0]],last=[0,0,0],second=[0,0,0];
    for(let i=1;i<=48;i++){
       const a=s['meetDay'+i],b=s['meetMemo'+i];
       if(a===undefined&&b===undefined)continue;
       if(i>now||![10,11,20,21].includes(a)||!Number.isInteger(b)||b<102||b>399)return false;
       const m=remember(p,i);
       if(!m||m.j!==a%10||m.volume<0||m.volume>2)return false;
       const n=m.person;
       if((i<=24)!==(m.volume===0))return false;
       if(m.volume===2){
          if(i<=36||friendsOnly(p)||called(p,n)!==1||totals[n][1]<2)return false;
          if(s['meetSince'+n]&&i<s['meetSince'+n]||s['meetUntil'+n]&&i>s['meetUntil'+n])return false
       }
       totals[n][m.volume]++;last[n]=m.j+1;
       if(m.volume===1&&totals[n][1]===2)second[n]=i;
    }

    for(let n=1;n<=2;n++){
      for(const [key,cap] of [['N',48],['Heart',12],['Way',2],['Reply',2],['Friends',1],['Kid',24],['Pal',24],['Date',12],['Since',48],['Until',48],['Pause',24]])if(!range('meet'+key+n,cap))return false;
      const [kid,pal,dates]=totals[n],vis=kid+pal+dates;
      if(stamp(p,'meetKid'+n)!==kid||stamp(p,'meetPal'+n)!==pal||stamp(p,'meetDate'+n)!==dates||visits(p,n)!==vis||chosen(p,n)!==last[n])return false;
      if(near(p,n)>2*vis||near(p,n)<Math.min(12,vis))return false;
      if(crush(p)===n&&(!vis||separate(p,n)||called(p,n)))return false;
      const since=stamp(p,'meetSince'+n),until=stamp(p,'meetUntil'+n),pause=stamp(p,'meetPause'+n);
      if((called(p,n)||pause)&&(friendsOnly(p)||p.grade<10||!second[n]))return false;
      if(pause>pal)return false;
      if(called(p,n)===1){
         if(!s.meetStarted||partner(p)!==n&&!separate(p,n)||partner(p)===n&&separate(p,n))return false;
         if(since&&(since<37||since<second[n]||since>now||partner(p)===n&&Math.ceil(since/4)!==s.meetStarted))return false;
         if(until&&(until<since||until>now||!separate(p,n)))return false
      }else if(since||until||called(p,n)===2&&!separate(p,n))return false;
      if(separate(p,n)&&(p.grade<7||friendsOnly(p)||!vis))return false
    }
    return !s.meetStarted||called(p,1)===1||called(p,2)===1
 }

 return {menu,act,epilogue,setting,safe,partner,crush,visits,relationship,moments}
})();

