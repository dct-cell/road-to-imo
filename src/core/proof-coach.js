// Decision cards: show a complete mathematical assertion instead of editing a
// token. Keep definitions and routine calculations in the surrounding notes.
const ProofCoach=(()=>{
 const bi=(zh,en)=>({zh,en});
 const driven=s=>!!s.loc&&!s.multi&&!s.final&&!s.method&&/沿着这一步|从这个结果倒推|草稿中写成了/.test(s.ask);
 const blind=/^(?:先(?:给出|写出)?|故|所以|因此|答[：:]?)?\s*(?:(?:所求|本题|它的|满足条件的)?(?:最[大小](?:可能)?值|答案|结果|结论|所有解|正确答案|最优值|可能的值|答案分别|答案如下|答案只有|解集)(?:和最[小大]值)?(?:为|是|如下|[：:=])|(?:the )?(?:minimum|maximum|smallest|largest|answer|optimal value|solution set|only solution)(?: (?:value|possible|of|answer|value of|integer))*\s*(?:is |are |:))/i;
 const dropLead=s=>{
   if(!s||!blind.test(s.trim()))return s||'';
   const end=s.search(/[。！？\n]|\.(?:[ \n]|$)/);
   return end>=0?s.slice(end+1).trim():''
 };
 // Keep fenced mathematical expressions intact while locating the inference.
 const gap=/\{\\boxed\{\\color\{#[A-Fa-f0-9]{6}\}\{\\scriptsize\s*(\d+)\}\}\}|【([1-9])】|\[([1-9])\]/g;
 const clean=v=>v.replace(/^\s*[①②③④⑤⑥⑦⑧⑨⑩]\s*/u,'').trim();
 const latex=x=>x.replace(/^(\$+)([\s\S]*?)\1$/,'$2');
 const normalize=x=>x.replace(/\s+/g,'').replace(/[。，.,;；：:]$/,'');
 const marks=s=>(s.match(/\$/g)||[]).length;
 function piece(step,index,lang){
   const valid=step.ok.slice().sort((a,b)=>step.loc[a]-step.loc[b]);
   const choices=[];for(const i of valid)choices[step.loc[i]]??=clean(step.options[i]);
   const body=step.ask.replace(/\n(?:沿着这一步，|从这个结果倒推，|草稿中写成了|In this step,|Working backwards,|The draft uses )[\s\S]*$/,'').trim();
   const raw=dropLead(body);
   if(!raw||!dropLead(step.why))return;
   let found=0,tex=false;
   const slot='\uE152';
   const loc=step.loc[index];
   let text=raw.replace(gap,(all,a,b,c,p)=>{
      const k=Number(a||b||c)-1;
      if(choices[k]==null)return all;
      if(k===loc){found++;tex=!!a;return slot}
      return a?latex(choices[k]):choices[k]
   });
   if(found!==1||!text.includes(slot))return;
   const hit=text.indexOf(slot);
   let left=0,right=text.length,mode=0;
   for(let j=0;j<text.length;j++){
     if(text[j]==='$'&&text[j-1]!=='\\'){
       const n=text[j+1]==='$'?2:1;
       if(!mode)mode=n;else if(mode===n)mode=0;
       j+=n-1;continue
     }
     if(mode)continue;
     const mark=text[j];
     if(!/[。；;\n！？!?]/.test(mark)&&!(mark==='.'&&/\s/.test(text[j+1]||'')))continue;
     if(j<hit)left=j+1;
     else if(j>hit){right=j;break}
   }


   const max=lang==='zh'?210:396;
   let claim=text.slice(left,right).trim().replace(/^[，,、]+\s*/,'');
   if(!claim||claim===slot||!claim.includes(slot)||claim.length>max||marks(claim)%2||/【\d】|\\scriptsize\s*\d|[⎕◻]/.test(claim))return;
   const answer=choices[loc],plain=latex(answer).replace(/\\(?:leq?|geq?|lt|gt|frac|neq?|cdot|times|sqrt|dfrac|tfrac|boxed|displaystyle|ldots|binom|circ|quad|dots|div|bmod|mod|pmod|left|right)\b/g,'').replace(/[^A-Za-zα-ωΑ-Ωᵢₙⱼⁿₖ]/gu,'');
   const prefix=claim.slice(0,claim.indexOf(slot)),suffix=claim.slice(claim.indexOf(slot)+1);
   // A scalar obtained by cancelling, copying a value, or evaluating a small
   // arithmetic expression is evidence for a decision, not a decision itself.
   const mathEvidence=/[A-Za-zα-ωΑ-Ω]/u.test(prefix+suffix);
   const variable=!!plain;
   if(!variable&&!(lang==='en'||(mathEvidence||/[\u4e00-\u9fff]{4}/.test(claim))&&/反设|若|区间|范围|共有|最多|至少|倍数|两种|两类|恰好|区间|所有|位置|排列|共有|至多|配对|每种|两两|充分|剩余|一共|度数|交点|对应|同一|抽屉|不同|性质|质因|选择|合数|补集|余数|奇数|偶数|模 |只能|整除|下界|上界|不可能|非负|正数|单调|严格|唯一|相交|垂直|平行|共圆|相似|全等|等价|必要|充分|分成|构造|每个/.test(claim)))return;
   const rest=text.slice(0,left).trim();
   const context=(step.setup?dropLead(step.setup):'').trim();
   const err=/^(?:\s*由\s*)?S\d+$|[【】]|沿着这一步|草稿中写成了|^The draft uses /;
   const setup=[context,rest].filter((x,k)=>x&&x!==claim&&x.length<(lang==='zh'?620:1150)&&!err.test(x)&&marks(x)%2===0&&(!k||!context.endsWith(x))).join('\n');
   const candidate=k=>{
      let value=clean(step.options[k]);
      if(tex)value=latex(value);
      return claim.replace(slot,()=>value).trim()
   };
   const indices=step.options.flatMap((_,k)=>step.loc[k]===loc?[k]:[]);
   const options=indices.map(candidate);
   if(options.length<3||options.some(x=>!x||marks(x)%2||x.length>max+100)||new Set(options.map(normalize)).size!==options.length)return;
   if(lang==='zh'&&(blind.test(options[0])||/所求最[大小]值|唯一答案为|正确答案|(?:答案|结论)为|前面所得的关系[\-–]前面所得的关系/.test(options[0])))return;
   if(options.some(x=>x.trim().length<3||/^[=≠<>≤≥+−]|[=≠<>≤≥+−]$/u.test(x.trim())))return;
   
   // Strong relations and nontrivial bounds precede single-letter identities.
   const level=Math.min(4,plain.length)+Math.min(3,Math.floor(answer.length/6))+(variable?2:0)+
      (/\\(?:ge|le|frac|sum|angle)|[≠≡≤≥∠∑∈∣]/u.test(answer)?2:0);
   return {claim,indices,options,level,answer,setup,variable}
 }


 // Match a local inference, not merely the category printed on the paper.
 const questions=[
  [/抽屉|鸽巢/, '按这里的分组方式，什么情况必然出现？','Which outcome is forced by the grouping?'],
  [/图中|度数之和|顶点|染色|着色/, '如何利用当前的结构限制可能的情形？','Which restriction follows from this configuration?'],
  [/不变量|保持不变|始终不变/, '哪一个判断在每次操作后仍然成立？','Which statement survives each legal move?'],
  [/归纳|递推|前一项/, '怎样把已经知道的情形推到下一步？','Which implication carries the argument forward?'],
  [/两两不同|互不相同/, '互异条件排除了哪些可能？请选择仍成立的推断。','Which inference survives the distinctness requirement?'],
  [/整除|素数|质因|同余|倍数|取模|模 ?[0-9p]|奇偶|余数|因子/, '对这些整数，哪条限制能从已有条件推出？','Which restriction on these integers follows from the conditions?'],
  [/函数值|单调|一一映射|单射|满射|代入|自变量/, '先看可取的范围。下面哪一步保留了题设条件？','Check the allowed inputs. Which inference respects the assumptions?'],
  [/取等|等号|极值|上界|下界|放缩|均值不等式|柯西/, '注意估计的方向与等号条件。哪条推断成立？','Check direction and equality conditions. Which inference holds?'],
  [/圆幂|割线|切线|圆周角|共圆|外接圆/, '图中的圆与相交的直线能给出什么关系？','Which relation follows from the circles and lines in the diagram?'],
  [/相似|全等|平行|垂直|夹角|等腰|边长|内积|向量/, '对照给定条件，哪个关系有依据？','Which relation follows from the givens?'],
  [/反设|矛盾|不妨假设|不可能/, '检验这一假设，哪条推论是有效的？','Which consequence follows when we test this assumption?'],
  [/计数|方案|选取|排列|组合数|个数|方法数|种数|恰有|一共有/, '哪种计数方式与题目的限制一致？','Which count respects the restrictions?'],
  [/概率|随机|期望/, '考虑可能的结果和各自的权重，哪一个推断成立？','Which conclusion respects the possible outcomes and their weights?'],
  [/充要|等价|当且仅当/, '检查推理方向。这里能得到哪一条关系？','Check the direction of implication. Which relation is justified?'],
  [/边界|端点|区间|取值范围/, '把临界情形也算在内，哪条限制仍然成立？','Which restriction is still true at the boundary?']
 ];
 const general=[
  ['根据题设，下面哪一步可以作为出发点？','Which first step is justified by the givens?'],
  ['要把条件和目标联系起来，可以先得到什么关系？','Which relation connects the givens to the goal?'],
  ['沿用前面的记号，哪条推断在这里成立？','Using the notation so far, which inference is valid here?'],
  ['检查这里用到的条件，下面哪一步成立？','Which step is valid under the conditions in play?'],
  ['回到要证明的结论，现在哪一步有依据？','Returning to the goal, which step is justified?']
 ];
 function prompt(s,first,last,rid,used){
   const chosen=questions.find(v=>v[0].test(s)&&!used.has(v[1]));
   if(chosen){used.add(chosen[1]);return bi(chosen[1],chosen[2])}
   return bi(...general[first?0:last?4:1+rid%3])
 }


 function compose(z,e,idx,len,used){
   const groups=[];
   for(const k of z.ok){
     const zh=piece(z,k,'zh'),en=piece(e,k,'en');
     if(!zh||!en||zh.indices.join(',')!==en.indices.join(','))continue;
     if(zh.options.some(x=>/^(?:答案是|答案为|最小值为|最大值为|所有解为)/.test(x)))continue;
     groups.push({zh,en,k})
   }
   if(!groups.length)return;
   groups.sort((a,b)=>b.zh.level-a.zh.level);
   const focus=groups[0];
   const question=prompt(focus.zh.claim,idx===0||!used.has("start"),idx===len-1,idx,used);
   used.add("start");const pair={};
   for(const l of ['zh','en']){
     const v=focus[l],old=l==='zh'?z:e;
     const accepted=v.indices.flatMap((j,i)=>old.ok.includes(j)?[i]:[]);
     pair[l]={ask:question[l],why:dropLead(old.why),options:v.options,ok:accepted,multi:false,decision:true};
     if(v.setup)pair[l].setup=v.setup
   }
   return pair
 }
 function withoutIntro(v){
    const intro=dropLead(v.ask);
    return !intro?{...v,ask:v.ask}:{...v,ask:intro}
 }
 function direction(rz,re){
   const chosen=[],used=new Set(),skipped=[];
   let reasoned=false,carry=[];
   for(const [idx,step] of rz.steps.entries()){
      const en=re.steps[idx];
      if(!en)continue;
      if(step.method)continue;
      if(!driven(step)){
        chosen.push({zh:step,en});continue
      }
      reasoned=true;
      let part=compose(step,en,idx,rz.steps.length,used);
      if(!part&&typeof ReasonPatterns!=='undefined'){
         const zhwhy=dropLead(step.why),enwhy=dropLead(en.why);
         if(zhwhy&&enwhy)part=ReasonPatterns.situate({...step,why:zhwhy,setup:dropLead(step.setup)},{...en,why:enwhy,setup:dropLead(en.setup)},used);
      }
      if(!part){
        const zs=dropLead(step.why),es=dropLead(en.why);
        if(zs&&es)carry.push(bi(zs,es));
        continue
      }
      for(const l of ['zh','en']){
        const last=chosen.at(-1)?.[l]?.why||'';
        const notes=carry.map(o=>o[l]).concat(part[l].setup||last).filter((s,i,a)=>s&&a.indexOf(s)===i&&!a.some(x=>x!==s&&x.includes(s)));
        if(notes.length)part[l].setup=notes.join('\n\n')
      }
      carry=[];chosen.push(part)
   }
   if(chosen.length&&carry.length){
     for(const l of ['zh','en']){
       const final=chosen.at(-1)[l];
       const all=[final.why,...carry.map(v=>v[l])];
       chosen.at(-1)[l]={...final,why:all.filter((t,i)=>all.indexOf(t)===i&&!all.some(x=>x!==t&&x.includes(t))).join('\n\n')}
     }
   }
   return {chosen,reasoned}
 }


 function adapt(source,m){
   if(!m||m.group==='young'||!source.open||!source.zh?.routes?.length||source.id==='c41b0eb8110787b003'||source.id==='62259085b7f374c62d')return source;
   const a=source.zh.routes,b=source.en.routes;
   const pairs=a.map((r,i)=>direction(r,b[i]));
   const usable=pairs.flatMap((v,i)=>v.chosen.length?[i]:[]);
   if(!usable.length)return source;
   const first=usable.reduce((j,k)=>pairs[k].chosen.length>pairs[j].chosen.length?k:j);
   const create=(k,l)=>{
     const route=source[l].routes[k];
     const selection=pairs[k].chosen.map(v=>v[l]);
     return {...route,steps:selection}
   };
   const idx=i=>usable.includes(i)?i:first;
   const mapEntries=entries=>entries.map(v=>({...v,i:idx(v.i)}));
   const open={...source.open,valid:mapEntries(source.open.valid),dead:mapEntries(source.open.dead)};
   const out={...source,open};
   for(const l of ['zh','en']){
     out[l]={...source[l],routes:a.map((r,i)=>create(idx(i),l))};
   }
   return out
 }
 return {adapt,piece,compose,direction,driven}
})();
