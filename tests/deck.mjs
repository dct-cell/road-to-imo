// undefined 在英文题面里是正常单词，只在中文里查。
// 两万八千多道题全部发一遍：标准和简单、中文和英文，都要能显示、能答、能讲评。分几页同时跑。
import {start,up} from './lib.mjs';
import {cpus} from 'node:os';
const {open,check,finish}=await start(),n=Math.max(2,Math.min(4,cpus().length>>1));
const done=await Promise.all(Array.from({length:n},async(_,k)=>{
  const page=await open({reducedMotion:'reduce'});await page.evaluate(()=>Sound.toggle()); // 不然每道题都撒一次花、响一次
  const r=await page.evaluate(async([k,n])=>{
    // 同一段公式只排一次，免得同一道题的题面每走一步都重排。
    const draw=katex.renderToString,memo=new Map();katex.renderToString=(x,o)=>{const k=JSON.stringify(o)+x;let h=memo.get(k);if(h===undefined)memo.set(k,h=draw(x,o));return h};
    const bad=[],packs=[...new Set(CATALOG.map(x=>x.b))].filter((_,i)=>i%n===k);let seen=0,odd=0;
    const by=new Map();for(const x of CATALOG){if(!by.has(x.b))by.set(x.b,[]);by.get(x.b).push(x)}
    initSetup(false);initLab();ui='lab';lab.grade=10;const base=[false,true].map(easy=>{lab.easy=easy;return labProfile()});
    for(const b of packs){
      const list=by.get(b);memo.clear();await Files.hold(list.map(x=>x.id));
      for(const m of list)for(const easy of [0,1]){
        seen++;const at=m.id+(easy?' 简单':' 标准');
        try{
          const p=base[easy],e={n:'检查',enName:'Check',set:[m.id],drill:true,practice:true,train:true,seed:parseInt(m.id.slice(0,6),16),m:1,papers:[m.kind==='p'?'60|1p7':'30|1q1'],level:3};
          game=p;p.phase='exam';p.ex=rollPaper(p,e,e.seed,[]);p.ex.returnPhase='plan';ui='life';activeCards.clear();await hydrate();
          const a=p.ex.papers[0].qs[0];let q=currentText(a);
          const ways=q.routes.filter(r=>!r.dead),alive=ways.length,dead=q.routes.length-alive;
          if(!alive)bad.push(at+' 没有走得通的方法');if(easy&&(!dead||q.routes.some(r=>!r.move)))bad.push(at+' 方法选项不全');
          if(easy&&new Set(q.routes.map(r=>r.move)).size<q.routes.length)bad.push(at+' 有重复的方法');
          const near=(x,re)=>{const z=x.replace(/<[^>]*>/g,' '),i=z.search(re);return i<0?'':z.slice(Math.max(0,i-50),i+50).replace(/\s+/g,' ')};
          const show=()=>{for(const en of [false,true]){EN=en;const h=Sheet.view();for(const x of [h.problem,h.step]){const w=near(x,en?/\[object|NaN(?![a-z])/:/undefined|\[object|NaN(?![a-z])/);if(w)bad.push(at+(en?' en':' zh')+' 显示异常：'+w)}if(h.step.includes('katex-error'))bad.push(at+' 公式错误')}EN=false};
          show();
          if(easy)a.path=q.routes.findIndex(r=>!r.dead);
          else{
            a.path=q.routes.findIndex(r=>!r.dead);a.answers[a.path]=[];
            for(let s,g=0;(s=nextItem(a))&&g++<30;){
              const v=s.digits?null:layoutStep(a,s,a.path,written(a).length),ok=s.digits?s.ok:s.ok.filter(i=>v.includes(i));
              if(!ok.length||s.multi&&ok.length!==s.ok.length)bad.push(at+' 正确选项没有发出来');
              if(v&&new Set(v.map(i=>s.options[i])).size<v.length)bad.push(at+' 有重复的选项');
              if(v&&v.length-ok.length<1&&!s.method&&!s.multi)odd++;
              show();a.answers[a.path].push(s.multi?[...s.ok]:[ok[0]])
            }
          }
          if(scoreAnswer(a)!==a.points)bad.push(at+' 全对却没拿满分 '+scoreAnswer(a));
          Object.assign(currentPaper(),{closed:true,score:a.points});a.mark=a.points;p.phase='report';p.ex.result=null;p.ex.score=a.points;Result.show(true);
          for(const en of [false,true]){EN=en;const h=Result.view().panel;const w=near(h,en?/\[object/:/undefined|\[object/);if(w)bad.push(at+(en?' en':' zh')+' 讲评异常：'+w)}EN=false
        }catch(x){EN=false;bad.push(at+' '+String(x?.stack||x).slice(0,260))}
      }
    }
    return {seen,odd,bad}
  },[k,n]);
  return {...r,errors:page.errors}
}));
const bad=done.flatMap(x=>x.bad),seen=done.reduce((s,x)=>s+x.seen,0),kinds={};for(const b of bad){const k=b.replace(/^\S+ /,'').slice(0,90);(kinds[k]??=[]).push(b.split(' ')[0])}
for(const [k,v] of Object.entries(kinds).sort((a,b)=>b[1].length-a[1].length).slice(0,20))console.log('   ',v.length,k,v.slice(0,3).join(' '));
check(!bad.length,`发了 ${seen} 次题，中英文各显示一遍，${bad.length} 处有问题`);check(!done.some(x=>x.errors.length),'页面没有报错 '+done.flatMap(x=>x.errors).slice(0,3));
await finish();
