// Local-only counters and puzzles for practice. The activities never receive the answer key.
const RoadPrimaryTools = (() => {
  'use strict';
  const scenes = new Map();
  const add = (uid,title,cue,one,two,build) => {
    if (scenes.has(uid)) throw new Error('Duplicate activity');
    scenes.set(uid,{title,cue,one,two,build});
  };
  const html = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  const many = (n,f) => Array.from({length:Math.max(0,Math.min(90,n))},(_,i)=>f(i)).join('');
  const piece = (n,i) => !!(n & (1<<i));
  const count = mask => { let n=0; while(mask){mask&=mask-1;n++;} return n; };
  const flip = (n,i) => n ^ (1<<i);
  const strip = (...a) => '<div class="am-line">'+a.join('')+'</div>';
  const grid = (...a) => '<div class="am-grid">'+a.join('')+'</div>';
  const stack = (...a) => '<div class="am-stack">'+a.join('')+'</div>';
  const css = `
  .imo-aid{--ai-ink:#192e53;--ai-quiet:#435979;--ai-stroke:#cbd9ea;--ai-blue:#3954ad;--ai-gold:#ffd780;
    position:relative;isolation:isolate;display:block;box-sizing:border-box;width:100%;max-width:100%;min-width:0;container-type:inline-size;
    color:var(--ai-ink);font-family:var(--ui,system-ui,sans-serif);font-size:14px;font-weight:500;
    text-align:start;line-height:1.55;overflow-wrap:anywhere;letter-spacing:normal;
    margin:12px 0;background:linear-gradient(143deg,#edf3ff 0%,#f8fbff 58%,#f3f9fa 100%);
    border:1px solid var(--ai-stroke);border-radius:17px;padding:14px;font-variant-numeric:tabular-nums;}
  .imo-aid *{box-sizing:border-box;min-width:0;}
  .imo-aid .am-head,.imo-aid .am-line,.imo-aid .am-foot{display:flex;gap:7px;align-items:center;flex-wrap:wrap;}
  .imo-aid .am-head{font-size:16px;line-height:1.4;font-weight:760;margin:0 0 6px;}
  .imo-aid .am-flag{font-size:12px;background:#334c9c;color:white;border-radius:8px;padding:4px 8px;line-height:1.4;}
  .imo-aid .am-cue{margin:0 0 10px;font-size:14px;color:#31486b;}
  .imo-aid .am-foot{margin-top:11px;gap:6px;}
  .imo-aid .am-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,123px),1fr));gap:7px;}
  .imo-aid .am-stack{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;}
  .imo-aid .am-box{background:#fff;border:1px solid #d6e0ee;border-radius:12px;padding:9px;max-width:100%;}
  .imo-aid .am-mini{font-size:12px;color:var(--ai-quiet);font-weight:680;line-height:1.45;margin-bottom:6px;}
  .imo-aid .am-read{font-size:13px;font-weight:610;line-height:1.5;color:var(--ai-quiet);}
  .imo-aid .am-tray{display:flex;align-items:center;gap:5px 9px;flex-wrap:wrap;min-height:19px;}
  .imo-aid .am-pack{display:inline-flex;align-items:center;gap:4px;max-width:100%;flex-wrap:wrap;padding:2px 0;}
  .imo-aid .am-unit{display:inline-block;width:15px;height:15px;flex:none;border:1px solid #304a9d;
    background:#516bc6;border-radius:100%;box-shadow:inset 0 2px 0 #ffffff4a,inset 0 -2px 0 #1828642b;}
  .imo-aid .am-unit.am-warm{background:#f9b441;border-color:#a15c09;border-radius:4px;}
  .imo-aid .am-unit.am-teal{background:#19847f;border-color:#0b645e;border-radius:50% 50% 3px 3px;}
  .imo-aid .am-unit.am-blank{background:#f6f8fc;border:1.5px dashed #94a8c6;box-shadow:none;}
  .imo-aid .am-unit.am-gone{background:linear-gradient(135deg,#e1e8f3 44%,#778daf 45%,#778daf 56%,#e1e8f3 57%);border-color:#abbcd4;box-shadow:none;}
  .imo-aid .am-pad{display:inline-flex;align-items:center;flex-wrap:wrap;gap:5px;padding:5px 7px;max-width:100%;background:#f3f7fb;border:1px solid #cedbed;border-radius:9px;}
  .imo-aid .am-tile{display:inline-flex;justify-content:center;align-items:center;min-height:32px;min-width:30px;text-align:center;
    padding:3px 7px;background:#eef2fb;border:1px solid #c7d3e9;color:#2d4878;border-radius:8px;
    line-height:1.4;font-size:14px;font-weight:680;white-space:normal;}
  .imo-aid .am-tile.am-warm{color:#613904;background:#ffe3a5;border-color:#e0ad54;}
  .imo-aid .am-tile.am-teal{color:#0d5d5a;background:#d7f1eb;border-color:#9acac4;}
  .imo-aid .am-tile.am-blank{background:#fff;border-style:dashed;color:#51698d;}
  .imo-aid .am-tile.am-gone{background:#f0f3f8;color:#647692;text-decoration:line-through;}
  .imo-aid .am-tile.am-black{background:#2d364a;border-color:#10192a;color:white;}
  .imo-aid .am-tile.am-red{background:#fbdedb;border-color:#c15a63;color:#853845;}
  .imo-aid button.am-button{appearance:none;display:inline-flex;align-items:center;justify-content:center;
    cursor:pointer;touch-action:manipulation;max-width:100%;width:auto;min-width:39px;min-height:40px;
    padding:7px 12px;margin:0;white-space:normal;overflow-wrap:anywhere;letter-spacing:normal;text-align:center;
    font:inherit;font-size:14px;font-weight:680;line-height:1.3;border:1px solid #adbfde;border-radius:10px;
    background:white;color:#263f78;box-shadow:0 2px 0 #cbd8ee;}
  .imo-aid button.am-button.am-main{color:white;background:var(--ai-blue);border-color:#354996;box-shadow:0 2px 0 #263776;}
  .imo-aid button.am-button.am-pick{color:#613904;background:var(--ai-gold);border-color:#d19333;box-shadow:0 2px 0 #dfbd7c;}
  .imo-aid button.am-button.am-pale{background:#f4f7fc;color:#435979;box-shadow:none;border-color:#ccd8e9;}
  .imo-aid button.am-button.am-key{font-variant-numeric:tabular-nums;min-width:40px;padding:6px 9px;}
  .imo-aid button.am-button.am-mark{color:#fff;background:#ae4553;border-color:#9b3543;box-shadow:0 2px 0 #862c39;}
  .imo-aid button.am-button.am-green{color:#fff;background:#17695c;border-color:#0e564b;box-shadow:0 2px 0 #10493e;}
  .imo-aid button.am-button:disabled{cursor:default;color:#687a94;background:#edf1f8;border-color:#d1dceb;box-shadow:none;opacity:1;}
  .imo-aid button.am-button.am-mark:disabled{color:white;background:#ae4553;border-color:#9b3543;}
  .imo-aid button.am-button.am-pick:disabled{color:#603b06;background:#ffdb91;border-color:#d19333;}
  .imo-aid button.am-button:focus-visible{outline:3px solid #1379ad;outline-offset:2px;}
  .imo-aid button.am-button:hover:enabled{filter:brightness(.96);transform:none;}
  .imo-aid button.am-button:active:enabled{box-shadow:none;transform:translateY(1px);}
  .imo-aid .am-note{margin-top:9px;background:#fff8e7;color:#5e4011;border:1px solid #ebd7a5;
    border-radius:11px;padding:9px 11px;font-size:13px;line-height:1.6;}
  .imo-aid .am-note div+div{margin-top:5px;padding-top:5px;border-top:1px solid #efdeb7;}
  .imo-aid .am-foot button.am-button{min-height:35px;font-size:13px;padding:5px 10px;}
  .imo-aid .am-mat{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));max-width:232px;gap:5px;padding:2px;}
  .imo-aid .am-mat>*{justify-self:center;}
  .imo-aid .am-mat .am-unit{width:22px;height:22px;}
  .imo-aid .am-mat button.am-button{width:100%;min-width:0;}
  .imo-aid .am-mat.am-three{grid-template-columns:repeat(3,minmax(0,1fr));max-width:158px;}
  .imo-aid .am-mat.am-four{grid-template-columns:repeat(4,minmax(0,1fr));max-width:208px;}
  .imo-aid .am-links{display:flex;flex-wrap:wrap;align-items:stretch;gap:5px;}
  .imo-aid .am-links .am-link{background:#fff;padding:5px;border:1px solid #c9d7eb;border-radius:9px;
    display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:5px;max-width:100%;flex:1 1 41px;}
  .imo-aid .am-links .am-link .am-read{font-size:12px;text-align:center;}
  .imo-aid .am-links .am-link button.am-button{min-width:32px;padding:6px;}
  @container (max-width:330px){
    .imo-aid .am-grid{grid-template-columns:minmax(0,1fr);}
    .imo-aid .am-unit{width:13px;height:13px;}
    .imo-aid .am-line{gap:6px;}
    .imo-aid .am-mat .am-unit{width:18px;height:18px;}
    .imo-aid button.am-button{padding:6px 9px;font-size:13px;}
  }
  @container (min-width:230px) and (max-width:380px){
    .imo-aid .am-grid:has(>.am-box:nth-child(4)){grid-template-columns:repeat(2,minmax(0,1fr));}
  }
  @container (min-width:381px) and (max-width:512px){
    .imo-aid .am-grid:has(>.am-box:nth-child(4)):not(:has(>.am-box:nth-child(5))){grid-template-columns:repeat(2,minmax(0,1fr));}
  }
  `;
  // State is bounded numeric snapshots. No saved text or HTML is accepted.
  function normal(uid,state) {
    const s = state && typeof state === 'object' && state.u === uid ? state : {};
    const valid = p => Array.isArray(p) && p.length>0 && p.length<=16 &&
      p.every(x=>Number.isSafeInteger(x)&&x>=0&&x<=0x3fffffff);
    const path = Array.isArray(s.path)?s.path.slice(-60).filter(valid).map(p=>p.slice()):[];
    return {u:uid,h:s.h===1||s.h===2?s.h:0,path};
  }
  function frame(scene,lang,state) {
    const en = lang === 'en';
    const L = value => {
      const parts=String(value).split('|');
      return parts[en?1:0]??parts[0];
    };
    const T = value => html(L(value));
    const moves=new Map();
    const pos=state.path.at(-1)||[];
    const at = (index=0,max=100,init=0) => (pos[index]??Infinity)<=max ? pos[index] : init;
    const swap = (index,value) => {
      const next=Array.from({length:Math.max(index+1,pos.length)},(_,i)=>pos[i]||0);
      next[index]=value;
      return next;
    };
    const button=(code,label,next,cls='',spoken='',pressed)=>{
      if(next) moves.set(code,next);
      const mark=pressed==null?'':' aria-pressed="'+(pressed?'true':'false')+'"';
      const title=spoken?' aria-label="'+T(spoken)+'"':'';
      return '<button type="button" class="am-button '+cls+'" data-act="aid:'+code+'"'+title+mark+(next?'':' disabled')+'>'+T(label)+'</button>';
    };
    const tile=(txt,kind='')=>'<span class="am-tile '+(kind?'am-'+kind:'')+'">'+T(txt)+'</span>';
    const read=txt=>'<div class="am-read">'+T(txt)+'</div>';
    const box=(name,inside)=>'<div class="am-box">'+(name?'<div class="am-mini">'+T(name)+'</div>':'')+inside+'</div>';
    const pad=inside=>'<div class="am-pad">'+inside+'</div>';
    const mat=(items,cols=5)=>'<div class="am-mat '+(cols===4?'am-four':cols===3?'am-three':'')+'">'+items+'</div>';
    const links=items=>'<div class="am-links">'+items+'</div>';
    const link=(...inner)=>'<div class="am-link">'+inner.join('')+'</div>';
    const meanings={warm:'黄色计数片|Gold counter',teal:'青色计数片|Teal counter',gone:'已划去|Crossed out',blank:'空位|Empty space',blue:'蓝色计数片|Blue counter'};
    const dot=(kind='blue')=>'<span role="img" class="am-unit am-'+kind+'" aria-label="'+T(meanings[kind])+'"></span>';
    const pile=(n,paint='blue',per=5)=>{
      const get=typeof paint==='function'?paint:()=>paint;
      return '<div class="am-tray">'+(n===0?tile('空|Empty','blank'):many(Math.ceil(n/per),j=>'<span class="am-pack">'+
        many(Math.min(per,n-j*per),k=>dot(get(j*per+k)))+'</span>'))+'</div>';
    };
    const key=(id,label,to,isOn=false,spoken='')=>button(id,label,to,'am-key'+(isOn?' am-pick':''),spoken,isOn);
    const go=(label,next)=>button('go',label,next,'am-main');
    const tap=(id,label,active,next)=>button(id,label,next,active?'am-pick':'','',!!active);
    const tools={L,at,swap,button,tile,read,box,pad,mat,links,link,dot,pile,key,go,tap};
    const stage=scene.build(tools);
    const hints=state.h?'<div class="am-note" aria-live="polite"><div><b>1 · </b>'+T(scene.one)+'</div>'+
      (state.h===2?'<div><b>2 · </b>'+T(scene.two)+'</div>':'')+'</div>':'';
    const footer=button('hint',['提示 1|Hint 1','再看一条|Next hint','收起提示|Hide hints'][state.h],true,'am-pale')+
      button('undo','退一步|Undo',state.path.length>0,'am-pale')+
      button('reset','重来|Reset',state.path.length>0||state.h>0,'am-pale');
    const title=T(scene.title);
    const output='<section class="imo-aid" lang="'+(en?'en':'zh-Hans')+'" aria-label="'+title+'">'+
      '<style>'+css+'</style><div class="am-head"><span class="am-flag">'+T('动手试试|Try it')+'</span>'+title+'</div>'+
      '<div class="am-cue">'+T(scene.cue)+'</div><div class="am-stack" aria-live="polite">'+stage+'</div>'+
      hints+'<div class="am-foot">'+footer+'</div></section>';
    return {output,moves};
  }
  function play(uid,lang,state) {
    const scene=scenes.get(uid);
    return scene?frame(scene,lang,normal(uid,state)).output:'';
  }
  function change(uid,state,action) {
    const scene=scenes.get(uid);
    if(!scene) return {};
    const next=normal(uid,state);
    if(action==='reset')return {};
    if(action==='hint'){next.h=(next.h+1)%3;return next;}
    if(action==='undo'){next.path.pop();return next;}
    const moved=frame(scene,'zh',next).moves.get(action);
    if(Array.isArray(moved))next.path=[...next.path,moved.slice()].slice(-60);
    return next;
  }
  const days=['周一|Mon','周二|Tue','周三|Wed','周四|Thu','周五|Fri','周六|Sat','周日|Sun'];
  // The tools below are registered by source ID, never by a translated title or position in a lesson.

  // Counting on, making ten and matching two collections.
  function fill(uid,start,end,title,h1,h2){
    add(uid,title,'用黄色小片补满空位。|Fill the spaces with gold counters.',h1,h2,({at,box,mat,dot,go,read})=>{
      const k=at(0,end-start);
      return box('从 '+start+' 到 '+end+'|From '+start+' to '+end,mat(many(end,i=>dot(i<start?'blue':i<start+k?'warm':'blank'))))+
        (k<end-start?strip(go('再放一片|Add a counter',[k+1])):read('沿着黄色小片数一遍。|Count only the gold counters.'));
    });
  }
  fill('yem1-1-6p1',6,8,'往前数几步|Count on','从 6 出发，下一步才开始数。|Start at 6. Count your first step after it.',
    '把每次新放的片当作走了一步。|Each new counter stands for one step.');
  fill('yem1-1-7p3',3,9,'补齐一排小片|Complete the set','蓝色小片代表已经有的 3。|Blue counters stand for the 3 you have.',
    '蓝色和黄色合起来正好是 9，方框里要填哪一种的个数？|Blue and gold together make 9. Which colour counts the missing part?');

  function ten(uid,title,sets,h1,h2){
    add(uid,title,'点一组就放进十格盘，再点可以拿出来。|Tap a group to place it in the ten-frames. Tap again to remove it.',h1,h2,({at,mat,dot,box,tap})=>{
      const order=[...new Set([at(0,3),at(1,3),at(2,3)].filter(Boolean))];
      const colors=['blue','warm','teal'],items=[];
      for(const code of order)for(let j=0;j<sets[code-1][0];j++)items.push(colors[code-1]);
      const frames=many(2,n=>box(n?'第二盘|Second frame':'第一盘|First frame',mat(many(10,j=>dot(items[n*10+j]||'blank')))));
      return strip(many(3,i=>{
        const active=order.includes(i+1);
        const moved=active?order.filter(x=>x!==i+1):[...order,i+1];
        return tap('set'+i,sets[i][1],active,moved.length?moved:[0]);
      }))+grid(frames);
    });
  }
  ten('yem1-2-1p1','水果装盘|Fruit trays',[[1,'苹果 1 个|1 apple'],[9,'香蕉 9 根|9 bananas'],[6,'梨 6 个|6 pears']],
    '一盘放满正好是十个。|A full tray holds ten pieces of fruit.',
    '先把香蕉和苹果放在一起，再看看梨放在哪里。|Put the bananas and the apple together first. Where do the pears go?');
  ten('yem1-2-1p3','水塘边点名|Pond roll call',[[8,'小虫 8 只|8 bugs'],[3,'青蛙 3 只|3 frogs'],[2,'蝌蚪 2 只|2 tadpoles']],
    '小虫进了第一盘，还剩几个空位？|After the bugs go in, how many spaces are left in the first tray?',
    '哪一群刚好填满这些空位？数完一盘再接着数。|Which group fills the gaps exactly? Count on from that full tray.');
  ten('yem1-2-1h4','给大家找座位|Find everyone a seat',[[4,'老师 4 位|4 teachers'],[9,'孩子 9 个|9 children'],[1,'小杰|Jay']],
    '先放进原来坐着的孩子。|Seat the children who were already there first.',
    '让小杰坐在这些孩子旁边，再给老师找座位。|Seat Jay next to those children, then place the teachers.');

  function match(uid,title,a,b,left,right,h1,h2,score=false){
    add(uid,title,'每次从两边各划去一个，看看剩下什么。|Cross one off each side at a time. What is left?',h1,h2,({at,box,pile,go,button,read,pad,dot})=>{
      const k=at(0,a);
      const line=(label,n)=>box(label,score?strip(many(n,i=>pad(dot(i<k?'gone':'blue')+dot(i<k?'gone':'warm')))):pile(n,i=>i<k?'gone':'blue'));
      return line(left,a)+line(right,b)+(k<a?strip(go('配一对|Match one pair',[k+1]),a-k>=5?button('five','配五对|Match five pairs',[k+5]):''):
        read(score?'每个没划掉的小包里有几个得分点？|How many points are in each uncrossed pack?':'数一数还没有划去的小片。|Count the counters still in play.'));
    });
  }
  match('yem1-6-1p1','给小羊找伙伴|Match the goats',3,9,'甲家|First farm','乙家|Second farm',
    '每只羊只找一个伙伴。|Give each goat just one partner.',
    '甲家的羊都有了伙伴，乙家还有羊没配上吗？|Once every goat on the first farm has a partner, which goats still need one?');
  match('yem1-6-1p3','两篮鸡蛋|Two egg baskets',13,18,'小林|Lin','小江|Jo',
    '先让两个篮子都拿走十个蛋。|Try removing ten eggs from each basket first.',
    '每次拿走的一样多，两篮之间的差会变吗？|Does the difference change if both baskets lose the same number?');
  match('yk1221-9','一球一包分|A pack of points for each goal',5,9,'小悦|May','小冬|Dan',
    '一包代表一个进球，里面的两片代表得分。|Each pack is a goal. Its two counters are the points.',
    '两人都有的进球互相抵消。把剩余包里的小片加起来。|Matching goals cancel. Add the counters in the remaining packs.',true);

  add('yk1212-4','给字母盖章|Stamp the letters','点出两行里的每一个 A，点错了再点一次。|Stamp each A in both rows. Tap again to undo a stamp.',
    '沿着第一行从左往右找。|Read the first row from left to right.',
    '两行是同一个词，可以上下对着检查。|Both rows show the same word. Check them column by column.',
    ({at,key,box,L})=>{
      const m=at(0,65535);
      return many(2,j=>box(j?'再写一遍|Second copy':'第一遍|First copy',strip(many(8,i=>{
        const p=j*8+i,s='KANGAROO'[i];
        return key('l'+p,s,[flip(m,p)],piece(m,p),L('第 '+(j+1)+' 行第 '+(i+1)+' 个|Row '+(j+1)+', letter '+(i+1))+' '+s);
      }))));
    });
  add('yk1212-6','每天涂一个字母|Colour a letter each day','星期五涂第一个。每往后一天，再涂一个。|Colour the first letter on Friday and one more each day.',
    '开始那天就要涂一个字母。|Count the starting day as a colouring day.',
    '星期日之后是星期一。最后一个格子的前一天是哪天？|Monday follows Sunday. Which day comes just before the last box?',
    ({at,tile,read,go,links,link})=>{
      const n=at(0,6);
      return links(many(6,i=>link(tile('BANANA'[i],i<n?'warm':'blank'),read(i<n&&i<5?days[(4+i)%7]:'?'))))+
        (n<6?strip(go(n?'再过一天|Next day':'开始涂色|Start colouring',[n+1])):read('想一想，最后一个问号处是哪天？|Which day belongs in the last space?'));
    });
  add('yk1215-1','配对字母卡|Match the letter cards','点出一张卡，词里相同的字母会被划掉一个。|Use a card to cross out a matching letter in the word.',
    '两个 O 要用两张不同的卡。|The two Os need two different cards.',
    '每张卡用一次。再从头读一遍，看哪个字母还没有配到卡。|Use each card once, then read the word again to find an unmatched letter.',
    ({at,tile,box,key})=>{
      const mask=at(0,127),cards='GAKNORO',word='KANGAROO',used={};
      for(let i=0;i<cards.length;i++)if(piece(mask,i))used[cards[i]]=(used[cards[i]]||0)+1;
      return box('要拼的词|Target word',strip(many(8,i=>{const c=word[i],taken=(used[c]||0)>0;if(taken)used[c]--;return tile(c,taken?'gone':'');})))+
        box('手里的卡|Your cards',strip(many(7,i=>key('c'+i,cards[i],[flip(mask,i)],piece(mask,i),'第 '+(i+1)+' 张 '+cards[i]+'|Card '+(i+1)+' '+cards[i]))));
    });

  function take(uid,title,all,out,what,action,cue,h1,h2,first=false){
    add(uid,title,cue,h1,h2,({at,box,pile,go,read,button,L})=>{
      const k=at(0,out),paint=i=>i<k?'gone':'blue';
      const board=all===16?grid(many(2,j=>box(j?'第二个披萨|Second pizza':'第一个披萨|First pizza',pile(8,i=>paint(i+8*j),4)))):box(all===12?'书架|Bookshelf':all===10?'所有朋友|All the guests':what,pile(all,paint));
      const progress=(first?'已找到 '+Math.max(0,k-1)+' / '+(out-1)+'|Found '+Math.max(0,k-1)+' / '+(out-1):L(what)+' · '+k+' / '+out);
      const controls=k<out?strip(go(first&&k===0?'留出找人的同伴|Set aside the seeker':action,[k+1]),
        (!first||k>=1)&&out-k>=5?button('take5','一次划去五个|Cross off five',[k+5]):''):read('还没划去的是哪些？|What do the uncrossed counters stand for?');
      return board+read(progress)+controls;
    });
  }
  take('yk1212-9','捉迷藏|Hide-and-seek',13,10,'所有人|All players','再找到一人|Find one more',
    '先留出找人的那一个，再划去已经找到的人。|Set the seeker aside, then cross off players already found.',
    '负责找人的也在 13 人里。|The seeker is one of the 13 players.',
    '九个人被找到以后，看看哪些人还在躲。|After nine people are found, check who is still hiding.',true);
  take('yk1213-2','书架借阅|Borrow a book',12,4,'借出的书|Books borrowed','借出一本|Lend one book',
    '每个圆片是一本书。每来一个小朋友，借走一本。|Each counter is a book. Lend one to each child.',
    '先数清来了几个小朋友。|Check how many children came.',
    '借出的书已划掉，书架上还有哪些？|The borrowed books are crossed out. Count what remains.');
  take('yk1216-4','生日聚会|Birthday party',10,6,'点到的女生|Girls counted','点到一名女生|Count a girl',
    '用小片代表十位朋友，点到女生就划去一片。|Use one counter per guest. Cross off each girl as you count her.',
    '把十个朋友分成女生和男生两组。|Split the ten guests into girls and boys.',
    '划完六个以后，剩下的小片代表谁？|Who is represented by the counters left after six are crossed off?');
  take('yk1216-8','披萨分享会|Pizza party',16,13,'已分的披萨块|Slices served','分出一块|Serve a slice',
    '先分完第一个披萨，再分第二个。每人拿一块。|Finish serving the first pizza before the second. Give everyone one slice.',
    '第一个披萨能分给几个人？|How many people can the first pizza serve?',
    '第一个分完后，还有几个人在等第二个披萨？|How many people still need a slice from the second pizza?');

  add('yk1212-11','给姐妹过生日|Two birthdays','每过一个生日，就给那位姐妹添一支蜡烛。|Add one candle for each sister on her birthday.',
    '十支蜡烛代表她们今年的年龄总和。|Ten candles show their total age this year.',
    '再过一年，每个人都会过一次生日。把所有蜡烛一起数。|Each sister has a birthday in the next year. Count all the candles.',
    ({at,tap,box,pile,dot})=>{
      const m=at(0,3);
      return box('今年的总和|This year’s total',pile(10))+strip(many(2,i=>tap('c'+i,i?'妹妹过生日|Younger sister’s birthday':'姐姐过生日|Older sister’s birthday',piece(m,i),[flip(m,i)])))+
        box('新增的蜡烛|New candles',strip(many(2,i=>dot(piece(m,i)?'warm':'blank'))));
    });
  add('yk1212-13','小龙的变化|Changing dragon heads','每轮先少一个头，再长出三个。按顺序试两轮。|Each turn, lose a head and then grow three. Try both turns.',
    '先少一个头，再长出三个头，这才是一整轮。|Losing a head and growing three new ones make one turn.',
    '先比较第一轮前后的头数，第二轮会有相同的变化。|Compare the start and end of turn one. The change repeats in turn two.',
    ({at,pile,box,read,go})=>{
      const k=at(0,4),n=3+2*Math.floor(k/2)-k%2;
      return box('每片代表一个头|One counter per head',pile(n,i=>k>0&&k%2===0&&i>=n-3?'warm':'blue'))+
        (k<4?strip(go(k%2?'长出三个头|Grow three heads':'少一个头|Lose one head',[k+1]),read(k<2?'第一轮|Turn one':'第二轮|Turn two')):
          read('两轮都走完了，数数小龙现在有几个头。|Both turns are complete. Count the heads now.'));
    });
  add('yk1213-10','十个十个地试|Try groups of ten','每包写着 10。给上面一排再放三包，和下面一排比。|Each pack is ten. Add three packs to the top row, then compare the rows.',
    '从 10 往后走，每次只加一包。|Start at 10 and move up one pack at a time.',
    '加上三包后，上面的包数还要比下面少。一样多也不行。|After adding three packs, you still need fewer packs above than below. A tie will not do.',
    ({at,box,tile,go,tap,L})=>{
      const n=at(0,4)+1,extra=at(1,1);
      return box(L('试一试 |Try ')+10*n,strip(many(n,()=>tile('10')),extra?many(3,()=>tile('10','warm')):''))+
        box('和 60 比一比|Compare with 60',strip(many(6,()=>tile('10','teal'))))+
        strip(go(n===5?'回到 10|Back to 10':'换下一个整十数|Try the next ten',[n%5,extra]),tap('extra','加上 30|Add 30',extra,[n-1,1-extra]));
    });
  add('yk1214-5','姐弟的年龄|Ages of two siblings','先给姐姐放上和弟弟一样多的小片，再添上她多出的岁数。|Start the sister with as many counters as the boy, then add the extra years.',
    '弟弟今年 5 岁。姐姐比弟弟多几岁？|The boy is 5. How many years older is his sister?',
    '最后问的是两个人合起来几岁，弟弟的那排也要数。|The question asks for both ages together. Remember to include the boy’s row.',
    ({at,box,pile,go,read})=>{
      const n=at(0,2);
      return box('弟弟|Brother',pile(5))+box('姐姐|Sister',pile([0,5,12][n],i=>i<5?'blue':'warm'))+
        (n<2?strip(go(n?'添上多出的 7 岁|Add the extra 7 years':'先摆成一样多|Match the first row',[n+1])):read('把两排小片合起来数。|Count both rows together.'));
    });
  add('yk1215-14','队长站在中间|Captain in the middle','先在队长前面排人，再把后面也排好。|Build the front of the line, then fill the places behind the captain.',
    '从队首数到第八个时，已经数到了队长。|Counting to eighth place includes the captain.',
    '在队长前后各找一个人配成对。最后别漏数队长。|Pair each person ahead with one behind. Include the captain once at the end.',
    ({at,swap,box,tile,pile,button,L})=>{
      const a=at(0,9),b=at(1,9);
      return box('在前面|Ahead',pile(a))+strip(tile(L('队长排第 |Captain’s place · ')+(a+1),'warm'))+box('在后面|Behind',pile(b,'teal'))+
        strip(button('front','前面加一人|Add someone ahead',a<9?swap(0,a+1):null),button('rear','后面加一人|Add someone behind',b<9?swap(1,b+1):null));
    });
  add('yk1219-5','把日历往回翻|Flip the calendar back','把星期二放在明天，向前倒推。|Put Tuesday on tomorrow’s page and work backwards.',
    '从明天往回翻一页才是今天。|One page back from tomorrow is today.',
    '从今天再往回一天。星期一之前，周末刚刚结束。|Go back one more day. Which weekend day comes just before Monday?',
    ({at,tile,link,links,read,go})=>{
      const k=at(0,2);
      return links(many(3,i=>link(read(['昨天|Yesterday','今天|Today','明天|Tomorrow'][i]),tile(i===2?days[1]:i===1&&k?days[0]:'?',2-i===k?'warm':'blank'))))+
        (k<2?strip(go('往回翻一天|Go back one day',[k+1])):read('按星期的顺序想一想，第一格该写什么？|Think through the week. What belongs in the first space?'));
    });

  add('yext-gauss7-2024-1','拆开四个数字|Open the digits','点数字，看看它代表几个小片。|Tap each digit to uncover its counters.',
    '左右两个 2 各有自己的一份。|Each 2 contributes its own counters.',
    '把两个 2 放在一起。遇到 0 时要添小片吗？|Combine both 2s. How many counters should 0 add?',
    ({at,key,links,link,pile,tile})=>{
      const m=at(0,15);
      return links(many(4,i=>link(key('d'+i,'2024'[i],[flip(m,i)],piece(m,i),'第 '+(i+1)+' 位数字 '+('2024'[i])+'|Digit '+(i+1)+', '+('2024'[i])),piece(m,i)?pile(+'2024'[i],i<2?'blue':'warm',2):tile('?','blank'))));
    });
  add('yext-gauss7-2024-2','字母盒里的数|Open the letter box','打开 n 盒子，再把旁边的两个小片放进去。|Open the n box, then add the two counters beside it.',
    'n 盒里有 5 个小片。|The n box holds five counters.',
    '把 5 留在心里，接着往后数两步。|Keep 5 in mind and count on twice.',
    ({at,box,go,pile,tile,read})=>{
      const n=at(0,3);
      return grid(box('n',n?pile(4+n,i=>i<5?'blue':'warm'):tile('?','blank')),box('待加入|To add',pile(n?3-n:2,'warm')))+
        (n<3?strip(go(n?'放入一个|Move one in':'打开 n 盒|Open the n box',[n+1])):read('现在数一数盒子里的小片。|Count the counters in the box now.'));
    });

  // Sharing, matching and overlapping groups.
  function share(uid,title,cue,total,labels,unit,pool,h1,h2){
    add(uid,title,cue,h1,h2,({at,box,pile,go,button,read})=>{
      const n=at(0,total),size=labels.length;
      const bins=labels.map((label,i)=>box(label,pile(Math.floor(n/size)+Number(i<n%size),i===0?'warm':i===1?'blue':'teal'))).join('');
      return box(pool,pile(total-n))+grid(bins)+(n<total?strip(go(unit,[n+1]),button('round','每份放一个|One in each',n+size<=total?[n+size]:null)):read('都分完了。选一份，从头数一遍。|All shared. Choose one pile and count it.'));
    });
  }
  share('yk1212-15','糖果分给三人|Share the sweets','你可以轮流分，也可以三人各分一颗。|Take turns or give one sweet to each friend at once.',21,
    ['第一人|Friend 1','第二人|Friend 2','第三人|Friend 3'],'分下一颗|Deal one sweet','糖果盘 · 12 + 9 + 0|Sweet tray · 12 + 9 + 0',
    '第三人没有带糖，也要分到一份。|The friend who brought no sweets still gets a share.',
    '每一轮三人都拿一颗，看看能分几轮。|Each round gives everyone a sweet. How many rounds fit?');
  share('yext-gauss7-2023-1','葡萄分两份|Two bunches of grapes','轮流把葡萄放进两个碗，让两碗一样多。|Deal grapes into the bowls in turn to make matching shares.',24,
    ['基亚娜|Kiyana','朋友|Friend'],'分一颗|Deal one grape','待分的葡萄 · 24|Grapes to share · 24',
    '一半表示要分成一样多的两份。|Half means one of two equal groups.',
    '每次拿出一对，各放一颗。分完后只数朋友的碗。|Give one from every pair to each person. At the end, count the friend’s bowl.');
  add('yk1212-17','点心店的两笔钱|Two bakery bills','先把 24 枚一欧元硬币平分成两笔，再给蛋糕分账。|Split 24 one-euro coins equally between two bills. Then divide the cake money.',
    '两个人付的钱一样多，买的点心数可以不同。|They pay the same total even though the numbers of treats differ.',
    '只把买蛋糕的那笔钱平均分给六块蛋糕。|Use just the cake money and share it among six cakes.',
    ({at,tile,box,pile,go,read})=>{
      const n=at(0,3);
      if(!n)return box('两个人合付|Total bill',pile(24))+strip(go('平分两笔钱|Split the bill equally',[1]));
      const pies=box('4 个苹果派|4 apple pies',pile(12,'teal'));
      const cakes=box('6 块蛋糕|6 cakes',pile(12-6*(n-1),'warm'));
      return grid(pies,cakes)+grid(many(6,i=>box('蛋糕 '+(i+1)+'|Cake '+(i+1),n===1?tile('—','blank'):pile(n-1,'warm'))))+
        (n<3?strip(go('每块蛋糕放一枚|One coin per cake',[n+1])):read('只看一块蛋糕分到的硬币。|Look at the coins for a single cake.'));
    });
  add('yk1212-19','在饼干上放坚果|Add nuts to cookies','前五块标有“葡”，已经有葡萄干。点饼干放上坚果，再点可取下。|The first five cookies have raisins (R). Tap a cookie to add or remove a nut (N).',
    '先找没有葡萄干的饼干。|Start with the cookies without raisins.',
    '放完七份坚果后，数数哪些饼干上有两种记号。换个放法，能再少吗？|Place all seven nuts. How many cookies carry both marks? Can you make it fewer?',
    ({at,key,mat,box,L})=>{
      const m=at(0,2047),n=count(m);
      return box(L('坚果已放 |Nuts placed · ')+n+' / 7',mat(many(11,i=>{
        const used=piece(m,i),text=(i<5?L('葡|R'):'')+(used?L('坚|N'):'');
        return key('nut'+i,text||'·',n<7||used?[flip(m,i)]:null,used,L('饼干 |Cookie ')+(i+1)+' · '+(text||L('原味|plain')));
      }),4));
    });
  add('yk1212-20','三份糖果|Three bags of sweets','每人先吃一颗，再送给老师一颗。点每个人的按钮来做。|Each child eats one and gives one to the teacher. Use the button for each child.',
    '三个孩子各有自己的一袋糖。|Each child has a separate bag.',
    '一袋中划掉的两颗有不同的去处。把三袋里留下的糖合起来数。|The two crossed-out sweets go to different places. Combine what remains in all three bags.',
    ({at,swap,box,pile,button,read})=>many(3,i=>{
      const n=at(i,2);
      return box('孩子 '+(i+1)+'|Child '+(i+1),strip(pile(10,k=>k<n?'gone':'blue'),n<2?button('kid'+i,n?'送给老师一颗|Give one to the teacher':'吃一颗|Eat one',swap(i,n+1),'',n?'孩子 '+(i+1)+' 送一颗|Child '+(i+1)+' gives one':'孩子 '+(i+1)+' 吃一颗|Child '+(i+1)+' eats one'):read('已吃过，也送过|Both steps done')));
    }));
  add('yk1212-23','打开套盒|Unpack the boxes','点中盒打开它，看看里面藏着什么。|Open each medium box and see what it holds.',
    '大盒本身也算一个盒子。|Remember to count the large box itself.',
    '先按大小分三层数。中盒打开以后仍然是一个盒子。|Count by size. Opening a medium box does not make it disappear.',
    ({at,tap,tile,box})=>{
      const m=at(0,7);
      return box('大盒|Large box',grid(many(3,i=>{
        const open=piece(m,i);
        return box('',stack(strip(tap('box'+i,'中盒 '+(i+1)+'|Medium '+(i+1),open,[flip(m,i)])),strip(open?many(3,()=>tile('小|S','teal')):tile('?','blank'))));
      })));
    });
  add('yk1213-12','站到家人的位置上|Switch viewpoints','点一个孩子，把他或她当作说话的人。|Tap a child to make that child the speaker.',
    '小雨也是家里的一个女孩。|May is one of the girls in the family.',
    '换成男孩说话时，他不把自己算成自己的兄弟。分别看其余的男孩和女孩。|A boy does not count himself as a brother. Look at the other boys and the girls separately.',
    ({at,key,box,tile})=>{
      const k=at(0,6);
      return box('女孩|Girls',strip(many(4,i=>key('girl'+i,i?'女 '+i+'|Girl '+i:'小雨|May',k===i?null:[i],k===i))))+
        box('男孩|Boys',strip(many(3,i=>key('boy'+i,'男 '+(i+1)+'|Boy '+(i+1),k===i+4?null:[i+4],k===i+4))))+
        box('当前说话的人|Speaker',strip(tile(k===0?'小雨|May':k<4?'女 '+k+'|Girl '+k:'男 '+(k-3)+'|Boy '+(k-3),'warm')));
    });
  add('yk1213-18','公园换车站|Swap the vehicles','从四辆婴儿车开始。点车把它换成自行车，再点可以换回来。|Start with four strollers. Tap one to swap it for a bicycle, or tap again to switch back.',
    '每个小片是一个轮子。换车前后，轮子数相差几只？|One counter is one wheel. How many wheels change when you swap a vehicle?',
    '车的总数不变。轮子刚好凑成 12 个时，再去数自行车。|Keep four vehicles. When the wheels add up to 12, count just the bicycles.',
    ({at,tap,box,pile,read,L})=>{
      const m=at(0,15);
      return grid(many(4,i=>{
        const bike=piece(m,i);
        return box('车 '+(i+1)+'|Vehicle '+(i+1),stack(pile(bike?2:4,bike?'warm':'blue'),strip(tap('v'+i,bike?'自行车|Bicycle':'婴儿车|Stroller',bike,[flip(m,i)]))));
      }))+read(L('现在的轮子数 · |Wheels now · ')+(16-count(m)*2));
    });

  function digitGrid(uid,title,digits,cue,h1,h2){
    add(uid,title,cue,h1,h2,({at,key,mat,box})=>{
      const size=digits.length,m=at(0,2**(size*size)-1);
      return box('每行十位相同 · 点一下做记号|Same tens digit in each row · tap to mark',
        mat(many(size*size,i=>key('p'+i,digits[Math.floor(i/size)]+digits[i%size],[flip(m,i)],piece(m,i))),size));
    });
  }
  digitGrid('yk1214-9','两位数小表|A table of two-digit numbers','123','把 10 到 31 里的数点亮。可以再点取消。|Mark numbers from 10 through 31. Tap again to erase a mark.','十位和个位可以用同一个数字。|The tens and units digits may be the same.',
    '检查最后一行。31 可以留下，超过它的要去掉。|Check the last row. Include 31 but leave out larger numbers.');
  digitGrid('yk1218-15','数码卡试排|Try two digit cards','2018','每行固定第一张卡。点亮能组成合适两位数的搭配。|Each row fixes the first card. Mark pairs that form a number within the limits.',
    '开头不能用 0，同一张卡也不能用两次。|A two-digit number cannot start with 0 or reuse a card.',
    '检查上下限。题目要比 10 大，还要比 25 小。|Check both limits. The number must be above 10 and below 25.');

  add('yk1214-10','小兔的七天|The rabbit’s week','点一天，把那天的胡萝卜换成两棵白菜。再点会换回来。|Tap a day to replace its carrots with two cabbages. Tap again to switch back.',
    '七天里，每天只能吃其中一种。|Every day uses just one of the two menus.',
    '白菜凑够六棵时，数一数还剩几个“10”。|When you have six cabbages, count the groups of ten still showing.',
    ({at,links,link,read,key,L})=>{
      const m=at(0,127);
      return links(many(7,i=>link(read(days[i]),key('day'+i,piece(m,i)?'2':'10',[flip(m,i)],piece(m,i),L(days[i])+' '+L(piece(m,i)?'两棵白菜|2 cabbages':'十根胡萝卜|10 carrots')),read(piece(m,i)?'白菜|Greens':'萝卜|Carrots'))))+
        read(L('白菜总数 · |Cabbages · ')+2*count(m)+' / 6');
    });
  add('yk1214-11','花店配色|Choose the flower colours','先把花都摆成红色。点一朵改成白色，再点恢复。|Start with red flowers. Tap to turn one white, or tap again to restore red.',
    '在 13 朵花里，先把玫瑰和郁金香分开。|Separate the roses from the tulips in the set of 13.',
    '白色名额有限。把一朵白玫瑰和一朵红郁金香交换颜色，红郁金香会变多还是变少？|White flowers are limited. Swap the colours of one white rose and one red tulip. What changes?',
    ({at,button,box,read,L})=>{
      const m=at(0,8191),n=count(m);
      const flower=i=>button('f'+i,piece(m,i)?'白|White':'红|Red',piece(m,i)||n<6?[flip(m,i)]:null,
        piece(m,i)?'am-key':'am-key am-mark',L(i<5?'玫瑰|Rose':'郁金香|Tulip')+' '+(i<5?i+1:i-4)+' '+L(piece(m,i)?'白|White':'红|Red'),piece(m,i));
      return box('玫瑰|Roses',strip(many(5,flower)))+box('郁金香|Tulips',strip(many(8,i=>flower(i+5))))+
        read(L('白花 · |White flowers · ')+n+' / 6');
    });
  add('yk1214-12','小象排队|Line up the elephants','B 和 E 站好不动。依次点两只中间的小象，让它们交换位置。|Leave B and E in place. Tap two inner elephants to swap them.',
    '先检查 A、F、D 的前后次序。|Check the order of A, F and D first.',
    'B 在最前，F 要在 B 和 C 之间，所以 C 应该在 F 哪边？|B is first and F must lie between B and C. Which side of F should C be on?',
    ({at,key,tile,box,read})=>{
      let order=[0,1,2,3].map((v,i)=>at(i,3,v));if(new Set(order).size!==4)order=[0,1,2,3];
      const pick=at(4,4);
      return box('从队首到队尾|Front to back',strip(tile('B','teal'),many(4,i=>{
        const moving=order.slice();
        if(pick)[moving[i],moving[pick-1]]=[moving[pick-1],moving[i]];
        return key('slot'+i,'DCFA'[order[i]],[...moving,pick?0:i+1],pick===i+1);
      }),tile('E','teal')))+read(pick?'再点一个位置交换，点自己则取消。|Choose a second place, or tap the same one to cancel.':'每换一次，都要重新检查三条前后关系。|Check all three clues after each swap.');
    });
  add('yk1215-8','传糖果|Pass the sweets','把小乐的糖一颗颗交给小禾。用黄色片记住送出的糖。|Pass one sweet at a time from the second friend to the first. Gold counters track the gifts.',
    '每送一颗，一边就多一颗，另一边少一颗。|Each gift makes one pile grow and the other shrink.',
    '两堆一样多时停下，只数送出的黄色小片。|Stop when the piles match. Count only the gold counters.',
    ({at,box,pile,go})=>{
      const k=at(0,17);
      return box('小禾 · 起初 9 颗|First friend · started with 9',pile(9+k,i=>i<9?'blue':'warm'))+
        box('小乐 · 起初 17 颗|Second friend · started with 17',pile(17-k,'teal'))+
        strip(go('从小乐传给小禾一颗|Pass one sweet',k<17?[k+1]:null));
    });
  add('yk1217-6','两端一起走|Walk from both ends','每一步，左边的数加一，右边的数减一。试着走到只差两步。|Increase the left number by one and decrease the right by one. Stop two steps apart.',
    '两端走过的步数相同，中间的位置就不会变。|When both ends move equally, the middle stays in place.',
    '最后两个数之间只剩一个整数。它比左边大一，也比右边小一。|One integer remains between the two numbers. It is one more than the left and one less than the right.',
    ({at,box,go,tile,button,pile,read})=>{
      const k=at(0,11);
      return box('两端的数|Ends',strip(tile(11+k),tile('→ ? ←','warm'),tile(35-k)))+
        box('还在两端之间的小片|Counters strictly between the ends',pile(23-2*k))+
        (k<11?strip(go('各走一步|One step each',[k+1]),k<=6?button('jump','各走五步|Five steps each',[k+5]):''):read('最后一片代表哪个数？|Which number does the last counter represent?'));
    });
  add('yk1217-9','把钟拨回去|Turn back the clock','把两个半小时拆成半小时一段，每点一次倒退一段。|Break two and a half hours into half-hour steps. Go back one at a time.',
    '两个半小时里有两个整小时，还有半小时。|There are two whole hours and one extra half-hour.',
    '越过中午十二点后，记得换成上午。|After moving back past noon, use a.m.',
    ({at,tile,box,go,read})=>{
      const k=at(0,5),marks=['下午 1:30|1:30 p.m.','下午 1:00|1:00 p.m.','中午 12:30|12:30 p.m.','中午 12:00|12 noon','上午 11:30|11:30 a.m.','?'];
      return box('从现在往前|Back from now',strip(many(6,i=>tile(i<=k?marks[i]:'·',i===k?'warm':i<k?'':'blank'))))+
        (k<5?strip(go('退回半小时|Back half an hour',[k+1])):read('最后这一格该写几点？|What time belongs in the last space?'));
    });
  add('yk1217-10','给两位同学排座|Place two classmates','点小明的位置，小亮就跟在后面。|Tap Max’s place. Leo takes the next place.',
    '已经排在小明前面的七个人不包括小明。|The seven people ahead do not include Max.',
    '位置摆好后，从小亮后面开始数，别把小亮也算进去。|Once the places fit, start counting after Leo.',
    ({at,key,box,read,L})=>{
      const k=at(0,10);
      return box('队首在左，换行后接着数|Start on the left. Continue on the next row.',strip(many(11,i=>{
        const label=k&&i===k-1?'明|Max':k&&i===k?'亮|Leo':String(i+1);
        return key('spot'+i,label,i<10&&k!==i+1?[i+1]:null,!!k&&(i===k||i===k-1),L('位置 |Place ')+(i+1)+' '+L(label));
      })))+read(k?L('小明前面的人数 · |People ahead of Max · ')+(k-1):'先选一个能让两人紧挨着的位置。|Choose a place that leaves room for both.');
    });
  add('yk1218-7','拆开符号袋|Share between symbols','点每一排，把小片分给相同的符号。|Tap a row to share the counters between equal symbols.',
    '同一排的符号一样，每个应该分到同样多。|Matching symbols in a row must get equal piles.',
    '从两排里各取一个符号，把这两个符号分到的小片合起来。|Take one symbol from each row. Combine just those two piles.',
    ({at,tap,pile,pad,tile,box})=>{
      const m=at(0,3);
      return many(2,i=>{
        const n=i+2,open=piece(m,i),symbol=i?'△':'◇';
        return box(i?'△ + △ + △ = 9':'◇ + ◇ = 4',strip(open?many(n,()=>pad(tile(symbol)+pile(n,i?'warm':'blue'))):pile(n*n),
          tap('symbol'+i,open?'合起来|Pool again':'平分|Share equally',open,[flip(m,i)])));
      });
    });

  add('yk1219-3','队伍的两头|Both ends of a line','点一次从队首走一步，再从队尾找另一位同学。|Move one place at a time from the front or the back.',
    '从前数的第一个是队首，从后数的第一个是队尾。|The front place is first from the front. The last place is first from the back.',
    '找到两位同学后，数两人之间没有被占用的位置。|After placing both friends, count the open places strictly between them.',
    ({at,box,tile,button,read,L})=>{
      const a=at(0,12),b=at(1,12);
      return box('队首 → 队尾|Front → Back',strip(many(12,i=>{
        const lin=a===i+1,kit=b===12-i;
        return tile(lin&&kit?'林/秋|Both':lin?'林|Lin':kit?'秋|Kit':'·',lin?'warm':kit?'teal':'blank');
      })))+strip(button('lin','从前数小林|Lin from front',a<12?[a+1,b]:null),read(L('从前数 · |From front · ')+a))+
        strip(button('kit','从后数小秋|Kit from back',b<12?[a,b+1]:null),read(L('从后数 · |From back · ')+b));
    });
  add('yk1219-13','一头牛配两只羊|Two sheep per cow','每次放进一头牛和两只羊，始终保持两倍关系。|Each move puts one cow and two sheep on the farm. Keep the ratio as you go.',
    '先让每头牛配一只羊。|Match one sheep to each cow first.',
    '另一排羊表示多出来的部分。等这排有八只，再数整个农场。|The second row of sheep shows the excess. When it reaches eight, count the whole farm.',
    ({at,box,pile,go,button})=>{
      const n=at(0,12);
      return box('牛|Cows',pile(n))+box('羊 · 和牛一样多的一排|Sheep · matched to cows',pile(n,'teal'))+
        box('羊 · 多出来的一排|Sheep · extra row',pile(n,'warm'))+
        strip(go('加一组|Add a group',n<12?[n+1]:null),n<=9?button('three','加三组|Add three groups',[n+3]):'');
    });
  add('yk1219-16','让小鸟倒着飞|Rewind the birds','从最后的两棵树开始，先撤销最后一次飞行。|Start from the two final groups. Undo the most recent flight first.',
    '原来从乙树飞到甲树的鸟，倒着看应该从哪棵树出发？|To undo a flight from pine to oak, which tree should the birds leave?',
    '撤销四只鸟的飞行以后，再把第一次飞走的七只送回原处。|After undoing the flight of four, send the seven from the first flight back.',
    ({at,box,pile,go,read})=>{
      const k=at(0,2),a=[5,1,8][k];
      return grid(box('甲树|Oak',pile(a,'blue')),box('乙树|Pine',pile(10-a,'teal')))+
        (k<2?strip(go(k?'乙树 → 甲树 · 7 只|Pine → Oak · 7 birds':'甲树 → 乙树 · 4 只|Oak → Pine · 4 birds',[k+1])):read('现在回到最初，数一数甲树上的小鸟。|Back at the start, count the birds on the oak.'));
    });
  add('yext-gauss8-2025-3','收回收物的日历|Recycling calendar','从 5 月 12 日出发，每次向前翻一周。|Start at May 12. Move forward one week at a time.',
    '从第二天才开始数过了几天。|Start counting elapsed days on the next day.',
    '每一周都要数满七天。最后一个问号和前一格的日期相差几天？|Each week needs seven full days. How far is the final question mark from the day before?',
    ({at,tile,box,go,read})=>{
      const k=at(0,2);
      return strip(tile('5 月 12 日|May 12','teal'))+many(2,r=>box(r?'第二周|Second week':'第一周|First week',
        strip(many(7,i=>tile(k>r?(r===1&&i===6?'?':13+7*r+i):'·',k>r?'':'blank')))))+
        (k<2?strip(go('翻过一周|Move one week',[k+1])):read('最后一格应该是哪一天？|Which date belongs in the last space?'));
    });
  add('yext-gauss7-2025-1','两人一组捐款|Pairs of donors','每人捐 5 元。每点一次，请两位朋友把钱放在一起。|Each person gives 5 dollars. Tap to pool the money of two friends.',
    '先看两个人的钱合起来是多少。|Look at the combined gift of two friends.',
    '等所有人都配好对，按每对的捐款额一组一组数。|When everyone has a partner, count by the amount each pair gives.',
    ({at,box,pad,tile,go,read})=>{
      const k=at(0,6);
      return box('十二位朋友|Twelve friends',strip(many(k,()=>pad(tile('5','warm')+tile('5','warm'))),many(12-2*k,()=>tile('5'))))+
        (k<6?strip(go('合并两人的捐款|Pair two gifts',[k+1])):read('一共有几组？每组捐了多少钱？|How many pairs are there, and how much did each give?'));
    });

  function complete(uid,title,cue,start,groups,label,act,h1,h2){
    add(uid,title,cue,h1,h2,({at,box,pile,go,read})=>{
      const n=at(0,groups*2);
      return grid(many(groups,i=>{
        const base=Math.floor(start/groups)+Number(i<start%groups);
        const len=Math.floor((start+n)/groups)+Number(i<(start+n)%groups);
        return box(label[0]+(i+1)+'|'+label[1]+(i+1),pile(len,k=>k<base?'blue':'warm'));
      }))+strip(go(act,n<groups*2?[n+1]:null))+read('黄色片是后来加的。第一次各组一样多时就停。|Gold means newly added. Stop the first time every group is equal.');
    });
  }
  complete('yk1220-8','给每个人分苹果|Apples for everyone','把 12 个整苹果轮流分给五个孩子，再一个个添。|Deal all 12 whole apples in turn to five children, then add one at a time.',12,5,
    ['孩子 ','Child '],'再买一个|Buy one more','每次只在苹果较少的那一组添一个。|Add an apple to a shorter group each time.',
    '哪几个孩子还没有拿到和第一人一样多的苹果？|Which children still have fewer apples than the first?');
  complete('yk3417-14','把六支队伍补齐|Fill six teams','让先后报名的 13 人和 19 人轮流进六支队伍。看看哪些队还缺人。|Deal the 13 and 19 players among six teams in turn. Which teams are short?',32,6,
    ['队 ','Team '],'再来一个人|Add one player','每满六人，就可以给每支队伍各添一人。|Each group of six adds one person to every team.',
    '只需补齐最后一轮。怎样让各队都和目前最长的一队一样长？|Complete just the last round. How can each team catch up to the largest one?');

  add('yk1221-11','两周的水果单|Two weeks of fruit','按顺序摊开一周的水果，再照样摆第二周。|Lay out one week of fruit, then repeat it for the second week.',
    '每周有三天吃苹果，两天吃芒果。|There are three apple days and two mango days per week.',
    '两周的安排相同。先算一周，再把相同的一份加上去。|Both weeks follow the same plan. Total one week, then add an identical week.',
    ({at,box,links,link,read,pile,go,tile})=>{
      const k=at(0,2);
      const week=()=>links(many(7,i=>link(read(days[i]),i>4?tile('—','blank'):pile(i%2?3:2,i%2?'warm':'teal',1))));
      return read('青色是苹果，黄色是芒果。|Teal counters are apples and gold ones are mangoes.')+
        many(2,i=>box(i?'第二周|Second week':'第一周|First week',i<k?week():tile('?','blank')))+
        (k<2?strip(go(k?'再摆第二周|Repeat for week two':'摆出第一周|Lay out week one',[k+1])):'');
    });
  add('yk1221-13','树枝上的叶子|Leaves on two twigs','选好第一根吃几片，再让小袋鼠去吃第二根。可以换个数重试。|Choose how many leaves to eat on the first twig. Then move to the second. Try a different starting number.',
    '第二次吃掉的数量等于第一根剩下的数量。|The second meal matches the leaves left on the first twig.',
    '把第一根留下的叶子移到第二根的空位里，能补齐吗？|Could the leaves left on twig one fill the gaps on twig two?',
    ({at,box,pile,go,read,key})=>{
      const k=at(0,9),done=at(1,1)&&k>0;
      return box('第一根吃掉几片？|How many to eat from the first twig?',strip(many(9,i=>key('eat'+i,i+1,[i+1,0],i+1===k))))+
        box('第一根|First twig',pile(10,i=>i<k?'gone':'teal'))+box('第二根|Second twig',pile(10,i=>done&&i>=k?'gone':'blue'))+
        (done?read('数两根树枝上还在的叶子。换一次吃法再比较。|Count the leaves still there. Try again and compare.'):strip(go('再吃第二根|Eat from the second twig',k?[k,1]:null)));
    });
  add('yk1222-3','对一对两张账单|Compare two bills','两份账单里相同的食物可以一起划去。|Cross out matching items on the two bills.',
    '同样的三明治在两张账单上价钱相同。|The same sandwich has the same cost on both bills.',
    '两张账单相差的是一盒果汁的价钱。题目问了几盒？|The difference buys one juice. How many juices does the question ask about?',
    ({at,box,tile,tap})=>{
      const m=at(0,3);
      return many(2,i=>box(i?'14 元|$14':'12 元|$12',strip(tile('三明治|Sandwich',piece(m,0)?'gone':''),tile('果汁|Juice',piece(m,1)?'gone':'warm'),i?tile('果汁|Juice','warm'):'')))+
        strip(tap('food','划去相同的三明治|Cross out sandwiches',piece(m,0),[flip(m,0)]),tap('drink','各划去一盒果汁|Cross out a juice on each',piece(m,1),[flip(m,1)]));
    });
  add('yk1222-16','四张卡凑总和|Make a sum with four cards','选中四张卡，试着让它们合计为 20。再点一次可以换卡。|Pick four cards and try to make 20. Tap a chosen card again to trade it.',
    '如果想让一张卡尽量大，其他三张应当怎么选？|To make one card as large as possible, what should you do with the other three?',
    '先放入三张最小的卡。再看还差多少，剩下的卡片里有没有这个数？|Start with the three smallest. What is left to reach 20? Is it on an unused card?',
    ({at,key,read,L})=>{
      const m=at(0,127),n=count(m); let sum=0;
      const picks=many(7,i=>{const marked=piece(m,i);if(marked)sum+=2*i+1;return key('card'+i,2*i+1,n<4||marked?[flip(m,i)]:null,marked);});
      return strip(picks)+read(L('已选 |Picked ')+n+' / 4 · '+L('合计 |Sum ')+sum+' / 20');
    });

  add('yk3413-3','搭帐篷的夜晚|Nights at camp','点一张日期卡，表示那天晚上留在营地。再点取消。|Tap a date if that night is spent at camp. Tap again to unmark it.',
    '到达当天是早上，晚上可以住在营地。|You arrive in the morning, so that night can count.',
    '离开是在下午。那天晚上还会睡在营地吗？|You leave in the afternoon. Will you still be there that night?',
    ({at,box,key})=>{
      const m=at(0,1023);
      const date=i=>key('date'+i,i<7?i+25:i-6,[flip(m,i)],piece(m,i),i<7?'7 月 '+(i+25)+' 日|July '+(i+25):'8 月 '+(i-6)+' 日|August '+(i-6));
      return box('七月|July',strip(many(7,date)))+box('八月|August',strip(many(3,i=>date(i+7))));
    });
  add('yk3413-5','奖牌榜对照|Compare medal counts','点一种奖牌，划去两队同样多的部分。|Tap a medal type to cancel the matching part of both teams’ counts.',
    '只比较同一种奖牌，看看第一队各多了多少。|For each medal type, find how many more the first team has.',
    '把三种奖牌剩下的部分合并。|Combine what is left across all three categories.',
    ({at,tap,box,pile,tile})=>{
      const m=at(0,7);
      return grid(many(3,i=>{
        const a=[46,29,29][i],b=[38,27,23][i],on=piece(m,i);
        return box('',stack(strip(tap('medal'+i,['金牌|Gold','银牌|Silver','铜牌|Bronze'][i],on,[flip(m,i)])),
          strip(tile(a,on?'gone':''),tile('−'),tile(b,on?'gone':'')),on?pile(a-b,'warm'):tile('?','blank')));
      }));
    });
  add('yk3413-6','三家人的座位|Three family groups','双胞胎男孩的位置已固定。点其他位置，可以换成男孩或女孩。|The twin boys have fixed places. Tap the other places to switch between boys and girls.',
    '每家都只有三个孩子，两对双胞胎分别来自两家。|Each family has three children. The two sets of twins belong to different families.',
    '除了已经固定的男孩，还有谁一定要是男孩？|Apart from the fixed boys, must anyone else be a boy?',
    ({at,box,tile,key})=>{
      const m=at(0,31);
      return many(3,i=>box('第 '+(i+1)+' 家|Family '+(i+1),strip(i<2?many(2,()=>tile('双胞胎男孩|Twin boy','teal')):'',
        many(i<2?1:3,j=>{const n=i+j;return key('seat'+n,piece(m,n)?'女孩|Girl':'男孩|Boy',[flip(m,n)],piece(m,n));}))));
    });
  add('yk3413-7','两片夹一份|Pair the bread slices','点一包面包，把里面的面包片两个一组配好。|Tap a loaf to pair up the slices for sandwiches.',
    '半包有一整包的一半。|The half loaf has half as many slices as a whole one.',
    '一个小框里是两片面包，只能做一份三明治。数框时也别忘了半包。|Each small pack contains two slices and makes one sandwich. Include the half loaf.',
    ({at,box,pad,dot,pile,tap})=>{
      const m=at(0,7);
      return many(3,i=>{
        const n=i<2?24:12,grouped=piece(m,i);
        return box(i<2?'整包 '+(i+1)+'|Whole loaf '+(i+1):'半包|Half loaf',stack(
          grouped?strip(many(n/2,()=>pad(dot('warm')+dot('warm')))):pile(n),
          strip(tap('loaf'+i,grouped?'拆开|Unpair':'两片一组|Make pairs',grouped,[flip(m,i)]))));
      });
    });
  add('yk3413-8','数位小实验|Investigate each digit','点开 325 的每一位。观察每组小片能否两个两个地配完。|Open each digit of 325. Try to pair off all its counters.',
    '先分别看百位、十位和个位。|Inspect the hundreds, tens and units separately.',
    '再比较三个数码是否相同，合计是多少。逐句检查题目的说法。|Compare the digits and add them. Check each statement against your observations.',
    ({at,key,box,pad,dot,tile})=>{
      const m=at(0,7);
      return grid(many(3,i=>{
        const n=[3,2,5][i],show=piece(m,i);
        return box(['百位|Hundreds','十位|Tens','个位|Units'][i],stack(strip(key('digit'+i,n,[flip(m,i)],show)),
          show?strip(many(Math.floor(n/2),()=>pad(dot()+dot())),n%2?dot('warm'):''):tile('?','blank')));
      }));
    });
  add('yk3413-13','生日配对|Birthday matches','点一张生日卡轮换姓名。每人只用一次，尝试同时满足月份和日期的线索。|Tap a birthday to cycle through names. Use each name once and fit both clues.',
    '先找哪两张卡是同月的。|Look for two cards in the same month.',
    'A 的卡既能配上同月的卡，又能配上同日、不同月的卡。最后比较谁最早出生。|A shares a month with one person and a day number with another in a different month. Then find the earliest birthday.',
    ({at,swap,box,button,L,read})=>{
      const labels=['2 月 20 日|Feb 20','4 月 12 日|Apr 12','5 月 12 日|May 12','5 月 25 日|May 25'];
      const names=[0,1,2,3].map(i=>at(i,4)),used=names.filter(Boolean);
      return grid(many(4,i=>box(labels[i],strip(button('birth'+i,'·ABCD'[names[i]],swap(i,(names[i]+1)%5),names[i]?'am-pick':'',L(labels[i])+' · '+'?ABCD'[names[i]])))))+
        read(new Set(used).size<used.length?'有姓名重复，试试换一张。|A name is repeated. Try changing a card.':'卡片按生日从早到晚排好。|The cards are in calendar order.');
    });
  add('yk3413-14','两张活动名单|Two activity lists','先把 15 人放进吊桥名单，20 人放进滑索名单。点按钮让两份名单重叠。|Start with 15 bridge entries and 20 zip-line entries. Link entries that belong to the same person.',
    '同一个人参加两项，也只算一个人。|Someone on both lists is still just one person.',
    '当不同的人数刚好是 30 时，看看有多少对记录已经合在一起。|When you have exactly 30 people, count how many pairs of entries you joined.',
    ({at,pile,go,box,read,pad,dot,L})=>{
      const k=at(0,15);
      return grid(box('只玩吊桥|Bridge only',pile(15-k)),box('只玩滑索|Zip line only',pile(20-k,'teal')))+
        box('两项都玩 · 每对代表一人|Both · one pair per person',k?strip(many(k,()=>pad(dot()+dot('teal')))):read('还没合并|No matches yet'))+
        strip(go('合并一对记录|Link one pair',k<15?[k+1]:null),read(L('不同的人数 · |Distinct people · ')+(35-k)));
    });
  add('yk3414-2','试放数字卡 3|Insert the digit 3','点 2014 里面的空隙，把 3 插进去。点过的数会留下来，方便比较。|Tap a gap inside 2014 to insert 3. Keep your trials on the table to compare them.',
    '只能插在相邻的两个数字之间。|The new digit must go between two neighbouring digits.',
    '从左往右比较，直到遇到第一个不一样的数字。|Compare from the left up to the first digit that differs.',
    ({at,tile,button,box,read})=>{
      const m=at(0,7);
      return strip(many(4,i=>tile('2014'[i])+(i<3?button('gap'+i,'+3',piece(m,i)?null:[m|(1<<i)],'am-key','第 '+(i+1)+' 个空隙|Gap '+(i+1)):'')))+
        box('试过的数|Numbers tried',m?strip(many(3,i=>piece(m,i)?tile('2014'.slice(0,i+1)+'3'+'2014'.slice(i+1),'warm'):'')):read('等待放入数字卡|Choose a gap'));
    });
  add('yk3414-3','考拉的一天|A koala’s day','24 个格子各代表一小时。先把睡着的时间划去。|Each of the 24 spaces represents one hour. Cross out sleeping hours first.',
    '一天里，睡着的时间和醒着的时间合起来是 24 小时。|Sleeping hours and waking hours total 24.',
    '每个剩下的小时吃 50 克。可以把两个小时的食量合成一组。|Each waking hour takes 50 grams. Try combining two hours of food at a time.',
    ({at,pile,button,go,read,L,box})=>{
      const k=at(0,20);
      return box('一天 24 小时|24 hours in a day',pile(24,i=>i<k?'gone':'teal',6))+
        strip(go('睡一小时|Sleep 1 hour',k<20?[k+1]:null),button('sleep5','睡五小时|Sleep 5 hours',k<=15?[k+5]:null),read(L('已睡 |Asleep · ')+k+' / 20'));
    });
  add('yk3414-9','把糖放回碗里|Put the sweets back','从最后剩下的六颗开始，按相反顺序把糖放回去。|Begin with the six sweets left at the end. Undo the three turns in reverse order.',
    '每人拿走的一半，和当时留下的一半一样多。|At each turn, the amount taken equals the amount left.',
    '每倒退一人，需要复制当时整碗的糖。别只放回最初看到的六颗。|Each step back copies the whole current bowl, even after it grows beyond six.',
    ({at,pile,go,box,read})=>{
      const k=at(0,3),n=6*2**k;
      return box(['最后的碗|Final bowl','第三人动手前|Before turn 3','第二人动手前|Before turn 2','第一人动手前|Before turn 1'][k],
        pile(n,i=>k&&i>=n/2?'warm':'blue',6))+
        (k<3?strip(go('添回同样多|Put back an equal amount',[k+1])):read('一小组有六颗。数数一共有几组。|Count the groups of six.'));
    });
  add('yk3415-4','每周存钱|Weekly savings','按周三和周五的顺序，每存一次就往存钱罐里加两枚。|Visit Wednesday and Friday in turn. Add two coins on each visit.',
    '一周中有两次存钱的机会。|There are two deposits each week.',
    '先算一周存下的金额，再看五周一共有几个这样的小组。|Find one week’s savings, then count how many such groups fill five weeks.',
    ({at,links,link,read,tile,pad,dot,go,button})=>{
      const n=at(0,10);
      return links(many(5,i=>link(read('第 '+(i+1)+' 周|Week '+(i+1)),many(2,j=>2*i+j<n?pad(dot('warm')+dot('warm')):tile(j?days[4]:days[2],'blank')))))+
        (n<10?strip(go(n%2?'周五存两枚|Friday · save two':'周三存两枚|Wednesday · save two',[n+1]),n%2===0?button('week','存满一周|Save for the week',[n+2]):''):read('每枚代表一元。|Each coin represents one dollar.'));
    });
  add('yk3415-6','两位数试乘|Multiply two digits','先挑十位，再挑个位。观察乘积怎样变。|Choose a tens digit and a units digit. Watch their product.',
    '先找两数相乘得 15 的组合。|Start with pairs that multiply to 15.',
    '一个位置只能放一个数码。乘积符合后，别忘了题目最后问的是和。|Each position holds one digit. Once the product fits, remember to find the sum.',
    ({at,swap,key,box,tile})=>{
      const a=at(0,9),b=at(1,10);
      return box('十位|Tens',strip(many(9,i=>key('ten'+i,i+1,a===i+1?null:swap(0,i+1),a===i+1))))+
        box('个位|Units',strip(many(10,i=>key('one'+i,i,b===i+1?null:swap(1,i+1),b===i+1))))+
        strip(tile(a||'?'),tile('×'),tile(b?b-1:'?'),tile('='),tile(a&&b?a*(b-1):'?','warm'));
    });
  add('yk3417-21','动物园路线本|Zoo route book','点第一站，再点第二站。可以保存路线，重复的路线只记一次。|Tap a first stop, then a second. Save a route to your list only once.',
    '先检查第一站能不能去，再检查两站是不是不同的动物。|Check the first-stop rule and whether the two animals are different.',
    '先固定第一站，找遍第二站。交换前后顺序后再检查一次。|Hold the first stop fixed while you list all second stops. Recheck the rules after reversing a route.',
    ({at,swap,key,box,tile,go,read,L})=>{
      const animals=['长颈鹿|Giraffe','大象|Elephant','狮子|Lion','乌龟|Turtle'];
      const a=at(0,4),b=at(1,4),m=at(2,65535),idx=(a-1)*4+b-1;
      const phrase=i=>L(animals[Math.floor(i/4)])+' → '+L(animals[i%4]);
      const ok=a>0&&b>0&&a!==3&&a!==b&&!piece(m,idx);
      return many(2,j=>box(j?'第二站|Second stop':'第一站|First stop',strip(many(4,i=>key('site'+j+i,animals[i],swap(j,(j?b:a)===i+1?0:i+1),(j?b:a)===i+1)))))+
        strip(go('保存路线|Save route',ok?[a,0,flip(m,idx)]:null),
          a===3?read('第一站不能是狮子。|Do not start at the lion.'):a&&a===b?read('两站要不同。|Choose different stops.'):a&&b&&piece(m,idx)?read('这条已记过。|Already listed.'):'')+
        box('路线本|Your routes',m?strip(many(16,i=>piece(m,i)?tile(phrase(i),'teal'):'')):read('还没有保存路线。|No routes yet.'));
    });

  add('yext-gauss7-2025-8','烘焙量杯|Measure the flour','每次倒入半杯，看看两杯半的食谱需要几次。|Pour half a cup at a time. Fill the amounts in the recipe.',
    '两份半杯正好合成一整杯。|Two half cups make a full cup.',
    '先量满两整杯。剩下的半杯要不要再装一次？|Fill the two whole cups first. What do you need to do about the remaining half cup?',
    ({at,box,tile,go,read})=>{
      const n=at(0,5);
      return grid(many(3,i=>box(['第一杯|First cup','第二杯|Second cup','另外半杯|Extra half cup'][i],strip(many(i<2?2:1,j=>tile('½',2*i+j<n?'warm':'blank'))))))+
        (n<5?strip(go('倒入半杯|Pour half a cup',[n+1])):read('每个填好的格子代表一次装满量杯。|Each filled space is one full scoop.'));
    });
  add('yext-gauss7-2024-9','分段剪绳|Cut the strings','每次各取 6 厘米剪开。一个小片代表剪出的一段。|Cut a 6 cm length from each string at a time. A counter represents one piece.',
    '先看 6 厘米能分成几段 2 厘米和几段 3 厘米。|How many 2 cm pieces and 3 cm pieces fit in 6 cm?',
    '每次剪出的段数相差多少？两根绳子都用完时，这样的差积累了几次？|Compare the piece counts from one cut batch. How many times does this difference occur?',
    ({at,box,pad,dot,go,read,L})=>{
      const k=at(0,7);
      return many(2,i=>box(i?'杰夫 · 每段 3 厘米|Jeff · 3 cm each':'奥利维娅 · 每段 2 厘米|Olivia · 2 cm each',strip(k?many(k,()=>pad(many(i?2:3,()=>dot(i?'teal':'blue')))):read('还没剪|Uncut'))))+
       strip(go('各剪 6 厘米|Cut 6 cm from each',k<7?[k+1]:null),read(L('每根已用 |Used per string · ')+6*k+' / 42 cm'));
    });
  add('yext-gauss7-2024-7','秒表接力|Combine lap times','把第二圈的秒数挪给第一圈，试着把第一圈凑成整分钟。|Move seconds from lap two to lap one. Try to reach a whole minute on lap one.',
    '第一圈已有 45 秒，满 60 秒才能换成一分钟。|The first lap has 45 seconds beyond the minutes. It takes 60 to make a minute.',
    '只是把秒数在两边挪动，总时间不变。第一圈凑整后，再把两圈加起来。|Shifting seconds between laps preserves the total. Add the two times after rounding the first.',
    ({at,box,button,tile})=>{
      const k=at(0,35),time=s=>Math.floor(s/60)+' 分 '+s%60+' 秒|'+Math.floor(s/60)+' min '+s%60+' s';
      return grid(box('第一圈|Lap one',strip(tile(time(225+k),'warm'))),box('第二圈|Lap two',strip(tile(time(275-k),'teal'))))+
        strip(button('t1','挪 1 秒|Move 1 s',k<35?[k+1]:null,'am-main'),button('t5','挪 5 秒|Move 5 s',k<=30?[k+5]:null),button('t10','挪 10 秒|Move 10 s',k<=25?[k+10]:null));
    });
  add('yext-jk-2023-8','企鹅的鱼筐|Penguin fish baskets','实际抓到的鱼装一筐。把三倍的鱼摆出来，再比较两排。|One basket holds the actual catch. Lay out a triple catch, then compare the two rows.',
    '相同大小的筐里，装的鱼一样多。|Matching baskets contain equal numbers of fish.',
    '先划去两排都有的一筐。把多出的 24 条平均分给还没划去的筐。|Cancel one matching basket from each row. Share the 24 extra fish equally among the remaining baskets.',
    ({at,box,tile,go,pile,read,pad})=>{
      const n=at(0,3);
      return box('实际抓到的鱼|Actual catch',strip(tile('一筐|Basket',n>1?'gone':'')))+
       box('三倍的鱼|Triple catch',strip(n?many(3,i=>n===3&&i>0?pad(pile(12,'teal',4)):tile('一筐|Basket',n>1&&i===0?'gone':'')):tile('?','blank')))+
       (n<3?strip(go(['摆出三倍|Build the triple','划去相同的一筐|Cancel one basket each','平分多出的 24 条|Share the 24 extra fish'][n],[n+1])):read('实际鱼筐和这里的一筐一样多。|The original basket holds as many fish as one of these.'));
    });
  add('yext-jk-2024-6','两只大狗的重量|Comparing dog weights','每片代表 10 千克。把一袋狗粮加进来，再分成相等的两组。|Each counter is 10 kg. Add a bag of food, then make two equal groups.',
    '给莫莉的狗加上狗粮，刚好和霍莉的狗一样重。|Molly’s dog with the food weighs as much as Holly’s dog.',
    '分成一样重的两组后，哪一组不含狗粮？只数这一组，再换回千克。|Which equal group has no dog food? Count that group and convert the counters back to kilograms.',
    ({at,box,pile,go,read})=>{
      const k=at(0,2);
      if(k===2)return grid(box('莫莉的狗和狗粮|Molly’s dog plus food',pile(5,i=>i<3?'blue':'warm')),box('霍莉的狗|Holly’s dog',pile(5)))+
        read('蓝色是狗的重量，黄色是狗粮。|Blue represents the dogs. Gold represents the food.');
      return box(k?'两只狗和一袋狗粮|Both dogs and the food':'两只狗 · 80 千克|Both dogs · 80 kg',pile(8+2*k,i=>i<8?'blue':'warm'))+
        strip(go(k?'分成等重两组|Split into equal weights':'加上 20 千克狗粮|Add 20 kg of food',[k+1]));
    });

  // Upper-primary activities. Examples are starting positions for exploration,
  // not extra contest questions. A running count is never an answer marker.
  const total = numbers => numbers.reduce((t,n)=>t+n,0);
  const list = (size,f) => Array.from({length:size},(_,i)=>f(i));
  const digitSum = n => total([...String(n)].map(Number));
  const counters = (api,id,value,lo,hi,onChange,caption) => {
    const {button,tile,L}=api, name=L(caption);
    return strip(button(id+'minus','−',value>lo?onChange(value-1):null,'am-key',name+' '+L('减一|minus one')),
      tile(value,'teal'),button(id+'plus','+',value<hi?onChange(value+1):null,'am-key',name+' '+L('加一|plus one')));
  };
  function equalPiles(uid,title,cue,tip1,tip2,bells) {
    add(uid,title,cue,tip1,tip2,({at,swap,key,tile,box,read,tap,L})=>{
      const short=!bells&&at(15,1),size=bells?10:short?13:14,bin=at(0,2);
      const bins=[[],[],[]],loose=[];
      const places=many(size,i=>{
        const owner=at(i+1,3);
        (owner?bins[owner-1]:loose).push(i+1);
        return key('place'+i,owner?'ABC'[owner-1]+'·'+(i+1):i+1,swap(i+1,owner===bin+1?0:bin+1),owner===bin+1);
      });
      return (!bells?strip(tap('limit','只用 1 到 13|Use 1 through 13',short,swap(15,1-short))):'')+
        strip(many(3,i=>key('bin'+i,L('放进 |Send to ')+'ABC'[i],bin===i?null:swap(0,i),bin===i)))+
        box(L(bells?'铃铛的价钱|Bell prices':'数卡|Number cards')+' · '+L('未放 |Unplaced ')+loose.length,strip(places))+
        grid(many(3,i=>box('ABC'[i]+' · '+L('和 |Sum ')+total(bins[i]),strip(bins[i].length?bins[i].map(v=>tile(v)).join(''):tile('—','blank')))))+
        read(L('全部合计 |Grand total ')+size*(size+1)/2);
    });
  }
  equalPiles('yk3413-21','给铃铛分包|Pack the bells',
    '选一个包，再点铃铛的价钱。点同一枚可以取出，换包后点它可以移动。|Choose a pack, then tap a price. Tap again to unpack, or choose another pack to move a bell.',
    '每个价钱只有一个铃铛。把最贵的和最便宜的放在一起看看。|Each price occurs once. Compare the most expensive bell with the cheapest.',
    '分包不会改变总价。三包同价时，总价除以 3 应有什么特点？|Repacking keeps the total fixed. If three packs have equal value, what happens when the total is divided by 3?',true);
  equalPiles('yexp-lvo-2006-g5-5','三个等和小组|Three equal totals',
    '先选一组，再点数卡。试完 14 张后，切换到 13 张。|Choose a group, then tap a card. Try all 14 cards, then switch to 13.',
    '比较总和与三个小组的和。若能平分，每组要凑到多少？|If the cards split evenly, what sum would each group need?',
    '先从大数开始，找小数凑成一组。还要解释换一套牌时，总和能不能被 3 整除。|Build a group around a large number. When you switch sets, check whether its total is divisible by 3.',false);

  add('yk3413-11','一家人的年龄表|Family ages','每过一年，爸爸和三个孩子各长一岁。比较爸爸的年龄和孩子们的年龄总和。|Add one year to the father and each child. Compare the father’s age with the children’s combined age.',
    '先看今年爸爸比三个孩子合起来大多少岁。|Find how much older the father is than the children together now.',
    '一年后爸爸只增加一岁，孩子们的年龄总和增加几岁？两边的差每年减少多少？|The father gains one year. What do the children gain together? How fast does the gap close?',
    ({at,go,box,tile,read,L})=>{
      const n=at(0,12);
      return grid(box('爸爸|Father',strip(tile(33+n,'teal'))),box('三个孩子|Three children',strip(tile(5+n),tile('+'),tile(6+n),tile('+'),tile(10+n),tile('='),tile(21+3*n,'warm'))))+
        strip(go('再过一年|Next year',n<12?[n+1]:null),read(n?L('过去的年数 · |Years passed · ')+n:'今年|This year'));
    });
  add('yk3413-18','水果清单|Overlapping fruit lists','点开一条清单。同一水果在清单里每出现一次，就放一个小片。|Tap a list. Each fruit kind gets a counter whenever it appears on a list.',
    '“不是杏”的水果有哪些？|Which fruits are not apricots?',
    '三张清单全打开时，每个水果会被算几次？把重复算的部分去掉。|Open all three lists. How many times is each fruit counted? Adjust for that repetition.',
    ({at,tap,box,pile,read,L})=>{
      const m=at(0,7),names=['杏|Apricots','桃|Peaches','橙|Oranges'];
      const lines=['杏和桃 · 18|Apricots and peaches · 18','杏和橙 · 28|Apricots and oranges · 28','不是杏 · 30|Not apricots · 30'];
      return strip(many(3,i=>tap('fruit'+i,lines[i],piece(m,i),[flip(m,i)])))+
        grid(many(3,i=>box(names[i],pile(count(m & [3,5,6][i]),['blue','warm','teal'][i]))))+
        read(L('已选清单数量相加 · |Sum of selected counts · ')+total([18,28,30].map((v,i)=>piece(m,i)?v:0)));
    });
  add('yk3414-16','三位数登记簿|Three-digit register','选百位，再试十位。看看个位需要填什么。能填的数会记在这一行。|Choose the hundreds digit and test a tens digit. The register keeps each possible number in that row.',
    '百位至少是 1，十位和个位能是 0。|Hundreds must start at 1. Tens and units can be zero.',
    '固定百位和十位后，个位只有一种填法或者根本填不了。逐行观察记录数怎样变化。|Two chosen digits leave either one or no possible units digit. Compare the lengths of the rows.',
    ({at,swap,key,box,read,tile,L})=>{
      const h=1+at(0,8),trial=at(10,10),marks=at(h,1023);
      const trialState=t=>{const n=swap(10,t+1);if(h+t<=7)n[h]=marks|(1<<t);return n;};
      return box('百位|Hundreds',strip(many(9,i=>key('hun'+i,i+1,h===i+1?null:[i,...list(9,j=>at(j+1,1023)),0],h===i+1))))+
        box('十位|Tens',strip(many(10,i=>key('ten'+i,i,trial===i+1?null:trialState(i),piece(marks,i)))))+
        (trial?read(h+' + '+(trial-1)+' + ? = 7 · '+L(h+trial-1>7?'前两位的和已超过 7|The first two digits exceed 7 together':'个位 |Units digit ')+(h+trial-1>7?'':8-h-trial)):'')+
        box('按百位记录|Numbers by hundreds',stack(many(9,i=>{
          const m=at(i+1,1023);
          return m?strip(tile((i+1)+'··','teal'),many(10,j=>piece(m,j)&&i+j<=6?tile(100*(i+1)+10*j+6-i-j):'')):'';
        })||read('还没有记录。|No entries yet.')));
    });
  const toyOrders = (() => {
    const paths=a=>a.length?a.flatMap((v,i)=>paths(a.filter((_,j)=>i!==j)).map(t=>[v,...t])):[[]];
    return paths([0,1,2,3]);
  })();
  add('yk3415-13','玩具陈列架|Toy shelf','点两个玩具交换位置。让娃娃和飞船都挨着小车，再把排法记下来。|Tap two toys to swap them. Save a row when the doll and spaceship both touch the car.',
    '如果小车放在最左边或最右边，它能有几个邻居？|How many neighbours can the car have at an end?',
    '先把娃娃、小车、飞船当成一组。除了球能换位置，这一组内部还可以怎样换？|Treat doll, car and spaceship as a block. Besides moving the ball, how can you change the block?',
    ({at,key,go,box,tile,read,L})=>{
      const idx=at(0,23),pick=at(1,4),saved=at(2,16777215),row=toyOrders[idx],car=row.indexOf(0);
      const toys=['小车|Car','球|Ball','娃娃|Doll','飞船|Ship'];
      const fits=Math.abs(car-row.indexOf(2))===1&&Math.abs(car-row.indexOf(3))===1;
      const arrange=many(4,i=>{
        const order=row.slice();
        if(pick)[order[i],order[pick-1]]=[order[pick-1],order[i]];
        const next=toyOrders.findIndex(x=>x.join('')===order.join(''));
        return key('toy'+i,toys[row[i]],[next,pick?0:i+1,saved],pick===i+1);
      });
      return box('从左到右|Left to right',strip(arrange))+
        strip(go('记录排法|Save order',fits&&!piece(saved,idx)?[idx,0,saved|(1<<idx)]:null),
          read(piece(saved,idx)?'这一排已经记过。|Already recorded.':fits?'小车两边各有一件指定的玩具。|Both required toys are beside the car.':'检查紧挨着小车的玩具。|Check the toys next to the car.'))+
        box('已记录的排法|Your orders',stack(many(24,i=>piece(saved,i)?strip(tile(toyOrders[i].map(x=>L(toys[x])).join(' · '),'teal')):'')||read('暂时为空|None yet')));
    });
  add('yext-gauss7-2024-18','机器人出厂记录|Robot factory log','每点一次就装配一台机器人。选一种颜色和号码，试着尽量晚些才重复。|Tap a colour and number to assemble a robot. Try to delay the first repeat.',
    '号码相同、颜色不同，仍然算两种机器人。|Matching numbers in different colours are different robots.',
    '先做完所有互不相同的组合。第一次重复的是做完它们之前，还是之后？|Try every distinct combination first. Does the first repeat happen before or after those are finished?',
    ({at,box,key,read,L})=>{
      const used=at(0,4095),duplicate=at(1,12),colour=['红色|Red','蓝色|Blue','绿色|Green'];
      return many(3,i=>box(colour[i],strip(many(4,j=>{const z=4*i+j,was=piece(used,z);
        return key('robot'+z,j+1,duplicate?null:[used|(1<<z),was?z+1:0],was,L(colour[i])+' '+(j+1));
      }))))+(duplicate?read(L('这台以前做过了 · |Already made · ')+L(colour[Math.floor((duplicate-1)/4)])+' '+(1+(duplicate-1)%4)):read('已做过的搭配会被标记。|Used combinations are marked.'));
    });

  add('yext-gauss8-2023-16','等和配对桌|Equal-sum pairs','每次点两张数卡配成一组。再点已经配好的卡，可以拆开那一组。|Choose two cards to make a pair. Tap either card in a finished pair to separate it.',
    '试试让最大的数先找最小的数。|Try pairing the largest number with the smallest.',
    '如果让最大数配另一个更大的伙伴，最小数还能凑到同样的和吗？|If the largest gets a larger partner, could the smallest still reach that sum?',
    ({at,key,box,tile,read})=>{
      const v=[41,35,19,9,26,45,13,28],p=list(8,i=>at(i+1,8)),pending=at(0,8);
      const pairs=[],cards=many(8,i=>{
        const next=[pending,...p];
        if(p[i]){
          if(p[i]-1>i)pairs.push([v[i],v[p[i]-1]]);
          next[p[i]]=0;next[i+1]=0;
        }else if(!pending||pending===i+1)next[0]=pending===i+1?0:i+1;
        else{next[0]=0;next[pending]=i+1;next[i+1]=pending;}
        return key('pair'+i,p[i]?v[i]+' · '+v[p[i]-1]:v[i],next,pending===i+1);
      });
      return box('数卡|Number cards',strip(cards))+
        box('对照每一组的和|Compare sums',strip(pairs.length?pairs.map(([a,b])=>tile(a+' + '+b+' = '+(a+b),'teal')).join(''):read('先试一对。|Try a pair.')));
    });
  add('yexp-rumo-2018-g7-3','试锯两根木头|Try two sample logs','每次从一根木头上锯下一米。对比锯了几次和得到了几段。|Cut off one metre at a time. Compare the number of cuts with the pieces you get.',
    '最后一米已经是一段，还要再锯吗？|When the last metre is left, does it need another cut?',
    '把每一根都算进去。最初已经有 30 段，最后要有几段？|Include every log. You start with 30 pieces. How many should there be at the end?',
    ({at,swap,box,tile,button,read,L})=>many(2,i=>{
      const n=i+3,cuts=at(i,n-1);
      return box(n+' 米原木|'+n+' m log',stack(strip(many(cuts,()=>tile('1 m','warm')),tile(n-cuts+' m','teal')),
        strip(button('saw'+i,'锯下一米|Cut off 1 m',cuts<n-1?swap(i,cuts+1):null,'',n+' 米原木锯下一米|Cut 1 m from the '+n+' m log'),
        read(L('锯了 |Cuts ')+cuts+' · '+L('段数 |Pieces ')+(cuts+1)))));
    }));
  add('yexp-lv-2022-g5-2','成对数字的间隔|Gaps between equal digits','点一个位置，在空格和 1、2、3 之间轮换。下方记录两张同号卡中间隔了几个位置。|Tap a space to cycle through blank, 1, 2 and 3. Check the number of places between each matching pair.',
    '间隔数不包括两端的卡片。|Do not include the two matching cards in the gap.',
    '先放两个 3。它们的间隔最长，可以选择的位置最少。|Start with the 3s. Their gap is largest, leaving the fewest placements.',
    ({at,swap,key,box,read,tile,L})=>{
      const row=list(6,i=>at(i,3));
      return box('六个位置|Six positions',strip(many(6,i=>key('digit'+i,row[i]||'·',swap(i,(row[i]+1)%4),!!row[i],L('位置 |Place ')+(i+1)+' · '+(row[i]||L('空|empty'))))))+
        grid(many(3,i=>{
          const kind=i+1,n=row.filter(k=>k===kind).length;
          return box(L('数码 |Digit ')+kind,n===2?strip(tile(L('间隔 |Gap ')+(row.lastIndexOf(kind)-row.indexOf(kind)-1),'teal')):read(L('已放 |Placed ')+n+' / 2'));
        }));
    });
  add('yexp-lv-2022-g5-5','消息从少到多排|Messages in order','从每人一条开始。让下一人比前一人多一条，再看看总数。|Start with one message each. Make each new count one more than the previous count and watch the total.',
    '若条数都不同，排好序后后一人最少要比前一人多几条？|With distinct counts in order, what is the smallest increase from one classmate to the next?',
    '最后把尽量小的总数与 54 比较。把任何一人的条数再增加，能使总数更小吗？|Compare the lowest possible total with 54. Could increasing any count reduce the sum?',
    ({at,go,box,read,tile,L})=>{
      const k=at(0,9);
      const rests=list(10,i=>i<=k?i+1:1);
      return box('每人发出的条数|Messages per classmate',strip(many(10,i=>tile(rests[i],i<=k?'teal':'blank'))))+
        strip(go('排好下一人|Set the next count',k<9?[k+1]:null),read(L('现在合计 |Total now ')+total(rests)+' · '+L('题目合计 54|Given total 54')));
    });
  add('yproof1','给奇数颗石子找伙伴|Pair odd collections','换两堆的大小，再分别两两配对。试试把没配上的石子放在一起。|Change the two piles and pair stones in each. Then combine the leftovers.',
    '给一堆奇数颗的石子配对，每次会留下几颗？|How many stones are left over whenever an odd pile is paired off?',
    '换几种奇数试试。剩下的石子能不能配完，跟前面配成多少对有关系吗？|Try other odd piles. Does the number of complete pairs change what happens to the leftovers?',
    ({at,pad,dot,box,tap,go,read})=>{
      const left=at(0,4),right=at(1,4),stage=at(2,2);
      return grid([left,right].map((n,i)=>box(i?'乙堆|Pile B':'甲堆|Pile A',stack(strip(
        tap('size'+i,'换个奇数 · '+(2*n+1)+'|Change size · '+(2*n+1),false,[i?left:(left+1)%5,i?(right+1)%5:right,0])),
        strip(many(n,()=>stage?pad(dot()+dot()):dot()+dot()),stage<2?dot(stage?'warm':'blue'):'')))).join(''))+
        (stage===2?box('一起看余下的石子|Combined leftovers',strip(pad(dot('warm')+dot('warm')),read('每一对用掉两颗。|Each pair uses two.'))):
        strip(go(stage?'把余下的放一起|Combine leftovers':'各自配对|Pair each pile',[left,right,stage+1])));
    });

  add('yk5613-22','两份猫咪名单|Two lists of cats','把 32 个黑耳标记分给两排猫。试着把标记从条纹组挪到无条纹组，也可以挪回来。|Share 32 black-ear markers between two rows of cats. Move markers from the striped group to the plain group or back again.',
    '两种特征可以同时出现在一只猫身上。先算一算还有多少只猫没有条纹。|A cat may have both traits. How many cats have no stripes?',
    '把没有条纹的位置尽量用满。其余的黑耳猫只能放在哪里？|Fill as many unstriped places as possible. Where must the remaining black-eared cats go?',
    ({at,box,pile,button,read})=>{
      const shifted=at(0,13),overlap=27-shifted,plain=5+shifted;
      return read('黄片代表有一只黑耳朵，蓝片代表没有这种特征。|Gold means one black ear. Blue means no such mark.')+
        box('有条纹 · 27|Striped · 27',pile(27,i=>i<overlap?'warm':'blue'))+
        box('无条纹 · 66−21−27|No stripes · 66−21−27',pile(18,i=>i<plain?'warm':'blue'))+
        strip(button('out','移到无条纹组|Move to plain group',shifted<13?[shifted+1]:null,'am-main'),
          button('batch','一次移五个|Move five to plain group',shifted<=8?[shifted+5]:null),
          button('back','移回条纹组|Move to striped group',shifted?[shifted-1]:null));
    });
  add('yk5614-18','弹珠余数表|Marble remainders','先取符合题意的一袋弹珠。逐颗添加，比较按 3 颗和按 5 颗分的余数。|Try a sample bag that fits both clues. Add marbles and compare the remainders for groups of 3 and 5.',
    '两个余数起初都是 2。加一颗时，凑满一组就把余数改回 0。|Both remainders start at 2. Whenever a group fills, the remainder returns to 0.',
    '换一袋试试。起点的余数相同，两行余数的变化会不同吗？|Try another starting bag. If the starting remainders match, can the two patterns of changes differ?',
    ({at,go,key,box,tile,read,L})=>{
      const idx=at(0,2),k=at(1,20),base=[17,32,47][idx];
      return box('起初的弹珠数|Initial marble count',strip(many(3,i=>key('sample'+i,[17,32,47][i],i===idx?null:[i,0],idx===i))))+
        grid([3,5].map(m=>box(L('每组 |Group size ')+m,strip(tile(L('余 |Remainder ')+((base+k)%m),'teal')))).join(''))+
        strip(go('再添一颗|Add a marble',k<20?[idx,k+1]:null),read(L('添入的颗数 · |Added · ')+k));
    });
  add('yk5617-13','五天的行程|Five walking days','更改周一的里程，后面每天仍比前一天多 2 千米。观察五天合计。|Adjust Monday’s distance. Each day stays 2 km above the previous day. Watch the five-day total.',
    '周一与周五合起来，和周二与周四合起来，哪一对更远？|Compare Monday plus Friday with Tuesday plus Thursday.',
    '如果每天都多走 1 千米，五天合计会增加多少？先凑到 70 千米，再找题目问的是哪一天。|Adding 1 km each day changes the total by how much? Reach 70 km, then check which day the question asks for.',
    api=>{
      const {at,links,link,tile,read,box,L}=api,first=at(0,14)+5;
      const row=list(5,i=>first+2*i);
      return box('周一 · 千米|Monday · km',counters(api,'walk',first,5,19,n=>[n-5],'周一|Monday'))+
        links(many(5,i=>link(read(days[i]),tile(row[i]))))+read(L('五天合计 · |Five-day total · ')+total(row)+' km');
    });
  add('yext-gauss7-2019-16','回文数制作台|Palindrome maker','选百位和十位，再把首位数字复制到末尾。试着换一个十位。|Choose hundreds and tens, then copy the first digit to the last place. Try a new middle digit.',
    '三位数的百位能是 0 吗？中间那一位呢？|Could the first digit of a three-digit number be 0? What about the middle digit?',
    '前两位确定之后，最后一位还有几种选法？换一个百位再检查。|After the first two digits are fixed, how many choices remain for the last? Try another first digit.',
    ({at,box,key,go,tile,read})=>{
      const a=at(0,9),b=at(1,10),mirror=at(2,1);
      return box('百位|Hundreds',strip(many(9,i=>key('first'+i,i+1,a===i+1?null:[i+1,b,0],a===i+1))))+
        box('十位|Tens',strip(many(10,i=>key('middle'+i,i,b===i+1?null:[a,i+1,0],b===i+1))))+
        strip(tile(a||'?'),tile(b?b-1:'?'),tile(mirror?a:'?','warm'),go('复制首位|Copy first digit',a&&b&&!mirror?[a,b,1]:null))+
        (mirror?read('正着读一次，倒着再读一次。|Read it forwards and backwards.'):'');
    });
  add('yext-jmc-2025-9','四张数码卡|Four digit cards','按顺序给两个两位数放卡片。点上面的数字放入下一格，点已放好的卡可以取回。|Fill two two-digit numbers in order. Tap a digit to put it in the next space. Tap a placed card to return it.',
    '选好四个数字后，试着把某个十位和个位的位置交换。第一个位置不能是 0。|Choose four digits and try trading a tens digit with a units digit. Neither number can start with 0.',
    '同样减少 1，放在十位能让和少多少？放在个位呢？|How far does the sum fall if you reduce a tens digit by 1? What about a units digit?',
    ({at,swap,box,key,button,tile,read,L})=>{
      const values=list(4,i=>at(i,10)),next=values.indexOf(0);
      const slot=i=>button('back'+i,values[i]?values[i]-1:'?',values[i]?swap(i,0):null,'am-key am-pick',L('第 '+(i+1)+' 张|Card '+(i+1))+' · '+(values[i]?values[i]-1:'?'));
      const value=i=>(values[i]-1)*10+values[i+1]-1;
      return box('可用的数字|Digits to use',strip(many(10,i=>key('new'+i,i,next<0||values.includes(i+1)||(!i&&next%2===0)?null:swap(next,i+1)))))+
        strip(slot(0),slot(1),tile('+'),slot(2),slot(3),tile('='),tile(next<0?value(0)+value(2):'?','teal'))+
        read('先填左边的空位，四个数字不能重复。|The leftmost gap fills first. Use each digit at most once.');
    });

  add('yext-jk-2023-17','三块石头|Three stones','点姓名旁的按钮换颜色。下方只记实际情况，请自己把它和三句话逐一对照。|Tap a stone to switch its colour. Compare the observations below with the three claims yourself.',
    '如果两块石头颜色相同，说它们同色就是一句真话。|When two colours match, a claim that they match is true.',
    '先让前两人的话都不成立。再把三块石头的颜色一起反过来，比较红石块数。|Make the first two claims false. Reverse all three colours and compare the number of red stones.',
    ({at,button,box,read,L})=>{
      const m=at(0,7),names=['阿里|Ali','贝芙|Bev','查兹|Chaz'],same=(i,j)=>L(names[i])+' + '+L(names[j])+' · '+L(piece(m,i)===piece(m,j)?'同色|same':'不同色|different');
      return grid(many(3,i=>box(names[i],strip(button('stone'+i,piece(m,i)?'红石|Red':'绿石|Green',[flip(m,i)],piece(m,i)?'am-mark':'am-green',L(names[i])+' '+L(piece(m,i)?'红石|red':'绿石|green'),piece(m,i))))))+
        box('实际情况|Observations',stack(read(same(0,1)),read(same(1,2)),read(L('红石数 |Red stones · ')+count(m))))+
        strip(button('invert','同时换色|Reverse all colours',[7-m]));
    });
  add('yproof2','抽袜子试验|Sock drawer trials','每次选一种可能抽到的颜色，摆出前三只袜子。可以退一步，换个颜色再试。|Choose one possible colour per draw. Try three draws, then undo one and test the other colour.',
    '先想办法让前两只颜色不同。|Try making the first two colours different.',
    '如果前两只相同，何时已经配成一双？如果不同，第三只的两种可能都要看。|If the first two match, when is a pair made? Otherwise check both possible third colours.',
    ({at,box,button,tile,read})=>{
      const drawn=list(3,i=>at(i,2)).filter(Boolean),n=drawn.length;
      return box('依次抽出的颜色|Draw order',strip(many(3,i=>tile(drawn[i]===1?'黑袜|Black':drawn[i]===2?'蓝袜|Blue':'?',drawn[i]===1?'black':drawn[i]===2?'':'blank'))))+
        strip(button('black','抽到黑袜|Draw black',n<3?[...drawn,1]:null),button('blue','抽到蓝袜|Draw blue',n<3?[...drawn,2]:null,'am-main'))+
        (n===3?read('这只是一种情况。换一种结果，看看结论会变吗？|This is one case. Does changing a draw change what is guaranteed?'):'');
    });
  add('yproof3','把第二行倒过来|Reverse the second row','选一个较小的 n 来试。把相同的两行数按相反顺序排好，再逐列相加。|Try a small value of n. Reverse one of the two rows, then add down each column.',
    '一行从小到大，另一行从大到小。相邻两列中，上面加 1 时，下面怎样变？|One row rises and the other falls. When the top goes up by 1, what happens to the bottom?',
    '一共有几列？两行的总和是原来那一行的几倍？想想为什么换成任意正整数 n 也成立。|How many columns are there? How many copies of the original sum did you use? Explain why the pattern holds for any positive n.',
    ({at,key,box,links,link,tile,go,read})=>{
      const n=at(0,7)+3,step=at(1,2);
      return box('试用 n|Try n',strip(many(8,i=>key('n'+i,i+3,n===i+3?null:[i,0],n===i+3))))+
        links(many(n,i=>link(tile(i+1),tile(step?n-i:i+1,'warm'),step===2?tile(n+1,'teal'):'')))+
        (step<2?strip(go(step?'逐列求和|Add the columns':'倒排第二行|Reverse row two',[n-3,step+1])):read('从任意一列开始读，看看每列的和。|Pick any column and compare its sum to the rest.'));
    });
  add('yexp-lv-2022-g5-1','甜甜圈分切台|Doughnut portions','先试只平分成两块或三块。点任意一个甜甜圈，轮换切法。|Explore equal halves and thirds first. Tap a doughnut to change the cut.',
    '这里试的是一种切法。每人拿一个半份和一个三分之一份，合起来能有多少？|This tests one possible plan. What share does one half and one third make?',
    '一共 12 个孩子，想让每人各拿一块，就要看看两种小块各有多少。|There are 12 children. Compare the number of pieces of each kind if everyone takes one of each.',
    ({at,swap,key,box,read,L})=>{
      const kinds=list(10,i=>at(i,2)),half=kinds.filter(n=>n===1).length,third=kinds.filter(n=>n===2).length;
      const labels=['整|1','两半|2','三份|3'];
      return box('整只 → 两等份 → 三等份|Pieces per doughnut · 1 whole → 2 halves → 3 thirds',strip(many(10,i=>key('cut'+i,labels[kinds[i]],swap(i,(kinds[i]+1)%3),!!kinds[i],L('第 '+(i+1)+' 个|Doughnut '+(i+1))+' · '+L(['整只|whole','两半|halves','三等份|thirds'][kinds[i]])))))+
        grid(box('半份的块数|Half pieces',read(half+' × 2 = '+2*half)),box('三分之一份的块数|Third pieces',read(third+' × 3 = '+3*third)))+
        read(L('还没切的个数 · |Uncut · ')+(10-half-third));
    });
  add('yexp-lv-2023-g5-5','硬币兑换机|Coin exchange','交出一枚红币换五枚蓝币，或交出一枚蓝币换三枚红币。每次只换一枚。|Give up one red coin for five blue coins, or one blue for three red. Trade one coin per move.',
    '把交出去的也算进去。手里的总数这一次增加多少？|Include the coin you pay. By how much did the total grow?',
    '看两种换法让总数的奇偶性怎样变化。如果红蓝一样多，总数会是哪种奇偶性？|Compare how each trade affects parity. What parity would equal colour counts require?',
    ({at,box,tile,button,read,L})=>{
      const red=at(0,500000,1),blue=at(1,500000),n=red+blue;
      return grid(box('红币|Red',strip(tile(red,'red'),read(red%2?'奇数|Odd':'偶数|Even'))),
        box('蓝币|Blue',strip(tile(blue),read(blue%2?'奇数|Odd':'偶数|Even'))))+
        strip(button('tradeRed','交 1 红，收 5 蓝|Pay 1 red, get 5 blue',red&&blue<=499995?[red-1,blue+5]:null),
          button('tradeBlue','交 1 蓝，收 3 红|Pay 1 blue, get 3 red',blue&&red<=499997?[red+3,blue-1]:null))+
        read(L('合计 · |Total · ')+n+' · '+L(n%2?'奇数|Odd':'偶数|Even'));
    });

  add('yk5615-22','九户人家的登记表|Nine households','点一户，每次加一人。到五人后再点会回到一人。看看哪两户会超过限制。|Tap a house to add a resident. After five it returns to one. Watch which neighbours exceed the limit.',
    '每户至少一人，所以任何一户都不能超过五人。|Each house has at least one resident, limiting every neighbour to at most five.',
    '把前八户分成四对，最后一户单独看。试试让每一对都达到上限。|Pair up the first eight houses and consider the last separately. Try reaching the bound in every pair.',
    ({at,swap,box,key,read,links,link,L})=>{
      const homes=list(9,i=>1+at(i,4));
      const issues=homes.flatMap((x,i)=>i&&x+homes[i-1]>6?[i+'–'+(i+1)]:[]);
      return links(many(9,i=>link(read(L('户 |No. ')+(i+1)),key('house'+i,homes[i],swap(i,homes[i]%5),homes[i]>1,L('第 '+(i+1)+' 户|House '+(i+1))+' · '+homes[i]))))+
        box('相邻两户合计|Adjacent totals',read(list(8,i=>homes[i]+homes[i+1]).join(' · ')))+
        read(L('总人数 · |Residents · ')+total(homes)+' · '+L('超出 6 人的邻居 |Neighbours over 6 ')+(issues.join(', ')||L('无|None')));
    });
  add('yk5615-23','试着不配成对|Avoid a matching pair','按你选的次序模拟取水果。每次取一个，不能放回。试着拖到尽量晚才凑出同色的苹果和梨。|Simulate a possible draw order, one fruit at a time without replacement. Delay a matching apple and pear as long as possible.',
    '想避开同色的一对，每种颜色里就只能取一种水果。|To avoid a match, take just one kind of fruit per colour.',
    '分别比较绿色和黄色中哪种水果多。取完还能避开配对的最大一批后，下一次会怎样？|For each colour, compare the two counts. After the longest possible run without a match, what must the next draw do?',
    ({at,swap,box,pile,button,read,L})=>{
      const labels=['绿苹果|Green apples','黄苹果|Yellow apples','绿梨|Green pears','黄梨|Yellow pears'],limits=[3,5,7,2];
      const drawn=limits.map((v,i)=>at(i,v)),matched=(drawn[0]&&drawn[2])||(drawn[1]&&drawn[3]);
      return grid(many(4,i=>box(labels[i],stack(pile(limits[i],j=>j<drawn[i]?'gone':i%2?'warm':'teal'),
        strip(button('draw'+i,L('取一个 · 剩 |Draw one · left ')+(limits[i]-drawn[i]),drawn[i]<limits[i]?swap(i,drawn[i]+1):null,'',
          L('取一个 |Draw ')+L(labels[i])+' · '+(limits[i]-drawn[i])))))))+
        read(L('已取 |Drawn ')+total(drawn)+' · '+L(matched?'已有同色的苹果和梨|An apple and pear share a colour':'还没有同色的苹果和梨|No matching apple and pear yet'));
    });
  add('yext-gauss7-2022-16','三次抛币记录|Coin-toss records','依次选择三次可能出现的面，收集不重复的记录。|Choose a possible face for each of three tosses. Collect distinct records.',
    '正反正和反正正有相同的正面次数，记录的顺序一样吗？|HTH and THH have the same number of heads. Are they the same ordered record?',
    '固定第一次为正面，再把后两次的情况列全。第一次为反面时也要列全。|Fix heads on the first toss and vary the remaining two. Repeat with tails first.',
    ({at,key,go,box,read,tile,L})=>{
      const bits=at(0,7),mask=at(1,255),face=b=>L(b?'反|T':'正|H'),record=m=>list(3,i=>face(piece(m,i))).join(' ');
      return box('当前顺序 · 点一面就翻转|Current order · tap to flip',strip(
        many(3,i=>key('toss'+i,face(piece(bits,i)),[flip(bits,i),mask],piece(bits,i),L('第 '+(i+1)+' 次|Toss '+(i+1))+' · '+face(piece(bits,i)))),
        go('记下这次顺序|Record this order',piece(mask,bits)?null:[bits,mask|(1<<bits)])))+
        grid(many(2,b=>box(b?'第一次为反|Tails first':'第一次为正|Heads first',
          strip(many(8,i=>i%2===b&&piece(mask,i)?tile(record(i),'teal'):'')||read('未记录|Empty')))));
    });
  add('yext-gauss7-2021-17','两张折扣签|Two sale tags','选一个试用原价。第一次降一半，第二次按新价每次减去它的 10%，累计到 40%。|Pick a starting price and halve it. Then subtract four tenths, one at a time, always using the price after the first sale.',
    '第二张折扣签上写的 40%，是按哪个价钱算的？|What price is the 40% on the second tag based on?',
    '把两次一共省的钱和最初标价比较。换个原价再试，节省的比例会变吗？|Compare the total saving to the starting price. Try another price. Does the percentage saved change?',
    ({at,box,key,tile,go,read,pile,L})=>{
      const idx=at(0,2),stage=at(1,5),initial=[40,80,120][idx],half=initial/2,price=stage?half-(stage-1)*half/10:initial;
      return box('试用原价|Sample original price',strip(many(3,i=>key('price'+i,[40,80,120][i],i===idx?null:[i,0],idx===i))))+
        box('每片是原价的二十分之一|Each counter is 1/20 of the original',pile(20,i=>i<20*price/initial?'blue':'gone'))+
        strip(tile(L('现价 |Now ')+price,'teal'),tile(L('累计节省 |Saved ')+(initial-price),'warm'))+
        (stage<5?strip(go(stage?'再减去第二个价格的 10%|Take 10% of the second price off':'先降价 50%|Take off 50%',[idx,stage+1]),
          stage?read(L('第二次已降 |Second sale · ')+(stage-1)*10+'%'):''):read('两次都已完成。试着用原价作分母。|Both sales are complete. Use the original price as the denominator.'));
    });
  add('yext-gauss8-2025-16','日托中心备餐|Dog daycare bowls','把狗每六只分成一组。每添一组，就安排食物碗、水碗和零食碗。|Bring in six dogs at a time. Provide bowls for food, water and treats for each new group.',
    '六只狗既可以两只一组，也可以三只一组。|Six dogs can be split into pairs or into groups of three.',
    '先算一组狗会用几只碗，等碗的总数凑到 77，再换回狗的只数。|Count the bowls per group. Once there are 77 bowls, turn the number of groups back into a dog count.',
    ({at,box,tile,go,read,L})=>{
      const k=at(0,10);
      return strip(go('再来六只狗|Add six dogs',k<10?[k+1]:null),read(L('已到组数 · |Groups · ')+k))+
        grid(['食物|Food','水|Water','零食|Treats'].map((name,i)=>box(name,strip(tile(k+' × '+[6,3,2][i]+' = '+k*[6,3,2][i],'teal')))).join(''))+
        read(L('碗的总数 · |Bowls in all · ')+11*k+' / 77');
    });
  add('yproof5','数位与余数|Digits and remainders','点数位更换数字，再把各位上的整十、整百拆开，看两种除法留下的余数。|Tap the digits to change the number. Break apart its place values and compare remainders.',
    '10 可以拆成 9 和 1，100 可以拆成 99 和 1。千位呢？|10 is 9 plus 1, and 100 is 99 plus 1. What about 1000?',
    '原数和数字和的差由哪些数相加而成？每一部分都能被 3 整除吗？|What makes up the difference between a number and its digit sum? Can 3 divide every part?',
    ({at,swap,key,tap,box,read,tile,L})=>{
      const ds=list(4,i=>([1,2,3,4][i]+at(i,9))%10),n=Number(ds.join('')),sum=total(ds),opened=at(4,1);
      const change=i=>swap(i,(at(i,9)+1)%10);
      return box('数字卡 · 前面的 0 不计|Digits · ignore leading zeros',strip(many(4,i=>key('place'+i,ds[i],n===9*10**(3-i)&&ds[i]===9?null:change(i),false,L(['千位|Thousands','百位|Hundreds','十位|Tens','个位|Units'][i])+' '+ds[i]))))+
        strip(tap('break','拆开数位|Expand the digits',opened,swap(4,1-opened)))+
        (opened?box('除数字和外，还剩下|Remove the digit sum to leave',stack(read(ds[0]+' × 999 + '+ds[1]+' × 99 + '+ds[2]+' × 9 = '+(n-sum)),
          strip(tile(n+L(' 除以 3 余 | mod 3 = ')+n%3,'teal'),tile(sum+L(' 除以 3 余 | mod 3 = ')+sum%3,'warm')))):
          read(L('原数 |Number ')+n+' · '+L('数字和 |Digit sum ')+sum));
    });
  add('yproof6','握手记录员|Handshake log','先后点两个人记录一次握手。再点下一对，同一对也可再次握手。|Tap two people to record a handshake, then pick another pair. A pair can shake again.',
    '一次握手只发生一回，为什么会改变两个人的记录？|Why does one handshake change two people’s records?',
    '找两人原来次数同奇偶的情况，再找一奇一偶的情况。奇数次的人数各会怎么变？|Compare a pair with matching parities to one with opposite parities. How does the number of odd counts change?',
    ({at,links,link,key,read,tile,L})=>{
      const pick=at(0,5),counts=list(5,i=>at(i+1,1000000)),odds=counts.filter(n=>n%2).length;
      return links(many(5,i=>{
        const next=[pick?0:i+1,...counts];
        if(pick&&pick!==i+1){next[pick]++;next[i+1]++;}
        return link(key('person'+i,'ABCDE'[i],next,pick===i+1),tile(counts[i],counts[i]%2?'warm':'teal'),read(counts[i]%2?'奇|Odd':'偶|Even'));
      }))+read(L('个人记录总和 · |Total entries · ')+total(counts)+' · '+L('奇数次的人数 |People with odd counts · ')+odds);
    });

  add('yexp-lvo-2006-g6-3','留下哪一篮|Which basket stays behind?',
    '换几组装法。点一篮把它留下，比较选中两篮与留下那篮的两种水果。|Try different loads. Tap a basket to leave out. Compare each fruit in the chosen pair with the omitted basket.',
    '超过全部的一半，等价于选走的比留下的多。苹果和梨要分别比较。|Having more than half means taking more than you leave. Compare apples and pears separately.',
    '一种水果能有几篮各占至少一半？注意第三篮里也有这种水果。|For a single fruit, how many baskets can each hold at least half? The third basket also contains that fruit.',
    ({at,key,box,button,read,L})=>{
      const examples=[[[7,1],[2,5],[1,4]],[[8,9],[1,2],[3,1]],[[3,2],[3,1],[2,2]]];
      const i=at(0,2),stay=at(1,3),b=examples[i];
      return strip(button('load','换一组装法|Change loads',[(i+1)%3,0]),read(L('第 |Example ')+(i+1)+L(' 组| ')))+
        grid(many(3,j=>box('ABC'[j],stack(read(L('苹果 |Apples ')+b[j][0]+' · '+L('梨 |Pears ')+b[j][1]),
          strip(key('leave'+j,stay===j+1?'留下这篮|Left behind':'试留这篮|Leave this one',stay===j+1?null:[i,j+1],stay===j+1))))))+
        (stay?box('选中的两篮与剩下的一篮|Chosen pair compared with the basket left behind',stack(many(2,k=>{
          const saved=b[stay-1][k],taken=total(b.map(pair=>pair[k]))-saved;
          return read(L(k?'梨 · |Pears · ':'苹果 · |Apples · ')+taken+(taken===saved?' = ':taken>saved?' > ':' < ')+saved);
        }))):'');
    });
  add('yexp-lvo-2005-g6-2','火柴堆选择器|Choose match piles',
    '每行的两个数合计 15。每行最多选一个，再点另一个可以替换。试试把总数凑到 78。|Each row adds to 15. Choose at most one size per row. Swap your choice to try to reach 78.',
    '这里模拟每种大小不重复、两堆也凑不成 15 的情形。为什么每行至多选一个？|This models no repeated sizes and no pair totalling 15. Why is one per row the limit?',
    '把每行都换成较大的数。能不能比这样选还多？和 78 比较后，再解释原命题。|Take the larger size in each row. Could any other allowed choice do better? Compare with 78 and explain the claim.',
    ({at,swap,key,box,read,L})=>{
      const chosen=list(7,i=>at(i,2)),s=total(chosen.map((v,i)=>v===0?0:v===1?i+1:14-i));
      return box('每组总和 15|Pairs totalling 15',stack(many(7,i=>strip(
        key('low'+i,i+1,swap(i,chosen[i]===1?0:1),chosen[i]===1),
        key('high'+i,14-i,swap(i,chosen[i]===2?0:2),chosen[i]===2),
        read(chosen[i]?L('已选 |Chosen · ')+(chosen[i]===1?i+1:14-i):'未选|Unused')))))+
        read(L('选中的火柴总数 · |Matches selected · ')+s+' / 78');
    });
  add('yexp-lvo-1994-g5-3','互寄贺卡试验|Sending greetings',
    '按 A 到 J 给 10 人编号，J 后又轮到 A。每人都向后数同样的几个位置寄卡。点选 5 个距离，观察 A 的收发名单。|Label the ten collectors A to J and wrap back to A. Everyone sends at the same five offsets ahead. Choose the offsets and inspect A’s two lists.',
    '这只是在试一种寄法。要证明任意寄法的结论，想想一共寄了多少张。|This is one type of plan. For a proof about all plans, count all the cards sent.',
    '每对不同的人若都不互寄，最多能有一张卡。十个人能组成多少对？|Without an exchange, a pair of people allows at most one card. How many pairs do ten people form?',
    ({at,box,key,read,tile,L})=>{
      const m=at(0,511),n=count(m),letters='ABCDEFGHIJ';
      const people=back=>many(9,i=>piece(m,i)?tile(letters[back?9-i:i+1],back?'teal':'warm'):'');
      return box(L('向后数几位 · |Offsets ahead · ')+n+' / 5',strip(many(9,i=>key('offset'+i,i+1,n<5||piece(m,i)?[flip(m,i)]:null,piece(m,i)))))+
        grid(box('A 寄给谁|Sent by A',strip(people(false)||tile('—','blank'))),box('谁寄给 A|Sent to A',strip(people(true)||tile('—','blank'))))+
        read('先找两个名单都出现的字母，再想所有寄法是否都会有互寄的一对。|Look for a name on both lists. Then consider whether every possible plan must include an exchange.');
    });
  add('yexp-grossman-2024-m-2','六位数加法实验|Six-digit addition lab',
    '在同一行点两个数字交换位置。改变两个加数的顺序，再看三个数各自的数字和。|Tap two digits in the same number to swap them. Rearrange the addends and compare all three digit sums.',
    '每次调换位置，两个加数各自的数字和会变吗？|Do swaps change the digit sum of either addend?',
    '竖式每进一次位，本列少 10，左边一列多 1。各列的总数会减少多少？|Each carry removes 10 from one column and adds 1 to the next. By how much does that lower the digit sum?',
    ({at,key,box,read,tile,L})=>{
      const vals=list(12,i=>at(i,6)||[1,2,3,4,5,6,6,4,2,5,3,1][i]),selected=at(12,12);
      const numbers=[0,6].map(i=>Number(vals.slice(i,i+6).join(''))),result=total(numbers);
      return many(2,j=>box(L('加数 |Addend ')+(j+1)+' · '+L('数字和 |Digit sum ')+digitSum(numbers[j]),strip(many(6,t=>{
        const i=6*j+t,order=vals.slice();
        const ready=selected>0&&Math.floor((selected-1)/6)===j;
        if(ready)[order[i],order[selected-1]]=[order[selected-1],order[i]];
        return key('swap'+i,vals[i],[...order,ready?0:i+1],selected===i+1,L('第 '+(j+1)+' 行第 '+(t+1)+' 位|Row '+(j+1)+', digit '+(t+1))+' · '+vals[i]);
      }))))+box('两数的和|Result',strip(tile(result,'teal'),read(L('数字和 |Digit sum ')+digitSum(result))));
    });
  return Object.freeze({play,change});
})();
function playAid(uid,lang,state={}) { return RoadPrimaryTools.play(uid,lang,state); }
function changeAid(uid,state,action) { return RoadPrimaryTools.change(uid,state,action); }

// Read the printed sequence from the bilingual statement. Never read an answer or a selected route.
function numStripSource(record,meta){
  if(!record?.zh?.text||meta?.group&&meta.group!=='young')return null;
  const statement=String(record.zh.text);
  const numbers=statement.match(/^(?:给一排小卡片印号码，依次印|从左到右，号码卡上的数依次是\s*)(\d+(?:、\d+){1,11})。/);
  if(numbers)return {type:'stamp',values:numbers[1].split('、'),head:numbers[0]};
  const drums=statement.match(/^(?:鼓谱从左读到右，依次是|从左到右，鼓谱卡的颜色依次是\s*)([红蓝](?:、[红蓝]){1,11})。/);
  if(drums)return {type:'drum',values:drums[1].split('、'),head:drums[0]};
  const list=statement.match(/^(?:卡片上写着\s*|数卡上的数分别是\s*|有\s*)?(\d+(?:\s*[、,，]\s*\d+){1,11})\s*(?:号卡各一张|[一二三四五六七八九十]+张数字卡|这些数字卡|[。])/);
  if(!list||!/(?:卡片上写着|数卡上的数分别是|号卡各一张|张数字卡|这些数字卡)/.test(list[0]))return null;
  return {type:'list',values:list[1].split(/\s*[、,，]\s*/)};
}
function cardStrip(record,language,meta){
  const data=numStripSource(record,meta);
  if(!data)return '';
  const en=language==='en',drum=data.type==='drum';
  const title=en?(drum?'Drum cards':'Number cards'):(drum?'鼓谱卡':'号码卡');
  const order=en?'Read from left to right':'从左到右读';
  const items=data.values.map((v,i)=>{
    const word=drum?(en?(v==='红'?'Red':'Blue'):v+'色'):v;
    const style=drum?(v==='红'?' numStripRed':' numStripBlue'):'';
    const position=(en?'Card ':'序号 ')+(i+1);
    // Only strings validated as digits, or fixed color and position names, reach the markup.
    return `<li class="numStripCard${style}" role="listitem"><span class="numStripIndex">${position}</span><b class="numStripValue"${drum?'':' translate="no"'}>${word}</b></li>`;
  }).join('');
  return `<div class="numStrip" lang="${en?'en':'zh-Hans'}"><div class="numStripHeading">${title} · ${order}</div><ol class="numStripRow" role="list" aria-label="${title} · ${order}">${items}</ol></div>`;
}

// Call on an unpacked lesson before dealing its shuffled openings. All identifiers,
// answer keys, draw tables, route and step order, and numeric final options stay intact.
function clarifyCardSteps(record,meta){
  const data=numStripSource(record,meta);
  if(!data||data.type==='list'||data.head.startsWith('从左到右，'))return record;
  const drum=data.type==='drum',cards=data.values,zh=record.zh,en=record.en;
  if(![zh,en].every(v=>v?.routes?.length===2&&v.routes.every(r=>r.steps?.length===3)))return record;
  const left=zh.routes[0].steps,right=zh.routes[1].steps;
  const first=left[0].ask.match(/前(\d+)张/),group=right[0].ask.match(/记(\d+)[次下]/);
  if(!first||!group)return record;
  const n=Number(first[1]),k=Number(group[1]),tail=cards.length-n;
  if(n<=0||tail<=0)return record;
  const unit=drum?'鼓谱卡':'号码卡',name=drum?'drum card':'number card';
  const value=(i,english)=>drum?(english?(cards[i]==='红'?'red':'blue'):cards[i]+'色'):cards[i];
  const index=(i,english)=>english?`${drum?'Drum':'Number'} card ${i+1} (${value(i,true)})`:`第 ${i+1} 张${unit}（${value(i,false)}）`;
  const list=(lo,hi,english)=>cards.slice(lo,hi).map((_,i)=>value(i+lo,english)).join(english?', ':'、');
  const prefix=`前 ${n} 张${unit}（${list(0,n,false)}）`;
  const headEN=`the first ${n===3?'three':n===4?'four':n} ${name}s (${list(0,n,true)})`;
  const noun=(v)=>drum?(+v===1?'beat':'beats'):(+v===1?'stamp':'stamps');
  const amount=(v,english)=>english?`${v} ${noun(v)}`:drum?`敲 ${v} 下鼓`:`盖 ${v} 次章`;
  const action=drum?'敲鼓':'盖章',thing=drum?'beats':'stamps';
  const special=!drum&&cards.join(',')==='20,22,30,33,40,42'&&zh.text.includes('号码中只要有0');
  const leading=drum?'从左到右，鼓谱卡的颜色依次是 ':'从左到右，号码卡上的数依次是 ';
  zh.text=leading+cards.join('、')+'。'+zh.text.slice(data.head.length);
  const finalZh=drum?'照着整排鼓谱卡，一共要敲几下鼓？':'给这些号码卡盖章，一共要盖几次章？';
  const finalEn=drum?'How many beats do you play for the whole row of drum cards?':'How many stamps do you put on all the number cards?';
  if(special){
    zh.text=leading+cards.join('、')+'。每张号码卡只看一次。卡上的号码里有数字 0，就在这张卡上盖 1 次章。没有数字 0，就不盖章。'+finalZh;
    en.text='From left to right, the number cards show '+cards.join(', ')+'. Check each number card once. If its number contains the digit 0, put one stamp on the card. Otherwise, leave the card unstamped. '+finalEn;
  }else{
    zh.text=zh.text.replace(/一共(?:敲几下|要盖几次章)？$/,finalZh);
    en.text=en.text.replace(/How many (?:beats do you play|times do you stamp)\?$/,finalEn);
  }
  zh.hint=drum?'序号表示鼓谱卡的位置。看每张卡的颜色和敲鼓规则，再记下要敲几下。':'序号表示号码卡的位置。先看卡上的号码，再按规则记下盖章次数。不盖章就记 0 次。';
  en.hint=drum?'The card index gives its position. Read the colors in order and count the beats for each drum card.':'The card index gives its position. Read each printed number and count its stamps. Record 0 for an unstamped card.';
  const leftEn=en.routes[0].steps,rightEn=en.routes[1].steps;
  const set=(z,e,field,a,b)=>{z[field]=a;e[field]=b};
  set(zh.routes[0],en.routes[0],'title',drum?'分两段数鼓点':'分两段数印章',drum?'Count beats in two groups':'Count stamps in two groups');
  set(zh.routes[1],en.routes[1],'title',k?'按'+action+'次数分组':drum?'数不用敲鼓的卡':'数不盖章的卡',k?'Group by number of '+thing:drum?'Count silent cards':'Count unstamped cards');
  set(left[0],leftEn[0],'ask',`看${prefix}。下面哪一项的${action}次数正确？`,`Look at ${headEN}. Which statement gives the correct number of ${thing} for a card?`);
  if(special)leftEn[0].ask='Look at the first three cards, numbered 20, 22 and 30. Which statement gives the correct number of stamps for a card?';
  set(left[1],leftEn[1],'ask',`${prefix}一共要${drum?'敲几下鼓':'盖几次章'}？`,`How many ${thing} are needed for ${headEN}?`);
  for(let i=0;i<left[0].options.length;i++){
    const m=left[0].options[i].match(/^第(\d+)张记(\d+)[次下]$/);
    if(!m||!cards[+m[1]-1])continue;
    const id=+m[1]-1;
    left[0].options[i]=index(id,false)+amount(m[2],false);
    leftEn[0].options[i]=index(id,true)+' — '+amount(m[2],true);
  }
  for(let i=0;i<right[0].options.length;i++){
    const m=right[0].options[i].match(/^第(\d+)张（/);
    if(!m||!cards[+m[1]-1])continue;
    right[0].options[i]=index(+m[1]-1,false);
    rightEn[0].options[i]=index(+m[1]-1,true);
  }
  const instruction=k?amount(k,false):drum?'不用敲鼓':'不用盖章';
  set(right[0],rightEn[0],'ask',`哪张${unit}${k?'要':''}${instruction}？`,k?`Which ${name} calls for ${amount(k,true)}?`:drum?'Which drum card calls for no beats?':'Which number card stays unstamped?');
  set(right[1],rightEn[1],'ask',`一共有几张${unit}${k?'要':''}${instruction}？`,k?`How many ${name}s call for ${amount(k,true)} each?`:drum?'How many drum cards call for no beats?':'How many number cards stay unstamped?');
  for(const r of [0,1])set(zh.routes[r].steps[2],en.routes[r].steps[2],'ask',finalZh,finalEn);
  const counts=left[0].why.match(/依次记([0-9、]+)[次下]/)?.[1].split('、');
  if(counts?.length===n){
    const z=counts.map((v,i)=>index(i,false)+amount(v,false)).join('，');
    const e=counts.map((v,i)=>index(i,true)+' — '+amount(v,true)).join('. ');
    set(left[0],leftEn[0],'why',z+'。',e+'.');
  }
  if(special)set(left[0],leftEn[0],'why','20 和 30 的号码里各有数字 0，所以各盖 1 次章。22 里没有数字 0，不盖章。前 3 张号码卡依次盖 1、0、1 次章。','The numbers 20 and 30 each contain the digit 0, so each card gets one stamp. The card showing 22 gets no stamp. The stamp counts for the first three number cards are 1, 0 and 1.');
  left[1].why=prefix+'的'+action+'次数相加，'+left[1].why;
  leftEn[1].why='Add the '+thing+' for '+headEN+'. '+leftEn[1].why;
  left[2].why=left[2].why.replace(/^后\d+张记/,`后 ${tail} 张${unit}（${list(n,cards.length,false)}）的${action}次数为 `);
  leftEn[2].why=leftEn[2].why.replace(/^The rest give /,`The last ${tail} ${name}s (${list(n,cards.length,true)}) contribute `);
  const positions=right[0].why.match(/第([0-9、]+)张/)?.[1].split('、').map(x=>Number(x)-1);
  if(positions?.length&&positions.every(i=>cards[i])){
    const showZh=positions.map(i=>index(i,false)).join('、');
    const showEn=positions.map(i=>index(i,true)).join(', ');
    const z=showZh+(k?'要'+instruction:instruction)+'。';
    const e=showEn+(positions.length===1?' calls for ':' call for ')+amount(k,true)+(positions.length===1?'':' each')+'.';
    set(right[0],rightEn[0],'why',z,e);
    set(right[1],rightEn[1],'why',z+`共 ${positions.length} 张${unit}。`,e+` That makes ${positions.length} ${name}${positions.length===1?'':'s'}.`);
  }
  right[2].why=right[2].why.replace(/每张最多记1[次下]。去掉不计的，/,`每张${unit}最多${amount(1,false)}。减去不用${action}的卡片数，`).replace(/记(\d+)[次下]的有(\d+)张/g,(_,v,c)=>`${c} 张${unit}各${amount(v,false)}`).replace('把要记的加起来','把'+action+'次数加起来');
  rightEn[2].why=rightEn[2].why.replace('Each place counts at most once. Take out the zeros.',drum?'Each drum card adds at most one beat. Subtract the silent cards.':'Each number card gets at most one stamp. Subtract the unstamped cards.').replace(/(\d+) at (\d+) each/g,(_,c,v)=>`${c} ${name}${c==='1'?'':'s'} with ${amount(v,true)}${c==='1'?'':' each'}`).replace('Add the nonzero values.','Add all the '+thing+'.');
  for(const v of record.open?.valid||[]){
    const i=v.i??v.index;
    if(i===0)v.zh=`先数${prefix}的${action}次数，再数剩下的卡片。`;
    if(i===0)v.en=`Count the ${thing} for ${headEN}, then for the remaining cards.`;
    if(i===1){
      v.zh=k?`把${action}次数相同的${unit}分成一组，再把各组的次数相加。`:`先数有几张${unit}不用${action}，再从卡片总数中减去它们。`;
      v.en=k?`Group ${name}s by the number of ${thing}, then add the group totals.`:drum?'Count silent drum cards and subtract that count from the number of cards.':'Count unstamped number cards and subtract that count from the number of cards.';
    }
  }
  for(const v of record.open?.dead||[]){
    const m=v.zh?.match(/第(\d+)张固定记为(\d+)[次下]/);
    if(!m||!cards[+m[1]-1])continue;
    const j=+m[1]-1;
    v.zh=`认定${index(j,false)}要${amount(m[2],false)}，其余卡片按规则处理。`;
    v.en=`Assign ${amount(m[2],true)} to ${index(j,true)} and use the rule for the other cards.`;
    if(v.why?.zh)v.why.zh=v.why.zh.replace(/^第\d+张是“[^”]+”。/,index(j,false)+'。').replace(/这里应记(\d+)[次下]/,(_,c)=>'这张卡应'+amount(c,false));
  }
  return record;
}
