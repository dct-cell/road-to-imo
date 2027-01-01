

const languages=()=>`<div class="tabs guideTabs" translate="no">${btn('lang:zh','中文',EN?'':'active',false,`aria-pressed="${!EN}" lang="zh-Hans"`)}${btn('lang:en','English',EN?'active':'',false,`aria-pressed="${EN}" lang="en"`)}</div>`;
function overview(){
 const c=INFO.categories;
 const normalized=Object.create(null);
 for(const m of CATALOG)normalized[m.series]=(normalized[m.series]||0)+1;
 pop(t('题库与组卷','Inside the library'),`<div class="two">${stat(t('证明题','Proofs'),c.proof)}${stat(t('客观题','Short & choice'),c.short)}${stat(t('小学启蒙','Primary lessons'),c.young)}${stat(t('另列书面题','Other written'),c.written||0)}</div>
 ${note(t(`共 ${INFO.total.toLocaleString()} 个题号和 ${INFO.routes.toLocaleString()} 条练习路径。包括 ${INFO.geo} 道带插图与 TikZ 源码的题。`,`The library includes ${INFO.total.toLocaleString('en-US')} problem entries with ${INFO.routes.toLocaleString('en-US')} practice paths. ${INFO.geo} problems include illustrations and TikZ source.`),'mint')}
 ${INFO.study?hint(t(`标准模式共 ${INFO.steps.toLocaleString()} 个作答步骤，其中 ${INFO.study.reasons.toLocaleString()} 步为中间推理。两种模式共用 ${INFO.study.valid.toLocaleString()} 张可行方法卡，每题可行的起点可能不止一个。`,`Standard mode has ${INFO.steps.toLocaleString("en-US")} steps, including ${INFO.study.reasons.toLocaleString("en-US")} intermediate decisions. Both modes draw on ${INFO.study.valid.toLocaleString("en-US")} valid method cards. A problem may have several valid starting points.`))+hint(t(`其中 ${INFO.study.plane.toLocaleString()} 道平面几何题可在题库中筛选纯几何解法。`,`You can filter for synthetic solutions to ${INFO.study.plane.toLocaleString("en-US")} plane geometry problems.`)):INFO.variants?hint(t(`共 ${INFO.steps.toLocaleString('en-US')} 个作答步骤。其中 ${INFO.variants.different.toLocaleString('en-US')} 步预备了内容不同的选项组合，${INFO.variants.extraValid.toLocaleString('en-US')} 步有多种可选的正确填法或判断。`,`There are ${INFO.steps.toLocaleString('en-US')} steps. ${INFO.variants.different.toLocaleString('en-US')} offer different prepared sets, and ${INFO.variants.extraValid.toLocaleString('en-US')} have more than one valid single choice.`)):''}
 ${INFO.primaryOriginal?hint(t(`小学部分含 ${INFO.primaryOriginal.toLocaleString('en-US')} 道游戏自编练习，另有公开练习与真题。题源在作答后注明。`,`The primary collection includes ${INFO.primaryOriginal.toLocaleString('en-US')} in-game exercises alongside published problems. The review shows their sources.`)):''}
 ${rule}<h3>${t('先定范围，再抽题','Scope before difficulty')}</h3>
 <p class="mt">${t('先按年级、赛事、轮次和题型筛掉范围外的题。取 2022–2026 年原题位的各年难度中位数，再用这些数的中位数作为目标。证明题优先匹配目标上下 0.5 星，客观题优先匹配独立标尺上下 245。若原题位不足，按相邻题、同一轮、同赛事、相似赛事的顺序参考；宁可调整难度，不跨越允许范围。','A grade and event syllabus filters the pool first. Each original slot targets the median of annual medians for 2022–26. Preferred ranges are within 0.5 stars for proofs and 245 units on the separate objective scale. If needed, nearby positions, the same round, the same event or a comparable contest provide the target. A sparse pool can widen the difficulty range, never the syllabus.')}</p>
 <p>${t('比赛结构来自各地公开赛历，题目可跨年、跨赛事组合。证明题在各阶段优先保留核心赛事和高推荐度题。客观题单独使用原难度及同尺度补评。档位和试卷得分供教学模拟使用。','Paper structures follow the event calendar. Problems can come from other contests and years. Core competitions and highly recommended proofs were prioritized within each level. Short answers use a separate rating scale with estimates. Scores and selection are simulations.')}</p>
 <p>${t('题目可能有不同证明，也可能用同一份解答分别练习正推、反推和查错。题源与讲解在复盘页。','Where available, try distinct proofs. You can also use a single solution to practice forward reasoning, working backwards and checking mistakes. Sources and explanations appear in the review.')}</p>
 ${rule}${head(t('按来源统计','Sources'),tag(INFO.fp,'gray'))}
 ${Object.entries(normalized).sort((a,b)=>b[1]-a[1]).map(([name,n])=>`<div class="btw scoreline"><span>${esc(name)}</span><b>${n}</b></div>`).join('')}`)
}
function tiers(){
 pop(t('代表队实力参考','Team strength'),`<p>${t('按 2024、2025、2026 三届 IMO 团体排名的中位数分档。第一档为前 2 名，第二档为 3–10 名，第三档为 11–30 名，第四档为 31–60 名，第五档为 61 名及以后。俄罗斯缺两届排名，本局用第二档模拟。入队难度还要看当地选拔和对手。','Tiers reflect the median team rank at the 2024, 2025 and 2026 IMOs. The bands are 1–2, 3–10, 11–30, 31–60 and 61 or lower. Russia lacks two results and is placed in Tier II for this game. Domestic competition and selection rules also matter.')}</p>
 <div class="links mt">${[2024,2025,2026].map(y=>link(String(y),'https://www.imo-official.org/results/team/year/'+y+'/')).join('　')}</div>${rule}
 ${regionOrder.map(id=>btw(`<b>${tierName(byId(id).tier)} · ${esc(R(byId(id).name))}</b>`,`<span>${RANKS[id].map(x=>x||'—').join(' / ')}</span>`)).join('')}`)
}
function trainingGuide(){
 pop(t('天赋与成长','Talent and growth'),`<h3>${t('年级与训练经历','Age and prior practice')}</h3><p class="mt">${t('可从一年级到高三的任意年级开始。初学者按历年校内学习计算基础。有竞赛经历的角色在此之上积累训练收益。不会获得过往比赛成绩、资格或历年预算。六项通用能力与四科基础按实际训练提升，单一训练反复使用会逐渐放缓。','Start in Grades 1–12. Newcomers begin with the skills gained at school so far. Prior practice gives additional skills. Earlier results, qualifications and unused budgets do not carry over. Train six skills and four subjects. Repeating the same activity eventually gives smaller gains.')}</p>
 ${families.map(k=>note('<b>'+L(Growth.talents[k])+'</b>　'+(EN?Growth.talents[k].descEn:Growth.talents[k].descZh))).join('')}
 ${rule}<p>${t('短答更依赖速度和记忆，证明更依赖逻辑、创造力与表达。在有多个有效推理的步骤里，状态越好，越可能看见两条或三条可以成立的选项。若一道题的最后答案唯一，它始终唯一。考运只影响开题状态和用时，不赠送分数。','Short answers emphasize speed and memory. Proofs depend more on reasoning, creativity and exposition. Stronger preparation can reveal two or three valid choices where several steps work. Unique answers remain unique. Exam luck affects readiness and time, never the score directly.')}</p>
 <p>${t('自学环境有利于研读和录播，社团擅长同伴互评，校队有利于限时训练。每学年有四个学段，每段有两个训练时段。','Independent learners get more from study and recorded lessons. Math circles reward peer work and school teams favor timed drills. Each school year has four terms, with two training slots per term.')}</p>`)
}


function guide(){
 pop(t('玩法手册','How to play'),languages()+`
 ${note(t('第一次玩可以直接开始生涯。想先看高联、AIME、EGMO 或国家队选拔，用主页的试卷练习室，不会覆盖生涯。只有几分钟，就做「每日五题」或者去「练习」里闯关。','Start a new career or visit the Practice lab. Try a paper from the Chinese High School Mathematics League, AIME, EGMO or a national team selection. Short on time? Try the Daily five, or the Gauntlet under Practice. Practice leaves your career save untouched.'))}
 ${rule}<h3 class="guideChapter">${t('选择起始年级','Choose a starting grade')}</h3>
 <p class="mt">${t('从一年级到高三任选起点。二年级起可以选择以前的训练量，在“天赋与能力”中查看开局能力。自选角色可以改姓名、国家或地区和学习环境，分配 15 点天赋。每次新建自选角色会随机抽两项特质，读档不会重抽。','Start in any grade from 1 to 12. From Grade 2 onward, choose how much training you’ve had. Check your starting skills under Talents. With a custom character, you can choose your name, region and study setting, then spend 15 talent points. You get two random traits at the start of a new career. Reloading keeps both.')}</p>
 <p>${t("十二位预设角色各有固定的名字、地区、性别、天赋和特质。年级、训练经历和学习环境由你选择。dct 出生在美国洛杉矶。自选角色可以自由设置性别与地区。角色的能力数值和剧情均属游戏设定。","The twelve preset characters have fixed names, home regions, gender, talents and traits. Choose their starting grade, experience and school setting. dct is from Los Angeles, USA. A custom character can start in any region and choose either gender. Skills and stories are fictional.")}</p>
 <h3 class="mt guideChapter">${t('同窗、故事和相册','Friends and memories')}</h3>
 <p>${t('在备赛页打开“同窗”。每学段可与一位同龄同学相处，不扣训练时段。小学只发展友情。初中起可以写下喜欢的心情，高中时，若从七年级起已与这位同学相处至少两次，就可以表白。留意同学喜欢怎样相处。对方可以接受、暂时保留意见，或希望继续做朋友。你可以选择只发展友情，也可以结束交往，继续一起学习。感情线不影响比赛得分、能力和训练默契。','Open Friends during training to meet a classmate once per term without spending a training slot. Primary school is about friendship. From Grade 7, you can write about a crush. In high school, after at least two meetings with that classmate since Grade 7, you can ask them out. Listen to what they enjoy. They may say yes, need time or prefer to stay friends. Choose Friendship only at the start, or stay friends after dating. These choices do not affect scores, skills or team rapport.')}</p>
 <p>${t('完成一段人物故事后，在“相册 → 剧情图鉴”看原画，切换到同学和教练还可以看他们的回忆。主角有 4 幅成长、10 幅晋级和 1 幅落选插图。选拔按整场结果结算，重闯曾经止步的同一轮并晋级可解锁“这一次，过了”。','Open Album → Event gallery after responding to a character story. Switch to a classmate or your coach to see their memories. Each lead has four school stories, ten advancement scenes and one setback scene. Results come after the last paper. Advance past a round that stopped you before to unlock “I made it this time.”')}</p>
 <p>${t("dct、deepsleep、lemma钓鱼和愤怒的炸弹猪可以参加当地女生选拔。中国大陆女生通过女奥取得直通资格，可解锁冬令营插图。dct 的专属插图在受邀参加 MPfG 证明轮时解锁。主页“CG 图鉴”可回看跨周目收集的插图。","dct, deepsleep, lemma Fishing and Angry Bomb Pig can enter local girls’ pathways. On the mainland China route, a direct CMO place through CGMO earns a special illustration. dct has a separate scene for qualifying for the Math Prize Olympiad. Open CG gallery on the title screen to see artwork from past runs.")}</p>
 <p>${t('“小锅碗瓢盆”是兰百浩的昵称。专属五科课表和数学训练共用时段。标准模式下，爱莉的“白分”每场正式比赛只用一次。确认作答并标记一个证明题步骤，如果它是本题第一个计分错误，仍可得这一步的一半分值。热身、错误起点和空白不适用，标记到交卷前可以改。','Baihao Lan goes by Little Pots and Pans. His five subjects share the same training slots. In Standard mode, Aili can flag one proof step per contest with Second Chance. If this is the first error among the scored steps, the answer earns half of that step’s marks. Unanswered steps, warm-ups and invalid openings do not qualify. Move the flag any time before handing in the paper.')}</p>
 <h3 class="mt guideChapter">${t('精选试卷与跳过规则','Shorter papers and optional events')}</h3>
 <p>${t('每场选择、填空和短答合计最多 5 道，多卷合并计算。证明和解答题全部保留。客观题等分时均摊原总分，分值不同时按各段原分值汇总。比赛总分和晋级线不变，模拟时间相应缩短。','Each event includes up to five multiple-choice or short-answer problems across all sections. You still get every proof and written problem. If the original short problems were equally weighted, each selected problem is worth the same. Otherwise it carries the points for its group. The time limit is shorter, but the total score and cutoff stay the same.')}</p>
 <p>${t('只有可选校赛和不影响资格的邀请赛能在开卷前跳过。参加这类比赛并达到 70%，末卷首题所属学科加 1 点，另得 1 点课程预算，均不超过上限。跳过不获得奖励、分数或成就。所有晋级赛必须自己答题。','Only optional school events and invitations with no effect on eligibility can be skipped before starting. Score 70% on one of these events to earn one point in the first subject on the final paper and one course credit, subject to the usual caps. Skipping gives no score, rewards or achievements. You must sit all qualifying rounds.')}</p>
 <h3 class="mt guideChapter">${t('一道题可以换几次思路','Change approaches')}</h3>
 <p><b>${Easy.name(true)}</b>　${Easy.rules(false)} ${Easy.skills()} ${t('开局后不能换模式。练习时可以随时换。','The mode is fixed once a career starts. In practice you can switch any time.')}</p>
 <p><b>${Easy.name(false)}</b>　${t('先选从哪里下手，再一步一步往下写。练习时点一下就判对错，考试时按「确认」才算。打开草稿可以回看，也可以从某一步重做。换思路时，原来的草稿会留着。','Choose where to start, then work through each step. In practice every tap is checked at once. In contests nothing counts until you confirm. Open Draft to look back or redo from a step. Switching approach keeps your old draft.')}</p>
 <p>${t('先判断起手卡里的方案能否解题。可以暂排除任意张卡，这一步不扣时间。教学练习不计时。计时场次首次试走起点会花费标出的模拟时间，错误起点没有后续步骤。换一张卡就能继续。单选有时不止一项成立，选其中任意一项即可。若题中出现编号空格，选一项“编号和正确内容”的配对。多选需选全。你能保留多份草稿，但只按交卷时选中的路线计分。','Decide which plans can work. Set doubtful cards aside for free. Guided practice is untimed. In timed papers a new opening costs the time shown. A failed opening has no next step, so switch to another plan. When asked to pick one answer, you can choose any valid option. For numbered gaps, match one gap to its correct entry. When asked to select all, choose every valid option. You keep your drafts when you switch approaches. Only the one selected at submission is marked.')}</p>
 <p>${t('生涯中，正式比赛的证明和解答题还要看你平时练得多不多。自学、互评和限时训练都能练熟。直播课、作业批改和一对一指导能更快积累，熟练度上限相同。到 IMO 正赛，这些练习能省下更多书写时间。','In career contests, regular practice reduces the time needed to write solutions and proofs. Studying alone, peer review and timed sessions can reach the same limit as live classes, written feedback and private tutoring. Guided sessions get you there sooner. Practice saves more writing time at the IMO.')}</p>
 <p>${t('短答按末答计分。证明题按从开头连续成立的步骤给部分分。方法热身、成绩单与选拔线均属游戏模拟。训练允许即时反馈，计时场次的错误起点会立即停止，原因和步骤正误留到交卷后讲解。','Short answers use the final response. Proofs earn partial credit for the valid chain before the first gap. Warm-ups, scores and thresholds are game mechanics. Practice gives immediate feedback. In timed papers, a blocked opening stops immediately. Reasons and step feedback appear after submission.')}</p>
 <h3 class="mt guideChapter">${t('走向代表队','Make the team')}</h3>
 <p>${t("邀请赛、集训和计入选拔的考试分别记录。女生未获 EGMO 名额仍可争取国家队席位。同一届主线止步后，只要年级符合条件，还能参加下一届选拔。","Invitations, camps and selection scores are tracked separately. An unsuccessful EGMO bid leaves your IMO path open. You may try again next year while eligible.")}</p>
 <p>${t("入选国家队后，七月参加两天的 IMO。每天 270 分钟，三道证明题，每题 7 分。模拟金、银、铜牌线为 32、25、18 分。未获奖牌但有一题拿到 7 分，授予荣誉奖。六题全得 7 分，解锁本角色的专属 CG，标准模式还可解锁满分金牌成就。","Team members sit the IMO in July. Each of the two days has three proofs worth seven marks apiece and a 270-minute clock. The game awards gold at 32, silver at 25 and bronze at 18. Below bronze, a seven on any one problem earns an honourable mention. Six sevens unlock a character illustration and, in Standard mode, the Perfect Gold achievement.")}</p>
 <p>${t("美国女生的 AMC 成绩高出模拟晋级线至少 5 个百分点，下一年 10 月受邀参加 MPfG。主赛 20 题精选 5 题，答对 3 题进入 12 月的四题证明轮。答对 4 题获 5 点预算，5 题全对获 8 点。预算已满时余款自动留存，花费后再补入。此赛不影响国家队选拔。","US girls scoring five percentage points above the game’s AMC cutoff receive an invitation for the following October. Three of five correct answers at MPfG qualify you for four proofs in December. Four correct earn five credits, five earn eight. Extra credits stay in reserve. Team qualification is separate.")}</p>
 <h3 class="mt guideChapter">${t('多周目与传承','New Game+ and legacy')}</h3><p>${Legacy.help()}</p><p>${t('传承点在下一局分配。熟悉的剧情可以略过，快进在新剧情、考试或学年总结前停下。所有正式试题仍需亲自作答。','Allocate legacy points on your next start. Skip familiar stories or fast-forward to the next new story, event or year review. Every official problem still needs your own answer.')}</p>\n <h3 class="mt guideChapter">${t('成就与奖杯','Achievements and trophies')}</h3><p>${t('只有标准模式的生涯可解锁成就、累计进度和获得地区奖杯。进度按单局最佳表现保留，独立练习室不计入。首次从一个地区入队并结束生涯，便获得该地区的奖杯。','Only Standard careers earn achievements, progress and regional cups. Your best record carries across runs. Standalone practice is excluded. Finish on a national team to earn its regional cup.')}</p>
 ${actions(btn('trophies',t('成就图鉴','Achievements'),'soft')+btn('bank',t('题库说明','Problem pool'),'soft')+btn('trainingGuide',t('成长规则','Growth rules'),'soft')+btn('trickGuide',t('灵感与特技','Inspiration and moves'),'soft'))}${editionBlock()}`)
}
function eventList(es,cut=false){
 return es.map(e=>`<div class="tl ${e.status?'past':''}"><div class="date">${monthName(e.m)}</div><div><b>${esc(titleOf(e))}</b>${row(tag(eLabel(e),'gray')+(e.sim?tag(t('含模拟','Simulation'),'warn'):'')+(e.papers.length?tag(`${totalQs(e)} ${t('题',totalQs(e)===1?'problem':'problems')}`):''))}<p class="small mt">${esc(formatDescription(e))}</p>
 ${cut?'':paperRows(e)}</div></div>`).join('')
}
function schedule(){
 let c=ui==='life'?game:ui==='lab'?lab:setup,r=byId(c.id),x=seasonInfo(c);
 let sources=[...r.sources,...(c.id==='CHN'?chinaExtras(c.prov,11,c.girl).sources:[])];
 sources.push([t('IMO 竞赛规则','IMO regulations'),'https://www.imo-official.org/assets/documents/imo-general-regulations.pdf']);
 if(c.id==='USA'&&c.girl)sources.push([t('MPfG 申请','MPfG application'),'https://mathprize.atfoundation.org/apply'],[t('MPfG 奖项','MPfG prizes'),'https://mathprize.atfoundation.org/experience/prizes']);
 const labels=new Map([['',t('项目官网','Host site')]]);
 pop(t('生涯赛历','Career calendar'),`<h3>${esc(hereName(c))}</h3><p class="mt">${esc(EN?x.enReason:x.reason)}</p>
 <p>${esc(R(r.env))}</p>
 ${note(t('日期和题数按公开赛季与教学模拟编排。跨年比赛按首次报名年级展示，地区邀请不表示自动取得参赛资格。','The calendar combines published seasons and simulations. Multi-year paths appear under the grade when a cycle opens. Regional invitations are conditional.'))}
 ${numbers(12).filter(i=>i+1>=(ui==='new'?c.grade:ui==='life'&&!c.lab?Math.min(c.grade,...c.agenda.map(e=>e.openGrade)):1)).map(i=>{
 let y=i+1,es=buildSchedule({...c,grade:y});
 return `<details ${y===c.grade?'open':''}><summary>${gradeName(y)} · ${t('约 '+Growth.age(y)+' 岁',`Age ${Growth.age(y)}`)}　${es.length} ${t('项','events')}</summary>${es.length?eventList(es):hint(t('本学年不接受新报名。已有资格可继续上一届选拔。','No new intake this year. Previous qualifiers can continue their earlier cycle.'))}</details>`
 }).join('')}${rule}<div class="links">${sources.map(([n,u],i)=>link(R(n)||(EN?'Reference '+(i+1):n),u)).join('　')}</div>`)
}
function viewAbilities(){
 let p=game;
 pop(t('能力与天赋','Skills and talents'),`<h3>${esc(displayName(p))} · ${gradeName(p.grade)}</h3>
 ${[...FIELDS,'logic','focus','creativity','writing','memory','speed','confidence','bond'].map(k=>`<div class="meter">${btw(skillName(k),`<b>${p[k]} / 100</b>`)}${progress(p[k],k)}</div>`).join('')}
 ${Theatre.bonusList(p)}${Legacy.summary(p)?note(t('本局传承 · ','Active skills · ')+Legacy.summary(p),'mint'):''}${rule}${families.map(k=>btw(L(Growth.talents[k]),`<b>${p.talents[k]}/5</b>`)).join('')}
 ${btn('trainingGuide',t('成长规则','Growth rules'),'soft wide mt')}`)
}


const pracEvents=c=>{
  let list=buildSchedule(c).filter(e=>e.papers.length);
  if(c.id==='BRA'&&typeof brazilPracticeSchedule==='function'&&(c.grade===6||c.grade===12)){
   for(let e of brazilPracticeSchedule(c)||[])if(e.papers?.length&&!list.some(t=>t.n===e.n))list.push(e);
  }
  return list
 };
function initLab(){
 const c=setup??{id:'CHN',prov:'浙江',girl:true,jr:false};
 let g=Math.max(10,seasonInfo(c).firstGrade);g=Math.min(g,seasonInfo(c).lastGrade);
 lab={id:c.id,prov:c.prov,girl:c.girl,jr:c.jr,grade:g,index:0,mode:'coach',easy:Easy.pref(),preview:null,source:null};
 initLabEvents()
}
function initLabEvents(){
 lab.preview=null;lab.events=pracEvents(lab);
 lab.index=Math.max(0,lab.events.findIndex(e=>!e.side))
}
function labProfile(){
 let p=makeProfile({...lab,easy:!!lab.easy,grade:1,talents:{insight:3,focus:3,creativity:3,wealth:3,luck:3},school:1,subject:'A',hero:draftHero(lab.girl)});
 p.lab=true;delete p.preview;delete p.events;
 for(let j=1;j<lab.grade;j++){
  for(let k of FIELDS)Growth.train(p,'study',k);
  for(let k of FIELDS)Growth.train(p,'peer',k);
  Growth.year(p)
 }
 p.grade=lab.grade;p.age=Growth.age(lab.grade);p.term=1;return p
}
// Keep complete draws separate from the career save and from localDeck, which
// tracks attempted problems. A two-day event counts as one draw.
const labPaperHistory=(()=>{
 const limit=7,fallback=new Map();
 function read(c,e){
  const pr=seatProfile(c,e,0,0);
  const group=pr.division?'level'+pr.division:'grade'+c.grade;
  const key=STORE+':lab-papers:'+INFO.fp+':'+JSON.stringify([c.id,e.schoolKey||e.n,pr.code,group,e.papers]);
  const size=totalQs(e),oldSize=sum(e.papers,s=>parsePaper(s).items.length);
  let draws=fallback.get(key);
  if(!draws){
   try{draws=JSON.parse(readLocal(key)||readLocal(key.replace(':lab-papers:'+INFO.fp+':',':lab-papers:4b76bdab245c:'))||readLocal(key.replace(':lab-papers:'+INFO.fp+':',':lab-papers:fcc1e3b53d83:'))||(INFO.bridge&&readLocal(key.replace(':lab-papers:'+INFO.fp+':',':lab-papers:'+INFO.bridge+':')))||'[]')}catch{draws=[]}
  }
  const valid=Array.isArray(draws)?draws.slice(-limit).filter(ids=>
    Array.isArray(ids)&&(ids.length===size||ids.length===oldSize)&&ids.every(id=>typeof id==='string'&&registry.has(id))&&new Set(ids).size===ids.length
  ):[];
  return {key,draws:valid}
 }
 function remember({key,draws},exam){
  const ids=exam.papers.flatMap(b=>b.qs.map(q=>q.id));
  const next=[...draws,ids].slice(-limit);
  if(storeLocal(key,JSON.stringify(next)))fallback.delete(key);
  else fallback.set(key,next)
 }
 return {read,remember}
})();
function shuffleLab(){
 const e=lab.events[lab.index];
 if(!e)return;
 const p=labProfile(),seed=randi(2147483647),recent=labPaperHistory.read(lab,e);
 // Recent papers get first priority. pickSeat still prefers unseen questions
 // from localDeck, and reserveDiagrams penalises older images without
 // eliminating them from the limited supply for future papers.
 const draft=rollPaper(p,{...e,openGrade:lab.grade,seed},seed,recent.draws.flat());
 draft.train=lab.mode==='coach';
 labPaperHistory.remember(recent,draft);
 lab.preview=draft;refresh(false)
}
function labScreen(){
 const es=lab.events,e=es[lab.index],c=lab,preview=lab.preview;
 const names={'COMC 加拿大公开赛':'COMC','全国高中数学联赛':'China HS League'};
 const filters=`${field(t('国家 / 地区','Country / region'),select('id',listOfPlaces(),c.id))}${field(t('年级','Grade'),select('grade',Object.fromEntries(numbers(12).map(i=>[i+1,gradeName(i+1)])),c.grade))}
 ${c.id==='CHN'?field(t('赛区','Province'),select('prov',provinceNames(),c.prov)):''}${field(t('组别','Division'),select('girl',{1:t('女生','Girl'),0:t('男生','Boy')},+c.girl))}
 ${c.id==='JPN'&&c.grade<=9?field(t('预选赛','Qualifier'),select('jr',{0:'JMO',1:'JJMO'},+c.jr)):''}
 ${field(t('作答方式','How you answer'),select('easy',{0:t('标准，写出每一步','Standard, every step'),1:t('简单，只选方法','Easy, just the method')},+!!lab.easy))}
 ${field(t('批改','Feedback'),select('mode',{coach:t('边做边讲','As you go'),exam:t('交卷后再讲','After submission')},lab.mode))}`;
 const body=!es.length?`<p>${t('这个年级没有考试，换一个年级试试。','No contest at this grade. Try another.')}</p>`:
 `${field(t('考试','Contest'),select('index',es.map(z=>monthName(z.m)+'　'+(EN?names[z.n]||titleOf(z):titleOf(z))),lab.index))}
 <h2>${esc(titleOf(e))}</h2>${paperRows(e)}
 <details><summary>${t('考试说明','About this contest')}</summary><p>${esc(formatDescription(e))}</p>${planExplanation(e)}${scopePanel(c,e)}</details>
 ${preview?`<details><summary>${t('看看抽到了什么','See what you drew')}</summary>${preview.papers.map((b,i)=>b.qs.map((a,j)=>{const m=currentMeta(a);return `<div class="pairRow"><span>${preview.papers.length>1?`${i+1}–${j+1}`:j+1}　${topicName(classKey(m))}</span><small>${esc(m.series)} ${m.year||''}</small></div>`}).join('')).join('')}</details>`:''}`;
 return {filters,body,foot:preview?Kit.side('drawLab',ic('die')+t('换一套','Draw again'))+Kit.main('startLab',t('开始','Start')):Kit.main('drawLab',t('抽一套卷子','Draw a paper'),!e)}
}
