// 题卡内容：根指数不能丢，步骤不能凑数，中英文题面的条件要对得上。直接读题包，不用浏览器。
import fs from 'node:fs';import zlib from 'node:zlib';import vm from 'node:vm';import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('..',import.meta.url)),src=f=>fs.readFileSync(root+'src/'+f,'utf8');let fails=0;
const check=(ok,what,list=[])=>{if(!ok)fails++;console.log((ok?'  ✓ ':'  ✗ ')+what+(ok?'':'：'+list.slice(0,12).join(' ')+(list.length>12?` 等 ${list.length} 处`:'')))};
const box=vm.createContext({atob,TextDecoder,Uint8Array,location:{}});
vm.runInContext(['boot.js','lib/fflate.js','data/info.js','data/prize-topics.js','data/catalog.js'].map(src).join('\n;\n')+'\n;globalThis.ids=CATALOG.map(x=>x.id)',box);
const listed=new Set(box.ids),cards=fs.readdirSync(root+'problems/packs').sort().flatMap(f=>JSON.parse(zlib.gunzipSync(fs.readFileSync(root+'problems/packs/'+f)))).filter(c=>listed.has(c.id));
check(cards.length===listed.size,`目录里的 ${listed.size} 题都在题包里`);
const steps=c=>['zh','en'].flatMap(l=>c[l].routes.flatMap(r=>r.steps.map(s=>[l,s])));
const all=s=>[s.ask,s.setup,s.why,...s.options,...(s.feedback||[])].filter(Boolean).join(' ');

// 一、\sqrt[3]{x} 读成 \sqrt{3}·x。题面里有 n 次根号、没有 √n，步骤里却冒出「√n 乘某式」，就是读错了。
const tidy=s=>s.replace(/\\[,;!]|\\displaystyle|\\left|\\right/g,'');
function misread(c){
  const text=tidy(c.zh.text+' '+c.en.text),roots=new Set([...text.matchAll(/\\sqrt\s*\[\s*(\w+)\s*\]/g)].map(m=>m[1])),plain=text.replace(/\\sqrt\s*\[[^\]]*\]/g,'');
  return [...roots].some(n=>{
    const r=`\\\\sqrt\\s*(?:\\{\\s*${n}\\s*\\}|\\s?${n}(?!\\d))`;
    return !new RegExp(r).test(plain)&&steps(c).some(([,s])=>new RegExp(r+'\\s*\\\\cdot\\s*(?:\\(|[a-z]|\\\\frac|\\\\sqrt|\\d)').test(tidy(all(s))))
  })
}
const roots=cards.filter(misread).map(c=>c.id);check(!roots.length,'没有把高次根式读成「√n 乘某式」的步骤',roots);
check(misread({zh:{text:'$\\sqrt[3]{x}=2$',routes:[{steps:[{ask:'要单独表示 $\\sqrt{3}\\cdot x$',options:[]}]}]},en:{text:'',routes:[]}})&&!misread({zh:{text:'$\\sqrt[3]{x}=\\sqrt3$',routes:[{steps:[{ask:'$\\sqrt{3}\\cdot x$',options:[]}]}]},en:{text:'',routes:[]}}),'这条检查认得出反馈里的那种错，也不误伤真有 √3 的题');

// 二、和解题无关的凑数步骤：拆整数、套分配律、通分。
const mask=s=>s.replace(/\$[^$]*\$/g,'□').replace(/\d+/g,'#');
const idle=/^把 □ 写成 □(?:，怎样算| 后)|中的第二个数改成 □|^按分配律处理 □，|^提出公因数化简 □，|^先通分处理 □，|^合并成一个分数来处理 □，/;
const off=cards.filter(c=>steps(c).some(([l,s])=>l==='zh'&&idle.test(mask(s.ask)))).map(c=>c.id);
check(!off.length,'没有拆整数、套分配律这类凑数步骤',off);

// 三、选项：正确答案存在、不重复，中英文一样多。
const odd=cards.filter(c=>steps(c).some(([,s])=>!s.integer&&(!s.ok.length||s.ok.some(k=>k>=s.options.length)||new Set(s.options).size<s.options.length))||c.zh.routes.some((r,i)=>r.steps.length!==c.en.routes[i]?.steps.length||r.steps.some((s,k)=>s.options.length!==c.en.routes[i].steps[k].options.length||s.ok.join()!==c.en.routes[i].steps[k].ok.join()))).map(c=>c.id);
check(!odd.length,'每步都有正确选项，选项不重复，中英文对得上',odd);

// 四、中英文题面：几位数、复数对象、句首大小写。
const cn={一:1,两:2,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10},en={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
const digits=cards.filter(c=>{
  const z=[...c.zh.text.matchAll(/([一两二三四五六七八九十])位(?:正)?(?:整)?数(?!字)/g)].filter(m=>!/[十\d第前后]$/.test(c.zh.text.slice(0,m.index))).map(m=>cn[m[1]]),e=[...c.en.text.matchAll(/\b(one|two|three|four|five|six|seven|eight|nine|ten)-digit/gi)].map(m=>en[m[1].toLowerCase()]);
  return z.length&&e.length&&!z.some(n=>e.includes(n))}).map(c=>c.id);
check(!digits.length,'「几位数」中英文一致',digits);
const broken=cards.filter(c=>/(?:\b(?:the|a|let|suppose) )?(?:positive |real |prime )?(?:integer|number) \$[a-zA-Z](?:_\w+|_\{\w+\})?(?:,\s*\\?[a-zA-Z.]+(?:_\w+|_\{\w+\})?)+\$ (?:satisfies|satisfy|be\b|is\b)/i.test(c.en.text)&&!/(?:each|every|any|some) (?:positive |real )?(?:integer|number) \$/i.test(c.en.text)).map(c=>c.id);
check(!broken.length,'英文题面里的多个变量不写成单数',broken);
// 公式以逗号结尾时，后面的 find、prove 接着上文，本来就该小写。
const lower=cards.filter(c=>/(?:[.?!]|\$\$)\s+(?:find|prove|determine|calculate|compute)\b/.test(c.en.text.replace(/,\s*(?:\\end\{\w+\}\s*)?\$\$\s+(?=find|prove|determine|calculate|compute)/g,', '))&&!/(?:[,;:]|and|then|to)\s*\$\$[^$]*\$\$\s*(?:find|prove|determine|calculate|compute)\b/.test(c.en.text)).map(c=>c.id);
check(!lower.length,'英文句首大写',lower);
// 五、题面里的 A–E 要和最后一步的选项逐字一样，否则不分行显示。少数题面里的「A.」不是选项，数目不该再增加。
const same=s=>String(s).trim().replace(/\s+/g,' ').replace(/\\[dt]frac/g,'\\frac'),abc=/(?:^|[\s　])A[.．、][ \t　]*(.*?)[\s　]+B[.．、][ \t　]*(.*?)[\s　]+C[.．、][ \t　]*(.*?)[\s　]+D[.．、][ \t　]*(.*?)[\s　]+E[.．、][ \t　]*(.*)$/s;
const apart=cards.flatMap(c=>['zh','en'].filter(l=>{const f=c[l].routes[0].steps.at(-1),m=c[l].text.match(abc);return m&&!f.digits&&!f.rotate&&f.options.length===5&&!f.options.every((o,i)=>same(o)===same(m[i+1]))}).map(l=>c.id+' '+l));
check(apart.length<=24,'题面里的 A–E 和选项一致',apart);
console.log(fails?`没通过 ${fails} 项`:'全部通过');process.exit(fails?1:0);
