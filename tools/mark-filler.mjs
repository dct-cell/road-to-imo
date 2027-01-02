// 找出机器凑数的题，写成 src/data/filler.js。换了题包才需要重跑：node tools/mark-filler.mjs
// 判据一：至少三分之一的步骤是下面几种写法。
// 判据二：至少一半的步骤是通用问答，也就是去掉公式和数字后，同一句问话出现在 15 道以上的题里，和这道题没有关系。
import fs from 'node:fs';import zlib from 'node:zlib';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),dir=path.join(root,'problems/packs');
const src=fs.readFileSync(path.join(root,'src/data/catalog.js'),'utf8');
const packed=src.match(/const CATALOG=readInlineTable\("([^"]+)"\)/)[1];
const catalog=JSON.parse(zlib.gunzipSync(Buffer.from(packed,'base64')));
const filler=s=>/任选一处正确补全|选择一项正确的修改/.test(s.ask)||s.options?.some(o=>/应排除这一项/.test(o))||
 s.options?.length>1&&s.options.length<40&&s.options.filter(o=>/≠|\\ne(?![a-z])/.test(o)).length*3>=s.options.length;
// 「选出最后的结果」「哪条推断成立」这类问句，内容都在选项里，不算通用问答。
const carried=/最后的结果|原题的答案|符合题意|你的答案|结果相同|所求的结果|依次输入|哪一步可以成立|推断|推理|论证|依据|推导|保留|填空|答案|结论|列式|哪一项成立|哪一步/;
const mask=s=>s.replace(/\$[^$]*\$/g,'□').replace(/\d+/g,'#'),seen=new Map();
const flags=Buffer.alloc(Math.ceil(catalog.length/8)),count={};
const packs=fs.readdirSync(dir).sort().map(f=>JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(dir,f)))));
const stepsOf=c=>c.zh.routes.flatMap(r=>r.steps).filter(s=>!s.method);
for(const p of packs)for(const c of p)for(const a of new Set(stepsOf(c).map(s=>mask(s.ask))))seen.set(a,(seen.get(a)||0)+1);
const stock=s=>{if(s.order)return false;const a=mask(s.ask);return seen.get(a)>=15&&!carried.test(a)};
catalog.forEach((m,i)=>{
 const card=packs[m.b][m.j];if(card?.id!==m.id)throw Error('题包和目录对不上 '+m.id);
 const steps=stepsOf(card),bad=steps.filter(filler).length;
 const c=count[m.group]??=[0,0];c[1]++;
 if(steps.length&&(bad*3>=steps.length||steps.filter(stock).length*2>=steps.length)){flags[i>>3]|=1<<(i&7);c[0]++}
});
fs.writeFileSync(path.join(root,'src/data/filler.js'),`// 由 tools/mark-filler.mjs 生成：按 CATALOG 顺序，每题一位，1 表示凑数步骤较多。\nconst FILLER_BITS=atob("${flags.toString('base64')}");\n`);
console.log(count);
