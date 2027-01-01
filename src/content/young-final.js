// Apply to decoded primary lessons after the existing subject and region fixes.
// English display text only. Exact shape, option index, answer key and save state are retained.
function improveYoungFinal(c,m){
 if(!c?.en||!c?.zh||m?.group!=='young'||(m.id&&m.id!==c.id))return c;
 const title=c.zh.topic,uid=m.aid,e=c.en,g=m.grade;
 const change=fn=>{
  const fields=(o,keys)=>{if(o)for(const key of keys)if(typeof o[key]==='string')o[key]=fn(o[key],key)};
  fields(e,['topic','text','hint','derivation']);
  for(const r of e.routes||[]){
   fields(r,['title']);
   for(const s of r.steps||[])fields(s,['ask','why','setup']);
  }
  for(const v of [...(c.open?.valid||[]),...(c.open?.dead||[])]){
   fields(v,['en']);fields(v.why,['en']);
  }
 };
 const exact=map=>change(s=>Object.prototype.hasOwnProperty.call(map,s)?map[s]:s);
 const steps=e.routes?.[0]?.steps||[];
 // These ten cards begin a week on Monday. "Each day before Saturday"
 // can be read as all five weekdays. The problem means once a week.
 if(g===1&&title==='翻日历'){
  change(s=>s.replaceAll('Water flowers each day before Saturday. On what day of the month do you water for the second time?',
    'Water the flowers once a week, on the day just before Saturday. What is the date of the second watering this month?')
   .replaceAll('After practice on day 13, which day is next?',
    'After practice on the 13th, what is the date of the next practice?')
   .replaceAll('Which place has the right entry?','Which date is matched with the right day of the week?')
   .replace(/^In the first group, which place fits “(.+)”\?$/,'Look at dates 1 to 7. Which date matches “$1”?')
   .replace(/^A mark is in place (\d+) in the first group\. What is the number of the same place in the next group\?$/,
    'You mark day $1 on the calendar. What date falls on the same day of the week one week later?')
   .replaceAll('Read on Mondays, Wednesdays and Fridays. How many reading days lie strictly between days 3 and 19?',
    'You read on Mondays, Wednesdays and Fridays. How many reading days are there after the 3rd but before the 19th?')
   .replaceAll('How many days lie strictly between the first and third Wednesdays this month?',
    'How many days are between the first and third Wednesdays this month? Leave out those two Wednesdays.')
   .replaceAll('Mark the start of each group and number the places in order.',
    'Write the dates in rows of seven, starting with 1 under Monday. Circle the dates that fit.')
   .replace(/^Write the groups from place 1 and circle the places for (.+)\.$/,
    'Start with Monday the 1st. Write a row for each week and circle the dates for $1.')
   .replace(/^Find the places for (.+) in one group, then add 7 to move on\.$/,
    'Find the dates for $1 in the first week. Add 7 to get the next week’s dates.')
   .replaceAll('Each group has 7 places.','The same weekday comes back every 7 days.')
   .replace(/^The first 8 are /,'Days 1 to 8 are ')
   .replace(/^The matching places in the first group are (\d+)\.$/,'Only day $1 works in the first week.')
   .replaceAll('The matching places in the first group are','The dates that work in the first week are')
   .replaceAll('The matching places are','The dates that work are')
   .replace('Match 2 is at 12.','The second watering is on the 12th.').replace('Match 3 is at 21.','The third Sunday is on the 21st.')
   .replaceAll('The first past 13 is 16.','The first practice after the 13th is on the 16th.'));
 }
 if(g===1&&title==='花绳穿珠'){
  change(s=>s.replaceAll('Which place has the right entry?','Which bead number is matched with the right color?')
   .replace(/^In the first group, which place fits “(.+)”\?$/,'In the first group, which bead number matches “$1”?')
   .replace(/^A mark is in place (\d+) in the first group\. What is the number of the same place in the next group\?$/,
    'You mark bead $1. Which bead is in the same spot in the next group?')
   .replaceAll('Mark the start of each group and number the places in order.',
    'Draw the groups of beads in order. Number the beads from left to right, starting at 1.')
   .replaceAll('How many beads lie strictly between the second and sixth stars?',
    'How many beads are between the second and sixth stars? Leave out the two beads with those stars.')
   .replaceAll('How many beads strictly between places 2 and 16 are not red?',
    'How many beads after bead 2 and before bead 16 are not red?')
   .replaceAll('Mark each bead directly before a red bead.','Draw a star on each bead just before a red bead.')
   .replace(/^The matching places in the first group are (\d+)\.$/,'Only bead $1 works in the first group.')
   .replaceAll('Each group has 4 places.','Each group has 4 beads.'));
 }
 if(g===1){
  const starts={
   '数字机器':'Start with the input number. Write down the new number after each step.',
   '按灯开关':'Write down which lights are on at the start. Update the row after each move.',
   '彩珠变色':'Write down the starting colors in order. Update the row after each move.',
   '移珠子':'Write down the starting count in each cup. Update all three counts after each move.',
   '排队换位':'Write down the starting order. Make one change at a time and write the new order.'
  };
  if(starts[title])exact({'Start as shown and record the result of each change.':starts[title]});
  if(title==='数字印章'||title==='彩卡敲鼓'){
   exact({
    'The card index gives its position. Read each printed number and count its stamps. Record 0 for an unstamped card.':'Read from left to right. Card 1 is the first card. Use the number printed on each card to count its stamps. Write 0 if it gets none.',
    'The card index gives its position. Read the colors in order and count the beats for each drum card.':'Read the cards from left to right. Check each color and write down how many beats to play for that card.'
   });
  }
  const tally={
   '糖果小袋':['bags','sweets taken from a bag','bags you take no sweets from','bags'],
   '给小屋贴星':['doors','stars put on a door','doors that get no stars','doors'],
   '小球赛记分':['rounds','points scored in a round','rounds worth no points','rounds']
  }[title];
  if(tally){
   const [items,unit,zero,noun]=tally;
   change(s=>s.replace(/^Look at the first (\d+) (bags|doors|rounds)\. Which number of (sweets|stars|points) is correct\?$/,
    'Look at the first $1 '+items+'. Which choice gives the correct number of '+unit+'?')
    .replace('Count the zero places and take them out of the full list.',
     'Count the '+zero+'. Subtract that number from the total number of '+noun+'.')
    .replace('Add the counts above zero.','Add the amounts, leaving out the zeros.')
    .replace(/^How many sweets are counted for the first (\d+) bags in all\?$/,
     'How many sweets do you take from the first $1 bags altogether?')
    .replace(/^How many stars are counted for the first (\d+) doors in all\?$/,
     'How many stars go on the first $1 doors altogether?')
    .replace(/^How many points are counted for the first (\d+) rounds in all\?$/,
     'How many points do you score in the first $1 rounds altogether?'));
  }
  if((uid==='yp1lab085'||uid==='yp1lab088')&&title==='给小屋贴星'&&e.text.includes('signs read No. 2, No. 3')){
   // The first sign says 2. A card labelled only "door 3" could mean either
   // the third position or sign 3. Keep both numbers on every affected option.
   const s=steps[0];
   if(s&&s.options.every(v=>/^door \d+ → \d+$/.test(v)))
    s.options=s.options.map(v=>v.replace(/^door (\d+) → (\d+)$/,(_,pos,n)=>
     'Door '+pos+' (No. '+(Number(pos)+1)+') → '+n+(n==='1'?' star':' stars')));
   e.hint='Count doors from the left. The first door has the sign No. 2. Match each sign to its door before counting stars.';
  }
  if(['野餐搭配','拼门牌号','挑衣服','青蛙两次跳'].includes(title)){
   change(s=>s
    .replace('Bread, cookies and cake cost 2, 4 and 5 yuan respectively. Water, milk and juice cost 1, 3 and 4 yuan respectively.',
     'Bread costs 2 yuan, cookies 4 and cake 5. Water costs 1 yuan, milk 3 and juice 4.')
    .replace('Choose a tens digit from 1, 2, 4 and a ones digit from 0, 1, 3.',
     'Pick 1, 2 or 4 for the tens place and 0, 1 or 3 for the ones place.')
    .replace(/^With (bread|cookies|cake) fixed, which choice works\?$/,'If you choose $1, which drink can you have?')
    .replace(/^With (water|milk|juice) fixed, which choice works\?$/,'If you choose $1, which snack can you have?')
    .replace(/^With (red|blue|yellow) shirt fixed, which choice works\?$/,'If you wear the $1 shirt, which hat can you wear?')
    .replace(/^With (red|blue|yellow) hat fixed, which choice works\?$/,'If you wear the $1 hat, which shirt can you wear?')
    .replace(/^With (\d) in the tens place fixed, which choice works\?$/,'Put $1 in the tens place. Which digit works in the ones place?')
    .replace(/^With (\d) in the ones place fixed, which choice works\?$/,'Put $1 in the ones place. Which digit works in the tens place?')
    .replace(/^With (forward|back) (\d+) fixed, which choice works\?$/,(_,dir,n)=>
      'If the frog jumps '+n+' '+(n==='1'?'space':'spaces')+' '+dir+', which jump '+(dir==='back'?'forward':'back')+' works?')
    .replaceAll('Keep one choice fixed and list all its partners. Start a fresh row for the next choice.',
     'Choose one part of the pair. List everything that works with it. Start a new row when you change your first choice.'));
  }
 }

 if(g===2){
  const subjects={'两位数密码':'codes','彩珠编号':'strings of beads','车次与发车时间':'trains','两轮得分':'players'};
  const group=subjects[title];
  if(group){
   change(s=>s.replaceAll('the minutes shown for departure are between 00 and 29, including both ends','the minute part of the departure time is 00 to 29')
    .replaceAll('the minute display ends in 0','the last digit of the departure time is 0')
    .replaceAll('Keep only the entries that fit both clues.','Keep the '+group+' that fit both clues.')
    .replaceAll('Among the matching entries, which is the largest train number?','Of the trains that fit both clues, which has the largest train number?')
    .replaceAll('Among the matching entries, what is the difference between the largest and smallest player numbers?',
     'Of the players who fit both clues, find the largest and smallest player numbers. What is their difference?')
    .replaceAll('the number is from 24 to 55 inclusive','the number is between 24 and 55, counting both 24 and 55')
    .replaceAll('Each player’s number comes first. The pair in brackets shows the score in round one, then the score in round two.',
     'Each player’s number comes before two scores. Read the scores in order, round 1 then round 2.')
    .replace(/^How many entries fit “(.+)” if you check just this clue\?$/,(_,clue)=>
     'Use just this clue for now. “'+clue.charAt(0).toUpperCase()+clue.slice(1)+'.” How many '+group+' fit?'));
  }
  if(title==='队伍分段')exact({'How many are in the stretch from Mei through Kai inclusive?':'How many children are there from Mei to Kai? Count Mei and Kai too.'});
  if(title==='页码与页数')change(s=>s.replace(/^How many pages lie strictly between (\d+) and (\d+)\?$/,
    'How many pages come after page $1 and before page $2?'));
 }
 if(g===3){
  if(title==='跳格记录')change(s=>s
   .replace(/The first recorded number is (\d+), then every jump adds one new record\./,
    'Write $1 on line 1. After each jump, write the new square number on the next line.')
   .replaceAll('The starting square is the first record. Count how many jumps you need.',
    'Line 1 shows the starting square, before the frog jumps. Count one jump for each new line.')
   .replace(/How many jumps have been made at record (\d+)\?/,'How many jumps has the frog made when you fill in line $1?')
   .replace(/What is the number in record (\d+)\?/,'Which square number goes on line $1?')
   .replace('The first record needs no jumps.','Line 1 shows the starting square, before any jumps.')
   .replace('Convert record count to jumps, then separate full cycles.', 'Use the line number to find the number of jumps. Then count full cycles.')
   .replace('Use the first landing as the first record.', 'Write the first landing on line 1.')
   .replace(/\brecord (\d+)\b/g,'line $1'));
  if(title==='号码印刷费')change(s=>s.replace('Each label has a ones digit, giving ','Each label has one digit in the ones place, giving '));
  if(uid==='yk3413-5')exact({'Compare the teams by awarding three, two and one points per medal type.':
   'Give 3 points for gold, 2 for silver and 1 for bronze. Compare the teams’ points.'});
 }
 if(g===4){
  const arithmetic={
   '三人分果':'For each number of apples A can take, count the choices for B. C gets the rest.',
   '两位数筛选':'List the allowed tens digits. For each one, count the possible ones digits.',
   '连续排演':uid==='yp4g266'?'For each possible last slot, count how many starting slots work.':'For each allowed length, count how many starting slots work.',
   '书架藏书':'Write down how much each shelf in the question contributes.',
   '练习记录':'For each day that counts, write down what it adds to the total.',
   '两队积分':'Work out how much each round contributes to the total.',
   '连续编号':'Check which labels qualify. Write down the value each one adds.',
   '单程车票':uid==='yp4g255'?'For each even-numbered destination, count where the trip could start.':'For each possible starting station, count the destinations that work.'
  }[title];
  if(arithmetic&&steps[0]?.ask==='Sort the required amounts. Pick any pair whose sum equals the smallest plus the largest.'){
   steps[0].ask=arithmetic+' Put those numbers in order. Which pair has the same sum as the smallest and largest numbers together?';
   if(e.hint==='Decide which amounts to count, then compare neighboring terms.')e.hint=arithmetic+' How do the numbers change from one to the next?';
  }
  if(title==='科技馆的六场演示')exact({'At most how many shows can you watch per pair?':'Pair the shows in order of start time. What is the most you can watch from each pair?'});
 }
 if(uid==='yp4c011'&&title==='博物馆的复制章'){
  exact({
   'A level balance also gives information.':'If the two sides balance, what does that tell you about the medals you left off the scale?',
   'When three medals balance three, where is the light one?':'You put three medals on each side and the scale balances. Where is the lighter medal?',
   'Use the lighter group or the unweighed group if level. Compare two medals there. The lighter one, or the third if level, is the target. One weighing has only three outcomes for nine locations, so two are necessary.':'Keep the lighter group. If the scale balances, keep the group you left off it. Weigh two of its medals against each other. The lighter one is the answer, or the third one if they balance. A single weighing has only three outcomes for nine possible medals, so one cannot be enough.'
  });
 }
 if(g===5&&/^yp5n\d{3}$/.test(uid)){
  // The number printed on a box, station or lane is its ID. The questions
  // ask for the resources used, never for the sum of those IDs.
  const items=[
   ['shuttle departures','maps'],['ferry trips','route cards'],['trains','inspection stickers'],
   ['bread trays','almonds'],['pastry boxes','ribbons'],['gift bags','cookies'],
   ['garden duty days','buckets of water'],['seed trays','seeds'],['flowerpots','labels'],
   ['books','cover sheets'],['reading sessions','bookmarks'],['quiz stations','tokens'],
   ['training groups','water bottles'],['relay lanes','flags'],['teams','wristbands'],
   ['craft projects','colored sheets'],['lanterns','beads'],['wooden signs','hooks'],
   ['performances','programs'],['lighting tests','record sheets'],['lockers','number tags'],
   ['collection runs','cartons'],['collection days','glass bottles'],['shipments','newspaper bundles']
  ];
  const item=items[Number(uid.slice(-3))-1];
  if(item&&e.text.startsWith('Number the '+item[0]+' from ')){
   const [objects,unit]=item;
   change(s=>s
    .replace(/^What is the total for the first (\d+) numbers\?$/,
     'How many '+unit+' are there in total for the first $1 '+objects+'?')
    .replace(/^With blocks of (\d+), what is the total for the last incomplete block\?$/,
     'After the full groups of $1, how many '+unit+' are there for the remaining '+objects+'?')
    .replace(/Record each item separately, with at most (\d+) (.+?) per column\. You may split the entries for one number across columns\. What is the minimum number of columns\? Show that this many suffice and one fewer does not\./,
     'Use one shared tally sheet. Each column holds at most $1 $2. You may mix entries from different '+objects+' and split one entry across columns. How many columns do you need? Explain why one fewer would be too few.')
    .replace(/^Put number (\d+) in the amount-(\d+) group and classify the rest\.$/,
     'Group the '+objects+' by the number of '+unit+' for each one. Put number $1 in the group for $2.'));
   if(uid==='yp5n012'&&e.topic==='Library shifts')e.topic='Tokens at the quiz stations';
  }
 }
 if(g===6){
  if(title==='极光电台')change(s=>s
   .replaceAll('Aurora Radio listens from minute 0 through 180 inclusive.',
    'Aurora Radio checks each minute from 0 through 180, including both endpoints.')
   .replaceAll('In each 50-minute cycle only offsets 0 through 24 are open.',
    'The station opens at minute 0 for 25 minutes, closes for 25 minutes and repeats. It is open at minutes 0 through 24, 50 through 74, and so on.')
   .replaceAll(' Always open.',' The station stays open the whole time.')
   .replaceAll(' Only times strictly after minute 25 are open.',' The station opens at minute 26.')
   .replaceAll(' Closed at multiples of 4 including 0.',' The station is closed at multiples of 4, including minute 0.'));
  if(title==='双位门牌')change(s=>s.replace('The code hotel uses integer door numbers from 10 to 99.',
   'The hotel numbers its rooms from 10 to 99. Each room number is a possible door code.'));
 }
 // Each of these diagrams was checked in the shipped card. Avoid wording
 // that suggests there is a separate drawing tool or a second picture.
 if(m.sub==='G'){
  const fixes={
   ypg015:[
    ['A touch at a corner alone does not count. How many small squares does the diagonal pass through inside?',
     'How many small squares does the diagonal cross? Skip a square if the line touches only a corner.'],
    ['How many grid points strictly inside the large square are on the line?',
     'How many grid points on the line are inside the big square? Leave out the two ends.']],
   ypg012:[['What is the fewest dots to add?','What is the smallest number of dots you need to add?']],
   ypg017:[['What is the fewest moves needed to level the towers?','What is the smallest number of moves that makes all four towers the same height?']],
   ypg014:[['Pair adjacent white cells within each row','Pair white squares that touch side by side in each row']],
   ypg023:[['The darkest cells are stamped twice.','The darker shading marks the overlap.']],
   ypg035:[['Widths 1, 3 and 4 give 4, 2 and 1 positions, or 7.','Widths 1, 3 and 4 fit in four places, two places and one place. That gives 7.'],
    ['At height 1, widths 2, 3 and 4 fit in 3, 2 and 1 positions per row.','At height 1, widths 2, 3 and 4 fit in three places, two places and one place per row.']],
   ypg037:[['Join consecutive side midpoints of a 10 cm by 6 cm rectangle. Shade the quadrilateral in the middle.',
    'In a 10 cm by 6 cm rectangle, the midpoints of neighboring sides are joined to form the shaded quadrilateral.']],
   ypg050:[['How many centimeters tall is the box?','How tall is the solid rectangular prism in centimeters?']],
   ypg048:[['The dashed diameters are off the track.','The dashed diameters are not part of the running route.']],
   ypg049:[['Trim all three edges with no extra length for joins.','Sew decorative trim along all three edges. Allow no extra length at the joins.']]
  }[uid];
  if(uid==='ypg050')for(const r of e.routes)for(const s of r.steps)s.options=s.options.map(v=>v.replace(/^The box /,'The rectangular prism '));
  if(fixes)change(s=>{for(const [old,next]of fixes)s=s.replaceAll(old,next);return s});
 }
 return c;
}

