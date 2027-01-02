// 家乡：四位同学各有自己的城市，其他人不变；3.4.0 的生涯接着玩，日志也跟着改。
import {start,nap,up,act} from './lib.mjs';
const {open,check,finish}=await start(),page=await open();
const born=(id,grade,prov)=>page.evaluate(async([id,grade,prov])=>{
 game=null;ui='start';initSetup();if(id)Cast.choose(id);else setup.prov=prov;setup.grade=grade;start(setup);while(game.pending)decide(0);refresh();
 const first=game.logs.at(-1).msg,was=EN,out={cast:game.stats?.castId||0,zh:first.zh,en:first.en,lines:[1,4,7,10].map(m=>Seasons.get(game,m).line)};
 await control('menu');out.page=modal.innerText;modal.close();await control('location');out.page+=modal.innerText;modal.close();EN=false;out.town=town(game);EN=true;out.place=town(game);EN=was;return out},[id,grade,prov]);
const own={12:['温州','Wenzhou','杭州',/榕树|瓯江|糯米饭/],8:['徐州','Xuzhou','南京',/云龙|故黄河/],3:['衡水','Hengshui','石家庄',/衡水湖/],9:['衡水','Hengshui','石家庄',/衡水湖/]};
for(const [id,[zh,en,old,sign]] of Object.entries(own)){
 for(const grade of [1,8]){
  const r=await born(+id,grade),all=JSON.stringify(r);
  check(r.cast===+id&&r.town===zh&&r.place===en&&r.zh.includes(zh)&&r.en.includes(en)&&r.page.includes(zh)&&!all.includes(old)&&r.lines.some(x=>sign.test(x.zh)),`${id} 号 ${grade} 年级：所在城市、日志、天气都是${zh}`)
 }
}
for(const [id,prov,zh] of [[0,'浙江','杭州'],[0,'江苏','南京'],[0,'河北','石家庄'],[11,'','巴东县'],[2,'','洛杉矶'],[1,'','北京']]){
 const r=await born(id,8,prov);check(r.town===zh&&r.zh.includes(zh),`${id?id+' 号':'自己捏的'+prov+'角色'}还是${zh}`)
}
// 旧生涯：日志开头写着省会，读入后改过来，别的记录不动。
await born(12,8);
await page.evaluate(()=>{const m=game.logs.at(-1).msg;m.zh=m.zh.replace('温州','杭州');m.en=m.en.replace('Wenzhou','Hangzhou');game.logs.unshift({grade:8,term:1,msg:{zh:'去杭州参加集训。',en:'Off to camp in Hangzhou.'},delta:{}});persist()});
await page.reload();await up(page);await act(page,'resume');await page.waitForFunction(()=>ui==='life');await nap(200);
const logs=await page.evaluate(()=>game.logs.map(x=>x.msg));
check(/温州/.test(logs.at(-1).zh)&&/Wenzhou/.test(logs.at(-1).en)&&/杭州/.test(logs[0].zh)&&/Hangzhou/.test(logs[0].en),'旧生涯接着玩：开学那条改成温州，去杭州集训的那条不动');
const stories=await page.evaluate(()=>JSON.stringify([...document.scripts].map(s=>s.textContent).join('')).match(/石家庄的|南京的早晨|南京家里|玄武湖|西湖边/g));
check(!stories&&!page.errors.length,'剧情里没有留下旧的地名 '+(stories||'')+page.errors);
await finish();
