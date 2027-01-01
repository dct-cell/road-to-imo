
// Lan Baihao's five subjects. Only the yearly five-bit checklist is new
// persistent state. A secondary course never calls the math trainer.
const FiveStudy=(()=>{
 const enabled=p=>p?.stats?.castId===10&&!p.lab;
 const yearKey=p=>'fiveStudyG'+p.grade;
 const mask=p=>(p.stats[yearKey(p)]||0)&31;
 const ordinary=['study','peer','mock','video','online','letter','coach'];
 const lessons={
  math:{bit:1,name:['数学','Math']},
  physics:{bit:2,name:['物理','Physics'],sub:'G',cost:12,skills:{logic:2,focus:1},lines:[
   ['锅盖的影子','Lid shadows','圆锅盖在墙上投下一个扁扁的影子。你给两个轮廓各画了一圈。','A round lid casts a long oval shadow. You sketch both outlines.'],
   ['水里的桥','A bridge in the water','桥拱和倒影拼成了一个圈。你沿水面画出对称轴。','A bridge arch and its reflection make a loop. You mark the waterline as its axis of symmetry.'],
   ['路灯与树影','Trees and shadows','同一时刻，平地上两棵直树的高度比，正好也是它们的影长比。','Two upright trees on level ground cast shadows in the sun. Their heights and shadow lengths have the same ratio.'],
   ['车轮走多远','One full turn','车轮在平路上滚过一整圈，没有打滑。你在图上标出一个圆周长的距离。','A wheel rolls one turn without slipping. You mark off one circumference on the road.'],
   ['镜中的钟','The clock in the mirror','你在钟和镜像之间连了一条线。镜面正好垂直平分这条线。','You join the clock to its image. The flat mirror bisects the segment at right angles.'],
   ['弯道上的车','Around the bend','车速表没变，车头却转了。你沿弯道画出一支支速度箭头。','The speedometer holds steady as the car turns. You draw velocity arrows tangent to the bend.'],
   ['台球的路线','A bank shot','你把目标点关于球桌边线对称过去，折线路径就拉成了直线。','You reflect the target across the cushion. The ideal bank shot becomes a straight line.'],
   ['球场上的弧线','A shot at the hoop','忽略空气阻力，篮球轨迹是一段抛物线。你在最高处画了一条水平切线。','Ignoring air resistance, the ball traces a parabola. You draw the horizontal tangent at the top.']
  ]},
  chemistry:{bit:4,name:['化学','Chemistry'],sub:'A',cost:10,skills:{memory:2,focus:1},lines:[
   ['锅盖上的水珠','Drops on the lid','锅里的水变成水蒸气，又在锅盖上凝成水珠。三幅画里都是水。','Water turns to vapor, then forms drops on the lid. You label all three pictures “water.”'],
   ['冰和水','Ice and water','画里的两块冰一样重。它们全化成水，总质量仍是两块冰的质量之和。','Two identical ice cubes melt. The water still weighs as much as the two cubes together.'],
   ['果汁标签','Juice labels','标签写着每 100 毫升含糖 8 克。整盒 250 毫升，你算出共有 20 克糖。','The label says 8 g of sugar per 100 mL. You work out that the 250 mL carton contains 20 g.'],
   ['水分子拼图','A water molecule','一张图里有两颗氢原子和一颗氧原子。你把氢、氧原子数的比写成 2 比 1。','The drawing shows two hydrogen atoms and one oxygen atom. You write their ratio as two to one.'],
   ['气泡里的比例','Inside a bubble','汽水里的一个二氧化碳分子有两个氧原子。你给分子数取名 n，氧原子就有 2n 个。','Each carbon dioxide molecule has two oxygen atoms. For n molecules, you count 2n oxygen atoms.'],
   ['两瓶矿泉水','Two water labels','两瓶水的钙含量都按每升标注。你先换算各瓶的体积，再比较总量。','Both labels list calcium per liter. You account for the bottle sizes before comparing totals.'],
   ['茶水的浓淡','Tea and proportions','一杯茶只蒸发掉四分之一的水，茶里的糖还在。你写下糖与水的新质量比。','A quarter of the water evaporates from sweet tea. The sugar stays, so you recalculate the sugar-to-water mass ratio.'],
   ['一袋合金币','A bag of coins','两种纪念币的铜含量不同。你把各类硬币的总质量乘以含铜比例，再相加。','Two types of souvenir coins contain different fractions of copper. You use a weighted sum to find the total copper mass.']
  ]},
  biology:{bit:8,name:['生物','Biology'],sub:'C',cost:10,skills:{writing:2,memory:1},lines:[
   ['叶子排排坐','Leaf shapes','你把画册里的叶子按边缘分组。锯齿边一排，光滑边一排。','You sort the leaves in a picture book into two rows, one with toothed edges and one with smooth edges.'],
   ['谁有几条腿','Counting legs','一只麻雀和一只瓢虫一共八条腿。你给画册里的小动物配了对。','A sparrow and a ladybug have eight legs between them. You look for other pairs in the picture book.'],
   ['枝头数鸟','Birdwatching','图上三根树枝各停一只不同的鸟。你列出它们交换位置的六种排法。','Three different birds perch on three branches, one per branch. You list all six arrangements.'],
   ['花与访客','Flower visitors','你在图上给蜜蜂和它到过的花连线，同一朵花来回拜访只连一次。','You link each bee to the flowers it visited, drawing just one edge even for repeat visits.'],
   ['叶脉地图','A map of veins','叶脉分叉又交汇。你在图上找出两条走到同一处的不同路线。','The veins in a leaf split and meet again. You trace two paths to the same spot.'],
   ['候鸟停靠点','Migration stops','迁徙图上有几条路线共用一处湿地。你按第一站分类，避免重复计数。','Several migration routes share a wetland. You sort the routes by their first stop to avoid counting any twice.'],
   ['草原食物网','A grassland food web','你把食物网中的箭头看成有向边，比较从草到鹰的不同食物链。','You treat the arrows as directed edges and compare food chains from grass to a hawk.'],
   ['林间相机','Wildlife cameras','两台相机都拍到同一只狐狸。你画了两个相交的圆，数清不同的访客。','Two cameras caught the same fox. You draw overlapping circles to count distinct visitors.']
  ]},
  informatics:{bit:16,name:['信息学','Informatics'],sub:'N',cost:12,skills:{logic:1,speed:2},lines:[
   ['轮到谁','Whose turn?','锅、碗、瓢、盆依次报数。第五个又轮到锅，你圈出了循环的起点。','Pot, bowl, ladle, basin. At five the pot is up again. You mark where the pattern repeats.'],
   ['隔一个亮','Blinking lights','屏幕上的灯一亮一灭。你把亮灯的拍子写在奇数格里。','A light blinks on and off, starting on. You mark each flash in an odd-numbered box.'],
   ['走格子','Moving around a board','棋盘一圈有 12 格。走 29 步和走 5 步停在同一格，你记下了余数。','The board has 12 spaces in a loop. Moving 29 steps lands you where 5 would. You note the remainder.'],
   ['两盏信号灯','Two signals','屏幕上两盏灯同时亮起，此后每隔 4 拍和 6 拍各亮一次。第 12 拍又碰面了。','Two lights flash together and repeat every 4 and 6 beats. They meet again after 12 beats.'],
   ['二进制记分牌','A binary scoreboard','记分牌从 7 跳到 8。你看着二进制的 111 变成了 1000。','The score goes from 7 to 8. You watch the binary display change from 111 to 1000.'],
   ['循环播放','A looping playlist','给歌单从 0 开始编号。你用除法的余数找下一遍要播放的位置。','You number the tracks from zero. A remainder gives the current position in the repeating playlist.'],
   ['机器人巡回','A robot patrol','机器人每次沿圆环跨 4 格。你用 4 和总格数的最大公因数判断它能走遍哪些位置。','A robot advances four spaces around a ring. The greatest common divisor of four and the ring size tells you which spaces it can visit.'],
   ['星期几','Calendar code','日历程序只关心经过的天数除以 7 的余数。你给闰日留了一格。','A calendar program uses elapsed days modulo seven to track the weekday. You make room for leap day.']
  ]}
 };
 const entries=Object.entries(lessons);
 const complete=31;
 function summary(p){
   if(!enabled(p))return '';
   const seen=mask(p),n=entries.filter(([,v])=>seen&v.bit).length;
   return t(`本学年 ${n}/5 科`,`${n}/5 subjects this year`)
 }
 // One checklist per grade. The last bit completes the set even at the skill cap.
 function record(p,bit){
   const before=mask(p);
   if(before&bit)return false;
   const after=p.stats[yearKey(p)]=before|bit;
   if(after===complete){
     const gain=Growth.apply(p,{creativity:1});
     if(gain.creativity){
       p.showDelta??={};
       p.showDelta.creativity=(p.showDelta.creativity||0)+gain.creativity
     }
     const ending=pair('五科齐了！你在页边画了一支小锅碗瓢盆乐队。','All five! Your doodle band of pots and pans plays a victory tune.');
     p.banner=p.banner?pair(p.banner.zh+' '+ending.zh,p.banner.en+' '+ending.en):ending;
   }
   return true
 }
 function logMath(p,a){
   return enabled(p)&&p.phase==='plan'&&!p.pending&&ordinary.includes(a)&&record(p,1)
 }
 function story(p,course){
   const age=Math.min(3,Math.floor((p.grade-1)/3));
   return course.lines[age*2+((p.grade+p.term+2-p.left)%2)]
 }
 function exercise(p,course){
   const effect={energy:-course.cost+p.talents.focus-3,[course.sub]:3,...course.skills};
   return p.energy+effect.energy<0?null:Growth.scalePractice(p,course.sub,effect)
 }
 function preview(p,action){
   const course=lessons[action],copy={...p,stats:{...p.stats},banner:null};
   let result;
   if(action==='math')result=Growth.train(copy,'study',p.subject);
   else{
     const effect=exercise(copy,course);
     if(!effect)return null;
     result={ok:true,delta:Growth.apply(copy,effect)}
   }
   if(!result.ok)return null;
   copy.showDelta=result.delta;record(copy,course.bit);
   return copy.showDelta
 }
 function render(p){
   if(!enabled(p)||p.phase!=='plan'||p.pending||p.ex)return '';
   const done=mask(p);
   const cards=entries.map(([action,course])=>{
     const studied=!!(done&course.bit),delta=preview(p,action);
     const label=action==='math'?t('独立钻研','Study alone')+' · '+topicName(p.subject):t(...story(p,course).slice(0,2));
     return btn('multiStudy:'+action,`<span><strong>${t(...course.name)}</strong> ${studied?tag(t('已学','Done'),'ok'):''}</span><small>${esc(label)}</small>`+
       (delta?showDelta(delta):hint(t('精力不足，先休息','Rest first'))),'practiceAct',!p.left||!delta)
   }).join('');
   return `<section class="fiveStudy">${head(t('五科兼修','Five subjects'),tag(summary(p),done===complete?'ok':'gray'))}
    ${hint(t('每次用 1 个时段。日常数学训练也计入。每学年首次集齐五科，创造力 +1，上限 100。','Each activity takes one slot. Regular math training counts too. Complete all five once per school year for +1 creativity, up to 100.'))}
    <div class="actionGrid">${cards}</div></section>`
 }
 function take(p,action){
   if(!enabled(p)||p!==game||ui!=='life'||p.phase!=='plan'||p.pending||p.ex||p.left<1||!Object.hasOwn(lessons,action))return false;
   if(action==='math'){
     const left=p.left;
     if(!preview(p,action))return false;
     invalidateTrainingPlan(p);train('study');return p.left===left-1
   }
   const course=lessons[action],line=story(p,course);
   const effect=exercise(p,course);if(!effect)return false;
   invalidateTrainingPlan(p);
   p.showDelta=Growth.apply(p,effect);
   p.left--;p.lastAction=null;
   p.banner=pair(course.name[0]+' · '+line[2],course.name[1]+' · '+line[3]);
   record(p,course.bit);
   logPair(p.banner,p.showDelta);refresh(false);return true
 }
 return {enabled,render,take,logMath,summary}
})();

