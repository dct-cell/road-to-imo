// 从题卡检查台账里取出「逐题通读过」的题，写成 src/data/checked.js。台账太大，不放进仓库。
// 用法：node tools/mark-checked.mjs 台账.html
import fs from 'node:fs';import zlib from 'node:zlib';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),page=fs.readFileSync(process.argv[2],'utf8');
const mark='id="records">',from=page.indexOf(mark)+mark.length,book=JSON.parse(page.slice(from,page.indexOf('</script>',from)));
const catalog=JSON.parse(zlib.gunzipSync(Buffer.from(fs.readFileSync(path.join(root,'src/data/catalog.js'),'utf8').match(/const CATALOG=readInlineTable\("([^"]+)"\)/)[1],'base64')));
if(!fs.readFileSync(path.join(root,'src/data/catalog.js'),'utf8').includes(book.proofKey))throw Error('台账和项目里的题卡不是同一版');
if(book.all.length!==catalog.length||catalog.some((m,i)=>m.id!==book.all[i][1]))throw Error('台账和目录的题对不上');
if(book.after.some(Boolean))throw Error('台账里还有没改完的问题');
const bits=Buffer.alloc(Math.ceil(catalog.length/8));let n=0;
book.all.forEach((r,i)=>{if(r[12]===1){bits[i>>3]|=1<<(i&7);n++}});
fs.writeFileSync(path.join(root,'src/data/checked.js'),`// 由 tools/mark-checked.mjs 生成：按 CATALOG 顺序，每题一位，1 表示逐题通读过。\nconst CHECKED_BITS=atob("${bits.toString('base64')}");\n`);
console.log(`${catalog.length} 题全部对得上，其中 ${n} 题逐题通读过`);
