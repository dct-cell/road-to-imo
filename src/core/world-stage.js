// The team decision, July IMO and the Math Prize route are independent.
// No weighted national trial is allowed to use an invitational result.
const WorldStage=(()=>{
 const imo='IMO 国际数学奥林匹克',mp='MPfG 女生数学奖',olym='MPfG 第二轮 · 数学奥林匹克';
 const world=e=>e?.side==='imo'&&e.n===imo;
 const isMain=e=>e?.side==='prize'&&e.n===mp;
 const isOly=e=>e?.side==='prizeProof'&&e.n===olym;
 const prize=e=>isMain(e)||isOly(e);
 const special=e=>world(e)||prize(e);
 function add(config,events,imoAt){
   if(events.some(e=>e.final)){
     events.push({n:imo,enName:'International Mathematical Olympiad (IMO)',side:'imo',imo:true,m:7,at:imoAt,
       desc:'入选当届代表队后参赛。连续两天，每天 270 分钟、3 道证明题，每题 7 分，满分 42。选拔成绩不带入。模拟金、银、铜牌线为 32、25、18 分。',
       enDesc:'For the selected team only. Two days of three proofs, 270 minutes each day. Seven marks per problem, 42 overall. Selection scores do not carry over. Simulated medal cutoffs are 32, 25 and 18.',
       papers:['270|3p7','270|3p7'],level:5,pass:0,cohortOffset:0})
   }
   if(config.id!=='USA'||!config.girl||config.grade>11)return;
   const amc=events.find(e=>e.n==='AMC 10/12'&&!e.practice);
   if(!amc)return;
   events.push({n:mp,enName:'Math Prize for Girls (MPfG)',m:10,at:amc.at+11,side:'prize',
    desc:'根据上一学年 AMC 10 或 12 成绩邀请。20 道数值题分段抽取 5 道。模拟前 35 名受邀参加证明轮，前十名另获课程预算。与国家队选拔独立。',
    enDesc:'Invitation based on the preceding AMC 10 or 12. Five questions sampled across the 20 numerical problems. The simulated top 35 qualify for the Olympiad and the top ten win course credits. Separate from team selection.',
    papers:['150|20q1'],level:4,pass:60,cohortOffset:0});
   events.push({n:olym,enName:'Math Prize for Girls Olympiad',m:12,at:amc.at+13,side:'prizeProof',
    desc:'凭同届 MPfG 主赛成绩受邀，在校内独立完成四道证明。四小时，不缩题。游戏按每题 7 分计，成绩不并入美国队选拔。',
    enDesc:'Qualify through the same Math Prize cycle. Four proofs in four hours at school, all included. Seven marks apiece in the game. Scores do not count toward US team selection.',
    papers:['240|4p7'],level:4,pass:0,cohortOffset:0})
 }


 function gate(p,e,c){
    if(world(e))return p.cup===e.coh&&c.team;
    if(!p.girl||p.id!=='USA')return false;
    const name=isMain(e)?'AMC 10/12':mp;
    const source=p.agenda.find(v=>v.n===name&&v.coh===e.coh&&v.when<e.when&&!v.practice);
    if(!source)return false;
    const rec=p.record.find(r=>r.name.zh===name&&r.when===source.when);
    if(!rec)return false;
    return isMain(e)?rec.score*100/rec.max+1e-7>=source.line+5:rec.status==='mpInvite'
 }
 function medal(score,fullProblem){
   return score===42?'imoPerfect':score>=32?'imoGold':score>=25?'imoSilver':score>=18?'imoBronze':fullProblem?'imoHonour':'imoFinish'
 }
 const results={
   imoPerfect:['IMO 满分金牌','IMO gold · Perfect score'],imoGold:['IMO 金牌','IMO gold'],imoSilver:['IMO 银牌','IMO silver'],imoBronze:['IMO 铜牌','IMO bronze'],
   imoHonour:['IMO 荣誉奖','IMO honourable mention'],imoFinish:['完成 IMO 正赛','IMO complete'],
   mpInvite:['入围 MPfG 证明轮','Math Prize Olympiad invitation'],mpDone:['完成 MPfG 主赛','Math Prize complete'],mpOlympiad:['完成 MPfG 证明轮','Math Prize Olympiad complete']
 };
 const label=k=>results[k]?t(...results[k]):'';
 const grant=score=>score>=20?8:score>=16?5:0;
 const award=score=>score>=20?t('模拟头奖','Simulated first prize'):score>=16?t('模拟前十名','Simulated top ten'):score>=12?t('模拟荣誉奖','Simulated honourable mention'):t('本届止步主赛','No invitation this year');
 function distribute(p){
    if(p?.lab||!p?.stats?.mathPrizeReserve||p.cash>=12)return 0;
    const now=Math.min(12-p.cash,p.stats.mathPrizeReserve);
    p.cash+=now;p.stats.mathPrizeReserve-=now;return now
 }
 function settle(ex,p){
    const e=ex.event,points=ex.score,pct=100*points/ex.max;
    const answer={val:pct,pct,pass:true,status:'done',rank:null,weights:null};
    if(world(e)){
      const any=ex.papers.some(b=>b.qs.some(q=>q.mark===7));
      answer.status=medal(points,any);
      return answer
    }
    if(isOly(e)){answer.status='mpOlympiad';return answer}
    const money=grant(points);
    answer.pass=points>=12;
    answer.status=answer.pass?'mpInvite':'mpDone';
    if(money){
       const s=p.stats??={};
       s.mathPrizeEarned=(s.mathPrizeEarned||0)+money;
       s.mathPrizeReserve=(s.mathPrizeReserve||0)+money;
       answer.credits=money;answer.paid=distribute(p)
    }
    return answer
 }

 function detail(e,ex){
    if(world(e)){
       const threshold=t('游戏奖牌线 · 金 32　银 25　铜 18','Game cutoffs · Gold 32　Silver 25　Bronze 18');
       if(!ex?.result)return threshold;
       const mm=ex.papers.map(b=>b.score).join(' + ');
       return `${mm} = ${ex.score} / 42　·　${threshold}`
    }
    if(isMain(e)){
       if(!ex?.result)return t('上届 AMC 晋级线再加 5 个百分点获邀。答对 3 题进入证明轮，4 题获 5 点预算，5 题获 8 点。预算满了，余款会留到以后自动补入。','Invitation starts 5 percentage points above the AMC qualifying mark in this simulation. Three correct qualify, four earn 5 credits and five earn 8. Any excess stays available as you spend.');
       const credit=ex.result.credits||0,left=credit-(ex.result.paid||0);
       return award(ex.score)+(credit?t(` · 奖金折合 ${credit} 点课程预算${left?'，其中 '+left+' 点留待自动补入':''}`,` · ${credit} study credits won${left?', including '+left+' held in reserve':''}`):'')
    }
    return ''
 }
 function reserve(p){
   const v=p.stats?.mathPrizeReserve;
   return v?t(`MPfG 奖金余款 ${v} · 使用预算后自动补入`,`Math Prize reserve ${v} · Refills spent credits`):''
 }
 const record=p=>p?.record?.find(r=>r.name.zh===imo&&r.max===42&&r.status?.startsWith('imo'));
 function ending(p){
    const r=record(p);if(!r)return '';
    return label(r.status)+' · '+r.score+' / 42'
 }
 function valid(p){
   if(p.lab)return true;
   const s=p.stats||{},sum=p.record.filter(r=>r.name.zh===mp).reduce((n,r)=>n+grant(r.score),0);
   if((s.mathPrizeEarned??0)!==sum||!Number.isInteger(s.mathPrizeReserve??0)||(s.mathPrizeReserve||0)>sum)return false;
   for(const r of p.record){
     const medalName=r.status?.startsWith('imo');
     if(medalName!==(r.name.zh===imo))return false;
     if(medalName){
       if(!p.cup||r.max!==42||!p.agenda.some(e=>world(e)&&e.coh===p.cup&&e.when===r.when&&p.cohorts[e.coh]?.team))return false;
       if(r.status!==medal(r.score,r.status==='imoHonour')||r.status==='imoHonour'&&r.score<7)return false
     }
     if(r.name.zh===mp&&(r.max!==20||r.status!==(r.score>=12?'mpInvite':'mpDone')))return false;
     if(r.name.zh===olym&&(r.max!==28||r.status!=='mpOlympiad'))return false
   }
   return true
 }
 // Championships added after these saves must not displace a current paper.
 function legacyFinal(p){
    return !!p&&!p.lab&&p.phase==='end'&&p.cup&&p.cohorts?.[p.cup]?.team&&!record(p)&&
      p.record.some(r=>r.status==='team')&&!p.agenda.some(e=>world(e)&&e.coh===p.cup&&e.status)
 }
 function migrate(p){
   if(!p||p.lab||p.phase==='end'||!p.agenda||p.stats?.stageEdition===32)return;
   const cur=p.agenda[p.pos],pinned=p.phase==='event'||!!(p.ex&&!p.ex.event.drill);
   const floor=Math.max((p.grade-1)*12+(p.term-1)*3,...p.agenda.filter(v=>v.status&&!['notInvited','skipped'].includes(v.status)).map(v=>v.when));
   let changed=false;
   for(const grade of new Set(p.agenda.filter(e=>e.final).map(e=>e.openGrade))){
     if(p.cup&&p.cup!==grade)continue;
     for(const event of buildSchedule({...p,grade}).filter(special)){
       if(p.agenda.some(e=>e.n===event.n&&e.openGrade===grade))continue;
       const when=(grade-1)*12+event.at;
       if(when<=floor||pinned&&cur&&when<cur.when)continue;
       Object.assign(event,{coh:grade,openGrade:grade,when,order:p.agenda.length,seed:Math.floor(seedRand(p.sid^when^0x53e33)()*2147483646)});
       event.line=simulation(event,p);p.agenda.push(event);changed=true
     }
   }
   if(changed){
     p.agenda.sort((a,b)=>a.when-b.when||a.order-b.order);
     p.pos=pinned?p.agenda.indexOf(cur):p.agenda.findIndex(e=>!e.status);
     if(p.pos<0)p.pos=p.agenda.length
   }
   (p.stats??={}).stageEdition=32
 }
 function continueFinal(p){
   if(ui!=='life'||!legacyFinal(p))return;
   const grade=p.cup;
   let event=p.agenda.find(e=>world(e)&&e.coh===grade);
   if(!event){
     event=buildSchedule({...p,grade}).find(world);if(!event)return;
     const when=(grade-1)*12+event.at;
     Object.assign(event,{coh:grade,openGrade:grade,when,order:p.agenda.length,seed:Math.floor(seedRand(p.sid^when^0x53e33)()*2147483646),line:0});
     p.agenda.push(event);p.agenda.sort((a,b)=>a.when-b.when||a.order-b.order)
   }
   p.pos=p.agenda.indexOf(event);p.phase='event';p.pending=null;
   (p.stats??={}).stageEdition=32;
   refresh()
 }
 return {legacyFinal,migrate,continueFinal,imo,mp,olym,world,isMain,isOly,prize,special,add,gate,settle,label,detail,record,ending,valid,distribute,reserve,medal}
})();
