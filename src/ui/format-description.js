// e.papers describes the unabridged event. The separate eventPlan summary
// owns the playable counts, time limits and combined marks. Reading this copy
// never draws a paper or changes a saved event.
function formatDescription(e){
 if(!e)return '';
 if(e.n==='巴尔干数学奥林匹克'&&e.desc?.includes('英国'))return t('英国以客队参赛。本局只按春营成绩发出邀请，参加 RMM 不影响资格。','The UK participates as a guest. In this game invitations depend only on your spring camp score. Taking part in RMM does not affect eligibility.');
 const original=descOf(e)||R(e.desc)||'';
 const clarifications={
  'POFM 第一次测验':['这场测验按往届高级组卷型计入终选。本局中，EMC 和 RMM 的邀请依据秋季杯校内二轮成绩。','This test counts toward final selection. In this simulation, EMC and RMM invitations depend on the school round of the Autumn Cup.'],
  '欧洲数学杯 EMC':['本局用秋季杯校内二轮成绩决定邀请。EMC 成绩单列，跳过不影响 RMM 邀请或国家队选拔。','This invitation depends on the school round of the Autumn Cup. Skipping the EMC does not affect RMM invitations or team selection in this game.'],
  '罗马尼亚数学大师赛 RMM':['本局按秋季杯校内二轮的成绩模拟邀请。两天的分数单列，不计入法国队终选。','The game uses the school round of the Autumn Cup for this invitation. Results from the two days are separate from French team selection.'],
  'AMO 夏季赛':['真实比赛的成绩可用于秋营和导师遴选。本局已收到夏季赛邀请，秋营独立安排，跳过本场不影响后续资格。','In the original competition, results help determine invitations to autumn camp and mentoring. In this game those opportunities are separate. Skipping this event does not affect eligibility.']
 };
 if(Object.hasOwn(clarifications,e.n)&&e.n!=='罗马尼亚数学大师赛 RMM')return t(...clarifications[e.n]);
 if(e.n==='罗马尼亚数学大师赛 RMM'&&e.side==='invite'&&e.desc?.includes('法国'))return t(...clarifications[e.n]);
 let short=0;
 for(const paper of e.papers||[]){
  if(typeof paper!=='string')continue;
  for(const part of paper.matchAll(/(\d+)[qv]\d+/g))short+=Number(part[1]);
 }
 if(short<=5||e.drill||e.revisit)return original;
 // The school trials use the same title and copy in Grades 7 and 8.
 // Only the longer paper passes the count check above.
 if(e.side==='trial'&&e.n?.startsWith('校内预备赛 · '))return t(
  '校内练习原卷有 6 道短答。先用小例子检验猜想，最后再核对答案。这场练习不产生选拔名额。',
  'The full school practice paper has 6 short-answer problems. Test ideas on small cases and check your answers. This practice awards no qualifying places.');
 switch(e.n){
  case '中国北方数学夏令营 · 联赛演练':
   return t(
    '模拟学校推荐。原卷参考 2024 年北方赛的高联卷式，一试有 8 道填空和 3 道解答，二试有 4 道证明。两试时长参考 2025 年高联，成绩单列。',
    'The game simulates a school nomination. The full 2024 northern contest format has 8 fill-ins and 3 written problems on Paper 1, then 4 proofs on Paper 2. Timing follows the 2025 League. Results are recorded separately.');
  case '广东赛区初赛':
   return t(
    '2026 年 5 月 24 日的原卷有 10 道填空和 4 道解答，最后两题各 40 分。本场为可选演练，成绩单列。参加或跳过都不影响本局高联资格。',
    'The original paper of May 24, 2026 had 10 fill-ins and 4 written problems. The last two carried 40 points each. This optional practice is scored separately. Neither your score nor skipping it affects League eligibility in this game.');
  case '天津区级选拔演练':
   return t(
    '区级选拔原模拟卷采用高联一试卷式，含 8 道填空和 3 道解答。月份和题型由游戏设定，成绩单列。',
    'The full mock district trial follows League Paper 1, with 8 fill-ins and 3 written problems. The month and format are game settings. Results are recorded separately.');
  case '芜湖校内推荐选拔':
   return t(
    '2025 年芜湖各校须在 7 月 7 日前择优上报。校内选拔原模拟卷参照高联一试，含 8 道填空和 3 道解答。月份和卷式由游戏设定，不作为全省统一门槛。',
    'In 2025, Wuhu schools had to submit nominations by July 7. The full mock school trial follows League Paper 1, with 8 fill-ins and 3 written problems. The game sets the month and format. These are not province-wide requirements.');
  case '全国高中数学联赛':
   return t(
    '原赛制一试有 8 道填空和 3 道解答，共 120 分。休息 20 分钟后，二试有 4 道证明，共 180 分。省一等奖和省队分别评定，冬令营资格取决于赛区排名。',
    'In the original format, Paper 1 has 8 fill-ins and 3 written problems worth 120 points in total. After a 20-minute break, Paper 2 has 4 proofs worth 180 points in total. Provincial first prizes and team places are awarded separately. Regional rank matters for winter camp.');
  case 'AMC 10/12':
   return t(
    '原卷 75 分钟 25 道选择，每题答对得 6 分，空题得 1.5 分。2026 年 A、B 卷分别在 11 月 5 日、13 日，合资格者可分日考两次。本局选一卷。美加常规 AIME 线为 AMC 10 的 100 分或 AMC 12 的 85 分。',
    'The original paper has 25 multiple-choice problems in 75 minutes, with 6 points for a correct answer and 1.5 for a blank. In 2026, Papers A and B fall on November 5 and 13. Eligible students may take both on separate days. Choose one paper in the game. The usual US and Canadian AIME cutoffs are 100 on AMC 10 or 85 on AMC 12.');
  case 'AIME':
   return t(
    '2027 年美加赛区要求考日已满 13 岁，2 月 5 日或 6 日任选一天参加。原卷共 15 题，前 8 题和后 7 题各计时 90 分钟。第一段交卷后不能回看。晋级主要看原始分，压线同分再比两段修正标准分之和。',
    'In the US and Canada in 2027, students must be at least 13 on test day and sit once on February 5 or 6. The original 15 problems are split into separately timed parts of 8 and 7, each lasting 90 minutes. You cannot return to Part 1 after submitting it. Raw scores come first. The sum of the two adjusted standard scores breaks ties at the cutoff.');
  case 'KMO 高中组一试':
   return t(
    '原卷 20 道短答，共 100 分，每题 4 至 6 分。各题的具体分值由游戏模拟。按第 40 届规则，争取次年 IMO 代表资格须报高中组。',
    'The original paper has 20 short-answer problems worth 100 points in total, with 4 to 6 points per problem. The game models the distribution of marks. Under the 40th KMO rules, entry in the high school division is required for the following year’s IMO team.');
  case 'JMO 预选':
   return t(
    '原卷 12 题，只交答案。2026 届有 3,992 人实考，其中答对至少 7 题的 170 人进入 A 档。每届分数线会变。',
    'The original paper has 12 problems and requires answers only. In the 2026 cycle, 170 of the 3,992 participants answered at least 7 correctly and earned an A rating. The cutoff varies each year.');
  case 'JJMO 少年组预选':
   return t(
    '少年组与 JMO 同时开考。预选原卷有 12 题，以短答为主。',
    'The junior preliminary starts at the same time as JMO. The original paper has 12 problems, mostly short answers.');
  case 'SMO 公开组第一轮':
   return t(
    '校内用英语考短答，成绩优异者获邀参加第二轮。原模拟卷参考往年题量，共 25 题，其中有 1 道微积分题。',
    'Students take a short-answer paper in English at school. High scorers are invited to Round 2. The full mock paper is based on past formats and contains 25 problems, including 1 on calculus.');
  case 'IOQM 全国资格赛':{
   const categoryB=e.openGrade===12||/^十二年级改入 B 组/.test(e.desc||'')||/^Grade 12 enters Category B/.test(e.enDesc||'');
   return (categoryB?t('十二年级参加 B 组，采用单独的模拟分数线。','Grade 12 enters Category B with a separate simulated cutoff. '):'')+t(
    '原卷有 30 道数值题，最后 10 题占一半分值。按 2026 年初赛规则，各赛区八至十一年级和十二年级的常规名额分别为 200 和 40，另须过最低线。',
    'The original paper has 30 numerical-answer problems. The last 10 carry half the marks. Under the 2026 rules, each region normally has 200 places for Grades 8–11 and 40 for Grade 12. A minimum score also applies.');
  }
  case '高级数学挑战赛 SMC':
   return t(
    '2026 年原赛制有 22 道选择和 3 道整数填答。把 25 分起始分分摊到原卷各题后，每题答对计 5 分，空题 1 分，答错 0 分。本局按 101 分自动邀请线模拟，未模拟教师另报途径。',
    'The original 2026 format has 22 multiple-choice and 3 integer-answer problems. Spreading the 25 starting points across the original paper gives 5 points for a correct answer, 1 for a blank and 0 for an error. The game uses the 101-point automatic invitation cutoff and omits teacher entries.');
  case '全俄中学生奥赛 · 校级':
   return t(
    '原模拟卷有 8 道短答，参考莫斯科十年级场次。先做有把握的数值题，遇到分小问的题再逐项核对。',
    'The full mock paper has 8 short-answer problems based on Moscow’s Grade 10 round. Start with the numerical answers you are sure of. Check each part of any multipart problem.');
  case '全俄中学生奥赛 · 市级':
   return t(
    '参考莫斯科高年级原卷。8 道短答中有些按小问给分，游戏按整题计分。其他地区的题量和时长可能不同。',
    'The original Moscow senior paper has 8 short-answer problems, some with marks for separate parts. The game scores each problem as a whole. Other regions may use different lengths and time limits.');
  case 'IMO 香港选拔赛初赛':
   return t(
    '原赛制通常为 3 小时约 20 题，只交答案。模拟原卷按每题 1 分计。优胜者有机会获邀接受约一年的训练。',
    'The original format usually has about 20 problems in 3 hours and requires answers only. The full mock paper assigns 1 point per problem. Strong results may lead to an invitation to train for about a year.');
  case 'COMC 加拿大公开赛':
   return t(
    '2026 年加拿大赛区于 10 月 29 日开考。原卷前 8 题答数正确即可得满分，本局略去这部分的过程分。后 4 题需完整作答。2027 年起取消复活赛。',
    'In Canada, the 2026 contest takes place on October 29. On the original paper, a correct answer earns full marks on each of the first 8 problems. The game omits partial marks for showing work on those problems. The final 4 require full solutions. The repechage ends in 2027.');
  case '伊朗全国数学奥赛初选':
   return t(
    '第 42 届原卷共 25 道选择与短答，限时 3 个半小时。模拟原卷把两类题都按每题 1 分计算。',
    'The original 42nd Olympiad paper had 25 multiple-choice and short-answer problems in 3½ hours. The simulation assigns 1 point to each original problem of either type.');
  case 'Animath 秋季杯 · 线上初轮':
   return t(
    '原赛制由家长监考，限时 2 小时，答案为 0 至 999 的整数，答错不扣分。2026 年约 3100 人参加，600 余人入围。完整模拟卷设 25 题。',
    'In the original format, a parent supervises the 2-hour test. Answers are integers from 0 to 999, with no penalty for errors. Over 600 of about 3,100 entrants advanced in 2026. The full mock paper has 25 problems.');
  case 'Jacob Palis Júnior 选拔赛':{
   const division=e.division||1+['一级','二级','三级'].findIndex(k=>e.desc?.startsWith(k));
   const group=['',t('一级（六、七年级）。','Level 1 (Grades 6–7). '),t('二级（八、九年级）。','Level 2 (Grades 8–9). '),t('三级（高中）。','Level 3 (high school). ')][division]||'';
   const practice=e.desc?.includes('只作独立练习')||e.enDesc?.includes('Practice only.');
   return group+t(
    '2026 年 5 月 29 日原卷为 90 分钟 15 道五选一，分三组，每组 5 题，每题依次 3、4、5 分，共 60 分。奖牌得主可获当年同级 OBM 邀请。游戏按本级各题的估计难度组卷，可从其他赛事补题。',
    'The original May 29, 2026 paper has 15 five-option questions in 90 minutes. The three groups of 5 are worth 3, 4 and 5 points per question respectively, for 60 points in total. Medallists may be invited to the same OBM division that year. The game may draw from other contests to match the estimated difficulty of each position in this level. ')+
    (practice?t('只作独立练习，不影响生涯。','Practice only. Career progress is unchanged.'):
     t('本局用模拟分数线代替奖项和邀请审核。','Game cutoffs stand in for awards and invitation decisions.'));
  }
  case 'IrMO 校内首轮':
   return t(
    '校内首轮的完整模拟卷有 10 题。未参加也可以联系大学中心报名。本局默认选择接受直接报名的中心，不设淘汰线。',
    'The full mock school paper has 10 problems. Students who miss this round can contact a university centre. The game assumes the centre accepts direct entries, so there is no elimination cutoff.');
  case 'SAMO 校内首轮':
   return t(
    '原卷 60 分钟 20 题，平均每题 3 分钟，由学校教师阅卷。得分达到 50% 即可晋级。先做好有把握的题。',
    'The original paper has 20 problems in 60 minutes, an average of 3 minutes each. School teachers mark it. A score of 50% qualifies for the next round. Start with the problems you know how to solve.');
  case 'SAMO 第二轮 · 高年级':
   return t(
    '原赛制十至十二年级同卷，共 25 道选择。分段计分参考往年卷式，高低年级组各约 100 人进入决赛。',
    'In the original format, Grades 10–12 share a paper with 25 multiple-choice problems. Section scoring follows past papers. Roughly 100 students in each of the Junior and Senior divisions reach the final.');
  default:return original;
 }
}
