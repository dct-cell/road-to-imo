// 对手：开局的新同桌。两人考同一张卷子，交卷后揭晓谁高。只是个伴，不影响你的晋级线。
// 分数由比赛种子和两人的胜负差决定，重读存档不会变。
// 记在 p.stats 里：rivalUp 你赢几次，rivalDown 你输几次，rivalOut 对手哪一届已经止步，rivalTeam 对手进了国家队。
const Rival=(()=>{
 const get=(p,k)=>p?.stats?.[k]||0,name=p=>L(p.rival),girl=p=>LOCALES[p.id].girls.some(x=>x.en===p.rival?.en);
 // 有单独关口的比赛：没过线，这一届后面的主赛就见不到了。
 const gate=e=>!e.practice&&!e.direct&&e.line>0&&!['score','invite','girls','egmo'].includes(e.side)&&!WorldStage.special(e);
 function plays(p,e){
  if(!p||p.lab||!e||e.drill||!e.papers?.length||!p.rival)return false;
  if(WorldStage.world(e))return !!get(p,'rivalTeam');
  if(e.side==='egmo'||(e.side==='girls'||WorldStage.special(e)||Cast.girlsEvent(e))&&!girl(p))return false;
  return !!e.practice||get(p,'rivalOut')!==e.coh
 }
 // 这一场大概能拿百分之几。你赢得多，对手就练得更狠。
 function aim(p,e){
  const r=seedRand((e.seed^0x2f6b31)|0),line=e.line||(e.practice?58:54),lead=get(p,'rivalUp')-get(p,'rivalDown');
  return Math.round(clamp(line+6+clamp(lead*4,-12,24)+(r()+r())*16-16,12,97))
 }
 // 把总分摊到每道题上：前面的题更容易拿到，填空只有对和错，证明题可以拿部分分。
 function sheet(ex,level){
  const r=seedRand((ex.event.seed^0x51c7a9)|0);let left=level/100*ex.max;
  const papers=ex.papers.map(b=>b.qs.map(()=>0));
  const order=ex.papers.flatMap((b,i)=>b.qs.map((q,j)=>({i,j,q,k:j/b.qs.length+r()*.55}))).sort((a,b)=>a.k-b.k);
  for(const {i,j,q} of order){
   const n=q.points,unit=n>=40?10:n>=20?n===21?3:5:1,got=left>=n?n:quickKind(q.kind)?left>=n/2?n:0:Math.max(0,Math.floor(left/unit)*unit);
   papers[i][j]=got;left-=got
  }
  const score=dec(sum(papers.flat()));
  return {papers,score,pct:100*score/ex.max}
 }
 // 考完最后一卷时用：outcome 排名单、settle 记胜负，都从这里取同一个数。
 const result=(p,ex)=>plays(p,ex.event)?sheet(ex,aim(p,ex.event)):null;
 function settle(p,ex){
  const e=ex.event,x=result(p,ex);if(!x)return;
  ex.result.rival=aim(p,e);
  const s=p.stats??={};
  if(x.score<ex.score)s.rivalUp=get(p,'rivalUp')+1;else if(x.score>ex.score)s.rivalDown=get(p,'rivalDown')+1;
  if(gate(e)){
   const through=x.pct+1e-7>=e.line;
   if(!through)s.rivalOut=e.coh;
   if(e.final)s.rivalTeam=+through
  }
 }
 const shown=ex=>ex?.result?.rival==null?null:sheet(ex,ex.result.rival);
 // 考完说的一句。先看两个人的去向，再看谁高。
 function line(p,ex){
  const x=shown(ex),e=ex.event;if(!x)return '';
  const mine=!!ex.result.pass,his=x.pct+1e-7>=e.line,world=WorldStage.world(e);
  const kind=world?'imo':gate(e)&&mine!==his?mine?'youOnly':'rivalOnly':gate(e)&&mine&&e.final?'team':gate(e)&&!mine?'bothOut':x.score<ex.score?'up':x.score>ex.score?'down':'tie';
  const pool=RIVAL_LINES[kind];return phrase(pair(...pool[Math.abs(e.seed)%pool.length]),p)
 }
 const tally=p=>({up:get(p,'rivalUp'),down:get(p,'rivalDown')});
 return {plays,aim,sheet,result,settle,shown,line,tally,name}
})();
