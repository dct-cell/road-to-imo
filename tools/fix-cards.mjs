// 改题包里的题：换步骤、换思路、改题面。用法：
//   node tools/fix-cards.mjs --check 改动.jsonl …   只检查
//   node tools/fix-cards.mjs 改动.jsonl …           检查后写进 problems/packs，并更新 src/data/revised.js
// 一行一题，凡是文字都写成 ["中文","English"]，纯公式的选项可以只写一个字符串：
//   {"id":"…", "text":[中,英], "derivation":[中,英], "options":[选项…],   // 改题面、改解答、改末步的选项（个数和次序不变），可省
//    "title":[中,英], "idea":[中,英], "traps":[[[思路],[为什么不行]],…],  // 换思路，可省，要写就写全
//    "drop":true,   // 只留第一条路线，可省
//    "at":[0], "steps":[{"ask":…,"ok":…,"why":…,"no":[[选项,[错在哪]],…]}]} // 拿掉第几步、换上哪几步，可省
// 排证明的步骤不写 ok、no，写 "order":[第一段,第二段,…]，按正确次序，每段 [中,英]。
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import zlib from 'node:zlib';import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('..',import.meta.url)),dir=path.join(root,'problems/packs'),src=f=>fs.readFileSync(path.join(root,'src',f),'utf8');
const args=process.argv.slice(2),dry=args[0]==='--check',files=dry?args.slice(1):args;
const box=vm.createContext({atob,TextDecoder,Uint8Array,location:{}});box.self=box.window=box;
vm.runInContext(['boot.js','lib/fflate.js','data/info.js','data/prize-topics.js','data/catalog.js'].map(src).join('\n;\n')+'\n;globalThis.rows=CATALOG',box);
vm.runInContext(src('lib/katex.min.js'),box);const katex=vm.runInContext('typeof katex!=="undefined"?katex:self.katex',box);
const where=new Map(box.rows.map((m,i)=>[m.id,{...m,i}])),packs=new Map(),name=b=>fs.readdirSync(dir).sort()[b];
const pack=b=>packs.get(b)||packs.set(b,JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(dir,name(b)))))).get(b);
const math=s=>[...s.replace(/\$\$/g,'$').matchAll(/\$([^$]+)\$/g)].map(m=>m[1].replace(/\s|\\[,;!]|\\displaystyle/g,'')),both=x=>Array.isArray(x)?x:[x,x];
let bad=0,soft=0;const say=(id,m,hard=true)=>{hard?bad++:soft++;console.log(`${hard?'✗':'·'} ${id}：${m}`)};
function words(id,at,x,{same=false,old=[]}={}){
  if(typeof x==='string'){if(!same||/[\u3400-\u9fff]/.test(x))return say(id,at+' 要写成 [中文, 英文]');x=[x,x]}
  if(!Array.isArray(x)||x.length!==2||x.some(s=>typeof s!=='string'||!s.trim()))return say(id,at+' 要写成 [中文, 英文]，都不能空');
  if(/[\u3000-\u9fff\uff00-\uffef]/.test(x[1].replace(/　/g,'')))say(id,at+' 英文里有中文字符');
  if(!same&&!/[\u3400-\u9fff]/.test(x[0])&&/[a-zA-Z]{4}/.test(x[0].replace(/\$[^$]*\$/g,'')))say(id,at+' 第一项应是中文');
  for(let s of x){
    if(old.includes(s))continue;
    if(/[\x00-\x08\x0b-\x1f]/.test(s))say(id,at+' 有控制字符，多半是反斜杠没写成两个');
    s=s.replace(/\$\$/g,'$');if((s.match(/\$/g)||[]).length%2){say(id,at+' 的 $ 没有成对');continue}
    s.replace(/\$([^$]+)\$/g,(m,f)=>{try{katex.renderToString(f,{throwOnError:true,strict:false})}catch{say(id,`${at} 公式有错：${m.slice(0,70)}`)}});
    const out=s.replace(/\$[^$]*\$/g,'');if(/\\[a-zA-Z]|[_^]/.test(out))say(id,at+' 公式没有放在 $ 里：'+out.match(/.{0,12}(?:\\[a-zA-Z]|[_^]).{0,12}/)[0]);
    if(/——|—/.test(s))say(id,at+' 少用破折号',false)
  }
  if(math(x[0]).sort().join('|')!==math(x[1]).sort().join('|'))say(id,`${at} 中英文的公式不一样：${math(x[0]).join(' ; ').slice(0,90)} ／ ${math(x[1]).join(' ; ').slice(0,90)}`,false)
}
function order(id,at,x){
  if(!Array.isArray(x)||x.length<4||x.length>6)return say(id,at+'.order 要 4 到 6 段');
  x.forEach((s,i)=>words(id,`${at}.order[${i}]`,s));
  for(const l of [0,1])if(new Set(x.map(s=>String(both(s)[l]).replace(/\s/g,''))).size<x.length)say(id,at+' 有重复的段');
  x.forEach((s,i)=>{const n=String(s[0]).replace(/\\[a-zA-Z]+|[{}$\s]/g,'').length;if(n>90)say(id,`${at}.order[${i}] 太长（${n} 字）`);if(/^(?:第?[一二三四五六]步|[（(]?\d[)）.、]|首先|最后)/.test(s[0]))say(id,`${at}.order[${i}] 开头泄露了次序`)})
}
const list=files.flatMap(f=>fs.readFileSync(f,'utf8').split('\n').filter(s=>s.trim()).map((s,n)=>{try{return JSON.parse(s)}catch(e){say(path.basename(f)+' 第 '+(n+1)+' 行','不是合法的 JSON，'+e.message);return null}})).filter(Boolean),seen=new Set(),touched=new Set(),revised=new Set();
for(const p of list){
  const m=where.get(p.id);if(!m){say(p.id,'没有这道题');continue}
  if(seen.has(p.id))say(p.id,'写了两遍');seen.add(p.id);
  const card=pack(m.b)[m.j],route=l=>card[l].routes[0];if(card.id!==p.id)throw Error('题包和目录对不上');
  for(const k of ['text','derivation','title','idea'])if(p[k])words(p.id,k,p[k],{old:['zh','en'].map(l=>card[l][k])});
  if(p.options){if(!route('zh').steps.at(-1).final||p.options.length!==route('zh').steps.at(-1).options.length)say(p.id,'options 的个数要和末步一样');p.options.forEach((x,i)=>words(p.id,`options[${i}]`,x,{same:true}))}
  if((p.title||p.idea||p.traps)&&!(p.title&&p.idea&&p.traps))say(p.id,'换思路要把 title、idea、traps 写全');
  if(p.traps){
    if(p.traps.length<3||p.traps.length>4)say(p.id,'traps 要 3 到 4 个');
    p.traps.forEach((x,i)=>{if(x?.length!==2)return say(p.id,`traps[${i}] 要写成 [思路, 为什么不行]`);words(p.id,`traps[${i}] 思路`,x[0]);words(p.id,`traps[${i}] 理由`,x[1])});
  }
  if(p.steps){
    const old=route('zh').steps;
    if(!Array.isArray(p.at)||!p.at.length||p.at.some(k=>!Number.isInteger(k)||k<0||k>=old.length||old[k].final))say(p.id,'at 要写拿掉的步号，末步不能拿掉');
    if(p.steps.length<1||p.steps.length>5)say(p.id,'steps 要 1 到 5 步');
    p.steps.forEach((s,k)=>{
      const at=`steps[${k}]`;words(p.id,at+'.ask',s.ask);if(s.order)return words(p.id,at+'.why',s.why),order(p.id,at,s.order);words(p.id,at+'.ok',s.ok,{same:true});words(p.id,at+'.why',s.why);
      if(!Array.isArray(s.no)||s.no.length<2||s.no.length>4||s.no.some(x=>x?.length!==2))return say(p.id,at+'.no 要 2 到 4 个，写成 [选项, [错在哪]]');
      s.no.forEach((x,i)=>{words(p.id,`${at}.no[${i}]`,x[0],{same:true});words(p.id,`${at}.no[${i}] 理由`,x[1])});
      for(const l of [0,1]){
        const o=[s.ok,...s.no.map(x=>x[0])].map(x=>both(x)[l]),tidy=o.map(x=>String(x).replace(/[\s$.。{}]/g,''));
        if(new Set(tidy).size<o.length)say(p.id,at+' 有重复的选项');
        const len=o.map(x=>String(x).replace(/\\[a-zA-Z]+|[{}$\s]/g,'x').length),rest=Math.max(...len.slice(1));if(l===0&&len[0]>rest*1.35&&len[0]-rest>6)say(p.id,`${at} 正确选项明显最长（${len[0]} 对 ${rest}）`,false)
      }
    })
  }else if(p.title)say(p.id,'换了思路，步骤也要跟着换');
  if(bad||dry)continue;
  touched.add(m.b);
  ['zh','en'].forEach((lang,l)=>{
    const c=card[lang],r=route(lang),pick=x=>both(x)[l];
    if(p.text)c.text=pick(p.text);if(p.derivation)c.derivation=pick(p.derivation);
    if(p.title){r.title=pick(p.title);c.hint=pick(p.idea)}
    if(p.options)r.steps.at(-1).options=p.options.map(pick);
    if(p.steps){
      const fresh=p.steps.map(s=>s.order?{ask:pick(s.ask),options:s.order.map(pick),ok:s.order.map((_,i)=>i),multi:true,order:true,why:pick(s.why)}:({ask:pick(s.ask),options:[s.ok,...s.no.map(x=>x[0])].map(pick),ok:[0],decision:true,multi:false,why:pick(s.why),feedback:['',...s.no.map(x=>pick(x[1]))]}));
      if(p.drop)c.routes.length=1;
      r.steps=r.steps.flatMap((s,k)=>k===p.at[0]?fresh:p.at.includes(k)?[]:[s])
    }
  });
  if(p.title){const two=x=>({zh:x[0],en:x[1]});delete route('zh').tech;delete route('en').tech;card.open={origin:'curated',reviewed:true,valid:[{i:0,j:0,...two(p.idea)}],dead:p.traps.map(([x,why])=>({i:0,j:0,...two(x),why:two(why)}))}}
  if(p.steps)revised.add(m.i)
}
console.log(`${list.length} 题，${bad} 处要改，${soft} 处提醒`);
if(bad)process.exit(1);
if(!dry){
  for(const b of touched)fs.writeFileSync(path.join(dir,name(b)),zlib.gzipSync(JSON.stringify(pack(b)),{level:9}));
  // 每一版换过步骤的题各记一张表，新卷子的编号跟着变，旧存档里没考完的这种题就会重做。
  const out=path.join(root,'src/data/revised.js'),ver=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8')).version,waves=new Map([...(fs.existsSync(out)?fs.readFileSync(out,'utf8'):'').matchAll(/\["([\d.]+)","([^"]+)"\]/g)].map(m=>[m[1],Buffer.from(m[2],'base64')]));
  if(revised.size){const bits=waves.get(ver)||Buffer.alloc(Math.ceil(box.rows.length/8));for(const i of revised)bits[i>>3]|=1<<(i&7);waves.set(ver,bits)}
  fs.writeFileSync(out,`// 由 tools/fix-cards.mjs 生成：每一版换过步骤的题，按 CATALOG 顺序，每题一位。只能往后加，不能改前面的。\nconst REVISED=[\n${[...waves].map(([v,b])=>` ["${v}","${b.toString('base64')}"]`).join(',\n')}\n];\n`);
  console.log(`写了 ${touched.size} 个题包，换过步骤的有 ${revised.size} 题`)
}
