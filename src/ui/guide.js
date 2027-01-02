// 怎么玩：一个窗口，几章折叠。各处的「说明」都打开对应的那一章。
const Guide=(()=>{
 const p=(zh,en)=>`<p>${t(zh,en)}</p>`,row=(name,zh,en)=>`<div class="skillRow"><b>${name}</b><p>${t(zh,en)}</p></div>`;
 const talents=()=>Object.keys(Growth.talents).map(k=>`<div class="skillRow"><b>${L(Growth.talents[k])}</b><p>${EN?Growth.talents[k].descEn:Growth.talents[k].descZh}</p></div>`).join('');
 const chapters=()=>({
  career:[t('一局怎么走','How a career goes'),
   p('从任意年级开始，一路考到 IMO。一学年四个学段，每段练两次，然后去比赛。','Start in any grade and work your way to the IMO. Each year has four terms, with two training sessions in each, then the contests.')+
   p('每年开学可以定一个目标，做到了有奖励，没做到也不扣。','You can set a goal at the start of each year. Reach it for a reward. Missing it costs nothing.')+
   p('过了线就进下一轮。今年没选上，只要年级还够，明年还能再来。','Clear the cutoff and you go on to the next round. Miss it, and you can try again next year while your grade allows.')+
   p('一场比赛里，选择和填空合起来最多 5 道，证明题一道不少。可选的校赛和邀请赛能跳过，没有奖励，也没有损失。','A contest has at most five multiple-choice or short-answer problems, plus every proof. You can skip optional school events and invitations. There is no reward and no penalty.')+
   p('进了国家队，七月考 IMO：两天，每天三道证明题，每题 7 分。本局金、银、铜牌线是 32、25、18 分。','Make the team and you sit the IMO in July: two days, three proofs a day, seven marks each. Here gold needs 32, silver 25 and bronze 18.')],
  solve:[t('怎么做题','Solving a problem'),
   row(Easy.name(false),'先选从哪里下手，再一步一步往下写。证明题从头数，连续对几步给几步的分。走不通可以换个思路，写过的步骤会留着。','Choose where to start, then work through the steps. Proofs earn marks for each correct step in a row from the start. You can change approach and keep the steps you wrote.')+
   row(Easy.name(true),'每题只选一个方法，选对就得满分。可行的方法可能不止一个。','Pick one method per problem. A valid one earns full marks, and more than one may work.')+
   p('练习时点一下就知道对错。比赛时按「确认」才算，交卷后看讲解。确认一步才扣时间，读题不扣。','In practice every tap is marked at once. In a contest nothing counts until you confirm, and solutions come after you submit. Only confirming costs time.')+
   p('有的步骤给你打乱的几段证明，按先后点一遍就排好了，点错了再点一下放回去。','Some steps give you a proof in pieces. Tap them in order. Tap a placed piece to put it back.')+
   p('开局后不能换模式，练习时随时能换。','The mode is fixed for a career. In practice you can switch any time.')],
  moves:[t('灵感与特技','Inspiration and moves'),
   p('每份卷子有 1 到 3 点灵感，题越多越多。精力到 60，再加上创造力到 45 或默契到 32，多给 1 点。每道题能用一次特技，花 1 点。简单模式没有特技。','Each paper gives one to three points of inspiration, more for longer papers. With 60 energy and either 45 creativity or 32 rapport you get one extra. Each problem allows one move, for one point. Easy mode has no moves.')+
   row(trickName('spark'),'开学就会。换一批选项，或者排除一项。','Yours from day one. Swap the choices or rule one out.')+
   row(trickName('pace'),'这一步少花一半时间。做一次限时训练就能学会；专注到 25，每份卷子也能用一次。','Halve the time for a step. Learn it with one timed session, or use it once per paper at 25 focus.')+
   row(trickName('recall'),'想起学过的例子。互评、录播或辅导时攒下来，遇到对得上的题就能用。','Recall an example you have seen. Collect them from peer review, video lessons and tutoring.')+
   row(t('举一反三','Transfer'),'错过的题，下个学段从错题本重做，不看提示、不用特技、一次全对，就领悟一个考点。以后遇到它更有把握。','Redo a missed problem from your notebook in a later term, with no hints, moves or second tries, and you master its topic for good.')],
  growth:[t('能力怎么涨','Getting stronger'),
   p('短答靠速度和记忆，证明靠逻辑、创造力和表达。同一种训练连着做，效果会慢慢变小。','Short answers lean on speed and memory. Proofs lean on reasoning, creativity and writing. Repeating the same training brings less each time.')+
   p('状态越好，做题越省时间，能看到的正确选项也可能更多。能力从不直接给分。','Better form saves time and may reveal more valid choices. Skills never award marks by themselves.')+talents()],
  practice:[t('练习里有什么','What’s in Practice'),
   row(t('闯关','Gauntlet'),'三颗心，做对一题进一关，越来越难。','Three hearts. Each solved problem moves you on, and they get harder.')+
   row(t('排证明','Order the proof'),'把打乱的几段证明排回正确的顺序。','Put the pieces of a proof back in order.')+
   row(t('找错','Find the flaw'),'你来批卷。每份证明只有一处错，把它圈出来。','You are the grader. Each proof has exactly one flaw. Circle it.')+
   row(t('历届 IMO','Past IMOs'),'1959 年到今天的每一届，按原卷做。','Every paper from 1959 to today.')],
  friends:[t('同学、对手和图鉴','Friends, rivals and the gallery'),
   p('同桌就是你的对手，很多比赛你们一起考，交卷后能看到谁高。对手考得好不好，不影响你的晋级线。','Your desk mate is your rival. You sit many contests together and compare scores afterwards. How they do never changes your cutoff.')+
   p('每个学段可以找一位同学待一会儿，不占训练时间。高中时，如果从七年级起已经相处过至少两次，就可以表白。对方可能答应，也可能想继续做朋友。这些都不影响比赛得分。','Meet one classmate each term without using a training session. In high school you can confess if you have met at least twice since Grade 7. They may say yes, or prefer to stay friends. None of this affects your scores.')+
   p('二年级起，每学年第二学段会有一位同学来找你，第二、三、四学段各有一道题。不占训练次数，不理也没关系，学年结束就过去了。三道做完会收到一件纪念物，三道都一次做对就带金边。','From Grade 2, a classmate comes to you in the second term each year, with one problem in each of terms two, three and four. It costs no training session, and you can ignore it. Finish all three for a keepsake, with a gold rim if each was right first time.')+
   p('走完的剧情、晋级和落选的插画都收在图鉴里，换一局也在。','Finished stories, qualifications and setbacks are kept in the gallery across careers.')],
  legacy:[t('传承与成就','New Game+ and achievements'),`<p>${Legacy.help()}</p>`+
   p('熟悉的剧情可以略过。正式比赛的题还是要自己做。','You can skip stories you know. Contest problems are always yours to solve.')],
  library:[t('题库','Problem library'),`<p>${esc(countsText())}</p>`+
   p('比赛的题数和赛程来自各地公开赛历，题目会跨年份、跨比赛组合。先按年级和范围筛，再按这几年同一题位的难度挑。','Paper formats and dates follow public calendars. Problems are mixed across years and contests, first by grade and syllabus, then by the usual difficulty of that position.')+
   p('一道题往往不止一种证法，这里只收了一部分。题目来源在讲解页里。','A problem often has other proofs than the ones here. Sources are shown with the solution.')]
 });
 function open(at='career'){
  const all=chapters(),on=Object.hasOwn(all,at)?at:'career';
  Kit.sheet(t('怎么玩','How to play'),`<div class="chapters">${Object.entries(all).map(([k,[name,body]])=>`<details name="chapter"${k===on?' open':''}><summary>${name}</summary>${body}</details>`).join('')}</div>`);
  modal.querySelector('details[open]')?.scrollIntoView({block:'nearest'})
 }
 return {open}
})();
