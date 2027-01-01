// Dialogue only. HomeCourt owns eligibility, and the settled exam owns the score.
const HomeLines=(()=>{
  'use strict';
  const say=(place,zh,en)=>({speaker:'hero',place,line:{zh,en}});
  const official=(p,e)=>!!(p&&!p.lab&&p.id==='CHN'&&e?.n==='CMO 冬令营'&&
    !e.practice&&!e.drill&&!e.revisit&&!e.side&&!e.direct&&!e.final&&
    e.status!=='skipped'&&e.status!=='notInvited'&&typeof HomeCourt!=='undefined'&&HomeCourt.eligible(p,e));
  const same=(a,b)=>a===b||!!a&&a.n===b.n&&['coh','when','order','openGrade','seed'].every(k=>a[k]===b[k]);

  function before(p,e){
    if(p?.phase!=='event'||!official(p,e))return null;
    return say('hall',
      '今年 CMO 在广东，轮到我打主场了！两天合计最多能多拿 6 分。小绿虫，替我看好包里的锦鲤书签。',
      'The CMO’s in Guangdong! That’s up to 6 extra points over two days on home turf. Watch my koi bookmark for me, little caterpillar.');
  }

  function after(p,e){
    if(p?.phase!=='report'||!e)return null;
    const x=p.ex;
    if(!x||!same(x.event,e)||!Array.isArray(x.papers)||!x.papers.length||
       x.pi!==x.papers.length-1||!x.papers.every(b=>b?.closed===true)||!official(p,e))return null;
    const status=x.result?.status;
    if(status!=='next'&&status!=='cut')return null;
    // A report from an older build may have no bonus at all. Never invent one.
    const bonus=x.homeBonus,total=x.score,max=x.max;
    if(!Number.isFinite(bonus)||bonus<0||bonus>6||!Number.isFinite(total)||
       !Number.isFinite(max)||max<=0||total>max||total<bonus||bonus===0&&total<max)return null;
    const points=bonus===1?'1 point':bonus+' points';
    if(status==='cut')return say('quiet',
      `广东主场多拿了 ${bonus} 分，还是没进国家集训队。我把锦鲤书签夹在最想重做的那一题上了。`,
      `I picked up ${points} at home in Guangdong and still missed the national training squad. I’ve marked the problem I most want to try again with my koi bookmark.`);
    if(total===max){
      if(!bonus)return say('sunset',
        '我拿锦鲤书签遮住成绩，又挪开看了一遍。真是满分！主场优势连 1 分都加不进去了。',
        'I covered the score with my koi bookmark and peeked again. A perfect score! There wasn’t room for even one extra point at home.');
      if(bonus<6)return say('camp',
        `离满分只差 ${bonus} 分，广东主场刚好补齐了。我要在锦鲤书签背面写上“满分”两个字！`,
        `I was ${points} short of a perfect score. The home bonus in Guangdong made up the difference. I’m writing “Full marks!” on the back of my koi bookmark.`);
    }
    // CMO uses the unweighted percentage and the same tolerance as outcome().
    const line=e.line;
    if(Number.isFinite(line)&&line>0&&100*(total-bonus)/max+1e-7<line&&100*total/max+1e-7>=line){
      return say('hall',
        `我用锦鲤书签沿着名单一行行往下找。找到了！多亏广东主场这 ${bonus} 分，我够上了国家集训队的线。`,
        `I slid my koi bookmark down the list. There’s my name! ${bonus===1?'That extra point':'Those extra '+points} in Guangdong got me into the national training squad.`);
    }
    return say('camp',
      `在广东多拿了 ${bonus} 分，进国家集训队了！小绿虫，替我守好锦鲤书签，下回还带你去。`,
      `I earned ${points} extra here in Guangdong and made the national training squad! Keep an eye on that koi bookmark, little caterpillar. You’re coming along next time.`);
  }
  return Object.freeze({before,after});
})();
