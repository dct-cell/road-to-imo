// 每个题包另有一份题卡（problems/cards）：改写过的题在里面。几张大表也按题包拆开放在一起（见 build.mjs），用到哪包才取哪包。
const CardFile=(()=>{
 const cache=new Map();
 function open(ix){
  if(cache.has(ix))return cache.get(ix);
  const b=ix==null?null:Files.cards(ix);
  let v=b?JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(fflate.gunzipSync(b))):{};
  if(Array.isArray(v))v={study:v};
  cache.set(ix,v);if(cache.size>12)cache.delete(cache.keys().next().value);
  return v
 }
 return {study:ix=>open(ix).study||null,table:(name,id)=>open(registry.get(id)?.b)[name]?.[id]}
})();
