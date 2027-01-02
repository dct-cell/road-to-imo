// 手写的题（problems/ 下的 curated、imo、quests，由 build.mjs 打包）接在原目录后面，旧题编号不变。
// filler 标记凑数步骤多的题，日常练习尽量不出。checked 标记逐题通读过的题，优先出。rev 标记换过步骤的题。
const revisedBits=REVISED.map(([,b])=>atob(b));
CATALOG.forEach((x,i)=>{const has=s=>s.charCodeAt(i>>3)>>(i&7)&1;if(has(FILLER_BITS))x.filler=true;if(has(CHECKED_BITS))x.checked=true;if(has(SYNTHETIC_BITS))x.synthetic=true;revisedBits.forEach((b,w)=>{if(has(b))x.rev=w+1})});
CATALOG.push(...CURATED);
INFO.total+=CURATED.length;
for(const x of CURATED)INFO.categories[x.group]++;
// 还没做过的精选题。历届 IMO 和委托里的题（hall）留给各自的玩法。
const freshCurated=(list,history)=>list.filter(x=>x.curated&&!x.hall&&!history.has(x.id)&&!localDeck().has(x.id));
