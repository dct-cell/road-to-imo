// 电脑版打包设置。先在工程根目录运行 node build.mjs web，再到这里 npm run win 或 npm run mac。
module.exports={
  appId:'io.github.dct-cell.road-to-imo',
  productName:'走向IMO',
  copyright:'dct-cell',
  extraMetadata:{version:require('../../dist/web/version.json').version}, // 版本号跟着游戏走
  directories:{output:'../../dist/apps'},
  files:['main.js','content.js','preload.js',{from:'../../dist/web',to:'web',filter:['**/*','!share.jpg','!download.*','!.nojekyll']}],
  electronLanguages:['zh_CN','zh_TW','en','zh-CN','zh-TW','en-US'],
  publish:null,
  // 关掉用不到的调试入口。
  electronFuses:{runAsNode:false,enableNodeOptionsEnvironmentVariable:false,enableNodeCliInspectArguments:false,onlyLoadAppFromAsar:true},
  win:{executableName:'RoadToIMO',icon:'build/icon-win.png',target:[{target:'nsis',arch:['x64']}]},
  // 双击就装，不需要管理员权限。卸载时保留存档。
  nsis:{oneClick:true,perMachine:false,deleteAppDataOnUninstall:false,createDesktopShortcut:'always',shortcutName:'走向IMO',artifactName:'road-to-imo-windows.exe'},
  mac:{
    icon:'build/icon-mac.png',category:'public.app-category.educational-games',minimumSystemVersion:'13.0',target:[{target:'dmg',arch:['universal']}],
    // 没有买苹果的开发者签名，用免费的本机签名。完全不签的话，新款 Mac 会说「已损坏」。
    identity:'-',hardenedRuntime:false,extendInfo:{CFBundleDevelopmentRegion:'zh_CN'}
  },
  dmg:{
    title:'走向IMO',background:'build/background.png',iconSize:104,window:{width:660,height:508},artifactName:'road-to-imo-mac.dmg',
    contents:[{x:180,y:134,type:'file'},{x:480,y:134,type:'link',path:'/Applications'}]
  }
};
