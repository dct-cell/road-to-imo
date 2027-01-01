// 打包 apk，只用安卓 SDK 自带的工具，不用 Gradle。先在工程根目录运行 node build.mjs web。
//   node apps/android/build.mjs          →  dist/apps/road-to-imo-android.apk       正式版，要签名密钥
//   node apps/android/build.mjs check    →  dist/apps/road-to-imo-android-check.apk 检查用，可以调试
// 需要环境变量 ANDROID_HOME；正式版还要 ROAD_KEY（密钥文件）和 ROAD_KEY_PASS（密码）。
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.join(here,'../..'),check=process.argv[2]==='check';
const sdk=process.env.ANDROID_HOME||process.env.ANDROID_SDK_ROOT,num=s=>s.split('.').map(Number),last=d=>fs.readdirSync(path.join(sdk,d)).filter(x=>/^[\d.]+$/.test(x)).sort((a,b)=>{const x=num(a),y=num(b);return x[0]-y[0]||x[1]-y[1]||x[2]-y[2]}).pop();
if(!sdk)throw Error('没有找到安卓 SDK，请设置 ANDROID_HOME');
const tools=path.join(sdk,'build-tools',last('build-tools')),jar=path.join(sdk,'platforms/android-36/android.jar');
const run=(cmd,...args)=>execFileSync(cmd,args,{stdio:['ignore','inherit','inherit']}),tool=(n,...a)=>run(path.join(tools,n),...a);
const out=path.join(root,'dist/apps'),tmp=path.join(root,'dist/android-'+(check?'check':'release')),at=(...p)=>path.join(tmp,...p);
fs.rmSync(tmp,{recursive:true,force:true});fs.mkdirSync(at('assets'),{recursive:true});fs.mkdirSync(out,{recursive:true});
fs.cpSync(path.join(root,'dist/web'),at('assets/web'),{recursive:true});
for(const f of ['share.jpg','download.html','download.js','.nojekyll'])fs.rmSync(at('assets/web',f),{force:true});
fs.copyFileSync(path.join(here,'shell/shell.js'),at('assets/shell.js'));
const {version}=JSON.parse(fs.readFileSync(path.join(root,'dist/web/version.json'),'utf8')),[a,b,c]=num(version),code=a*10000+b*100+c;
tool('aapt2','compile','--dir',path.join(here,'res'),'-o',at('res.zip'));
tool('aapt2','link','-I',jar,'--manifest',path.join(here,'AndroidManifest.xml'),'-A',at('assets'),'--java',at('gen'),'--min-sdk-version','26','--target-sdk-version','35','--version-code',String(code),'--version-name',version,
  ...['avif','webp','bin','png'].flatMap(x=>['-0',x]),...(check?['--debug-mode']:[]),'-o',at('base.apk'),at('res.zip'));
const files=(d,x)=>fs.readdirSync(d,{recursive:true}).filter(f=>f.endsWith(x)).map(f=>path.join(d,f));
run('javac','-encoding','UTF-8','-source','11','-target','11','-Xlint:-options','-classpath',jar,'-d',at('classes'),...files(path.join(here,'java'),'.java'),...files(at('gen'),'.java'));
tool('d8','--release','--lib',jar,'--min-api','26','--output',tmp,...files(at('classes'),'.class'));
run('zip','-q','-j',at('base.apk'),at('classes.dex'));
tool('zipalign','-f','-P','16','4',at('base.apk'),at('aligned.apk'));
const apk=path.join(out,check?'road-to-imo-android-check.apk':'road-to-imo-android.apk');
let key=process.env.ROAD_KEY,pass='env:ROAD_KEY_PASS';
if(check){key=at('check.p12');pass='pass:checkonly';run('keytool','-genkeypair','-keystore',key,'-storetype','PKCS12','-storepass','checkonly','-alias','road','-keyalg','RSA','-keysize','2048','-validity','30','-dname','CN=check')}
if(!key)throw Error('正式版要用签名密钥，请设置 ROAD_KEY 和 ROAD_KEY_PASS');
tool('apksigner','sign','--ks',key,'--ks-type','PKCS12','--ks-pass',pass,'--out',apk,at('aligned.apk'));
tool('apksigner','verify','--print-certs',apk);
fs.rmSync(tmp,{recursive:true,force:true});for(const f of [apk+'.idsig'])fs.rmSync(f,{force:true});
console.log(`${path.relative(root,apk)}  ${(fs.statSync(apk).size/1e6).toFixed(1)} MB  版本 ${version}（${code}）`);
