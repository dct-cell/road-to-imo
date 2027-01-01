// 精选题（problems/curated/*.json，由 build.mjs 打成一个题包）接在原目录后面，旧题编号不变。
// filler 标记凑数步骤多的题，日常练习尽量不出。checked 标记逐题通读过的题，优先出。
CATALOG.forEach((x,i)=>{const has=s=>s.charCodeAt(i>>3)>>(i&7)&1;if(has(FILLER_BITS))x.filler=true;if(has(CHECKED_BITS))x.checked=true});
CATALOG.push(...CURATED);
INFO.total+=CURATED.length;
for(const x of CURATED)INFO.categories[x.group]++;
// 还没做过的精选题
const freshCurated=(list,history)=>list.filter(x=>x.curated&&!history.has(x.id)&&!localDeck().has(x.id));
