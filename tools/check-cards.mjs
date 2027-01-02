// 检查手写的题：格式、公式、选项、配图。用法：node tools/check-cards.mjs [文件…]，不写文件就检查全部。
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import {draw,verify} from './figure.mjs';
const root=fileURLToPath(new URL('..',import.meta.url)),dirs=['curated','imo','quests'].map(d=>path.join(root,'problems',d)).filter(d=>fs.existsSync(d));
const files=process.argv.slice(2).length?process.argv.slice(2).map(f=>path.resolve(f)):dirs.flatMap(d=>fs.readdirSync(d).filter(f=>f.endsWith('.json')).sort().map(f=>path.join(d,f)));
const box=vm.createContext({});box.self=box.window=box.globalThis=box;vm.runInContext(fs.readFileSync(path.join(root,'src/lib/katex.min.js'),'utf8'),box);
const katex=vm.runInContext('typeof katex!=="undefined"?katex:self.katex',box);
const TAGS='ARITH PATTERN WORD LOGIC SHAPE COUNT DIV EQ FUNC INEQ POLY SEQ FE TRIG COMPLEX LOG EUCLID COORD VECTOR SOLID TRANS NT MOD DIO COMB GRAPH PROB GAME INV CALC LINEAR ABSTRACT ANALYSIS'.split(' ');
const plain=s=>s.replace(/\\(?:left|right|displaystyle|dfrac|tfrac|frac|mathrm|text|operatorname|overline|angle|triangle|cdot|times|sqrt|circ|ldots|cdots|dots|quad|[,;!])/g,'x').replace(/[\s${}\\^_]/g,'');
const pick=(x,l)=>Array.isArray(x)?x[l]:x;
let total=0;
for(const file of files){
  const bad=[],soft=[];let q;
  try{q=JSON.parse(fs.readFileSync(file,'utf8'))}catch(e){console.log(path.basename(file)+'：不是合法的 JSON，'+e.message);total++;continue}
  const old=file.includes('/curated/');
  const say=(where,x,max,{same=false}={})=>{
    if(typeof x==='string'){if(!same)return bad.push(where+' 要写成 [中文, 英文]');if(/[\u3400-\u9fff]/.test(x))return bad.push(where+' 有中文，要写成 [中文, 英文]');x=[x,x]}
    if(!Array.isArray(x)||x.length!==2||x.some(s=>typeof s!=='string'||!s.trim()))return bad.push(where+' 要写成 [中文, 英文]，都不能空');
    if(!same&&!/[\u3400-\u9fff]/.test(x[0])&&/[a-zA-Z]{4}/.test(x[0].replace(/\$[^$]*\$/g,'')))bad.push(where+' 第一项应是中文');
    if(/[\u3000-\u9fff\uff00-\uffef]/.test(x[1]))bad.push(where+' 英文里有中文字符');
    x.forEach((s,l)=>{
      s=s.replace(/\$\$/g,'$');
      if((s.match(/\$/g)||[]).length%2)return bad.push(where+' 的 $ 没有成对');
      s.replace(/\$([^$]+)\$/g,(m,f)=>{try{katex.renderToString(f,{throwOnError:true,strict:false})}catch(e){bad.push(`${where} 公式有错：${m.slice(0,80)}`)}});
      const out=s.replace(/\$[^$]*\$/g,'');
      if(/\\[a-z]|[_^]/.test(out))bad.push(where+' 公式没有放在 $ 里：'+out.match(/.{0,12}(?:\\[a-z]|[_^]).{0,12}/)[0]);
      if(/——|—/.test(s))soft.push(where+' 少用破折号');
      if(max&&plain(s).length>max*(l?2.6:1))soft.push(`${where} ${l?'英文':'中文'}太长（${plain(s).length}）`)
    })
  };
  if(!q.key||!/^[AGNC]$/.test(q.sub)||!/^[qp]$/.test(q.kind))bad.push('key、sub、kind 不对');
  if(!(q.tags?.length&&q.tags.every(t=>TAGS.includes(t))))bad.push('tags 不对：'+q.tags);
  if(!(q.min>=1&&q.min<=12)||!(q.kind==='p'?q.d>=1&&q.d<=7:q.r>=200&&q.r<=3600))bad.push('min、d、r 不对');
  say('text',q.text,0);say('hint',q.hint,60);
  const n=q.steps?.length||0;if(n<2||n>6)bad.push('步数应是 3 到 5');
  let longest=0;
  for(const [i,s] of (q.steps||[]).entries()){
    const w=`第 ${i+1} 步`;say(w+'的问题',s.ask,90);say(w+'的正确选项',s.ok,70,{same:true});say(w+'的讲解',s.why,110);
    if(!(s.no?.length>=2&&s.no.length<=3)||s.no.some(x=>!Array.isArray(x)||x.length!==2)){bad.push(w+' 要有 2 到 3 个错误选项，每个写成 [选项, 错在哪]');continue}
    s.no.forEach((x,j)=>{say(`${w}错误选项 ${j+1}`,x[0],70,{same:true});say(`${w}错误选项 ${j+1} 的说明`,x[1],80)});
    for(const l of [0,1]){
      const o=[s.ok,...s.no.map(x=>x[0])].map(x=>String(pick(x,l)).replace(/\s/g,''));if(new Set(o).size<o.length)bad.push(w+' 有重复的选项');
      if(l===0){const [a,...b]=o.map(x=>plain(x).length);if(a>Math.max(...b)*1.15+1)longest++}
    }
    if([s.ok,...s.no.map(x=>x[0])].some(x=>/以上|都不对|都对|all of the above|none of/i.test([x].flat().join(' '))))bad.push(w+' 不要用「以上都对」这类选项')
  }
  if(!old&&longest>n/2)bad.push(`正确选项太常是最长的：${n} 步里有 ${longest} 步。把错误选项写得同样具体`);
  if(!old){
    say('way',q.way,60);
    if(!(q.traps?.length>=3&&q.traps.length<=4)||q.traps.some(x=>x.length!==2))bad.push('traps 要有 3 到 4 个，每个写成 [[中文,英文],[错在哪中,英]]');
    else{q.traps.forEach((x,j)=>{say('traps '+(j+1),x[0],60);say(`traps ${j+1} 的说明`,x[1],80)});const a=plain(q.way?.[0]||'').length,b=Math.max(...q.traps.map(x=>plain(x[0][0]).length));if(a>b*1.25+2)bad.push('way 比所有 traps 都长，一眼能看出来')}
  }
  if(q.fig)try{bad.push(...verify(q.fig));draw(q.fig)}catch(e){bad.push('配图：'+e.message)}
  if(bad.length||soft.length)console.log(path.basename(file)+'\n'+bad.map(x=>'  ✗ '+x).join('\n')+(bad.length&&soft.length?'\n':'')+soft.map(x=>'  · '+x).join('\n'));
  total+=bad.length
}
console.log(total?`${files.length} 道题，${total} 处要改`:`${files.length} 道题都合格`);process.exit(total?1:0);
