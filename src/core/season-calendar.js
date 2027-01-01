// Brazil uses the division at entry, even if the national trials continue
// after a grade change. The two reference marks below are game parameters,
// not published cutoffs. OBM 2026 selection rules, section VI(b), give the
// conversion. The competition rules, sections 6.1 and 9.1, give the papers.
// https://www.obm.org.br/content/uploads/2026/02/Regulamento_Processo_Seletivo_2026.pdf
// https://www.obm.org.br/content/uploads/2026/03/Regulamento_48_OBM.pdf
const brazilSelection=Object.freeze({maxII:300,silverIII:180});
function brazilDivision(grade){
  return grade>=6&&grade<=7?1:grade>=8&&grade<=9?2:grade>=10&&grade<=12?3:0;
}
function selectionCredit(event,pct){
  if(!/^OBM\b/.test(event.n||''))return pct;
  const division=brazilDivision(event.openGrade)||event.division;
  // Keep the OBM slot in the weighted denominator even with zero credit.
  if(division===1)return 0;
  if(division===2)return pct*brazilSelection.silverIII/brazilSelection.maxII;
  return pct;
}

// Calendar months stay in m. at counts from 1 in the school year that OPENS
// the selection cycle. Never wrap at to 1 after month 12. In particular, the
// second USAMO belongs to the cycle opened by the previous year's AMC.
const seasonCalendar = (() => {
  // [first month of school, first grade to start this route, last starting
  // grade]. These are the game's school-year conventions, including the
  // senior divisions and invitation pathways modelled in the route data.
  const limits = {
    CHN:[9,10,12], HKG:[9,7,11], JPN:[4,7,11], KOR:[3,7,11], SGP:[1,7,11],
    IND:[4,8,12], IRN:[9,10,11], RUS:[9,9,10], VNM:[9,10,12], ZAF:[1,10,11],
    GBR:[9,7,12], FRA:[9,7,12], FIN:[8,7,12], IRL:[9,7,12], ROU:[9,9,12],
    USA:[8,8,11], CAN:[9,7,12], BRA:[2,7,11], AUS:[1,7,11], NZL:[2,7,11]
  };
  const monthAt = (start,at) => (start+at-2)%12+1;
  const firstAt = (start,m) => (m-start+12)%12+1;
  const onOrAfter = (start,m,at) => at+(m-monthAt(start,at)+12)%12;
  function getLimits(id) {
    if (!Object.hasOwn(limits,id)) throw new RangeError('Unknown route: '+id);
    return limits[id];
  }
  function getRoute(id) {
    const r=ROUTES.find(x=>x.id===id);
    if (!r) throw new RangeError('Route data missing: '+id);
    return r;
  }
  function setDates(es,start) {
    let at=1;
    for (const e of es) {
      e.at=at=onOrAfter(start,e.m,at);
      e.cohortOffset=0;
    }
    return es;
  }
  function info({id,grade,girl}) {
    const [startMonth,firstGrade,lastGrade]=getLimits(id);
    if (!Number.isInteger(grade)||grade<1||grade>12) throw new RangeError('Grade must be 1–12');
    const events=setDates(getRoute(id).events.map(e=>({m:e.m})),startMonth);
    const imoAt=onOrAfter(startMonth,7,events[events.length-1].at);
    const eligible=grade>=firstGrade&&grade<=lastGrade;
    let note='本路线在选拔当学年的七月参加 IMO。';
    let en='This route leads to the July IMO in the same school year.';
    if (imoAt>12) {
      note='从首场比赛到七月 IMO 要跨学年，须预留下一学年的时间。';
      en='The cycle runs into the next school year before the July IMO.';
    }
    if (id==='CHN') {
      note=!girl?'九月高联按高中年级参赛。通过两阶段选拔，七月参加 IMO 正赛。':'九月高联按高中年级参赛。春夏的选拔与女奥邀请归入即将开始的高联赛季。';
      en=!girl?'Senior students enter the League in September. National team members compete at the IMO in July.':'The September League is for senior high school students. Spring and summer trials and CGMO count toward the upcoming League cycle.';
    } else if (id==='USA') {
      note='本局按八年级参加 AIME 时已满 13 岁安排。首次入选 MOP 后，次年再考 USAMO 争取 IMO 席位。';
      en='The game assumes you are 13 by the Grade 8 AIME. After your first MOP, the next year’s USAMO counts toward team selection.';
    } else if (id==='RUS') {
      note='本局从九、十年级后备选拔起步，下一学年再做十一年级全国决赛卷。';
      en='This route starts with reserve selection in Grades 9 or 10. The Grade 11 national paper counts in the following school year.';
    } else if (id==='JPN') {
      note='十一月预选后，三月合宿，七月参赛时已进入下一学年。九年级及以下可改选 JJMO。';
      en='The November qualifier and March camp lead to a July IMO in the next school year. Through Grade 9 you can choose JJMO instead.';
    } else if (id==='IND') {
      note='IOQM 从八年级开放。十二年级参加 B 组，本局允许该届选手完成毕业当年的选拔。';
      en='IOQM starts in Grade 8. Grade 12 enters Category B and can finish the cycle in the year of graduation.';
    } else if (id==='BRA') {
      note='真实比赛分一级（六、七年级）、二级（八、九年级）和三级（高中）。本局按报名年级分组，国选延续到下一学年。六年级的生涯保留校赛，十二年级可接续上届国选。这两个年级都可在试卷练习室参加本级资格赛和 OBM 模拟。';
      en='The real divisions are Level 1 (Grades 6–7), Level 2 (Grades 8–9) and Level 3 (high school). Your entry grade fixes your division. Selection continues into the following school year. Grade 6 careers use school events and Grade 12 can finish an earlier cycle. Both grades can practise their qualifier and OBM in the paper lab.';
    } else if (id==='ZAF') {
      note='本局走 SAMO 高年级组，七月决赛后还要参加十二月和次年四月的训练营。';
      en='This game follows the senior SAMO division. Its July final leads to the December camp and another camp the following April.';
    } else if (id==='ROU') {
      note='本局从九年级参加高级组加试。符合邀请条件的女生可从八年级参加 EGMO 选拔。';
      en='Senior selection starts in Grade 9 in this game. Invited girls can enter the EGMO trials from Grade 8.';
    } else if (id==='HKG') {
      note='五月初赛后有约一年的培训与选拔，次年四月才定队。';
      en='The May preliminary is followed by nearly a year of training and selection before the squad is named the following April.';
    } else if (id==='IRN') {
      note='本局从高中阶段参加初选，暑期分科考试后，次年四月再参加终选。';
      en='The game starts the qualifying round in senior high school. The summer subject tests lead to finals the following April.';
    }
    const reason='本局可在 '+firstGrade+' 至 '+lastGrade+' 年级开始新一届选拔。'+note;
    const enReason='You can start a new cycle in Grades '+firstGrade+'–'+lastGrade+' in this game. '+en;
    return {startMonth,firstGrade,lastGrade,eligible,reason,enReason,imoAt};
  }

  // School challenges never grant a national-team place. q = short answer,
  // p = written reasoning. Keep the opening event small for new readers.
  const school = [
    [
      ['数一数','Counting together','10|1q1','先数一遍，再换个方向数。两次得到的数一样吗？','Count once, then start at the other end. Do you get the same number?'],
      ['分一分','Sharing a collection','15|2q1','画圈把物品分成几组，数一数每组有多少。','Draw circles around groups of objects. Count how many are in each group.']
    ],[
      ['凑整游戏','Making tens','15|2q1','先找能凑成十的数，再算剩下的部分。','Look for pairs that make ten. Then add what is left.'],
      ['小小观察员','Spot the pattern','20|2q1','把重复的一段圈出来，再检查下一个位置。','Circle the part that repeats. Check what should come next.']
    ],[
      ['分组与余数','Groups and leftovers','20|2q1','试着把东西分成同样多的几份，记下还剩多少。','Make equal groups and keep track of anything left over.'],
      ['有序列举','List the possibilities','25|3q1','按顺序列出小例子。检查有没有漏掉一种，或把一种算了两次。','List small cases in order. Check for missing cases and duplicates.']
    ],[
      ['巧算与估计','Estimate and calculate','25|3q1','先估计结果大约有多大，再用另一种算法核对。','Estimate the size of the answer first. Check your calculation a second way.'],
      ['把方法讲清楚','Explain your method','35|2q1 1p7','前两题写答案。最后一题要让同桌看懂你为什么这样算。','Give short answers to the first two. For the last problem, show a classmate why your method works.']
    ],[
      ['从小例子出发','Start with small cases','35|3q1','先试最小的几个数，再检查观察到的规律是否适用于题目。','Try the smallest numbers first. Check that the pattern fits the actual question.'],
      ['分类与计数','Counting by cases','40|2q1 1p7','最后一题要写理由。分好几类后，检查每种情况是否恰好属于一类。','Explain the last answer. If you split into cases, check that each possibility belongs to exactly one case.']
    ],[
      ['初中衔接短答赛','Junior preparation · short answers','40|4q1','四道短答，先做有把握的题。交卷前把答案代回原条件。','Start with the most familiar of the four problems. Check each answer against the conditions.'],
      ['我的第一篇证明','A first complete proof','55|2q1 2p7','后两题要写证明。可以先试几个例子，再说明为什么所有情况都成立。','Write proofs for the last two problems. Use examples to get started, then explain why the argument covers every case.']
    ]
  ];
  function trial(start,at,row,level,primary) {
    const [title,english,paper,desc,enDesc]=row;
    return {n:(primary?'校内挑战 · ':'校内预备赛 · ')+title,
      enName:(primary?'School challenge · ':'School practice · ')+english,
      m:monthAt(start,at),at,papers:[paper],desc,enDesc,pass:0,level,sim:true,
      side:'trial',practice:true,cohortOffset:0};
  }
  function junior(id,grade,start) {
    const [name,enName]=({
      CHN:['高联基础','League foundations'],USA:['AMC 短答','AMC practice'],
      IND:['IOQM 基础','IOQM foundations'],IRN:['全国奥赛初选练习','National qualifier practice'],
      RUS:['全俄校级练习','School Olympiad practice'],VNM:['地方队基础','Regional team foundations'],
      ZAF:['SAMO 少年组练习','Junior SAMO practice'],ROU:['ONM 少年组练习','Junior ONM practice']
    })[id]||['少年组短答','Junior short answers'];
    const first=[name,enName,grade<=7?'40|4q1':'50|6q1',
      '校内短答练习。用小例子检查猜想，最后再核对答案。这场练习不产生选拔名额。',
      'A school short-answer session. Test ideas on small cases and check each final answer. This practice gives no qualifying places.'];
    const second=grade===7?
      ['从答案到理由','From answer to argument','60|2q1 1p7','先做两道短答，再为第三题写一段完整的说明。','Answer two short questions, then give a complete explanation for the third.']:
      ['少年证明赛','Junior proof challenge',grade===8?'75|2p7':'90|3p7',
       '每题写完整证明。检查是否用到了题目中的全部限制，尤其要留意边界情况。',
       'Write a proof for each problem. Check the conditions carefully, especially at the boundaries.'];
    return [trial(start,3,first,1,false),trial(start,8,second,2,false)];
  }
  function brazilPapers(es,grade,labOnly=false){
    const d=brazilDivision(grade);
    if(!d)throw new RangeError('Brazilian school divisions cover Grades 6–12');
    const label=['','一级（六、七年级）','二级（八、九年级）','三级（高中）'][d];
    const en=['','Level 1 (Grades 6–7)','Level 2 (Grades 8–9)','Level 3 (high school)'][d];
    const qualifier=es.find(e=>e.n.startsWith('Jacob Palis'));
    const obm=es.find(e=>/^OBM\b/.test(e.n));
    const finish=es.find(e=>e.n==='巴西国选第三试');
    const credit=[
      null,
      ['一级金牌得主可申请参加国选，须获批准。一级 OBM 成绩不带入国选。','Level 1 gold medallists may apply for the trials. Approval is required. Their OBM score contributes zero to selection.'],
      ['二级金银牌得主可获国选邀请。按本人得分除以二级最高分，再乘三级最高银牌分与 300 的比值折算。本局把这两个参考分模拟为 '+brazilSelection.maxII+' 和 '+brazilSelection.silverIII+'，带入原得分率的 '+(100*brazilSelection.silverIII/brazilSelection.maxII)+'%。','Level 2 gold and silver medallists can be invited. Divide the score by the Level 2 maximum achieved, then multiply by the highest Level 3 silver score divided by 300. This game assumes reference marks of '+brazilSelection.maxII+' and '+brazilSelection.silverIII+', carrying forward '+(100*brazilSelection.silverIII/brazilSelection.maxII)+'% of the raw percentage.'],
      ['三级奖牌或荣誉奖得主可获国选邀请，按本人得分除以 300 带入国选。','Level 3 medallists and honourable mentions can be invited. The score carried forward is the mark divided by 300.']
    ][d];
    const practice=labOnly?'只作独立练习，不影响生涯。':'本局用模拟分数线代替奖项和邀请审核。';
    const practiceEn=labOnly?'Practice only. Career progress is unchanged.':'Game cutoffs stand in for awards and invitation decisions.';
    Object.assign(qualifier,{
      division:d,level:d===1?1:2,sim:true,papers:['90|5q3 5q4 5q5'],
      desc:label+'。按 2026 年 5 月 29 日赛制，90 分钟答 15 道五选一，每五题一组，每题依次 3、4、5 分，共 60 分。奖牌得主可获当年同级 OBM 邀请。按本级题位的估计难度混合组卷，可用其他赛事的题补足。'+practice,
      enDesc:en+'. The May 29, 2026 format has 15 five-option questions in 90 minutes. Successive groups of five award 3, 4 and 5 points per question, for 60 total. Medallists can enter the same OBM division that year. The game uses estimated difficulty by slot for this level and can draw from other contests. '+practiceEn
    });
    Object.assign(obm,{
      division:d,level:d+1,sim:true,weight:3,pass:[0,79,60,43][d],
      papers:d===1?['270|5p50']:['270|3p50','270|3p50'],
      desc:label+'。'+(d===1?'2026 年 10 月 8 日考一天，270 分钟写五道证明，每题 50 分，共 250 分。':'2026 年 10 月 8、9 日分两天考试，每天 270 分钟写三道证明，每题 50 分，共 300 分。')+credit[0]+practice,
      enDesc:en+'. '+(d===1?'On October 8, 2026, one 270-minute paper has five proofs worth 50 points each, for 250 total.':'On October 8 and 9, 2026, each 270-minute paper has three proofs worth 50 points each, for 300 across both days.')+' '+credit[1]+' '+practiceEn
    });
    if(labOnly)return [qualifier,obm];
    if(d===1){
      obm.desc+='达到本局模拟线时，视为金牌申请获批。';
      obm.enDesc+=' Reaching the game cutoff simulates an approved gold-medallist application.';
    }
    const carry=['','一级 OBM 这一项按零分计算，三次测试最多贡献 70 个百分点。','二级 OBM 先按模拟参考分折算，再乘 30%。','三级 OBM 直接按得分率乘 30%。'][d];
    const carryEn=['','Level 1 contributes zero for OBM. The tests together contribute at most 70 percentage points.','Level 2 uses the converted OBM percentage before applying the 30% weight.','Level 3 uses the raw OBM percentage for the 30% component.'][d];
    finish.desc='参照 2026 届三试方案，末试连续两天。OBM、首试、APMO、末试各占 30%、20%、20%、30%。'+carry+'本局模拟选出六人，四试制另有权重。';
    finish.enDesc='Based on the 2026 three-test scheme, the last test runs for two days. OBM, the first test, APMO and the last test carry 30%, 20%, 20% and 30%. '+carryEn+' The game simulates six team places. A four-test year uses different weights.';
    // RMM invitations in this cycle depend on results in Level 3 only.
    if(d!==3){
      const i=es.findIndex(e=>e.side==='invite'&&/^RMM\b/.test(e.n));
      if(i>=0)es.splice(i,1);
    }
    return es;
  }
  function brazilPractice(config){
    if(config.id!=='BRA'||![6,12].includes(config.grade))return [];
    const papers=brazilPapers(structuredClone(getRoute('BRA').events),config.grade,true);
    for(const e of papers){
      e.enName??=ROUTE_EN[e.n];
      e.pass=0;
      delete e.weight;
    }
    return setDates(papers,getLimits('BRA')[0]);
  }
  function mainSeries(config,r,start) {
    const {id,grade,jr}=config;
    const es=structuredClone(r.events);
    if (id==='BRA')brazilPapers(es,grade);
    if (id==='FRA'&&grade<10) {
      Object.assign(es[1],{papers:['180|1q7 6p7'],
        desc:'秋季杯初中组三小时七题。首题短答，其余写证明。后续模拟提前进入高级组。',
        enDesc:'The junior autumn round has seven problems in three hours. Give one short answer and six proofs. The game then simulates early entry to the advanced group.'});
    }
    if (id==='HKG') es.splice(2,0,{
      m:8,n:'八月增益班测验',enName:'August enrichment test',side:'score',level:3,pass:0,sim:true,papers:['180|6p7'],
      desc:'按香港资优教育学苑往届训练安排模拟。三小时内作答六题，分数进入综合选拔。',
      enDesc:'Based on past HKAGE training. You have three hours for six problems. The result counts toward team selection.'});
    if (id==='GBR') {
      Object.assign(es[0],{papers:['90|25q5'],pass:80.8,
        desc:'22 道选择和 3 道整数填答。把 25 分起始分分摊到各题，答对计 5 分，空题 1 分，错误 0 分。按 2026 年 101 分自动邀请线模拟。教师另报渠道未模拟。',
        enDesc:'22 multiple-choice questions and three integer answers. With the 25 starting points distributed across questions, a correct answer counts 5, a blank 1 and an error 0. The game uses the 2026 automatic invitation mark of 101 and omits teacher entries.'});
      es[1].pass=(grade>=11?35:32)/60*100;
    }
    if (id==='USA') es[0].pass=(grade<=10?100:85)/150*100;
    if (id==='JPN'&&grade<=9&&jr) {
      Object.assign(es[0],{n:'JJMO 少年组预选',enName:'JJMO junior preliminary',level:2,pass:50,sim:true,
        desc:'少年组与 JMO 同时开考，预选以短答为主。',enDesc:'The junior preliminary runs at the same time as JMO. Most problems require short answers.'});
      Object.assign(es[1],{n:'JJMO 少年组本选',enName:'JJMO junior final',level:3,pass:70,sim:true,
        desc:'争取前五的合宿资格。本局按模拟线决定邀请。',enDesc:'The top five can earn places at the selection camp. This game simulates the invitation cutoff.'});
    }
    if (id==='IND'&&grade===12) {
      const first=es[0];
      first.pass=Math.min(90,first.pass+6);
      first.enDesc='Grade 12 enters Category B with a separate simulated cutoff. '+ROUTE_EN[first.desc];
      first.desc='十二年级改入 B 组，按 B 组模拟线选拔。'+first.desc;
    }
    if (id==='ROU'&&grade<11) for (const e of es)
      e.papers=e.papers.map(p=>p.replace(/c/g,'p').replace(/v/g,'q'));
    es.filter(e=>!e.side).at(-1).final=true;
    return setDates(es,start);
  }
  function addGirls(es,reg,start) {
    const g=structuredClone(reg);
    const from=g.reuse?es.filter(e=>!e.side&&e.n.includes(g.reuse)).map(e=>e.n):g.from;
    // yearOffset is relative to the calendar year of the first event, not
    // to the start of school. Keep same-month selections after source papers.
    const opening=es[0];
    let at=g.yearOffset==null?onOrAfter(start,g.m,opening.at):
      opening.at-opening.m+g.m+12*g.yearOffset;
    if (from?.length) {
      for (const name of from) {
        const source=es.find(e=>e.n===name);
        if (!source) throw new Error('Missing EGMO source: '+name);
        at=Math.max(at,source.at);
      }
      g.from=from;
      g.papers=[];
    }
    es.push({...g,at,m:monthAt(start,at),side:'girls',cohortOffset:0});
    es.push({at:onOrAfter(start,4,at),m:4,n:'EGMO 欧洲女子数学奥林匹克',
      enName:'European Girls’ Mathematical Olympiad (EGMO)',side:'egmo',papers:['270|3p7','270|3p7'],
      desc:'两日各三道证明题。EGMO 成绩单独记录，不改变本届 IMO 选拔结果。',
      enDesc:'Three proofs on each of two days. The result is recorded separately and leaves your IMO eligibility unchanged.',
      level:5,pass:0,cohortOffset:0});
  }
  function build(config) {
    const {id,grade,girl,jr,prov}=config;
    const {startMonth:start,firstGrade,eligible}=info(config);
    if (grade<=6) return school[grade-1].map((row,i)=>{
       const at=i?9:3, key=grade+'-'+at, info=typeof SCHOOL_MAP==='undefined'?null:SCHOOL_MAP[key];
       const s=trial(start,at,info?[info.zh,info.en,row[2],info.zhDesc,info.enDesc]:row,1,true);
       if(info)s.schoolKey=key;
       if(info && key === '1-3'){
         s.desc='先写出每组有几个，再把这些数相加。两组一样多，也要各加一次。';
         s.enDesc='Add the amounts to find the total. If two groups are the same size, count both of them.';
       }
       return s
     });
    const r=getRoute(id);
    const es=eligible?mainSeries(config,r,start):grade<firstGrade?junior(id,grade,start):[];
    if (girl&&r.egmo&&(eligible||(id==='ROU'&&grade===8))&&!(id==='JPN'&&grade<=9&&jr)&&!(id==='BRA'&&brazilDivision(grade)===1))
      addGirls(es,r.egmo,start);
    if (id==='CHN'&&grade<12) {
      // chinaExtras expects the grade reached in the upcoming September.
      // Keep the summer preceding Grade 10 in Grade 9, tagged for that
      // next League cycle so CGMO direct qualification survives promotion.
      for (const e of chinaExtras(prov,grade+1,girl).events)
        es.push({...e,at:firstAt(start,e.m),cohortOffset:1});
    }
    WorldStage.add(config,es,info(config).imoAt);
    for (const e of es) {
      e.enName??=ROUTE_EN[e.n];
      e.enDesc??=ROUTE_EN[e.desc];
      if(id==="JPN")japanGirlsDescription(e);
    }
    return es.sort((a,b)=>a.at-b.at);
  }
  return {build,info,brazilPractice,start:id=>getLimits(id)[0]};
})();
function buildSchedule(config) {return seasonCalendar.build(config)}
function seasonInfo(config) {return seasonCalendar.info(config)}
function schoolStartMonth(id) {return seasonCalendar.start(id)}
function brazilPracticeSchedule(config) {return seasonCalendar.brazilPractice(config)}
