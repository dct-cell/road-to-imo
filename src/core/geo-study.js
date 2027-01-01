// Classify the method from the actual steps on the card. A geometric
// sounding suggestion alone is insufficient to select the synthetic filter.
const GeoStudy=(()=>{
 const {map,hand}=EuclidBank,extra=id=>CardFile.table('euclid',id)||GeometricData.lessons[id];
 const authored=new Set(hand.concat(Object.keys(GeometricData.lessons),EuclidBank.ids));
 const outside=new Set(EuclidBank.omitted);
 const available=m=>!!m&&!outside.has(m.id)&&m.kind==='p'&&(authored.has(m.id)||map[m.id]?.includes('g')===true);
 
 const methods={g:'euclid',d:'coordinates',t:'trig',v:'vector',a:'algebra',c:'complex',p:'part',u:''};
 const names={euclid:['纯几何','Synthetic'],coordinates:['坐标法','Coordinates'],trig:['三角法','Trigonometry'],vector:['向量法','Vectors'],algebra:['代数法','Algebra'],analytic:['代数法','Algebraic'],complex:['复数法','Complex plane'],part:['局部观察','Partial step']};
 const label=method=>names[method]?.[+EN]||'';
 const identify=(id,r,i)=>r.synthetic?'euclid':methods[map[id]?.[i]]||'';
 const baseCues=/寻找同一条弦所对的角|配对的角，确定三角形|将已知的长度与角度分别标出|把目标和条件中的点联系起来|先选便于计算的坐标系|确定三角形的对应次序|用到的条件，再核对/;
 const alternatives={
   coordinates:[['构造坐标系，用点的坐标表示已知关系，再代入目标。','Choose axes and express the given relations in coordinates before testing the target.'],['把已知的长度或角转化成约束，求出有关点的坐标关系。','Use the given measurements to constrain the coordinates of the relevant points.']],
   vector:[['用向量表示构型，把目标改写成向量关系。','Represent the configuration by vectors and restate the goal in those terms.'],['先把同一起点的有向线段写成向量，再处理图中的关系。','Use position vectors from a common origin to compare the segments.']],


   trig:[['把要比较的几何量写成三角函数，保留角度范围。','Express the relevant quantities in trigonometric form, keeping track of angle ranges.'],['用已知角和边的关系消元，核对三角函数的符号。','Eliminate a variable using the given angles and lengths. Check the signs of the trigonometric functions.']],
   complex:[['用复数代表各点，先表达已知图形条件。','Assign complex numbers to the points and translate the givens.'],['在复平面上选取合适的基准，把构造步骤逐一写成等式。','Choose a convenient frame in the complex plane and express the construction in equations.']],
   algebra:[['先从几何条件中列出等量关系，再消去辅助量。','Translate the geometric conditions into equalities and eliminate auxiliary quantities.'],['把要比较的长度或面积分别表示，再整理成便于比较的式子。','Express the lengths or areas of interest and simplify the expressions to compare them.']],
   euclid:[['从已知构造中找出相同的角或相等的线段，比较对应的三角形。','Compare the triangles using equal angles or lengths from the construction.'],['从结论倒推需要证明的几何关系，再从图中寻找依据。','Work back from the target relation and look for a geometric justification.']]
 };
 const choose=(m,rec,v,n)=>{
   const r=rec.zh.routes[v.i],tech=v.tech||identify(m.id,r,v.i);
   if(!tech)return v;
   const other={...v,tech};
   if(!baseCues.test(v.zh))return other;
   if(tech==='euclid'&&!v.zh.includes('坐标系'))return other;
   const text=alternatives[tech]?.[n%2];
   if(!text)return other;
   let lead=v.zh.match(/\$([A-Z](?:_\{?\d\}?)?[A-Z]{1,3})\$/)?.[0];
   if(!lead||!rec.zh.text.includes(lead.slice(1,-1))||!rec.en.text.includes(lead.slice(1,-1)))lead='';


   other.zh=(lead?'从 '+lead+' 入手。':'')+text[0];
   other.en=(lead?'Start with '+lead+'. ':'')+text[1];
   return other
 };
 function merge(m,rec){
   if(!rec?.open?.valid?.length||m.kind!=='p')return rec;
   const added=extra(m.id);
   if(!added&&!map[m.id]&&!authored.has(m.id))return rec;
   const valid=[],dead=[],seen=new Set();
   const append=(dst,v)=>{
      if(seen.has(v.zh)||seen.has(v.en))return;
      seen.add(v.zh);seen.add(v.en);dst.push(v);
   };
   const start=added?.zh.routes.length||0;
   const routes=[],link=new Map();
   // A new synthetic route goes first, with instructions and proof of its own.
   // An older solution is kept as an alternative only when it is self-contained.
   if(added){
      for(const v of added.open.valid)append(valid,{...v,tech:'euclid'});
      for(const v of added.open.dead)append(dead,{...v,tech:'euclid'});
   }
   const indexed=map[m.id];
   const good=rec.open.valid.filter(v=>indexed?.[v.i]!=='p');
   const handles=new Map();
   for(const v of good.length?good:rec.open.valid){
     const r=rec.zh.routes[v.i],tech=v.tech||identify(m.id,r,v.i);
     if(added&&(!tech||tech==='euclid'||r.steps.length<2))continue;
     if(!link.has(v.i)){
       link.set(v.i,start+routes.length);routes.push(v.i)
     }
     const n=handles.get(tech)||0;handles.set(tech,n+1);
     let item=choose(m,rec,v,n);
     if(!added&&tech==='part')item=v;
     append(valid,{...item,i:link.get(v.i)});
   }
   if(!added&&routes.length===0)return rec;
   for(const v of rec.open.dead){
      if(!link.has(v.i)&&!valid.length)continue;
      const i=link.get(v.i)??valid[0].i;
      const key=identify(m.id,rec.zh.routes[v.i],v.i);


      const marker=/坐标|横轴|纵轴/.test(v.zh)?'coordinates':/复数|复平面/.test(v.zh)?'complex':/三角函数|正弦|余弦/.test(v.zh)?'trig':/向量|点积/.test(v.zh)?'vector':/圆周角|全等|相似|垂直|共圆|平分线|平行|勾股|从图|用图/.test(v.zh)?'euclid':'';
      append(dead,{...v,i,tech:v.tech||marker||(key==='part'?'':key)})
   }
   if(!valid.length||!dead.length)return rec;
   if(!valid.some(v=>v.tech==='euclid'))for(const v of valid.concat(dead))delete v.tech;
   const next={...rec,open:{...rec.open,valid,dead}};
   if(added)next.open.origin='curated';
   for(let lang of ['zh','en']){
      const proof=EuclidBank.reading[m.id]?.[lang];
      const extra=added?.[lang]||(proof?{derivation:proof}:null);
      next[lang]={...rec[lang],...extra,routes:[...(extra?.routes||[]),...routes.map(i=>{
         const r=rec[lang].routes[i],tech=identify(m.id,r,i);
         return tech==='euclid'?{...r,synthetic:true}:r
      })]}
   }
   // Clarify the convention for internal points without altering the source or an issued exam.
   if(m.id==='5d7d4b63e28c8d35a6'){
     next.zh.text+='\n\n本题约定 $P,Q$ 都在线段 $BC$ 的内部，不含端点。';
     next.en.text+='\n\nHere $P$ and $Q$ both lie strictly between $B$ and $C$.'
   }
   if(available(m)){
      for(const lang of ['zh','en']){
         const text=next[lang],prior=rec[lang];
         text.hasSyntheticProof=true;
         if(added&&routes.length&&prior.derivation&&prior.derivation!==text.derivation&&routes.includes(0))text.otherProof=prior.derivation
      }
   }
   return next
 }
 function prioritize(pool,card,ng){
   const preferred=v=>card.zh.routes[v.i]?.synthetic;
   const swap=(p,index)=>{const k=pool.findIndex(p);if(k!==-1&&k!==index)[pool[k],pool[index]]=[pool[index],pool[k]]};
   if(!pool.slice(0,ng).some(preferred))swap(preferred,0);
   if(ng>=2&&pool.slice(0,ng).every(preferred))swap(v=>!preferred(v),1)
 }
 return {merge,available,prioritize,label}
})();
