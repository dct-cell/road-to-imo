
const $=id=>document.getElementById(id),app=$('app'),modal=$('modal');
const escapeMap={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>escapeMap[c]);
const clamp=(x,l=0,h=100)=>Math.min(h,Math.max(l,x)),sum=(ar,fn=(v=>v))=>ar.reduce((n,v,i)=>n+fn(v,i),0),dec=x=>Math.round(x*10)/10;
const numbers=n=>Array.from({length:n},(_,i)=>i),randi=n=>Math.floor(Math.random()*n),pick=a=>a[randi(a.length)],clone=x=>JSON.parse(JSON.stringify(x));
function shuffle(a,r=Math.random){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function seedRand(seed){let a=seed|0;return ()=>{a=(a+0x6D2B79F5)|0;let v=Math.imul(a^a>>>15,1|a);v^=v+Math.imul(v^v>>>7,61|v);return ((v^v>>>14)>>>0)/4294967296}}
let EN=readLocal(uiLangKey)==='en', ui='start', game=null, savedGame=null, setup=null, lab=null, savedOk=true, timer=null, locked=false,formIndex=0,menuPanel=0;
const lang=()=>EN?'en':'zh',t=(zh,en)=>EN?en:zh,L=z=>z?.[lang()]??'',R=zh=>EN?(ROUTE_EN[zh]??''):zh, byId=id=>ROUTES.find(r=>r.id===id), titleOf=e=>e.n==='广东赛区初赛'?t('广东赛区初赛演练','Guangdong Qualifier Practice'):EN?e.enName:e.n,descOf=e=>EN?e.enDesc:e.desc;
const gradeName=g=>t(['','一年级','二年级','三年级','四年级','五年级','六年级','七年级','八年级','九年级','高一','高二','高三'][g],`Grade ${g}`),monthName=m=>t(m+'月','Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[m-1]);
const FIELDS=['A','G','N','C'],TIER=['','Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ'],families=['insight','focus','creativity','wealth','luck'];
const topicName=v=>({A:t('代数','Algebra'),G:t('几何','Geometry'),N:t('数论','Number theory'),C:t('组合','Combinatorics'),D:t('微积分','Calculus')})[v];
const skillName=k=>topicName(k)||({logic:t('逻辑','Reasoning'),focus:t('专注','Focus'),creativity:t('创造力','Creativity'),writing:t('证明表达','Proof writing'),speed:t('速度','Speed'),memory:t('记忆','Memory'),energy:t('精力','Energy'),cash:t('预算','Credits'),confidence:t('信心','Confidence'),bond:t('默契','Rapport')})[k]||'';
const schoolName=i=>[t('自主学习','Independent study'),t('数学社团','Math circle'),t('校队训练','School team')][i];
const tierName=i=>t('第 '+TIER[i]+' 档','Tier '+TIER[i]),hereName=c=>R(byId(c.id).name)+(c.id==='CHN'?' · '+R(c.prov):c.id==='USA'&&c.stats?.castId===2?' · '+town(c):'');
const rule='<div class="rule"></div>', row=h=>`<div class="row">${h}</div>`, btw=(a,b)=>`<div class="btw">${a}${b}</div>`,actions=h=>`<div class="actions">${h}</div>`,spacer='<div class="mt"></div>', panel=(h,cs='')=>`<section class="panel ${cs}">${h}</section>`,head=(h,x='')=>btw(`<h3>${h}</h3>`,x),tag=(s,cl='')=>`<span class="pill ${cl}">${esc(s)}</span>`;
const btn=(action,txt,c='',off=false,extra='')=>`<button type="button" data-act="${esc(action)}" class="${esc(c)}" ${off?'disabled':''} ${extra}>${txt}</button>`,field=(name,control)=>`<label class="field">${name}${control}</label>`,select=(k,labels,val)=>`<select data-field="${k}">${Object.entries(labels).map(([s,n])=>`<option value="${esc(s)}"${s===String(val)?' selected':''}>${esc(n)}</option>`).join('')}</select>`;
const note=(s,c='')=>`<div class="callout mt ${c}">${s}</div>`,hint=s=>`<p class="small faint">${s}</p>`,link=(n,url)=>FULL&&/^https?:\/\/[^\s"'<>]+$/i.test(url||'')?`<a target="_blank" href="${esc(url)}" rel="noopener noreferrer">${esc(n)} ↗</a>`:esc(n),progress=(n,c='')=>`<div class="progress ${c}"><i style="width:${clamp(n)}%"></i></div>`;
function pop(name,body){modal.innerHTML=`<div class="v4 dlg plain ${EN?'latin':''}"><header><h2>${esc(name)}</h2>${btn('close',ic('close'),'iconAct',false,`aria-label="${t('关闭','Close')}"`)}</header><div class="dlgBody modalBody">${body}</div></div>`;if(!modal.open)modal.showModal();modal.querySelector('.modalBody').scrollTop=0}
function ask(name,body,act,yes=t('确认','Confirm')){Kit.sheet(name,body,btn('close',t('返回','Back'),'sideAct')+btn(act,yes,'mainAct'))}
function toast(text){clearTimeout(timer);$('toast').textContent=text;$('toast').className='show';timer=setTimeout(()=>$('toast').className='',4000)}
function saveFile(name,data,mime='application/json'){if(window.RoadApp?.save)return RoadApp.save(name,data,mime);let url=URL.createObjectURL(new Blob([data],{type:mime})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
function math(s){
 const panelPaper=game?.ex?.papers?.[game.ex.pi];
 if(panelPaper){const displayId=panelPaper.qs?.[panelPaper.focus]?.id;s=displayDerivationText(displayId,lang(),DisplayFactors.equality(displayId,displayLessonText(displayId,lang(),s)))}
 const v=WrittenMath.prose(EN?DisplaySpacing.fix(s):s).replace(/(?<!\\)\\\[|(?<!\\)\\\]/g,()=>'$$').replace(/(?<!\\)\\\(|(?<!\\)\\\)/g,()=>'$');
 return v.split(/(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\\\n])+\$)/g).map((u,i)=>{
 if(!(i%2))return u.split(/(\*\*[^\n*]{1,80}\*\*)/g).map((z,j)=>j%2?'<strong>'+PlainFormula.render(z.slice(2,-2))+'</strong>':PlainFormula.render(z)).join('');
 let d=u.startsWith('$$'),k=d?2:1;
 try{return katex.renderToString(u.slice(k,-k),{displayMode:d,trust:false,throwOnError:true,maxSize:14,maxExpand:500,strict:'ignore'})}catch{return esc(u)}
 }).join('')
}
function parsePaper(s){
 let [time,parts]=s.split('|'),items=[];
 for(let m of parts.matchAll(/(\d+)([qpcv])(\d+)/g))for(let j=0;j<Number(m[1]);j++)items.push({kind:m[2],points:+m[3]});
 return {mins:+time,items,total:sum(items,a=>a.points)}
}
const totalQs=e=>sum(eventPlan(e),s=>s.items.length);
