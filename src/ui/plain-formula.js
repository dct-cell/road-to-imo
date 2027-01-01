// Read-only typography for the older bilingual cards. Do not mutate choices
// or keys. Existing TeX is handled by the original restricted KaTeX path.
const PlainFormula=(()=>{
 const scripts='⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱᵃᵇᶜᵈᵉʰʲᵏˡᵐᵖʳˢᵗᵘᵛʷˣʸᶻᵀᴺᴸᴷᴰᴹᵅᵝᶿ₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵧ';
 const syntax=new RegExp('(?:^|[ \\t])(?:=|<|>)[ \\t]*[+\\-−]?[0-9]|[_^ΠΣ∑∏∫∠√≤≥≠≡∈⊂⊆∉⇒∞⊥∥±∝∣↔∧∨×÷−·⋅⊤∆△'+scripts+']|(?:[a-zA-Z0-9()]\\s*[=<>/+*-]\\s*[a-zA-Z0-9(])|[a-zA-Z0-9]\\\\[A-Za-z]','u');
 const subord=c=>scripts.indexOf(c)>=scripts.indexOf('₀');
 const code={'×':'\\times ','⋅':'\\cdot ','·':'\\cdot ','÷':'\\div ','>=':'\\ge ','<=':'\\le ','!=':'\\ne ','≠':'\\ne ','≤':'\\le ','≥':'\\ge ','≠':'\\ne ','＋':'+','−':'-','–':'-','＝':'=','∑':'\\sum ','∏':'\\prod ','∫':'\\int ','∈':'\\in ','∉':'\\notin ','∅':'\\emptyset ','⊆':'\\subseteq ','⊂':'\\subset ','⊃':'\\supset ','∠':'\\angle ','△':'\\triangle ','∆':'\\Delta ','⟺':'\\Longleftrightarrow ','⇔':'\\iff ','⇒':'\\Rightarrow ','⇐':'\\Leftarrow ','→':'\\to ','∗':'\\ast ','∧':'\\wedge ','∨':'\\vee ','∩':'\\cap ','∪':'\\cup ','⊥':'\\perp ','∥':'\\parallel ','≡':'\\equiv ','≈':'\\approx ','∞':'\\infty ','±':'\\pm ','↔':'\\leftrightarrow ','…':'\\ldots ','⋯':'\\cdots ','≅':'\\cong ','∼':'\\sim ','∣':'\\mid ','∤':'\\nmid ','⌊':'\\lfloor ','⌋':'\\rfloor ','⌈':'\\lceil ','⌉':'\\rceil ','⊤':'\\top ','∝':'\\propto ','∀':'\\forall ','∃':'\\exists ','∘':'\\circ ','∖':'\\setminus ','\\':'\\setminus ','°':'^{\\circ}','∓':'\\mp ','ℝ':'\\mathbb{R}','ℕ':'\\mathbb{N}','ℤ':'\\mathbb{Z}','ℚ':'\\mathbb{Q}','ℂ':'\\mathbb{C}','{':'\\{','}':'\\}','%':'\\%'};
 const safeWords=new Set(['sin','cos','tan','sec','csc','cot','sinh','cosh','tanh','arcsin','arccos','arctan','lg','ln','log','exp','max','min','lim','gcd','lcm','det','ord','deg','abs','Re','Im','mod','sgn','diag','rank','Tr','Var','Pr','arg','sup','inf','ceil','floor']);
 const word=s=>safeWords.has(s)?'\\operatorname{'+s+'} ':s;
 const pairs={'(':')','{':'}','[':']','⌊':'⌋','⌈':'⌉'};
 const superCodes=new Set(['^','_']);
 const rich=new RegExp('[0-9A-Za-zα-ωΑ-Ωℓ∂⁄ℝℕℤℚℂ+＋\\\\\\\\*/=＝<>^_{}()\\[\\],!%\\x27′|:~Σ∑∏∫∠√≤≥≠≡∈⊂⊆∉⇒⇔⇐→∞⊥∥±∝∣∤↔∧∨×÷−·⋅⊤∆△∩∪∅⌊⌋⌈⌉°≈≅∼⋯…∘∖∓'+scripts+'\\x20\\t.\\-]+','gu');
 function close(s,i){
   const stop=pairs[s[i]];
   for(let level=1,j=i+1;j<s.length;j++){
     if(s[j]===s[i])level++;
     if(s[j]===stop&&!--level)return j
   }
   return -1
 }
 const isScript=c=>!!c&&scripts.includes(c);
 function scriptTeX(chars){
   const norm=chars.normalize('NFKC').replaceAll('ɑ','α').replaceAll('−','-');
   return [...norm].map(c=>code[c]??c).join('')
 }
 const extra={'ℓ':'\\ell ','⁄':'/','′':"'",'⊺':'^{\\mathsf T}','∂':'\\partial ','~':'\\sim '};
 const atom=(s,i)=>{
   if(i>=s.length)return null;
   const c=s[i];
   if(pairs[c]){
      const j=close(s,i);
      if(j>i+1)return [s.slice(i+1,j),j+1]
   }
   const item=s.slice(i).match(/^[+\-−]?(?:[0-9]+(?:\.[0-9]+)?|[a-zA-Zα-ωΑ-Ωℤℝℚℂℕ∞∗]|\*|\\[A-Za-z]{2,})/u)?.[0];
   return item?[item,i+item.length]:null
 };
 function part(s,from){
    let i=from;while(s[i]===' '||s[i]==='\t')i++;return atom(s,i)
 }
 function control(s,i){
   const cmd=s.slice(i).match(/^\\([A-Za-z]{2,})/)?.[1];
   if(cmd&&/^(?:alpha|beta|gamma|delta|Delta|xi|theta|sigma|Sigma|mu|pi|tau|rho|phi|psi|varepsilon|lambda|eta|omega|varphi|prod|sum|int|cdot|times|ldots|dots|leq?|geq?|ne[q]?|in|infty|equiv|angle|triangle|parallel|perp|pm|to|quad|implies|forall|exists|mid|circ|cup|cap|setminus|subseteq|emptyset|nmid|ell)$/.test(cmd))return cmd;
   return ''
 }
 function unify(s){
   return s.replace(/([ᵃᵇᶜᵈᵉⁱʲᵏˡᵐⁿ])′/gu,(_,c)=>'^{'+c.normalize('NFKC')+"'"+'}').replace(/(₍[^₍₎\n]+₎|⁽[^⁽⁾\n]+⁾)/gu,w=>{
     const sub=w[0]==='₍';
     if([...w].every(ch=>isScript(ch)&&subord(ch)===sub))return w;
     let raw='',other=false;
     for(const ch of w.slice(1,-1)){
        const opposite=isScript(ch)&&subord(ch)!==sub;
        if(opposite&&!other)raw+=sub?'^{':'_{';
        if(!opposite&&other)raw+='}';
        other=opposite;raw+=ch.normalize('NFKC')
     }
     if(other)raw+='}';
     return (sub?'_{':'^{')+raw+'}'
   }).replace(/_([A-Za-zα-ω])([₊₋₌][₀-₉ₐ-ₜᵢⱼᵤᵥₓᵧ]+)/gu,(_,a,b)=>'_{'+a+b.normalize('NFKC')+'}')
 }
 function convert(s,depth=0){
   if(depth>9||s.length>1400)throw Error('Complex formula');
   let out='';
   for(let i=0;i<s.length;){
      const c=s[i],next=s[i+1];
      if(c==='_'||c==='^'||c==='√'){
         const a=part(s,i+1);
         if(a){
           const piece=convert(a[0],depth+1);
           if(c==='√')out+='\\sqrt{'+piece+'}';
           else{
             if(!out.trim())out+='{}';
             out+=c+'{'+piece+'}';
           }
           i=a[1];continue
         }
         if(c==='√'){out+='\\surd ';i++;continue}
         out+=c==='_'?'\\_ ':'\\text{\\textasciicircum}';i++;continue
      }
      if(isScript(c)){
         let j=i+1,sub=subord(c);
         while(isScript(s[j])&&subord(s[j])===sub)j++;
         const series=s.slice(i,j),v=scriptTeX(series);
         out+=(sub?'_':'^')+'{'+(series==='ᵀ'?'\\mathsf{T}':v)+'}';i=j;continue
      }
      if(c==='Π'&&(next==='_'||next==='π'||isScript(next))){out+='\\prod ';i++;continue}
      if(c==='Σ'&&(next==='_'||next==='('||isScript(next)||/[a-zA-Z0-9α-ω ]/u.test(next||''))){
         out+='\\sum ';i++;continue
      }
      if(c==='\\'){
         const cmd=control(s,i);
         if(cmd){out+='\\'+cmd+' ';i+=cmd.length+1;continue}
      }
      if(/[a-zA-Z]/.test(c)){
         const token=s.slice(i).match(/^[A-Za-z]+/)[0];out+=token==='alpha'?'\\alpha ':word(token);i+=token.length;continue
      }
      if(code[c+next]){out+=code[c+next];i+=2;continue}
      out+=extra[c]??code[c]??c;i++;
   }
   return out
 }
 // If a fragment is not a full TeX expression, retain the letters and signs.
 // Script boxes also work where the rest of an equation is on the next card.
 function small(s,depth=0){
   if(depth>7||s.length>2100)return esc(s);
   let out='';
   for(let i=0;i<s.length;){
     const c=s[i];
     if(superCodes.has(c)){
       const a=part(s,i+1);
       if(a){
          const tag=c==='_'?'sub':'sup';
          out+='<'+tag+'>'+small(a[0],depth+1)+'</'+tag+'>';i=a[1];continue
       }
     }
     if(isScript(c)){
       let j=i+1;while(isScript(s[j])&&subord(s[j])===subord(c))j++;
       const tag=subord(c)?'sub':'sup';out+='<'+tag+'>'+esc(s.slice(i,j).normalize('NFKC'))+'</'+tag+'>';i=j;continue
     }
     out+=esc(c);i++;
   }
   return out
 }
 const cache=new Map();
 function typeset(fragment){
   const front=fragment.match(/^[\s,:.]+/)?.[0]||'',s=fragment.slice(front.length),end=s.match(/[\s,:.]+$/)?.[0]||'';
   const core=s.slice(0,s.length-end.length);
   if(!core||(!syntax.test(core)&&!/[A-Z}]\\[A-Z]/.test(core))||/^[-–·−… ]+$/.test(core))return esc(fragment);
   if(cache.has(core))return esc(front)+cache.get(core)+esc(end);
   let html;
   try{
     const tex=convert(unify(core)).replace(/([a-zA-Zα-ω])('+)(?=_(?:\{[^}]*\})?\^)/gu,"{$1$2}").replace(/\}'s\b/g,"}\\text{’s}");
     html=katex.renderToString(tex,{displayMode:false,trust:false,throwOnError:true,maxSize:14,maxExpand:500,strict:'ignore'});
   }catch{html=small(core)}
   if(cache.size>=440)cache.delete(cache.keys().next().value);
   cache.set(core,html);
   return esc(front)+html+esc(end)
 }
 const stopWords=/^(?:an|as|if|it|is|so|do|go|we|no|us|up|by|of|or|be|to|at|on|in|he|my|me|am|ok|vs|let|for|and|one|two|not|add|are|the|set|try|its|but|use|any|now|has|can|was|out|end|sum|all|new|how|why|get|put|see|fit|old|bad|odd|off|say|our|yet|who|way|key|row|per|day|cut|say|run|can|nor|map|may|yes|say|too|top|gap|dot|box)$/i;
 function chunk(s){
    let out='',idx=0;
    for(const w of s.matchAll(/[A-Za-z]{2,}/g)){
      const tok=w[0],i=w.index,prev=s[i-1],next=s[i+tok.length];
      if(prev==='\\'&&control(s,i-1)||tok==='alpha'||safeWords.has(tok))continue;
      if(/[A-Z]{2,}/.test(tok)&&!/[a-z]/.test(tok)&&!/^(IMO|APMO|AMC|CMO|AIME|EGMO|RMM|BMO|PM|AM|TST|ID|III|II)$/.test(tok))continue;
      if((prev==='_'||prev==='^'||next==='_'||next==='^')&&tok.length<4)continue;
      if(isScript(next)&&tok.length<=3||tok.length<4&&!stopWords.test(tok))continue;
      out+=typeset(s.slice(idx,i))+esc(tok);idx=i+tok.length
    }
    return out+typeset(s.slice(idx))
 }
 function render(input){
   if(!syntax.test(input)&&!/[A-Z}]\\[A-Z]/.test(input))return esc(input);
   let out='',p=0;
   for(const m of input.matchAll(rich)){
      out+=esc(input.slice(p,m.index))+chunk(m[0]);p=m.index+m[0].length
   }
   return out+esc(input.slice(p))
 }
 return {render,convert}
})();
