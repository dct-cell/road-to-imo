// 模拟 GitHub Pages：网站挂在 /road-to-imo/ 下，文件名区分大小写，文字类文件压缩传输。
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {gzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';

const types={html:'text/html; charset=utf-8',js:'application/javascript; charset=utf-8',css:'text/css; charset=utf-8',json:'application/json; charset=utf-8',svg:'image/svg+xml',avif:'image/avif',webp:'image/webp',png:'image/png',jpg:'image/jpeg',bin:'application/octet-stream'};
export const base='/road-to-imo/';
export async function serve(port=0){
  const dir=path.join(path.dirname(fileURLToPath(import.meta.url)),'..','dist','web');
  const files=new Set(),walk=d=>fs.readdirSync(d,{withFileTypes:true}).forEach(f=>f.isDirectory()?walk(path.join(d,f.name)):files.add(path.relative(dir,path.join(d,f.name)).split(path.sep).join('/')));
  walk(dir);const packed=new Map();
  const server=http.createServer((q,r)=>{
    const url=new URL(q.url,'http://x');let p=decodeURIComponent(url.pathname);
    if(!p.startsWith(base)){r.writeHead(404);return r.end()}
    p=p.slice(base.length)||'index.html';
    if(!files.has(p)){r.writeHead(404);return r.end('404')}
    const ext=p.split('.').pop(),head={'content-type':types[ext]||'application/octet-stream','cache-control':'max-age=600'};
    let body=fs.readFileSync(path.join(dir,p));
    if(/^(html|js|css|json|svg)$/.test(ext)){if(!packed.has(p))packed.set(p,gzipSync(body));body=packed.get(p);head['content-encoding']='gzip'}
    head['content-length']=body.length;r.writeHead(200,head);r.end(body)
  });
  await new Promise(ok=>server.listen(port,'127.0.0.1',ok));
  return {url:`http://127.0.0.1:${server.address().port}${base}`,close:()=>{server.closeAllConnections();server.close()}}
}
if(process.argv[1]===fileURLToPath(import.meta.url)){const s=await serve(+process.argv[2]||8080);console.log('打开 '+s.url)}
