(()=>{
 const pair=()=>['270|3p7','270|3p7'];
 const b1='英国数学奥林匹克 BMO1',b2='英国数学奥林匹克 BMO2';
 const tests=['POFM 第一次测验','POFM 第二次测验','POFM 二月双日测验'];
 const ir='IrMO 全国决赛',rmm='罗马尼亚数学大师赛 RMM',bal='巴尔干数学奥林匹克';
 ROUTES.push({
  id:'GBR',name:'英国',tier:2,style:'从学校到剑桥',
  focus:'老师可以另报英国数奥首轮，第二轮只收邀请。进入剑桥春营后，还有四场选拔考。',
  env:'请老师代报英国数学基金会的奥赛辅导计划。每月线上领题和参考解答，志愿导师批改须另申请。没排到名额可先与同伴互评。',online:'UKMT 奥赛辅导计划 OMS',
  events:[
   {m:10,n:'高级数学挑战赛 SMC',papers:['90|25q4'],level:2,pass:68,sim:true,desc:'2026 年试行 22 道选择、3 道三位数填答。原赛有起始分和错答倒扣，本局简化为答对得分，走达线获邀路线。'},
   {m:11,n:b1,papers:['210|6p10'],level:3,pass:57,desc:'在本校写六道证明。2026 年 11 月的二轮邀请线为英国 12、13 年级 35 分，11 年级及以下 32 分。第一题通常较易，留时间写完整。'},
   {m:12,n:'英匈联合冬令营',side:'camp',min:72,papers:[],level:4,pass:0,sim:true,desc:'主要参考 BMO1 发邀请。两场营内考试会影响 RMM 人选，本局合为一次训练，不另考。'},
   {m:1,n:b2,papers:['210|4p10'],level:4,pass:55,desc:'2027 年起在伦敦现场举行。春营约 24 席，主要看本场，也参考首轮和年龄。每题平均可用约 52 分钟。'},
   {m:2,n:rmm,side:'invite',min:76,papers:pair(),level:5,pass:0,sim:true,desc:'英国通常参考冬营测验选六人。本局按二轮成绩模拟邀请。连续两天各三题，成绩不并入主赛。'},
   {m:4,n:'剑桥春营 · 前两场选拔',papers:pair(),level:5,pass:58,sim:true,desc:'三至四月开营，本局排在四月。两卷共同决定约十人的候选组，也影响巴尔干赛邀请。第一天失手，第二天仍能追分。'},
   {m:5,n:bal,side:'invite',min:67,papers:['270|4p10'],level:5,pass:0,sim:true,desc:'英国以客队参赛。往届 IMO 或巴尔干赛选手无资格，同年 RMM 选手不优先。本局按春营分数模拟邀请。'},
   {m:5,n:'英国队终选 · 后两场选拔',papers:pair(),level:5,pass:68,sim:true,desc:'五月底至六月的短营再考两场，选六名正选和一名第一候补。本局按五月排期，以两场总分争正式席位。'}
  ],
  egmo:{m:2,n:'英国女生队 · 两轮评选',from:[b1,b2],papers:['210|6p10','210|4p10'],level:4,pass:55,sim:true,desc:'英国依据 BMO1、BMO2 选出四人。本局用两轮得分率均值模拟，无须另考。'},
  sources:[
   ['英国赛历','https://bmos.ukmt.org.uk/home/calendar.shtml'],
   ['SMC 题型','https://ukmt.org.uk/senior-challenges/senior-mathematical-challenge'],
   ['BMO 两轮与历年卷','https://bmos.ukmt.org.uk/home/bmo'],
   ['2026 首轮阅卷报告','https://bmos.ukmt.org.uk/home/bmo1-2027-report.pdf'],
   ['冬营、春营与终选','https://bmos.ukmt.org.uk/home/training.shtml'],
   ['巴尔干赛邀请','https://bmos.ukmt.org.uk/home/balkan.shtml'],
   ['英国女生队','https://bmos.ukmt.org.uk/home/egmo.shtml'],
   ['导师计划','https://ukmt.org.uk/olympiad-mentoring-scheme']
  ]
 });
 ROUTES.push({
  id:'FRA',name:'法国',tier:3,style:'全年五轮选拔',
  focus:'秋季杯过关后，五轮选拔合看。第一轮在几何作业截止前一周，先冲测验，还是先把作业写透？',
  env:'POFM 公开 A 至 E 组网课讲义。入选学生参加几何、代数、数论、组合周末课，远程作业有评分和逐题讲评。错过秋季杯，可先自学，再报春季杯争取夏令营。',online:'法国奥数培养计划 POFM',
  events:[
   {m:9,n:'Animath 秋季杯 · 线上初轮',papers:['120|25q1'],level:2,pass:60,sim:true,desc:'家长监考，两小时内答 0 至 999 的整数，答错不扣分。2026 年约 3100 人参加，600 余人入围。本局模拟 25 题。'},
   {m:9,n:'Animath 秋季杯 · 校内二轮',papers:['240|1q7 7p7'],level:3,pass:62,sim:true,desc:'高中组四小时八题，初中组三小时七题。首题答数，其余写证明。录取按年级划线，本局采用高中组试卷。'},
   {m:11,n:tests[0],side:'score',papers:['240|4p7'],level:4,pass:0,sim:true,desc:'按往届高级组卷型计入终选。初次测验还影响欧洲数学杯 EMC 的邀请，先把最有把握的一题写到底。'},
   {m:12,n:'欧洲数学杯 EMC',side:'invite',min:69,papers:['240|4p7'],level:4,pass:0,sim:true,desc:'法国按第一次测验邀请选手。EMC 与第一次测验共同影响 RMM 机会。本局模拟邀请与题量，不计入终选。'},
   {m:1,n:tests[1],side:'score',papers:['240|3p7'],level:4,pass:0,sim:true,desc:'按往届高级组卷型安排。四小时三道证明，试着把新学的数论工具用在没有专题提示的题目里。'},
   {m:2,n:tests[2],side:'score',papers:['240|3p7','240|2p7'],level:5,pass:0,sim:true,desc:'2027 年计划连续两天。题量和时长按两日模拟卷安排。前三轮表现会影响女生队及其他国际赛席位。'},
   {m:2,n:rmm,side:'invite',min:76,papers:pair(),level:5,pass:0,sim:true,desc:'法国结合第一次测验及 EMC 选六人。本局简化为模拟邀请线，两天成绩均不直接计入法国队终选。'},
   {m:4,n:'POFM 第四次测验',side:'score',papers:['240|3p7'],level:5,pass:0,sim:true,desc:'三至四月之间安排，本局定在四月并参考往届高级组三题卷。保住完整证明，再处理尚未解决的分支。'},
   {m:5,n:bal,side:'invite',min:72,papers:['270|4p10'],level:5,pass:0,sim:true,desc:'法国参考前三次测验选六人，本局简化邀请条件。四题同卷，每题十分，不直接计入五月终选。'},
   {m:5,n:'POFM 第五次测验 · 法国队终选',papers:['240|3p7'],level:5,pass:60,sim:true,desc:'高级组综合五轮表现选六人。本局按往届五月卷型出题，合并之前四轮的成绩。作业与邀请赛用于训练。'}
  ],
  egmo:{m:3,n:'法国女生队 · 前三轮评选',from:tests.slice(),papers:['240|4p7','240|3p7','240|3p7','240|2p7'],level:4,pass:48,sim:true,desc:'按高级组前三轮测验选出四人。本局取三轮得分率均值模拟，二月的两天算作一轮。'},
  sources:[
   ['POFM 赛历及各队选拔','https://maths-olympiques.fr/?page_id=23014'],
   ['秋季杯初轮','https://maths-olympiques.fr/?p=22891'],
   ['初轮人数与二轮要求','https://maths-olympiques.fr/?p=22966'],
   ['二轮年级线及试题','https://maths-olympiques.fr/?p=22983'],
   ['五轮选拔往届试卷','https://maths-olympiques.fr/?page_id=479'],
   ['分组网课','https://maths-olympiques.fr/?page_id=6552'],
   ['远程作业与讲评','https://maths-olympiques.fr/?p=23191']
  ]
 });
 ROUTES.push({
  id:'FIN',name:'芬兰',tier:5,style:'开放周末营',
  focus:'学校赛事与周末营并行。线上讨论没有分数，营内测试和北欧赛却会影响选拔。',
  env:'初中可做 16 封函授练习，交回后获反馈和下一封。高中可申请加入芬兰语讨论组，约两周一次，由教练带领讨论，不打分。周末营也欢迎零竞赛经验的学生。',online:'芬兰奥训基础课与 Discord 讨论',
  events:[
   {m:10,n:'MAOL 校内初赛',papers:['120|5p6'],level:2,pass:48,sim:true,desc:'请数学老师报名。各组难度不同，优秀的初中生也能提前试高中卷。本局模拟五题，走全国赛与营考并行的路线。'},
   {m:12,n:'Päivölä 冬季周末营',side:'camp',papers:[],level:2,pass:0,desc:'你可以从任何一次周末营开始。带上做不完的几何题，和同伴对比各自添加的辅助线。'},
   {m:1,n:'MAOL 全国决赛',papers:['180|5p6'],level:3,pass:41,sim:true,desc:'各组优秀选手同卷。本局参照往届三小时五题，按成绩模拟后续选拔资格。实际还会看其他竞赛及训练测验。'},
   {m:2,n:'Päivölä 周末营测验',side:'score',papers:['150|3p7'],level:3,pass:0,sim:true,desc:'营内测验是选队依据之一。本局用一次模拟卷代表多次测验，成绩计入终选。线上讨论不计分。'},
   {m:4,n:'北欧数学竞赛 NMC',side:'score',min:52,papers:['240|4p5'],level:4,pass:0,sim:true,desc:'各国最多二十人，可在本校考试。四小时四题，每题五分。实际邀请兼看 MAOL 和训练表现，本局简化邀请线及终选权重。'},
   {m:5,n:'Päivölä 选拔周 · 芬兰队终选',papers:pair(),level:5,pass:45,sim:true,desc:'五月在营中上课和考试。真实选队综合考察竞赛与选拔卷，本局用两张模拟卷连同此前的计分赛选六人。'}
  ],
  egmo:{m:3,n:'芬兰女生队 · 冬季选拔',from:['Päivölä 周末营测验'],papers:['150|3p7'],level:3,pass:43,sim:true,desc:'芬兰会参考冬季营考选女生队。本局用二月营考成绩模拟邀请，不另加试。'},
  sources:[
   ['芬兰奥训日历','https://matematiikkakilpailut.fi/aikataulu/'],
   ['MAOL 赛制与历年卷','https://kurssi.matematiikkakilpailut.fi/kilpailut.html'],
   ['北欧赛规程','https://matematiikkakilpailut.fi/PM/nmcrules'],
   ['选拔与参赛要求','https://matematiikkakilpailut.fi/kilpailut/'],
   ['开放营和选拔周','https://matematiikkakilpailut.fi/kaytanto/'],
   ['含女生队的营考记录','https://matematiikkakilpailut.fi/uutiset/'],
   ['公开基础课','https://kurssi.matematiikkakilpailut.fi/'],
   ['在线讨论与函授','https://matematiikkakilpailut.fi/valmennus/']
  ]
 });
 ROUTES.push({
  id:'IRL',name:'爱尔兰',tier:4,style:'大学中心培养',
  focus:'错过校内首轮仍可联系大学中心。全国决赛同日两卷，随后两场测试争六席。',
  env:'秋季可联系六处大学中心，参加志愿教师的数学拓展班。在线课程有入门、几何和提高内容，可把写好的解答寄给授课老师，请对方指出需要补证的地方。',online:'爱尔兰数学拓展课 Maths Enrichment',
  events:[
   {m:9,n:'IrMO 校内首轮',papers:['30|10q1'],level:1,pass:0,sim:true,desc:'本局采用十题模拟卷。未参加也可以联系大学中心报名。这里默认选择接受直接报名的中心，不设淘汰线。'},
   {m:10,n:'大学数学拓展班',side:'camp',papers:[],level:2,pass:0,desc:'十月至十二月练习在课堂上解释自己的想法。部分中心另有入学测验，及早确认一月全国赛的报名方式。'},
   {m:1,n:ir,papers:['180|5p10','180|5p10'],level:3,pass:47,sim:true,desc:'同一天上午、下午各五题，时长和分值参照往届。2025 年全国前 25 名获邀入营，前 13 名参加选队考试。本局以选队资格判定晋级。'},
   {m:2,n:'都柏林大学学院集训',side:'camp',papers:[],level:4,pass:0,desc:'二月至三月在都柏林大学学院集训。和同伴互换证明，找出对方从特例跳到一般情形的那一步。'},
   {m:3,n:'爱尔兰队选拔 · 两日总分',papers:pair(),level:5,pass:53,sim:true,desc:'候选组约十二人，以两场选拔测验总分决定六席。本局参考 2025 年的三月日程，题量和时长按 IMO 模拟。'}
  ],
  egmo:{m:2,n:'爱尔兰女生队 · 中心评选',from:[ir],papers:['180|5p10','180|5p10'],level:3,pass:45,sim:true,desc:'女生队由各地数学拓展中心的竞赛选出。本局用一月全国决赛的两卷总成绩模拟邀请。'},
  sources:[
   ['IrMO 参赛与选队','https://www.irmo.ie/'],
   ['校内首轮','https://www.irmo.ie/Round-1.html'],
   ['历年原卷','https://www.irmo.ie/problems.html'],
   ['数学拓展中心','https://www.irmo.ie/SME.html'],
   ['2025 领队报告','https://www.irmo.ie/IMO2025report.pdf'],
   ['2026 选拔与集训','https://www.irishmathstrust.com/post/highlights-of-the-year-2025-2026'],
   ['女生队选拔','https://www.irishmathstrust.com/mathematical-olympiads'],
   ['线上拓展课程','https://www.irishmathstrust.com/maths-enrichment-ireland']
  ]
 });
 ROUTES.push({
  id:'ROU',name:'罗马尼亚',tier:3,style:'分年级赛与加试',
  focus:'高年级全国赛会遇到微积分。通过后转向国际奥赛证明，首次加试还决定巴尔干赛席位。',
  env:'可读数学学会的 Gazeta Matematică 练习投稿。Upper.Math 十一年级分析课和代数课可分别选直播或录播。面向七至十二年级的 HiPerMath 免费线上项目另有选拔。',online:'Upper.Math 分科课与 HiPerMath',
  events:[
   {m:1,n:'ONM 地方赛',papers:['180|3p10 1c10'],level:2,pass:60,sim:true,desc:'本局从校内推荐后开始。地方可用选择、解答或混合卷，这里按七年级以上三小时四道解答模拟。高年级含微积分，得分按卷面简化。'},
   {m:2,n:rmm,side:'invite',min:90,papers:pair(),level:5,pass:0,sim:true,desc:'布加勒斯特举办的国际邀请赛。本局以地方赛高分模拟邀请，成绩不影响 ONM 晋级，也不并入选拔总分。'},
   {m:3,n:'ONM 县级赛',papers:['180|1c10 3p10'],level:3,pass:67,sim:true,desc:'同年级全国同卷。常规名额分县及布加勒斯特各区，另有全国增补。县级第一同分时先比满分题数。本局简化折分与名额。'},
   {m:3,n:'ONM 全国赛',papers:['240|1c10 3p10'],level:4,pass:61,sim:true,desc:'按年级命题。2026 年十二年级卷有从格点计数转到积分的极限题。本局参照三月赛期与四题卷，按卷面分模拟首次加试资格。'},
   {m:4,n:'高级组第一次加试',papers:['270|4p7'],level:5,pass:50,sim:true,desc:'从分年级卷转向共同的国际竞赛题。参照 2026 年四题卷，时长模拟。2026–27 规程规定扩大集训队常规上限 25 人，前六人另组巴尔干赛队。'},
   {m:5,n:bal,side:'invite',min:71,papers:['270|4p10'],level:5,pass:0,sim:true,desc:'首次高级组加试前六名有资格代表罗马尼亚参赛。本局以该场得分率近似前六门槛。巴尔干赛成绩不替代后续加试。'},
   {m:5,n:'高级组加试 · 缩编集训队',papers:['270|4p7'],level:5,pass:55,sim:true,desc:'2026–27 学年精简队常规上限十二人，末位同分另有规则。本局用一场四题卷模拟缩编，实际看加试累计成绩。'},
   {m:6,n:'罗马尼亚队终选',papers:pair(),level:5,pass:60,sim:true,desc:'实际按加试累计分排名，也考虑集训参与、完整解题和书写。本局以两张模拟卷决出六个席位，六月和卷型均为游戏设定。'}
  ],
  egmo:{m:2,n:'罗马尼亚女生队 · 双日选拔',papers:['270|4p7','270|4p7'],level:4,pass:49,sim:true,desc:'一至二月从八至十二或十三年级、曾获全国赛银牌及以上的女生中选四人。本局模拟已有参选资格，参考 2024 年两天各四题。'},
  sources:[
   ['教育部 2026–27 规程','https://edu.ro/sites/default/files/2026-11/Regulament_Specific_ONM_2026_2027.pdf'],
   ['数学学会真题与加试','https://ssmr.ro/onm2026'],
   ['十二年级试题与评分','https://ssmr.ro/files/onm2026/faza_nationala/12_solutii_bareme_ONM_2026.pdf'],
   ['女生选拔往例','https://ssmr.ro/files/onm2024/Regulament_EGMO_2024.pdf'],
   ['RMM 竞赛规程','https://rmms.lbi.ro/rmm2026/index.php?id=regulation'],
   ['学会刊物','https://ssmr.ro/publicatii/gmb/informatii'],
   ['分析与代数网课','https://upper.school/curs/matematica-olimpiada-clasa-11/'],
   ['进阶线上课程','https://upper.school/inscrieri-hipermath-editia-a-viii-a-2026-2027/']
  ]
 });
})();
