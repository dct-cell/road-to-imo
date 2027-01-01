/* road-card-pending-v1 */


const trickName=k=>({spark:t('灵机一动','Flash of insight'),pace:t('稳住节奏','Find your pace'),recall:t('回想例题','Recall a lesson')})[k];
const termIndex=p=>4*(p.grade-1)+p.term;
const awakened=(p,k)=>p.lab||k==='spark'||(k==='pace'?(p.sessions?.mock||0)>0||p.focus>=25:false);
function inspiration(p,n){
 let points=n<=1?1:n<6?2:3;
 if(n>1&&p.energy>=60&&(p.creativity>=45||p.bond>=32))points++;
 if(Legacy.held(p,8))points++;
 return Math.min(points,n,4)
}
function remaining(b){
 return Math.max(0,(b.ideas??inspiration(game,b.qs.length))-b.qs.filter(a=>a.trick).length)
}
function availableMemories(p,meta){
 const has=p.lab||p.grade>=1&&(p.tutoring?.[meta.sub]||0)>0;
 return RECALL.filter(v=>v.min<=p.grade&&meta.tags.includes(v.tag)&&(has||p.mastered?.[v.tag]))
}
function readinessFor(p,m,kind,rng){
 const recalled=m.tags.find(x=>p.mastered?.[x]);
 const q=recalled?{...p,[m.sub]:Math.min(100,(p[m.sub]||0)+14)}:p;
 const lens=Growth.lens(q,{...m,kind,difficulty:m.d||null},rng);
 if(recalled)lens.recalled=recalled;
 return lens
}
function trainMemory(p,action){
 let s=p.sessions??={};s[action]=(s[action]||0)+1;
 if(['peer','video','online','letter','coach'].includes(action)){
   let d=p.tutoring??={};d[p.subject]=(d[p.subject]||0)+1
 }
}
// Notebook access is unconditional. Extra rewards require a confirmed
// problem step on the submitted route, not just an opening or a warm-up.
function confirmedProblemStep(a){
 if(a.easy)return a.path>=0;
 const answers=a.answers?.[a.path];
 if(!answers?.length||a.path<0)return false;
 const steps=currentRoute(a)?.steps;
 return answers.some((picks,i)=>picks?.length&&steps?.[i]&&!steps[i].method)
}
function closedCareerReview(ex){
 return !!(ex?.event?.drill&&ex.returnPhase==='end')
}
// A correct early retry stays in the notebook for a delayed, independent
// attempt. Use the existing numeric stats map to prevent duplicate rewards.
const reviewCreditKey=id=>'reviewPaid_'+id;
const pendingMastery=(p,id)=>p?.reviewAt?.[id]!=null&&p.stats?.[reviewCreditKey(id)]===1;
const masteryTag=(p,id)=>registry.get(id)?.tags.find(k=>!p.mastered?.[k]);
function trackMistake(p,a,ex){
 if(p.lab||closedCareerReview(ex))return;
 const at=termIndex(p),due=p.reviewAt??={},tag=masteryTag(p,a.id);
 if(a.mark!==a.points){
  if(due[a.id]==null&&tag&&at<48&&confirmedProblemStep(a))due[a.id]=at+1;
  return
 }
 if(tag&&due[a.id]!=null&&due[a.id]<=48&&ex.event.revisit===a.id){
   if(at<due[a.id]||a.usedHint||a.trick||a.retried){
    (p.stats??={})[reviewCreditKey(a.id)]=1;
    return
   }
   (p.mastered??={})[tag]=true;a.learnedTag=tag
 }
 if(p.stats)delete p.stats[reviewCreditKey(a.id)];
 delete due[a.id]
}
// Decide only which existing options to show. The marking key never changes.
function brighten(ids,s,seed){
 const r=seedRand(seed^2810981);
 const omitted=numbers(s.options.length).filter(i=>!ids.includes(i));
 const good=shuffle(omitted.filter(i=>s.ok.includes(i)),r);
 const fresh=shuffle(omitted.filter(i=>!s.ok.includes(i)),r);
 const keep=ids.filter(i=>s.ok.includes(i)),old=shuffle(ids.filter(i=>!s.ok.includes(i)),r);
 // Adding a fresh correct option and a competing foil keeps the player
 // thinking. If no competing foil exists, narrow the original field.
 if(good.length&&fresh.length){
   const added=good.find(k=>fresh.some(i=>s.loc?.[i]===s.loc?.[k]))??good.find(k=>old.some(i=>s.loc?.[i]===s.loc?.[k]));
   if(added!=null){
    const wrong=fresh.find(i=>s.loc?.[i]===s.loc?.[added])??fresh[0];
    const candidates=[wrong,...old];
    const needed=new Set([...keep,added].map(i=>s.loc?.[i]));
    const shield=candidates.filter(i=>needed.delete(s.loc?.[i]));
    const others=candidates.filter(i=>!shield.includes(i));
    const left=Math.max(shield.length,old.length-1,1);
    const offered=[...keep,added,...shield,...others.slice(0,left-shield.length)];
    if(!needed.size&&(keep.length+1)*ids.length>=keep.length*offered.length)return shuffle(offered,r);
   }
 }
 if(ids.length>=4&&old.length>=2){
  const remove=old.find(i=>!keep.some(k=>s.loc?.[k]===s.loc?.[i])||old.some(j=>j!==i&&s.loc?.[i]===s.loc?.[j]));
  if(remove!=null)return shuffle(ids.filter(i=>i!==remove),r);
 }
 return ids
}
function canBrighten(a,s){
 if(!s||(s.draw==null&&!DecisionCards.uses(a,s))||s.multi||s.final)return false;
 const current=layoutStep(a,s,a.path,written(a).length);
 let next=brighten(current,s,a.key);
 return next.length<current.length||next.some(i=>!current.includes(i))
}
function trickState(a){
 let b=currentPaper(),m=currentMeta(a),s=nextItem(a),fee=costToExplore(a);
 if(!s||b.closed||a.trick||remaining(b)<1||a.writing)return {};
 const paced=game.lab||(game.sessions?.mock||0)>0||!b.qs.some(q=>q.trick?.kind==='pace');
 return {spark:canBrighten(a,s),pace:!game.ex.train&&paced&&awakened(game,'pace')&&fee>=2,recall:availableMemories(game,m).length>0}
}
function considerTrick(a,k){
 const b=currentPaper(),can=trickState(a);
 if(!Object.hasOwn(can,k)||!can[k])return;
 const desc=k==='spark'?t('换入另一组备选。可能多一种正确填法，也可能排除一个干扰项。你仍要自己判断。','Refresh the options. You may uncover another valid move or eliminate a distractor. You still decide.'):k==='pace'?t(`本步少用 ${Math.floor(costToExplore(a)/2)} 分钟。只在确认这一步时生效。`,`Save ${Math.floor(costToExplore(a)/2)} simulated minutes on this step when you confirm it.`):t('重温同一考点的一道独立小例。答错也不扣分。','Try a separate example on the same topic without affecting your score.');
 ask(trickName(k),note(desc,'mint')+hint(t(`本卷还剩 ${remaining(b)} 点灵感，每题限用一次。重做或换路线不会退回灵感。`,`You have ${remaining(b)} inspiration point${remaining(b)===1?'':'s'} left on this paper. One move per problem. No refunds for redoing a step or changing routes.`))+(k==='spark'&&paperDraft.length?note(t('更换后本步的待选项会清空。','Refreshing clears this step’s unconfirmed choice.'),'cream'):''),'activate:'+k,t('用 1 点灵感','Spend 1 inspiration'))
}
function activateTrick(a,k){
 const can=trickState(a);
 if(!Object.hasOwn(can,k)||!can[k])return;
 let trick={kind:k,route:a.path,step:written(a).length};
 if(k==='recall'){
   const v=availableMemories(game,currentMeta(a));
   if(!v.length)return;
   trick.id=v[a.key%v.length].id
 }else if(k==='pace'){trick.minutes=Math.floor(costToExplore(a)/2)}
 else clearPendingCards(a);
 a.trick=trick;refresh(false);
 if(k==='recall')showMemory(a);
 else Sheet.focus()
}
function showMemory(a,opt){
 const tr=a.trick,z=RECALL.find(v=>v.id===tr?.id);
 if(!z||tr.kind!=='recall'||currentPaper().closed)return;
 const s=L(z);
 if(Number.isInteger(opt)&&s.options[opt]!=null&&tr.answer==null){tr.answer=opt;if(!game.lab)persist()}
 const answered=tr.answer!=null;
 pop(trickName('recall'),row(tag(tagTitle(z.tag),'ok')+tag(t('独立例题 · 不计分','Example · unscored'),'gray'))+
 `<h3 class="mt">${esc(s.title)}</h3><div class="mat mt">${math(s.ask)}</div>`+
 shuffle(numbers(s.options.length),seedRand(a.key)).map((i,j)=>btn('memory:'+i,`<span class="nr">${String.fromCharCode(65+j)}</span><span class="mat">${math(s.options[i])}</span>`,'opt '+(answered&&tr.answer===i?'active':''),answered)).join('')+
 (answered?note(`<b>${s.ok.includes(tr.answer)?t('判断正确','Correct'):t('注意这一步的条件','Check the assumption')}</b><div class="mat">${math(s.why)}</div>`,s.ok.includes(tr.answer)?'mint':'cream')+btn('close',t('回到原题','Return to problem'),'pri mt'):hint(t('任选一个有效项。关闭后仍可以重看。','Pick one valid choice. You can reopen this example.'))))
}


function trickGuide(){
 if(game?.easy&&ui==='life')return pop(Easy.name(true),note(Easy.rules(false))+hint(Easy.skills()));
 pop(t('灵感与特技','Inspiration and moves'),note(t('每卷重新获得灵感。1 题有 1 点，2 至 5 题有 2 点，长卷有 3 点。精力至少 60，且创造力达到 45 或同伴默契达到 32，多得 1 点，总数不超过题数。','Each paper starts fresh. Get 1 point for one problem, 2 for two to five, or 3 for longer papers. With energy at least 60 and either creativity at 45 or rapport at 32, get one extra point, up to the problem count.'),'mint')+
 `<p>${t('先选一条路线，再使用特技。每次消耗 1 点，每题限一次。用过的灵感不会因换法、重做或读回当前进度而返还。','Pick an approach first. Each move costs 1 point, once per problem. Switching routes, redoing steps or reloading the current save does not restore it.')}</p>`+
 [['spark',t('开学就会。换出新的备选或排除一项。仅在普通单选步骤有可替换组合时出现，不改变末答或多选。','Available from day one. Change the choices or remove a distractor. Only offered when an intermediate single-choice step can change.')],
 ['pace',t('专注达到 25 后每卷可用一次。完成一次限时训练就能直接解锁并取消这一限制。用时至少两分钟的步骤可减半，向上取整。每题仍限一次特技。','At 25 focus you can use this move once per paper. One timed session unlocks it at any focus and removes that limit. Halve a step of at least two minutes, rounding up. One move per problem.')],
 ['recall',t('同伴互评、录播或辅导后，能想起这门课里学过的小例子。遇到年龄和考点相符的题目时可用。','Peer review, recorded lessons and tutoring unlock examples for their subject. Recall one when your age and a problem’s topic match.')],
 ['master',t('至少确认过一个计分步骤的错题，下一学段起可领悟新考点。从错题本重做，整题答对且不看提示、不用特技、不回退，就能记住一个新考点。以后遇到它，按更扎实的学科基础出卡。','Confirm at least one scored step on a problem you miss. Starting next term, solve it from your notebook without hints, moves or backtracking to master a new topic. This boosts your readiness for similar problems.')]
 ].map(([k,d])=>`<div class="skillRow"><b>${k==='master'?t('举一反三 · 被动','Transfer · passive'):trickName(k)}</b><p class="small">${d}</p></div>`).join('')+hint(t('练习室可以试用所有主动特技。能力与特技不直接给分。','Try all active moves in the practice lab. Moves and skills never award marks directly.')))
}
function skillPanel(p){
 if(p.easy)return panel(head(Easy.name(true))+hint(Easy.skills())+hint(t('已领悟的考点','Mastered topics')+' · '+(Object.keys(p.mastered||{}).filter(k=>p.mastered[k]).map(tagTitle).join(' · ')||t('无','None'))));
 const k=FIELDS.filter(x=>p.tutoring?.[x]),topics=Object.keys(p.mastered||{}).filter(x=>p.mastered[x]);
 return panel(head(t('我的特技','My moves'),btn('trickGuide',t('查看规则','Rules')+' ↗','mini flat'))+
   `<div class="row mt">${tag(trickName('spark'),'warn')}${awakened(p,'pace')?tag(trickName('pace'),'ok'):''}${k.length||topics.length?tag(trickName('recall'),'ok'):''}</div>`+
   (!awakened(p,'pace')?hint(t('完成一次限时训练可学会“稳住节奏”。','A timed session unlocks Find your pace.')):'')+
   hint(k.length?t('例题记忆 · ','Examples · ')+k.map(topicName).join(' / '):t('用同伴互评或网课积累例题。','Get examples from peers or online lessons.'))+
   (topics.length?`<div class="row mt">${topics.map(k=>tag(tagTitle(k),'gray')).join('')}</div>`:'')+
   btn('notebook',ic('book')+t(`错题本 · ${p.misses.length}`,`Notebook · ${p.misses.length}`),'soft wide mt'))
}



function previewPeerRapport(p){
 const base=p.school===1?5:3;
 const perk=sum(Cast.active(p,'peer',p.subject),r=>r.effect.bond||0);
 return Math.min(100-p.bond,base+perk)
}
function resourceChip(p,key){
 const isMoney=key==='cash',add=Math.min(12-p.cash,Growth.income(p)),gain=previewPeerRapport(p);
 const sub=isMoney?p.phase==='end'?t('生涯已结束','Career complete'):p.grade===12?t('毕业年，不再补充','Final year'):add?t('按现余额升学 +'+add,'Next grade +'+add+' if unspent'):t('余额已满，按现值不再增加','At cap · no net gain'):
  gain?t('互评 +'+gain+' · '+(p.bond>=32?'已达门槛':'门槛 32'),'Peer +'+gain+' · '+(p.bond>=32?'goal met':'goal 32')):t('默契已达上限','Rapport at cap');
 return btn('resources:'+key,`<small>${isMoney?t('课程预算','Credits'):t('同伴默契','Rapport')} <span>?</span></small><b>${isMoney?p.cash+'/12':p.bond}</b><em>${sub}</em>`,'stat resource')
}
function explainResources(p,key){
 const add=Growth.income(p),total=Math.min(12,p.cash+add),cap=total<p.cash+add;
 const cash=`<h3>${t('每年补一次，余额可以结转','Annual top-up with carryover')}</h3>
 ${note(p.phase==='end'?t('生涯已结束，余额不再变化。','Your career is complete. Your credit balance is final.'):p.grade===12?t(`目前有 ${p.cash} 点。你已经读高三，没有下一次学年补给。`,`You have ${p.cash} credit${p.cash===1?'':'s'}. In your final year there is no further top-up.`):t(`若维持现在的 ${p.cash} 点余额，升入${gradeName(p.grade+1)}时会有 ${total} 点。${cap?'余额达到 12 点后，多出的部分不再累积。':''}`,`If you keep your ${p.cash} credit${p.cash===1?'':'s'}, you will start ${gradeName(p.grade+1)} with ${total}.${cap?' Extra credits above 12 do not carry over.':''}`),'mint')}
 <p>${t(`你的家境天赋为 ${p.talents.wealth}，每学年补 ${add} 点。家境从 0 到 5 点时，每年依次补 6、7、8、10、11、12 点。入学时拨第一次，之后只在升年级时补充。换学段、考试或休息不会自动补钱。`,`Your family-budget talent is ${p.talents.wealth}, giving you ${add} credits a year. Talent levels 0–5 grant 6, 7, 8, 10, 11 and 12 credits respectively. The first deposit comes on entry, then only when you move up a grade. A new term, test or rest day does not refill it.`)}</p>
 ${['video','online','letter','coach'].map(x=>btw(coachTitles()[x],tag(x==='coach'?'−2':x==='video'?t('免费','Free'):'−1','gray'))).join('')}`;
 const peer=rapportDetails(p);
 pop(key==='cash'?t('课程预算','Course credits'):t('同伴默契','Rapport'),key==='cash'?cash:peer+btn('trickGuide',t('查看特技','Explore moves'),'soft mt'))
}



function rapportDetails(p){
 return `<h3>${t('同伴帮你想到更多可能','What studying together changes')}</h3>
 ${note(t(`你的默契为 ${p.bond} 点，给每题的准备度计算贡献 ${(p.bond/30).toFixed(1)} 点。${p.bond<32?'距离 32 点还差 '+(32-p.bond)+' 点。':'已经达到 32 点门槛。'}`,`Your ${p.bond} rapport contributes ${(p.bond/30).toFixed(1)} to the readiness calculation. ${p.bond<32?32-p.bond+' more to reach 32.':'You have reached 32.'}`),'mint')}
 <p>${t('准备度综合考虑学科、个人能力、精力、信心、默契与临场状态，最后四舍五入。它影响模拟用时和可见的选项组合。','Subject knowledge, skills, energy, confidence, rapport and exam-day form determine readiness. The rounded value affects simulated time and which options appear.')}</p>
 <p>${t('精力至少 60，且默契至少 32 或创造力至少 45 时，每卷可多 1 点灵感。两项同时满足也只加一次，总数不超过 4，也不超过本卷题数。','With at least 60 energy and either 32 rapport or 45 creativity, a paper can grant 1 extra inspiration. The bonuses do not stack. The total cannot exceed 4 or the number of problems on the paper.')}</p>
 <p>${t(`按当前特质和默契值，下一次日常互评可增加 ${previewPeerRapport(p)} 点默契。互评后可在年级和考点相符时回想例题。`,`With your current traits and rapport, your next regular peer review can add ${previewPeerRapport(p)} rapport. You can then recall an example when its grade and topic match.`)}</p>
 <p>${t('赛历中无试卷的集训通常增加 4 点默契。课程页里的训练营以卡面上的增量为准。默契跨年保留，上限 100。','A scheduled camp without a paper normally adds 4 rapport. For courses in Local resources, check the gains on the card. Rapport carries over, up to 100.')}</p>`
}
