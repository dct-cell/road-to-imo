// Fictional journal entries. Rendering a translation never advances the exam RNG.
const CampLines=(()=>{
  const pages={
    mathmaster:[
      ['两份稿子画的是同一张图。你找出第二份省去的相似证明，在屏幕上按对应顺序标好三个顶点。',
       'The drafts used the same diagram. You filled in the missing similarity argument by matching the three vertices in order.'],
      ['你把群里讨论过的特例写到页边，合上答案，重新推了一遍一般情形。',
       'You noted a special case from the online discussion, closed the solution and worked through the general case again.'],
      ['视频那头有人问，去掉这个条件还成立吗？你们各试一个小例子，终于找到了反例。',
       'Someone asked if a hypothesis could be dropped. Everyone tried a small example until a counterexample turned up.']
    ],
    xinxing:[
      ['交换二试解答时，同伴在“显然”旁画了个问号。你翻出草稿，补上了省去的两步推理。',
       'You traded Part II solutions. Your partner put a question mark beside “obviously,” so you dug out your draft and filled in the two missing steps.'],
      ['你从二试题的结论往回推，把缺的一步框了起来。再看题设，刚好能证出框里的小结论。',
       'Working backward from the conclusion of a Part II problem, you boxed the missing step. A second look at the givens showed you how to prove it.'],
      ['你把二试题里的“至少”圈了起来。原来的证明只考虑了严格大于的情形，还得补上相等的那一类。',
       'You circled “at least” in a Part II problem. Your proof covered “greater than,” but you still needed to handle equality.']
    ],
    guozixue:[
      ['你把一试填空题改成了二试证明题。找到一个解以后，还得说明为什么不会有第二个解。',
       'You turned a Part I fill-in question into a Part II proof. Finding one solution was only half the job. You still had to show it was unique.'],
      ['一试里猜出的最大值，到了二试还欠一个上界。你把上界的证明和取到它的例子并排写好。',
       'Your guess for the maximum in Part I needed an upper bound for Part II. You put the proof of the bound beside an example that attains it.'],
      ['一试里试几个数就看出了奇偶规律。你把整数分成奇数和偶数两类，给二试解答补上了证明。',
       'A few examples in Part I suggested a pattern. For Part II, you proved it by considering odd and even integers separately.']
    ],
    yunxiuzhai:[
      ['你把六张座位卡围成一圈，转了半圈，大家的邻座都没变。数圆桌排法时，你先固定了一个人的位置。',
       'You turned a circle of six place cards halfway around. Everyone still had the same neighbors. To count the seatings up to rotation, you fixed one person’s seat.'],
      ['你在每次握手的两个人名下各画了一笔。数完才发现，大家的次数加起来，正好是握手总数的两倍。',
       'For each handshake, you made a mark under both names. When you added up the marks, you got exactly twice the number of handshakes.'],
      ['你把每次翻两枚黑白棋子的过程记成表。黑面朝上的枚数会变，奇偶性却一直没变。',
       'You kept a table as you flipped two black-and-white counters at a time. The number showing black could change, but its parity stayed the same.']
    ],
    xingyaoshi:[
      ['一试计时结束，你才发现最后两题还没读。再练时，你先扫一遍题，把最有把握的几道圈出来。',
       'Time ran out in Part I before you’d read the last two questions. On the next run, you skimmed the paper first and circled the ones you felt sure about.'],
      ['计时练习后，你把一试里最费时的那道题重算了一遍。先提公因式，竟省下了半页草稿。',
       'You redid the Part I problem that took you the longest. Factoring out a common term first saved half a page of calculations.'],
      ['这次一试，你留了两分钟核对答题纸。笔尖顺着题号点下去，第六题的答案竟填在了第七格。',
       'You saved two minutes to check your Part I answer sheet. Tracing the numbers with your pen, you found the answer to question six in box seven.']
    ]
  };
  function get(key,p){
    if(!Object.hasOwn(pages,key))return null;
    const year=Number.isInteger(p?.grade)&&p.grade>0?p.grade-1:0;
    const subject=p?.subject;
    const index=key==='mathmaster'?(subject==='G'?0:subject==='A'?1:2):subject==='C'?2*year+1:year+(subject==='G'?1:subject==='N'?2:0);
    const [zh,en]=pages[key][index%3];
    return {zh,en};
  }
  return {get};
})();
