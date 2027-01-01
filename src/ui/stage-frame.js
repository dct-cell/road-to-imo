// 全屏开关。
const StageFrame={async toggle(){
 const root=document.documentElement,full=document.fullscreenElement||document.webkitFullscreenElement;
 try{await (full?document.exitFullscreen||document.webkitExitFullscreen:root.requestFullscreen||root.webkitRequestFullscreen).call(full?document:root)}
 catch{toast(t('浏览器没有允许全屏，可以用浏览器菜单进入。','The browser declined full screen. Try its View menu.'))}
}};
