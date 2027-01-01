// Each thread is fiction. The two choices open different replies and follow-ups.
// A message uses the normal peer-review action, with no extra prizes.
const PuzzleClub=(()=>{
 const pair=(zh,en)=>({zh,en});
 const topic=(sub,zh,en,q,e,a,b)=>({sub,title:pair(zh,en),message:pair(q,e),choices:[a,b]});
 const c=(z,e,r,s,f,g)=>({label:pair(z,e),response:pair(r,s),follow:pair(f,g)});
 const topics=[

 topic('C','消失的那一双','The missing pair',
 '六只手套，三只左手的、三只右手的，大小都一样。闭眼拿两只就能配一双吗？','Six gloves, three left and three right, all the same size. Will two blind picks always make a pair?',
 c('发两只左手套的照片','Post two left gloves','糯米发来第二张照片，三只都是左手套。下回摸四只就保险了。','Ricecake posts three left gloves. Four picks would guarantee a pair.','糯米把题改成了袜子，提醒大家先看清楚怎样才算一双。','Ricecake tried socks next and asked what makes a pair.'),
 c('问同一边最多能拿几只','Ask how many can be on one side','纸船把三只右手套排成一排。再拿一只，只可能是左手的。','Paperboat lines up three right gloves. The next glove has to be left.','纸船把你那句“最多几只”贴在了今天的题旁边。','Paperboat pinned your “How many at most?” next to today’s question.')),
 topic('N','亮着的门牌','The lit house numbers',
 '一到二十的门牌里，每个数字 1 都亮一次。群里报了十一盏和十二盏。','On doors 1 to 20, every digit 1 lights up. Is that eleven lights or twelve?',
 c('单独拍一下 11 号','Zoom in on door 11','门牌 11 亮了两处。带有 1 的门牌有十一块，亮灯十二盏。','Door 11 lights up twice. Eleven doors have a 1, but twelve digits light up.','今天群里贴了两列清单，左边是门牌，右边是亮灯的位置。','The group posted two lists, one for doors and one for lit digits.'),
 c('先数个位，再数十位','Count ones and tens separately','个位上有两个 1，十位上有十个。拼在一起是十二盏。','Two ones in the units place and ten in the tens place make twelve.','有人用你的分列方法数起了日历上的 2。','Someone used your columns to count twos on a calendar.')),
 topic('A','两张小票','Two receipts',
 '两支铅笔和一块橡皮一共八元，一支铅笔和一块橡皮一共五元。怎么求单价？','Two pencils and an eraser cost eight yuan. One pencil and an eraser cost five. How much is each?',
 c('把两张小票对齐','Line up the receipts','一支笔多花三元，剩下两元是橡皮的钱。','The extra pencil costs three yuan. That leaves two for the eraser.','有人照你的办法，把相同的部分涂成了一样的颜色。','Someone matched the colors on the receipts to show what cancels.'),
 c('把第二张小票抄两遍','Copy the second receipt twice','两份五元的组合正好多出一块橡皮。十减八，橡皮两元。','Two five-yuan bundles have one extra eraser. Ten minus eight makes two.','纸船给小票加了个图层，点一下就能复制一份。','Paperboat made a stack of receipt copies to try your approach.')),

 topic('G','被剪掉的角','A corner cut off',
 '从长方形纸的一角剪掉一个小正方形，新的边都平行于原来的边。周长会变短吗？','Cut a small square from a corner of a rectangle, parallel to its sides. Is the perimeter shorter?',
 c('把剪下的两段平移','Slide the missing edges','两段旧边刚好盖住两段新边。纸变小了，周长没变。','Each old edge fits a new one. The paper got smaller but the perimeter stayed the same.','有人把你那两段纸边留下了，用来比画另一个缺口。','Someone kept your two strips to measure another notch.'),
 c('让大家试试从边的中间剪','Try a notch in the middle of a side','靠角剪是两段换两段。边中央剪去同样的方块是一段换三段，周长才会增加。','At a corner two edges replace two. In the middle three replace one, increasing the perimeter.','有人追问，剪口必须挨着角吗？你的第二幅图派上了用场。','Someone asked whether the cut had to touch a corner. Your second sketch settled it.')),
 topic('C','第一排坐谁','Who gets the front row?',
 '四个人站成一排拍照，小林和小余一定要挨着。有人写了六种。','Four friends line up for a photo. Lin and Yu must stand together. Someone counts six arrangements.',
 c('让相邻的两人换位','Swap the neighbors','把两人看成一组有六种排法，组内还能交换，所以是十二种。','Treating the pair as one gives six orders. They can swap inside the pair, making twelve.','今天那张合照里，小林和小余特意换了位置。','Lin and Yu swapped places for today’s photo.'),
 c('先挑相邻的两个位置','Choose neighboring spots first','三处能放这对朋友。两个人、另两个人各有两种顺序，一共十二种。','The pair fits in three places. Both pairs can swap, for twelve orders in all.','纸船给你留了四张椅子的草图，今天多加了一条限制。','Paperboat left a sketch of four chairs with a new condition.')),
 topic('N','连续三天','Three days running',
 '把三个连续正整数乘起来，总能被六整除吗？有人只检查了开头十组。','Is the product of three consecutive positive integers always divisible by six? Someone checked the first ten triples.',
 c('标出偶数和三的倍数','Mark evens and multiples of three','至少有一个偶数，一个数是三的倍数。二和三互质，六就整除了这个乘积。','There’s an even number and a multiple of three. Since two and three are coprime, six divides the product.','大家给同一个六的倍数贴了两种颜色的标记。','The group put both colors on the same multiple of six.'),
 c('问这两种倍数能否重合','Could both factors be in one number?','可以，比如五、六、七。重合时那个数本身就是六的倍数。分开时两个因数一起给出六。','Yes, as in five, six, seven. Then one number is a multiple of six. Otherwise two numbers supply the factors.','糯米专门把五、六、七写在讲解的第一页。','Ricecake put five, six and seven on the opening slide.')),

 topic('A','被约掉的解','The root that vanished',
 '有人贴了一行草稿，把 x² = x 两边同时除以 x，说只有一个解。','A post divides both sides of x² = x by x and claims there’s only one solution.',
 c('把零代进去','Try zero','对方撤下了那句“唯一”。x 为零时不能除，非零时才能约去它得到一。','The author deletes “only.” Keep zero as a root. For nonzero x division gives one.','这回你一上线，就有人发来“先看能不能为零”。','A message greets you with “Check for zero first.”'),
 c('先移项，留住两个因式','Factor before canceling','你们写成 x(x − 1) = 0，两个解零和一都保住了。','Writing x(x − 1) = 0 keeps both roots, zero and one.','今天群文件里多了一页《约分前后》，开头就是你的分解。','A new note on cancellation opens with your factorization.')),
 topic('G','对角线一样长','Equal diagonals',
 '群里在改一道判断题。凸四边形的两条对角线等长，它一定是矩形吗？','The group is revising a true-or-false question. Do equal diagonals make a convex quadrilateral a rectangle?',
 c('画一个上底较短的等腰梯形','Sketch an isosceles trapezoid with unequal bases','沿对称轴对折，两条对角线重合，四个角却并非全是直角。','Folding along the symmetry axis matches the diagonals, yet the angles are not all right angles.','群友又画了一个很接近矩形的梯形，问你第一眼能不能看出区别。','The next trapezoid nearly passes for a rectangle. Can you tell at a glance?'),
 c('补上“互相平分”','Add “bisect each other”','现在有了平行四边形。两条对角线等长，对应的两组三角形全等，相邻角相等且互补。','Now it is a parallelogram. Equal diagonals give congruent triangles, so adjacent angles are equal and supplementary.','有人把这条修正放在了“还需要什么条件”那一页。','Your edit made it onto the page called “What else do we need?”')),
 topic('N','末位的循环','The last digit cycles',
 '三的正整数次幂，末位会一直按 3、9、7、1 循环吗？有人说写四项就够。','Do the last digits of the positive powers of three keep cycling through 3, 9, 7, 1? Is listing four terms enough?',
 c('解释下一位怎么来','Give the update rule','只看末位乘三后的个位即可。回到 1，下一项一定回到 3，以后完全重复。','Only the last digit matters when multiplying by three. From 1 it goes back to 3, so the pattern repeats.','糯米把你的规则画成四个指向下一个数的箭头。','Ricecake drew your rule as a loop of four arrows.'),
 c('把相隔四项的数直接相减','Subtract terms four places apart','差是较小那项的八十倍，一定是十的倍数。四项一组就够了。','The difference is eighty times the smaller power, hence divisible by ten. Four terms suffice.','纸船把题里的底数换了，想试试隔几项相减才行。','Paperboat changed the base and asked how far apart the powers should be.')),

 topic('C','谁和谁握过手','The handshake thread',
 '聚会中每两个人至多握手一次。至少有两个人的握手次数相同吗？群里先约定人数不少于二。','At a party with at least two guests, each pair shakes hands at most once. Must two people have equal counts?',
 c('找零次和全握的人','Look for zero and the maximum','没握过手和握遍全场的人不可能同时出现。给每人分配不同次数就差一种。','Zero and the maximum cannot both occur. That leaves too few distinct counts for everyone.','有人拿着签到表，照你的办法圈掉了一个不可能出现的数。','A classmate crossed an impossible count off the list, just as you did.'),
 c('假设所有次数都不相同','Suppose the counts were all distinct','那么从零到人数减一每个数都要出现。最后一位一定握过第一位的手，矛盾。','Then every count from zero to one less than the group size occurs. The last person must have shaken hands with the first, a contradiction.','群主让你把最后那句矛盾留到讲解结束再说。','The host saved your contradiction for the last line of the talk.')),
 topic('A','等号能取到吗','Can equality hold?',
 '正实数 x、y 满足 x 加 y 等于一。有人证出 xy 不超过四分之一，就写下了最大值。还缺哪一行？','Positive x and y sum to one. A proof bounds xy above by a quarter and calls it the maximum. Which line is missing?',
 c('把相等的两个数写出来','Exhibit two equal numbers','各取二分之一确实满足原条件，乘积也正好是四分之一。','Two halves meet the original conditions and their product is a quarter.','有人在每个最值题的末尾都留了一行，等着写例子。','One member now leaves a line for an example after every bound.'),
 c('问加上 x 小于 y 会怎样','What if x must be smaller than y?','这时乘积可以任意接近四分之一，却无法取到。原题能取到，靠的是允许两数相等。','The product can then approach a quarter but never reach it. Equality of the variables is essential in the original.','今天的讨论分成了“能逼近”和“能达到”两栏。','The group now keeps separate columns for limits and attained values.')),

 topic('N','写给下一届','A note for next year',
 '毕业前，数之谜请你留一道短题。任意五个整数里总有三个数的和是三的倍数，该在哪儿停下来给提示？','Before graduation, leave a hint in Shuzhimi. Among five integers there are always three whose sum is divisible by three. Where would you pause?',
 c('只提示把数分成三堆','Hint at three piles','按除以三的余数分组。三堆都非空就各取一个，否则至少一堆有三个，取同堆即可。','Group by remainder modulo three. Take one from each group if all three occur. Otherwise some group has at least three.','下一届把三堆数排成了三排座位，给你的题配了张图。','Next year’s group illustrated your hint with three rows of seats.'),
 c('先问四个数时为什么不行','Ask why four numbers might fail','试一、四、二、五。三数之和都不行。任取五个数，要么凑齐三种余数，要么凑出三个相同余数。','Try 1, 4, 2, 5. No triple works. Any five numbers give either all three remainders or three matching ones.','你的四个数被保留在置顶帖里，下面写着“这个五能减小吗”。','Your four numbers are pinned under “Can five be lowered?”'))
 ];
 const role=p=>p?.id==='CHN'&&!p.lab,openable=p=>role(p)&&ui==='life'&&['plan','year','end'].includes(p.phase)&&!p.ex;
 const name=()=>t('数之谜','Shuzhimi');
 const entry=(p,grade)=>topics[grade-1]?.choices[p.stats?.['shuzhimi'+grade]-1];
 const previous=(p,grade)=>{for(let g=grade-1;g>=1;g--)if(entry(p,g))return entry(p,g)};
 const isClosed=(p,g)=>p.phase!=='plan'||p.pending||p.left<1||g!==p.grade||!!entry(p,g);
 const menu=(p,cls='plainBtn')=>role(p)?btn('puzzleClub',ic('book')+name()+(entry(p,p.grade)?'':' ✦'),cls):'';
 const bubble=(user,what,mine=false)=>`<div class="szmPost${mine?' szmMine':''}"><small>${esc(user)}</small><p>${esc(what)}</p></div>`;
 function open(g=0){
    const p=game;if(!openable(p))return;
    const n=Number.isInteger(g)&&g>=1&&g<p.grade&&entry(p,g)?g:p.grade;
    const a=topics[n-1],last=previous(p,n),your=entry(p,n);
    const older=n<p.grade,done=older||p.phase!=='plan'||termIndex(p)>p.stats?.['shuzhimiTime'+n];
    const preview=Growth.train({...p,subject:a.sub},'peer',a.sub);
    const blocked=isClosed(p,n)||!preview.ok;
    const why=p.pending?t('先回应校园事件','Finish the current story first'):p.left<1?t('本学段训练已排满','No slots left this term'):!preview.ok?t('精力不足，先休息','Rest first'):'';
    const pin=t('纸船','Paperboat'),reply=t('糯米','Ricecake');
    const button=(c,i)=>btn(`puzzleSend:${n}:${i}`,esc(L(c.label)),'szmChoice',blocked);
    const output=your?bubble(t('我','Me'),L(your.label),true)+bubble(reply,L(your.response))+
      (done?bubble(pin,L(your.follow)):''):p.phase!=='plan'?hint(t('这学年的讨论已结束。','This year’s discussion has closed.')):
      `<div class="szmActions"><div class="szmHint"><b>${t('选一条回复','Pick a reply')}</b><span>${esc(why||t('占 1 个时段 · 计作同伴互评','1 slot · Counts as peer review'))}</span></div>`+
      (preview.ok&&!blocked?showDelta(preview.delta):'')+a.choices.map(button).join('')+`</div>`;
    const history=numbers(p.grade).map(i=>i+1).filter(v=>v===p.grade||entry(p,v)).map(v=>btn('puzzleClub:'+v,gradeName(v),'mini '+(v===n?'inkBtn':'plainBtn'))).join('');
    pop(t('数之谜 · 线上讨论','Shuzhimi · Group chat'),`<div class="szmThread"><div class="szmRibbon"><strong>${esc(L(a.title))}</strong><span>${gradeName(n)} · ${topicName(a.sub)}</span></div>`+
      (last&&!older&&!your?`<div class="szmReply">↳ ${esc(L(last.follow))}</div>`:'')+
      bubble(pin,L(a.message))+output+`<div class="szmHistory">${history}</div><small>${t('游戏内虚构讨论。消息保存在本机，每学年可参加一次。','Fictional thread, saved on this device. Join once per school year.')}</small></div>`)
 }
 function send(g,index){
   const p=game;if(!openable(p)||isClosed(p,g)||![0,1].includes(index))return false;
   const a=topics[g-1],r=a.choices[index];
   if(!Growth.train({...p,subject:a.sub},'peer',a.sub).ok)return false;
   invalidateTrainingPlan(p);
   const result=Growth.train(p,'peer',a.sub);if(!result.ok)return false;
   p.stats??={};p.stats['shuzhimi'+g]=1+index;p.stats['shuzhimiTime'+g]=termIndex(p);
   Memories.training(p,'peer');const selected=p.subject;p.subject=a.sub;trainMemory(p,'peer');p.subject=selected;p.left--;
   p.showDelta=result.delta;p.lastAction='peer';FiveStudy.logMath(p,'peer');
   p.banner=onBoth(()=>name()+' · '+L(a.title)+'　'+L(r.response));
   logPair(()=>name()+' · '+L(a.title)+' · '+L(r.label)+'\n'+L(r.response),p.showDelta);
   refresh(false);open(g);return true
 }
 function valid(p){
   const keys=Object.keys(p.stats||{}).filter(k=>k.startsWith('shuzhimi'));
   if(!keys.length)return true;
   if(!role(p)||keys.length>24)return false;
   return keys.every(k=>{
     const m=/^shuzhimi(?:Time)?([1-9]|1[0-2])$/.exec(k);if(!m)return false;
     const g=+m[1],d=p.stats['shuzhimiTime'+g];
     return g<=p.grade&&[1,2].includes(p.stats['shuzhimi'+g])&&Number.isInteger(d)&&d>4*(g-1)&&d<=Math.min(g*4,termIndex(p))
   })
 }
 return {menu,open,send,valid}
})();
