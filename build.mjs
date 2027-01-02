// 打包：
//   node build.mjs       →  dist/走向IMO.html   单文件离线版，双击就能玩
//   node build.mjs web   →  dist/web/           网页版，图片和题目用到才下载
// 只用 Node 自带模块，不需要安装任何依赖。
import fs from 'node:fs';
import path from 'node:path';
import {draw} from './tools/figure.mjs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {gzipSync,gunzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';

const SITE='https://dct-cell.github.io/road-to-imo/';
// App 外壳的最低版本。游戏内容用到了旧外壳没有的功能时加 1，装着旧外壳的人会被提示重新下载安装包。
const SHELL=1;
const WEB=process.argv[2]==='web';
const root=path.dirname(fileURLToPath(import.meta.url));
const at=(...p)=>path.join(root,...p);
const text=p=>fs.readFileSync(at('src',p),'utf8');
const order=JSON.parse(text('order.json'));
const assets=JSON.parse(text('assets.json'));
const stem=p=>path.basename(p).split('.')[0];
const stamp=(...x)=>x.reduce((h,d)=>h.update(d),createHash('sha1')).digest('hex').slice(0,10);

const hand=packHand();
const packs=fs.readdirSync(at('problems/packs')).sort().map(f=>fs.readFileSync(at('problems/packs',f)));
packs.push(...hand.packs);
// 排证明、找错的题单独一个包，排在最后。
const PROOF_PACK=packs.push(packProofs())-1;
const titles=listTitles();
const packStamp=stamp(...packs,JSON.stringify(titles));

const css=list=>list.map(p=>fs.readFileSync(at(p),'utf8')).join('\n');
// 旧样式放进低优先级的层，新样式（styles/new）总能盖过它，不必比选择器权重。
const styles=`@layer old{\n${css(order.styles.old)}\n}\n${css(order.styles.new).replace('{{title-font}}',()=>fs.readFileSync(at('src/fonts/title.woff2')).toString('base64'))}\n`;
function script(p){
  if(p==='@curated')return `const CURATED=${JSON.stringify(hand.metas)},PACK_COUNT=${packs.length},PROOF_PACK=${PROOF_PACK};`;
  if(p==='@files')return WEB?`const PACK_STAMP='${packStamp}';\n${text('core/files-web.js')}`:`const TITLES=${JSON.stringify(titles)};\n${text('core/files-inline.js')}`;
  const s=fs.readFileSync(at(p),'utf8');
  // 旧存档才用到的题包：网页版只留目录，内容单独存放。
  if(WEB&&p.endsWith('/archive31.js'))return `const ARCHIVE31=${JSON.stringify({index:archive().index})};`;
  return s
}
const app='\n'+order.scripts.map(x=>[x].flat().map(script).join('\n')).join('\n;\n')+'\n';

// 手写的题：一题一个 JSON，写法见 docs/开发.md。curated 精选题，imo 历届 IMO，quests 同学的委托。
function packHand(){
  const first=fs.readdirSync(at('problems/packs')).length,packs=[],metas=[],pick=(x,l)=>Array.isArray(x)?x[l]:x;
  for(const [kind,size] of [['curated',999],['imo',20],['quests',999]]){
    const dir=at('problems',kind),names=fs.existsSync(dir)?fs.readdirSync(dir).filter(f=>f.endsWith('.json')).sort():[];
    for(let n=0;n<names.length;n+=size){
      const b=first+packs.length,lessons=names.slice(n,n+size).map((f,j)=>{
        const q=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')),{series,year,no}=q.source;
        const id=createHash('sha1').update('curated:'+q.key).digest('hex').slice(0,18),label=l=>[pick(series,l),year,no&&(kind==='curated'?no:l?'Problem '+no:`第 ${no} 题`)].filter(Boolean).join(' · ');
        if(q.steps.some(s=>s.no.length<2||s.no.length>3||s.no.some(n=>n.length!==2)))throw Error(f+'：每步要有 2 到 3 个错误选项，每个都要写明错在哪');
        const part=l=>({text:pick(q.text,l),topic:'',hint:pick(q.hint,l),routes:[{mode:'forward',title:l?'Solution':'解法',steps:q.steps.map((s,k)=>({
          ask:pick(s.ask,l),options:[s.ok,...s.no.map(n=>n[0])].map(o=>pick(o,l)),ok:[0],multi:false,why:pick(s.why,l),
          feedback:['',...s.no.map(n=>pick(n[1],l))],...(q.kind==='q'&&k===q.steps.length-1?{final:true}:{})}))}]});
        metas.push({id,shape:'authored',form:q.kind==='q'?'choice':'',sub:q.sub,kind:q.kind,series:pick(series,0),year:year||0,num:kind==='imo'?+no:0,...(no&&kind!=='imo'?{slot:no}:{}),level:Math.max(1,Math.min(5,Math.round(q.d))),d:q.kind==='q'?0:q.d,r:q.r,
          tags:q.tags,min:q.min,max:12,grade:0,core:true,aid:(kind==='curated'?'cur-':'')+q.key,group:q.kind==='q'?'short':'proof',b,j,top:0,curated:true,...(kind==='curated'?{}:{hall:kind})});
        // 先选思路，再写步骤。way 走得通，traps 走不通。
        const open=q.way&&{valid:[{zh:q.way[0],en:q.way[1],i:0}],dead:q.traps.map(([x,why])=>({zh:x[0],en:x[1],i:0,why:{zh:why[0],en:why[1]}})),origin:'curated'};
        return {id,direct:true,...(open?{open}:{}),source:{zh:label(0),en:label(1)},url:'',...(q.fig?{fig:'data:image/svg+xml,'+encodeURIComponent(draw(q.fig))}:{}),zh:part(0),en:part(1)}
      });
      packs.push(gzipSync(JSON.stringify(lessons),{level:9}))
    }
  }
  return {packs,metas}
}

function packProofs(){
  const read=k=>{const f=at('problems/proofs',k+'.jsonl');return fs.existsSync(f)?fs.readFileSync(f,'utf8').split('\n').filter(s=>s.trim()).map(s=>JSON.parse(s)):[]};
  return gzipSync(JSON.stringify({order:read('order'),spot:read('spot')}),{level:9})
}

// 比赛、年份、题号都相同的题，在列表里要显示完整出处才分得清。出处写在题包里，打包时先抄出来。
function listTitles(){
  const box=vm.createContext({atob,TextDecoder,Uint8Array,location:{}});
  vm.runInContext(['boot.js','lib/fflate.js','data/info.js','data/prize-topics.js','data/catalog.js'].map(text).join('\n;\n')+'\n;globalThis.out={rows:CATALOG,prize:PRIZE_TOPICS}',box);
  const key=a=>[a.prize?'MPfG':a.series==='Math Prize Olympiad'?'MPfGO':a.series,a.group==='young'?a.grade:a.year,a.slot||a.num||''].join('|');
  const rows=[...box.out.rows,...hand.metas].map(a=>({id:a.id,b:a.b,j:a.j,key:key({...a,prize:box.out.prize[a.id]})})),count={};
  for(const a of rows)count[a.key]=(count[a.key]||0)+1;
  const wanted=new Map();
  for(const a of rows)if(count[a.key]>1)wanted.set(a.b,[...(wanted.get(a.b)||[]),a]);
  const out={};
  for(const [b,list] of [...wanted].sort((x,y)=>x[0]-y[0])){
    const items=JSON.parse(gunzipSync(packs[b]));
    for(const a of list){const s=items[a.j]?.source;if(items[a.j]?.id!==a.id)throw Error('题包和目录对不上：'+a.id);if(s?.zh?.trim()||s?.en?.trim())out[a.id]=[s.zh,s.en]}
  }
  return out
}
function archive(){
  const s=text('data/archive31.js');
  return JSON.parse(s.slice(s.indexOf('{'),s.lastIndexOf('}')+1))
}

new vm.Script(app,{filename:'app.js'}); // 语法有错就停在这里，不打出坏的包
const sha=b=>createHash('sha256').update(b).digest('hex');
if(WEB)buildWeb();else buildFile();

function buildFile(){
  const embed=p=>{
    if(p==='@curated')return packs.slice(-hand.packs.length-1).map((b,i)=>`<script type="application/octet-stream" id="sheet-${packs.length-hand.packs.length-1+i}">${b.toString('base64')}</script>`).join('\n');
    if(p==='@early-start')return '<script>InlineMedia.init();InlineMedia.start();</script>';
    if(p==='@complete')return '<script>InlineMedia.complete();</script>';
    const data=fs.readFileSync(at(p)).toString('base64');
    return p.startsWith('problems/')
      ?`<script type="application/octet-stream" id="sheet-${Number(stem(p))}">${data}</script>`
      :`<script type="application/octet-stream" data-format="${path.extname(p).slice(1)}" id="local-${stem(p)}">${data}</script>`
  };
  const parts={styles,katex:text('lib/katex.min.js'),app,assets:()=>assets.map(embed).join('\n')};
  const html=text('index.html').replace(/\{\{(\w+)\}\}/g,(_,k)=>typeof parts[k]==='function'?parts[k]():parts[k]);
  fs.mkdirSync(at('dist'),{recursive:true});
  fs.writeFileSync(at('dist','走向IMO.html'),html);
  const b=fs.readFileSync(at('dist','走向IMO.html'));
  console.log(`dist/走向IMO.html  ${(b.length/1e6).toFixed(1)} MB  sha256 ${sha(b)}`)
}

function buildWeb(){
  const dir=at('dist','web'),put=(p,data)=>{fs.mkdirSync(path.dirname(path.join(dir,p)),{recursive:true});fs.writeFileSync(path.join(dir,p),data)};
  fs.rmSync(dir,{recursive:true,force:true});
  const files={'style.css':styles,'katex.js':text('lib/katex.min.js'),'app.js':app+'\n;InlineMedia.init();InlineMedia.open();\n'};
  for(const [p,s] of Object.entries(files))put(p,s);
  for(const p of assets)if(p.startsWith('art/'))put((p.startsWith('art/figures/')?'figures/':'art/')+path.basename(p),fs.readFileSync(at(p)));
  packs.forEach((b,i)=>put(`packs/${i}.bin`,b));
  archive().packs.forEach((s,i)=>put(`archive/${i}.bin`,Buffer.from(s,'base64')));
  put('titles.json',JSON.stringify(titles));
  for(const f of fs.readdirSync(at('src/web-files')))put(f,fs.readFileSync(at('src/web-files',f)));
  // 下载页上的安装包大小，发布后按实际大小改。
  const sizes={windows:'290 MB',mac:'400 MB',android:'180 MB'};
  put('download.html',text('web-files/download.html').replace(/\{\{(\w+)\}\}/g,(_,k)=>sizes[k]));
  put('loader.js',text('ui/loader.js'));put('.nojekyll','');
  const parts={site:SITE,stamp:stamp(text('ui/loader.js')),files:Object.entries(files).map(([p,s])=>`${p}?v=${stamp(s)}|${Buffer.byteLength(s)}`).join(' ')};
  put('index.html',text('web.html').replace(/\{\{(\w+)\}\}/g,(_,k)=>parts[k]));
  manifest(dir);
  const size=d=>fs.readdirSync(d,{withFileTypes:true}).reduce((n,f)=>f.isDirectory()?n+size(path.join(d,f.name)):n+fs.statSync(path.join(d,f.name)).size,0);
  const first=Object.values(files).reduce((n,s)=>n+gzipSync(s).length,0);
  console.log(`dist/web  共 ${(size(dir)/1e6).toFixed(1)} MB  首次下载约 ${(first/1e6).toFixed(1)} MB（压缩后）`)
}

// App 靠这两个文件更新自己：version.json 说有没有新版，files.json 列出每个文件的校验值，只下载变动的。
function manifest(dir){
  const version=text('boot.js').match(/VERSION="([\d.]+)"/)[1],files={};
  if(version!==JSON.parse(fs.readFileSync(at('package.json'),'utf8')).version)throw Error('src/boot.js 和 package.json 的版本号不一样');
  const skip=/^(\.nojekyll|share\.jpg|download\..*|download\/.*)$/;
  for(const p of fs.readdirSync(dir,{recursive:true,withFileTypes:true}).filter(f=>f.isFile()).map(f=>path.relative(dir,path.join(f.parentPath,f.name)).split(path.sep).join('/')).sort()){
    if(skip.test(p))continue;
    const b=fs.readFileSync(path.join(dir,p));
    files[p]=[sha(b),b.length,/\.(js|css|json|html|svg)$/.test(p)?gzipSync(b).length:b.length]
  }
  const list=JSON.stringify(files);
  fs.writeFileSync(path.join(dir,'files.json'),list);
  fs.writeFileSync(path.join(dir,'version.json'),JSON.stringify({version,shell:SHELL,files:sha(list)}))
}
