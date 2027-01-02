// 排证明：几段打乱，点一段就接到答卷下面，再点一下放回去。做题时的一步、练习里的小题都用它。
const Arrange=(()=>{
 // order 是打乱后的次序，placed 是已经排好的。judged 有值时显示对错。
 function list(order,placed,show,judged=null){
  // 像老师批卷：接得上的打勾，第一处接不上的打叉，后面不再看。
  const rest=order.filter(k=>!placed.includes(k)),cut=judged?placed.findIndex((k,i)=>judged.ok[i]!==k):-1,row=(k,i)=>{
   const mark=judged&&!judged.still&&(cut<0||i<=cut);
   return btn('opt:'+order.indexOf(k),`${i<0?'':`<b class="nth">${i+1}</b>`}<span class="mat">${show(k)}</span>${mark?Sheet.pen(i!==cut):''}`,'option '+(i<0?'':'put'),!!judged,`data-pick data-k="${k}" aria-pressed="${i>=0}"`)
  };
  return `<div class="options order">${placed.map(row).join('')}${rest.length?`<p class="tip">${placed.length?t('接下来是哪一段？','What comes next?'):t('先点该排第一的那段','Tap the part that comes first')}</p>${rest.map(k=>row(k,-1)).join('')}`:''}</div>`
 }
 // 从哪里开始接不上。
 function broken(x,ok){
  const n=x.findIndex((k,i)=>k!==ok[i]);
  return n?t(`前 ${n} 段接得上，第 ${n+1} 段接不上。`,`The first ${n===1?'part fits':n+' parts fit'}, but part ${n+1} does not follow.`):t('第一段就不对。看看哪一段不需要别的段落帮忙。','The first part is off. Look for the one that needs nothing before it.')
 }
 return {list,broken}
})();
