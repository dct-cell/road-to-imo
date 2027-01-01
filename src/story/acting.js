/* Stable visual choices independent of the contest RNG, browser language and
   saved math. Every grade band, season and action has its own illustration. */
const Acting=(()=>{
 const seasons=['spring','summer','autumn','winter'];
 const poses=[['上学','On the way'],['思考','Thinking'],['钻研','Studying'],['网课','Online class'],['交流','Discussion'],['考试','Exam day'],['喜悦','Celebrating'],['受挫','A setback'],['休息','A break']];
 const title=n=>t(...poses[n]);
 const group=(p,k,i)=>k==='coach'?'teach'+'ABC'[i]:k==='peerYoung'||k==='peerOlder'?'peer'+'ABC'[i]:k;
 const frame=(k,g,s,a)=>k+'V'+g+s+a;
 const lookup=(k,g,s,a)=>ART_IDS.has(frame(k,g,s,a))?frame(k,g,s,a):'';


 function duet(p,place,other,beat){
   if(beat==='yes')return [0,8];
   if(beat==='no')return [1,4];
   if(beat==='confide')return [4,1];
   const picking={
     origami:[[1,2],[2,4]],online:[[3,4],[1,3]],exams:[[5,1],[1,5]],
     teamwork:[[2,4],[4,2]],library:[[1,2],[2,1]],bus:[[8,1],[1,8]],
     quiet:[[1,8],[8,4]],festival:[[0,4],[4,6]],class:[[1,4],[4,2]],
     leaving:[[8,0],[0,1]],outdoor:[[0,8],[8,0]],camp:[[4,1],[2,4]],
     sunset:[[0,1],[1,4]]
   };
   const options=picking[place]||[[1,4],[4,1]];
   const combo=options[((p.grade||1)+(p.term||0)+(other==='peer'?1:0))%2];
   if(beat==='meet')return combo;
   if(place==='online')return [3,3];
   if(place==='exams')return [4,1];
   if(place==='library'||place==='origami')return [2,4];
   if(place==='quiet'||place==='leaving')return [8,1];
   return beat==='a'?[4,8]:[8,4]
 }
 function cue(scene,p){
   if(typeof scene==='string'&&/^scene[0-8]$/.test(scene))return Number(scene[5]);
   if(Number.isInteger(scene)&&scene>=0&&scene<9)return scene;
   if(scene==='arrival')return 0;
   if(['win','team','egmo','direct','next','success'].includes(scene))return 6;
   if(['failure','cut','egmonot'].includes(scene))return 7;
   if(scene==='exam'||scene==='mock'||scene==='event')return 5;
   if(scene==='video'||scene==='online')return 3;
   if(scene==='rest')return 8;
   if(scene==='study'||scene==='letter')return 2;
   if(scene==='coach'||scene==='talk'||scene==='peer'||scene==='mentor')return 4;
   if(scene==='pal')return [4,8,1,6][((p.term||1)+p.grade)%4];
   if(scene==='five')return (p.term||0)%2?1:2;
   if(scene==='desk')return [1,0,4,8][((p.grade||1)+(p.term||1))%4];
   if(!scene)return 0;
   const story=SCENES.find(x=>x.id===scene);
   if(!story)return 0;
   const key=story.title.zh+' '+story.text.zh;
   if(/落选|不及格|没及格|考砸|失落|排名落|输给|失利|没有入选|发愁|沮丧/.test(key))return 7;
   if(/庆祝|入选了|领奖|获奖|奖牌|成功了/.test(key))return 6;
   if(/网课|网络|录播|电脑|缓存|线上|直播|屏幕|耳机/.test(key))return 3;
   if(/午睡|午休|散步|休息|吃饭|早餐|饭盒|放学|走走/.test(key))return 8;
   if(/答题卡|考场|倒计时|开考|计时|模拟卷|参赛证/.test(key))return 5;
   if(/讲台|讨论|说给|讲给|请教|互评|同桌|解释/.test(key))return 4;
   if(/练习|推导|证明|计算|草稿/.test(key))return 2;
   return [0,1,4,2,1,8][Math.abs((p.grade||0)+(p.term||0)+scene.length)%6]
 }
 function image(p,k,i,s,scene){
    const actor=group(p,k,i),grade=Cast.stage(p),normal=seasons.indexOf(s.season);
    if(scene==='portrait')return '';
    const intent=cue(scene,p),weather=s.outfit==='warm'&&normal!==3?3:
        s.outfit==='light'&&(normal===3||normal===0&&s.place==='tropic')?1:normal;
    const climateChoice=scene==='gallery'||typeof scene==='number'?normal:weather;
    return lookup(actor,grade,climateChoice,intent)||lookup(actor,grade,normal,intent)
 }
 function gallery(p,g,month){
    const sample=Seasons.get(p,month),key=Cast.art(p);
    const tiles=poses.map((_,j)=>[lookup(key,g,seasons.indexOf(sample.season),j),j]).filter(x=>!!x[0]);
    return tiles
 }
 return {group,image,lookup,frame,gallery,title,cue,duet}
})();
