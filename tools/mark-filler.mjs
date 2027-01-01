// 找出机器凑数的题，写成 src/data/filler.js。换了题包或题卡才需要重跑：node tools/mark-filler.mjs
// 有重写的题卡（problems/cards）就看题卡，没有就看题包。
// 判据：至少三分之一的步骤是下面几种写法。
import fs from 'node:fs';import zlib from 'node:zlib';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),dir=path.join(root,'problems/packs');
const src=fs.readFileSync(path.join(root,'src/data/catalog.js'),'utf8');
const packed=src.match(/const CATALOG=readInlineTable\("([^"]+)"\)/)[1];
const catalog=JSON.parse(zlib.gunzipSync(Buffer.from(packed,'base64')));
const filler=s=>/任选一处正确补全|选择一项正确的修改/.test(s.ask)||s.options?.some(o=>/应排除这一项/.test(o))||
 s.options?.length>1&&s.options.length<40&&s.options.filter(o=>/≠|\\ne(?![a-z])/.test(o)).length*3>=s.options.length;
const flags=Buffer.alloc(Math.ceil(catalog.length/8)),count={};
const packs=fs.readdirSync(dir).sort().map(f=>JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(dir,f)))));
const cards=packs.map((_,i)=>{const f=path.join(root,'problems/cards',String(i).padStart(4,'0')+'.json.gz');return fs.existsSync(f)?JSON.parse(zlib.gunzipSync(fs.readFileSync(f))):[]});
catalog.forEach((m,i)=>{
 const card=cards[m.b][m.j];if(card&&card.id!==m.id)throw Error('题卡对不上 '+m.id);
 const steps=(card?.zh?.routes||packs[m.b][m.j].zh.routes).flatMap(r=>r.steps).filter(s=>!s.method),bad=steps.filter(filler).length;
 const c=count[m.group]??=[0,0];c[1]++;
 if(steps.length&&bad*3>=steps.length){flags[i>>3]|=1<<(i&7);c[0]++}
});
fs.writeFileSync(path.join(root,'src/data/filler.js'),`// 由 tools/mark-filler.mjs 生成：按 CATALOG 顺序，每题一位，1 表示凑数步骤较多。\nconst FILLER_BITS=atob("${flags.toString('base64')}");\n`);
console.log(count);
