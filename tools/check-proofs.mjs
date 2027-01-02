// 检查「排证明」「找错」的题（problems/proofs/*.jsonl）：node tools/check-proofs.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),box=vm.createContext({console:{warn(){}}});
vm.runInContext(fs.readFileSync(path.join(root,'src/lib/katex.min.js'),'utf8'),box);
let bad=0;const say=(id,x)=>{bad++;console.log(`✗ ${id}：${x}`)};
const plain=s=>s.replace(/\\[a-zA-Z]+|[{}$\s]/g,'');
function pair(id,at,x){
  if(!Array.isArray(x)||x.length!==2||x.some(s=>typeof s!=='string'||!s.trim()))return say(id,at+' 要写成 [中文, 英文]');
  for(const [l,s] of x.entries()){
    if((s.match(/\$/g)||[]).length%2)say(id,at+' 的 $ 不成对');
    for(const m of s.matchAll(/\$+([^$]+)\$+/g))try{box.katex.renderToString(m[1],{throwOnError:true})}catch(e){say(id,`${at} 公式有错：${m[1]}`)}
    if(l===1&&/[\u3400-\u9fff]/.test(s))say(id,at+' 英文里有汉字');
    if(/——|—/.test(s))say(id,at+' 有破折号')
  }
  const f=s=>[...s.matchAll(/\$+([^$]+)\$+/g)].map(m=>m[1].replace(/\\text\{[^}]*\}|\s/g,'')).sort().join('|');
  if(f(x[0])!==f(x[1])&&at!=='why'&&at!=='fix')console.log(`· ${id}：${at} 中英公式不完全一样`)
}
export function check(kind,list){
  const seen=new Set(),key=kind==='order'?'parts':'lines';
  for(const q of list){
    if(!/^[PE]\d\d$/.test(q.id)||q.id[0]!==(kind==='order'?'P':'E')||seen.has(q.id))say(q.id,'编号不对或重复');seen.add(q.id);
    if(!'AGNC'.includes(q.sub)||![1,2,3].includes(q.d))say(q.id,'sub、d 不对');
    pair(q.id,'text',q.text);pair(q.id,'why',q.why);
    const rows=q[key];if(!Array.isArray(rows)||rows.length<4||rows.length>7){say(q.id,key+' 要 4 到 7 句');continue}
    rows.forEach((x,i)=>{pair(q.id,`${key}[${i}]`,x);if(plain(x[0]).length>90)say(q.id,`${key}[${i}] 太长`);if(kind==='order'&&/^(?:第[一二三四五六]步|[（(]?\d[)）.、]|首先|最后)/.test(x[0]))say(q.id,`${key}[${i}] 开头泄露了次序`)});
    for(const l of [0,1])if(new Set(rows.map(x=>plain(x[l]))).size<rows.length)say(q.id,'有重复的句子');
    if(kind==='spot'){pair(q.id,'fix',q.fix);if(!Number.isInteger(q.bad)||q.bad<0||q.bad>=rows.length)say(q.id,'bad 不对')}
  }
  return bad
}
export function load(kind){
  const f=path.join(root,'problems/proofs',kind+'.jsonl');
  return fs.existsSync(f)?fs.readFileSync(f,'utf8').split('\n').filter(s=>s.trim()).map((s,i)=>{try{return JSON.parse(s)}catch(e){say(`${kind} 第 ${i+1} 行`,e.message);return null}}).filter(Boolean):[]
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  for(const kind of ['order','spot']){
    const list=load(kind),n={};check(kind,list);
    for(const q of list)n[q.sub+q.d]=(n[q.sub+q.d]||0)+1;
    console.log(kind,list.length,'题',JSON.stringify(n))
  }
  process.exit(bad?1:0)
}
