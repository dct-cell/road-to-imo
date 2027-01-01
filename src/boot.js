'use strict';
function readInlineTable(s){const str=atob(s),buf=new Uint8Array(str.length);for(let i=0;i<str.length;i++)buf[i]=str.charCodeAt(i);return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(fflate.gunzipSync(buf)))}
const FULL=false,VERSION="3.2.0",AI_ACCESS=FULL && location.hostname==="127.0.0.1" && location.protocol==="http:";
