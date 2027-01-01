// Inclusive original slots. The 2022–26 q:CML1 five-year medians are
// 1210/1430, 1550/1625/1885/1930, 2320/2450. Keep these boundaries stable
// for sample version 2. The sampled slot still owns its target and syllabus.
const leagueFillBands=[[1,2],[3,6],[7,8]];

// Resolve an event *before* looking at the data. A missing sample may
// change the estimate but can never change the contest or its syllabus.
const seatEngine = (() => {
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const nth=(a,b,f)=>a+Math.round(f*(b-a));
  function position(e,p,i) {
    if(!Number.isInteger(p)||p<0||p>=e.papers.length||!Number.isInteger(i)||i<0)
      throw new RangeError('Invalid paper or question index');
    let count=0,offset=0,kind;
    for(let k=0;k<=p;k++) {
      const parts=String(e.papers[k]).split('|')[1]||'';
      for(const m of parts.matchAll(/(\d+)([pqcv])\d+/g)) {
        if(k<p)offset+=Number(m[1]);
        else {
          count+=Number(m[1]);
          if(!kind&&i<count)kind=m[2];
        }
      }
    }
    if(!kind)throw new RangeError('Question index out of range');
    return {kind,count,local:i+1,global:offset+i+1,frac:count===1?.5:i/(count-1)};
  }
  // Common names not requiring a subdivision. Match complete titles, never
  // substrings such as AMO inside SAMO or JMO inside USAJMO.
  const titles={
    'CMO 冬令营':'CMO','CMO 冬令营交流赛':'CMO',
    '中国西部数学邀请赛':'CWMO','中国女子数学奥林匹克（CGMO）':'CGMO',
    'IMO 香港选拔赛初赛':'HK_IMOP','CHKMO 中国香港数学奥林匹克':'CHKMO',
    '日本代表选拔合宿':'Japan TST','韩国代表队终选':'Korea TST','冬季学校模拟测验':'Korea Winter',
    'IOQM 全国资格赛':'IOQM','RMO 地区数学奥赛':'RMO','INMO 印度全国数学奥赛':'INMO',
    'IMOTC 国家队选拔营':'India TST','伊朗全国数学奥赛初选':'IrnMO',
    '伊朗国家队选拔':'Iran TST','河内市选拔 · B 组':'Hanoi B',
    'VMO 全国优秀学生选拔赛':'VMO','越南国家队选拔':'Vietnam TST',
    '高级数学挑战赛 SMC':'UK_SMC','英国数学奥林匹克 BMO1':'BMO1',
    '英国数学奥林匹克 BMO2':'BMO2','巴尔干数学奥林匹克':'Balkan',
    '北欧数学竞赛 NMC':'NMC','IrMO 校内首轮':'IrMO','IrMO 全国决赛':'IrMO',
    'TSTST 候选组选拔':'USA TSTST','USAMO 终选计分卷':'USAMO',
    'CanMO 加拿大数学奥林匹克':'CanMO','加拿大 IMO 选拔测试':'Canada TST',
    'Jacob Palis Júnior 选拔赛':'Jacob Palis Junior','BMO1 英国邀请卷':'BMO1',
    'AMO 全国决赛':'AMO','一月住宿训练营':'NZ Camp','新西兰候选组选拔':'NZ TST',
    '新西兰代表队终选':'NZ TST','巴西国选第一试':'Brazil TST','巴西国选第三试':'Brazil TST',
    '澳洲 TST 第一、二卷':'Australia TST','爱尔兰队选拔 · 两日总分':'Ireland TST',
    'Päivölä 周末营测验':'Finland Camp','Päivölä 选拔周 · 芬兰队终选':'Finland TST',
    '四月营 · 国家队选拔':'South Africa TST','训练队阶段测验':'South Africa Camp',
    '五月后备选拔':'Russia Reserve','夏季集训与考核':'Russia Summer',
    '秋季集训测验':'Russia Autumn','冬季集训测验':'Russia Winter',
    '五月营 · 六席终选':'Russia TST'
  };
  const own=(obj,key)=>Object.prototype.hasOwnProperty.call(obj,key);
  function resolve(config,e,p,i) {
    const z=position(e,p,i);
    const grade=config.grade,n=String(e.n||'').trim();
    // Honor the section, not simply the student's age. A Secondary 1 entrant
    // taking SMO Open takes the Open paper, not the Junior paper. A stray
    // calculus token must not expand another competition's syllabus.
    if(z.kind==='v'&&!/^SMO\b.*(?:公开组|Open)/i.test(n))z.kind='q';
    if(z.kind==='c'&&!(/^VMO\b/.test(n)||(/^ONM\b/.test(n)&&grade>=11)))z.kind='p';
    const {kind,local,global,frac}=z;
    const quick=kind==='q'||kind==='v';
    const result=(code,slot=global,group='',more={})=>({
      ...z,code,slot,key:kind+':'+code+group,quick,...more
    });
    const ref=(key,pos,quality='similar')=>({ref:key,refSlot:pos,refQuality:quality});
    if(e.practice||e.train||e.prep||e.drill||e.side==='trial'||e.side==='lesson'||/^校内(?:挑战|预备赛)/.test(n))
      return result('School',local,'',{school:true});
    if(e.side==='prize')return result('MPfG',local);
    if(e.side==='prizeProof')return result('MPfGO',local);
    if(e.side==='egmo'||/^EGMO(?:$| 欧洲女子数学奥林匹克)/.test(n))return result('EGMO');
    if(e.side==='girls'||/^(?:JGMO|EGMOTC|JIMCOBSA)\b/.test(n)){
      const code=({IND:'India EGMO TST',ROU:'Romania EGMO TST',JPN:'JGMO',ZAF:'South Africa EGMO TST',
        IRN:'Iran EGMO TST',RUS:'Russia EGMO TST',CAN:'Canada EGMO TST',BRA:'Brazil EGMO TST',
        USA:'USA EGMO TST'})[config.id]||'EGMO TST';
      return result(code,global,'',code==='JGMO'?ref('p:JMO',local):ref('p:EGMO',nth(1,3,frac)+3*(p%2)));
    }
    if(e.imo||e.side==='imo'||e.code==='IMO'||/^(?:IMO|国际数学奥林匹克)(?:$| 国际数学奥林匹克| · 国际| 决赛| 总决赛|（IMO）)/.test(n))
      return result('IMO');
    if(/^(?:APMO\b|第二试 · APMO$)/.test(n))return result('APMO');
    if(/^(?:RMM\b|罗马尼亚(?:数学)?大师赛(?:同卷测验| RMM)?$)/.test(n))return result('RMM');
    if(n==='全国高中数学联赛'||n==='CML1'||n==='CML2')
      return result(p||n==='CML2'?'CML2':'CML1',local);
    if(n==='中国北方数学夏令营 · 联赛演练'){
      const model=p?'p:CML2':kind+':CML1';
      // The only historical CNMO sample is Q2 on a written paper. Do not
      // replicate it across all four slots or attach it to the short paper.
      return result('CNMO',local,p?'':'/first',{...ref(model,local),exactOnly:true});
    }
    if(/^(?:广东赛区初赛|芜湖校内推荐选拔|天津区级选拔演练)$/.test(n)||e.code==='CML_REG'){
      const province=({'广东赛区初赛':'广东','芜湖校内推荐选拔':'安徽','天津区级选拔演练':'天津'})[n]||config.prov;
      const backup=quick?ref('q:CML1',Math.min(8,local)):province==='广东'?
        (local<=12?ref('p:CML1',local-2):ref('p:CML2',local-12)):ref('p:CML1',local);
      return result('CML_REG',local,'/'+province,backup);
    }
    if(n.startsWith('中国东南地区数学夏令营')||n==='CSMO'){
      const senior=n.includes('高二')||(!n.includes('高一')&&grade+(e.cohortOffset||0)>=12);
      return result('CSMO',global,senior?'/2':'/1');
    }
    if(/^国家集训队第[一二]阶段$/.test(n))return result('CTST',global+(n.includes('第二阶段')?12:0));
    if(n==='八月增益班测验')return result('HKG TST',local,'/1');
    if(n==='秋季队内测验')return result('HKG TST',local,'/2');
    if(n==='香港代表队综合选拔')return result('HKG TST',global,'/combined',ref('p:HKG TST/3',nth(1,4,frac),'series'));
    if(/^JJMO\b/.test(n))return result('JJMO',local,'',quick?ref('q:AMC8',nth(5,25,frac)):ref('p:CJMO',local));
    if(/^JMO\b/.test(n))return result('JMO',local,'',quick?ref('q:HK_IMOP',nth(1,20,frac)):{});
    if(/^KMO\b/.test(n))return result('KMO',global,n.includes('最终')?'/final':quick?'/first':'/high');
    if(/^SMO\b/.test(n)){
      const section=/少年组|初级组|Junior/i.test(n)?'junior':/高年级组|Senior/i.test(n)?'senior':'open';
      const group=quick&&section==='open'?'':'/'+section;
      return result('SMO',local,group,{section,...(kind==='v'?ref('q:SMO',local,'special'):{})});
    }
    if(/^NTST\b/.test(n))return result('Singapore TST',global,'',{exactOnly:true});
    if(n==='全国奥赛第二轮')return result('IrnMO',global,'/second');
    if(n==='第三轮 · 四科与综合'){
      const topic=['A','C','G','N'][p];
      return result('IrnMO',topic?local:global-12,'/'+(topic||'mix'),{fixed:topic});
    }
    if(/^全俄中学生奥赛 · (?:校|市)级/.test(n))return result('RuMO',local,n.includes('校级')?'/school':'/city');
    if(n==='全俄中学生奥赛 · 地区级')return result('RuMO',global,'/regional'+grade);
    if(/^全俄决赛/.test(n))return result('RuMO',global,'/final'+(n.includes('十一年级')?11:grade));
    if(/^SAMO\b/.test(n))return result('SAMO',local,quick?(/^SAMO 第二轮/.test(n)?'/R2':'/R1'):'');
    if(n==='剑桥春营 · 前两场选拔'||n==='英国队终选 · 后两场选拔')
      return result('UK TST',global+(n.includes('后两场')?6:0));
    if(/^Animath\b/.test(n))return result('Animath',local,grade<10?'/middle':'/high');
    if(/^POFM\b/.test(n)){
      const month=e.m||(/第一次/.test(n)?11:/第二次/.test(n)?1:/二月/.test(n)?2:/第四次/.test(n)?4:5);
      // A simulated second day in February cannot reuse the first three
      // senior questions or the separate historical EGMO paper.
      return result('POFM',global,'/'+month,{roundOnly:month===2&&p>0});
    }
    if(n==='欧洲数学杯 EMC'||n==='EMC')return result('EMC',local,'/senior');
    if(/^MAOL\b/.test(n))return result('MAOL',local,/决赛/.test(n)?'/final':'/school');
    if(/^ONM\b/.test(n)){
      const round=n.includes('全国')?'final':n.includes('县级')?'county':'local';
      const other=round==='final'?'county':'final';
      const group='/'+round+grade;
      return result('ONM',local,group,{round,...ref(kind+':ONM/'+(round==='local'?'county':other)+grade,local,'series')});
    }
    if(n==='高级组第一次加试'||n==='高级组加试 · 缩编集训队'||n==='罗马尼亚队终选'){
      const stage=n==='罗马尼亚队终选'?3+p:n.includes('第一次')?1:2;
      return result('Romania IMO TST',local,'/'+stage);
    }
    if(/^AMC ?10\/12$/.test(n))return result(grade<=10?'AMC10':'AMC12',local);
    if(/^AMC ?(8|10|12)\b/.test(n))return result(n.replace(' ','').match(/^AMC\d+/)[0],local);
    if(/^AIME\b/.test(n))return result('AIME',global,'',{frac:(global-1)/14});
    if(n==='USAJMO / USAMO')return result(grade<=10?'USAJMO':'USAMO');
    if(n==='美国十二月 TST'||n==='美国一月 TST')return result('USA TST',local+(n.includes('十二月')?0:3));
    if(/^COMC\b/.test(n))return result('COMC',quick?local:local-8);
    if(/^OBM\b/.test(n)||/^Jacob Palis J[uú]nior\b/.test(n)){
      // The entry grade stays fixed when the selection reaches the next school year.
      // Unscheduled practice events may also specify their own division explicitly.
      const explicit=/Level 1|Nível 1|一级/.test(n)?1:/Level 2|Nível 2|二级/.test(n)?2:/Level 3|Nível 3|三级/.test(n)?3:0;
      const division=brazilDivision(e.openGrade)||explicit||brazilDivision(grade)||([1,2,3].includes(e.division)?e.division:3);
      if(/^OBM\b/.test(n))return result('OBM',global,'/'+division,{division});
      // Each level has 70 actual five-option positions over 2022–26. In 2022
      // only positions 1–10 were multiple choice. The scores are game estimates.
      const code='Jacob Palis Junior';
      return result(code,global,'/'+division,{division,...ref('q:'+code,global,'series')});
    }
    if(/^AMO\b/.test(n)&&/冬季|夏季|邀请卷/.test(n))
      return result('AMO',local,'/single',ref('p:AMO',nth(1,8,frac),'series'));
    if(n==='澳洲 TST 第三、四卷')return result('Australia TST',global+6);
    if(/^NZMO\b/.test(n))return result('NZMO',local,n.includes('首轮')?'/1':'/2');
    if(own(titles,n))return result(titles[n]);
    if(/^(?:IMO|BMO1|BMO2|USAJMO|USAMO|CMO|CGMO|CWMO|CanMO|RMO|INMO|IrMO|VMO|AMO|JMO|NMC|CHKMO|EGMO|UK_SMC|HK_IMOP|Balkan|USA TSTST|USA TST|CTST)$/.test(n))
      return result(n);
    return result('Practice');
  }
  // Entries are compact triples, never raw questions or identifiers.
  function query(key,slot,exactOnly,roundOnly) {
    const rows=CALIBRATION[key];
    if(!rows)return null;
    if(!roundOnly&&rows[slot])return {data:rows[slot],quality:'slot',key,at:slot};
    if(exactOnly)return null;
    if(!roundOnly&&rows[-slot])return {data:rows[-slot],quality:'neighbor',key,at:-slot};
    return rows[0]?{data:rows[0],quality:'round',key,at:0}:null;
  }
  function similar(z,e) {
    const f=z.frac,level=clamp(Math.round(e.level||2),1,5);
    if(z.kind==='c')return ['c:VMO',1];
    if(z.kind==='v')return ['q:SMO',nth(1,25,f)];
    if(z.quick) {
      if(z.code==='IOQM')return ['q:AU_AMC',nth(1,30,f)];
      const code=['AMC8','AMC10','AMC12','AIME','AIME'][level-1];
      return ['q:'+code,nth(1,code==='AIME'?15:25,f)];
    }
    if(level===1)return ['p:Animath/middle',nth(2,6,f)];
    if(level===2)return ['p:BMO1',nth(1,4,f)];
    if(level===3)return ['p:BMO1',nth(1,6,f)];
    if(level===4&&z.count===4)return ['p:BMO2',z.local];
    return [level===4?'p:CMO':'p:IMO',nth(1,3,f)+3*(Math.floor((z.global-1)/z.count)%2)];
  }
  // Selection and review follow the same fallback path. key and at belong
  // to the source row, whereas z.code and z.slot belong to the current exam.
  // Keep the South African multiple-choice and numerical rounds separate.
  // Retain the exact years, including when only one local paper is available.
  let seniorExamples;
  function seniorSlot(z){
    if(!/^q:SAMO\/R[12]$/.test(z.key))return null;
    if(!seniorExamples){
      seniorExamples=new Map();
      for(const m of CATALOG){
        if(m.series!=='SAMO'||m.kind!=='q'||m.year<2022||m.year>2026||!m.r||!/^Senior-R[12]$/.test(m.round))continue;
        const id='q:SAMO/'+m.round.slice(-2)+'#'+m.num;
        if(!seniorExamples.has(id))seniorExamples.set(id,[]);
        seniorExamples.get(id).push(m)
      }
    }
    const hits=seniorExamples.get(z.key+'#'+z.slot);
    if(!hits?.length)return null;
    const dates=[...new Set(hits.map(x=>x.year))].sort();
    const ratings=hits.map(x=>x.r).sort((a,b)=>a-b),k=Math.floor(hits.length/2);
    const target=hits.length%2?ratings[k]:(ratings[k-1]+ratings[k])/2;
    return {key:z.key,at:z.slot,quality:'slot',data:[target,dates.length,hits.map(x=>x.sub).join('')],dates}
  }
  function basis(z,e) {
    const senior=seniorSlot(z);
    if(senior)return senior;
    let hit=query(z.key,z.slot,z.exactOnly,z.roundOnly);
    if(!hit&&z.ref) {
      hit=query(z.ref,z.refSlot,false,false);
      if(hit)hit.quality=z.refQuality;
    }
    if(!hit) {
      const [key,at]=similar(z,e);
      hit=query(key,at,false,false);
      if(hit)hit.quality='similar';
    }
    if(!hit)throw new Error('Missing calibration data for '+z.code);
    return hit;
  }
  function profile(config,e,p,i) {
    const z=resolve(config,e,p,i);
    const {kind,code,slot}=z;
    const requested=e.subjects?.[p]||z.fixed||((e.train||e.prep)?e.sub||config.sub:null);
    const sub=(kind==='v'||kind==='c')?'A':/^[AGCN]$/.test(requested)?requested:null;
    const base=clamp(Math.round(e.level||1),1,5);
    const level=clamp(base+Math.round(2*z.frac-1),1,5);
    if(z.school) {
      const g=clamp(config.grade||1,1,12);
      const target=z.quick?Math.round(300+75*g+Math.max(g-4,0)*100+z.frac*(35+g*25)):
        Math.min(7,Math.round((1+Math.max(0,g-5)*.16+.5*z.frac+(e.train?.35*(base-1):0))*100)/100);
      return {kind,code,slot,sub,subjects:[],level:g<=6?1:level,target,n:0,years:0,quality:'school'};
    }
    const hit=basis(z,e);
    const [target,years,letters]=hit.data;
    const quality=(kind==='v'||kind==='c')?'special':hit.quality;
    return {kind,code,slot,stageKey:z.key,sub,subjects:Array.from(letters),level,target,n:letters.length,years,quality,
      ...(z.division?{division:z.division}:{}),...(code==='SAMO'&&z.quick&&/^SAMO 第二轮/.test(e.n)?{samoRound:2}:{})};
  }
  // These tags name prerequisites in the problem, not advanced tools a
  // contestant might happen to use for a more elementary problem.
  const foundation='ARITH PATTERN WORD LOGIC SHAPE COUNT DIV';
  const firstAlgebra=foundation+' EQ FUNC INEQ SEQ EUCLID COORD SOLID TRANS PROB';
  const junior=firstAlgebra+' POLY NT MOD DIO COMB GAME INV';
  const elementary=junior+' FE TRIG COMPLEX LOG VECTOR GRAPH';
  const allTags=(elementary+' CALC LINEAR ABSTRACT ANALYSIS').split(' ');
  const without=(list,removed)=>list.split(' ').filter(t=>!removed.split(' ').includes(t)).join(' ');
  const schoolMath=without(elementary,'FE GRAPH GAME INV');
  const olympiad=without(elementary,'SOLID PROB');
  const links={
    league:'https://www.cms.org.cn/en/home/notices/notices_details/197.html',
    uk:'https://ukmt.org.uk/senior-challenges/senior-mathematical-challenge',
    bmo:'https://bmos.ukmt.org.uk/home/bmo',
    amc:'https://maa.org/student-programs/amc/',
    maa:'https://maa.org/maa-invitational-competitions/',
    jmo:'https://www.imojp.org/domestic/jmo_overview.html',
    jjmo:'https://www.imojp.org/domestic/jjmo_overview.html',
    jgmo:'https://www.imojp.org/domestic/jgmo_overview.html',
    junior:'https://sgmathsociety.org/junior/',
    senior:'https://sgmathsociety.org/rules-of-the-smo-senior-section/',
    open:'https://sgmathsociety.org/rules-of-the-smo-open-section/',
    imo:'https://www.imo-official.org/problems/',
    egmo:'https://www.egmo.org/',
    rmm:'https://rmms.lbi.ro/rmm2026/index.php?id=regulation',
    onm:'https://ssmr.ro/files/onm2026/Programa_ONM_liceu_2025-2026.pdf',
    vmo:'https://xaydungchinhsach.chinhphu.vn/de-thi-va-dap-an-mon-toan-chon-hoc-sinh-gioi-quoc-gia-thpt-nam-hoc-2024-2025-119250121081952013.htm',
    ind:'https://olympiads.hbcse.tifr.res.in/syllabus/',
    comc:'https://cms.math.ca/competitions/comc/',
    canmo:'https://cms.math.ca/competitions/cmo/',
    fra:'https://maths-olympiques.fr/?page_id=6552',
    hkg:'https://www.imohkc.org.hk/tests',
    rus:'https://olympiads.mccme.ru/vmo/',
    kor:'https://www.kmo.or.kr/',
    bra:'https://www.obm.org.br/como-se-preparar/provas-e-gabaritos/',
    aus:'https://amt.edu.au/amo',
    nzl:'https://www.mathsolympiad.org.nz/competitions/nzmo/',
    irl:'https://www.irmo.ie/',
    fin:'https://matematiikkakilpailut.fi/valmennus/',
    zaf:'https://www.samf.ac.za/en/sa-mathematics-olympiad'
  };
  // "sim" indicates that our explicit tag restrictions model a broad
  // syllabus, historical papers or a simulated event. They do not prohibit
  // contestants from giving other correct solutions.
  function scope(config,e,p,i) {
    const z=resolve(config,e,p,i);
    const {kind,code,quick}=z,g=config.grade;
    const fixed=e.subjects?.[p]||z.fixed||((e.train||e.prep)?e.sub||config.sub:null);
    function rules(pool,tags,zh,en,source='',sim=true,subjects='AGNC'){
      const allow=[...new Set(tags.split(' ').filter(t=>allTags.includes(t)))];
      const deny=allTags.filter(t=>!allow.includes(t));
      const choices=Array.from(subjects);
      const subjectsHere=choices.includes(fixed)?[fixed]:choices;
      return {pool,subjects:subjectsHere,allow,deny,zh,en,source,sim};
    }
    const proof=(tags,zh,en,link)=>rules('elementaryOlympiad',tags,zh,en,link);
    if(z.school){
      if(g<=2)return rules('primary','ARITH PATTERN WORD LOGIC SHAPE COUNT',
        '用数数、加减、简单图形和重复规律解题，暂不引入方程。',
        'Count, add, subtract and work with simple shapes and repeating patterns. No equations yet.');
      if(g<=4)return rules('primary',foundation,
        '用四则运算、分组余数、图形和有序列举，逐步写清理由。',
        'Use arithmetic, grouping, remainders, shapes and ordered lists. Start explaining your steps.');
      if(g<=6)return rules('primary',foundation+(g===6?' COMB EQ':' COMB'),
        '用分数与比例、整除、初等计数和图形推理，练习分类说明。',
        'Work with fractions, ratios, divisibility, elementary counting and shapes. Explain your cases.');
      if(g<=9&&!e.train)return rules('junior',g<=7?firstAlgebra+' NT COMB':junior,
        '初中代数与几何为主，辅以整除、分类计数和简短证明。',
        'Use junior algebra and geometry, divisibility, counting by cases and short proofs.');
      return proof(g<=9?junior:elementary,'按当前学段练习指定专题，不要求微积分。',
        'Practise the selected topic at your school level. Calculus is unnecessary.');
    }
    if(kind==='c'||kind==='v'){
      const source=code==='VMO'?links.vmo:code==='ONM'?links.onm:links.open;
      const desc=code==='VMO'?['越南全国赛分析题，考数列、函数与极限。','VMO analysis problem on sequences, functions and limits.']:
        code==='ONM'?['罗马尼亚高年级分析题，涉及极限、连续性或微积分。','Upper-grade ONM analysis on limits, continuity or calculus.']:
        ['新加坡公开组按大学预科范围模拟一道微积分短答题。','The SMO Open simulation includes a pre-university calculus question.'];
      return rules('calculus',schoolMath+' CALC',...desc,source,true,'A');
    }
    if(code==='CML1'||(code==='CNMO'&&p===0)||code==='CML_REG'){
      if(code==='CML_REG'&&e.n==='广东赛区初赛'&&quick){
        return rules('highschool',schoolMath+' FE',
          '广东初赛的填空部分还会涉及概率和函数方程。例如 2024 年第 5 题和 2025 年第 2、7 题。题目限用高中与相应的初等竞赛知识。',
          'Guangdong short answers can include probability and functional equations, as in 2024 Q5 and 2025 Q2 and Q7. The round uses school mathematics and elementary contest methods.',links.league);
      }
      const wide=code==='CML_REG'&&e.n==='广东赛区初赛'&&i>=12;
      if(wide)return proof(olympiad,'广东初赛末两题按较长的竞赛解答题模拟，允许初等数论和组合论证。',
        'The last two Guangdong problems allow longer arguments in elementary number theory and combinatorics.',
        'https://math.sysu.edu.cn/article/3877');
      return rules('highschool',without(schoolMath,'PROB'),
        '按高联一试的高中范围组题，可用函数、数列、三角、解析与立体几何。模拟卷不要求微积分。',
        'League Paper 1 uses school functions, sequences, trigonometry, coordinates and solid geometry. This simulation requires no calculus.',links.league);
    }
    if(code==='CML2'||code==='CNMO')return proof(olympiad,
      '按高联二试考平面几何、代数、初等数论和组合。可涉及同余、函数方程、图论与不变量。',
      'League Paper 2 covers plane geometry, algebra, elementary number theory and combinatorics, including congruences, functional equations, graphs and invariants.',links.league);
    if(['CGMO','CSMO','CWMO','CMO','CTST'].includes(code))return proof(olympiad,
      '国内证明赛按平面几何、代数、数论、组合取题，不把大学课程作为前提。',
      'Proofs in plane geometry, algebra, number theory and combinatorics, with no university courses assumed.',code==='CTST'?'':links.league);
    if(code==='AMC8')return rules('junior',firstAlgebra+' NT',
      '初中算术、比例、面积体积、概率和基础代数，后段可用坐标。','Middle-school arithmetic, ratios, area, volume, probability and introductory algebra, including coordinates.',links.amc);
    if(code==='AMC10')return rules('highschool',without(junior,'GAME INV'),
      '初等代数、基础几何与面积体积、初等数论和概率。不要求三角、复数、对数或微积分。',
      'Elementary algebra, basic geometry, area, volume, number theory and probability. No trigonometry, complex numbers, logarithms or calculus.',links.amc);
    if(code==='AMC12')return rules('highschool',schoolMath,
      '高中数学可含三角、复数、对数和进阶几何，不考微积分。',
      'High-school mathematics including trigonometry, complex numbers, logarithms and advanced geometry, excluding calculus.',links.amc);
    if(code==='AIME')return rules('highschool',without(elementary,'FE'),
      '高中数学与初等竞赛方法并用。可考整数、计数、概率、三角或复数，答案在 000 到 999 之间。',
      'High-school mathematics and elementary contest tools, including counting, probability, trigonometry and complex numbers. Answers range from 000 to 999.',links.maa);
    if(code==='USAJMO'||code==='USAMO'||code==='USA TSTST'||code==='USA TST')
      return proof(olympiad,'美国证明赛考代数、几何、数论和组合。少年组也要写完整证明，不能沿用 AMC 10 的短答限制。',
        'US proof rounds draw on algebra, geometry, number theory and combinatorics. The junior olympiad also requires full proofs and has its own scope.',links.maa);
    if(code==='JMO'||code==='JJMO'||code==='JGMO'){
      const jr=code==='JJMO';
      return proof(jr?junior+' GRAPH':without(elementary,'COMPLEX LOG VECTOR'),
        jr?'少年组可考数列、恒等式、概率与图论、相似三角形和圆、空间图形及同余。':
          '日本赛可考数列与恒等式、计数与概率、图论、圆与空间图形、不定方程和同余。',
        jr?'Junior topics include sequences, identities, probability, graphs, similar triangles, circles, solids and congruences.':
          'Japanese rounds include sequences, identities, counting, probability, graphs, circles, solids, Diophantine equations and congruences.',
        jr?links.jjmo:code==='JGMO'?links.jgmo:links.jmo);
    }
    if(code==='SMO'){
      if(z.section==='junior')return rules('junior',firstAlgebra+' NT COMB',
        '少年组以新加坡中一、中二课程为主，练基础代数、图形与计数。',
        'Junior questions use Singapore Secondary 1–2 material, including basic algebra, shapes and counting.',links.junior);
      if(z.section==='senior')return rules('highschool',junior+' TRIG VECTOR LOG',
        '高级组以中一至中四课程为主，加入三角、向量与对数，模拟卷不要求微积分。',
        'Senior questions use Secondary 1–4 material, including trigonometry, vectors and logarithms. No calculus is required in this simulation.',links.senior);
      return rules(quick?'highschool':'elementaryOlympiad',quick?schoolMath:elementary,
        '公开组采用大学预科范围。低年级报考公开组也做同一试卷，微积分另设专门题位。',
        'SMO Open uses the pre-university curriculum even for younger entrants. The simulation reserves a separate slot for calculus.',links.open);
    }
    if(code==='UK_SMC')return rules('highschool',without(junior,'GAME INV'),
      '英国高级挑战赛侧重心算、初等代数、几何、整除和计数。不可依赖计算器或测量。',
      'The Senior Challenge emphasises mental calculation, elementary algebra, geometry, divisibility and counting without calculators or measurement.',links.uk);
    if(code==='BMO1'||code==='BMO2'||code==='UK TST')
      return proof(code==='BMO1'?without(olympiad,'COMPLEX LOG VECTOR'):olympiad,
        code==='BMO1'?'BMO1 从初等数论、平面几何、代数与计数出发，要求完整说明理由。':'英国进阶选拔采用较长的四科证明题，可用几何变换、函数方程和组合构造。',
        code==='BMO1'?'BMO1 requires proofs in elementary number theory, plane geometry, algebra and counting.':'Later British rounds use longer proofs, including geometric transformations, functional equations and combinatorial constructions.',links.bmo);
    if(code==='ONM'){
      if(g>=11)return rules('advancedDomestic',elementary+' LINEAR'+(g>=12?' ABSTRACT':''),
        g>=12?'十二年级分年级卷可考矩阵、代数结构与复合运算。分析题单独安排。':'十一年级分年级卷可考矩阵和行列式。分析题单独安排。',
        g>=12?'Grade 12 may include matrices, algebraic structures and binary operations. Analysis has a separate slot.':'Grade 11 may include matrices and determinants. Analysis has a separate slot.',links.onm);
      const nine=z.round==='local'?'LOG COMPLEX FE TRIG POLY SEQ MOD DIO GRAPH':
        z.round==='county'?'LOG COMPLEX FE TRIG POLY GRAPH':'LOG COMPLEX FE POLY';
      return rules('highschool',without(elementary,g===9?nine:'POLY'),
        '罗马尼亚九、十年级按本年级代数、几何与离散题组卷，不要求微积分或矩阵。',
        'ONM Grades 9–10 use grade-level algebra, geometry and discrete problems without calculus or matrices.',links.onm);
    }
    if(code==='VMO'||code==='Hanoi B')return rules('advancedDomestic',elementary,
      '越南国内赛可用高中函数、数列和竞赛四科，分析题单独安排。',
      'Vietnamese domestic rounds use school functions, sequences and the four olympiad subjects. The national paper has a separate analysis slot.',code==='VMO'?links.vmo:'');
    if(code==='IrnMO'&&z.fixed) {
      const [tag,zh,en]=({
        A:['代数','多项式、数列、函数方程与不等式。','Algebra paper on polynomials, sequences, functional equations and inequalities.'],
        C:['组合','计数、图论、博弈和不变量。','Combinatorics paper on counting, graphs, games and invariants.'],
        G:['几何','三角形、圆、相似与几何变换。','Geometry paper on triangles, circles, similarity and transformations.'],
        N:['数论','整除、同余、素数与整数方程。','Number theory paper on divisibility, congruences, primes and integer equations.']
      })[z.fixed];
      return rules('elementaryOlympiad',olympiad,'伊朗第三轮'+tag+'卷，考查'+zh,en,'',true,z.fixed);
    }
    if(['IOQM','INMO','RMO'].includes(code))return rules(quick?'highschool':'elementaryOlympiad',elementary,
      '印度赛可考复数、多项式、函数方程、三角与向量、整除、抽屉原理和初等图论。',
      'Indian rounds include complex numbers, polynomials, functional equations, trigonometry, vectors, divisibility, pigeonhole arguments and elementary graphs.',links.ind);
    if(code==='Animath'){
      if(g<10)return rules('junior',junior,'法国初中组用初等代数与几何、计数和数论，先短答后证明。',
        'The French junior division uses introductory algebra, geometry, counting and number theory.',links.fra);
      return rules('highschool',without(elementary,'COMPLEX LOG VECTOR'),
        '法国高中组从算术、代数、组合和几何选题，书面轮需说明理由。',
        'The French senior division draws on arithmetic, algebra, combinatorics and geometry, with proofs in the written round.',links.fra);
    }
    if(code==='POFM'||code==='EMC')return proof(olympiad,
      '按法国高级组训练内容组卷，含代数、几何、组合和数论。',
      'Senior French training covers algebra, geometry, combinatorics and number theory.',links.fra);
    if(code==='MPfG')return rules('highschool',elementary+' LINEAR','数值短答，覆盖中学代数、数论、几何、组合、概率及基本矩阵运算，不考微积分。','Numerical answers in school algebra, number theory, geometry, combinatorics, probability and elementary matrix calculations. No calculus.','https://mathprize.atfoundation.org/experience/faq');
    if(code==='MPfGO')return proof(olympiad,'四道证明题，题型与思路参照往届 Math Prize Olympiad。','Four full proofs drawn from the Math Prize Olympiad syllabus.','https://mathprize.atfoundation.org/resources');
    if(code==='COMC')return rules(quick?'highschool':'elementaryOlympiad',quick?schoolMath:elementary,
      quick?'加拿大公开赛前两部分按高中数学短答组卷。':'加拿大公开赛 C 组要求给出完整推理，允许初等竞赛方法。',
      quick?'COMC Sections A and B use school mathematics with short answers.':'COMC Section C requires complete reasoning and allows elementary olympiad methods.',links.comc);
    if(code==='CanMO')return proof(olympiad,'加拿大数学奥林匹克用五道初等竞赛证明题，独立于中国冬令营。',
      'The Canadian Mathematical Olympiad uses five elementary olympiad proof problems.',links.canmo);
    if(code==='OBM'||code==='Jacob Palis Junior'){
      const d=z.division;
      const zh=['','一级（六、七年级）侧重算术、整除、基础计数和几何推理。','二级（八、九年级）可用初中代数、数论、组合和几何。','三级（高中）可涉及多项式、复数、函数方程、数论、组合和几何。'][d];
      const en=['','Level 1 (Grades 6–7) covers arithmetic, divisibility, counting and geometric reasoning.','Level 2 (Grades 8–9) includes junior algebra, number theory, combinatorics and geometry.','Level 3 (high school) can include polynomials, complex numbers, functional equations, number theory, combinatorics and geometry.'][d];
      // Level 3 includes a genuine function-equation choice problem (2026 Q13).
      // Keep that allowance local rather than widening other national qualifiers.
      const tags=d===1?foundation+' EQ EUCLID SOLID TRANS PROB NT MOD COMB GAME INV':
        d===2?junior:elementary;
      return rules(quick?(d===3?'highschool':'junior'):'elementaryOlympiad',tags,
        zh+(quick?'五选一，按本级历年选择题估计难度。':'须写完整证明，按本级题位抽取，不用大学组试题。'),
        en+(quick?' Choose one of five answers. Difficulty is estimated from past multiple-choice papers at this level.':' Give full proofs. Slots use this division and exclude university problems.'),
        quick?'https://competicoes.obm.org.br/regulamento_cjp/':links.bra);
    }
    if(code==='RuMO')return rules(quick?'highschool':'elementaryOlympiad',quick?junior:elementary,
      quick?'全俄校级、市级侧重数值、构造和初等组合。':'全俄地区赛和决赛按年级取代数、几何、数论与组合证明题。',
      quick?'Russian school and city contests emphasise numerical reasoning, constructions and elementary counting.':'Russian regional and final rounds use grade-specific proofs in algebra, geometry, number theory and combinatorics.',links.rus);
    if(code==='KMO')return rules(quick?'highschool':'elementaryOlympiad',quick?schoolMath:olympiad,
      quick?'韩国高中组一试用代数、几何、数论和计数短答题。':'韩国高中组二试与最终试考四科证明，模拟卷不要求微积分。',
      quick?'KMO senior preliminaries use short questions in algebra, geometry, number theory and counting.':'Korean senior written rounds use proofs in the four olympiad subjects without requiring calculus.',links.kor);
    if(code==='MAOL'||code==='SAMO'||code==='IrMO'||code==='HK_IMOP') {
      const early=quick||z.key.endsWith('/school');
      return rules(early?'highschool':'elementaryOlympiad',early?schoolMath:elementary,
        early?'本轮以中学代数、几何、整除、数列和计数为主。':'决赛采用代数、几何、初等数论和组合证明。',
        early?'This round emphasises school algebra, geometry, divisibility, sequences and counting.':'The final uses proofs in algebra, geometry, elementary number theory and combinatorics.',
        ({MAOL:links.fin,SAMO:links.zaf,IrMO:links.irl,HK_IMOP:links.hkg})[code]);
    }
    if(['IMO','EGMO','RMM','Balkan','APMO','NMC'].includes(code))return proof(olympiad,
      '国际赛选取代数、平面几何、初等数论和组合证明，不以微积分、矩阵或抽象代数为前提。',
      'International papers use algebra, plane geometry, elementary number theory and combinatorics without requiring calculus, matrices or abstract algebra.',
      ({IMO:links.imo,EGMO:links.egmo,RMM:links.rmm})[code]||'');
    const source=({'AMO':links.aus,'NZMO':links.nzl,'HKG TST':links.hkg,'CHKMO':links.hkg,
      'Romania IMO TST':links.onm,'India TST':links.ind,'Japan TST':links.jmo})[code]||'';
    if(quick)return rules('highschool',schoolMath,'短答题采用中学代数、图形、整数与计数，排除大学课程。',
      'Short answers use school algebra, geometry, integers and counting, with no university courses assumed.',source);
    return proof(olympiad,'本轮选拔按国际奥赛四科组卷，要求写出完整证明，不引入大学基础课。',
      'This selection round requires complete proofs in the four olympiad subjects without university prerequisites.',source);
  }
  // Years present in the 2022–26 calibration inputs. Each digit denotes
  // 2020 + digit. Arrays are indexed by original slot; zero is the round.
  // A scalar applies to every slot; a missing group normally spans all five
  // years. Never infer the individual years of a partial aggregate.
  const sampleYears={
    'c:ONM/county11':35,
    'c:ONM/final11':2,
    'c:ONM/final12':6,
    'p:AMO':2345,
    'p:CGMO':[23456,23456,23456,23456,23456,23456,23456,23456,2346],
    'p:CHKMO':2345,
    'p:CNMO':3,
    'p:COMC':6,
    'p:CSMO/1':[456,45,4,45,45,45,456,4,4],
    'p:CSMO/2':[45,45,45,45,4,5,45,4,45],
    'p:CWMO':3456,
    'p:EMC/senior':2345,
    'p:HKG TST/1':[234,234,23,23,234,234,234],
    'p:HKG TST/2':[234,23,234,234,234],
    'p:HKG TST/3':[23,23,23,23,2],
    'p:INMO':3456,
    'p:India EGMO TST':[234,24,34,24,34,24,34],
    'p:India TST':[3456,3456,456,3456,3456,3456,3456,3456,356,3456,3456,356,456],
    'p:IrMO':[23456,23456,23456,2456,23456,356,23456,23456,23456,256,23456],
    'p:Iran TST':[2345,2345,235,2345,2345,345,2345,2345,2345,2345,2345,345,2345],
    'p:IrnMO/A':[234,2,234,234],
    'p:IrnMO/C':[234,234,234,24],
    'p:IrnMO/G':[234,234,24,234],
    'p:IrnMO/N':[234,234,24,2],
    'p:IrnMO/mix':234,
    'p:IrnMO/second':[234,4,234,23,234,234,234],
    'p:KMO/high':[23456,23456,23456,23456,23456,23456,3456,23456,23456],
    'p:MAOL/final':5,
    'p:NZMO/1':[23456,23456,23456,23456,23456,23456,23456,23456,23456,6],
    'p:OBM/1':[2345,3,0,5,23,4],
    'p:ONM/county10':[35,35,35,35,3],
    'p:ONM/county12':3,
    'p:ONM/county9':35,
    'p:ONM/final11':4,
    'p:ONM/final12':3,
    'p:ONM/final9':[23456,23456,3456,3456,3456],
    'p:POFM/1':[2345,25,2345,2345],
    'p:POFM/11':34,
    'p:POFM/2':2345,
    'p:POFM/3':2,
    'p:POFM/4':[345,34,345,345],
    'p:POFM/5':[2345,35,2345,2345],
    'p:RMM':3456,
    'p:RMO':3456,
    'p:Romania EGMO TST':2,
    'p:Romania IMO TST/1':[23456,23,34,2456,23456,23],
    'p:Romania IMO TST/2':[235,235,25,23,235,235],
    'p:Romania IMO TST/3':5,
    'p:Romania IMO TST/4':[35,5,0,3],
    'p:RuMO/regional10':[23456,356,2456,23456,235,23456,2456,23456,3456,23456,3456],
    'p:RuMO/regional11':[23456,35,3456,2,2346,23456,46,23456,3456,2356,3456],
    'p:SAMO':[234,34,234,234,234,234,234],
    'p:SMO/open':[345,345,34,345,345,345],
    'p:Singapore TST':2,
    'p:USA TST':3456,
    'p:VMO':[23456,0,23456,23456,23456,23456,23456,2346],
    'p:Vietnam TST':[23456,23456,23456,23456,23456,2346,23456],
    'q:AU_AMC':2345,
    'q:CML_REG/云南':6,
    'q:CML_REG/内蒙古':3456,
    'q:CML_REG/北京':3456,
    'q:CML_REG/山东':[23456,23456,23456,23456,23456,23456,23456,23456,23456,234,234],
    'q:CML_REG/广东':456,
    'q:CML_REG/新疆':[23456,23456,23456,2456,23456,23456,23456,23456,2356],
    'q:CML_REG/江苏':456,
    'q:CML_REG/浙江':[23456,23456,23456,23456,23456,23456,23456,23456,23456,2345,2345,345,345],
    'q:CML_REG/湖北':6,
    'q:CML_REG/湖南':6,
    'q:CML_REG/贵州':[23456,23456,23456,23456,23456,23456,23456,23456,23456,2456,456],
    'q:HK_IMOP':[2345,2345,2345,2345,2345,2345,2345,2345,2345,2345,2345,2345,2345,2345,2345,2345,2345,2345,345,2345,2345],
    'q:SMO':[23456,23456,23456,23456,23456,23456,23456,23456,23456,23456,23456,23456,23456,23456,23456,23456,23456,23456,23456,23456,2456,23456,23456,23456,23456,23456],
    'q:Jacob Palis Junior/3':[23456,23456,23456,23456,23456,23456,23456,23456,23456,23456,23456,3456,3456,3456,3456,3456],
    'q:Jacob Palis Junior':[23456,23456,23456,23456,23456,23456,23456,23456,23456,23456,23456,3456,3456,3456,3456,3456],
    'q:IOQM':[23456,23456,23456,23456,23456,23456,23456,23456,23456,3456,23456,3456,3456,3456,3456,3456,3456,3456,3456,3456,3456,23456,23456,3456,345,3456,3456,3456,3456,3456,3456],
  };
  function reference(config,e,p,i) {
    const z=resolve(config,e,p,i);
    if(z.school||e.revisit)return null;
    const {key,at,data,quality,dates:sampled}=basis(z,e),[target,years,subjects]=data;
    const positions=at<0?[-at-1,-at+1].filter(n=>n>0&&CALIBRATION[key][n]):at?[at]:[];
    const row=sampleYears[key],aggregate=/^q:Jacob Palis Junior\/[12]$/.test(key);
    const digits=n=>String(Array.isArray(row)?row[n]:row??23456);
    const covered=new Set((at<0?positions.map(digits).join(''):digits(at)).split(''));
    const dates=sampled??(key==='p:MPfGO'?[2019,2022,2023,2024,2025]:[2022,2023,2024,2025,2026].filter(y=>covered.has(String(y-2020))));
    const mixed={'q:AMC10':[0,1,3,24],'q:AMC12':[0,1],'q:CML_REG/吉林':[0,11],'q:CML_REG/山东':[0,7]};
    const scale=!z.quick?'stars':mixed[key]?.includes(at)?'mixed':
      /^q:(AIME|AMC8|AMC10|AMC12)$/.test(key)?'rating':'estimate';
    return {code:z.code,slot:z.slot,kind:z.kind,key,at,quality,positions,scale,aggregate,
      target,years,n:subjects.length,dates:dates.length===years?dates:[]};
  }
  return {profile,scope,reference};
})();
function seatProfile(config,e,paperIndex,questionIndex) {
  return seatEngine.profile(config,e,paperIndex,questionIndex);
}
function scopeFor(config,e,paperIndex,questionIndex) {
  return seatEngine.scope(config,e,paperIndex,questionIndex);
}
