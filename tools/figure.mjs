// 几何题的配图：题目里只写点的坐标和要画的线，打包时画成 SVG。facts 是图上应当成立的关系，用坐标验算。
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]);
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),len=a=>Math.sqrt(dot(a,a)),mix=(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k);
const pair=x=>Array.isArray(x)?x:x.match(/[A-Za-z](?:_?\d+|'+)?/g);
const angle=(p,q,r)=>{const u=sub(p,q),v=sub(r,q);return Math.acos(Math.max(-1,Math.min(1,dot(u,v)/len(u)/len(v))))*180/Math.PI};
export function circumcircle([a,b,c]){
  const A=sub(b,a),B=sub(c,a),d=2*(A[0]*B[1]-A[1]*B[0]),p=dot(A,A),q=dot(B,B),o=[a[0]+(B[1]*p-A[1]*q)/d,a[1]+(A[0]*q-B[0]*p)/d];
  return {o,r:len(sub(a,o))}
}
function read(fig){
  const P=n=>{const p=fig.pts[n];if(!p)throw Error('没有点 '+n);return p};
  const circle=c=>c.length===2?typeof c[1]==='number'?{o:P(c[0]),r:c[1]}:{o:P(c[0]),r:len(sub(P(c[1]),P(c[0])))}:circumcircle(c.map(P));
  return {P,circle}
}
// 每条关系返回偏差，0 是完全成立。
const tests={
  col:(P,...x)=>{const [a,...r]=x.map(P),far=r.reduce((u,v)=>len(sub(v,a))>len(sub(u,a))?v:u),d=sub(far,a);return Math.max(...r.map(p=>{const v=sub(p,a),k=dot(v,d)/dot(d,d);return len(sub(v,d.map(t=>t*k)))}))},
  cyc:(P,...x)=>{const p=x.map(P),c=circumcircle(p);return Math.max(...p.map(q=>Math.abs(len(sub(q,c.o))-c.r)))},
  perp:(P,a,b)=>{const u=pair(a),v=pair(b),s=sub(P(u[1]),P(u[0])),t=sub(P(v[1]),P(v[0]));return Math.abs(dot(s,t))/len(s)/len(t)},
  para:(P,a,b)=>{const u=pair(a),v=pair(b),s=sub(P(u[1]),P(u[0])),t=sub(P(v[1]),P(v[0]));return 1-Math.abs(dot(s,t))/len(s)/len(t)},
  eq:(P,a,b)=>{const u=pair(a),v=pair(b);return Math.abs(len(sub(P(u[1]),P(u[0])))-len(sub(P(v[1]),P(v[0]))))},
  ratio:(P,a,b,k)=>{const u=pair(a),v=pair(b);return Math.abs(len(sub(P(u[1]),P(u[0])))/len(sub(P(v[1]),P(v[0])))-k)},
  mid:(P,m,a)=>{const u=pair(a);return len(sub(P(m),mix(P(u[0]),P(u[1]),.5)))},
  ang:(P,a,k)=>{const u=pair(a);return Math.abs(angle(...u.map(P))-k)/57.3},
  angeq:(P,a,b)=>Math.abs(angle(...pair(a).map(P))-angle(...pair(b).map(P)))/57.3,
  len:(P,a,k)=>{const u=pair(a);return Math.abs(len(sub(P(u[1]),P(u[0])))-k)},
  tan:(P,a,c,circle)=>{const u=pair(a).map(P),{o,r}=circle(c),d=sub(u[1],u[0]),v=sub(o,u[0]),k=dot(v,d)/dot(d,d);return Math.abs(len(sub(v,d.map(t=>t*k)))-r)},
  on:(P,p,c,circle)=>{const {o,r}=circle(c);return Math.abs(len(sub(P(p),o))-r)},
  touch:(P,a,b,circle)=>{const x=circle(a),y=circle(b),d=len(sub(x.o,y.o));return Math.min(Math.abs(d-x.r-y.r),Math.abs(d-Math.abs(x.r-y.r)))},
  sum:(P,a,b,c)=>{const l=x=>{const u=pair(x);return len(sub(P(u[1]),P(u[0])))};return Math.abs(l(a)+l(b)-l(c))},
  less:(P,a,b)=>{const l=x=>{const u=pair(x);return len(sub(P(u[1]),P(u[0])))};return l(a)<l(b)?0:1},
  inside:(P,p,...poly)=>{const q=P(p),v=poly.map(P),s=v.map((a,i)=>{const b=v[(i+1)%v.length];return (b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0])});return s.every(x=>x>0)||s.every(x=>x<0)?0:1}
};
export function verify(fig){
  const bad=[],{P,circle}=read(fig),all=Object.values(fig.pts),size=Math.max(...all.flatMap(a=>all.map(b=>len(sub(a,b)))));
  for(const [k,...x] of fig.facts||[]){
    if(!tests[k]){bad.push('不认识的关系 '+k);continue}
    try{const e=tests[k](P,...x,...(['tan','on','touch'].includes(k)?[circle]:[])),scale=['col','cyc','eq','mid','len','tan','on','touch','sum'].includes(k)?size:1;if(!(e/scale<2e-3))bad.push(`图上不成立：${k} ${JSON.stringify(x)}，偏差 ${e.toPrecision(3)}`)}catch(e){bad.push(k+'：'+e.message)}
  }
  if(!fig.facts?.length)bad.push('没有写 facts');
  return bad
}
const INK='#1b2440',SOFT='#7c89a6',FILL='#e3ecfb',BLUE='#1f5bcc';
export function draw(fig){
  // 空间图形：斜着看过去，z 轴朝上。
  const solid=Object.values(fig.pts).some(p=>p.length===3),flat=p=>solid?[p[0]-.42*p[1],(p[2]||0)+.3*p[1]-.12*p[0]]:p;
  const pts=Object.fromEntries(Object.entries(fig.pts).map(([k,p])=>[k,flat(p)])),{P,circle}=read({...fig,pts});
  const rounds=(fig.circ||[]).map(circle),shown=Object.entries(pts).filter(([k])=>!(fig.hide||[]).includes(k));
  const xs=[...Object.values(pts).map(p=>p[0]),...rounds.flatMap(c=>[c.o[0]-c.r,c.o[0]+c.r])],ys=[...Object.values(pts).map(p=>p[1]),...rounds.flatMap(c=>[c.o[1]-c.r,c.o[1]+c.r])];
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),k=Math.min(420/(x1-x0||1),300/(y1-y0||1)),M=26;
  const W=Math.round((x1-x0)*k+2*M),H=Math.round((y1-y0)*k+2*M),at=p=>[M+(p[0]-x0)*k,M+(y1-p[1])*k],f=n=>n.toFixed(1).replace(/\.0$/,'');
  const lines=[...(fig.seg||[]).map(s=>[pair(s),0]),...(fig.dash||[]).map(s=>[pair(s),1])].map(([s,d])=>({a:at(P(s[0])),b:at(P(s[1])),d}));
  const rings=rounds.map(c=>({o:at(c.o),r:c.r*k}));
  const out=[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">`];
  for(const g of fig.fill||[])out.push(`<path d="M${pair(g).map(n=>at(P(n)).map(f).join(' ')).join('L')}Z" fill="${FILL}" stroke="none"/>`);
  for(const c of rings)out.push(`<circle cx="${f(c.o[0])}" cy="${f(c.o[1])}" r="${f(c.r)}"/>`);
  for(const l of lines)out.push(`<path d="M${l.a.map(f).join(' ')}L${l.b.map(f).join(' ')}"${l.d?` stroke="${SOFT}" stroke-dasharray="6 5"`:''}/>`);
  for(const g of fig.right||[]){
    const [a,o,b]=pair(g).map(n=>at(P(n))),u=sub(a,o),v=sub(b,o),s=Math.min(11,len(u)/3,len(v)/3),p=o.map((x,i)=>x+u[i]/len(u)*s),q=o.map((x,i)=>x+v[i]/len(v)*s),m=p.map((x,i)=>x+q[i]-o[i]);
    out.push(`<path d="M${p.map(f).join(' ')}L${m.map(f).join(' ')}L${q.map(f).join(' ')}" stroke="${BLUE}" stroke-width="1.4"/>`)
  }
  // 字母放在离线、圆、别的字母最远的一侧
  const gap=(p,l)=>{const d=sub(l.b,l.a),t=Math.max(0,Math.min(1,dot(sub(p,l.a),d)/(dot(d,d)||1)));return len(sub(p,mix(l.a,l.b,t)))},put=[];
  const mid=[W/2,H/2];
  for(const [name,p] of shown){
    const q=at(p);let best=null;
    for(const r of [15,20])for(let i=0;i<24;i++){
      const a=i*Math.PI/12,c=[q[0]+r*Math.cos(a),q[1]+r*Math.sin(a)];
      if(c[0]<9||c[1]<9||c[0]>W-9||c[1]>H-9)continue;
      const room=Math.min(14,...lines.map(l=>gap(c,l)),...rings.map(o=>Math.abs(len(sub(c,o.o))-o.r)),...put.map(o=>len(sub(c,o))*.7),...shown.filter(s=>s[0]!==name).map(s=>len(sub(c,at(s[1])))*.8)),score=room-(r-15)*.25+.6*dot(sub(c,q),sub(q,mid))/r/(len(sub(q,mid))||1);
      if(!best||score>best.score)best={c,score}
    }
    const c=best?.c||q;put.push(c);
    const [,base,low]=name.match(/^(.+?)(?:_?(\d+|'+))?$/);
    out.push(`<circle cx="${f(q[0])}" cy="${f(q[1])}" r="2.9" fill="${INK}" stroke="none"/>`);
    out.push(`<text x="${f(c[0])}" y="${f(c[1]+6)}" text-anchor="middle" fill="${INK}" stroke="none" font-family="'Times New Roman',Times,serif" font-style="italic" font-size="18">${esc(base)}${low?low[0]==="'"?esc(low):`<tspan font-size="12" dy="4" font-style="normal">${low}</tspan>`:''}</text>`)
  }
  return out.join('')+'</svg>'
}
