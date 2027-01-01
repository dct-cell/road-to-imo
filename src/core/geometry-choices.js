// New deals prefer verified synthetic approaches. Saved choices are unchanged.
const GeometryChoices=(()=>{
 const shell=GeometricData;
 const formal=x=>x.id==='8da5385d0131a94eea'||!!shell.lessons[x.id];
 const analytic=/坐标|向量|点积|数量积|复数|复平面|为原点|行列式|三角函数|正弦定理|余弦定理|\\(?:cos|sin|tan|vec)\b|coordinate|vector|determinant|complex plane|law of cosines|law of sines|trigonomet/iu;
 function guided(a,card,i){
   if(card.zh.routes[i]?.synthetic)return true;
   if(!shell.hints[a.id]?.includes(i))return false;
   const r=card.zh.routes[i];
   return r&&r.steps.length>=2&&!r.steps.some(s=>analytic.test([s.ask,s.why,s.setup].join(' ')))
 }
 function merge(m,rec){
   const more=shell.lessons[m.id];
   if(!more||!rec.open?.valid?.length)return rec;
   const z=more.zh.routes.length,open={origin:'curated'};
   const keep=[],survive=[];

   for(const v of rec.open.valid){
      if(keep.includes(v.i))continue;
      const r=rec.zh.routes[v.i];if(!r?.steps.length)continue;
      const lead=analytic.test(v.zh)||analytic.test(v.en);
      if(!lead&&!r.steps.some(s=>analytic.test([s.setup,s.why,s.ask].join(' '))))continue;
      const summary=lead?{zh:v.zh,en:v.en}:{zh:'用代数关系表示图中的点和直线，再核对几何条件。',en:'Express the configuration algebraically and check the geometric constraints.'};
      if(survive.some(x=>x.zh===summary.zh))continue;
      keep.push(v.i);
      survive.push({...v,...summary,tech:'analytic',i:z+survive.length});
   }
   open.valid=[...more.open.valid,...survive];
   open.dead=[...more.open.dead];
   for(const g of rec.open.dead){
      if(open.dead.length>=5)break;
      if(open.valid.concat(open.dead).some(x=>x.zh===g.zh||x.en===g.en))continue;
      const index=keep.indexOf(g.i);
      if(index===-1)continue;
      open.dead.push({...g,i:z+index,tech:analytic.test(g.zh)?'analytic':'euclid'})
   }
   const merged={...rec,open};
   for(const l of ['zh','en'])merged[l]={...rec[l],...more[l],routes:[...more[l].routes,...keep.map(i=>rec[l].routes[i])]};
   return merged
 }
 return {merge,guided,formal,likely:x=>formal(x)||!!shell.hints[x.id]}
})();
