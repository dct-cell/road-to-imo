// Correct the bilingual wording on decoded early-grade cards only. Leave the
// displayed alternatives, keys, numeric values, card identity and order intact.
function improveEarlyEnglish(c,m){
 if(m?.group!=='young'||![1,2].includes(m.grade)||!c?.zh||!c?.en)return c;
 const topic=c.zh.topic,id=m.aid;
 // These activities have their own wording and visual aids.
 if(topic==='数字印章'||topic==='彩卡敲鼓')return c;
 const first=['猜数字','比赛名次','分水果','找彩带','找比分','找车票'].includes(topic);
 const second=['两位数密码','彩珠编号','车次与发车时间','两轮得分'].includes(topic);
 const tally={
  '糖果小袋':['bag','sweet'],
  '给小屋贴星':['door','star'],
  '小球赛记分':['round','point']
 }[topic];
 const plural=(word,n)=>word+(Number(n)===1?'':'s');
 function english(s,k){
  if(first){
   if(k==='text')s=s.replaceAll(' / ',', ');
   s=s.replace(/^Which choice fits just this clue\? “(.+)”$/,'Use only this clue for now. “$1” Which choice fits?')
    .replace(/The choice (.+) is missing\.$/,'So $1 does not fit this clue.')
    .replace('The red score comes first, then the blue score.','Each card lists the score for Red first and the score for Blue second.')
    .replace('Red scored less','Red scored fewer points than Blue')
    .replace('Each score leaves 1 over when grouped in pairs','Pair up the points for each team separately. Each team has 1 point left over')
    .replace('It makes pairs with none left','You can put that many counters in pairs with none left over')
    .replace('One is left after making pairs','If you put that many counters in pairs, one is left over')
    .replace('List their fruit in that order.','Write down the fruits in the order May, Leo, Ann.');
  }
  if(tally){
   const [unit,item]=tally,units=unit+'s';
   const heading=unit==='bag'?'sweets taken from each bag':unit==='door'?'stars put on each door':'points earned in each round';
   const count=n=>n+' '+plural(item,n);
   s=s.replace('The bags in a row hold these numbers of sweets — ','The bags are in a row. Starting on the left, they contain ')
    .replace('Take only the sweets above 3 in each bag.','If a bag has more than 3 sweets, take out only the extras. Leave the other bags alone.')
    .replace('Deer puts stars on doors. The door numbers are','Deer puts stars on doors. From left to right, the signs read')
    .replace('Red’s goals come first in each pair.','Each pair gives the goals scored by Red, then by Blue.')
    .replace('Give one point per goal of difference each round. Give no points otherwise.','In each round, count one point for each goal the winning team scored above the other team. A tie gives no points.')
    .replace('Score the higher goal count in each round. For a tie count just one team. Give no points otherwise.','In each round, use the larger number of goals as the score. If the teams tie, use just one team’s goal count.')
    .replace('Give 1 point for each goal Red scores above Blue in a round.','If Red wins a round, give 1 point for each goal Red scores more than Blue.')
    .replace(/^Mark each \w+\. Keep its place separate from how much it adds\.$/,'Write down the number of '+heading+'. Keep this count separate from the '+unit+' number.')
    .replace(/^Add the values for the first (\d+), then include the rest\.$/,'Add the '+item+'s for the first $1 '+units+', then add the rest.')
    .replace('Group the places with equal values, then add the groups.','Group the '+units+' with the same number of '+item+'s. Add up the totals for the groups.')
    .replace(/^Give (?:bag|door|round) (\d+) a value of (\d+) and follow the rule for the rest\.$/,(_,i,n)=>'For '+(unit==='door'?'the door in position '+i:unit+' '+i)+', count '+count(n)+'. Apply the rule to the rest.')
    .replace(/^Look at the first (\d+)\. Which value is right\?$/,'Look at the first $1 '+units+'. Which number of '+item+'s is correct?')
    .replace(/^What is the total for the first (\d+)\?$/,'How many '+item+'s are counted for the first $1 '+units+' in all?')
    .replace(/^Which (?:bag|door|round) gives (\d+)\?$/,(_,n)=>unit==='bag'?'Which bag do you take '+count(n)+' from?':unit==='door'?'Which door gets '+count(n)+'?':'Which round earns '+count(n)+'?')
    .replace(/^How many places give (\d+) each\?$/,(_,n)=>unit==='bag'?'How many bags do you take '+count(n)+' from?':unit==='door'?'How many doors get '+count(n)+' each?':'How many rounds earn '+count(n)+' each?')
    .replace('How many places add nothing?',unit==='bag'?'How many bags do you take no sweets from?':unit==='door'?'How many doors get no stars?':'How many rounds earn no points?')
    .replace('Each place counts at most once. Take out the zeros.','Each '+unit+' adds at most one '+item+'. Subtract the number of '+units+' that add nothing.')
    .replace(/^The places with value (\d+) are ([\d, ]+)\./,(_,n,ids)=>'Count '+count(n)+' for '+(unit==='door'?'the '+(ids.includes(',')?'doors in positions ':'door in position '):(ids.includes(',')?units:unit)+' ')+ids+'.')
    .replace(/^The first (\d+) values are /,'The counts for the first $1 '+units+' are ')
    .replace(/\b(\d+) at (\d+) each\b/g,(_,a,b)=>a+' '+plural(unit,a)+' with '+count(b)+(a==='1'?'':' each'))
    .replace('Add the nonzero values.','Add the counts above zero.');
   if(unit==='door'){
    s=s.replace(/^Door (\d+) shows No\. (\d+)\./,'The door in position $1 has the number $2 on it.');
    if(k==='text'&&s.includes('the signs read No. 2,')&&!s.includes('In the choices,'))
     s=s.replace('How many stars are put up?','In the choices, count door positions from the left. The number on each sign is different from its position. How many stars are put up?');
   }
  }
  if(second){
   s=s.replace(/^Keep every entry that passes “(.+)”\.$/,'Use “$1” as the only rule for the final list. Ignore the other clue.')
    .replace('Both clues must hold.','Keep only the entries that fit both clues.')
    .replace(/^How many numbers pass the test “(.+)” alone\?$/,'How many entries fit “$1” if you check just this clue?')
    .replace('Read each string from left to right. R is red and B is blue. Each string starts with its label.','Each number labels a string of beads. The letters show the beads from left to right. R means red and B means blue.')
    .replace('The scores for round one and round two follow each player number, in that order.','Each player’s number comes first. The pair in brackets shows the score in round one, then the score in round two.')
    .replace(/“scores differ by/g,'“the two scores differ by')
    .replace(/“scores (an odd number|6 in at least|5 through 9|higher in round|more than|below 3)/g,'“the player scores $1')
    .replace(/“leaves (between|at|from|after) /g,'“the train leaves $1 ')
    .replace(/the train leaves between :00 and :29 of the hour/g,'the minutes shown for departure are between 00 and 29, including both ends')
    .replace('the train number makes whole groups of four','the train number can be divided by four with nothing left over');
   if(topic==='两轮得分'||topic==='车次与发车时间'||topic==='彩珠编号'){
    const label=topic==='两轮得分'?'player number':topic==='车次与发车时间'?'train number':'label';
    if(k==='text')s=s.replace(/Among the matching entries, (.+)\?$/,(_,end)=>'Among the matching entries, '+(end.includes(label)?end:end.replace(/\bnumbers?\b/g,v=>label+(v.endsWith('s')?'s':'')))+'?');
   }
  }
  switch(topic){
   case '数字机器':
    s=s.replace(/^Use only whole numbers from 0 to 20\./,'A number machine changes a number in three steps. It uses only whole numbers from 0 to 20.')
     .replaceAll('find how much more makes 20','find how much you need to add to reach 20')
     .replaceAll('swap with its partner in the pairs 0 and 1, 2 and 3, and so on','swap the number with its partner in the pairs 0 and 1, 2 and 3, and so on');
    break;
   case '野餐搭配':
    s=s.replace(/\bcoins\b/g,'yuan').replace(/\bcookies gives\b/g,'cookies give')
     .replace('cost 2, 4 and 5 yuan.','cost 2, 4 and 5 yuan respectively.')
     .replace('Water, milk and juice cost 1, 3 and 4 yuan.','Water, milk and juice cost 1, 3 and 4 yuan respectively.');
    break;
   case '三人点水果':
    s=s.replace('They may choose alike. Record their choices in order, as in POP.','They can choose the same fruit. Write their choices in the order Ann, Ben, Kay. For example, POP means pear, orange, pear.')
     .replace('How many records are possible?','How many different lists are possible?');
    break;
   case '挑两张卡':
    s=s.replace('Pick two different cards from 1, 2, 3, 4 and 5.','There is one card for each number 1, 2, 3, 4 and 5. Pick two cards without putting the first one back.')
     .replace(/^List the cases with card (\d+) first, then those with no card \1\.$/,'First list the pairs containing card $1. Then list the pairs without card $1.');
    break;
   case '排队换位':
    s=s.replace(/\bmove the first to the back\b/g,'move the first friend to the back')
     .replace(/\bmove the last to the front\b/g,'move the last friend to the front');
    break;
   case '社团小任务':
    if(id==='yp1lab290')s=s.replace('The chair team has two rows of 4. The table team had 6 children and 1 is absent. One extra leader does neither job. The teams are separate.','The children carrying chairs stand in two rows of 4. Of the 6 children who clean the tables, 1 is away. Nobody does both jobs. A group leader is also present and does neither job.');
    break;
   case '小动物配对':
    if(id==='yp1lab279')s=s.replace('Of 5 squirrels, 2 run away.','There were 5 squirrels and 2 ran away.')
     .replace('Count two ears per rabbit and one tail per remaining squirrel.','Count two ears for each rabbit left and one tail for each squirrel left.');
    break;
   case '天平称重':
    if(id==='yp1lab272')s=s.replace('weigh 2 grams less than 5.','weigh 2 grams less than 5 grams.');
    break;
   case '玩具车厢换位':
    s=s.replace('What is its final position','What is the red car’s final position')
     .replace('What is its position','What is the red car’s position')
     .replace('Keep its position from the front','Keep the red car’s position from the front')
     .replace('Swap the two positions at each reversal.','When the train reverses, the red car’s position from the front becomes its position from the back, and vice versa.');
    break;
   case '数表寻踪':
    s=s.replace('Fill a chart with 1 through 64, with 8 numbers per row from top to bottom.','Make a number chart. Write 1 through 64 in order, with 8 numbers in each row, starting at the top.')
     .replace('Record the start and the end of each instruction only.','Write down the starting number and the number you land on after each instruction. Do not record the numbers you pass on the way.')
     .replace('Which column from the left holds the start?','Counting from the left, which column is the starting number in?');
    break;
   case '节拍得分':
    s=s.replace(/\bstamp\b/g,'stomp');
    break;
   case '攒够印章':
    s=s.replace(/\bskipping\b(?! rope)/g,'skipping rope')
     .replace('In stamps, reading earns','These are the stamps earned for each activity. Reading earns')
     .replace('By the end of which day does Lin first have at least','At the end of which day does Lin first have at least')
     .replace(/The next totals are (\d+)\./,'The next total is $1.');
    break;
   case '社团活动日':
    s=s.replace('Use the dates as numbers.','Use the day of the month as the number for each meeting.')
     .replace('For the actual meetings, which is the largest number?','What is the date of the last meeting that takes place?')
     .replace('For the actual meetings, which is the smallest number?','What is the date of the first meeting that takes place?')
     .replace('For the actual meetings, which number is second largest?','What is the date of the second-to-last meeting that takes place?')
     .replace('For the actual meetings, which number is second smallest?','What is the date of the second meeting that takes place?');
    break;
   case '信号灯报数':
    s=s.replace('How often does red flash in all?','How many times does the red light flash in all?')
     .replace('On which number do both first flash?','What is the first number on which both lights flash together?');
    break;
   case '按份分贴纸':
    s=s.replace('Give all the others to','Share the remaining stickers among')
     .replace('All regular players get the same amount.','Each regular player gets the same number of stickers.');
    if(c.en.text.includes('one captain'))s=s.replace('calculate the captains’ amounts','work out how many the captain gets');
    break;
   case '装箱和空位':
    s=s.replace(/There are still 1 fruits to pack, and all must go in boxes\./g,'There is still 1 piece of fruit to pack. All the fruit must go in boxes.')
     .replace(/\b1 peaches\b/g,'1 peach').replace(/\b1 pears\b/g,'1 pear')
     .replace(/\b1 fruits\b/g,'1 piece of fruit').replace(/\b(\d+) fruits\b/g,'$1 pieces of fruit')
     .replace('How many more peaches would first make you need another box?','What is the fewest number of extra peaches that would make you need another box?')
     .replace('How many fruits are in the last box used?','How many pieces of fruit are in the last box?');
    break;
   case '手套配对':
    s=s.replace('The left counts are','The numbers of left gloves are')
     .replace('The right counts are','The numbers of right gloves are')
     .replace(/\b1 extras\b/g,'1 glove left over')
     .replace(/(\d+) extras\b/g,'$1 gloves left over');
    break;
   case '页码与页数':
    s=s.replace(/Today read all pages strictly between (\d+) and (\d+)\. Read both of these pages\./,'Today you read every page from page $1 through page $2, including both ends.')
     .replace(/Today read all pages strictly between (\d+) and (\d+)\. Skip both of these pages\./,'Today you read all the pages between pages $1 and $2, but skip both ends.')
     .replace(/Today read all pages strictly between (\d+) and (\d+)\./,'Today you read all the pages between pages $1 and $2.')
     .replace('Read nothing else.','You read no other pages today.')
     .replace('By how many do the page counts before and after today’s reading differ?','Compare the number of unread pages before today’s section with the number after it. What is the difference?')
     .replace('Find the first actual page and count through the last actual page.','Find the first page you read and count all the way to the last page you read.');
    break;
   case '两盒弹珠':
    s=s.replace('By how many does red lead at first?','How many more marbles are in the red box than in the blue box at the start?')
     .replace('How much does the red lead fall, counting a blue lead as passing red?','Add the number of marbles taken out of the red box to the number put into the blue box. What is the sum?');
    break;
   case '开关与灯号':
    s=s.replace('A toggle swaps on and off.','To toggle a light, turn it off if it is on, or on if it is off.')
     .replace(/\btoggle all (odd|even) numbers\b/g,'toggle all the lights with $1 numbers');
    break;
   case '搭配帽子和围巾':
    s=s.replace('List the matching scarf numbers for each hat.','For each hat, list all the scarf numbers that fit the rule.')
     .replace('List the matching hat numbers for each scarf.','For each scarf, list all the hat numbers that fit the rule.');
    break;
   case '游戏币付款':
    s=s.replace(/^(Include|Exclude) (\d+) ones, (\d+) twos and (\d+) fives\.$/,(_,act,a,b,d)=>act+' this payment of '+a+' one-yuan '+plural('note',a)+', '+b+' two-yuan '+plural('note',b)+' and '+d+' five-yuan '+plural('note',d)+'.')
     .replace(/contain exactly 1 notes worth (\d+) yuan each\?/,'use exactly 1 note worth $1 yuan?')
     .replace('Use all three values.','Use notes of all three values.')
     .replace('Use exactly two values.','Use notes of exactly two different values.')
     .replace('Use more ones than twos.','Use more one-yuan notes than two-yuan notes.')
     .replace('Use a positive even number of twos.','Use an even number of two-yuan notes, and use at least one.')
     .replace('Count only the number of notes of each value, ignoring order.','Two payments count as the same if they use the same number of notes of each value. The order does not matter.')
     .replace('The groups give the counts of ones, twos and fives in that order.','The numbers in each set of brackets tell how many one-yuan, two-yuan and five-yuan notes are used, in that order.')
     .replace(/This group has (\([\d, ()]+\)), giving (\d+)\./,(_,tuples,n)=>'The possible counts are '+tuples+'. That makes '+n+' '+plural('payment',n)+'.');
    break;
  }
  if(id==='yk1213-12')s=s.replace('How many brothers and sisters does one of her brothers have?','Pick one of her brothers. How many brothers does he have, and how many sisters?');
  if(id==='yk1212-23')s=s.replace('Each holds 3 small boxes.','Each medium box holds 3 small boxes.');
  if(id==='yem1-2-1p1')s=s.replace('How many fruits in all?','How many pieces of fruit are there in all?');
  if(id==='yext-gauss8-2025-3')s=s.replace('What is the next pickup date?','On what date in May is the next pickup?');
  return s;
 }
 function chinese(s,k){
  if(second&&k==='dead')s=s.replace(/^只要符合“(.+)”就选入。$/,'只凭“$1”选出最后的名单，另一条线索不再检查。');
  if(topic==='页码与页数')s=s.replace(/^把第 (\d+) 页划去。$/,'认定今天没读第 $1 页。');
  if(topic==='两盒弹珠')s=s.replace('这次移动让红盒相对蓝盒的领先数一共减少多少？','把从红盒拿出的颗数和放进蓝盒的颗数加起来，得多少？');
  if(topic==='数表寻踪')s=s.replace('把 1 到 64 依次填进数表，从上到下每行填 8 个数。','自己画一张数表，把 1 到 64 按顺序填进去。每行填 8 个数，从最上面一行开始，填满一行再填下一行。')
   .replace('只记起点和每条指令的终点。','先记下起点的数，以后每走完一条指令，只记下停住那一格的数。');
  if(topic==='游戏币付款')s=s.replace('各面值用的张数相同算同一种付法。','两次付钱时，如果每种面值用的张数都一样，就算同一种付法。');
  if(topic==='糖果小袋')s=s.replace('一排小袋里依次装了这么多颗糖，','一排小袋从左往右装的糖果数量依次是')
   .replace(/^前(\d+)袋一共记多少颗？$/,'前$1袋一共取出多少颗糖？')
   .replace(/^哪一袋要记(\d+)颗？$/,'哪一袋要取出$1颗糖？')
   .replace(/^共有几袋要记(\d+)颗？$/,'共有几袋要各取出$1颗糖？');
  if(topic==='给小屋贴星'){
   s=s.replace('门牌依次是','从左到右，门牌号依次是')
    .replace(/^前(\d+)扇门一共记多少颗？$/,'前$1扇门一共贴了多少颗星？')
    .replace(/^哪一扇门要记(\d+)颗？$/,'哪一扇门要贴$1颗星？')
    .replace(/^共有几扇门要记(\d+)颗？$/,'共有几扇门要各贴$1颗星？');
   if(k==='text'&&s.includes('门牌号依次是2号、')&&!s.includes('选项中'))s=s.replace('一共贴几颗星？','选项中说的第几扇门要从左边数，和门牌号分开看。一共贴几颗星？');
  }
  if(topic==='小球赛记分')s=s.replace('每轮两队相差几个球就记几分，其他情况不记分。','每轮两队进球数相差几个，就记几分。打平记零分。')
   .replace('每轮看进球较多的队，进几个记几分，打平只取一队的进球数，其他情况不记分。','每轮看进球较多的队，进几个就记几分。打平时只记其中一队的进球数。');
  if(id==='yp1lab279')s=s.replace('每只兔子数两只耳朵','每只留下的兔子数两只耳朵');
  return s;
 }
 function revise(obj,key,fn,part=key){if(typeof obj?.[key]==='string')obj[key]=fn(obj[key],part)}
 for(const [locale,fn] of [['zh',chinese],['en',english]]){
  const card=c[locale];
  revise(card,'text',fn);revise(card,'hint',fn);
  for(const r of card.routes||[]){
   revise(r,'title',fn);
   for(const step of r.steps||[]){
    revise(step,'setup',fn);revise(step,'ask',fn);revise(step,'why',fn);
   }
  }
  for(const kind of ['valid','dead'])for(const candidate of c.open?.[kind]||[]){
   revise(candidate,locale,fn,kind);revise(candidate.why,locale,fn,'why')
  }
 }
 return c
}

