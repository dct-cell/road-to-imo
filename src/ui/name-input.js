
const nameTable=new Map();
for(const [sound,chars] of READINGS)for(const c of chars)nameTable.set(c,sound);
const familyReadings={单:'shan',区:'ou',仇:'qiu',解:'xie',查:'zha',曾:'zeng',任:'ren',乐:'yue',朴:'piao',秘:'bi',翟:'zhai',盖:'ge',种:'chong',尉:'yu',折:'she',沈:'shen',贾:'jia',缪:'miao',繁:'po',逄:'pang',欧阳:'ouyang',歐陽:'ouyang',司马:'sima',司馬:'sima',诸葛:'zhuge',諸葛:'zhuge',长孙:'zhangsun',長孫:'zhangsun',上官:'shangguan',令狐:'linghu',慕容:'murong',公孙:'gongsun',公孫:'gongsun',东方:'dongfang',東方:'dongfang',夏侯:'xiahou',皇甫:'huangfu',尉迟:'yuchi',尉遲:'yuchi'};
const nameCase=s=>s.slice(0,1).toUpperCase()+s.slice(1);
let enteredLatin=false;
function nameSuggestion(cn){
 const a=String(cn).trim(),existing=HEROES.find(v=>v.zh===a);
 if(existing)return existing.en;
 if(!/^[\u3400-\u9fff]{2,10}$/.test(a))return '';
 const len=a.length>2&&familyReadings[a.slice(0,2)]?2:1;
 const family=a.slice(0,len),surname=familyReadings[family]||nameTable.get(family);
 if(!surname)return '';
 let given='';
 for(let h of a.slice(len)){
  let sound=nameTable.get(h);if(!sound)return '';
  if(given&&/^[aeo]/.test(sound))given+="'";
  given+=sound
 }
 return nameCase(given)+' '+nameCase(surname)
}
function nameInput(el,ev){
 if(Cast.of(setup))return;
 let k=el.dataset.person;if(k!=='zh'&&k!=='en')return;
 setup.hero[k]=el.value;setup.personEdit=true;
 if(k==='en'){enteredLatin=!!el.value.trim();return}
 if(enteredLatin||ev?.isComposing)return;
 let v=nameSuggestion(el.value);setup.hero.en=v;
 const latin=document.querySelector?.('[data-person="en"]');if(latin)latin.value=v
}

