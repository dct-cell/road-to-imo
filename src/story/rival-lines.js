// 对手考完说的话。每种情况几句，按比赛种子轮着用。[中,英]
const RIVAL_LINES={
 up:[
  ['这次你高。最后那道题，你是怎么想到的？','You got me this time. How did you see that last one?'],
  ['行，算你赢。下次我坐你前面。','Fine, you win. Next time I’m sitting in front of you.'],
  ['我回去就把错的那道重做一遍，你等着。','I’m redoing the one I missed tonight. Just you wait.'],
  ['你什么时候偷偷练的？','When did you find time to practise all that?'],
  ['我还以为这次稳了。','And I thought I had this one.']],
 down:[
  ['这次我高一点。走，我请你喝汽水。','I’m ahead this time. Come on, the soda’s on me.'],
  ['终于赢你一次，我要记下来。','Finally beat you. I’m writing this down.'],
  ['你那道题就差最后一步，可惜了。','You were one step away on that problem. What a shame.'],
  ['别看我，我也是蒙对了一道。','Don’t look at me like that. One of mine was a lucky guess.'],
  ['下次你肯定追回来，我得再练练。','You’ll catch up next time, so I’d better keep at it.']],
 tie:[
  ['一分不差？你是不是抄我的。','Exactly the same? Were you copying me?'],
  ['平了。加赛一道，现在就来。','A tie. One more problem, right now.'],
  ['连丢分的地方都一样，真没意思。','We even lost marks in the same place. Boring.']],
 youOnly:[
  ['我这届到这儿了。你替我往下考。','This is as far as I go this year. Keep going for both of us.'],
  ['差一点点。没事，我给你当陪练。','So close. Never mind, I’ll be your sparring partner.'],
  ['我的笔记都给你，别弄丢了。','Take all my notes. Don’t lose them.']],
 rivalOnly:[
  ['你明年再来，我把这次的题都记下来讲给你。','Come back next year. I’ll remember every problem and tell you.'],
  ['少了你，考场上都没人跟我对答案。','Without you there’s nobody to check answers with.'],
  ['先别收拾书包，陪我把下一轮练完？','Don’t pack up yet. Help me train for the next round?']],
 bothOut:[
  ['都没过。今天不做题了，去打球。','Neither of us made it. No maths today. Let’s go play ball.'],
  ['明年一起再来。谁先放弃谁请客。','Next year, together. Whoever gives up first buys lunch.'],
  ['我数了一下，咱俩加起来正好过线。','I did the sum. Together we’d just make the cut.']],
 team:[
  ['两个名字都在上面。你看，挨着的。','Both our names are up there. Look, right next to each other.'],
  ['从同桌坐到国家队，这话我能吹一辈子。','From sharing a desk to sharing a team. I’ll be telling this one forever.']],
 imo:[
  ['考完了。不管几分，咱俩先去海边走走。','It’s over. Whatever the score, let’s go and see the sea.'],
  ['六道题，你第一眼看的是哪道？我也是。','Six problems. Which one did you read first? Me too.'],
  ['回去以后，还当同桌。','When we get home, we’re still sharing a desk.']]
};
