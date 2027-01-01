// Localised selection notes. Read-only: no simulated cutoffs, player writes or random draws.
const GalleryHints=(()=>{
  const qualifying=e=>!e.practice&&!e.side&&!e.drill&&!e.revisit&&!e.final&&(e.line??e.pass)>0;
  const chinaStages=[[4,5],[6,7],[8,9]];
  const season=(p,grade,girl=!!p.girl)=>buildSchedule({
    id:p.id,prov:p.prov,grade,girl,jr:p.id==='JPN'&&!!p.jr&&grade<=9
  });
  const youngerJapan=p=>p.id==='JPN'&&p.jr&&p.grade<=9;
  const zhName=name=>(/^[A-Za-z0-9]/.test(name)?' ':'')+name;
  const pending=(p,e)=>!e.status&&(!p.cup||e.coh===p.cup);
  const label=(grade,event)=>{
    const schoolGrade=grade+Math.floor(((event.at||1)-1)/12);
    // A pending cycle can run into the next academic year, even at graduation.
    const g=schoolGrade>12?t('毕业当年','Graduation year'):gradeName(schoolGrade);
    return g+' · '+monthName(event.m);
  };
  const noGirls=()=>t('本游戏在这个赛区没有 EGMO 选拔。','This game has no EGMO selection for this region.');
  const restart=grade=>t('请从'+gradeName(grade)+'或更早的年级开局。','Start in '+gradeName(grade)+' or earlier.');
  const shortNames={
    CHN:['高联','High School League'],IRN:['初选','Round 1'],VNM:['河内市选拔','Hanoi trials'],
    HKG:['香港初赛','Hong Kong qualifier'],AUS:['AMO 冬季赛','AMO Winter'],NZL:['NZMO 首轮','NZMO Round 1'],
    KOR:['KMO 一试','KMO Round 1'],IND:['IOQM','IOQM'],GBR:['SMC','SMC'],CAN:['COMC','COMC'],
    USA:['AMC 10/12','AMC 10/12'],BRA:['Jacob Palis Júnior 选拔赛','Jacob Palis Júnior'],
    SGP:['SMO 第一轮','SMO Round 1'],ZAF:['SAMO 首轮','SAMO Round 1'],FRA:['Animath 秋季杯','Animath Autumn Cup'],
    ROU:['ONM 地方赛','local ONM round'],IRL:['IrMO 全国决赛','IrMO national final'],
    FIN:['MAOL 初赛','MAOL qualifier'],RUS:['全俄校级选拔','school round']
  };
  function route(p){
    const {id,grade}=p,{firstGrade,lastGrade}=seasonInfo(p);
    if(grade>lastGrade)return t('本赛区已过新一届报名年级。','New entries have closed for this starting grade. ')+restart(lastGrade);
    const g=Math.max(grade,firstGrade);
    if(!p.girl||!byId(id).egmo){
      const e=season(p,g).find(qualifying);
      const name=id==='JPN'?(youngerJapan(p)?'JJMO':'JMO'):shortNames[id]?t(...shortNames[id]):titleOf(e);
      const first=e?t(label(g,e)+'参加'+zhName(name)+'。',label(g,e)+' · '+name+'. '):'';
      return (first+(p.girl?noGirls():'')).trim()
    }
    if(id==='CHN')return grade===12?
      t('高三按 CMO 成绩选拔 EGMO，已过 CGMO 直通年级。','Your CMO score counts for EGMO. Grade 12 is too late for the CGMO shortcut.'):
      t('九至十一年级 8 月可通过 CGMO 直通下届冬令营。高一起按 CMO 成绩选拔 EGMO。','In Grades 9–11, CGMO in August can earn a CMO place. CMO scores count for EGMO from Grade 10.');
    if(id==='JPN')return youngerJapan(p)?
      t('初中选 JJMO 的学年没有 JGMO。可改选 JMO，或等高一再争取 EGMO。','JJMO skips JGMO that year. Choose JMO or wait until Grade 10 to try for EGMO.'):
      t('七至十一年级报 JMO 时自动报名 JGMO。预选达到 4/12 可获女生本选邀请。','In Grades 7–11, JMO entry includes JGMO. A score of 4/12 or more earns a JGMO invitation.');
    if(id==='BRA')return grade<=7?
      t('七年级可参加 OBM 一级选拔。EGMO 从八年级报名，次学年 2 月选拔。','In Grade 7 you enter OBM Level 1. EGMO entry opens in Grade 8 for trials the following February.'):
      t('按'+gradeName(grade)+'报名，次学年 2 月参加 EGMO 选拔。','Enter in '+gradeName(grade)+' for the EGMO trials the following February.');
    if(id==='ROU'&&grade<=8)return t('八年级 2 月可先参加 EGMO 选拔，九年级再进入 ONM 高级组主线。','Try the EGMO trials in February of Grade 8. Senior ONM selection starts in Grade 9.');
    const trial=season(p,g,true).find(e=>e.side==='girls');
    if(!trial)return noGirls();
    const date=label(g,trial);
    const first=grade<firstGrade?t(gradeName(g)+'起可报名 IMO 选拔。','IMO selection starts in '+gradeName(g)+'. '):'';
    return first+t(date+(trial.from?.length?'按同届成绩评选 EGMO 代表队。':'可参加 EGMO 选拔。'),
      date+(trial.from?.length?' · EGMO selection uses results from this cycle.':' · You can also take the EGMO trials.'))
  }

  function slots(id,rounds,table){
    // The game passes the map used to unlock pictures. China uses named stages.
    if(table?.[id])return table[id];
    if(id==='CHN')return chinaStages;
    // The one-argument API can also use the live resolver without exposing
    // the private routeShots table or touching the persistent collection.
    if(typeof Memories!=='undefined'&&typeof Memories.phases==='function'){
      const agenda=rounds.map((e,i)=>({...e,when:e.when??e.at??i+1,coh:1,line:e.line??e.pass}));
      const player={id,agenda,record:[]};
      return agenda.map(e=>Memories.phases(player,e,'next'))
    }
    // For previews without the gallery module, use the same slot patterns.
    if(rounds.length===3)return id==='KOR'?chinaStages:[[4],[5],[6,7]];
    return ({1:[[4,5]],2:[[4,5],[6,7]],4:[[4],[5],[6,7],[8,9]],
      5:[[4],[5],[6,7],[8],[9]],6:[[4],[],[5],[6],[7],[8,9]]})[rounds.length]||[]
  }
  const girlConditions={
    IND:['参加 EGMOTC 模拟选拔并入选 EGMO。','Make the EGMO team at the simulated EGMOTC trials.'],
    IRN:['通过本局模拟邀请的 EGMO 女生选拔。','Qualify at the simulated EGMO trials.'],
    RUS:['通过本局模拟邀请的 EGMO 女生选拔。','Qualify at the simulated EGMO trials.'],
    ZAF:['通过 JIMCOBSA 女生选拔，入选 EGMO。','Make the EGMO team through JIMCOBSA.'],
    CHN:['凭同届 CMO 冬令营成绩入选 EGMO。','Qualify for EGMO with your CMO score.'],
    GBR:['凭同届 BMO1、BMO2 成绩入选 EGMO。','Qualify for EGMO with your BMO1 and BMO2 scores.'],
    FRA:['凭同届 POFM 前三次测验成绩入选 EGMO。','Qualify for EGMO on the first three POFM tests.'],
    FIN:['凭 Päivölä 周末营测验成绩入选 EGMO。','Qualify for EGMO on the Päivölä weekend test.'],
    IRL:['凭同届 IrMO 全国决赛成绩入选 EGMO。','Qualify for EGMO on the IrMO national final.'],
    ROU:['通过罗马尼亚两日选拔，入选 EGMO。','Make the EGMO team in the two-day Romanian trials.'],
    USA:['凭 TSTST、12 月和 1 月 TST 成绩入选 EGMO，权重为 3∶2∶2。','Qualify for EGMO on TSTST and the December and January TSTs, weighted 3:2:2.'],
    CAN:['通过加拿大 EGMO 选拔测试。','Pass the Canadian EGMO selection test.'],
    BRA:['通过巴西两场 EGMO 选拔赛的综合评选。','Qualify on the combined results of the two Brazilian EGMO trials.'],
    AUS:['凭两组澳洲 TST 试卷的成绩入选 EGMO。','Qualify for EGMO on both sets of Australian TST papers.'],
    NZL:['凭同届新西兰候选组选拔成绩入选 EGMO。','Qualify for EGMO on the New Zealand squad selection test.']
  };
  function egmo(p,info){
    if(!byId(p.id).egmo)return noGirls()+t('可改选其他赛区。',' Try another region.');
    if(!p.girl)return t('开局选女生路线，再通过 EGMO 选拔。','Choose the girls’ route and qualify for EGMO.');
    const carry=p.agenda?.find(e=>e.side==='girls'&&pending(p,e)&&e.openGrade<p.grade);
    if(!carry&&p.grade>info.lastGrade)return restart(info.lastGrade)+t('再参加 EGMO 选拔。',' Then qualify for EGMO.');
    if(p.id==='JPN'){
      if(youngerJapan(p))return t('JJMO 当届没有 JGMO。改报 JMO 或等高一，再通过 JGMO 入选 EGMO。','No JGMO in a JJMO year. Choose JMO or wait until Grade 10, then qualify for EGMO via JGMO.');
      return t('七至十一年级 JMO 预选至少 4/12。预选与 1 月 JGMO 本选按 12∶40 评选 EGMO 队员。','In Grades 7–11, score 4/12 or more in JMO. The qualifier and JGMO final count 12:40 for EGMO.')
    }
    const first=p.id==='BRA'||p.id==='ROU'?8:info.firstGrade;
    const start=carry?.openGrade??Math.max(first,p.grade);
    const exam=carry||season(p,start,true).find(e=>e.side==='girls');
    if(!exam)return noGirls();
    const source=girlConditions[p.id];
    const when=label(start,exam);
    if(p.id==='BRA'&&!carry&&p.grade<8)return t('八年级起报名，次学年 2 月通过巴西两场 EGMO 选拔的综合评选。','Enter from Grade 8. Qualify for EGMO in the two tests the following February.');
    return when+' · '+(source?t(...source):t('通过女生选拔入选 EGMO。','Qualify for the EGMO team.'))
  }
  function hints(p,routeShots){
    const info=seasonInfo(p);
    const start=Math.min(info.lastGrade,Math.max(p.grade,info.firstGrade));
    const rounds=season(p,start).filter(qualifying);
    const map=slots(p.id,rounds,routeShots);
    const res={};
    for(let i=4;i<=9;i++)res[i]=t('本赛区没有这一阶段，可换赛区收集。','This stage is not on this route. Try another region.');
    for(const [j,e]of rounds.entries()){
      const open=p.agenda?.find(x=>x.n===e.n&&qualifying(x)&&pending(p,x)&&!p.cohorts?.[x.coh]?.out);
      const item=open||e;
      const title=titleOf(item)||titleOf(e);
      const date=label(open?.openGrade??start,item);
      const prefix=!open&&p.grade>info.lastGrade?restart(info.lastGrade)+' ':date+' · ';
      for(const i of map[j]||[])res[i]=prefix+t('通过'+zhName(title)+'。','Advance from '+title+'.');
    }
    res[15]=p.id!=='CHN'?
      t('改选中国大陆女生路线，九至十一年级 8 月通过 CGMO 直通冬令营。','Choose mainland China and girls’ events. Earn a direct CMO place at CGMO in August of Grades 9–11.'):
      !p.girl?t('开局选女生路线，九至十一年级 8 月通过 CGMO 直通冬令营。','Choose girls’ events. Earn a direct CMO place at CGMO in August of Grades 9–11.'):
      p.grade>=12?t('高三开局已过直通年级。请在九至十一年级 8 月从 CGMO 直通冬令营。','Grade 12 is too late. Enter CGMO in August of Grades 9–11 and qualify directly for CMO.'):
      t('九至十一年级 8 月通过 CGMO 直通下一届 CMO 冬令营。','Earn a direct place in the next CMO at CGMO in August of Grades 9–11.');
    res[16]=egmo(p,info);
    return res
  }
  return Object.freeze({route,hints})
})();

