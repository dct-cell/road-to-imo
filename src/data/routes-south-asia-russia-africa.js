(() => {
  const egmoHistory = ['EGMO 参赛记录', 'https://www.egmo.org/countries/'];
  const tests = n => Array(n).fill('270|3p7');

  ROUTES.push({
    id:'IND', name:'印度', tier:2, style:'分区分年级',
    focus:'地区赛同分要回看初赛，全国赛同分先数满分题。还剩十分钟，补完一题还是开新题？',
    env:'各赛区组织全国赛前集训，部分学校系统单列赛区。ALLEN 有面向八至十一年级的直播班。十二年级单列 B 组，备赛时要重新对照名额。',
    online:'ALLEN 竞赛直播课',
    events:[
      {m:9,n:'IOQM 全国资格赛',papers:['180|10q2 10q3 10q5'],level:2,pass:40,
        desc:'30 道数值题，最后十题占一半分值。按 2026 年初赛规则，各赛区八至十一年级和十二年级常规名额分别为 200 和 40，另须过最低线。'},
      {m:11,n:'RMO 地区数学奥赛',papers:['180|6p17'],level:3,pass:46,
        desc:'从填数改为完整证明。按 2026 年赛制，A、B 组常规名额为 30 和 6，压线同分看 IOQM 成绩，另有女生增补等资格。'},
      {m:12,n:'INMOTC 赛区集训',papers:[],level:3,pass:0,side:'camp',sim:true,
        desc:'本局把地区培训安排在十二月。抽一篇已经做对的题，请同伴找出你省略了哪条理由。'},
      {m:1,n:'INMO 印度全国数学奥赛',papers:['270|6p17'],level:4,pass:57,
        desc:'2027 届常规名额为 A 组 48 人、B 组 12 人，A 组再增补 5 名女生。末位同分先看满分题数。每道证明都值得留几分钟检查。'},
      {m:3,n:'APMO 亚太数学奥赛',papers:['240|5p7'],level:4,pass:0,side:'invite',sim:true,
        desc:'模拟受邀参赛，参考 2026 年 INMO 获奖者等的参赛资格。五道证明共用四小时，本局成绩不计入终选。'},
      {m:5,n:'IMOTC 国家队选拔营',papers:tests(4),level:5,pass:68,sim:true,
        desc:'四五月集训期间有多场测试。本局用四张模拟卷合计选六人，开营后先前的奖项不折成加分。'}
    ],
    egmo:{m:12,n:'EGMOTC 女生选拔营',papers:tests(2),level:4,pass:56,sim:true,
      desc:'印度另邀符合条件的女生参加十二月集训。游戏把邀请资格和营内测验简化为两卷，争取四月 EGMO 席位。'},
    sources:[
      ['印度 2026–27 赛历','https://olympiads.hbcse.tifr.res.in/mathematical-olympiad-2026-2027/'],
      ['历年试题与解答','https://olympiads.hbcse.tifr.res.in/past-papers-sample-questions/'],
      ['全国赛入营条件','https://olympiads.hbcse.tifr.res.in/wp-content/uploads/2026/12/elandselcriteria2027.pdf'],
      ['地区集训与国家选拔','https://olympiads.hbcse.tifr.res.in/stages-of-mathematical-olympiad/'],
      ['ALLEN 课程','https://allen.in/olympiad/excel-in-international-maths-olympiad-with-our-online-coaching'],
      ['女生选拔与赛程','https://olympiads.hbcse.tifr.res.in/wp-content/uploads/2026/10/Brochure-Maths-Olympiad-2026-27.pdf'],
      ['APMO 邀请条件示例','https://olympiads.hbcse.tifr.res.in/inmo-results-2026/']
    ]
  });

  ROUTES.push({
    id:'IRN',name:'伊朗',tier:3,style:'四科单独考',
    focus:'夏季有四张单科卷，随后再考两张综合卷。哪一科最怕连续遇到三道证明？',
    env:'参考伊朗第 42 届赛制，第二轮后有 80 人进入第三轮。当地可用 IRYSC 的波斯语资料和在线课程备考。进营后四科都要能独立完成一整张卷。',
    online:'IRYSC 波斯语竞赛课',
    events:[
      {m:2,n:'伊朗全国数学奥赛初选',papers:['210|25q1'],level:2,pass:42,sim:true,
        desc:'参考第 42 届，选择与短答共 25 题，限时三个半小时。两类题在游戏中按每题一分结算。'},
      {m:4,n:'全国奥赛第二轮',papers:tests(2),level:3,pass:50,sim:true,
        desc:'四月连续两天，每天三道证明、四个半小时。游戏按每题七分换算，合计决定下一轮资格。'},
      {m:7,n:'夏季专题训练',papers:[],level:4,pass:0,side:'camp',sim:true,
        desc:'本局集中安排在七月。把四科最近丢分最多的一步写清楚，下一轮每一科都有一整天的考题。'},
      {m:8,n:'第三轮 · 四科与综合',papers:tests(6),subjects:['A','C','G','N',null,null],level:4,pass:57,sim:true,
        desc:'第 42 届先考代数、组合、几何、数论四张专题卷，另有两张综合卷，共 18 题。本局模拟考试月份、时长与权重，争取进入金牌组。'},
      {m:2,n:'RMM 罗马尼亚数学大师赛',papers:tests(2),side:'invite',level:5,pass:0,sim:true,
        desc:'参考 2026 年伊朗学生在线参赛的记录，模拟获得邀请。两天难题连续上场，第一天没做出来的题留到赛后再想。'},
      {m:3,n:'APMO 亚太数学奥赛',papers:['240|5p7'],side:'invite',level:4,pass:0,sim:true,
        desc:'参考伊朗近年参赛记录，模拟获邀。练习在四小时内安排五道证明，成绩不直接带入本局终选。'},
      {m:4,n:'伊朗国家队选拔',papers:tests(4),level:5,pass:60,sim:true,
        desc:'第 42 届有 14 人获金牌，终选共四天十二题。本局把这四场安排在次年四月，合计争夺六席。'}
    ],
    egmo:{m:1,n:'EGMO 女生选拔 · 模拟邀请',papers:tests(2),level:4,pass:54,sim:true,
      desc:'伊朗曾于 2014 年参赛。本局假设重新获得邀请，选拔月份与试卷均为游戏设定。'},
    sources:[
      ['第 42 届赛制与试题册','https://www.scribd.com/document/1045360268/IRN-Booklet-2025'],
      ['伊朗往届全国卷','https://www.imomath.com/othercomp/Irn/IrnMO106.pdf'],
      ['往届选拔卷','https://artofproblemsolving.com/downloads/printable_post_collections/3824471'],
      ['RMM 在线参赛记录','https://rmms.lbi.ro/rmm2026/index.php?id=confirm_participation'],
      ['亚太赛参赛记录','https://www.apmo-official.org/country_report/IRN/2026'],
      ['IRYSC 学习资源','https://www.irysc.com/'],egmoHistory
    ]
  });

  ROUTES.push({
    id:'RUS',name:'俄罗斯',tier:2,style:'跨年累计选拔',
    focus:'两次全国决赛作用不同。第一次争取进营，第二次所有候选人都要做十一年级卷。',
    env:'以莫斯科赛区高年级为例。集训时新老队员分班上课，选拔同卷，候选人平时还能收到远程习题。第二档为游戏设定，未用缺届成绩计算中位数。',
    online:'Mathus 竞赛专题网课',
    events:[
      {m:10,n:'全俄中学生奥赛 · 校级',papers:['120|8q7'],level:1,pass:42,
        desc:'参考莫斯科十年级场次。先提交有把握的数值答案，再回看分成两个小问的题。'},
      {m:12,n:'全俄中学生奥赛 · 市级',papers:['120|8q7'],level:2,pass:49,sim:true,
        desc:'参考莫斯科高年级卷。八道短答中有分步给分的小问，游戏按整题计分。其他地区题量和时长可能不同。'},
      {m:2,n:'全俄中学生奥赛 · 地区级',papers:['235|5p7','235|5p7'],level:3,pass:54,
        desc:'参考 2026 年地区卷。分年级作答，连续两天，每场 235 分钟。这里需要把短答题里省下的推理写出来。'},
      {m:4,n:'全俄决赛 · 本年级',papers:['300|4p7','300|4p7'],level:4,pass:59,
        desc:'两天各四题。本轮争取五月的后备队员选拔资格。下个赛季再进这间考场时，卷子会换成最高年级。'},
      {m:5,n:'五月后备选拔',papers:tests(1),level:4,pass:54,sim:true,
        desc:'九、十年级优秀获奖者还有一次争取夏训的机会。现实选拔兼看全国决赛，本局简化成一张模拟卷。'},
      {m:7,n:'夏季集训与考核',papers:tests(4),level:4,pass:57,sim:true,
        desc:'参考教练公布的 21 天夏训，新学员有四场竞赛和专题课。卷型按模拟赛设置，晋级后进入秋冬训练。'},
      {m:10,n:'秋季集训测验',papers:tests(2),level:5,pass:0,side:'score',sim:true,
        desc:'秋营两场成绩会带入终选。本局以两张三题卷模拟，按游戏权重累计。'},
      {m:1,n:'冬季集训测验',papers:tests(2),level:5,pass:0,side:'score',sim:true,
        desc:'实际选拔会在秋冬营后缩小候选范围。本局保留两场积分，不另设这一轮淘汰。'},
      {m:2,n:'罗马尼亚大师赛同卷测验',papers:tests(2),level:5,pass:0,side:'score',sim:true,
        desc:'参考教练介绍的选拔办法，候选人可异地做同卷。本局模拟积分，不代表获得赴罗马尼亚参赛的邀请。'},
      {m:4,n:'全俄决赛 · 十一年级',papers:['300|4p7','300|4p7'],level:5,pass:0,side:'score',sim:true,
        desc:'国家队候选人统一写十一年级卷。两天八题，成绩按本局权重计入选拔。'},
      {m:5,n:'五月营 · 六席终选',papers:tests(2),level:5,pass:68,sim:true,
        desc:'最后两场。秋营、冬营、大师赛同卷、全国决赛和五月营合看，本局简化了各场权重和边缘同分规则。'}
    ],
    egmo:{m:2,n:'EGMO 女生选拔 · 模拟邀请',papers:tests(2),level:4,pass:58,sim:true,
      desc:'俄罗斯曾以代表队名义参赛至 2021 年。本局另设假想邀请，选拔时间和卷型均为模拟。'},
    sources:[
      ['莫斯科赛历与历年卷','https://olympiads.mccme.ru/vmo/'],
      ['地区赛时间','https://vos.olimpiada.ru/upload/files/files-2025-26/region/procedure/proc-math-reg-2026.pdf'],
      ['国家队教练介绍选拔','https://www.mathnet.ru/php/archive.phtml?jrnid=rm&option_lang=rus&paperid=10230&wshow=paper'],
      ['Mathus 网课','https://mathus.ru/webinars/egestudy/matholymp.php'],egmoHistory
    ]
  });

  ROUTES.push({
    id:'VNM',name:'越南',tier:2,style:'地方组队与全国赛',
    focus:'河内先考两张四题卷。全国赛第二天变成三道大题，分值也随之改变。',
    env:'以河内选拔为例，各地选拔办法有差别。进入地方队后可参加集中训练。Titan Hà Nội 为外地代表队开设 Zoom 课程，四科之外还有分析与考前模拟。',
    online:'Titan Hà Nội · VMO 冲刺课',
    events:[
      {m:9,n:'河内市选拔 · B 组',papers:['180|4p5','180|4p5'],level:3,pass:51,sim:true,
        desc:'参考 2026 年河内选拔，B 组用于组建全国赛代表队。两天各四题、各 20 分。本局模拟时间与小题分值。'},
      {m:10,n:'地方队集训',papers:[],level:3,pass:0,side:'camp',sim:true,
        desc:'模拟地方队训练月。部分课程单列分析，练习时既要会估计数列，也要能解释极限为什么存在。'},
      {m:12,n:'VMO 全国优秀学生选拔赛',papers:['180|1c5 3p5','180|1p7 1p6 1p7'],level:4,pass:57,
        desc:'按 2025–26 学年卷型。两天各三小时，首日含分析题，四题每题五分。次日三题依次七、六、七分，两天总分相同。'},
      {m:3,n:'APMO 亚太数学奥赛',papers:['240|5p7'],level:4,pass:0,side:'invite',sim:true,
        desc:'2026 年受邀者包括全国赛一等奖选手和上届队员。本局模拟获邀参赛，亚太赛与国家队选拔分别计成绩。'},
      {m:3,n:'越南国家队选拔',papers:tests(2),level:5,pass:68,sim:true,
        desc:'2026 年数学组有 50 人参加选拔。两天各四个半小时，本局按每题七分换算，争取进入六人名单。'}
    ],
    egmo:null,
    sources:[
      ['河内市选拔与原卷','https://vnexpress.net/de-va-loi-giai-mon-toan-thi-chon-doi-tuyen-quoc-gia-cua-ha-noi-ngay-2-5120509.html'],
      ['全国赛原卷与答案','https://bcp.cdnchinhphu.vn/334894974524682240/2026/1/19/01-toan-1768812781454883908100.pdf'],
      ['越南教育部门选拔公告','https://vqa.moet.gov.vn/vi/news/tin-tuc-su-kien/khai-mac-ki-thi-chon-doi-tuyen-olympic-khu-vuc-va-quoc-te-nam-2026-249.html'],
      ['APMO 邀请与计分','https://vqa.moet.gov.vn/vi/news/tin-tuc-su-kien/thong-tin-ve-ky-thi-olympic-toan-hoc-chau-a-thai-binh-duong-nam-2026-248.html'],
      ['Titan 代表队课程','https://titanhanoi.vn/khoa-hoc/tang-toc-vmo/']
    ]
  });

  ROUTES.push({
    id:'ZAF',name:'南非',tier:4,style:'三级竞赛与跨年训练',
    focus:'两轮选择题后突然要写四小时证明。七月决赛结束，距离正式组队还要再跨一个年。',
    env:'以 SAMO 高年级组为例。Siyanqoba 培训点多数设在大学。选手还要完成作业、参加十二月和四月的训练营。校外可用直播小班补习选择题与证明。',
    online:'EduGlobal · SAMO 在线小班',
    events:[
      {m:3,n:'SAMO 校内首轮',papers:['60|20q5'],level:1,pass:50,
        desc:'每题平均三分钟，学校教师阅卷。达到 50% 即可晋级。遇到难题时先保住已经看懂的题。'},
      {m:5,n:'SAMO 第二轮 · 高年级',papers:['120|10q3 10q4 5q6'],level:2,pass:56,sim:true,
        desc:'高年级组十至十二年级同卷，共 25 道选择。参考往年分段计分，高低年级组各约 100 人进入决赛。'},
      {m:7,n:'SAMO 全国决赛 · 高年级',papers:['240|6p7'],level:3,pass:50,sim:true,
        desc:'高年级组四小时六道证明。本局折成每题七分，成绩用于争取下一届培训资格。'},
      {m:12,n:'十二月训练营',papers:[],level:3,pass:0,side:'camp',
        desc:'从今年的竞赛转入下一年的选拔。营内要学会把自己的证明讲给别人听，再检查作业里反复出现的错误。'},
      {m:2,n:'训练队阶段测验',papers:['180|4p7'],level:3,pass:0,side:'score',sim:true,
        desc:'训练队会结合课后作业、测验和持续参与情况考察选手。本局用二月的一张模拟卷代表这部分成绩。'},
      {m:4,n:'四月营 · 国家队选拔',papers:tests(2),level:4,pass:53,sim:true,
        desc:'参考集训与平时表现选队，游戏用两场模拟测试结合阶段成绩选六人。泛非奥赛另外组队，两项资格分开。'}
    ],
    egmo:{m:1,n:'JIMCOBSA 女生选拔',papers:tests(2),level:3,pass:48,sim:true,
      desc:'南非在 2025、2026 年参加 EGMO。此线另由 JIMCOBSA 组织，本局假设邀请和经费到位，模拟一月两场选拔。'},
    sources:[
      ['SAMO 赛制与日历','https://www.samf.ac.za/en/sa-mathematics-olympiad'],
      ['高年级组第二轮原卷','https://learning.bishops.org.za/maths/wp-content/uploads/sites/139/2019/06/s2q2019.pdf'],
      ['2022 年南非全国卷','https://artofproblemsolving.com/downloads/printable_post_collections/3101034.pdf'],
      ['培训与作业','https://samf.ac.za/en/olympiad-training-programme-2'],
      ['2026 年选队公告','https://www.samf.ac.za/en/from-classroom-to-world-stage-south-africas-maths-teams-announced'],
      ['JIMCOBSA 女生项目','https://moodle.jimcobsa.co.za/'],
      ['EduGlobal 课程','https://eduglobalinstitute.com/south-african-mathematics-olympiad-samo-course']
    ]
  });
})();
