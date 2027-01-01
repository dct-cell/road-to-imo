function chinaExtras(prov,grade,girl){
  // 年级按这个赛季九月开学时计算。地区集合只用来决定游戏中能收到哪些邀约。
  const events=[], sources=[], notes=[];
  const cite=(label,url)=>sources.push([label,url]);
  const offer=(m,n,papers,level,desc,extra={})=>
    events.push({m,n,papers,level,pass:0,side:'invite',sim:true,desc,...extra});
  const proofDays=()=>['240|4p15','240|4p15'];
  const schoolLeague=()=>['80|8q8 1p16 2p20','170|2p40 2p50'];
  const high=grade>=10&&grade<=12;
  const west=['四川','重庆','甘肃','云南','贵州','广西','内蒙古','宁夏','海南','江西','山西','新疆','陕西','青海','西藏'];
  const north=['山西','陕西','河北','黑龙江','吉林','辽宁','甘肃'];
  const south=['福建','江西','浙江','北京','上海','广东','江苏','山东','山西','河北','陕西','安徽','甘肃','四川','辽宁','吉林','黑龙江','湖北','重庆','河南'];
  const core=['福建','浙江','江西'].includes(prov);
  if(prov==='广东'){
    notes.push('广东赛区先看春季报名。2026 年要求当年 9 月在广东高中有学籍，5 月初赛获奖者可参加 9 月高联。');
    cite('广东省数学会 · 初赛办法','https://math.sysu.edu.cn/article/3877');
    cite('广东省数学会 · 高联资格','https://math.sysu.edu.cn/article/3897');
    if(high)offer(5,'广东赛区初赛',['160|10q8 2p20 2p40'],2,
      '按 2026 年 5 月 24 日的卷式。10 道填空后还有 4 道解答，最后两题各占 40 分。这里演练常规资格赛，未模拟其他资格途径，成绩单列。');
  }else if(prov==='安徽'){
    notes.push('安徽以芜湖为模拟场景。2025 年全市分到 174 个高联名额，再按校分配。不同学校的推荐人数差别很大。');
    cite('芜湖市教育局 · 各校名额和高联卷式','https://jyj.wuhu.gov.cn/xwzx/tzgg/8802757.html');
    if(high)offer(6,'芜湖校内推荐选拔',['80|8q8 1p16 2p20'],2,
      '2025 年芜湖各校须在 7 月 7 日前择优上报。游戏用一场高联一试模拟校内选拔，月份和卷式由游戏设定，不作为全省统一门槛。');
  }else if(prov==='天津'){
    notes.push('天津先从各区选拔。2026 年全市 16 区共有 653 名高中生参加高联，武清区占 62 人。');
    cite('天津英华实验学校 · 赛区选拔概况','https://www.tjyh2003.com/lanewdess/984.html');
    if(high)offer(6,'天津区级选拔演练',['80|8q8 1p16 2p20'],2,
      '用一张高联一试卷模拟区内竞争。月份和题型是游戏设定，区级选拔成绩在这里单列。');
  }else if(prov==='湖南'){
    notes.push('湖南赛区在高联复评后分别公布获奖和决赛名单。2025 年省队曾在湖南师大附中集训，拿到席位后要迅速适应长卷。');
    cite('湖南省数学学会 · 赛区公告','https://www.hnssxxh.org.cn/?cat=15');
    cite('湖南师大附中 · 省队集训','https://www.hnsdfz.org/xxbm/kjyjyzx/bmxw3/content_10145');
  }
  if(south.includes(prov)){
    notes.push(core?'闽浙赣三省共同发起东南赛。想随队参加，暑假前就要争取学校推荐。':prov+'有学校参与过东南赛交流。暑期能否随队，要看学校组队和推荐。');
    cite('东南赛 · 创办者谈分组和交流范围','https://www.fjdaily.com/app/content/2024-06/25/content_2620158.html');
    if(prov==='重庆') cite('央广网 · 重庆校队参赛记录','https://cq.cnr.cn/cqjy/2021jyyw/20210813/t20210813_525563410.shtml');
    else if(prov==='河南')cite('河南省实验中学 · 东南赛记录','https://www.hnssyzx.cn/sys-nd/124.html');
    else if(!core) cite('东南赛 · 历届参赛地区举例','https://www.sohu.com/a/928088336_121124034');
    if(high||(grade===9&&['浙江','上海','重庆'].includes(prov))){
      const group=grade===12?'高二组':'高一组';
      offer(7,'中国东南地区数学夏令营 · '+group,proofDays(),grade===12?4:3,
        '模拟学校组队邀请。'+(grade<11?'本局获低年级推荐，提前挑战高一组。':'按暑假前的年级分组。')+'两天各 4 题，每天 4 小时，总分 120 分。名次只在本组比较，不产生省队资格。');
      cite('东南赛 · 2026 年夏令营通知汇总','https://www.zizzs.com/gk/jingsai/219403.html');
      cite('合肥一中 · 东南赛题量和分值','https://www.hfyz.net/dyyd/dyzx/xwzl/292365.html');
      if(grade===9&&prov==='上海')cite('上海低年级选手参赛记录','https://m.sohu.com/a/920239622_120175571');
      if(grade===9&&prov==='浙江')cite('杭州校外组队选拔实例','https://www.sohu.com/a/1035858519_120705159');
    }
  }
  if(west.includes(prov)){
    const extended=prov==='青海'||prov==='西藏';
    notes.push(extended?prov+'按西部地区交流范围模拟邀请，当届实际组队未核实。':prov+'有西部赛参赛记录。代表队受邀后才可派出选手，两天八题很考验取舍。');
    cite('上海中学 · 西部赛参赛地区与卷式','https://www.shs.cn/info/1571/93851.htm');
    cite('云南师大 · 2025 年西部赛队伍','https://www.ynnu.edu.cn/info/1061/1188.htm');
    if(extended)cite('西部赛 · 历史地区范围参考','https://zh.wikipedia.org/wiki/中国西部数学邀请赛');
    if(high)offer(8,'中国西部数学邀请赛',proofDays(),4,
      '模拟受邀随队参赛，沿用 2024 年赛制。每天 4 道证明题，每题 15 分。第一天没有做出的题，第二天不能再补。成绩不计入高联。');
  }
  if(north.includes(prov)){
    notes.push(prov+'有北方赛组队先例。教练可推荐同学在 8 月试一遍高联节奏，考后还有时间补弱项。');
    cite('北方赛 · 七省参赛记录','https://www.slrbs.com/jiaoyu/jyzx/2013-08-12/113311.html');
    cite('北方赛 · 学校推荐及低年级条件','https://www.zizzs.com/c/202305/104087.html');
    if(grade>=9&&grade<=12){
      offer(8,'中国北方数学夏令营 · 联赛演练',schoolLeague(),3,
        '模拟学校推荐，按 2024 年北方赛的高联卷式演练。两场时间按 2025 年高联设置。先用短卷检查速度，再做四道证明，成绩单列。');
      cite('北方赛 · 2024 年卷式','https://www.gaokzx.com/gk/gaozhongjingsai/120374.html');
      cite('北方赛 · 2025 年夏令营','https://www.zizzs.com/gk/jingsai/205803.html');
    }
  }
  if(girl){
    notes.push(high?'中国女子数学奥林匹克由各地选拔组队，成绩居前者还有机会直接参加 CMO。':'留意当地女奥选拔。游戏从升入高一的暑假起模拟代表队邀请。');
    cite('人大附中 · 女奥与冬令营资格','https://www.rdfz.cn/info/3321/62401.htm');
    if(prov==='广东')cite('广东省数学会 · 女奥代表队选拔','https://math.sysu.edu.cn/article/3889');
    if(high){
      offer(8,'中国女子数学奥林匹克（CGMO）',proofDays(),4,
        '模拟入选代表队后参赛。两天各 4 道证明题，共 120 分。金牌前列有机会直通 CMO，游戏另设模拟直通线。未直通仍能参加高联。',{direct:'CMO'});
      cite('广州日报 · 2026 年女奥赛制','https://news.dayoo.com/gzrbrmt/202608/17/170639_54991762.htm');
    }
  }
  if(!high)notes.unshift('初中阶段先练证明，9 月高联资格按高中学籍和当地选拔办法另定。');
  return {events, intro:notes.join(''), sources};
}

