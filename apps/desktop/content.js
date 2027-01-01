// 游戏内容从哪里读、怎么更新。安装包里自带一份，更新下来的文件放在 dir 里，按校验值命名。
// 安卓版的 Content.java 是同一套规则，改这里要一起改。
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const SHELL=1,TRIES=2,STALL=30000;
const sha=b=>createHash('sha256').update(b).digest('hex');
const newer=(a,b)=>{const x=String(a).split('.').map(Number),y=String(b).split('.').map(Number);for(let i=0;i<3;i++)if((x[i]||0)!==(y[i]||0))return (x[i]||0)>(y[i]||0);return false};
const clean=files=>Object.entries(files).every(([p,[h,n]])=>/^[\w-][\w./-]*$/.test(p)&&!p.includes('..')&&/^[0-9a-f]{64}$/.test(h)&&Number.isSafeInteger(n));

class Content{
  constructor({bundled,dir,site,fetch}){
    Object.assign(this,{bundled,dir,site,fetch});
    const info=JSON.parse(fs.readFileSync(path.join(bundled,'version.json'),'utf8'));
    this.base={version:info.version,files:JSON.parse(fs.readFileSync(path.join(bundled,'files.json'),'utf8'))};
    this.inside=new Map(Object.entries(this.base.files).map(([p,[h]])=>[h,p]));
    this.now=this.base
  }
  at(...p){return path.join(this.dir,...p)}
  load(name){try{return JSON.parse(fs.readFileSync(this.at(name),'utf8'))}catch{return null}}
  // 先写临时文件再改名，写到一半断电也不会留下坏文件。
  store(name,data){fs.mkdirSync(path.dirname(this.at(name)),{recursive:true});fs.writeFileSync(this.at(name+'.part'),data);fs.renameSync(this.at(name+'.part'),this.at(name))}
  drop(bad){
    const a=this.load('active.json');
    if(bad&&a)this.store('bad.json',JSON.stringify({id:a.id}));
    fs.rmSync(this.at('active.json'),{force:true});this.now=this.base
  }
  has([hash,size]){if(this.inside.has(hash))return true;try{return fs.statSync(this.at('blobs',hash)).size===size}catch{return false}}
  // 每次打开首页时决定用哪一版。新内容连开两次都没能进首页，就退回自带的。
  choose(){
    const a=this.load('active.json');this.now=this.base;this.fresh=false;
    if(!a)return;
    if(!newer(a.version,this.base.version)||!clean(a.files||{})||!Object.values(a.files).every(f=>this.has(f)))return this.drop();
    if(!a.ok){
      if(a.tries>=TRIES)return this.drop(true);
      a.tries=(a.tries||0)+1;this.store('active.json',JSON.stringify(a));this.fresh=true
    }
    this.now=a
  }
  booted(){
    if(!this.fresh)return;
    this.fresh=false;this.now.ok=true;this.store('active.json',JSON.stringify(this.now));
    const keep=new Set(Object.values(this.now.files).map(([h])=>h));
    for(const f of fs.readdirSync(this.at('blobs')))if(!keep.has(f))fs.rmSync(this.at('blobs',f),{force:true})
  }
  async read(p){
    const f=this.now.files[p];if(!f)return null;
    const own=this.inside.get(f[0]);
    return fs.promises.readFile(own?path.join(this.bundled,own):this.at('blobs',f[0]))
  }
  // 30 秒没有新数据才算断了，网慢不算。
  async get(p,mark,step=()=>{}){
    for(let k=0;;k++){
      const stop=new AbortController();let clock;const wait=()=>{clearTimeout(clock);clock=setTimeout(()=>stop.abort(),STALL)};
      try{
        wait();const r=await this.fetch(this.site+p+'?v='+mark,{signal:stop.signal,cache:'no-store'});
        if(!r.ok)throw Error(p+' '+r.status);
        const parts=[];let n=0;
        for(const s=r.body.getReader();;){const {done,value}=await s.read();if(done)break;wait();parts.push(value);n+=value.length;step(n)}
        return Buffer.concat(parts)
      }catch(e){step(0);if(k===2)throw e;await new Promise(ok=>setTimeout(ok,1000*3**k))}
      finally{clearTimeout(clock)}
    }
  }
  async check(){
    const v=JSON.parse(await this.get('version.json',Date.now()));
    if(!newer(v.version,this.now.version))return null;
    if(!(v.shell<=SHELL)||this.load('bad.json')?.id===v.files)return {version:v.version,reinstall:true};
    const list=await this.get('files.json',v.files.slice(0,10));
    if(sha(list)!==v.files)throw Error('网站正在更新');
    const files=JSON.parse(list);if(!clean(files))throw Error('files.json 不对');
    const todo=new Map(Object.entries(files).filter(([,f])=>!this.has(f)).map(([p,f])=>[f[0],[p,f]]));
    this.next={version:v.version,id:v.files,files,todo:[...todo.values()]};
    return {version:v.version,size:this.next.todo.reduce((n,[,f])=>n+f[2],0)}
  }
  async update(step=()=>{}){
    await this.check();const next=this.next;if(!next)throw Error('没有新版');
    const total=next.todo.reduce((n,[,f])=>n+f[2],0)||1,got=new Map(),queue=[...next.todo];
    const show=()=>step([...got.values()].reduce((a,b)=>a+b,0)/total);
    await Promise.all(Array.from({length:6},async()=>{
      for(let x;x=queue.shift();){
        const [p,[hash,size,wire]]=x;
        try{
          const b=await this.get(p,hash.slice(0,10),n=>{got.set(p,Math.min(1,n/size)*wire);show()});
          if(sha(b)!==hash)throw Error(p+' 校验不对');
          this.store('blobs/'+hash,b);got.set(p,wire);show()
        }catch(e){queue.length=0;throw e}
      }
    }));
    this.store('active.json',JSON.stringify({version:next.version,id:next.id,files:next.files,tries:0}))
  }
}
module.exports={Content,newer};
