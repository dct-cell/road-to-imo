// 画 App 图标和 Mac 安装窗口的背景。改了 src/web-files/icon.svg 之后重跑：node tools/app-icons.mjs
import {chromium} from 'playwright-core';
import {fileURLToPath} from 'node:url';
const at=p=>fileURLToPath(new URL('../apps/'+p,import.meta.url)),b=await chromium.launch({channel:'chrome'});
// 与 icon.svg 同一个图形：深蓝底，金色纸飞机。
const plane=(scale,dx=0,dy=0)=>`<g transform="translate(${32+dx} ${32+dy}) scale(${scale}) translate(-32 -32)"><path d="m10 35 44-22-17 40-5-17-8-4z" fill="#ffd15b"/><path d="m32 36 22-23-30 19z" fill="#d39a1a"/></g>`;
const svg=(w,body,box='0 0 64 64')=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${w}" viewBox="${box}">${body}</svg>`;
async function draw(file,w,h,html,scale=1){
  const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:scale});
  await p.setContent(`<style>*{margin:0;box-sizing:border-box}svg{display:block}</style>${html}`);await p.screenshot({path:at(file),omitBackground:true});await p.close()
}
await draw('desktop/build/icon-win.png',1024,1024,svg(1024,`<rect width="64" height="64" rx="12" fill="#15213b"/>${plane(1)}`));
// Mac 的图标四周要留边，和其他软件一样大。
await draw('desktop/build/icon-mac.png',1024,1024,svg(1024,`<rect x="6.25" y="6.25" width="51.5" height="51.5" rx="11.6" fill="#15213b"/>${plane(.8)}`));
// 安卓会把图标裁成圆形或圆角，图形放在中间三分之二以内。
await draw('android/res/mipmap-xxxhdpi/icon_front.png',432,432,svg(432,plane(.56,.3,-.3)));
const step=(n,zh,en)=>`<li><b>${n}</b><p>${zh}<small>${en}</small></p></li>`;
// 窗口大小跟着这张图走，标题栏会盖掉最下面约 32 像素，那里留空。
const back=`<style>body{width:660px;height:496px;background:#e7edf8;color:#15213b;font:600 15px/1.4 "PingFang SC",system-ui}
svg{position:absolute;left:286px;top:112px}ol{position:absolute;left:36px;right:36px;top:292px;display:grid;gap:10px;padding:0;list-style:none}
li{display:flex;gap:12px;align-items:flex-start}b{flex:none;width:26px;height:26px;border-radius:50%;background:#15213b;color:#ffd15b;text-align:center;line-height:26px;font-size:14px}small{display:block;font-weight:400;font-size:12.5px;color:#465372}</style>
<svg width="88" height="44" viewBox="0 0 88 44" fill="none" stroke="#1f5fd0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22h72M60 6l18 16-18 16"/></svg>
<ol>${step(1,'把左边的图标拖进右边的文件夹','Drag the icon into the folder')}${step(2,'到「应用程序」里双击打开。提示无法验证时，点「完成」','Open it from Applications. If macOS says it cannot verify the app, click Done')}${step(3,'打开「系统设置 → 隐私与安全性」，拉到下面点「仍要打开」。只需要这一次','Go to System Settings → Privacy & Security, then click Open Anyway. Just this once')}</ol>`;
await draw('desktop/build/background.png',660,496,back);await draw('desktop/build/background@2x.png',660,496,back,2);
await b.close();
