/* Use renderStatementText(currentRecord(a),lang(),currentMeta(a)) for both prompt locations.
   This function returns escaped markup. The existing math() and esc() are the only dependencies. */
function renderStatementText(rec,lang,meta) {
  const locale=lang==='en'?'en':'zh';
  const view=rec?.[locale];
  const text=String(view?.text??'');
  const wrap=s=>'<span class="imoStatementText">'+math(s)+'</span>';
  if(!view||meta?.form!=='choice')return wrap(text);

  // Read the original order only. Never read the key, intermediate option bank or a shuffled display.
  const routes=Array.isArray(view.solutions)&&view.solutions.length?view.solutions:view.routes;
  const finals=(Array.isArray(routes)?routes:[]).filter(r=>!r?.dead&&r?.steps?.length)
    .map(r=>r.steps[r.steps.length-1]).filter(s=>s?.final&&!s.digits&&!s.rotate);
  const clean=s=>String(s).replace(/\r\n?/g,'\n').trim();
  const same=s=>clean(s).replace(/\s+/g,' ').replace(/\\[dt]frac/g,'\\frac');
  const valid=s=>Array.isArray(s.options)&&s.options.length===5&&s.options.every(v=>typeof v==='string'&&v.trim());
  const canonical=finals.length&&finals.every(valid)?finals[0].options.map(clean):null;
  const canAppend=canonical&&finals.every(s=>s.options.every((v,i)=>same(v)===same(canonical[i])));
  const unlabel=(s,i)=>clean(s).replace(new RegExp('^(?:[（(]'+('ABCDE'[i])+'[）)]|'+('ABCDE'[i])+'[.．、)）:：])\\s*'),'');
  const options=canonical?.map(unlabel);
  const labels='ABCDE';
  // Match only a complete, ordered A-E block outside math. Masking preserves UTF-16 offsets.
  const mask=text.replace(/\$\$[\s\S]*?\$\$|\$(?:\\.|[^$\\\n])+\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)/g,s=>' '.repeat(s.length));
  const markers=[];
  const re=/(?:^|[\s　])(?:[（(]([A-E])[）)]|([A-E])[.．、)）:：])/g;
  for(const m of mask.matchAll(re)){
    const lead=m[0].match(/^[\s　]*/)[0].length;
    const from=m.index+lead;
    const label=text.slice(from).match(/^(?:[（(][A-E][）)]|[A-E][.．、)）:：])[ \t　\u00a0]*/);
    if(label)markers.push({letter:m[1]||m[2],from,to:from+label[0].length});
  }
  let head=text,values=null,breaks=[];
  for(let i=markers.length-5;i>=0;i--){
    const block=markers.slice(i,i+5);
    if(block.map(m=>m.letter).join('')!==labels)continue;
    const parts=block.map((m,j)=>text.slice(m.to,block[j+1]?.from??text.length));
    const body=parts.map(clean);
    if(!body.every(Boolean))return wrap(text);
    // A mismatched block can contain additional stem text. Preserve it instead of appending a second list.
    if(!options||body.some((v,j)=>same(v)!==same(options[j])))return wrap(text);
    values=body;
    head=text.slice(0,block[0].from).replace(/[ \t　]+$/,'').replace(/\r?\n$/,'');
    breaks=parts.map(s=>(s.match(/(?:\r?\n[ \t　]*)+$/)?.[0].match(/\n/g)||[]).length);
    break;
  }
  if(!values){
    if(!canAppend||!options.every(Boolean))return wrap(text);
    // Unknown or mixed notation on an existing list should never generate a second set of choices.
    if(/[（(]A[)）]|(?:^|\s)A[.．、:：)]/.test(text)&&/[（(]E[)）]|(?:^|\s)E[.．、:：)]/.test(text))return wrap(text);
    if(/(?:[Ⓐⓐ]|\\(?:text|mathrm|textbf)\{A\})[\s\S]*(?:[Ⓔⓔ]|\\(?:text|mathrm|textbf)\{E\})/.test(text))return wrap(text);
    values=options;
  }
  const lines=[[]];
  for(let i=0;i<5;i++){
    if(i&&breaks[i-1]){
      for(let j=0;j<breaks[i-1];j++)lines.push([]);
    }
    lines[lines.length-1].push('<span role="listitem" class="imoStatementOption"><span class="imoStatementLetter">'+
        esc(labels[i]+'.')+'</span><span class="imoStatementValue">'+math(values[i])+'</span></span>');
  }
  return wrap(head)+'<span role="list" class="imoStatementChoices" aria-label="'+esc(locale==='en'?'Answer choices':'原题选项')+'">'+
      lines.map(line=>'<span class="imoStatementLine" role="presentation">'+(line.join('')||'<br>')+'</span>').join('')+'</span>';
}
if(typeof module!=='undefined'&&module.exports)module.exports=renderStatementText;
