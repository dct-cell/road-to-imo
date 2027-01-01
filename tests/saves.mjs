// 旧存档：每个版本留下的存档都要能读入、接着玩、再存一次。
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {start,act,nap,up} from './lib.mjs';
const {open,check,finish}=await start(),dir=new URL('./saves/',import.meta.url);
for(const file of fs.readdirSync(dir).filter(f=>f.endsWith('.json'))){
  const page=await open(),path=fileURLToPath(new URL(file,dir)),raw=JSON.parse(fs.readFileSync(path,'utf8')).player;
  await page.setInputFiles('#readsave',path);
  await act(page,'importNow');await page.waitForFunction(()=>ui==='life');
  const paper=p=>!!p.ex&&JSON.stringify(p.ex.papers.map(b=>[b.spent,b.qs.map(q=>[q.id,q.path,q.answers])]));
  const now=JSON.parse(await page.evaluate(()=>JSON.stringify(game)));
  check(now.phase===raw.phase&&paper(now)===paper(raw),file+' 读入后进度、作答、用时都一致');
  await page.reload();await up(page);await act(page,'resume');await page.waitForFunction(()=>ui==='life');
  check(await page.evaluate(()=>game.phase)===raw.phase,file+' 刷新后能继续');
  const moved=await page.evaluate(async()=>{
    const was=game.phase;
    if(was==='exam'){if(currentQ().path<0)await control('route:0');await control('seal')}
    else if(was==='report')await control('nextPaper');
    else if(was==='event')await control('play');
    else{while(game.pending)decide(0);await control('forward')}
    await Files.holdSave({player:game});checkState(JSON.parse(JSON.stringify(game)));return game.phase
  });
  await nap(200);check(!!moved&&!page.errors.length&&!page.missing.length,file+' 接着玩到「'+moved+'」，没有报错 '+[...page.errors,...page.missing].join(' '));
  await page.context().close()
}
await finish();
