// 存档加密：算法和 Node 自带的对得上，改一个字就读不出来，旧明文照样能读。
import crypto from 'node:crypto';import fs from 'node:fs';import vm from 'node:vm';
const src=f=>fs.readFileSync(new URL('../src/'+f,import.meta.url),'utf8'),store=new Map();let fails=0;
const check=(ok,what)=>{if(!ok)fails++;console.log((ok?'  ✓ ':'  ✗ ')+what)};
const box=vm.createContext({TextEncoder,TextDecoder,Uint8Array,Uint32Array,DataView,atob,btoa,crypto:crypto.webcrypto,location:{},t:(zh)=>zh,
 localStorage:{getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v))}});
vm.runInContext(src('boot.js')+'\n;'+src('lib/fflate.js')+'\n;'+src('core/vault.js')+'\n;globalThis.V=Vault;globalThis.key=STORE',box);
const V=box.V,hex=b=>Buffer.from(b).toString('hex'),same=[0,0,0];
for(let i=0;i<300;i++){
 const m=crypto.randomBytes(i<140?i:Math.floor(Math.random()*9000)),k=crypto.randomBytes(1+i%90),key=crypto.randomBytes(32),n=crypto.randomBytes(12);
 same[0]+=hex(V.test.sha(m))===crypto.createHash('sha256').update(m).digest('hex');
 same[1]+=hex(V.test.hmac(k,m))===crypto.createHmac('sha256',k).update(m).digest('hex');
 same[2]+=hex(V.test.chacha(key,n,m))===crypto.createCipheriv('chacha20',key,Buffer.concat([Buffer.from([1,0,0,0]),n])).update(m).toString('hex')
}
check(same.every(x=>x===300),'SHA-256、HMAC、ChaCha20 各 300 组随机数据都和 Node 一致 '+same);
const samples=['','a','中文 😀 \u0000 \\','x'.repeat(3e6),JSON.stringify({player:{名:'测试',A:50}})];
check(samples.every(s=>V.open(V.seal(s))===s),'各种内容封存后都能原样读出');
const one=V.seal(samples[4]),bad=s=>{try{V.open(s);return false}catch(e){return !!e.altered}};
let caught=0;for(let i=5;i<one.length;i++){const c=one[i]==='A'?'B':'A';if(one[i]==='='||i>one.length-3)continue;caught+=bad(one.slice(0,i)+c+one.slice(i+1))?0:1}
check(!caught,'逐个字符改动，全部被识破');check(bad(one.slice(0,-9))&&bad('RTI1.')&&bad('RTI1.@@@'),'截断和乱写的也读不出来');
check(!/player|测试|"A"/.test(one)&&V.seal(samples[4])!==one,'密文里看不到内容，同样的内容每次封存都不同');
store.set(box.key,'{"old":1}');check(V.read(box.key)==='{"old":1}','3.3.0 留下的明文进度能读');
V.write(box.key,'{"new":2}');check(V.read(box.key)==='{"new":2}'&&V.sealed(store.get('rti:'+box.key))&&store.get(box.key)==='{"old":1}','之后写进去的是密文，旧的那份不动');
store.set('rti:'+box.key,store.get('rti:'+box.key).replace(/.(?=.{20}$)/,c=>c==='x'?'y':'x'));check(V.read(box.key)===null&&V.altered(box.key),'改过的自动存档不会被当成正常的');
const f=V.wrap('{"a":1}');check(V.unwrap(f).raw==='{"a":1}'&&!V.unwrap(f).old&&V.unwrap('{"version":2}').old,'导出的文件能读回，旧版明文文件认得出来');
const t0=performance.now(),big=JSON.stringify({x:Array.from({length:900},()=>crypto.randomBytes(8).toString('hex'))});for(let i=0;i<50;i++)V.open(V.seal(big));
const ms=(performance.now()-t0)/50;check(ms<40,`一次存取 ${big.length} 字约 ${ms.toFixed(1)} 毫秒`);
console.log(fails?`没通过 ${fails} 项`:'全部通过');process.exit(fails?1:0);
