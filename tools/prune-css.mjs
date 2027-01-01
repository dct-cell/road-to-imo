// 删掉旧样式里没人用的规则：选择器用到的类名、id 在脚本里都找不到，就删。node tools/prune-css.mjs [--write]
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..','src'),walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(f=>f.isDirectory()?walk(path.join(d,f.name)):[path.join(d,f.name)]);
const code=walk(root).filter(f=>/\.(js|html)$/.test(f)&&!/lib\//.test(f)).map(f=>fs.readFileSync(f,'utf8')).join('\n');
const words=new Set(code.match(/[A-Za-z_][\w-]*/g)),stems=new Set([...code.matchAll(/([A-Za-z_][\w-]*-)(?=\$\{|['"`]\s*\+)/g)].map(m=>m[1]));
// 拼接出来的类名（如 tone-${x}）按前缀放行
const used=n=>words.has(n)||[...stems].some(s=>n.startsWith(s))||/^(katex|ic|illustration|portrait)/.test(n);
const live=sel=>{const s=sel.replace(/:not\((?:[^()]|\([^()]*\))*\)/g,'').replace(/:(?:is|where|has)\(((?:[^()]|\([^()]*\))*)\)/g,(m,x)=>{const parts=x.split(',');return parts.some(live)?'':' .__dead '});return [...s.matchAll(/[.#]([A-Za-z_][\w-]*)/g)].every(m=>m[1]!=='__dead'&&used(m[1]))};
const split=s=>{const o=[];let d=0,b='';for(const c of s){if(c==='('||c==='[')d++;if(c===')'||c===']')d--;if(c===','&&!d){o.push(b);b=''}else b+=c}o.push(b);return o};
function prune(css){
 let out='',i=0;
 while(i<css.length){
  if(css.startsWith('/*',i)){const j=css.indexOf('*/',i)+2;out+=css.slice(i,j);i=j;continue}
  const a=css.indexOf('{',i),semi=css.indexOf(';',i),note=css.indexOf('/*',i);
  if(a<0){out+=css.slice(i);break}
  if(note>=0&&note<a){out+=css.slice(i,note);i=note;continue}
  if(semi>=0&&semi<a){out+=css.slice(i,semi+1);i=semi+1;continue}
  let d=1,j=a+1;while(d&&j<css.length){if(css[j]==='{')d++;if(css[j]==='}')d--;j++}
  const head=css.slice(i,a),body=css.slice(a+1,j-1),lead=head.match(/^\s*/)[0],h=head.trim();
  if(/^@(media|supports|container|layer)/.test(h)){const inner=prune(body);if(inner.replace(/\/\*[\s\S]*?\*\//g,'').trim())out+=lead+h+'{'+inner+'}'}
  else if(h.startsWith('@'))out+=css.slice(i,j);
  else{const keep=split(h).filter(live);if(keep.length)out+=lead+keep.map(x=>x.trim()).join(',')+'{'+body+'}'}
  i=j
 }
 return out
}
let was=0,now=0;const dir=path.join(root,'styles/old');
for(const f of fs.readdirSync(dir)){const p=path.join(dir,f),s=fs.readFileSync(p,'utf8'),r=prune(s).replace(/\n\s*\n\s*\n+/g,'\n\n');was+=s.length;now+=r.length;if(process.argv.includes('--write'))fs.writeFileSync(p,r)}
console.log(`旧样式 ${was} → ${now} 字符`);
