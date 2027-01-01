'use strict';

// Display-only corrections for the frozen Grade 5 and 6 catalogue. Meta.aid is
// the original exercise key, not the public content hash in meta.id.
// Only English prose is visited. The picker, positions, code strings, ok arrays
// and route indices retain their original values.
const laterEnglishPhrases = new Map([
 ['Compartment 50 comes after all six first coaches.',
  'Compartment 50 is in coach 7, so the first 6 coaches contain fewer than 50 compartments.'],
 ['Green, since the first two hold the only red', 'Green, because either Ali or Bev holds the only red stone'],
 ['The first makes 0','The first person shakes hands 0 times'],
 ['The third makes 2','The third person shakes hands 2 times'],
 ['The sixth makes 5','The sixth person shakes hands 5 times'],
 ['The second makes 2','The second person shakes hands 2 times'],
 ['The fourth makes 5','The fourth person shakes hands 5 times'],
 ['At most 27 overall','At most 27 people live in the 9 houses in all'],
 ['Take eight sizes and subtract each from 15. Why must one of the eight differences also occur among the original eight sizes?',
  'Assume all pile sizes are different. Pick eight piles and subtract each size from 15. Why must one of the eight differences equal one of those eight sizes?'],
 ['Two sets of eight distinct numbers have only 14 values available',
  'The two sets each have eight distinct numbers, so their 16 entries cannot all be different if only 14 values are available'],
 ['The middle positions contribute 100+10 = 110 together. Which calculations show a factor shared by both contributions? Select all that apply.',
  'Putting a 1 in each middle position adds 100+10 = 110. Which calculations show that the outer and middle contributions share a factor? Select all that apply.'],
 ['2003 leaves remainder 2 on division by 3. Which values below or equal to 10 give that same remainder? Select all that apply.',
  'Dividing 2003 by 3 leaves a remainder of 2. Which integers from 0 through 10 give the same remainder? Select all that apply.'],
 ['What is the largest number drawn that can still miss the target?',
  'What is the greatest number of tokens you could draw and still miss the target?'],
 ['Which conclusion follows from the minimum remainder and an actual draw?',
  'Use the minimum number of tokens left in the bag when the target is missed and an example of such a draw. Which conclusion follows?'],
 ['Mark (0,0,1) drawn in red, blue, gold order as a success.',
  'Count a draw of (0,0,1) tokens in red, blue, gold order as a success.'],
 ['Select all correct statements about the refutation and its completeness.',
  'Select all true statements that explain why the claim fails and why the list of counterexamples is complete.'],
 ['Which expression is shown after the first two commands?',
  'What expression does console A display after its first two instructions?'],
 ['What does A display at input 0?',
  'What is console A’s final reading when the input is 0?'],
 ['Compare the readings at 0 and trace the effect of one input click.',
  'Compare the readings at 0 and check how each output changes when the input increases by 1.'],
 ['Which step argument reaches every input?',
  'Which argument about the change from one input to the next covers all inputs?'],
 ['What is the first positive return time in full rounds?',
  'What is the smallest positive number of complete rounds that brings the spinner back to its starting digit?'],
 ['What is the best score with B first?','What is the highest final score if card B is played first?'],
 ['What is the best score with B last?','What is the highest final score if card B is played last?'],
 ['Three first-card groups of two cover every order exactly once.',
  'Grouping the orders by their first card gives 3 groups of 2 and counts each order exactly once.'],
 ['Three last-card groups of two cover every order exactly once.',
  'Grouping the orders by their last card gives 3 groups of 2 and counts each order exactly once.'],
 ['How many distinct lit sets arise from two different switches?',
  'Starting with all lamps off, how many different sets of lit lamps can you get by pressing two different buttons once each?'],
 ['Which statement supplies both a construction and a lower bound?',
  'Which statement gives a working sequence and explains why fewer presses cannot work?'],
 ['How many tens digits survive the row-range test?',
  'For each tens digit, find the smallest and largest possible readings. For how many tens digits is the target in that range, including the endpoints?'],
 ['How many codes have check values differing from the target by a multiple of 10?',
  'For how many codes is the difference between the display and the target a multiple of 10? Count a difference of 0 as well.'],
 ['How many three-press prefixes meet just the first three checks?',
  'How many sequences of three button presses obey the rules up to that point? Ignore the final target for now.'],
 ['What total would the adjusted blue rate give for every crate, including any fixed fee?',
  'What would the total score be if every crate earned the adjusted blue-crate score? Include any fixed fee once.'],
 ['What total would the adjusted red rate give for every crate, including any fixed fee?',
  'What would the total score be if every crate earned the adjusted red-crate score? Include any fixed fee once.'],
 ['Excluding Lin, by how much does the total minus the old mean times team size change?',
  'Ignore Lin’s move. By how much do the other changes alter the value of (total score) − (number of singers × original average)?'],
 ['Before the adjustment, what is the least B can exceed A by?',
  'Before the adjustment, what is the smallest price difference in yuan between pass B and pass A?'],
 ['For odd group sizes, what is the smallest adjusted difference B minus A?',
  'For an odd number of riders, what is the smallest value in yuan of the adjusted price of B minus the price of A?'],
 ['After cancellation, how many extra base fares remain on side A?',
  'After cancelling equal numbers of base fares on both bills, how many extra base fares are left on team A’s bill?'],
 ['Choose any correct fixed adjustment after collecting terms.',
  'After combining the fixed charges and discounts, choose one correct net adjustment.'],
 ['A changes by −2 per click.','A’s reading changes by −2 each time the input increases by 1.'],
 ['How many points are in three copies of A and two of B?',
  'What is three times A’s score plus twice B’s score?'],
 ['How many chips are in half of A plus all of B?',
  'How many chips do you get by taking half of A’s chips and all of B’s?'],
 ['How many times as long as B does A read?',
  'A reads for how many times as long as B?'],
 ['What is the mean of A and B in points?',
  'What is the average of the two scores, in points?'],
 ['How many pages do they read in their respective times?',
  'How many pages do A and B read altogether?'],
 ['How many points is A ahead after five games?',
  'By how many points does A lead B after five games?'],
 ['How many additional 15-minute sessions does B need to match A?',
  'How many more 15-minute sessions does B need to match A’s total reading time?'],
 ['If A’s time is shortened and B’s extended by the same amount, how many minutes should move for equal schedules?',
  'How many minutes should be taken from A’s reading time and added to B’s so that they read for the same length of time?'],
 ['How many times B’s stock does A have now?',
  'How many times as many stickers does A now have as B?'],
 ['If B’s payment is reduced by another quarter, how many times the new payment does A pay?',
  'If B’s payment is reduced by another quarter, how many times as much as B does A now pay?'],
 ['A loses one third of its water to evaporation. B is unchanged. How many more ml does A now hold?',
  'One third of the water in A evaporates. The amount in B stays the same. How many more millilitres does A now hold than B?'],
 ['Card 1 is worth 1 point, card 2 is worth 2, and so on. How many points do all the selected cards earn?',
  'From left to right, the first card is worth 1 point, the second 2 points, and so on. How many points are the selected cards worth altogether?'],
 ['Add a final pause so that each program has exactly one pause attached.',
  'For the calculation, imagine adding a pause after the last program as well. How does that change the total time?'],
 ['First clue first','Start with the first clue'],
 ['Second clue first','Start with the second clue'],
 ['Track passes','List the cards that pass each test'],
 ['Track failures','List the cards that fail each test'],
 ['One unanswered choice rules out a guarantee. Otherwise list a reply for each choice.',
  'Look for a choice by A that leaves B no valid reply. If you find none, give a reply for each choice by A.']
]);

const laterEnglishDetails = new Map([
 ['yk5613-22', ['What is the fewest possible finalists?', 'What is the smallest possible number of finalists?']],
 ['yk5614-10', ['How many minutes for 9 pieces?', 'How many minutes does it take to cut another log into 9 pieces?']],
 ['yk5614-18', ['How many more are needed at least to leave none in either grouping?', 'What is the smallest number of marbles you must add so that neither grouping leaves any over?']],
 ['yk5615-23', ['How many blind draws without replacement guarantee an apple and a pear of one color?', 'What is the minimum number of fruits you must draw without looking and without replacement to guarantee an apple and a pear of the same colour?']],
 ['yk5616-21', ['A number starts with 1.', 'A positive integer starts with the digit 1.']],
 ['yproof3', ['Six people enter one at a time. Which entry records the handshakes made on arrival with earlier guests?', 'Six people enter one at a time. Each new arrival shakes hands once with everyone already there. Choose one correct record of the handshakes made on arrival.']],
 ['yext-gauss7-2019-16', ['A palindrome reads the same in both directions, like 474 or 222.', 'A palindromic number is a positive integer that reads the same in both directions, such as 474 or 222.']],
 ['yext-jk-2019-15', ['Bob beats Amy', 'Bob finishes ahead of Amy in the final standings']],
 ['yext-gauss8-2025-16', ['Each pair shares a water bowl and each group of three shares a treat bowl. Every dog gets all three. How many dogs use the 77 bowls?', 'For water, the dogs are divided into pairs that share one bowl per pair. For treats, they are divided into groups of three that share one bowl per group. There are 77 bowls in all. How many dogs are there?']],
 ['yexp-lvo-2006-g6-3', ['Prove that two baskets together can hold more than half of all the apples and more than half of all the pears.', 'Prove that you can choose two baskets that together contain more than half of all the apples and more than half of all the pears.']],
 ['yp4c011',['How many weighings guarantee finding the lighter medal?', 'What is the minimum number of weighings needed to guarantee that you find the lighter medal?']],
 ['yp4c023',['How many draws guarantee a pair?', 'What is the smallest number of draws that guarantees a pair?']],
 ['yp4c015',['How many colours are needed at least?', 'What is the smallest number of colours you need?']],
 ['yp4c016',['Explain why the count misses and repeats none.', 'Explain how you counted every possible lineup exactly once.']],
 ['yp4c010',['You may borrow one empty bottle once, but must give one back if you borrow.', 'You may borrow one empty bottle from the teacher, once only. If you do, return one empty bottle before you finish.']],
 ['yp4c017',['Only the recipients matter, not the order of giving.', 'Count exchanges by who gives each postcard to whom. Ignore the order in which they give them out.']],
 ['yp5c-009',['Use no more than 5 bags of any size.', 'Each size has its own limit of 5 bags.']],
 ['yp5c-022',['This pair gives 1 days.', 'These two dates are 1 day apart.']],
 ['yp6a002',['Another equal shipment arrives, then 6 candies are given away. Packing the rest in sevens must leave 2. Also, there may be at most 100 after the gift.', 'The same number of candies arrives again. Give away 6 candies. At most 100 candies may remain, and packing them in groups of 7 must leave 2 candies over.']],
 ['yp6a003',['Groups of 6 must leave 4. Also, the pool must hold at least 55 candies.', 'The combined pile must contain at least 55 candies. Making groups of 6 must leave 4 candies over.']],
 ['yp6a005',['Arrival must be 1 minute after a multiple of 4 minutes.', 'A chime sounds every 4 minutes, starting at departure. The ferry must arrive 1 minute after a chime.']],
 ['yp6a006',['The round-trip time must leave 2 on division by 6.', 'The total time in minutes, including the stop, must leave a remainder of 2 when divided by 6.']],
 ['yp6a008',['Score x in round one, twice as much in round two and 5 more than in round one in round three.', 'The scores are x points in the first round, twice the first score in the second round, and 5 points more than the first score in the third round.']],
 ['yp6a011',['Each pear basket holds 8 and each peach basket 5. Sets of 4 fruits must leave 1 extra.', 'Each basket of pears contains 8 pears and each basket of peaches contains 5 peaches. Grouping all the fruit in fours must leave 1 piece of fruit over.']],
 ['yp6a013',['Shop A charges 6 per item and takes 2 off the bill. Shop B charges 4 for delivery plus 5 per item.', 'Shop A charges 6 yuan per item and takes 2 yuan off the bill. Shop B charges 4 yuan for delivery plus 5 yuan per item.']],
 ['yp6a014',['A charges 9 each with the first one free. B charges 8 each and collects three quarters of its bill.', 'Shop A charges 9 yuan per item but gives the first item free. Shop B charges 8 yuan per item and collects three quarters of the total.']],
 ['yp6a015',['A sells x gift sets. Each set has two items at 4 each plus a wrapping charge of 1 per set. B sells x+2 items at 3 each.', 'Shop A sells x gift sets. Each set contains two items priced at 4 yuan each and carries a wrapping fee of 1 yuan per set. Shop B sells x+2 items at 3 yuan each.']],
 ['yp6l096',['For B, deduct 2 per complete group of four and add 1 if the total is odd.', 'For B, deduct 2 yuan for each complete group of four riders. Add 1 yuan if the number of riders is odd.']],
 ['yp6l092',['For B, deduct the distance between the group size and 7 in coins.', 'For B, the discount in yuan equals the absolute difference between the number of riders and 7.']],
 ['yp6l212',['the number has even digit sum','the sum of the digits is even']],
 ['yp6l220',['the number has square divisible by 9','the square of the number is divisible by 9']],
 ['yp6l252',['exactly one of the most expensive rope and the most expensive lamp is chosen','you must buy either the most expensive rope or the most expensive lamp, but not both']],
 ['yp6l297',['2 is also allowed, and 4 is allowed at multiples of 3.', 'You may also take 2 stones. You can take 4 only when the number of stones in the heap is a multiple of 3.']],
 ['yp6l307',['Any positive number up to one third of the heap rounded up is allowed, capped at 4.', 'Divide the heap size by 3 and round up to a whole number. You may take any positive whole number of stones up to that limit, with a maximum of 4.']],
 ['yp6l308',['Above 7 stones, 4 or 5 may also be taken, and otherwise 2 is also allowed.', 'If the heap has more than 7 stones, you may also take 4 or 5. Otherwise you may also take 2.']]
]);

function improveLaterEnglish(c,m){
 if(!c?.en || !m || m.group!=='young'||(m.grade!==5&&m.grade!==6))return c;
 const uid=m.aid||c.uid;
 if(!uid || (c.id&&m.id&&c.id!==m.id))return c;
 const specific=laterEnglishDetails.get(uid);
 const lab6=/^yp6l\d{3}$/.test(uid)?Number(uid.slice(-3)):0;
 const yuan=(lab6>=1&&lab6<=14)||(lab6>=85&&lab6<=98)||(lab6>=239&&lab6<=252)||/^yp6a01[345]$/.test(uid);
 const lab5=uid.startsWith('yp5-lab-');
 // If an ask and the end of the problem use the same question, update both.
 function english(s,field){
  if(typeof s!=='string')return s;
  if(specific)s=s.replaceAll(specific[0],specific[1]);
  const replacement=laterEnglishPhrases.get(s);
  if(replacement)return replacement;
  if(field==='text' && lab5){
   for(const [sentence,better] of laterEnglishPhrases){
    if(s.endsWith(sentence)){s=s.slice(0,-sentence.length)+better;break;}
   }
  }
  if(lab5){
    s=s.replaceAll('the number of digit pairs with a larger left digit, adjacent or not',
        'the number of pairs of positions (adjacent or not) in which the left digit is larger')
      .replaceAll('the number of winning runs, including isolated wins','the number of winning streaks (counting isolated wins as well)')
      .replaceAll('digit 2 from the left','the second digit from the left')
      .replaceAll('the number of runners whose ID matches their position','the number of runners whose IDs match their positions')
      .replaceAll('the number of position pairs with the larger digit on the left, adjacent or not','the number of pairs of positions (adjacent or not) in which the left digit is larger')
      .replaceAll('the sum of the two absolute gaps between neighboring digits','the sum of the absolute differences between consecutive digits')
      .replaceAll('the absolute gap between red plus yellow and blue','the absolute difference between the red and yellow scores combined and the blue score')
      .replaceAll('the minimum number of bags of capacity 8 needed','the minimum number of bags needed (at most 8 beads per bag)')
      .replaceAll('the number of unordered pairs of open seats with at least one between A and B','the number of unordered pairs of empty seats with at least one of the two seats strictly between A and B')
      .replaceAll('the count of common multiples with 6 from 1 through 120','the number of common multiples of the card number and 6 from 1 through 120')
      .replaceAll('the number of ways to choose a 1 followed anywhere later by a 0','the number of pairs of positions where a 1 comes before a 0')
      .replaceAll('the number of ways to choose a blue captain and a different blue deputy plus one red member','the number of ways to choose a blue captain, a different blue deputy and one red team member')
      .replaceAll('the greatest positive divisor smaller than the number','the greatest positive divisor strictly less than the card number')
      .replaceAll('A pair qualifies if this value leaves remainder ','A pair qualifies if this value leaves a remainder of ')
      .replace(/\bml\b/g,'mL')
      .replace(/At what position is the (first|second|last) selected card\? Count from 1\./g,
        'What was the original position of the $1 selected card? Count from 1 on the left.')
      .replace(/^For ([AB]) = (\d+), which choices of ([AB]) work\?$/,'Which values of $3 form a qualifying pair with $1 = $2?')
      .replace(/^In the listed order for ([AB]), how many choices of ([AB]) work for each\?$/,'For each of $1’s values in the given order, how many of $2’s choices make the pair qualify?')
      .replace(/^What is the amount paid in yuan for ([AB])\?$/,'How much does $1 pay in yuan?')
      .replace(/^What is the volume in millilitres for ([AB])\?$/,'How many millilitres of water are in jug $1 before the final step?')
      .replace(/^What is the number of stickers left for ([AB])\?$/,'How many stickers does $1 have left before the final step?')
      .replace(/^What is the hourly output in books for ([AB])\?$/,'How many books does team $1 bind in one hour?')
      .replace(/^What is the food mass in grams for ([AB])\?$/,'How many grams of food are in basket $1?')
      .replace(/^What is the reading time in minutes for ([AB])\?$/,'How many minutes does $1 spend reading?')
      .replace(/^What is the distance in metres for ([AB])\?$/,'How far does $1 cycle in metres?');
  }

  if(uid.startsWith('yp5n')){
    s=s.replace(/List at most (\d+) (.*?) per column, allowing one number’s entries to span more than one column\./g,
      'Record each item separately, with at most $1 $2 per column. You may split the entries for one number across columns.');
  }
  if(uid.startsWith('yp5c-')){
   s=s.replace('You may leave out a size.','You do not have to use every bag size.')
      .replace('Count only the numbers of bags of each size and ignore order.', 'Two packings are different only if they use different numbers of bags of some size. Ignore order.')
      .replace('A type may be absent if the rules permit.','You may use zero programs of a given length if the other rules allow it.')
      .replace('Ignore order and count each triple of program counts once.', 'Count only how many short, medium and long programs there are. Changing their order does not make a new plan.')
      .replace('Travel takes 3 minutes per gap.', 'Travel takes 3 minutes between consecutive stops.')
      .replace('Travel takes 6 minutes per gap plus 2 minutes per intermediate stop.', 'Travel takes 6 minutes between consecutive stops plus 2 minutes at each intermediate stop.')
      .replace('Travel takes 2 minutes per gap, plus 1 minute to board.', 'Travel takes 2 minutes between consecutive stops, plus 1 minute to board.')
      .replace('per group of 3 gaps completed after boarding, even when the group ends at the exit.', 'for every 3 stretches between stops that the rider completes, including a stretch ending at the exit stop.')
      .replace('the ride covers at least 5 gaps.', 'the ride covers at least 5 stretches between stops.')
      .replace('Fix the number of short programs, vary the opposite size and test whether the middle size fits the rest exactly.', 'Fix the number of short programs. Vary the number of long programs and check whether medium programs can fill the time left, allowing for pauses.')
      .replace('Fix the number of long programs, vary the opposite size and test whether the middle size fits the rest exactly.', 'Fix the number of long programs. Vary the number of short programs and check whether medium programs can fill the time left, allowing for pauses.')
      .replace('Fix the number of small bags, vary the opposite size and test whether the middle size fits the rest exactly.', 'Fix the number of small bags. Try different numbers of large bags and see whether the rolls left can fill whole medium bags.')
      .replace('Fix the number of large bags, vary the opposite size and test whether the middle size fits the rest exactly.', 'Fix the number of large bags. Try different numbers of small bags and see whether the rolls left can fill whole medium bags.');
  }
  if(uid.startsWith('yp6a')){
   s=s.replace('The surviving x values are 8, giving totals 58. There are 1 choices.', 'Only x = 8 works, giving a total of 58. There is 1 choice.')
      .replaceAll('amount collected in coins','revenue in yuan')
      .replace(/The x values reaching (\d+) are/g, 'The values of x that give at least $1 are')
      .replaceAll('The whole number x is from 2 to 13 inclusive.', 'The value of x is an integer from 2 through 13, inclusive.')
      .replaceAll('How far apart are the largest and smallest possible values of x?', 'What is the difference between the largest and smallest possible values of x?');
  }
  if(yuan){
   s=s.replace(/\bcoins?\b/g,'yuan')
      .replaceAll('For base fare x the bills are', 'If the base fare is x yuan, the bills are')
      .replace(/How much more would B pay at a base fare of (\d+)\?/, 'If the base fare were $1 yuan, how many more yuan would team B pay than team A?')
      .replace(/Try a fare of (\d+) and track the gap for each extra yuan/, 'Try a base fare of $1 yuan and track how the gap changes for each extra yuan')
      .replace(/Pass A costs (\d+) yuan plus (\d+) per person\. Pass B costs (\d+) yuan plus (\d+) per person, with one final adjustment in yuan\./,
         'Pass A costs $1 yuan plus $2 yuan per person. Pass B costs $3 yuan plus $4 yuan per person before the following adjustment.')
      .replace(/B saves at most (\d+), so it still costs at least (\d+) more\./,
         'The discount on B is at most $1 yuan, so B still costs at least $2 yuan more than A.')
      .replaceAll('B gets 6 off for every group size.', 'B gets a 6-yuan discount for every group size.')
      .replaceAll('1 ticket at 3 yuan above the base fare each','1 ticket at 3 yuan above the base fare')
      .replace(/1 ticket at (\d+) yuan (above|below) the base fare each/g, '1 ticket at $1 yuan $2 the base fare')
      .replace(/Rule out (\d+)-yuan ropes as impossible to complete\./, 'Assume that no valid purchase can include a $1-yuan rope.')
      .replace('Fix each rope price and spend the remaining budget on a lamp and bag.', 'Fix the rope price, then list lamp and bag pairs that fit the remaining budget.');
  }
  if(lab6){
   s=s.replaceAll('A mine cart carries a group of 4 to 10 people inclusive.', 'A mine cart carries a group of at least 4 and at most 10 people.')
      .replaceAll('Every round follows this sequence.', 'Apply these operations in order in every round.')
      .replace('Negative scores are allowed. Starting at x, console A applies ', 'Both intermediate and final readings may be negative. Starting at x, console A applies ')
      .replaceAll('All exits from the proposed losing sizes are ', 'The possible moves from the proposed losing positions are ')
      .replace(/^From 0 through (\d+), including 0, how many sizes are losing\?$/, 'How many heap sizes from 0 through $1 are losing positions for the player about to move? Include 0.')
      .replace('Select all true statements that together prove a winning strategy.', 'Select all true statements that together explain why the first player can force a win.')
      .replace('The heap strictly shrinks, so repeated returns to a losing size eventually leave 0 to the opponent.', 'The heap shrinks on every move. Repeatedly leaving a losing position eventually gives the opponent a heap of 0.')
      .replace('A player may also take half the heap rounded down.', 'You may also take half the stones, rounding down to a whole number.')
      .replace('Which statement completes the proof after the remaining instructions?', 'After the remaining instructions, which statement proves that the two final readings agree?')
      .replace('Set the increase at every step to ', 'Assume that the increase at every step is ')
      .replace('Trace any proposed route backward from the goal and select all correct deductions.', 'Trace a possible route backwards from the target floor. Select all correct deductions.')
      .replace(/In the remainder table, how many different inputs can give remainder (\d+) under at least one button\?/,
        (_,v)=>{const modulus=c.en.hint?.match(/on division by (\d+)/)?.[1];return (modulus?'Work with remainders on division by '+modulus+'. ':'')+'How many different input remainders can give an output remainder of '+v+' after one button press?'})
      .replace(/If a floor’s remainder differs from (\d+), so does every legal predecessor’s\./,
        'If a floor’s remainder is not $1, no floor that can reach it in one legal move has remainder $1.')
      .replaceAll('How many distinct remainders must be checked to cover all inputs?', ()=>{const divisor=c.en.text.match(/lights up for multiples of (\d+)/)?.[1];return 'When x is divided by '+(divisor||'the divisor on the shield')+', how many possible remainders must you check?'})
      .replace(/^Which digit comes one full round before (\d)\?$/, 'A complete round ends on $1. Which digit was showing just before that round began?')
      .replaceAll('The bells keep ringing even when recording is closed.', 'The bells keep ringing on schedule even while the station is closed.')
      .replaceAll('Find the first overlap, then repeat at the least common multiple', 'Find the first time both bells ring together. Use the least common multiple of their periods to find later times')
      .replaceAll('Ignoring opening times, how many minutes separate consecutive overlaps?', 'Ignoring the opening hours, how many minutes pass between consecutive times when the two bells ring together?')
      .replaceAll('Press exactly six times. After each press the following rule applies.', 'Press the buttons a total of six times. Follow this rule as you go.')
      .replace('How many A presses does the target require?', 'How many times must you press A to reach the specified final reading?')
      .replace('Some two different switches light all four when pressed once each.', 'There are two different buttons that light all four lamps when pressed once each.')
      .replace(/Only ([A-D]{2,3}) is lit\./g, 'Only the lamps in $1 are lit.')
      .replace(/Before the last ([PQRS]) press, require all of ([A-D]+) to be lit\./g,
        (_,key,set)=>'Assume that immediately before the last press of '+key+', '+(set.length===1?'lamp '+set+' must be lit.':'all the lamps in '+set+' must be lit.'))
      .replace(/Just before a final ([PQRS]) press only ([A-D]+) may be lit\./g,
        (_,key,set)=>'Immediately before the final press of '+key+', the set of lit lamps must be '+set+'.')
      .replace('It fails the second test.', 'It fails the divisibility test.')
      .replace('Each press toggles all listed lamps and leaves the others unchanged.', 'Each button switches its listed lamps from on to off or from off to on. All other lamps stay as they are.')
      .replace('Fix a from 1 to 7 in turn. Each row is linear or constant in b, so its endpoints give its range.', 'Let a take the values 1 through 7 in turn. In each row the reading is linear or constant in b, so b = 1 and b = 7 give the endpoints of its range.')
      .replace('Each pair of red crates earns 4 bonus points.', 'Group the red crates into pairs. Each pair earns 4 bonus points.')
      .replace('Each group of three blue crates earns 6 bonus points.', 'Divide the blue crates into groups of three. Each group earns 6 bonus points.')
      .replace('a whole digit b = ', 'a valid units digit b = ');
  }
  return s;
 }
 const e=c.en;
 for(const key of ['text','hint','topic','derivation'])if(typeof e[key]==='string')e[key]=english(e[key],key);
 for(const r of e.routes||[]){
   if(typeof r.title==='string')r.title=english(r.title,'title');
   for(const step of r.steps||[]){
    for(const key of ['ask','why','setup'])if(typeof step[key]==='string')step[key]=english(step[key],key);
    if(Array.isArray(step.options))for(let i=0;i<step.options.length;i++){
     if(/[A-Za-z]/.test(step.options[i]))step.options[i]=english(step.options[i],'option');
    }
   }
 }
 for(const s of [...(c.open?.valid||[]),...(c.open?.dead||[])]){
  if(typeof s.en==='string')s.en=english(s.en,'opening');
  if(typeof s.why?.en==='string')s.why.en=english(s.why.en,'blocked');
 }
 return c;
}

