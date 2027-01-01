// Short spoken lines for the game's calendar. These functions run during render.
// No RNG, no writes to the career and no access to question data or answer keys.
const ContestLines=(()=>{
  'use strict';
  const line=(speaker,place,zh,en)=>({speaker,place,line:{zh,en}});
  const coach=(...args)=>line('coach',...args);
  const hero=(...args)=>line('hero',...args);
  const desk=(...args)=>line('rival',...args);
  const pal=(...args)=>line('peer',...args);
  const league='全国高中数学联赛',winter='CMO 冬令营';
  const first='国家集训队第一阶段',second='国家集训队第二阶段';
  const complete=new Set(['school','played','weighted','next','cut','direct','team','egmo','egmonot','in','out','camp','done']);
  const same=(a,b)=>a===b||!!(a&&b&&a.n&&a.n===b.n&&['when','seed','order','coh','openGrade'].every(k=>a[k]==null||b[k]==null||a[k]===b[k]));
  const sameYear=(a,b)=>Number.isInteger(a.coh)&&a.coh===b.coh;
  const main=e=>!e.side&&!e.practice&&!e.drill&&!e.revisit;
  const choose=(p,e,lines,previous=e.order??0)=>lines[((p.sid>>>0)+previous+(e.openGrade??p.grade??0))%lines.length];
  const seasonLine=(p,e,...lines)=>choose(p,e,lines,0);
  // An invitation on the calendar is not evidence that the student attended.
  // The date alone is insufficient for overlapping seasons or same-month tests.
  function past(p,e){
    const rows=p.agenda||[];
    const pos=rows.indexOf(e),at=pos<0?rows.findIndex(a=>same(a,e)):pos;
    const done=rows.filter((a,i)=>(at>=0?i<at:a.when<e.when)&&complete.has(a.status));
    const current=done.filter(a=>sameYear(a,e));
    const previous=done.filter(a=>a.coh<e.coh);
    const prior=previous.filter(a=>a.n===e.n).at(-1);
    const retry=main(e)&&prior?.status==='cut';
    const renewed=main(e)&&!current.some(main)&&previous.filter(main).at(-1)?.status==='cut';
    return {current,retry,renewed,prior};
  }

  function school(p,e){
    const g=e.openGrade??p.grade;
    const second=e.schoolKey?String(e.schoolKey).endsWith('-9'):e.at>=8;
    if(g===1)return second
      ?desk('class','这次我把手藏在桌子底下。你数完了，再来跟我对。','I’ll keep my fingers under the desk. We can compare when you’ve finished.')
      :hero('class','我把橡皮放在纸角。读完一行，就让它往下挪一点。','I’ll put my eraser by the first line and slide it down as I read.');
    if(g===2)return second
      ?pal('hall','考完说好啦，你教我一个好记的办法，我也教你一个。','Deal? After the quiz we each get to teach the other a trick.')
      :coach('class','先别看旁边的铅笔动没动。把这句话读给自己听。','Never mind who’s already writing. Read the question to yourself.');
    if(g===3)return second
      ?hero('quiet','我给每一种摆法留一行，重样的就容易看出来了。','One line for each arrangement. That should make repeats easy to spot.')
      :desk('class','等会儿你讲给我听，我就拿桌上这把小尺子跟着比。','Show me afterward. I’ll follow along with this little ruler.');
    if(g===4)return second
      ?coach('class','最后一题，想想怎么讲给一个没看过你草稿的人听。','On the last one, imagine a reader who hasn’t seen your rough work.')
      :hero('hall','我想先估个数，等会儿看看自己猜得近不近。','I’ll make an estimate first and see how close it is.');
    if(g===5)return second
      ?desk('teamwork','要是我问“别的情况呢”，你准备指给我看哪一行？','Which line will you show me if I ask about the other cases?')
      :coach('library','草稿纸上留一小块给例子。它们最会提醒你哪儿想岔了。','Save a corner for examples. They’re good at catching a wrong turn.');
    if(g===6)return second
      ?hero('quiet','今天要把“我知道”写成“别人读得懂”。先写哪一句呢？','I want someone else to see what I see. How should I begin?')
      :pal('hall','你先进去吧。我把这本借来的书拿回图书角。','Go on in. I’ll return this book to the reading corner.');
    if(g===7)return second
      ?coach('class','最后一道题，把草稿盖住。只看交上去的那一页，能读通吗？','For the last problem, cover your rough work. Can a reader follow the page you hand in?')
      :desk('hall','我在没想完的题旁边点个小点，回头好找。','I put a dot by any problem I want to come back to.');
    if(g===8)return second
      ?desk('class','今天两道证明。我想先挑一道，把关键那句话写给你看。','Two proofs today. I’ll choose one and show you the key line afterward.')
      :hero('quiet','先把题目要我求的数圈起来。上次我差点把中间算出的数当成答案。','I’ll circle what I’m looking for so I don’t mistake a halfway result for the answer.');
    return second
      ?hero('class','三道证明，给每道都留点地方。哪怕只能证出一小步，也写清楚。','Three proofs. I’ll leave space for each and explain whatever I can prove, even if it’s only one step.')
      :coach('hall','碰上算式特别长的，先找一找有没有哪两项能凑在一起。','If a calculation looks long, see if a pair of terms will go together.');
  }

  function schoolReview(p,e){
    const g=e.openGrade??p.grade,second=e.at>=8;
    if(g===1)return second
      ?pal('class','多出来的和还缺的，有时我会弄反。咱们拿铅笔摆一摆吧。','I mix up how many are left and how many we need. Can we try it with pencils?')
      :desk('class','收卷啦！刚刚你是从哪一堆开始数的？','All done! Which pile did you count first?');
    if(g===2)return second
      ?coach('hall','你是从今天数起，还是从明天数起？说给我听听。','Would you count today or start tomorrow? Tell me why.')
      :hero('class','把一大堆分成小堆，就知道自己数到哪儿了。','Smaller piles make it easier to remember where I am.');
    if(g===3)return second
      ?desk('teamwork','把没选的那几个也讲讲吧。我想知道哪条线索最管用。','Tell me about the choices you ruled out too. Which clue helped most?')
      :pal('hall','我想试试只看题目就猜出第一步。你来念给我听？','I want to see if I can spot the first step. Will you read me the problem?');
    if(g===4)return second
      ?hero('library','我想把最后那段讲给同桌听。要是听到一半停下来，我就知道还得补哪句。','I’ll try explaining the last part to my classmate. A puzzled look will tell me where to add a line.')
      :coach('class','把你觉得最巧的一步留下。换两个数，它还管用吗？','Pick your cleverest step. Would it still work if we changed two numbers?');
    if(g===5)return second
      ?pal('class','咱们各挑一种办法，看看能不能说服对方。','Let’s each choose a method and try to convince the other.')
      :coach('teamwork','要是规律只管前面几项，怎么才能看出来？','If a pattern stopped working after a few terms, how would you catch it?');
    if(g===6)return second
      ?desk('library','今天我想借你的证明读一遍，读到没跟上的地方就画个问号。','May I read your proof? I’ll put a question mark wherever I lose the thread.')
      :hero('quiet','我想选一道题，从结果往回算到题目给的数。','I’ll pick a problem and work backward from the answer to the numbers we started with.');
    if(g===7)return second
      ?coach('class','从最后一题开始吧。哪句话把答案和理由接起来了？','Let’s start with the last problem. Which sentence connects the answer to the reason?')
      :hero('library','把讲评盖住，我能不能自己再算一遍？','Can I do it again with the solution covered?');
    if(g===8)return second
      ?desk('hall','两道证明里，要挑一道改写，你会选哪道？','Which of the two proofs would you choose to rewrite?')
      :pal('sunset','下楼前，把你想再做一遍的题号告诉我。我也去试试。','Before we go downstairs, tell me which problem you’d try again. I’ll try it too.');
    return second
      ?coach('library','今天的讲评里，留意一下最容易被省略的条件。','As we review the paper, look for the condition that’s easiest to leave out.')
      :hero('class','有道短答我还想多问一句。它为什么只有这一个答案？','There’s one more thing I want to ask about a short answer. Why is it the only one?');
  }

  function girls(p,e,h){
    if(e.side==='egmo'){
      if(h.current.some(a=>a.status==='team'))return pal('sunset','两张名单我分开放了。接下来这两天，给 EGMO 留一页新的。','I put the team lists in separate folders. Let’s start a new page for EGMO.');
      if(h.current.some(a=>a.status==='cut'))return hero('quiet','上回没过那道线，我难过了好一阵。今天我有自己的 EGMO 座位。','Missing that cutoff hurt. Today I have a seat of my own at EGMO.');
      return choose(p,e,[
        coach('hall','EGMO 开场了。把袖口理好，先读完今天的三题。明天的事，明天再想。','It’s EGMO. Settle in and read today’s three problems. Tomorrow can wait.'),
        hero('exams','我想把今天最喜欢的那道题带回去，讲给{friend}听。','I want to show {friend} my favorite problem from today when I get home.'),
        desk('teamwork','等两场都结束，给我讲讲你在 EGMO 最想再试一次的题。','When both papers are over, tell me which EGMO problem you’d most like to try again.')
      ]);
    }
    if(e.from?.length){
      const missing=e.from.some(n=>!h.current.some(a=>a.n===n));
      if(missing)return seasonLine(p,e,
        coach('quiet','本届的成绩还缺一项。今天只核对名单，没有补考。','A result is missing for this cycle. Today is a roster check, with no make-up paper.'),
        hero('library','这里要用同一届的几份成绩。缺的那一份，不能拿别的比赛来补。','The scores all have to come from the same cycle. I can’t fill the gap with a different contest.'),
        desk('hall','我帮你看过了，还少一场的成绩。今天不发新卷子。','I checked the list for you. One score is still missing, and there’s no new test today.'),
        hero('quiet','名单旁边有个空格。这一届缺少的那场，没法靠今天补上。','There’s a gap in my record. I can’t make up the missing result here today.'),
        coach('library','今天查的是原来的成绩，缺的那一项不能用练习分代替。','They’re checking existing results today. A practice score won’t fill the gap.'),
        pal('hall','这页上少一场成绩。我陪你到外面坐会儿吧。','There’s a score missing on this page. Let’s sit outside for a bit.'));
      if(h.prior?.side==='girls')return seasonLine(p,e,
        hero('quiet','这次等女生队名单，我把这一届用到的成绩放在了一起。','While I wait for the girls’ team list, I’ve put this cycle’s results together.'),
        desk('hall','这次不用再答一张卷子。名单出来前，咱们去窗边吧。','No extra paper this time. Shall we wait for the list by the window?'),
        coach('library','女生队看的是这一届指定的几项成绩。把其他年份的表先收好。','Only the designated results from this cycle count for the girls’ team. Put the older sheets away for now.'),
        pal('quiet','你已经把该交的卷子都交了。等消息的时候，我来陪你。','You’ve handed in all the papers they need. I’ll wait with you.'),
        hero('library','笔先收起来。今天只等 EGMO 的名单，不用再进考场。','I’ll put my pen away. Today I’m waiting for the EGMO list, with no test to sit.'));
      switch(p.id){
        case 'CHN':return coach('library','这次沿用冬令营成绩，女生另排名次。先把笔收起来，等这份名单。','They’ll rank the girls separately using CMO scores. Put your pen away while we wait for this list.');
        case 'USA':return desk('library','TSTST、十二月和一月的 TST。今天核对的是这三场，别翻到另一届去了。','TSTST and the December and January TSTs. We need those three results from the same cycle.');
        case 'GBR':return hero('quiet','BMO1 和 BMO2 的成绩都在这儿。轮到等女生队的消息了。','Both of my BMO results are here. Now I’m waiting to hear about the girls’ team.');
        case 'FRA':return coach('library','这次合看 POFM 前三次测验。二月两张卷子在成绩单上占同一行。','They use the first three POFM tests. February’s two papers share a single line on the record.');
        case 'FIN':return hero('quiet','原来等名单比写卷子还紧张。周末营那页成绩单，我又翻了一遍。','Waiting feels harder than writing. I’ve checked that weekend camp result again.');
        case 'IRL':return pal('library','IrMO 决赛成绩已经有了。今天评选女生队，不用再进一次考场。','Your IrMO final score is in. No need to sit another paper for the girls’ team.');
        case 'AUS':return coach('camp','四张 TST 卷子分成两组看。EGMO 有自己的名单。','We’re looking at the four TST papers in two pairs. EGMO has its own team list.');
        case 'NZL':return hero('camp','营里的这份成绩，还要拿来看 EGMO 邀请。我的包先不收了。','The camp result also counts for EGMO invitations. I’ll leave my bag unpacked a bit longer.');
        default:return coach('library','今天用已经交过的成绩单评选女生队，不另发试卷。','The girls’ team review uses earlier results. There’s no new paper today.');
      }
    }
    if(h.prior?.status==='egmonot')return seasonLine(p,e,
      pal('hall','{hero}，上次没选上，这次又来争取了。考完见，咱们去吃点热的。','{hero}, you’re trying for the team again. Let’s get something hot to eat when you’re done.'),
      coach('camp','上次的女生选拔已经结束了。今天先想一想，第一份证明怎么开头。','Last time is behind you. Today, think about how you want your first proof to begin.'),
      hero('quiet','又轮到 EGMO 选拔。我想试一试，写完一段就回头读一遍。','Another shot at the EGMO team. I’ll try reading each paragraph back as I finish it.'),
      desk('hall','又是女生选拔日。那份旧卷子先别翻了，保留一点新鲜感吧。','It’s selection day again. Leave the old paper in your bag and give the new one a fresh look.'),
      hero('exams','上回离开时，我还想再来一次。今天我坐在这里了。','When I left last time I wanted another chance. Now I’m here.'));
    switch(p.id){
      case 'JPN':return coach('quiet','JMO 和 JGMO 共用预选，接下来各有各的名单。今天安心写女子本选。','JMO and JGMO share a preliminary round but have separate invitation lists. Today, focus on the JGMO final.');
      case 'IND':return hero('camp','十二月的女生选拔营有两张卷子。我先给第一张留足写证明的时间。','Two papers at the December girls’ camp. I’ll save time to write out my proofs on the first one.');
      case 'ROU':return (e.openGrade??p.grade)===8
        ?hero('hall','高级组选拔还没轮到我。这两场女生选拔，我现在就能试。','I’m too young for senior selection, but I can try these two girls’ papers now.')
        :coach('hall','女生选拔这两天单独算成绩。先把其他赛程从脑子里放下。','These two days count toward the girls’ team alone. The other contests can wait.');
      case 'BRA':return desk('camp','两场女生选拔，先把今天这页铺平。别拿 OBM 的分数替自己下结论。','Two trials for the girls’ team. Start with today’s paper. Your OBM score doesn’t settle this.');
      case 'CAN':return hero('quiet','今天这份证明卷，争的是 EGMO 席位。CanMO 的事留到另一页。','I’m writing proofs for an EGMO place today. I’ll think about CanMO later.');
      case 'ZAF':return pal('camp','一月的女生选拔还有第二场。我们等两场都交完了再聊答案吧。','There’s a second paper in the January girls’ trials. Let’s wait until both are in before comparing answers.');
      case 'IRN':case 'RUS':return coach('camp','这是模拟邀请的女生选拔。两张卷子单独评，先从你读得最明白的一题开始。','These simulated girls’ trials have two papers of their own. Start with the problem you understand best.');
      default:return coach('hall','这场单独选 EGMO 代表队。先给写得最有把握的证明留足篇幅。','This selection is for EGMO. Give your strongest proof enough room.');
    }
  }

  function china(p,e,h){
    const n=e.n;
    if(e.direct)return seasonLine(p,e,
      coach('hall','女奥有机会直通冬令营。把这两天的证明写清楚，九月高联另作准备。','CGMO can lead straight to winter camp. Write clearly both days. We’ll prepare separately for the September League.'),
      pal('camp','我在日历上把女奥和九月高联分开圈了。今天咱们先看眼前这场。','I circled CGMO and the September League separately on the calendar. One event at a time.'),
      hero('quiet','女奥有两天。今天的四道题，我想先找出最有把握的一道。','Two days at CGMO. I’ll start by finding the problem I feel best about among today’s four.'));
    if(n===league){
      if(h.current.some(a=>a.direct&&a.status==='direct'))return hero('quiet','女奥拿到的冬令营席位还在。今天我想看看，自己能把二试写到哪一步。','I’ve already earned a place at winter camp through CGMO. Let’s see how far I can get on paper two.');
      if(h.current.some(a=>a.direct&&a.status==='played'))return coach('hall','女奥那张直通名单已经翻过去了。高联给你另一条进冬令营的路。','The direct places from CGMO are settled. The League gives you another route to winter camp.');
      if(h.current.some(a=>a.n.includes('中国北方数学夏令营')&&a.status==='played'))return desk('hall','北方赛演练过这个节奏。今天一试交完，咱们先不对答案。','We practiced this format at the northern camp. Let’s hold off on comparing answers between papers.');
      return choose(p,e,[
        coach('class','一试看钟，二试看纸。给想到的办法留够地方，把每一步写清楚。','Watch the clock on the first paper. On the second, give each argument room to breathe.'),
        desk('hall','中间休息的时候，我在窗边等你。谁也别先报填空答案。','I’ll meet you by the window during the break. No calling out answers.'),
        hero('quiet','九月的高联，先把第一张卷子放平。二试的四道题，等铃响再想。','The September League is here. I’ll smooth out the first paper. Those four problems on the next one can wait.')
      ]);
    }
    if(n===winter)return h.current.some(a=>a.direct&&a.status==='direct')
      ?pal('camp','从女奥那张名单到冬令营门口，终于走到这儿了。你先进去，我帮你收好围巾。','From the CGMO list to the winter camp door. You’re here. I’ll look after your scarf.')
      :coach('camp','冬令营这两天，每天三道题。一处能独立证明的结论，也值得认真写下来。','Three problems a day at winter camp. Even a lemma you can prove on its own deserves a clear write-up.');
    if(n===first){
      if(h.current.some(a=>a.n.startsWith('RMM')&&a.status==='played'))return hero('camp','RMM 那几页先夹好。国集第一阶段分两轮，我给每轮都留了一张复盘纸。','I’ll set the RMM pages aside. I’ve saved a review sheet for each round of the first camp stage.');
      return coach('camp','第一阶段分两轮。头两张卷子交完，来找我聊一件你想改的小事。','This stage has two rounds. After the first two papers, come tell me one thing you’d change.');
    }
    if(n===second)return h.current.some(a=>a.n===first&&a.status==='next')
      ?coach('camp','上一阶段的四张卷子先放进蓝夹子。现在换个空夹子，六个席位看这一阶段的四场。','Put those first four papers in the blue folder. Start a fresh one. The next four papers decide who gets the six places.')
      :coach('camp','第二阶段的四场一起计分。现在只管眼前这张纸。','All four papers in this stage count together. For now, stay with the page in front of you.');
    if(n.startsWith('中国东南'))return seasonLine(p,e,
      desk('festival','东南赛这两天，我想给自己养成个习惯。交卷前检查一遍有没有漏掉情形。','At the southeastern camp I want to make a habit of checking for missing cases before handing in.'),
      coach('camp','东南赛按组交流。要是决定参加，讲评时找一份和自己想法不同的解法。','At the southeastern camp, look for a solution in your division that takes a different approach.'),
      hero('quiet','东南赛每天四题。我要试着在第一遍读题时就分好时间。','Four problems a day at the southeastern camp. I’ll plan my time on the first read.'),
      pal('bus','暑假里能跟别的学校交流挺难得。要是参赛，挑一道你喜欢的题回来吧。','It’s a chance to meet students from other schools this summer. Bring back a favorite problem if you go.'));
    if(n.startsWith('中国西部'))return seasonLine(p,e,
      pal('bus','西部赛每天四题。今天的卷子交掉，明天就要重新开始了。','Four problems a day at the western invitational. Tomorrow you start fresh.'),
      coach('camp','西部赛有两天，给第二天也留点精力。','The western invitational lasts two days. Save some energy for the second.'),
      hero('hall','要是参加西部赛，我想试一试先画图、后计算的办法。','If I enter the western invitational, I want to try drawing before calculating.'));
    if(n.startsWith('中国北方'))return seasonLine(p,e,
      coach('camp','把北方赛当成一次高联彩排。留意两场之间，自己要多久才能静下来。','Use the northern camp as a League rehearsal. Notice how long it takes to settle between papers.'),
      hero('class','北方赛先短卷，再长卷。我想试试第一场结束就把草稿收起来。','Short paper first, long paper second. I’ll put my notes away as soon as the first one ends.'),
      desk('hall','听说北方赛也按联赛的节奏来。你准备给一试的解答题留几分钟？','The northern camp follows the League format. How much time will you save for the written problems on paper one?'),
      pal('camp','这场演练不算联赛成绩。试个新办法也好，回来讲给我听听。','This rehearsal won’t count toward the League. If you try a new approach, tell me about it afterward.'));
    if(n.startsWith('广东赛区')||n.startsWith('天津区级')||n.startsWith('芜湖校内'))return seasonLine(p,e,
      coach('class','这场演练单独记成绩。我想看看你从填空换到解答时，给自己留了多少时间。','This rehearsal is scored separately. See how much time you save for the written problems.'),
      desk('class','这次我打算做完填空就看一眼钟。你呢？','I’ll check the clock just after the short answers. How about you?'),
      hero('quiet','先试一次这样的卷子。遇到费时间的填空，我要给后面的解答题留点余地。','I’ll try this format. If one blank takes ages, I’ll save time for the written problems.'));
    return null;
  }

  function abroad(p,e){
    const n=e.n;
    switch(p.id){
      case 'USA':
        if(n.startsWith('AMC '))return desk('hall','AMC 拿不准的题我先空着。等走完一遍，再回来看哪些值得试。','If I’m unsure on the AMC, I leave it blank the first time through. Then I go back and decide what to try.');
        if(n==='AIME')return coach('quiet','AIME 分两段计时。交出前一段就翻不回来了，答题格要在这之前检查。','AIME has two separately timed sections. Check the answer boxes before submitting. You can’t go back.');
        if(n.startsWith('USAJMO'))return hero('class','现在要交的是整篇证明。就算猜到了答案，我也得把理由交代清楚。','Now I’m handing in proofs. Even if I can guess the answer, I still need to show why it’s right.');
        if(n.startsWith('TSTST'))return coach('camp','三场合起来争候选资格。今天别急着算国选总分。','These three papers decide who enters the selection group. It’s too early to total team scores.');
        if(n.includes('十二月 TST'))return hero('quiet','十二月这场开始，给国选另开一页。先写上今天的日期。','The December TST starts a fresh page for team selection. I’ll put the date at the top.');
        if(n.includes('一月 TST'))return desk('hall','一月这张卷也计入国选。咱们等交完卷，再谈每道题从哪里入手。','The January TST counts too. Let’s compare starting points once the paper is in.');
        if(n.includes('RMM'))return coach('exams','今天写 RMM 首日卷，计入国选。考同一张卷，和拿到出访名额是两件事。','The first RMM paper counts for selection. Sitting this paper doesn’t decide who travels.');
        if(n.startsWith('USAMO'))return hero('hall','这份 USAMO 算在候选组的总成绩里。题目还没读，先别给自己排名。','This USAMO counts toward the selection total. I haven’t even read the problems yet. Rankings can wait.');
        break;
      case 'HKG':
        if(n.startsWith('IMO 香港'))return hero('hall','五月这场从短答开始。先把会算的写稳，长证明留到练习时再磨。','The May round starts with short answers. I’ll check my arithmetic now and work on longer proofs in practice.');
        if(n.startsWith('八月'))return coach('class','八月增益班的测验也要计分。把用到的条件写明白，让阅卷人找得到。','The August enrichment test counts. Make each assumption easy for the reader to find.');
        if(n.startsWith('CMO'))return desk('camp','今天可以试试冬令营的卷子。交流赛单独记成绩，我想看看自己的第二天会怎样。','A chance to try the CMO papers. This exchange has its own score. I’m curious about day two.');
        if(n.startsWith('CHKMO'))return coach('hall','这张 CHKMO 卷会进综合成绩。四道证明，哪一题最先让你看出门道？','CHKMO counts toward selection. Which of the four problems would you tackle first?');
        break;
      case 'JPN':
        if(n.startsWith('JJMO'))return n.includes('预选')?desk('class','今天考少年组。先把答案写在该填的格子里，别往旁边的卷子上瞧。','Junior round today. I’m keeping each answer in its own box and my eyes on my own paper.'):coach('hall','JJMO 本选要写证明了。每写完一段，问一句“所以呢”。','You’ll write proofs in the JJMO final. Ask “What follows?” after every paragraph.');
        if(n==='JMO 预选')return hero('quiet','预选只收答案。我得给最后的抄写留一点时间。','Only the answers count in the preliminary. I’ll save time to copy them carefully.');
        if(n==='JMO 本选')return coach('class','五道证明，先找你最能说清的一道。','Five proofs. Find the one you can explain most clearly.');
        break;
      case 'KOR':
        if(n.includes('KMO 高中组一试'))return hero('class','一试的分值不全一样。看题号的时候，顺便看看旁边的分数。','KMO problems are worth different amounts. I’ll check the points beside each problem number.');
        if(n.includes('KMO 高中组二试'))return coach('camp','二试两场都写证明。第一天做完，别急着把第二天的力气也用光。','Two proof papers for round two. Keep some energy for the second day.');
        if(n==='KMO 最终试')return desk('hall','名字里有“最终”两个字，我还是得先看清楚，后面另有代表队终选。','It says “KMO final,” but the team decision is a separate event.');
        break;
      case 'IND':
        if(n.startsWith('IOQM'))return (e.openGrade??p.grade)===12?coach('hall','十二年级走 B 组，先核对自己的组别。题目分值也要逐道看。','Grade 12 students compete in Category B. Check your group and the points for each problem.'):desk('class','IOQM 的填答格小，抄错一位就可惜了。咱们都留点时间核对吧。','It’s easy to copy one digit wrong in those IOQM boxes. Let’s both save time to check.');
        if(n.startsWith('RMO'))return hero('class','地区赛要把证明交上去了。我得分清楚哪些步骤只在草稿里。','The regional round calls for proofs. I’ll check that no key step gets left on my scratch paper.');
        if(n.startsWith('INMO '))return coach('hall','INMO 六道题，先找一道能写出完整理由的。做完第一遍还有机会回头。','Six INMO problems. Find a full argument first. You can return to the others on a second pass.');
        break;
      case 'IRN':
        if(n.startsWith('第三轮'))return coach('camp','前四卷分专题，后两卷综合。给每一科都留一张新纸，别把昨天的办法硬套过来。','Four subject papers, then two mixed ones. Use a fresh page for each topic. Yesterday’s method may not fit.');
        break;
      case 'RUS':
        if(n.includes('市级'))return hero('class','市级这一轮，我给每个答案旁边留点空，方便回头核算。','For the city round I’ll leave room beside each answer so I can check it later.');
        if(n.startsWith('全俄决赛 · 本'))return coach('hall','先写好本年级的决赛卷。你读完卷子，想先跟哪道题打交道？','This final is for your grade. Read all the problems first. Which one would you start with?');
        if(n.startsWith('夏季集训'))return pal('camp','夏天这四场够长的。我给你留了靠窗的位置，课间来坐会儿。','Four summer tests make a long stretch. I saved you a window seat for the break.');
        if(n.startsWith('全俄决赛 · 十一'))return hero('quiet','这次十一年级卷要放进综合成绩里。我在笔记上另外写清这一届的年份。','The Grade 11 paper counts toward selection. I’ll label my notes with the right cycle.');
        if(n.startsWith('五月后备'))return coach('hall','今天争取的是后备资格。哪一步最难说服自己，就多写一句。','You’re trying for a place on the reserve squad. Add a sentence where a reader might have doubts.');
        if(n.startsWith('全俄中学生'))return n.includes('地区')?hero('exams','到地区级要连写两场证明了。先把题目里的限制挨个标出来。','Two proof papers at regional level. I’ll mark each restriction as I read.'):pal('class','全俄这轮从短答练起。算完一道就检查一道，别把单位抄到下一格去。','Short answers this round. Check each result before moving to the next box.');
        break;
      case 'VNM':
        if(n.startsWith('河内'))return hero('class','地方队选拔有两场。今天要把自己想明白的部分写够，别全留在脑子里。','Two papers for local selection. I’ll get the ideas I understand onto the page.');
        if(n.startsWith('VMO'))return coach('hall','VMO 两张卷的题数不一样。第二场开始前，重新算一次时间。','The VMO papers have different numbers of problems. Make a new time plan for day two.');
        break;
      case 'ZAF':
        if(n.includes('第二轮'))return coach('class','第二轮按分值分组。做完一组再看钟，给后面的组也匀点时间。','Round two has groups with different point values. Check the time between groups.');
        if(n.startsWith('SAMO 全国'))return coach('hall','SAMO 决赛写六道证明。写出一个答案的时候，想想还能补上哪一段理由。','Six proofs in the SAMO final. Each time you reach an answer, ask what still needs explaining.');
        if(n.startsWith('SAMO'))return desk('class','这次先写短答。等我做完第一遍，想再从末尾往前查一遍。','Short answers today. I’ll check from the end once I’ve made a first pass.');
        break;
    }
    return null;
  }

  function moreRoutes(p,e){
    const n=e.n;
    switch(p.id){
      case 'FIN':
        if(n.startsWith('MAOL 校内'))return pal('hall','校内初赛结束后，我想听你讲讲哪一题读了两遍才看懂。','After the MAOL school round, tell me which problem took a second reading.');
        if(n.startsWith('MAOL'))return hero('quiet','全国决赛给的时间长一点。多出来的时间，我想拿来检查自己的推理。','There’s more time in the national final. I’ll spend some of it checking the logic.');
        if(n.includes('周末营测验'))return coach('camp','周末营这张卷也计分。下课铃响以前，让你的最后一句能接上第一句。','The weekend camp test counts. Before the bell, check that your last line answers the question.');
        if(n.startsWith('北欧'))return hero('exams','北欧赛有四道题。题号边我想留点空，记住哪一题还要回来。','Four problems at the Nordic contest. I’ll mark any that I want to come back to.');
        break;
      case 'GBR':
        if(n.includes('高级数学挑战赛'))return coach('class','SMC 有拿不准的题，可以先空着。别让一个猜测吃掉后面检查的时间。','Leave uncertain SMC answers blank for now. Don’t let a guess cost you your checking time.');
        if(n.endsWith('BMO1'))return hero('hall','BMO1 有六道证明。我先挑一道能从头讲到尾的。','Six proofs in BMO1. I’ll start with one I can explain from beginning to end.');
        if(n.endsWith('BMO2'))return desk('library','BMO2 只有四道题，我倒想多留点时间给最后几行。','Only four problems on BMO2. I’d like a little more time for the last few lines.');
        if(n.includes('剑桥'))return coach('camp','剑桥春营先看前两场。面前这张卷子，还不用替后两场操心。','These are the first two trials at Cambridge. The other two can wait.');
        break;
      case 'FRA':
        if(n.includes('线上初轮'))return hero('online','秋季杯的第一场在屏幕上。我把草稿纸和答案框一一对好。','The autumn opener is online. I’ll match my notes to the answer boxes.');
        if(n.includes('校内二轮'))return coach('class','这一轮从短答换到证明时，别忘了给读者补上你心里那一步。','As you move from short answers to proofs, include the step you did in your head.');
        if(n.includes('二月双日'))return desk('quiet','二月测验，两张卷子题数不同。我得给每一场单独排时间。','The February papers have different numbers of problems. I’ll plan each day separately.');
        if(n.includes('第三次')||n.includes('第四次'))return pal('hall','给 POFM 这张卷留一个空文件袋吧。回头我想看你最想保留的那一页。','Keep a folder for this POFM paper. I’d like to see which page you want to save.');
        break;
      case 'ROU':
        if(n.includes('县级'))return desk('hall','到了县级赛，我容易盯着第一题不放。等会儿提醒我先把题都读完。','At the county round I tend to get stuck on problem one. Remind me to read the whole paper first.');
        if(n.includes('全国赛'))return hero('quiet','ONM 全国赛，四道题。我给自己定了个规矩，没想清的地方先留一行。','Four problems at the ONM national round. I’ll leave a line wherever I still need to think.');
        if(n.startsWith('ONM'))return (e.openGrade??p.grade)>=11
          ?coach('class','这一级的 ONM 要把微积分也放在心上。用定理前，先看条件齐不齐。','Calculus can come up at this level of ONM. Check the assumptions before you use a theorem.')
          :hero('hall','ONM 这轮，我给每一步用到的定理都留了写条件的位置。','For this ONM round I’ll leave room to state the conditions of each theorem.');
        if(n.includes('缩编'))return hero('camp','这一轮要缩小集训队名单。我先把自己的题号写清楚，名单的事等交卷再看。','The squad gets smaller this round. First, number my answers clearly. The list can wait.');
        if(n.includes('高级组'))return coach('camp','高级组加试的纸别舍不得用。换一种想法，就另起一行。','Use the paper you need in the senior trials. Give each new idea a fresh line.');
        break;
      case 'IRL':
        if(n.startsWith('IrMO 校内'))return desk('class','校内这场时间短。要不要一起试试，考完再比较起手？','The school round is short. Want to try it and compare first moves afterward?');
        if(n.startsWith('IrMO 全国'))return coach('hall','IrMO 全国决赛两张卷子。每一场都给自己留一点从头检查的时间。','Two papers in the IrMO national final. Save time to check your work on each one.');
        break;
      case 'CAN':
        if(n.startsWith('COMC'))return hero('class','COMC 前后两部分的写法不一样。到了证明题，我得给每一步补理由。','The COMC switches from short answers to proofs. I’ll explain each step once I get there.');
        if(n.startsWith('CanMO'))return coach('exams','CanMO 这份成绩要带进终选。先读完五题，把最清楚的一条思路写完整。','CanMO counts toward selection. Read all five, then write out your clearest idea.');
        break;
      case 'BRA':
        if(n.startsWith('Jacob'))return hero('hall','Jacob Palis 这份卷子，题目分值有轻有重。我先看看最想动笔的是哪题。','Questions on this Jacob Palis paper have different values. Which one do I want to try first?');
        if(n.startsWith('OBM'))return e.division===1
          ?coach('class','一级 OBM 在这里看的是后续资格。把这五份证明写好，国选另计分。','Level 1 OBM can open the door to the trials. Give these five proofs your best. Selection is scored separately.')
          :coach('hall','OBM 两天的卷子一起看。别因为第一天的一道题，把第二天的觉也赔进去。','Both OBM papers count together. Don’t let a first-day problem cost you a night’s sleep.');
        if(n.includes('国选第一试'))return desk('class','国选这张卷开始计分了。我会在题号旁记下自己第一次换思路的时间。','This first test counts. I’ll note when I first decide to switch approaches.');
        break;
      case 'AUS':
        if(n.includes('夏季赛'))return seasonLine(p,e,
          hero('sunset','夏季这场，我想给自己试一个平时舍不得花时间的办法。','At the summer contest, I want to try a method I rarely have time for.'),
          pal('bus','夏季赛可以自己决定参不参加。要是想去，我帮你看看车次。','The summer contest is optional. If you’d like to go, I’ll check the bus times.'),
          coach('class','夏季赛的成绩单列。想练哪一种证明写法，就拿这场试一试。','The summer contest is scored separately. You can use it to try a different way of writing a proof.'),
          hero('quiet','要是这次参赛，我想试试把最难说明的那一步写在最前面。','If I enter, I’ll try writing the hardest step to explain first.'),
          desk('teamwork','夏季赛要是碰到好题，记得留给社团。','If you see a good summer contest problem, save it for the club.'));
        if(n.includes('冬季赛'))return coach('class','今天这场 AMO 冬季赛要看资格。每做完一道，确认题目问的都答到了。','The AMO winter round affects qualification. Check that you’ve answered every part of each problem.');
        if(n.includes('AMO 全国决赛'))return desk('hall','两天各四道证明。我打算每一天都带一支备用笔。','Four proofs on each of two days. I’m bringing a spare pen both days.');
        if(n.includes('TST 第一'))return hero('camp','第一卷和第二卷放在一组。两场里，我都想留点时间给最后的检查。','The first two TST papers count together. I’ll save time to check both.');
        break;
      case 'NZL':
        if(n.includes('居家卷'))return hero('home','这份居家卷我自己来。每次停笔，我都想给下一回留一句从哪儿继续。','I’ll work on this take-home paper by myself. When I pause, I’ll leave myself a note on where to resume.');
        if(n.startsWith('NZMO'))return coach('hall','第二轮要在考场里分好时间。先在心里给每一道题划个大致的范围。','Round two is in person. Make a rough plan for how long to spend on each problem.');
        if(n.includes('候选组选拔'))return pal('camp','一月营这张卷写完，咱们再谈最喜欢的题。现在我先把本子合上。','We can compare favorites after the January camp paper. I’ll close my notebook for now.');
        break;
      case 'SGP':
        if(n.includes('SMO 公开组第一'))return coach('hall','公开组这一轮先看短答。读题时顺手把需要精确到哪一步圈出来。','The first round of the SMO Open is short answers. Underline exactly what each question asks for.');
        if(n.includes('SMO 公开组第二'))return hero('class','第二轮有五道证明，答出来还要让别人读得懂。','Five proofs this round. I need to make the answers clear to someone else.');
        break;
    }
    return null;
  }

  function before(p,e){
    const home=HomeLines.before(p,e);if(home)return home;
    if(!p||!e||typeof e.n!=='string'||e.status==='skipped'||e.status==='notInvited')
      return hero('quiet','先把桌面腾出一块地方。','I’ll clear a little space on my desk.');
    if(p.lab||e.drill||e.revisit)return hero('library','这一页只留给自己练习。我想知道，哪一步最值得重写。','This page is just for practice. Which step would I most like to rewrite?');
    if(e.practice)return school(p,e);
    if(WorldStage.world(e))return coach('exams','头一天的三道题，先都读一遍。遇到卡住的地方，把能证明的引理先写下来。','Read all three problems first. If you get stuck, write down the lemmas you can prove.');
    if(WorldStage.isMain(e))return hero('exams','坐进考场的时候，我看了一眼四周。去年十一月跟我一起考 AMC 的朋友也来了。','I spot a friend from last November’s AMC as I take my seat.');
    if(WorldStage.isOly(e))return hero('class','这次回自己学校考。四道证明，四个小时。我在每页边上留了地方画图。','Back at my own school. Four proofs in four hours. I’ve left room for a diagram on every page.');
    const h=past(p,e);
    if(e.side==='girls'||e.side==='egmo')return girls(p,e,h);
    if(e.side==='camp'&&e.n.startsWith('MOP'))return coach('camp','MOP 里，总有人用你没见过的办法。听到一半跟不上，就记下断开的那一步。','At MOP you’ll see unfamiliar methods. When you lose the thread, mark the exact step.');
    if(e.side==='camp'&&h.prior?.status==='camp')return seasonLine(p,e,
      desk('camp','今天的课，我想坐前面一点，看看老师是怎样从草稿里挑出关键那句的。','I’d like to sit closer today and see how the teacher picks the key line out of a draft.'),
      coach('teamwork','带着一个还没解决的问题进来。散场前，可以找人一起试。','Bring one unsolved problem. Find someone to try it with before we leave.'),
      pal('library','我给你留了个靠过道的座位，上黑板方便。','I saved you an aisle seat so you can get to the board easily.'),
      hero('class','这回我带了张空白纸。听课时只记自己没想到的那一步。','I’ve brought a blank page this time. I’ll write down just the step I wouldn’t have thought of.'),
      desk('camp','咱们各挑一道题带进去，课后交换笔记怎么样？','How about taking one problem each and swapping notes afterward?'));
    if(e.side==='camp')return choose(p,e,[
      coach('camp','今天没发考卷。挑一道你愿意站起来讲的题，我在最后一排听。','No test today. Pick a problem you’d like to present. I’ll listen from the back.'),
      hero('teamwork','进营第一件事，先找个能一起核对草稿的人。','First thing at camp, I’ll find someone to compare drafts with.'),
      desk('camp','我想去听一个跟自己想法最不一样的人讲题。你呢？','I want to hear a solution that’s nothing like my own. What about you?')
    ],h.current.filter(a=>a.side==='camp').length);
    if(h.retry){
      if(e.n===league)return seasonLine(p,e,
        desk('hall','上次高联在这里没能晋级。今天卷子还没发，先把笔放松一点。','You missed the League cutoff last time. The papers aren’t out yet. Loosen your grip a little.'),
        hero('quiet','上次高联没有过线。这次我想试试先拿下有把握的题。','I missed the League cutoff last time. Today I’ll start with the problems I’m sure about.'));
      if(e.final)return hero('quiet','又走到了上回没过的终选。这一次，我先把眼前的题读完。','Back at the final selection where I fell short last time. First, read what’s in front of me.');
      return seasonLine(p,e,
        coach('hall','上回这关没过，你还记得吧。今天我只想听你说，准备先做哪一步。','This is where you fell short last time. Tell me how you’d like to start today.'),
        pal('sunset','{hero}，这次你又来试了。散场后给我讲一道你愿意讲的题吧。','{hero}, you’re back for another try. Tell me about one problem afterward, if you like.'),
        hero('quiet','又是上次停下来的那一轮。我把旧成绩单留在家了。','Back at the round where I fell short. I left the old result sheet at home.'),
        desk('class','要不要试试每做完一道就停两秒？我常在那两秒想起漏看的条件。','Try pausing for two seconds after each problem. That’s when I often notice what I missed.'),
        hero('hall','这回再进考场，我打算先读完题目再看钟。','This time I’ll read the problems before I look at the clock.'));
    }
    if(h.renewed&&e.n!==league)return seasonLine(p,e,
      coach('hall','上一届的成绩留在上一届。新一轮开始，想先改掉哪个小习惯？','You start with a clean slate this season. Which habit would you like to change?'),
      pal('quiet','这是新一届的第一步。慢慢来，我陪你等开场。','First step in a new cycle. Take your time. I’ll wait with you.'),
      hero('class','新学年的赛历换上去了。今天这一场，想试试自己的新办法。','The new calendar is up. This looks like a good chance to try a different approach.'),
      desk('hall','这一届，咱们要不要每场过后只交换一个最想问的问题？','How about sharing just one question after each contest this season?'),
      coach('library','过去的卷子可以用来练习。今天就让它们留在书架上吧。','Old papers are useful for practice. Today they can stay on the shelf.'));
    const local=p.id==='CHN'?china(p,e,h):abroad(p,e)||moreRoutes(p,e);
    if(local)return local;
    if(e.n.includes('RMM')||e.n.includes('罗马尼亚大师赛'))return e.side==='score'
      ?coach('exams','同卷测验也计分。先把排在最前面的想法用一个小例子试一试。','You’ll sit the same paper, and it counts toward selection. Test your first idea on a small example.')
      :hero('camp','大师赛这次单独记成绩。我想给平时总是放到最后的那类题多一点时间。','RMM is scored separately here. I’d like to spend longer on a problem I’d usually leave until last.');
    if(e.n.includes('APMO'))return e.side==='score'
      ?coach('hall','亚太赛这张卷子会计入终选。题目多了，动笔前先把时间重新分一下。','This APMO paper counts toward selection. Plan your time before you start.')
      :desk('class','亚太赛单独记分。等考完，咱们各挑一道题，看看起手有没有碰到一起。','APMO is scored separately here. Let’s each choose a problem afterward and compare our first moves.');
    if(e.n.includes('巴尔干'))return hero('festival','巴尔干赛这四道证明，我想带一道回去，给社团当下次的讨论题。','I hope to bring one of these four Balkan problems back for a club discussion.');
    if(e.side==='invite')return pal('bus','邀请赛这张卷单独记成绩。要是参赛，回来告诉我哪道题让你停得最久。','The invitational is scored separately. If you go, tell me which problem kept you thinking the longest.');
    if(e.side==='score')return choose(p,e,[
      coach('class','这一场会带进总成绩。今天先把能讲清楚的步骤写够。','This paper counts toward the total. Write out every step you can explain.'),
      hero('quiet','记分表上轮到今天这一格了。先看这一场。','I’ll take the score sheet one box at a time. Just this paper for now.'),
      desk('teamwork','先把表格收起来吧。等这一卷也交上去，咱们再看总分。','Put the table away for now. Let’s look at the total after this paper.')
    ]);
    if(e.final)return choose(p,e,[
      coach('camp','走到终选了。名字和座位号核对好，再把第一题慢慢读一遍。','Final selection. Check your name and seat number, then read the first problem slowly.'),
      hero('quiet','名单上会有谁，我现在还不知道。我知道第一行该从哪儿读。','I can’t predict who’ll make the team. For now, I’ll start with the first line on the page.'),
      pal('hall','{hero}，我在外面等。今天写到哪一步，出来再慢慢说。','{hero}, I’ll wait outside. You can tell me how far you got when you’re ready.')
    ]);
    return choose(p,e,[
      hero('class','先把题读完。我想给纸边的每一个问号都留个位置。','Read the whole problem first. I’ll leave room for questions in the margin.'),
      coach('exams','你有权换一道题。换之前，把回头要查的那个地方画个圈。','You can change problems. First circle the place you want to come back to.'),
      pal('hall','我先把书收好。等考完，想说哪一题就说哪一题。','I’ll put the books away. Afterward, pick any problem you feel like discussing.')
    ]);
  }

  function between(p,e,i,count){
    const n=e.n;
    if(p.lab||e.drill||e.revisit)return hero('library','这页练习已经交了。下一页开始前，我想把这次改过的地方再看一遍。','This practice paper is in. I’ll look over what I changed before starting the next.');
    if(p.id==='CHN'){
      if(n===league)return seasonLine(p,e,
        desk('hall','一试收走了。我答应过自己不对填空，咱们去窗边站一会儿吧。','The first paper is in. No comparing answers yet. Let’s stand by the window for a bit.'),
        coach('quiet','一试到此为止。二试读题时，先把每道要证明的那句话找出来。','Paper one is over. On paper two, begin by finding the exact claim in each problem.'),
        hero('hall','我给自己留了这段休息时间。先喝口水，再去看二试的座位号。','This break is mine. I’ll have some water before I check my seat for paper two.'));
      if(n===winter)return pal('sunset','冬令营第一天到这里。回去的路上，咱们挑个跟数学没关系的话题。','Day one of winter camp is over. Let’s talk about something other than math on the way back.');
      if(n===first&&count===4)return [
        hero('quiet','第一张交了。我把最想回来重想的一步写在纸角，暂时合上本子。','One paper in. I’ll jot down the step I want to revisit and shut the notebook for now.'),
        coach('teamwork','两张交齐，第一轮结束。只挑一个地方，下一轮你想早点换题，还是多留几分钟写证明？','That’s round one. Pick one change for round two. Switch sooner, or save more time for writing?'),
        desk('hall','下一张就是这一阶段的最后一卷。先去接点水，回来把笔换支新的。','One paper left in this stage. Get some water first. I’ve got a fresh pen for you.')
      ][i];
      if(n===second&&count===4)return [
        coach('camp','第二阶段的第一卷收好了。刚才哪一刻你最专心？下一场试着早点找回那个节奏。','That’s the first paper of stage two. When did you feel most focused? Try to settle in a little earlier next time.'),
        pal('sunset','两卷过去了。走，陪我绕一圈。回来的时候再决定要不要看讲评。','Two papers down. Come for a walk. You can decide whether to look at the review when we get back.'),
        hero('quiet','还剩一卷。今晚就不翻旧成绩了。','One paper left. I’ll leave the old scores alone tonight.')
      ][i];
      if(e.direct)return seasonLine(p,e,
        coach('hall','女奥第一天收卷。今天没写完的想法，记个题号就好，第二天要换卷。','Day one of CGMO is over. Note anything unfinished by number. Day two brings a different paper.'),
        pal('sunset','女奥明天还有一场。今晚吃饭的时候，你想听听别的学校有什么趣事吗？','One more CGMO paper tomorrow. Over dinner, want to hear some stories from the other schools?'),
        hero('quiet','第一天的卷子交完了。今晚我只看一遍时间分配，明早再想题。','Day one is done. Tonight I’ll review how I used my time. More math can wait until morning.'));
      if(n.startsWith('中国北方'))return hero('quiet','这次演练最想试的，就是怎样把一试留在一试。','This is what I wanted to rehearse. Letting go of paper one before paper two.');
      if(n.startsWith('中国东南'))return hero('sunset','东南赛的第一天，最难的是停笔。还有四道新题在明天等我。','The hard part of day one was putting the pen down. Four new problems tomorrow.');
      if(n.startsWith('中国西部'))return desk('bus','今天四题到此为止。咱们都给明天留点精力吧。','That’s it for today’s four. Let’s both save some energy for tomorrow.');
    }
    if(e.side==='egmo')return hero('sunset','EGMO 的第一天就这样过完了。明天的三道题，值得一张干干净净的草稿纸。','Day one of EGMO is over. Tomorrow’s three problems deserve a fresh sheet of paper.');
    if(e.side==='girls')return seasonLine(p,e,
      coach('camp','女生选拔先交了一卷。名单要等两卷都收齐，先把肩膀放松。','One girls’ trial is over. The list comes out after both papers. Take a moment to relax.'),
      hero('quiet','第一卷已经交了。第二卷，我想把每个结论和它的理由写在一起。','The first paper is in. On the second I’ll keep each conclusion next to its reason.'),
      pal('hall','下一场前，想安静坐会儿，还是去窗边透透气？','Before the next paper, would you like to sit quietly or get some air by the window?'),
      desk('camp','等第二场也交了，换你给我讲一道最值得一试的题。','After the second paper, pick a problem you think I should try.'),
      coach('quiet','两场放在一起看。现在先说说，哪一步比你原来想的顺利？','Both papers count together. For now, which step went more smoothly than you expected?'));
    if(n==='AIME')return hero('quiet','前一段交出去了，没法回头改。下一段单独计时，我得重新看钟。','The first section is locked. The second has its own clock. Time to start fresh.');
    if(n.startsWith('TSTST'))return i===0
      ?pal('camp','第一场交了。候选组选拔还有两张卷子，要不要先去吃饭？','One paper down, two more in the selection trials. Shall we get something to eat?')
      :coach('quiet','最后一张候选组试卷，照自己的步子来。现在不用猜总分够不够。','One trial left. Work at your own pace. No need to guess the cutoff.');
    if(n.startsWith('VMO'))return coach('hall','第二场题数变了，时间也要重新分。先读完题，再决定哪一题先写。','The number of problems changes next time. Read the paper before deciding how to split your time.');
    if(p.id==='RUS'&&n.includes('秋季集训'))return coach('camp','秋季测验还有一场。给我说一说，今天哪个决定帮你省下了时间？','One more autumn paper. What helped you save time today?');
    if(p.id==='RUS'&&n.includes('冬季集训'))return desk('quiet','冬训这一场收卷了。我去拿外套，咱们走一段吧。','That’s the first winter test done. I’ll get my coat. Let’s take a walk.');
    if(p.id==='RUS'&&n.includes('十一年级'))return hero('quiet','十一年级卷的第一天收工。我想把一道题记下来，等两天都结束了再试。','Day one of the Grade 11 final is over. I’ll save one question to try after both days.');
    if(p.id==='KOR'&&n.includes('KMO 最终试'))return hero('hall','还剩一场 KMO。我想把刚才那个念头放一放，先去吃口饭。','One KMO paper left. I’ll set that last idea aside and get something to eat.');
    if(p.id==='HKG'&&n.startsWith('CMO'))return desk('camp','交流赛的卷子我也想试试。等两场都结束，再听你讲。','I’d like to try the exchange paper too. Tell me about it when both days are over.');
    if(p.id==='GBR'&&n.includes('剑桥'))return hero('sunset','春营第一卷收走了。今晚先给手指放个假，明天还得握几个小时的笔。','The first spring camp paper is in. I’ll rest my writing hand tonight.');
    if(n.includes('RMM')||n.includes('罗马尼亚大师赛'))return hero('quiet','大师赛这一天，我想带走的是一个好问题。剩下的先交给明天。','I’ll take one good question away from today’s RMM paper. The rest can wait.');
    if(n.startsWith('第三轮')&&p.id==='IRN'&&count===6)return [
      coach('camp','第一张专题卷收了。先别急着把这套方法带到下一科去。','First subject paper in. Give the next subject a fresh approach.'),
      hero('home','两张专题卷。今天我想换只笔，把桌面重新收一遍。','Two subject papers done. Time for a fresh pen and a clear desk.'),
      desk('hall','分科卷还剩一张。我们约好，等四张都交完再聊哪一科最难。','One subject paper left. Let’s wait until all four are in before we compare them.'),
      pal('sunset','四科到这里。接下来两张综合卷，先把分科的小标签都收好吧。','That’s all four subjects. Put the labels away for the two mixed papers.'),
      coach('quiet','还剩最后一张综合卷。有个好开头，就给它留够写完的时间。','One mixed paper left. When you find a promising start, give it time to develop.')
    ][i];
    if(n.startsWith('澳洲 TST'))return n.includes('第一')
      ?desk('camp','第一张交齐。先把这一组的两场写完，再考虑下一组。','Paper one in. Finish this pair before thinking about the next.')
      :hero('quiet','第三张交了。最后这场，我想在收卷前检查每一份证明的末尾。','Paper three is in. On the last one I’ll check how each proof ends.');
    const left=count-i-1;
    if(count>=3){
      const pauses=[
        hero('quiet','合上讲评之前，我想挑一处自己愿意重写的地方。','Before closing the review, I’ll pick a passage I’d like to rewrite.'),
        pal('sunset','这一场到这里。陪我去走廊尽头看看窗外吧。','That paper is done. Come look out the window at the end of the hall.'),
        coach('camp','给下一场留一句提醒。只写一句，临场才记得住。','Leave yourself one reminder for the next paper. Just one, so you can remember it.'),
        desk('teamwork','等最后一张卷子交完，换你给我挑一道最值得讲的题。','After the last paper, pick a problem you’d like to explain to me.'),
        coach('hall','再好的思路也需要时间落笔。下一卷，记得把这段时间算进去。','A good idea still takes time to write up. Save some time for that on the next paper.'),
        hero('library','这一页先翻过去，等所有卷子交完再回来比两种写法。','I’ll turn the page for now and compare approaches when the papers are all in.'),
        pal('home','等散场了请你选晚饭。眼下先放松一下握笔的手。','You can pick dinner afterward. For now, give your writing hand a rest.'),
        desk('class','写到这里，我想试试下一张先默读一遍，再动笔。','Next time I might give the whole sheet a quiet read before I write.')
      ];
      if(left===1)return coach('quiet','还剩最后一场。先问自己，下一张卷子最想保留今天的哪个习惯？','One paper left. What worked today that you’d like to try again?');
      return pauses[((e.order??0)+i)%pauses.length];
    }
    if(e.final)return choose(p,e,[
      coach('camp','终选还剩一卷。刚才那个新想法，记个关键词就好，先歇一会儿。','One trial paper left. Jot down a keyword to remember the idea later, then take a break.'),
      pal('hall','最后一场开始以前，咱们都别猜名单。走，去透透气。','No guessing the team list before the last paper. Let’s get some air.'),
      hero('quiet','终选的第一张卷子交了。下一张，我想给自己留时间再通读一遍。','That’s the first paper done. On the next one I’ll save time to reread my work.')
    ]);
    if(past(p,e).retry)return seasonLine(p,e,
      desk('quiet','又过了第一场。你今天的节奏和上次有什么不同？','First paper down. How did your pace compare with last time?'),
      coach('hall','暂时别比两届的分数。下一张卷子，你想在哪个地方更仔细一点？','Leave the old score alone for now. What deserves extra care on the next paper?'),
      hero('library','我把刚想起来的东西记下来了。等两张都交完，再回来看看。','I wrote down the thought that just came to me. I’ll come back to it after both papers are in.'),
      pal('sunset','散场了。先陪我去走廊尽头吹吹风吧。','Time for a break. Come get some air at the end of the hall.'),
      hero('quiet','这回第一场一结束，我就收好笔。留到第二场再写。','This time I put my pen away as soon as the first paper ended. I’ll pick it up again for the second.'));
    return choose(p,e,[
      hero('quiet','这一卷已经交了。等我走到门口，就把想补的那句话留在这儿。','This paper is in. By the time I reach the door, I’ll let go of that extra line I wanted to add.'),
      coach('hall','先看一眼今天怎么分的时间。下一场要改的，有一处就够了。','Take a look at how you used your time. One change is enough for the next paper.'),
      desk('sunset','再有一场才结束。答案先放一放，待会儿一起去吃点东西吧。','One more paper to go. Let’s leave the answers alone and get something to eat.')
    ]);
  }

  function after(p,e){
    const home=HomeLines.after(p,e);if(home)return home;
    // Even the "result" field stays untouched until the current paper is closed
    // and the last index has been reached. In particular, a partial sum is not a verdict.
    const wait=()=>hero('quiet','等交卷以后，再慢慢看讲评。','I’ll wait until I’ve handed in my paper to look at the review.');
    if(p?.phase!=='report')return wait();
    const x=p.ex;
    if(!x||!e||typeof e.n!=='string'||!same(x.event,e)||!Number.isInteger(x.pi)||x.pi<0)return wait();
    const count=x.papers?.length||0,i=x.pi;
    if(i>=count||x.papers[i]?.closed!==true)return wait();
    if(i+1<count)return between(p,e,i,count);
    const status=x.result?.status;
    if(!status)return hero('quiet','这一页已经交了。我先把想问的地方记下来。','This page is in. I’ll note what I want to ask about.');
    if(p.lab||e.drill||e.revisit||status==='study'||status==='lab')
      return hero('library','练习结束。合上讲评，我还记得自己是在哪里换方向的吗？','Practice done. Can I close the review and still find the point where I changed direction?');
    if(WorldStage.world(e))return x.score>=32?desk('sunset','今晚先庆祝。明天你再把最后那道题讲给我听。','Tonight we celebrate. Tomorrow you can show me how you tackled that last problem.'):hero('quiet','第二天交卷时，我把用过的草稿纸理成了一叠。回去以后还想把两天的题都再做一遍。','After day two I gathered my drafts into a stack. I’ll take another look at both papers when I get home.');
    if(WorldStage.isMain(e))return hero('hall','收卷铃响时，我还在心里检查最后一个数。','When the bell rang, I was still checking the last number in my head.');
    if(WorldStage.isOly(e))return hero('library','把证明讲清楚比报出一个数字难多了。我想把第二题再写一次。','Writing the proof took more care than reporting a number. I’d like to try problem two again.');
    const h=past(p,e),n=e.n;
    if(status==='team'){
      if(h.retry)return desk('sunset','上回终选没过，今天队员名单上真的有你了。','You came back to the same final. This time your name is on the team list.');
      if(p.id==='CHN'&&n===second)return pal('sunset','{hero}，我把六个名字读了两遍。真的有你！走，先给家里打个电话。','{hero}, I read the six names twice. You’re on the list! Let’s call home.');
      return choose(p,e,[
        coach('teamwork','名单上有你。今晚先和家里人好好吃顿饭，集训计划可以明天谈。','You made the team. Have a good dinner with your family. Training plans can wait until tomorrow.'),
        desk('sunset','{hero}，你的名字在队里！今天这张纸，我想请你签个名。','{hero}, you’re on the team! Could I have your signature on this page?'),
        hero('hall','看到自己名字的时候，我先找了一遍{coach}，想当面说声谢谢。','When I saw my name, I looked for {coach}. I wanted to say thank you in person.')
      ]);
    }
    if(status==='egmo')return p.id==='JPN'
      ?hero('sunset','JGMO 这张成绩单我要收好。我拿到了 EGMO 的席位！','I’m keeping this JGMO score sheet. I’ve got a place at EGMO!')
      :pal('hall','{hero}，EGMO 的名单上有你！要不要一起挑道题，带去和队友讨论？','{hero}, you made the EGMO team! Shall we pick a problem to discuss with your teammates?');
    if(status==='egmonot')return seasonLine(p,e,
      coach('quiet','这次没拿到 EGMO 名额。今天先把成绩单装好，什么时候想聊了就来找我。','No EGMO place this time. Put the results away for today. Come find me when you want to talk.'),
      pal('sunset','我看过这次女生队的名单了。要是暂时不想谈题，咱们就走一段路。','I saw the girls’ team list. If you don’t feel like talking about problems, we can just walk.'),
      hero('hall','这份名单里没有我。我想先回家，明天再读讲评。','My name isn’t on this list. I’ll go home and look at the review tomorrow.'),
      desk('library','今天没进 EGMO 队。要是想找人一起看卷子，我在图书馆。','No EGMO place today. If you want company to review the paper, I’m in the library.'),
      coach('class','女生队的结果出来了。等你准备好，咱们从你最想弄明白的那一行开始。','The girls’ team list is out. When you’re ready, let’s start with the line you most want to understand.'),
      pal('hall','这次没入选，我知道你盼了很久。要我陪你一会儿吗？','I know how much you wanted this place. Would you like me to stay for a bit?'));
    if(status==='direct')return n===league
      ?coach('library','冬令营席位是女奥那次拿到的。这张联赛卷，咱们照样从第一处疑问看起。','Your CMO place came from CGMO. Let’s still review this League paper from the first uncertain step.')
      :hero('sunset','女奥这两天，换来了一张冬令营入场券。回去先跟{friend}说这个消息。','These two CGMO days earned me a place at winter camp. I’ll tell {friend} first.');
    if(status==='cut'){
      if(h.current.some(a=>a.status==='egmo'||a.side==='girls'&&a.status==='in'))return coach('quiet','这一届 IMO 选拔到这里。EGMO 的席位还在，咱们分开看两件事。','That’s the end of this IMO selection cycle for you. Your place at EGMO is still yours.');
      if(p.id==='CHN'&&n===winter&&p.girl&&p.agenda?.some(a=>sameYear(a,e)&&a.side==='girls'&&!a.status&&a.from?.includes(n)))
        return coach('quiet','这次没进国家集训队。女生队还要用冬令营成绩另排名次，先等那边的结果。','No national camp place this time. There’s still a separate girls’ ranking based on CMO scores. Let’s wait for that result.');
      if(p.id==='CHN'&&n===first)return desk('quiet','这次到第一阶段结束了。四张卷子不用今晚都翻完，挑你最想谈的一处就好。','This run ends at the first stage. No need to review all four papers tonight. Pick just one moment to talk about.');
      if(p.id==='CHN'&&n===second)return coach('sunset','六人名单上没有你。我陪你把这几张纸收好。想说什么，慢慢说。','Your name isn’t among the six. I’ll help you pack. Take all the time you need.');
      if(h.retry&&p.grade>=12)return pal('sunset','这场走到这里了。要是愿意，咱们把这几年的试卷放在一起看看。','That’s the end of this run. If you’d like, we can look back through the papers from all these years.');
      if(h.retry)return seasonLine(p,e,
        pal('quiet','又在这里停下来，肯定不好受。你想再讲讲这次的题，还是先去走走？','Falling short here again is hard. Would you like to talk about this paper or take a walk?'),
        coach('library','这回没过线。等你想看了，我们把两次的卷子放在一起，找找有没有同一种失误。','You missed the cutoff. When you feel ready, let’s compare the two papers for recurring mistakes.'),
        hero('home','我把两张成绩单收在一起。想比较的时候再打开。','I put both result sheets away. I’ll compare them when I’m ready.'),
        desk('hall','这次也没能晋级。你要是读到哪一行不甘心，就拿来跟我讨论。','You didn’t get through this time either. If there’s a line you can’t let go of, bring it to me.'),
        coach('quiet','这次没过线。你愿意的话，下次练习就从这张卷子里选一道。','You missed the cutoff. If you like, we can pick a problem from this paper for our next practice.'));
      if((e.openGrade??p.grade)>=12||p.grade>=12)return coach('sunset','这次选拔就到这里。你愿意留下哪一份解答，给后来的人看看？','That’s the end of this selection cycle. Which solution would you like to pass on to younger students?');
      return choose(p,e,[
        desk('quiet','这次没过线。要是今天不想对答案，咱们一路走回去就好。','You missed the cutoff. If you don’t want to compare answers, we can just walk home.'),
        coach('library','先别把错的全抄一遍。选一题，告诉我从哪一句起你不再确定。','No need to copy every correction. Pick one problem and show me the first line you weren’t sure about.'),
        hero('home','名单上没有我的名字。我想把今天这页留下，等心里静一点再翻。','My name isn’t on the list. I’ll keep this page and look again when I feel ready.')
      ]);
    }
    if(status==='next'){
      if(p.id==='CHN'&&n===first)return coach('teamwork','第一阶段过了。下一阶段四卷重新算分。挑一处想改的，剩下的今晚先放下。','You’re through stage one. Scoring resets for the next four papers. Pick one thing to change, then call it a night.');
      if(h.retry)return desk('sunset','上次停在这一关。这回，你可以往下一轮走了。今晚换你挑吃什么。','This was the round that stopped you last time. You’re through it now. Your pick for dinner!');
      if(p.id==='CHN'&&n===league)return hero('bus','过了高联这一关。我要在冬令营之前，把今天最费时间的那段重新写一次。','I made it through the League! Before winter camp I want to rewrite the part that took longest.');
      if(p.id==='CHN'&&n===winter)return desk('camp','进国家集训队了。冬令营这几页，我想借来看看你怎么安排证明的次序。','You made the national training squad. Can I see how you organized the proofs at winter camp?');
      if(n.startsWith('TSTST'))return coach('camp','候选组有你的位置了。接下来国选另记成绩，先把这三张卷子的经验带走。','You made the selection group. The team score starts fresh. Take the lessons from these three papers with you.');
      if(n==='AIME')return hero('library','过了 AIME。下次再做一道整数填答，我想把背后的证明也写一遍。','I made it through AIME! Next time there’s just a number to write down, I’ll work out the proof too.');
      if(n.startsWith('AMC '))return pal('class','AIME 这一站可以写进日历了。要不要把今天最有意思的一题留给我？','You can put AIME on the calendar now. Will you save me your favorite problem from today?');
      return choose(p,e,[
        hero('hall','这一轮过了。我想趁还记得，写下今天最管用的一个小动作。','I’m through. Before I forget, I’ll jot down one small thing that helped.'),
        coach('library','晋级了。再读一遍你最满意的证明或计算，看看为什么这次能走通。','You’re through. Read the argument or calculation you liked best and ask what made it work.'),
        desk('sunset','下轮见到新题以前，能不能先给我讲讲这一轮最想带走的东西？','Before the next round, tell me what you’d most like to carry over from this one.'),
        pal('hall','我给你把下一轮的日期圈出来吧。今天先庆祝一下。','I’ll circle the next round on your calendar. Let’s celebrate this one first.'),
        hero('quiet','看到晋级的消息，才发现自己还一直攥着笔。','I didn’t notice I was still gripping my pen until I saw I’d made it through.'),
        coach('teamwork','下一轮有你。复盘时咱俩换个位置，这回你来给我挑错。','You’re in the next round. Let’s switch roles during the review. You can check my work.'),
        desk('class','这关过了！你挑一题，我把两份草稿并排放好，看看咱俩哪里开始分岔。','You made it! Pick a problem. Let’s put our drafts side by side and see where they diverge.')
      ],h.current.filter(a=>a.status==='next').length);
    }
    if(status==='weighted')return n.includes('APMO')
      ?coach('library','亚太赛的成绩记下了。趁还记得，把最值得回头的那一步圈出来。','Your APMO result is recorded. Circle the step you most want to revisit while it’s fresh.')
      :choose(p,e,[
        hero('quiet','总表上又填了一格。我想先弄懂这一卷哪里最费时间。','Another entry on the score sheet. Where did I spend the most time on this paper?'),
        pal('hall','这份成绩会带到终选。先收好它，咱们去吃点东西吧。','This score counts toward selection. Put it away for now. Let’s get a bite.'),
        coach('teamwork','这场已经记分。要是给同伴看一页，你想给哪一页？','That result is in. If you could show a classmate one page, which would you choose?'),
        desk('library','又一场记进去了。给我看一道你愿意试试别种解法的题吧。','Another result on the sheet. Show me a problem you’d like to approach a different way.'),
        hero('sunset','记完这场成绩，我在旁边添了个小问号。回去还想再研究一个地方。','I put a small question mark beside today’s result. There’s a detail I’d like to look at again.')
      ],h.current.filter(a=>a.status==='weighted').length);
    if(status==='school')return schoolReview(p,e);
    if(e.side==='egmo')return pal('sunset','EGMO 两场都交了。回去的路上，给我讲讲哪道题最让你舍不得放下。','Both EGMO papers are in. On the way back, tell me which problem you couldn’t let go of.');
    if(p.id==='CHN'&&e.direct&&status==='played')return seasonLine(p,e,
      coach('quiet','女奥这次没拿到直通资格。把九月的高联圈出来，那里还有机会。','No direct place from CGMO this time. Circle September’s League on your calendar. That route is still open.'),
      desk('teamwork','女奥直通名单里没有你。等你想练高联二试时，叫上我吧。','You missed a direct place at CGMO. When you’re ready to practice for the League’s second paper, count me in.'),
      hero('sunset','这次没能直通冬令营。我想先把女奥的讲评看完，再安排九月的练习。','No direct place at winter camp this time. I’ll finish the CGMO review before planning for September.'));
    if(n.startsWith('中国东南'))return pal('festival','东南赛这两天，有没有哪一题值得带回去，让全班都试试？','Which problem from the southeastern camp should we bring back for the class?');
    if(n.startsWith('中国西部'))return hero('bus','西部赛写完了。回去路上，我想画下两天里最喜欢的一幅图。','The western invitational is over. On the ride back I’ll draw my favorite diagram from the two days.');
    if(n.startsWith('中国北方'))return coach('camp','这次彩排里，哪一场最赶？咱们按这个来改高联练习的时间表。','Which paper felt more rushed? Let’s use that to adjust our League practice schedule.');
    if(n.startsWith('天津区级'))return desk('class','区里这场演练写完了。你从填空转到解答的时候，看过一眼钟吗？','The district rehearsal is over. Did you check the clock when you switched to written problems?');
    if(n.startsWith('芜湖校内'))return hero('hall','这份校内推荐卷，先把写得最赶的那一页折个角。明天我想再试一次。','I’ll mark the page I rushed through at the school trial and try it again tomorrow.');
    if(n.startsWith('广东赛区'))return coach('library','初赛卷最后两题分值重。现在回头看，你给那两题留的时间够吗？','The last two problems on the preliminary are worth a lot. Did you leave enough time for them?');
    if(e.side==='invite')return choose(p,e,[
      desk('bus','这场交流赛写完了。回程路上，我们各讲一个起手，好吗？','The invitational is over. Shall we each share an opening idea on the way back?'),
      hero('library','我想把这里的一道题带回社团，听听大家会从哪儿下手。','I’ll take a problem back to the club to see how everyone else would start.'),
      coach('sunset','这份邀请赛的成绩单独留着。现在聊聊，哪一题让你换了看法？','The invitational is scored separately. Which problem made you see things differently?'),
      pal('hall','我给你留了个空文件夹。今天最值得带走的一页，放在最前面吧。','I saved you an empty folder. Put the page you like best right at the front.')
    ],h.current.filter(a=>a.side==='invite'&&!a.direct).length);
    return hero('library','这一场结束了。要是换个开头，我会走到哪一步？','That’s it for today. How far would I get with a different start?');
  }
  return Object.freeze({before,after});
})();

