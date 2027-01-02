// 旧存档：每个版本留下的存档都要能读入、接着玩、再存一次。
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {start,act,nap,up,career} from './lib.mjs';
const {open,check,finish}=await start(),dir=new URL('./saves/',import.meta.url);
const sample=f=>fs.readFileSync(new URL(f,dir),'utf8'),file=(name,text)=>({name,mimeType:'application/json',buffer:Buffer.from(text)});
// 一次读几份，互不影响。
const queue=[
 async()=>{ // 更新前的进度是明文：更新后直接能继续，之后写进去的都是密文
  const page=await open(),old=sample('v3.3.0-plan.json');
  await page.evaluate(x=>{localStorage.clear();localStorage.setItem(saveName(0),x);localStorage.setItem(saveName(1),x)},old);await page.reload();await up(page);
  await act(page,'resume');await page.waitForFunction(()=>ui==='life');await nap(200);
  const r=await page.evaluate(()=>{persist();return {phase:game.phase,mark:game.stats?.oldFile,now:localStorage.getItem('rti:'+saveName(0)),was:localStorage.getItem(saveName(0)),slot:!!readSilent(1)}});
  check(r.phase==='plan'&&!r.mark&&/^RTI1\./.test(r.now)&&r.was===old&&r.slot,'更新前的进度直接能继续，写入后是密文，原来那份没动');
  // 改密文、改旧明文都不起作用
  await page.evaluate(()=>{const k=saveName(0);localStorage.setItem(k,localStorage.getItem(k).replace(/"energy":\d+/,'"energy":99'))});await page.reload();await up(page);
  check(await page.evaluate(()=>savedGame.energy)!==99,'改旧的明文：不起作用');
  const broken=await page.evaluate(()=>{const k='rti:'+saveName(0),s=localStorage.getItem(k),i=s.length>>1,x=s.slice(0,i)+(s[i]==='A'?'B':'A')+s.slice(i+1);localStorage.setItem(k,x);return x});await page.reload();await up(page);
  check(await page.evaluate(()=>!savedGame),'改密文：读不出来，不会当成正常进度');
  await page.evaluate(()=>control('saves'));check(/改动过/.test(await page.locator('#modal').innerText())&&await page.evaluate(()=>localStorage.getItem('rti:'+saveName(0)))===broken,'存档页说明有一份被改动过，其他存档还能读');
  check(await page.locator('#modal [data-act="readSlot:1"]:not(:disabled)').count()===1&&!page.errors.length,'没有报错 '+page.errors);await page.context().close()
 },
 async()=>{ // 3.4.0 里停在一道后来换过步骤的题上：这一题重来，生涯不动
  const page=await open();await career(page,10);
  const id=await page.evaluate(async()=>{const m=CATALOG.find(x=>x.rev&&x.kind==='q'&&x.min<=10);await beginPaper({n:'重做一题',enName:'Try again',revisit:m.id,drill:true,practice:true,m:1,papers:['12|1q1'],level:m.level});return m.id});
  await page.waitForFunction(()=>game.phase==='exam');
  const was=await page.evaluate(()=>{persist();const all=JSON.parse(readLocal(saveName(0))),p=all.player,q=p.ex.papers[0].qs[0],flow=q.flow;q.flow=35;storeLocal(saveName(0),JSON.stringify(all));return {flow,left:p.left,energy:p.energy,logs:p.logs.length}});
  await page.reload();await up(page);await act(page,'resume');await page.waitForFunction(()=>ui==='life');
  const r=await page.evaluate(()=>({phase:game.phase,ex:game.ex,energy:game.energy,logs:game.logs.length,said:$('toast').textContent}));
  check(was.flow>35&&r.phase==='plan'&&!r.ex&&r.energy===was.energy&&r.logs===was.logs&&/重新考/.test(r.said),'旧存档停在换过步骤的题 '+id+'：这一题重来，生涯不动');
  check(!page.errors.length,'没有报错 '+page.errors);await page.context().close()
 },
 async()=>{ // 考到一半，有一题换过步骤：只有这一题重做，用掉的时间退回；换过的题在已经交了的卷子里，整场重考
  const page=await open();await career(page,10);
  const was=await page.evaluate(async()=>{const nap=ms=>new Promise(r=>setTimeout(r,ms));for(let i=0;i<40&&game.phase!=='event';i++){if(game.phase==='year'){nextGrade();continue}if(game.pending){decide(0);continue}game.left=0;progressTime()}
   await control('play');for(let i=0;i<100&&game.phase!=='exam';i++)await nap(50);
   for(const i of [0,1]){await control('jump:'+i);const a=currentQ();await control('route:'+currentText(a).routes.findIndex(r=>!r.dead));for(let s;(s=nextItem(a));){paperDraft=s.multi?[...s.ok]:[layoutStep(a,s,a.path,written(a).length).find(k=>s.ok.includes(k))];Sheet.commit()}}
   persist();const all=JSON.parse(readLocal(saveName(0))),b=all.player.ex.papers[0];b.qs[1].flow++;storeLocal(saveName(0),JSON.stringify(all));return {papers:all.player.ex.papers.length,qs:b.qs,spent:b.spent}});
  await page.reload();await up(page);await act(page,'resume');await page.waitForFunction(()=>ui==='life');
  const r=await page.evaluate(()=>{const b=game.ex?.papers[0];return {phase:game.phase,qs:b?.qs,spent:b?.spent,said:$('toast').textContent}});
  check(r.phase==='exam'&&JSON.stringify(r.qs[0].answers)===JSON.stringify(was.qs[0].answers)&&r.qs[1].path===-1&&!r.qs[1].paid&&was.qs[1].paid>0&&r.spent===was.spent-was.qs[1].paid&&/重新做/.test(r.said),'考到一半有题换了步骤：只重做那一题，时间退回 '+[was.spent,r.spent,was.qs[1].paid]);
  const again=await page.evaluate(async()=>{const nap=ms=>new Promise(r=>setTimeout(r,ms));await control('seal');await control('nextPaper');for(let i=0;i<100&&game.phase!=='exam';i++)await nap(50);persist();const all=JSON.parse(readLocal(saveName(0)));if(all.player.ex?.pi!==1)return 'pi '+all.player.ex?.pi;all.player.ex.papers[0].qs[0].flow++;storeLocal(saveName(0),JSON.stringify(all));return ''});
  await page.reload();await up(page);await act(page,'resume');await page.waitForFunction(()=>ui==='life');
  check(!again&&await page.evaluate(()=>game.phase==='event'&&!game.ex&&/重新考/.test($('toast').textContent)),'换过的题在已经交了的卷子里：整场重考 '+again);
  check(!page.errors.length,'没有报错 '+page.errors);await page.context().close()
 },
 async()=>{ // 导出再读入
  const page=await open();await career(page,9);await page.evaluate(()=>{game.energy=37;persist();refresh()});
  const save=async()=>{const [d]=await Promise.all([page.waitForEvent('download'),page.evaluate(()=>control('export'))]);return fs.readFileSync(await d.path(),'utf8')},text=await save();
  check(/^\{"game":"road-to-imo","version":"[\d.]+","save":"RTI1\./.test(text)&&!/energy|player/.test(text),'导出的文件看不到内容');
  const other=await open();await other.setInputFiles('#readsave',file('a.json',text));await act(other,'importNow');await other.waitForFunction(()=>ui==='life');
  check(await other.evaluate(()=>game.energy===37&&!game.stats.oldFile),'换一台设备读入，和原来一样');
  const at=text.length-60,bad=text.slice(0,at)+(text[at]==='A'?'B':'A')+text.slice(at+1),was=await other.evaluate(()=>readLocal(saveName(0)));
  for(const [name,x] of [['改过的文件',bad],['不相干的文件','{"a":1}'],['不是 JSON','hello']]){
   await other.setInputFiles('#readsave',file('b.json',x));await other.waitForFunction(()=>modal.open);
   check(!await other.locator('#modal [data-act=importNow]').count()&&await other.evaluate(()=>modal.open&&modal.innerText.length>8)&&await other.evaluate(()=>readLocal(saveName(0)))===was,name+'：说明原因，当前进度没动');await other.evaluate(()=>modal.close())
  }
  await page.context().close();await other.context().close()
 },
 async()=>{ // 旧版导出的明文：能玩，不带传承和成就
  const page=await open(),x=JSON.parse(sample('v3.3.0-plan.json'));x.legacy={v:1,runs:[[5,'CHN',2]],read:[],kit:0,best:{solved:50}};
  await page.setInputFiles('#readsave',file('old.json',JSON.stringify(x)));await page.waitForSelector('#modal [data-act=importNow]');check(/不计成就/.test(await page.locator('#modal').innerText()),'旧明文存档：读入前说清楚');
  await act(page,'importNow');await page.waitForFunction(()=>ui==='life');await page.reload();await up(page);
  check(await page.evaluate(()=>savedGame?.stats.oldFile===1&&!Legacy.points()&&!Legacy.bests().solved),'能接着玩，文件里的传承和成就不带进来');await page.context().close()
 }
];
for(const file of fs.readdirSync(dir).filter(f=>f.endsWith('.json')))queue.push(async()=>{
  const page=await open(),path=fileURLToPath(new URL(file,dir)),text=fs.readFileSync(path,'utf8'),raw=JSON.parse(await page.evaluate(x=>Vault.unwrap(x).raw,text)).player;
  await page.setInputFiles('#readsave',path);
  await act(page,'importNow');await page.waitForFunction(()=>ui==='life');
  const paper=p=>!!p.ex&&JSON.stringify(p.ex.papers.map(b=>[b.spent,b.qs.map(q=>[q.id,q.path,q.answers])]));
  const now=JSON.parse(await page.evaluate(()=>JSON.stringify(game)));
  // 题卡换过步骤的，没考完的卷子要重考：生涯、成绩、能力都不变，只是回到开考前。
  const flows=await page.evaluate(ids=>Object.fromEntries(ids.map(id=>[id,cardFlow(id)])),raw.ex?.papers.flatMap(b=>b.qs.map(q=>q.id))||[]);
  const old=!!raw.ex&&!raw.ex.papers.every(b=>b.qs.every(q=>q.flow===flows[q.id])),contest=old&&!raw.ex.event.drill,done=contest&&!!raw.ex.result;
  const rest=p=>JSON.stringify(['A','N','G','C','energy','cash','bond','confidence','solved','grade','term','storyIds','misses','agenda'].map(k=>p[k]).concat([p.record.slice(p===raw&&done?1:0)]));
  if(old){
   check(now.phase===(contest?'event':raw.ex.returnPhase)&&!now.ex&&rest(now)===rest(raw),file+' 没考完的卷子重考，其余进度一致');
   check(await page.evaluate(()=>$('toast').className==='show'&&/重新考/.test($('toast').textContent)),file+' 说明要重新考');raw.phase=now.phase
  }else check(now.phase===raw.phase&&paper(now)===paper(raw)&&rest(now)===rest(raw),file+' 读入后进度、作答、用时都一致');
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
});
await Promise.all([0,1,2].map(async()=>{for(let job;job=queue.shift();)await job()}));
await finish();
