(() => {
  const apmo = ['APMO 各队成绩', 'https://www.apmo-official.org/year_report/2026'];
  const asiaTest = (side, desc) => ({
    m: 3, n: 'APMO 亚太数学奥林匹克', side, papers: ['240|5p7'],
    level: 4, pass: 0, desc, sim: true
  });
  const twoDays = () => ['270|3p7', '270|3p7'];

  ROUTES.push({
    id: 'CHN', name: '中国大陆', tier: 1, style: '分省选拔',
    focus: '一试要稳，二试占总分六成。先争省队席位，到了冬令营再和全国选手同卷竞争。',
    env: '有些学校分年级配教练，也可以靠社团互评和网课备赛。高联直播能回看，想让老师逐篇改证明，报名时要另查作业安排。',
    online: '高联直播与回放、校队远程作业课',
    events: [
      {m: 9, n: '全国高中数学联赛', papers: ['80|8q8 1p16 2p20', '170|2p40 2p50'],
       level: 3, pass: 62, desc: '一试 120 分，二试 180 分，中间休息 20 分钟。省一等奖和省队分别评定。争取冬令营席位，要看你在本赛区的名次。'},
      {m: 11, n: 'CMO 冬令营', papers: ['270|3p21', '270|3p21'],
       level: 4, pass: 64, desc: '两天共 126 分，争取国家集训队席位。先读完当天三题再分时间，难题的关键引理也值得写下来。'},
      {m: 2, n: 'RMM 罗马尼亚数学大师赛', side: 'invite', papers: twoDays(),
       level: 5, pass: 0, sim: true, desc: '参考 2026 年中国队参赛记录，模拟一次受邀参赛。两天各三题，成绩单列，不改变国集名次。'},
      {m: 3, n: '国家集训队第一阶段', papers: Array(4).fill('270|3p7'),
       level: 5, pass: 68, sim: true, desc: '参考 2026 届，60 人中有 16 人晋级。四天分两轮测验，游戏按每题 7 分合计。第一轮结束，先找出最容易补救的一处失分。'},
      {m: 3, n: '国家集训队第二阶段', papers: Array(4).fill('270|3p7'),
       level: 5, pass: 74, sim: true, desc: '参考 2026 届三月下旬的四天选拔。游戏按本阶段四卷总成绩决出六人，细则与实际届次可能不同。'}
    ],
    egmo: {m: 11, n: 'EGMO 女生选拔', reuse: 'CMO', papers: [], level: 4, pass: 57, sim: true,
      desc: '沿用冬令营成绩，在参赛女生中单独排名，模拟选出四人。无需重考，进入国家集训队也并非必要条件。'},
    sources: [
      ['联赛赛制', 'https://jyj.wuhu.gov.cn/xwzx/tzgg/8802757.html'],
      ['冬令营赛况', 'https://edu.ycwb.com/2026-12/01/content_54361906.htm'],
      ['国集选拔', 'https://www.shobserver.com/wx/detail.do?id=1081533'],
      ['国集试卷汇总', 'https://www.gaokzx.com/gk/gaozhongjingsai/152887.html'],
      ['女生选拔依据', 'https://gaokao.eol.cn/zhidao/sx/202312/t20231215_2548962.shtml'],
      ['RMM 参赛记录', 'https://rmms.lbi.ro/rmm2026/index.php?id=results_math'],
      ['校队作业课示例', 'https://zt.eduzhixin.com/live']
    ]
  });

  ROUTES.push({
    id: 'HKG', name: '中国香港', tier: 3, style: '全年多次测验',
    focus: '先用短答争取一年的培训机会。入营后有多场证明测验，某一场发挥不好还有机会追回来。',
    env: '初赛需校长签署和校印。委员会公开历年试卷和解答。符合条件的初中生可参加资优教育学苑基础课，校外另有英语一对一网课。',
    online: '委员会历年卷、英语一对一网课',
    events: [
      {m: 5, n: 'IMO 香港选拔赛初赛', papers: ['180|20q1'], level: 2, pass: 50, sim: true,
       desc: '通常三小时约二十题，只交答案。游戏用每题一分模拟。优胜者有机会获邀接受约一年的训练。'},
      {m: 7, n: '暑期证明训练', side: 'camp', papers: [], level: 3, pass: 0, sim: true,
       desc: '模拟暑期训练。挑一题初赛时只会写答案的题，向同伴解释每一步为什么成立。'},
      {m: 10, n: '秋季队内测验', papers: ['180|4p7'], level: 3, pass: 46, sim: true,
       desc: '游戏把培训期间的阶段测验合并为一场，按成绩模拟遴选后续集训人选。真实测验次数和资格以当届安排为准。'},
      {m: 11, n: 'CMO 冬令营交流赛', side: 'invite', papers: ['270|3p21', '270|3p21'],
       level: 4, pass: 0, sim: true, desc: '模拟获邀代表中国香港参加 CMO。成绩单列，不产生中国大陆国家集训队资格。'},
      {m: 12, n: 'CHKMO 中国香港数学奥林匹克', side: 'score', papers: ['180|4p7'],
       level: 4, pass: 0, sim: true, desc: '通常在十一月或十二月举行。按历届四题制模拟，成绩计入综合选拔，权重采用游戏设定。'},
      asiaTest('score', '这场考试同时是代表队选拔测验。五题共 35 分，本局按模拟权重计入综合成绩。'),
      {m: 4, n: '香港代表队综合选拔', papers: twoDays(), level: 5, pass: 60, sim: true,
       desc: '其余选拔测验合并为两卷，与 CHKMO、APMO 的模拟加权成绩合计，选出六人。'}
    ],
    egmo: null,
    sources: [
      ['初赛公告', 'https://www.hkage.edu.hk/zh-cn/article/imoprelim2026'],
      ['历年卷与选拔说明', 'https://www.imohkc.org.hk/tests'],
      ['代表队与交流赛', 'https://www.imohkc.org.hk/about'], apmo,
      ['学苑基础班', 'https://hkage.org.hk/flyer/6277_S1IMO003C_en.pdf'],
      ['校外网课示例', 'https://learn.modernagecoders.com/olympiad-maths-class-online-zh-hk']
    ]
  });

  ROUTES.push({
    id: 'JPN', name: '日本', tier: 2, style: '两组同日预选',
    focus: '初中生可以越级考 JMO。少年组 JJMO 和它同时开考，只有前五能拿到合宿邀请。',
    env: '可个人或由学校报名。数学奥林匹克财团公开历年卷供自练，网页不附解答。校外竞赛课有双向直播和回放，可提前练习写证明。',
    online: '财团历年卷、SUR 竞赛直播课',
    events: [
      {m: 11, n: 'JMO 预选', papers: ['180|12q1'], level: 3, pass: 58,
       desc: '只交答案。2026 届 3,992 人实考，答对至少七题的 170 人进入 A 档。每届分数线会变。'},
      {m: 2, n: 'JMO 本选', papers: ['240|5p8'], level: 4, pass: 55,
       desc: '2 月 11 日，五道证明题，每题 8 分。约二十名获奖者中，符合年级等要求者与少年组优胜者一道参加选拔合宿。'},
      asiaTest('invite', '合宿前的邀请赛。2026 年有 26 人具备合宿资格，其中 22 人参加 APMO。游戏模拟获邀，单独记录成绩。'),
      {m: 3, n: '日本代表选拔合宿', papers: Array(4).fill('270|3p7'), level: 5, pass: 68,
       desc: '按 2026 届赛程连续考四天，共十二题。每天都要给最后一道会做的题留足书写时间。合宿后选出六人。'}
    ],
    egmo: {m: 1, n: 'JGMO 女子数学奥林匹克本选', papers: ['240|5p8'], level: 4, pass: 60, sim: true,
      desc: '女子组与 JMO 共用预选。受邀女生在一月考五道证明题，结合预选和本选成绩选四人。游戏模拟入围及计分。'},
    sources: [
      ['JMO 规程与历年卷', 'https://www.imojp.org/domestic/jmo_overview.html'],
      ['预选分数分布', 'https://www.imojp.org/domestic/jmo_yosen.html'],
      ['JJMO 少年组', 'https://www.imojp.org/domestic/jjmo_overview.html'],
      ['JGMO 女子组', 'https://www.imojp.org/domestic/jgmo_overview.html'],
      ['2026 合宿试题', 'https://www.imojp.org/archive/mo2026/selection_camp/problems/2026.pdf'],
      ['APMO 参赛情况', 'https://www.imojp.org/archive/mo2026/apmo/result.html'],
      ['直播课示例', 'https://www.surweb.jp/crs/math-contest.html']
    ]
  });

  ROUTES.push({
    id: 'KOR', name: '韩国', tier: 2, style: '冬校与春季选拔',
    focus: '目标是次年代表队，报名时就要选 KMO 高中组。二试同一天连考两卷，午休前后都得留有余力。',
    env: '部分优胜者可参加夏校、秋季函授或冬校。校外有周末直播班，部分班级每两周安排一次测试和批改。冲击高中组前可先看历年卷。',
    online: 'KMO 选拔制函授、Winners KMO 网课',
    events: [
      {m: 5, n: 'KMO 高中组一试', papers: ['150|4q4 12q5 4q6'], level: 3, pass: 51, sim: true,
       desc: '二十道短答共 100 分，每题 4 至 6 分，游戏模拟分值分布。参考第 40 届，争取次年 IMO 代表资格须报高中组。'},
      {m: 11, n: 'KMO 高中组二试', papers: ['180|4p7', '180|4p7'], level: 4, pass: 51,
       desc: '上午、下午各三小时，每卷四道证明。上午卷交出后不能再补写，午休时试着把注意力转到下一场。'},
      {m: 1, n: '冬季学校模拟测验', side: 'score', papers: ['270|3p7'], level: 4, pass: 0, sim: true,
       desc: '在冬校和同学拆解证明，再独立做一卷。试卷数量、分值和对选拔成绩的影响按游戏模拟。'},
      asiaTest('score', '韩国队选参考亚太赛表现。游戏将本场和冬校测验按模拟权重计入选拔。'),
      {m: 3, n: 'KMO 最终试', papers: twoDays(), level: 5, pass: 60, sim: true,
       desc: '两天六道证明，竞争代表队候选席位。游戏把本轮单独设为晋级关，冬校和亚太赛的成绩留到终选结算。'},
      {m: 5, n: '韩国代表队终选', papers: twoDays(), level: 5, pass: 69, sim: true,
       desc: '模拟周末集训后的最终考核。结合前期测验选出六人，卷数和权重采用游戏设定。'}
    ],
    egmo: null,
    sources: [
      ['韩国数学奥林匹克', 'https://www.kmo.or.kr/'],
      ['第 40 届赛程', 'https://coding.westcedu.com/competitions/kmo'],
      ['历年试题集', 'https://olympiadium.github.io/mathematical-olympiads/contests/korean-mathematical-olympiad/'],
      ['选拔流程', 'https://mychoices.app/ko/pathways/kr-mathematical-olympiad'],
      ['代表队员访谈', 'https://dongascience.com/en/news/73105'], apmo,
      ['校外网课示例', 'https://winnerskmomath.com/']
    ]
  });

  ROUTES.push({
    id: 'SGP', name: '新加坡', tier: 2, style: '提前一年争入营',
    focus: '公开组两轮总分决定竞赛排名。要获得次年国家训练组邀请，尤其要把第二轮的证明写完整。',
    env: '中一就可由学校报名公开组。少年组、高年级组各有培训机会，无需逐级通关。校外少年组网课有小班或一对一直播和阶段测验。',
    online: '数学会样题、SMO 少年组直播课',
    events: [
      {m: 6, n: 'SMO 公开组第一轮', papers: ['150|20q1 1v1 4q1'], level: 2, pass: 53, sim: true,
       desc: '校内考英语短答，成绩优异者获邀参加第二轮。游戏参考往年题量，模拟二十五题，其中包含一道微积分题。'},
      {m: 7, n: 'SMO 公开组第二轮', papers: ['240|5p10'], level: 4, pass: 55, sim: true,
       desc: '参考 2026 年赛程，到新加坡国立大学用四小时写完整解答。游戏按五题计分，模拟次年国家训练组邀请。'},
      {m: 10, n: '国家训练组', side: 'camp', papers: [], level: 4, pass: 0, sim: true,
       desc: '模拟秋季开训。拿一道没有写完的二轮题，先跟同伴找出缺失的推理，再从空白纸开始重写。'},
      asiaTest('invite', '国家训练期间模拟获邀参加亚太赛。成绩单列，不直接占用代表队名额。'),
      {m: 4, n: 'NTST 国家队系列选拔', papers: Array(4).fill('270|3p7'), level: 5, pass: 68, sim: true,
       desc: '四月至五月的多次测验接近 IMO 难度。游戏从四月起合并为四卷，按综合表现选出六人。六月训练营在定队之后。'}
    ],
    egmo: null,
    sources: [
      ['公开组规则', 'https://sgmathsociety.org/rules-of-the-smo-open-section/'],
      ['数学会赛历', 'https://sgmathsociety.org/singapore-mathematical-olympiad-smo/competition-schedule-2022/'],
      ['数学会样题', 'https://sgmathsociety.org/download/sample_smo_questions.pdf'],
      ['选拔与培训', 'https://sgmathsociety.org/simo/'], apmo,
      ['少年组直播示例', 'https://study4knowledge.com/smo-junior/']
    ]
  });
})();
