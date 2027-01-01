// 假网站：在 dist/web 的基础上改几个文件，冒充新版本，用来检查 App 的更新。
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
const dir=path.join(fileURLToPath(new URL('.',import.meta.url)),'..','dist','web'),sha=b=>createHash('sha256').update(b).digest('hex');
const read=p=>fs.readFileSync(path.join(dir,p));
export const bundled=JSON.parse(read('version.json')).version;
// edit：改文件内容；tamper：清单不变、只改传出去的内容；cut：这些文件传一半就断开。
export async function fakeSite({version='99.0.0',shell=1,edit={},tamper={},cut=[]}={}){
  const files=JSON.parse(read('files.json')),changed={};
  const swap=(p,f)=>{const b=Buffer.from(f(read(p).toString()));changed[p]=b;files[p]=[sha(b),b.length,gzipSync(b).length]};
  swap('app.js',s=>{const old=`VERSION="${bundled}"`;if(!s.includes(old))throw Error('app.js 里没找到版本号');return (edit['app.js']||(x=>x))(s.replace(old,`VERSION="${version}"`))});
  swap('index.html',s=>s.replace(/app\.js\?v=\w+/,'app.js?v='+files['app.js'][0].slice(0,10)));
  const list=JSON.stringify(files),asked=[],state={cut:new Set(cut),tamper};
  changed['files.json']=Buffer.from(list);changed['version.json']=Buffer.from(JSON.stringify({version,shell,files:sha(list)}));
  const server=http.createServer((q,r)=>{
    const p=new URL(q.url,'http://x').pathname.slice(1);asked.push(p);
    let b=changed[p];if(!b)try{b=read(p)}catch{r.writeHead(404);return r.end()}
    if(state.tamper[p])b=Buffer.from(state.tamper[p](b.toString()));
    b=gzipSync(b);r.writeHead(200,{'content-encoding':'gzip','content-length':b.length});
    if(state.cut.has(p)){r.write(b.subarray(0,b.length>>1));return setTimeout(()=>r.destroy(),200)}
    r.end(b)
  });
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
  return {url:`http://127.0.0.1:${server.address().port}/`,port:server.address().port,asked,state,version,close:()=>{server.closeAllConnections();server.close()}}
}
