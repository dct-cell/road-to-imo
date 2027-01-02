// 跑全部检查：node tests/run.mjs [名字…]。先 node build.mjs web 打包。
import {spawn} from 'node:child_process';
import {cpus} from 'node:os';
import {fileURLToPath} from 'node:url';
const all=['vault','cards','homes','play','network','saves','curated','hall','quests','proofs','layout','careers','deck','modes','monkey'],list=process.argv.length>2?process.argv.slice(2):all;
const bad=[],queue=[...list];
await Promise.all(Array.from({length:Math.max(1,Math.min(process.env.SLOW?2:3,cpus().length>>1))},async()=>{
  for(let name;name=queue.shift();){
    const t=Date.now(),out=[],p=spawn(process.execPath,[fileURLToPath(new URL(name+'.mjs',import.meta.url))]);
    p.stdout.on('data',d=>out.push(d));p.stderr.on('data',d=>out.push(d));
    const code=await new Promise(ok=>p.on('close',ok));
    console.log(`\n${code?'✗':'✓'} ${name}  ${Math.round((Date.now()-t)/1000)} 秒\n${Buffer.concat(out).toString().trimEnd()}`);
    if(code)bad.push(name)
  }
}));
console.log(bad.length?'\n没通过：'+bad.join('、'):'\n全部通过');process.exit(bad.length?1:0);
