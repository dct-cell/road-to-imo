// 学年总结和结局。
const Year=(()=>{
 function view(){
  const p=game,end=p.phase==='end',won=end&&!!p.cup,s=Theatre.mood(p),room=won?'win':end?'leaving':Theatre.campus(s);
  const all=p.record.filter(x=>x.status!=='study'&&(end||x.grade===p.grade)),seen=p.storyIds.filter(id=>!Legacy.wasSkipped(p,id)).length;
  const title=won?WorldStage.ending(p)||t('你入选了国家队','You made the national team'):end?t('毕业这一天','Graduation day'):t(`${gradeName(p.grade)}结束了`,`${gradeName(p.grade)} is over`);
  const tale=end?TaleBook.epilogue(p):TaleBook.yearNote(p);
  const text=tale?phrase(tale,p):end?t('收起最后一张草稿纸，还有几道题，明天可以接着想。','You put away the last sheet of scratch paper. A few problems can wait until tomorrow.'):L(s.line);
  const actor=won&&Cast.index(p)===9?'snoozePrize'+Cast.stage(p):Theatre.portrait(p,'hero',s,won?'team':end?'rest':'peer');
  const tile=(n,zh,en)=>`<div><b class="num" data-count="${n}">${n}</b><span>${t(zh,en)}</span></div>`;
  const row=a=>`<div class="pairRow"><span>${esc(L(a.name))}<small>${end?gradeName(a.grade)+'　':''}${resultName(a.status)}</small></span><b>${Kit.num(a.pct+'%')}</b></div>`;
  const rows=[...all].reverse();
  return {top:Day.top(p),scene:`${Theatre.bg(room)}<div class="actor">${Theatre.avatar(actor)}</div>`,
   panel:`<h1>${title}</h1><p>${esc(text)}</p>${end?Classmates.epilogue(p):''}
    <div class="tally">${tile(p.solved,'解出的题','solved')}${tile(all.length,'比赛','contests')}${tile(seen,'回忆','memories')}</div>
    ${rows.length?`<div class="records">${rows.slice(0,4).map(row).join('')}</div>${rows.length>4?`<details><summary>${t('其余比赛','Other contests')}</summary>${rows.slice(4).map(row).join('')}</details>`:''}`:''}
    ${end?Legacy.ending(p):''}
    <div class="minor">${Kit.side('memories',t('相册','Album'))}${!end&&[3,6,9].includes(p.grade)?Kit.side('newGroup',t('换训练小组','Change groups')):''}${PuzzleClub.menu(p)?Kit.side('puzzleClub',t('数之谜','Puzzle club')):''}${end?Kit.side('poster',t('战报','Poster'))+Kit.side('legacyBook',t('传承','Legacy'))+Kit.side('home',t('回主页','Title screen')):''}</div>
    ${end?WorldStage.legacyFinal(p)?Kit.main('continueFinal',t('去参加 IMO','On to the IMO')):Kit.main('legacyNew',t('开始下一局','Start a new career')):Kit.main('promote',t(`升入${gradeName(p.grade+1)}`,`Start ${gradeName(p.grade+1)}`))}`}
 }
 return {view}
})();
