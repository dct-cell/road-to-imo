// 发布前查安装包：不能带密钥、密码、邮箱或本机路径。
//   node tests/private.mjs <app.asar | apk | 文件夹>…
// 有环境变量 ROAD_KEY_PASS 时，连签名密码一起查。只报位置，不打印查到的内容。
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {execFileSync} from 'node:child_process';
const rules=[
  ['私钥',/BEGIN [A-Z ]*PRIVATE KEY/],
  ['本机路径',/(?<![A-Za-z0-9.])\/(Users\/[A-Za-z0-9_.-]+|home\/[a-z]+)\/|[A-Z]:\\Users\\[A-Za-z0-9_.-]+\\/],
  ['邮箱',/[A-Za-z0-9][A-Za-z0-9._+-]{3,}@(gmail|icloud|qq|163|126|outlook|hotmail|foxmail|me|mails?\.[a-z]+\.edu)\.(com|cn)\b/],
];
const pass=process.env.ROAD_KEY_PASS,badName=/\.(p12|pem|jks|keystore|env)$|密码|^id_rsa/;
let seen=0,bad=0;const say=(what,where)=>{bad++;console.log(`  ✗ ${what}：${where}`)};
function read(file,name){
  const text=fs.readFileSync(file).toString('latin1');seen+=text.length;
  for(const [what,re] of rules)if(re.test(text))say(what,name);
  if(pass&&text.includes(Buffer.from(pass).toString('latin1')))say('签名密码',name)
}
for(const target of process.argv.slice(2)){
  const size=seen;let dir=target,tmp;
  if(!fs.existsSync(target)){say('找不到文件',target);continue}
  if(target.endsWith('.apk')){read(target,target);dir=tmp=fs.mkdtempSync(path.join(os.tmpdir(),'apk-'));execFileSync('unzip',['-q',target,'-d',tmp])}
  if(fs.statSync(dir).isDirectory()){for(const f of fs.readdirSync(dir,{recursive:true})){const p=path.join(dir,f);if(!fs.statSync(p).isFile())continue;if(badName.test(path.basename(f)))say('不该有的文件',f);read(p,f)}}
  else{
    read(dir,target);
    // asar 开头是一份文件清单。
    if(target.endsWith('.asar')){const b=fs.readFileSync(target),walk=(n,at)=>{for(const [k,v] of Object.entries(n.files)){if(v.files)walk(v,at+k+'/');else if(badName.test(k))say('不该有的文件',at+k)}};walk(JSON.parse(b.subarray(16,16+b.readUInt32LE(12)).toString('utf8')),'')}
  }
  if(tmp)fs.rmSync(tmp,{recursive:true,force:true});
  if(seen-size<5e6)say('内容太少，没查到东西',target)
}
if(!seen)say('没有指定文件','');
console.log(bad?`没通过 ${bad} 项`:`  ✓ 安装包里没有私人信息，查了 ${(seen/1e6).toFixed(0)} MB`);process.exit(bad?1:0);
