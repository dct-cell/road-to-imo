// 进度的保存和读取。写进浏览器、导出成文件之前都先压缩再加密，改动一个字就通不过校验。
// 游戏完全在玩家自己的设备上运行，代码也是公开的：这能挡住直接改存档，挡不住肯花工夫破解的人。
// 加密用 ChaCha20，校验用 HMAC-SHA256。格式和密钥定了就不能改，否则玩家的存档全都读不出来。
const STORE='road-imo-v2-2026',uiLangKey='road-imo-locale';
const Vault=(()=>{
 const MARK='RTI1.',utf=new TextEncoder(),text=new TextDecoder('utf-8',{fatal:true});
 const join=(...x)=>{const b=new Uint8Array(x.reduce((n,a)=>n+a.length,0));let i=0;for(const a of x){b.set(a,i);i+=a.length}return b};

 // ---------- SHA-256 与 HMAC
 const K=(()=>{const k=[];for(let n=2;k.length<64;n++){let p=true;for(let d=2;d*d<=n;d++)if(n%d===0){p=false;break}if(p)k.push(n)}return k})();
 const frac=x=>Math.floor((x-Math.floor(x))*4294967296)>>>0;
 const ROUND=Uint32Array.from(K,p=>frac(Math.cbrt(p))),INIT=Uint32Array.from(K.slice(0,8),p=>frac(Math.sqrt(p)));
 function sha(m){
  const n=m.length,size=(n+72)>>6<<6,b=new Uint8Array(size),v=new DataView(b.buffer),h=INIT.slice(),w=new Uint32Array(64);
  b.set(m);b[n]=128;v.setUint32(size-8,Math.floor(n/536870912));v.setUint32(size-4,n<<3>>>0);
  const r=(x,k)=>x>>>k|x<<32-k;
  for(let o=0;o<size;o+=64){
   for(let i=0;i<16;i++)w[i]=v.getUint32(o+4*i);
   for(let i=16;i<64;i++){const a=w[i-15],c=w[i-2];w[i]=w[i-16]+(r(a,7)^r(a,18)^a>>>3)+w[i-7]+(r(c,17)^r(c,19)^c>>>10)}
   let [a,c,d,e,f,g,i,j]=h;
   for(let k=0;k<64;k++){
    const t1=j+(r(f,6)^r(f,11)^r(f,25))+(f&g^~f&i)+ROUND[k]+w[k]|0,t2=(r(a,2)^r(a,13)^r(a,22))+(a&c^a&d^c&d)|0;
    j=i;i=g;g=f;f=e+t1|0;e=d;d=c;c=a;a=t1+t2|0
   }
   [a,c,d,e,f,g,i,j].forEach((x,k)=>{h[k]+=x})
  }
  const out=new Uint8Array(32),z=new DataView(out.buffer);h.forEach((x,k)=>z.setUint32(4*k,x));return out
 }
 function hmac(key,m){
  const k=new Uint8Array(64);k.set(key.length>64?sha(key):key);
  return sha(join(k.map(x=>x^92),sha(join(k.map(x=>x^54),m))))
 }

 // ---------- ChaCha20（RFC 8439）
 function chacha(key,nonce,data){
  const out=new Uint8Array(data.length),k=new DataView(key.buffer,key.byteOffset,32),n=new DataView(nonce.buffer,nonce.byteOffset,12),s=new Uint32Array(16),x=new Uint32Array(16);
  s.set([0x61707865,0x3320646e,0x79622d32,0x6b206574]);
  for(let i=0;i<8;i++)s[4+i]=k.getUint32(4*i,true);
  s[12]=1;for(let i=0;i<3;i++)s[13+i]=n.getUint32(4*i,true);
  const q=(a,b,c,d)=>{
   x[a]+=x[b];x[d]^=x[a];x[d]=x[d]<<16|x[d]>>>16;x[c]+=x[d];x[b]^=x[c];x[b]=x[b]<<12|x[b]>>>20;
   x[a]+=x[b];x[d]^=x[a];x[d]=x[d]<<8|x[d]>>>24;x[c]+=x[d];x[b]^=x[c];x[b]=x[b]<<7|x[b]>>>25
  };
  for(let o=0;o<data.length;o+=64,s[12]++){
   x.set(s);
   for(let i=0;i<10;i++){q(0,4,8,12);q(1,5,9,13);q(2,6,10,14);q(3,7,11,15);q(0,5,10,15);q(1,6,11,12);q(2,7,8,13);q(3,4,9,14)}
   for(let i=0;i<64&&o+i<data.length;i++)out[o+i]=data[o+i]^(x[i>>2]+s[i>>2]>>>8*(i&3))
  }
  return out
 }

 // ---------- 封存与打开：标记 + base64(随机数 12 | 密文 | 校验 32)
 const root=sha(join(utf.encode('road-to-imo/save/v1'),Uint8Array.from(ROUND,(x,i)=>x>>>i%24)));
 const lock=hmac(root,utf.encode('lock')),stamp=hmac(root,utf.encode('stamp'));
 const pack=b=>{let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)};
 const unpack=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const broken=()=>Object.assign(Error(t('这份存档被改动过，读不了。','This save has been altered and cannot be read.')),{altered:true});
 function seal(s){
  const nonce=crypto.getRandomValues(new Uint8Array(12)),body=join(nonce,chacha(lock,nonce,fflate.deflateSync(utf.encode(s))));
  return MARK+pack(join(body,hmac(stamp,body)))
 }
 function open(s){
  let b;try{b=unpack(s.slice(MARK.length))}catch{throw broken()}
  if(b.length<45)throw broken();
  const body=b.subarray(0,-32),tag=hmac(stamp,body);let diff=0;
  for(let i=0;i<32;i++)diff|=tag[i]^b[body.length+i];
  if(diff)throw broken();
  return text.decode(fflate.inflateSync(chacha(lock,body.slice(0,12),body.subarray(12))))
 }
 const sealed=s=>typeof s==='string'&&s.startsWith(MARK);

 // ---------- 浏览器里的进度：新的写在 rti: 开头的名字下。没有新的，就读 3.3.0 及以前留下的明文。
 const fresh=new Map(),altered=new Set(),plain=k=>k===uiLangKey;
 function write(k,v){
  try{
   if(plain(k)){localStorage.setItem(k,v);return true}
   const s=seal(String(v));localStorage.setItem('rti:'+k,s);fresh.set(k,[s,String(v)]);altered.delete(k);return true
  }catch{return false}
 }
 function read(k){
  try{
   if(plain(k))return localStorage.getItem(k);
   const s=localStorage.getItem('rti:'+k);
   if(s==null)return localStorage.getItem(k);
   if(fresh.get(k)?.[0]===s)return fresh.get(k)[1];
   const v=open(s);fresh.set(k,[s,v]);return v
  }catch(e){if(e?.altered)altered.add(k);return null}
 }

 // ---------- 导出的文件。3.3.0 及以前导出的是明文，照样能读，读入后会标明是旧版存档。
 const wrap=s=>JSON.stringify({game:'road-to-imo',version:VERSION,save:seal(s)});
 function unwrap(s){
  let x;try{x=JSON.parse(s)}catch{throw Error(t('这不是走向IMO 的存档文件。','This is not a Road to the IMO save.'))}
  return sealed(x?.save)?{raw:open(x.save),old:false}:{raw:s,old:true}
 }
 return {seal,open,sealed,read,write,wrap,unwrap,altered:k=>altered.has(k),test:{sha,hmac,chacha}}
})();
const storeLocal=Vault.write,readLocal=Vault.read;
