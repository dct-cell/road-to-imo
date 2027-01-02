// 几何题的解法名称，和「纯几何」筛选。哪些题有纯几何解法记在 src/data/synthetic.js。
const GeoStudy=(()=>{
 const available=m=>!!m?.synthetic;
 const names={euclid:['纯几何','Synthetic'],coordinates:['坐标法','Coordinates'],trig:['三角法','Trigonometry'],vector:['向量法','Vectors'],algebra:['代数法','Algebra'],analytic:['代数法','Algebraic'],complex:['复数法','Complex plane'],part:['局部观察','Partial step']};
 const label=method=>names[method]?.[+EN]||'';
 function prioritize(pool,card,ng){
   const preferred=v=>card.zh.routes[v.i]?.synthetic;
   const swap=(p,index)=>{const k=pool.findIndex(p);if(k!==-1&&k!==index)[pool[k],pool[index]]=[pool[index],pool[k]]};
   if(!pool.slice(0,ng).some(preferred))swap(preferred,0);
   if(ng>=2&&pool.slice(0,ng).every(preferred))swap(v=>!preferred(v),1)
 }
 return {available,prioritize,label}
})();
