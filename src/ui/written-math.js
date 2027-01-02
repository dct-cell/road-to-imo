// 公式和标点的排法，显示时才用。
const WrittenMath=(()=>{
 const oldEN='Take three cube roots of unity omega, and let s_n=a_n+b_n+c_n, u_n=a_n+omega b_n+omega^2 c_n, v_n=a_n+omega^2 b_n+omega c_n.';
 const oldZH='取三次单位根 omega，并令 s_n=a_n+b_n+c_n，u_n=a_n+omega b_n+omega^2 c_n，v_n=a_n+omega^2 b_n+omega c_n。';
 const definitions='$$\\begin{aligned}s_n&=a_n+b_n+c_n,\\\\ u_n&=a_n+\\omega b_n+\\omega^2 c_n,\\\\ v_n&=a_n+\\omega^2 b_n+\\omega c_n.\\end{aligned}$$';
 const intro={
    zh:'取一个非实的三次单位根 $\\omega$，则 $1+\\omega+\\omega^2=0$。令'+definitions,
    en:'Let $\\omega$ be a primitive cube root of unity. Then $1+\\omega+\\omega^2=0$. Define'+definitions
 };
 const sums={
   zh:'$N=749$ 时，这两串数字分别为 $10{,}444$ 和 $3{,}245$，按十进制相加得 $S=13{,}689$。',
   en:'For example, if $N=749$, Bernardo writes $10{,}444$ and $3{,}245$. LeRoy adds them to obtain $S=13{,}689$.'
 };
 const terms=[
 [oldEN,intro.en],[oldZH,intro.zh],
 ['Since each a_n,b_n,c_n has modulus at most 2022, the three-linear form has a uniform finite upper bound over all n.','Since $|a_n|,|b_n|,|c_n|\\le 2022$, all three linear combinations have modulus at most $3\\cdot2022$.'],

 ['similarly, u and v, although swapping between odd and even steps, will exhibit square explosion along a subsequence whenever any initial modulus exceeds 1.', 'the same argument applies to the even subsequences of $u_n$ and $v_n$. Each term is the fourth power of the preceding term in that subsequence.'],
 ['Therefore |s_0|,|u_0|,|v_0| is at most 1.','Thus each of $|s_0|$, $|u_0|$ and $|v_0|$ is at most one.'],
 ['The Parseval identity of three points Fourier yields ', 'Parseval’s identity for the three-point Fourier transform gives '],
 ['因每个 a_n,b_n,c_n 的模至多 2022，三线性型在所有 n 都有统一有限上界。','由 $|a_n|,|b_n|,|c_n|\\le 2022$，这三个线性组合的模均不超过 $3\\cdot2022$。'],
 ['同理，u、v 虽在奇偶步互换，但任一初始模长大于 1 都会沿子序列平方爆炸。','同理，若 $|u_0|$ 或 $|v_0|$ 大于一，相应的偶数项子列因每次取四次方而无界。']
 ];
 function prose(s){
   let v=String(s??'');
   if(v.includes('Bernardo')&&v.includes('LeRoy')&&v.includes('749')){
     v=v.replace(/For example, if \$N\s*=\s*749,[\s\S]+?(?= For how many choices)/,()=>sums.en)
       .replace(/\$S\.\$/g,()=>'$S$.').replace(/\$S,\$/g,()=>'$S$,').replace(/\$2N\?\$/g,()=>'$2N$?')
       .replace(/\$N=749\$ 时，所写两数[^。]*。/,()=>sums.zh).replace('与 2N 最右','与 $2N$ 最右');
   }


   if(/omega|three-linear form|square explosion|Parseval identity|平方爆炸|三线性型|Therefore \|s_0\|/.test(v))for(const [a,b] of terms)if(v.includes(a))v=v.replaceAll(a,()=>b);
   // Join only explicitly negative-kerned thousands. A comma between nearby
   // list entries such as 25, 3649 must remain punctuation.
   // Keep a punctuation mark with the last mathematical atom so it
   // cannot wrap to a line by itself when text is zoomed.
   v=v.replace(/\$\$[\s\S]+?\$\$|(\$(?:\\.|[^$\\\n])+)\$([,.;:!?])(?=\s|$)/gu,
       (full,inline,p)=>inline?inline+'\\text{'+p+'}$':full);
   // Keep closing Chinese punctuation with the last atom of inline math.
   v=v.replace(/\$\$[\s\S]+?\$\$|(\$(?:\\.|[^$\\\n])+)\$([，。！？、：；）】》])/gu,
       (full,inline,p)=>inline?inline+'\\text{'+p+'}$':full);
   return v.replace(/(\d),\$[ \t]*\$\\!(?=\d{3}(?:[,.?$]|\\|$))/g,(_,d)=>d+'{,}');
 }
 const names={alpha:'α',beta:'β',gamma:'γ',delta:'δ',epsilon:'ε',varepsilon:'ε',theta:'θ',vartheta:'ϑ',kappa:'κ',lambda:'λ',omega:'ω',sigma:'σ',rho:'ρ',tau:'τ',phi:'φ',varphi:'φ',psi:'ψ',zeta:'ζ',Gamma:'Γ',Delta:'Δ',Lambda:'Λ',Omega:'Ω'};
 const pattern=/(?<![A-Za-z\\])(?:alpha|beta|gamma|delta|epsilon|varepsilon|theta|vartheta|kappa|lambda|omega|sigma|rho|tau|phi|varphi|psi|zeta|Gamma|Delta|Lambda|Omega)(?![A-Za-z])(\d*)/g;
 function plain(str) {
   if(!/[A-Za-z]{3}/.test(str))return str;
   const people=/\b(?:Alpha|Beta)\b.*\bGamma\b|\bGamma\b.*\b(?:work|participat)/.test(str);
   return str.replace(pattern,(word,n)=>{
     if(people&&word==='Gamma')return word;
     const k=n?word.slice(0,-n.length):word;
     return names[k]+(n?'_{'+n+'}':'')
   }).replace(/(?<![\\A-Za-z])pi(?=\/2\b)|(?<==)pi(?=\s+is zero)/g,'π')
 }
 return {plain,prose,intro}
})()
