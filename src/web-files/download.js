// 下载页：记住语言，把当前系统的那一栏排到最前并展开说明。
(()=>{
 const key='road-imo-locale',get=()=>{try{return localStorage.getItem(key)}catch{return null}};
 const show=en=>{document.documentElement.lang=en?'en':'zh-Hans'};
 show(get()?get()==='en':!/^zh/i.test(navigator.language||'zh'));
 document.getElementById('lang').onclick=()=>{const en=document.documentElement.lang!=='en';show(en);try{localStorage.setItem(key,en?'en':'zh')}catch{}};
 const ua=navigator.userAgent,touch=navigator.maxTouchPoints>1;
 const os=/Android/.test(ua)?'android':/iPhone|iPad/.test(ua)||/Mac/.test(ua)&&touch?'ios':/Windows/.test(ua)?'windows':/Mac/.test(ua)?'mac':'windows';
 const mine=document.querySelector(`[data-os="${os}"]`);mine.classList.add('first');mine.querySelector('details')?.setAttribute('open','')
})();
