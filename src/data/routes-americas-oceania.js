(() => {
  const day='270|3p7', imo=n=>Array(n).fill(day), apmo='240|5p7';
  ROUTES.push({
    id:'USA',name:'美国',tier:1,style:'跨学年选拔',
    env:'学校或数学社团组织备赛。网课可以补足薄弱专题，记得给作业和独立思考留足时间。',
    focus:'你第一次考 USAMO 时，上一届的候选人也在考同一张卷子。他们争今年的席位，你争夏令营邀请。',
    online:'竞赛网课与公开讲义',
    events:[
      {m:11,n:'AMC 10/12',papers:['75|25q6'],level:2,pass:67,sim:true,
        desc:'本局选一卷。2026 年 A、B 卷在 11 月 5 日和 13 日，合资格者可分日考两次。答对 6 分，空题 1.5 分。美加常规 AIME 线为 AMC 10 的 100 分或 AMC 12 的 85 分。'},
      {m:2,n:'AIME',papers:['90|8q1','90|7q1'],level:3,pass:70,
        desc:'按 2027 年美加赛区，考日须满 13 岁，2 月 5 至 6 日间考一次。两段独立计时，交出前 8 题后不能回看。晋级主要看 AIME 原始分，边缘同分再比两段修正标准分之和。'},
      {m:3,n:'USAJMO / USAMO',papers:imo(2),level:4,pass:63,sim:true,
        desc:'2027 年 3 月 20 至 21 日，两组共邀 400 余人。通常 AMC 10 走少年组，AMC 12 走公开组。本局合并两组晋级条件，符合额外资格的优胜者争取暑期 MOP 邀请。'},
      {m:6,n:'MOP 暑期训练营',papers:[],level:4,pass:0,side:'camp',
        desc:'首次进营，从这里开始备战下一届。2027 年夏入营通常瞄准 2028 届。后续借用已公布的 2027 届规则模拟，未来届次可能调整。'},
      {m:6,n:'TSTST 候选组选拔',papers:imo(3),level:5,pass:60,sim:true,
        desc:'按 2027 届，MOP 营员和另获特邀者一周内考三场。至少 24 名合资格选手进入候选组。争 IMO 席位时，这 63 分只影响候选资格，入组后重新计分。'},
      {m:12,n:'美国十二月 TST',papers:[day],level:5,pass:0,side:'score',weight:1,sim:true,
        desc:'沿用 2027 届算法。国选指数满分 126，这场占 21 分。即使开局失手，仍有四次计分机会。'},
      {m:1,n:'美国一月 TST',papers:[day],level:5,pass:0,side:'score',weight:1,sim:true,
        desc:'这张卷再计 21 分。两场 TST 的原始分还会加倍计入 EGMO 选拔。'},
      {m:2,n:'RMM 首日选拔卷',papers:[day],level:5,pass:0,side:'score',weight:1,sim:true,
        desc:'IMO 候选组同做罗马尼亚大师赛首日卷，匿名阅卷，计 21 分。随队出访另选，做这张卷子不代表获得出访资格。'},
      {m:3,n:'APMO 亚太赛',papers:[apmo],level:5,pass:0,side:'score',weight:1,sim:true,
        desc:'五道证明共 35 分，乘 0.6 后计入国选，最多贡献 21 分。比起前三次选拔，读题和取舍要更快。'},
      {m:3,n:'USAMO 终选计分卷',papers:imo(2),level:5,pass:74,weight:2,sim:true,
        desc:'候选组受邀再考 USAMO，满分 42。加上两次 TST、RMM 首日和折算后的 APMO，按综合成绩邀请六人。本局沿用 2027 届权重模拟。'}
    ],
    egmo:{m:1,yearOffset:2,n:'美国 EGMO 综合选拔',from:['TSTST 候选组选拔','美国十二月 TST','美国一月 TST'],fromWeights:[3,2,2],papers:imo(2),level:5,pass:63,sim:true,
      desc:'按 2027 届，合资格 TSTST 考生可竞争 EGMO。原始分按 TSTST 加两倍的十二月和一月 TST 之和计算，取四人。本局复用主线成绩，简化单独获邀的情况。'},
    sources:[
      ['MAA 邀请赛','https://maa.org/maa-invitational-competitions/'],
      ['美国奥赛历年卷与解答','https://web.evanchen.cc/problems.html'],
      ['国选与 EGMO','https://maa.org/wp-content/uploads/2026/08/2027-International-Team-Selection-and-Travel-Policies-Document.pdf'],
      ['分组规则','https://maa.org/wp-content/uploads/2026/11/2026-27-USAMO_USAJMO-Policies.pdf'],
    ]
  });
  ROUTES.push({
    id:'CAN',name:'加拿大',tier:3,style:'公开赛与多场邀请',
    env:'滑铁卢大学 Math Circles 有免费拓展课。六至十年级可选线上或面授，十一、十二年级以面授为主。冲击国家队时，还要自己安排长证明的反馈。',
    focus:'COMC 前八题和最后四题各占 40 分。赶紧拿下短答，还是留时间把最后一题的证明写完整？',
    online:'滑铁卢大学 Math Circles',
    events:[
      {m:10,n:'COMC 加拿大公开赛',papers:['150|4q4 4q6 4p10'],level:2,pass:67,sim:true,
        desc:'2026 年加拿大赛区 10 月 29 日开考。前八题答数正确即可得满分，本局略去写出部分过程的分数。后四题必须完整作答。2027 年起取消复活赛。'},
      {m:2,n:'CanMO 加拿大数学奥林匹克',papers:['180|5p7'],level:4,pass:48,weight:1,sim:true,
        desc:'2027 年 2 月 25 日。COMC 竞争组约 75 至 100 名合资格学生获邀，另有省级渠道。少年组 CJMO 是另一项赛事。本局把 CanMO 作为受邀国选的主线，所占权重为模拟值。'},
      {m:3,n:'APMO 亚太赛',papers:[apmo],level:4,pass:0,side:'score',weight:1,sim:true,
        desc:'2027 年 3 月 8 日。实际参赛另受邀请，COMC 也是邀请依据。本局模拟获得邀请，并将这场成绩计入国选。'},
      {m:4,n:'加拿大 IMO 选拔测试',papers:[day],level:5,pass:60,weight:1,sim:true,
        desc:'参考 2025 届综合考虑 CanMO、APMO 和选拔测试的做法。本局模拟四月考三题，三项按得分率等权合计，选六人。'}
    ],
    egmo:{m:1,n:'加拿大 EGMO 选拔测试',papers:[day],level:4,pass:54,sim:true,
      desc:'通常在一月线下举行，综合过往 CanMO、CJMO、COMC 等表现邀请约 10 至 16 人。获邀后要在 72 小时内确认。本局模拟资格、题量与分数，实际成绩不公开。'},
    sources:[
      ['加拿大数学会赛历','https://cms.math.ca/competitions/'],
      ['COMC 2026 原卷','https://cms.math.ca/wp-content/uploads/2026/11/COMC-2026-Problems-en.pdf'],
      ['CanMO 赛制与往年卷','https://cms.math.ca/competitions/cmo/'],
      ['2025 届选拔记录','https://cms.math.ca/wp-content/uploads/2025/08/2025-Samuel-Beatty-Report-1.pdf'],
      ['EGMO 章程','https://cms.math.ca/wp-content/uploads/2026/10/Canadian-EGMO-Team-Selection-Regulations-ENG.pdf'],
      ['滑铁卢大学数学拓展课','https://cemc.uwaterloo.ca/workshops/student-workshops/math-circles']
    ]
  });
  ROUTES.push({
    id:'BRA',name:'巴西',tier:3,style:'全国赛分数带入国选',
    env:'可按年级选葡语 POTI 讲义和模拟卷。地方奥赛、上年 OBMEP 全国金牌、当年 Jacob Palis Júnior 奖牌等都可能带来 OBM 邀请。本局走最后一种。',
    focus:'高中组 OBM 成绩可以带进国选。全国赛已够晋级，还要不要花半小时攻最后一题？',
    online:'POTI 分级讲义与模拟卷',
    events:[
      {m:5,n:'Jacob Palis Júnior 选拔赛',papers:['90|5q3 5q4 5q5'],level:2,pass:64,desc:'按 2026 年 5 月 29 日校内赛，前、中、后五题每题依次值 3、4、5 分，奖牌得主可获当年 OBM 对应组别的邀请。'},
      {m:10,n:'OBM 巴西数学奥林匹克',papers:['270|3p50','270|3p50'],level:4,pass:43,weight:3,sim:true,desc:'按 2026 年 10 月 8 至 9 日高中组卷。获奖牌或荣誉奖有机会进国选。本局采用高中组得分率，三试制下 OBM 占 30%，其他年级折算从简。'},
      {m:1,n:'巴西奥林匹克周',papers:[],level:4,pass:0,side:'camp',sim:true,desc:'2027 年 1 月 24 至 30 日举办。本局模拟获得邀请，利用这一周练习给同伴讲清证明。'},
      {m:2,n:'RMM 罗马尼亚大师赛',papers:imo(2),level:5,pass:0,side:'invite',sim:true,desc:'2026 年按上一届 OBM 高中组成绩邀请至多六名合资格选手。本局模拟受邀，成绩不计入 IMO 国选。'},
      {m:3,n:'巴西国选第一试',papers:[day],level:5,pass:0,side:'score',weight:2,sim:true,desc:'沿用 2026 届三试日程，3 月 3 日首试，占 20%。本局模拟单日三题。'},
      {m:3,n:'第二试 · APMO',papers:[apmo],level:4,pass:0,side:'score',weight:2,sim:true,desc:'按 2026 届安排，3 月 9 日的亚太赛兼作第二试，占 20%，按本卷满分折算。'},
      {m:3,n:'巴西国选第三试',papers:imo(2),level:5,pass:60,weight:3,sim:true,desc:'按 2026 届三试方案，3 月 30 至 31 日连考，末试占 30%。与 OBM、首试和 APMO 合计后取六人。四试制权重会变。'}
    ],
    egmo:{m:2,n:'巴西 EGMO 两场选拔',papers:imo(2),level:4,pass:54,sim:true,desc:'参考 2026 年 2 月 5 至 6 日。OBM 或女生赛 TM² 的合资格获奖者受邀。两次各半，首试前二十才批第二卷。本局模拟卷型，合并两试选四人。'},
    sources:[['OBM 赛历','https://www.obm.org.br/informacoes-gerais/calendario/'],['OBM 与入围赛历年卷','https://www.obm.org.br/como-se-preparar/provas-e-gabaritos'],['参赛渠道','https://www.obm.org.br/informacoes-gerais/como-participar/'],['国选与 EGMO 权重','https://www.obm.org.br/content/uploads/2026/02/Regulamento_Processo_Seletivo_2026.pdf'],['2026 年三试日期','https://www.obm.org.br/2026/02/17/seletivas-para-competicoes-internacionais-2026/'],['POTI 讲义','https://poti.impa.br/index.php/site/material']]
  });
  ROUTES.push({
    id:'AUS',name:'澳大利亚',tier:3,style:'南半球跨年集训',
    env:'学校数学拓展、澳洲 AMC 或 AIMO 都可能带来州级培养机会。AMO 由各州负责人邀请，另有导师通信练习。每年一月底要收好假期作业，去州考点参加选拔。',
    focus:'夏赛争秋营，冬赛争决赛。到了十二月，别让暑假彻底打断训练，选拔就在新学年开头。',
    online:'AMT 暑期通信训练',
    events:[
      {m:2,n:'AMO 夏季赛',papers:['180|6p7'],level:3,pass:0,side:'invite',sim:true,desc:'按 2026 年改制，约 250 名学生受邀参加，成绩用于秋营和州导师遴选。本局模拟收到邀请。冬季赛另有入口。'},
      {m:4,n:'秋季卓越训练营',papers:[],level:3,pass:0,side:'camp',sim:true,desc:'模拟受邀参加线下营。低年级营员可能获邀参加七月的冬季赛，部分学生也可凭五月训练赛表现获邀。'},
      {m:7,n:'AMO 冬季赛',papers:['180|6p7'],level:3,pass:60,desc:'2026 年 7 月 29 日。约 250 人受邀，三小时写六道证明，凭本次表现竞争约 60 个决赛名额。'},
      {m:9,n:'AMO 全国决赛',papers:['240|4p7','240|4p7'],level:4,pass:49,desc:'2026 年 9 月 1 至 2 日在各州考点连考。四小时四题，给每题的证明和检查都留出余地。决赛影响春营邀请。'},
      {m:11,n:'春季卓越训练营',papers:[],level:4,pass:0,side:'camp',sim:true,desc:'按 2026 年改制，春营约 40 人。游戏模拟营后获邀参加选拔。十二月至次年一月还有通信题单，正式国选在州考点进行。'},
      {m:1,n:'澳洲 TST 第一、二卷',papers:imo(2),level:5,pass:0,side:'score',weight:1,sim:true,desc:'2027 年 1 月 28、29 日，两天各三题。IMO 与 EGMO 选拔同场，本局模拟四卷等权。'},
      {m:2,n:'澳洲 TST 第三、四卷',papers:imo(2),level:5,pass:60,weight:1,sim:true,desc:'2027 年 2 月 1、2 日再考两场。本局按四卷总成绩取六人。本月稍后的 AMO 夏季赛，已经属于下一轮培养。'}
    ],
    egmo:{m:2,n:'澳洲 EGMO 联合选拔',from:['澳洲 TST 第一、二卷','澳洲 TST 第三、四卷'],papers:imo(4),level:5,pass:53,sim:true,desc:'复用一月底、二月初的 TST 成绩。游戏按四张试卷等权模拟 EGMO 遴选，不另加一场考试。'},
    sources:[['AMT 赛制改革','https://amt.edu.au/olympiad-program-update'],['AMO 往年试题','https://amt.edu.au/department/past-papers'],['AMO 邀请与赛程','https://amt.edu.au/amo'],['2027 年选拔和通信训练','https://amt.edu.au/wp-content/uploads/2027-Olympiad-Program-Calendar.pdf'],['学校数学拓展','https://amt.edu.au/maths-for-young-australians']]
  });
  const nz='https://www.mathsolympiad.org.nz/competitions/nzmo/';
  ROUTES.push({
    id:'NZL',name:'新西兰',tier:4,style:'居家研究转限时证明',
    env:'可以先去本地数学工作坊，也可参加每月首个星期三的在线讨论。训练时可以和同伴商量，正式居家卷要自己完成。两轮都不公布个人分数，游戏显示教练估分。',
    focus:'首轮有三周时间研究九题，下一轮只有三小时。你愿意拿几天追一道难题，又给整理草稿留几天？',
    online:'NZMOC 线上数学工作坊',
    events:[
      {m:7,n:'NZMO 首轮居家卷',papers:['1260|9p7'],level:2,pass:39,sim:true,desc:'2026 年 7 月 1 至 22 日，九题均需说明理由，并保留草稿。正式比赛不限累计小时，须独立完成。游戏把三周折成 21 小时，分值为模拟值。'},
      {m:9,n:'NZMO 第二轮',papers:['180|5p7'],level:3,pass:46,sim:true,desc:'2026 年 9 月 11 日，三小时五道等分证明题。实际综合两轮表现选约 30 人参加次年一月营。本局以两次分别过线模拟，分数为教练估计。'},
      {m:11,n:'BMO1 英国邀请卷',papers:['210|6p10'],level:3,pass:0,side:'invite',sim:true,desc:'本地赛历列在 11 月 19 日。本局模拟受邀写英国卷，六题共 60 分。先把一题写完整，再向同伴解释自己的取舍。'},
      {m:1,n:'一月住宿训练营',papers:[],level:4,pass:0,side:'camp',desc:'2027 年 1 月 10 至 16 日。只有参加一月营的学生才有当届选队资格。1 月 15 日公布训练队和 EGMO 队。'},
      {m:1,n:'新西兰候选组选拔',papers:[day],level:4,pass:44,sim:true,desc:'一月营结束前，训练队约留 15 人。游戏用一张三题模拟卷代表营内考核。'},
      {m:2,n:'AMO 澳洲邀请卷',papers:['180|6p7'],level:4,pass:0,side:'score',weight:1,sim:true,desc:'本局模拟二月收到澳洲夏季赛邀请。你有三小时写六题，成绩按模拟权重计入选拔。'},
      {m:3,n:'APMO 亚太赛',papers:[apmo],level:4,pass:0,side:'score',weight:1,sim:true,desc:'本局模拟参加三月亚太赛。四小时五题，先判断哪两题能写出完整证明，再安排其余时间。'},
      {m:4,n:'新西兰代表队终选',papers:[day],level:5,pass:53,weight:1,sim:true,desc:'四月公布正式名单。游戏用一张模拟卷代表最后评估，与 AMO 和 APMO 的得分率等权合计，选六人。'}
    ],
    egmo:{m:1,n:'新西兰 EGMO 营内选拔',from:['新西兰候选组选拔'],papers:[day],level:4,pass:49,sim:true,desc:'实际名单于一月营内公布。游戏用营内模拟卷选四人。五月的女生与非二元性别学生营面向下一轮准备。'},
    sources:[['新西兰赛历','https://www.mathsolympiad.org.nz/calendar/'],['NZMO 历年题与解答',nz],['2026 年居家卷',nz+'files/problems.php?round=1&year=2026'],['2026 年第二轮',nz+'files/problems.php?round=2&year=2026'],['营员资格','https://mathsolympiad.org.nz/competitions/nzmo/nzmo-regulations.pdf'],['线上数学工作坊','https://www.mathsolympiad.org.nz/workshops/']]
  });
})();
