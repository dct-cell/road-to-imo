// 给 make-font.py 用：人名在数据表里是压缩过的，跑一遍再打印出来。
import fs from 'node:fs';
import vm from 'node:vm';
const root=new URL('../',import.meta.url),files=JSON.parse(fs.readFileSync(new URL('src/order.json',root))).scripts.flat().filter(p=>/^src\/(boot|lib|data)/.test(p));
const box=vm.createContext({atob,TextDecoder,Uint8Array,location:{},console,window:{},document:{}});
for(const p of files)try{vm.runInContext(fs.readFileSync(new URL(p,root),'utf8'),box,{filename:p})}catch(e){if(/locales|heroes|boot/.test(p))throw e}
console.log(vm.runInContext('JSON.stringify([Object.values(LOCALES).map(x=>[x.girls,x.boys,x.coaches,x.town,x.terms]),HEROES])',box))
