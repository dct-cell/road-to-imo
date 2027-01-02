// 从不同年级开始，两种模式各打到结局。正式比赛里不应出现精选题。
import {start} from './lib.mjs';
const {open,check,finish}=await start();
await Promise.all([[1],[7],[10],[1,1],[10,1]].map(async([from,easy])=>{
  const page=await open(),grade=(easy?'简单 ':'')+from;
  const r=await page.evaluate(async([g,easy])=>{
    const nap=ms=>new Promise(r=>setTimeout(r,ms)),out={papers:0,years:0,curated:0,stop:'',got:0,total:0,events:new Set(),odd:[],duels:0},t0=performance.now();
    game=null;ui='start';initSetup();setup.grade=g;setup.easy=!!easy;await start(setup);
    const look=()=>[game.phase,game.grade,game.term,game.pending,game.ex?.pi,JSON.stringify(game.event||''),document.querySelector('#app .mainAct')?.dataset.act,app.innerText.length].join('|');
    while(game.phase!=='end'){
      if(Goals.open(game)){const list=Goals.offers(game),again=Goals.offers(JSON.parse(JSON.stringify(game)));if(list.length!==3||JSON.stringify(list)!==JSON.stringify(again))out.odd.push('目标 '+JSON.stringify(list));const i=Math.floor(Math.random()*3);await control('goals');if(modal.querySelectorAll('.choice').length!==list.length)out.odd.push('目标窗口');modal.close();await control('goalTake:'+i);if(!Goals.now(game)||Goals.open(game))out.odd.push('没定成目标')}
      if(performance.now()-t0>150000){out.stop='超时，停在 '+look();break}
      if(game.pending){decide(0);continue}
      if(game.phase==='exam'){
        out.papers++;
        if(ContestPool.official(game.ex.event))out.curated+=currentPaper().qs.filter(q=>currentMeta(q).curated).length;
        // 大约答对八成半，好走到更多赛事。
        for(const a of currentPaper().qs){if(Math.random()<.15)continue;if(a.path<0)a.path=currentText(a).routes.findIndex(x=>!x.dead);if(a.path<0||a.easy)continue;a.answers[a.path]??=[];for(let s;(s=nextItem(a));)a.answers[a.path].push(s.multi?[...s.ok]:[s.ok[0]])}
        await control('seal');continue
      }
      if(game.phase==='report'){if(!currentPaper().counted){currentPaper().counted=1;out.got+=currentPaper().score;out.total+=currentPaper().total;out.events.add(titleOf(game.ex.event))}const ex=game.ex,rv=ex.result;
        // 对手：重读存档分数不变，没有超过满分；入选名单和自己的去留对得上。
        if(rv&&rv.rival!=null){out.duels++;const copy=JSON.parse(JSON.stringify(ex)),x=Rival.shown(ex);if(JSON.stringify(x)!==JSON.stringify(Rival.shown(copy))||x.score>ex.max||x.papers.some((b,i)=>b.some((v,j)=>v<0||v>ex.papers[i].qs[j].points)))out.odd.push('对手分数 '+JSON.stringify(x));if(!document.querySelector('.rivalCard')||/undefined|\{/.test(document.querySelector('.rivalCard').innerText))out.odd.push('对手卡片')}
        if(rv?.rank){const at=rv.rank.findIndex(z=>z.me),n=ex.event.side==='girls'?4:6;if((at<n)!==!!rv.pass)out.odd.push('名单第 '+(at+1)+'，'+rv.pass+' '+JSON.stringify(rv.rank.map(z=>z.percent)))}
        delete currentPaper().counted;await control('nextPaper');continue}
      if(game.phase==='year')out.years++;
      const was=look(),m=document.querySelector('#app .mainAct')||document.querySelector('#app [data-act=forward]');
      if(!m){out.stop='没有可点的按钮：'+was;break}
      await control(m.dataset.act);
      if(modal.open){const d=modal.querySelector('.mainAct');if(d)await control(d.dataset.act);modal.close()}
      for(let i=0;i<40&&look()===was;i++)await nap(50);
      if(look()===was){out.stop='点了没反应：'+was;break}
    }
    await Files.holdSave({player:game});checkState(JSON.parse(JSON.stringify(game)));out.end=game.phase;out.met=Goals.met(game);out.events=[...out.events];return out
  },[from,easy]);
  check(r.end==='end'&&!r.stop,`${grade} 年级开始：${r.papers} 份卷子、${r.years} 次学年总结，到达结局 ${r.stop}`);
  check(r.got>r.total*.5,`${grade} 年级：得分 ${r.got}/${r.total}，考过 ${r.events.join('、')}`);
  check(!r.odd.length&&r.duels>0,`${grade} 年级：和对手考了 ${r.duels} 场，完成 ${r.met} 个学年目标 ${r.odd.slice(0,3).join('；')}`);
  check(r.curated===0,`${grade} 年级：正式比赛没有混入精选题`);
  check(!page.errors.length&&!page.missing.length,`${grade} 年级：没有报错和缺文件 `+[...page.errors,...page.missing].slice(0,3).join(' '))
}));
await finish();
