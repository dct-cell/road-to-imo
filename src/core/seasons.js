// The campus is the player's home town. Months come from the game calendar,
// never the computer clock. The snapshots below are fictional school days.
const Seasons=(()=>{
  const keys=['spring','summer','autumn','winter'];
  const south=new Set(['BRA','ZAF','AUS','NZL']);
  // Standalone preview only. season.js owns the calendar in both games.
  const starts={CHN:9,HKG:9,JPN:4,KOR:3,SGP:1,IND:4,IRN:9,RUS:9,VNM:9,ZAF:1,
    GBR:9,FRA:9,FIN:8,IRL:9,ROU:9,USA:8,CAN:9,BRA:2,AUS:1,NZL:2};
  const monthOK=m=>Number.isInteger(m)&&m>0&&m<=12;
  function monthOf(p,id){
    const start=typeof schoolStartMonth==='function'?schoolStartMonth(id):starts[id];
    const at=t=>(start+t-2)%12+1;
    const agenda=p.agenda||[], next=agenda[p.pos];
    const active=p.phase==='exam'||p.phase==='report'?p.ex?.event:p.phase==='event'?next:null;
    if(active&&!active.drill){
      if(monthOK(active.m))return active.m;
      if(active.when>0||active.at>0)return at(active.when||active.at);
    }
    // Each term occupies three months. Spending a training slot advances
    // the scene by a month, but never past a pending event or before the
    // event just completed. An old cycle may spill into a new grade.
    const grade=p.grade||1,term=p.term||1;
    const first=(grade-1)*12+(term-1)*3+1;
    let last;
    for(let i=Math.min(p.pos||0,agenda.length)-1;i>=0;i--){
      const e=agenda[i];
      if(e.status&&e.status!=='notInvited'&&e.status!=='skipped'){last=e;break}
    }
    if(p.phase==='end'&&p.cup&&monthOK(last?.m))return last.m;
    const used=p.phase==='year'||p.phase==='end'?2:p.left===0?2:p.left===1?1:0;
    const stop=next?.when>=first?next.when:first+2;
    const date=Math.max(first,last?.when||first,Math.min(first+used,stop));
    return at(date);
  }
  // Cold-weather coat months, short-sleeve months. Unlisted months use layers.
  const clothes={
    winter:[[11,12,1,2,3],[6,7,8]],
    boreal:[[10,11,12,1,2,3,4],[7,8]],
    north:[[11,12,1,2],[6,7,8,9]],
    upland:[[],[6,7,8]],
    hill:[[11,12,1,2,3],[]],
    mild:[[12,1,2],[5,6,7,8,9]],
    valley:[[12,1,2],[6,7,8,9]],
    cloud:[[12,1,2],[7,8]],
    coast:[[],[4,5,6,7,8,9,10]],
    warm:[[],[3,4,5,6,7,8,9,10,11]],
    equator:[[],[1,2,3,4,5,6,7,8,9,10,11,12]],
    delhi:[[12,1],[3,4,5,6,7,8,9,10]],
    west:[[12,1,2],[7,8]],
    southern:[[6,7,8],[12,1,2]],
    breeze:[[6,7,8],[1,2]],
    cape:[[],[12,1,2,3]]
  };
  const weather={
    sprout:['新芽初绽','First buds',''],
    blossom:['花开时节','In bloom',''],
    petal:['落花随风','Petals in the breeze','wind'],
    breeze:['微风','A light breeze','wind'],
    gale:['风起了','Gusty winds','wind'],
    cool:['凉风','A cool breeze','wind'],
    mist:['薄雾','Morning mist',''],
    cloud:['多云','Cloudy skies',''],
    thaw:['融雪','Snowmelt',''],
    sun:['晴暖','Warm sunshine','sun'],
    bright:['艳阳高照','Bright sunshine','sun'],
    heat:['暑气正浓','Summer heat','sun'],
    shade:['浓荫','Deep shade','sun'],
    blue:['晴空','Clear skies','sun'],
    long:['长日晴光','Long days','sun'],
    wet:['细雨','Light rain','rain'],
    rain:['阵雨','Showers','rain'],
    storm:['雷阵雨','Thundershowers','rain'],
    after:['雨后','After the rain','rain'],
    leaves:['金黄的树叶','Golden leaves',''],
    red:['秋叶渐红','Turning red',''],
    leafwind:['落叶纷飞','Falling leaves','wind'],
    frost:['薄霜','A touch of frost',''],
    cold:['晴冷','Cold and clear',''],
    chilly:['阴冷','Cold and overcast',''],
    snow:['飘雪','Snowfall','snow'],
    snowfield:['雪后初晴','Sun after snow','snow'],
    short:['昼短夜长','Short days',''],
    sea:['海风','Sea breeze','wind']
  };

  // Every town has its own four bilingual vignettes, ordered by *local*
  // season. In the tropics the artwork follows rain and light, not leaf fall.
  const towns={
    HKG:["harbor","coast",
      ["mist","荃湾山腰还挂着雾，巴士拐个弯就到了学校。","Mist clings to the hills of Tsuen Wan. One more turn and the bus is at school."],
      ["storm","雨敲着有盖行人路的顶棚，你收了伞快步穿过。","Rain drums on the covered walkway. You fold your umbrella and hurry across."],
      ["blue","从课室窗边望去，海面上拖着一道道白色船迹。","From the classroom window you can see white wakes trailing across the harbour."],
      ["cool","冷风从海旁吹来，等小巴时你扣上了外套。","A cool wind comes off the waterfront. You button up while waiting for the minibus."]
    ],
    JPN:["east","valley",
      ["petal","横滨的樱花飘过球场，一瓣落进了换鞋柜。","Cherry petals drift across the field in Yokohama. One lands in your shoe locker."],
      ["heat","球场上传来清脆的击球声，树上的蝉又叫了起来。","You hear the crack of a bat on the field. The cicadas start up again."],
      ["red","社团活动结束时，斜阳把枫叶照得通红。","When the club meeting ends, the low sun lights up the red maple leaves."],
      ["sea","横滨港吹来的风有点凉，你把手缩进外套口袋。","A cold breeze blows in from Yokohama Bay. You tuck your hands into your pockets."]
    ],
    KOR:["east","north",
      ["blossom","大田的溪岸开满了花，自行车道上飘着淡淡的香气。","You catch the scent of blossoms on the cycle path by a stream in Daejeon."],
      ["rain","放学时又下雨了，鞋柜旁排满一把把长伞。","Rain starts again after school. Long umbrellas line the shoe lockers."],
      ["leaves","银杏叶落在操场白线上，同学拿扫帚画了个圈。","Ginkgo leaves cover the lines on the field. A classmate sweeps them into a circle."],
      ["frost","大田的早晨结了霜，走到教室时口罩里全是热气。","It’s frosty in Daejeon. By the time you get to class, your mask is warm and damp."]
    ],
    SGP:["tropic","equator",
      ["storm","午后雷声一响，大家把球抱回有盖走廊。","At the first clap of thunder, you pick up the ball and run for the covered walkway."],
      ["shade","雨树投下好大一片树荫，放学时刚好遮住巴士站。","By the time school lets out, the rain tree shades the whole bus stop."],
      ["rain","阵雨来得急，你沿着有盖走道绕到食堂。","A sudden shower sends you along the covered walkway to the canteen."],
      ["wet","细雨沿着雨棚边缘落下，走到课室时鞋面还是干的。","Rain slides off the linkway roof. Your shoes are still dry when you reach class."]
    ],
    IND:["dry","delhi",
      ["bright","新德里早上的太阳已经很亮，你把水壶又灌了一遍。","The morning sun is already bright in New Delhi. You top up your water bottle."],
      ["rain","阵雨打湿了校门口的泥土，风里有一股清新的气味。","A shower darkens the ground by the school gate. The air smells of wet earth."],
      ["blue","天空放晴，校车转弯时一道亮光掠过你的笔记。","The sky clears. Sunlight sweeps across your notes as the school bus turns."],
      ["mist","清早有雾，你先听到校车的喇叭才看见车灯。","In the morning mist, you hear the school bus before you see its headlights."]
    ],
    IRN:["dry","north",
      ["sprout","德黑兰路旁的梧桐抽了新叶，小水渠又响了起来。","New leaves appear on Tehran’s plane trees. Water runs in the roadside channels."],
      ["bright","石墙被太阳晒得发白，大家贴着阴影走进校门。","Sunlight whitens the stone wall. You follow its strip of shade into school."],
      ["leafwind","山风沿街吹来，落叶在台阶下打了几个转。","A mountain breeze sends leaves spinning at the foot of the steps."],
      ["cold","晨光照到厄尔布尔士山的雪顶，校院里还背着阴。","Sunlight reaches the snowy Alborz peaks while the schoolyard is still in shade."]
    ],
    RUS:["snow","boreal",
      ["thaw","喀山的雪开始融了，午休时窗沿下滴滴答答。","The thaw reaches Kazan. You hear water dripping from the sill at lunch."],
      ["long","伏尔加河边天黑得晚，放学后还能多走一站。","It stays light late by the Volga. You walk an extra stop after school."],
      ["leaves","白桦叶铺满小径，踩上去发出细碎的响声。","Birch leaves rustle under your shoes on the path to school."],
      ["snow","走进门厅，你先把帽子上的雪拍干净。","In the school entrance hall, you brush fresh snow off your hat."]
    ],
    VNM:["tropic","coast",
      ["wet","河内飘着细雨，你把湿雨衣翻过来挂在车棚里。","Drizzle falls in Hanoi. You hang your raincoat inside out by the bikes."],
      ["heat","凤凰木红了，蝉声大得要凑近才能听清同学讲话。","The flame trees bloom red. You lean closer to hear a friend over the cicadas."],
      ["breeze","湖面吹来一阵凉风，路旁早餐摊的蒸汽散开了。","A breeze off the lake scatters steam from a breakfast stall on your way to school."],
      ["cloud","河内天阴，骑车来上课的同学都多穿了一件外套。","Hanoi is overcast. The students who cycle to school are wearing jackets today."]
    ],
    GBR:["stone","west",
      ["wet","曼彻斯特飘着小雨，红砖墙脚冒出一丛水仙。","It’s drizzling in Manchester. Daffodils open at the foot of a red brick wall."],
      ["sun","阳光终于落在草坪上，午餐时大家都往外跑。","Sunlight reaches the lawn. Everyone heads outside with their lunch."],
      ["after","湿树叶粘在鞋底，走进礼堂前你在垫子上蹭了蹭。","Wet leaves stick to your soles. You wipe them off before assembly."],
      ["short","放学时路灯已经亮了，双层巴士的玻璃蒙着雾。","The streetlights are on after school. The double-decker windows have misted over."]
    ],
    FRA:["stone","valley",
      ["blossom","里昂河岸的树开花了，电车铃响过两次你才上车。","Trees blossom along the river in Lyon. The tram bell rings twice before you board."],
      ["sun","午后的石墙晒得暖烘烘，靠墙坐着正好翻笔记。","The stone wall is still warm from the afternoon sun. You lean against it to read."],
      ["leafwind","罗讷河吹来的风把落叶一路送到校门前。","Wind off the Rhône blows leaves all the way to the school gate."],
      ["mist","河雾漫过桥面，上课前才从教室看到对岸。","Mist covers the bridge. The far bank comes into view just before class."]
    ],
    FIN:["snow","boreal",
      ["thaw","图尔库的雪水流进石缝，车轮下的砂砾沙沙响。","Meltwater fills the cracks in Turku’s pavement. Grit crunches under your wheels."],
      ["long","奥拉河边天光还亮着，你把书翻到下一页。","It’s still light by the Aura River. You turn to the next page."],
      ["leaves","图尔库河岸一片金黄，车筐里落满了小小的桦叶。","Turku’s riverbank turns gold. Tiny birch leaves collect in your bike basket."],
      ["short","到校时天还没亮，书包上的反光片在车灯里一闪。","It’s still dark when you get to school. The reflector on your bag catches the headlights."]
    ],
    IRL:["stone","west",
      ["rain","戈尔韦一阵雨过去，石墙边的小草亮得晃眼。","A shower passes over Galway. The grass by the stone wall shines in the sun."],
      ["long","放学后海湾还亮着，球场边的影子慢慢拉长。","The bay is bright after school. Shadows stretch slowly across the pitch."],
      ["sea","从海湾吹来的风翻起帽兜，走到校门才拉得下来。","The wind off the bay flips up your hood. You pull it down at the gate."],
      ["wet","斜雨越过石墙，你把书塞进外套里跑过院子。","Rain slants over the stone wall. You tuck your book inside your coat and run."]
    ],
    ROU:["stone","north",
      ["sprout","克卢日的树刚发芽，老城的钟声穿过校院。","Trees bud in Cluj. Bells from the old town carry across the schoolyard."],
      ["sun","午后阳光爬上石台阶，你坐在最后一级对答案。","Afternoon sun warms the stone steps. You sit on the top step to compare answers."],
      ["leafwind","河边落叶追着电车跑，同桌在下一站朝你招手。","Leaves chase the tram along the river. A classmate waves from the next stop."],
      ["frost","早晨的石板路结了一层霜，大家贴着墙慢慢走。","Frost covers the paving stones. Everyone walks slowly beside the wall."]
    ],
    LA:["harbor","coast",
      ["breeze","校园里的蓝花楹开了。你从车筐里拣出一朵，夹进讲义。","Jacarandas are blooming on campus. You press a blossom from your bike basket in your notes."],
      ["shade","太平洋的风掀起了草稿纸，你把水瓶压在纸角。","A Pacific breeze ruffles your notes. You set your bottle on one corner."],
      ["blue","从操场看过去，洛杉矶市中心的高楼在夕阳里发亮。","From the field, you can see downtown Los Angeles glowing in the sunset."],
      ["cool","下过一场冬雨，远处的圣盖博山清晰了许多。","After a winter shower the San Gabriel Mountains come into sharp focus."]
    ],
    USA:["field","winter",
      ["breeze","芝加哥湖风一起，你赶紧把活页纸扣进夹子里。","A gust off Lake Michigan catches your papers. You snap them into your binder."],
      ["shade","球场边的树荫里有张空长椅，正好够两个人坐。","A bench in the shade by the ball field has just enough room for two."],
      ["red","枫叶红了，放学铃刚响，校车就排满了路边。","The maples turn red. By the last bell, school buses line the curb."],
      ["snow","密歇根湖方向吹来一阵雪，你把围巾拉过鼻尖。","Snow blows in from Lake Michigan. You pull your scarf over your nose."]
    ],
    CAN:["field","boreal",
      ["thaw","渥太华的雪堆化成小水洼，你沿着路沿跳过去。","As Ottawa’s snowbanks melt, you hop over puddles along the curb."],
      ["long","运河边天黑得晚，骑车回去还有大把日光。","There’s daylight to spare on the ride home beside the canal."],
      ["red","校门前的枫树红了，你和同学比谁捡的叶子大。","The maple by the school gate turns red. You race your friends to find the biggest leaf."],
      ["snowfield","新雪把操场盖平了，早到的同学踩出一排脚印。","Snow smooths over the field. The first students leave a line of footprints."]
    ],
    BRA:["south","southern",
      ["blossom","库里蒂巴的风铃木开了，你拂去站台长椅上的花瓣。","At your bus stop in Curitiba, you brush fallen petals off the bench."],
      ["rain","午后阵雨敲着站台顶，你把练习本往书包里塞了塞。","Rain drums on the bus shelter. You push your exercise book deeper into your bag."],
      ["cool","一阵凉风吹过南洋杉，放学路上你把袖子放了下来。","A cool breeze stirs the Paraná pines. You roll your sleeves down on the way home."],
      ["mist","晨雾里站台亮着灯。上课铃响时，你的手还凉着。","Lights glow at the bus stop in the mist. Your fingers are still cold when class starts."]
    ],
    ZAF:["south","cape",
      ["breeze","桌山顶上的云散了，球场上的同学指给你看。","The clouds lift off Table Mountain. A friend on the field points up at the summit."],
      ["bright","开普敦阳光刺眼，你沿着看台的阴影走去教室。","The Cape Town sun is fierce. You walk to class in the shade of the stands."],
      ["cool","海湾吹来的风凉了，球场角旗随风飘动。","A cool breeze comes in off the bay. The corner flags flutter on the pitch."],
      ["rain","冬雨打在连廊顶上，你沿着廊道快步去上课。","Winter rain drums on the roof of the covered walkway as you hurry to class."]
    ],
    AUS:["south","southern",
      ["breeze","墨尔本的风把花瓣吹进电车，一瓣落在你的鞋带上。","A gust blows petals through the tram doors in Melbourne. One lands on your shoelace."],
      ["bright","学校的椭圆球场晒得发亮，你在饮水台灌满水壶。","The sun beats down on the school oval. You fill your bottle at the drinking fountain."],
      ["leafwind","电车铃响了，黄叶在最后一节车厢后面打转。","A tram bell rings. Yellow leaves swirl behind the last carriage."],
      ["after","墨尔本阵雨刚停，球场的水洼里映着球门柱。","A shower passes over Melbourne. A puddle on the oval reflects the goalposts."]
    ],
    NZL:["south","breeze",
      ["gale","惠灵顿的风扯着书包，上坡时你攥紧了背带。","A Wellington gust tugs at your schoolbag. You grip the strap on the climb to school."],
      ["sea","海风越过球场，吹起了山坡上教室里的一页纸。","A sea breeze crosses the field and lifts a page in the classroom up the hill."],
      ["cool","放学时港湾吹来凉风，你从书包底翻出外套。","A cool wind comes off the harbour. You dig your jacket out of your bag."],
      ["rain","雨斜着打上坡道，到了教室门口你才放下帽兜。","Rain blows sideways up the hill. You keep your hood up until you reach the classroom."]
    ],
    北京:["plain","north",
      ["breeze","春风吹过胡同口，你把练习册竖起来挡柳絮。","You hold up your workbook to shield your face from the willow fluff in the lane."],
      ["shade","槐树下的石凳还凉，正好摊开两本草稿。","The stone bench under the tree is cool. There’s room for two open notebooks."],
      ["leaves","银杏叶落在车筐里，骑到校门口还剩两片。","Two golden ginkgo leaves are still in your bike basket when you reach school."],
      ["gale","拐过红墙，背风处有同学跺着脚等你。","A friend waits behind a red wall, stamping their feet to keep warm."]
    ],
    天津:["plain","north",
      ["sprout","海河边的柳树冒了芽，桥上响起一串车铃。","Willows bud along the Haihe. Bicycle bells ring across the bridge."],
      ["heat","煎饼摊前热气直冒，你拎着早饭往树荫里钻。","Steam rises from the breakfast stall. You take your hot pancake into the shade."],
      ["cool","河风翻动练习册，同桌递来一个长尾夹。","A river breeze turns the pages. Your classmate hands you a binder clip."],
      ["frost","桥栏上有一层薄霜，你把手缩回袖口。","Frost dusts the bridge rail. You tuck your hands back into your sleeves."]
    ],
    Hengshui:["plain","north",
      ["breeze","衡水的风卷起杨絮，一团挂在了书包扣上。","A tuft of poplar fluff catches on your schoolbag in the Hengshui wind."],
      ["heat","衡水湖的荷花开了，大家约好周末戴草帽去看。","The lotus is out on Hengshui Lake. You all plan to go this weekend, straw hats and all."],
      ["blue","天很高，一群候鸟朝衡水湖那边飞去。","High in the clear sky, a flock of migrating birds heads for Hengshui Lake."],
      ["cold","校门外的烤红薯冒着白气，你停下来暖手。","You warm your hands over the steaming sweet potatoes by the school gate."]
    ],
    河北:["plain","north",
      ["breeze","石家庄的风卷起杨絮，一团挂在了书包扣上。","A tuft of poplar fluff catches on your schoolbag in the Shijiazhuang wind."],
      ["bright","操场晒得发亮，大家顺着教学楼的影子走。","The playground shimmers. Everyone walks in the shadow of the school building."],
      ["blue","今天看得见西边的太行山，同桌指给你看。","Your classmate points out the Taihang Mountains, clear to the west today."],
      ["cold","校门外的烤红薯冒着白气，你停下来暖手。","You warm your hands over the steaming sweet potatoes by the school gate."]
    ],
    山西:["plain","north",
      ["breeze","从汾河边走过来，风把校服衣领吹得直打脸。","As you walk up from the Fen River, the wind flaps your collar against your cheek."],
      ["rain","阵雨敲在车棚顶上，最后一道题讲得格外大声。","Rain drums on the bike shelter. You raise your voice to explain the last problem."],
      ["leaves","汾河岸边的杨树黄了，叶影铺满上学的路。","Yellow poplars line the Fen River. Their shadows stretch across your route to school."],
      ["cold","太原早晨的阳光照进窗子，玻璃摸着还冰凉。","Morning sun streams into the classroom in Taiyuan. The glass is still icy."]
    ],
    山东:["plain","north",
      ["sprout","济南的泉水边柳尖刚绿，校门口已停满自行车。","Willows by the Jinan springs turn green. The school bike racks are full."],
      ["heat","蝉叫得响，大家把桌子挪到了吊扇底下。","Cicadas buzz outside as you slide your desks under the ceiling fan."],
      ["blue","从走廊尽头看过去，千佛山的轮廓格外清楚。","From the end of the hall you can see every ridge of Qianfo Mountain."],
      ["frost","车座上结了一层白霜，你掏出纸巾擦了两遍。","It takes two wipes with a tissue to clear the frost from your bike seat."]
    ],
    河南:["plain","north",
      ["sprout","郑州路边的梧桐抽了芽，嫩叶还没手心大。","On the way to school in Zhengzhou, you spot plane tree leaves smaller than your palm."],
      ["shade","一排梧桐把人行道遮得严严实实，脚步都慢了。","You slow down in the deep shade of the plane trees on the way to school."],
      ["leafwind","风把一片大叶子吹上讲台，正好盖住半张试卷。","A leaf blows onto the teacher’s desk and covers half a test paper."],
      ["cold","胡辣汤的辣味还留在嘴里，铃声已经响了。","You can still taste the pepper in your breakfast soup as the bell rings."]
    ],
    陕西:["plain","north",
      ["petal","城墙根的花落了一地，车轮碾出两道细印。","Bike tires trace narrow lines through the petals beneath the city wall."],
      ["bright","西安午后的阳光太晃眼，你给黑板拉上半扇帘。","The glare in Xi’an this afternoon makes you draw the curtain beside the board."],
      ["leaves","同桌在银杏叶上写了题号，夹进你那一页。","Your classmate writes a problem number on a ginkgo leaf and marks your page."],
      ["frost","南边的秦岭泛着白，操场上能看见自己的呼气。","The Qinling peaks are white to the south. You can see your breath on the track."]
    ],
    辽宁:["snow","winter",
      ["thaw","沈阳的积雪化开了，车棚边滴答响了一早晨。","Melting snow in Shenyang drips from the bike shelter all morning."],
      ["shade","树下有块阴凉地，够两个人蹲着用树枝画图。","There’s room in the shade for two of you to draw figures with a twig."],
      ["leafwind","北风把黄叶吹过操场，一直追到教室门口。","A north wind chases yellow leaves across the yard to the classroom door."],
      ["snow","第一节课前，你先在门外跺掉了鞋底的雪。","Before the first lesson, you stamp the snow off your shoes at the door."]
    ],
    吉林:["snow","winter",
      ["thaw","长春的屋檐下挂着冰柱，午休时短了一截。","By lunchtime in Changchun, the icicles on the eaves have shrunk."],
      ["long","放学后天还亮着，操场边的跳绳声一阵接一阵。","It’s still light after school. Skipping ropes slap the ground by the track."],
      ["leaves","白桦叶黄了，你捡了一片最小的当书签。","The birches have turned gold. You save the smallest leaf for a bookmark."],
      ["snowfield","雪地反光刺眼，走进楼里才看清值日表。","After the glare of the snow, it takes a moment to read the duty roster."]
    ],
    黑龙江:["snow","boreal",
      ["thaw","哈尔滨路边的雪堆瘦了一圈，你跳过一条水沟。","As the snowbanks in Harbin melt, you hop over a trickle of water."],
      ["long","松花江边还亮着，晚饭后也能看清本上的小字。","By the Songhua River, it’s light enough after dinner to read your tiniest notes."],
      ["cool","江风钻进袖子，你和同学换到向阳的台阶上。","Wind off the river slips up your sleeves. You move to the sunny steps."],
      ["snow","新雪踩起来咯吱响，进教室时睫毛上还挂着霜。","Fresh snow squeaks underfoot. There’s still frost on your lashes as you reach class."]
    ],
    新疆:["snow","winter",
      ["thaw","乌鲁木齐的路边开始化雪，远处的山头还是白的。","Snow melts along the street in Ürümqi. The distant peaks are still white."],
      ["long","晚饭后天色还亮，窗边的演算纸不必开灯也能看。","Even after dinner, there’s enough light by the window to read your calculations."],
      ["leaves","校门外的白杨黄了，树影又细又长。","The poplars by the gate turn gold and cast long, narrow shadows."],
      ["snowfield","天山在雪后格外清楚，大家挤到窗前看。","The Tianshan peaks stand out after the snow. Everyone crowds to the window."]
    ],
    内蒙古:["dry","winter",
      ["gale","呼和浩特起了风，进校门先拍拍书包上的尘土。","The wind picks up in Hohhot. You brush dust off your bag at the gate."],
      ["blue","大青山上飘过一朵云，操场上很快凉快了一会儿。","A cloud crosses the Daqing Mountains and briefly cools the playground."],
      ["cool","清早的风吹得旗绳直响，长袖今天穿对了。","The flag rope taps in the morning wind. Long sleeves were a good call."],
      ["cold","一进教室眼镜就白了，同桌帮你接过作业本。","Your glasses fog up as you walk in. A classmate takes the pile of books from you."]
    ],
    甘肃:["dry","winter",
      ["breeze","黄河边的柳枝动了动，早班车沿着河谷开进城。","Willow branches stir by the Yellow River as the bus follows the valley to town."],
      ["sun","午休时阳光落在窗台，水杯映出一小圈亮光。","Sunlight through your water bottle casts a bright ring on the windowsill."],
      ["blue","兰州两侧的山脊都看得清，河风里有面汤的香气。","You can see both ridges above Lanzhou. The river breeze smells of noodle broth."],
      ["frost","兰州的清晨结了霜，热牛奶把书包侧袋捂暖了。","It’s frosty in Lanzhou. A carton of warm milk heats the side pocket of your bag."]
    ],
    宁夏:["dry","winter",
      ["breeze","银川渠边的柳条发绿，你把吹歪的车铃拨正。","Willows turn green along the canal in Yinchuan. You straighten your bike bell."],
      ["bright","太阳照得操场发白，大家挤在看台底下对答案。","The glare makes you squint. You compare answers in the shade under the stands."],
      ["leaves","渠边的杨叶一片金黄，远处露出贺兰山的山脊。","Beyond golden poplars by the canal, you can see the Helan Mountains."],
      ["cold","校门边背阴的雪还没化，拐弯时你放慢了脚步。","Snow lingers in the shade by the school gate. You slow down at the corner."]
    ],
    西藏:["plateau","hill",
      ["blue","拉萨的杨树刚冒新芽，阳光把本子照得有些晃眼。","Poplars bud in Lhasa. The glare on your notebook makes you squint."],
      ["after","一夜雨后，拉萨河谷的山影清楚得像刚描过。","After overnight rain the hills along the Lhasa River look freshly outlined."],
      ["leaves","金黄的杨树衬着蓝天，你在窗边削好两支铅笔。","Poplars glow gold against a blue sky as you sharpen two pencils by the window."],
      ["cold","窗外山头覆着白雪，朝阳那排课桌已经晒暖了。","Snow caps the ridge. The row of desks facing the sun is already warm."]
    ],
    青海:["plateau","hill",
      ["gale","西宁的风卷起半张草稿，你用文具盒压住纸角。","A gust in Xining lifts your notes. You pin one corner with a pencil case."],
      ["sun","高原午后的阳光很暖，走到树下又想添件衣服。","The highland sun feels warm. One step into the shade and you reach for your jacket."],
      ["leaves","湟水边的树叶黄了，早班车的玻璃上蒙着一层雾。","The leaves by the Huangshui turn yellow. The morning bus windows mist over."],
      ["frost","台阶上结了薄霜，值日生正把大家领到向阳的一侧。","Frost coats the steps. A classmate waves everyone over to the sunny side."]
    ],
    上海:["river","mild",
      ["wet","梧桐树下飘着细雨，你把伞挂在教室后门。","Rain filters through the plane trees. You hang your umbrella by the back door."],
      ["heat","黄浦江上传来一声汽笛，电扇吹得练习卷直响。","A horn sounds on the Huangpu. The fan sets your worksheets fluttering."],
      ["leaves","弄堂口的梧桐黄了，书包里多了一袋热栗子。","Plane trees turn gold by the lane. A bag of hot chestnuts warms your schoolbag."],
      ["chilly","冷空气从窗缝钻进来，同桌拿旧报纸卷了个纸条。","A draft slips through the window. Your classmate rolls up newspaper to stop it."]
    ],
    Xuzhou:["plain","north",
      ["petal","云龙湖边的杏花开了，一片花瓣落进你的车筐。","Apricot trees bloom by Yunlong Lake. A petal drops into your bike basket."],
      ["shade","故黄河边的柳树遮住半条路，你推着车贴着树影走。","Willows shade half the path by the old Yellow River. You walk your bike along the edge."],
      ["leaves","云龙山的树叶黄了，同桌送你一片夹在书里。","The leaves turn gold on Yunlong Hill. Your classmate gives you one to press in a book."],
      ["cold","徐州的早点摊冒着热气，你捧着一碗热汤暖手。","Steam rises from the breakfast stalls in Xuzhou. You warm your hands on a bowl of soup."]
    ],
    江苏:["river","mild",
      ["petal","南京的花瓣落了一车筐，你留了一片夹在书里。","Petals fill your bike basket in Nanjing. You tuck one in a book."],
      ["storm","一阵雷雨过去，梧桐叶上的水还在往车棚上滴。","After the storm, water drips from the plane trees onto the bike shelter."],
      ["leafwind","车铃响过，梧桐叶打了个转，飘到车轮边。","A bike bell rings. A leaf from a plane tree spins down beside your wheel."],
      ["cold","紫金山方向透出一点阳光，你往窗边挪了半个座位。","Sunlight breaks over Purple Mountain. You edge your chair closer to the window."]
    ],
    Wenzhou:["river","mild",
      ["wet","温州的细雨沾湿了车座，你借了一张纸巾。","Drizzle wets your bike seat in Wenzhou. You borrow a tissue."],
      ["shade","河边的榕树撑开一片阴凉，放学路上全是蝉声。","Banyans shade the riverside. Cicadas sing all the way home."],
      ["blue","瓯江上的雾散了，从窗边看得见江心屿的两座塔。","The mist lifts off the Ou River. From the window you can see the twin pagodas on Jiangxin Island."],
      ["cool","早餐铺的糯米饭冒着热气，你捧着它往教室走。","Steam rises from the sticky rice at the breakfast shop. You carry yours to class."]
    ],
    浙江:["river","mild",
      ["wet","杭州的细雨沾湿了车座，你借了一张纸巾。","Drizzle wets your bike seat in Hangzhou. You borrow a tissue."],
      ["shade","池塘里的荷叶挨得密密的，放学路上全是蝉声。","Lotus leaves fill the pond. Cicadas sing all the way home."],
      ["sun","桂花香飘进教室，值日生舍不得把窗户关上。","The scent of osmanthus fills the room. The student on duty leaves the window open."],
      ["wet","运河边的石板路湿漉漉的，你把裤脚卷高了一截。","The canal path is slick with rain. You roll your trousers up a little."]
    ],
    安徽:["river","mild",
      ["mist","芜湖江面起了薄雾，渡口那边传来一声汽笛。","Mist hangs over the river in Wuhu. A horn sounds by the ferry landing."],
      ["rain","雨点打在连廊顶上，你和同桌把讲题声提高了一点。","Rain taps the covered walkway. You speak up to explain a solution."],
      ["cool","江风掀起作业本的一角，你顺手压上了一把三角尺。","The river breeze lifts your notebook cover. You weigh it down with a set square."],
      ["chilly","江边风冷，进楼后你才把拿笔的手从袖口伸出来。","The riverside air is cold. You keep your writing hand in your sleeve until class."]
    ],
    江西:["river","mild",
      ["after","雨停了，南昌的香樟叶亮得像刚擦过。","The rain lets up in Nanchang. Camphor leaves shine as if polished."],
      ["heat","赣江边热气升腾，食堂门口的绿豆汤卖完了。","Heat rises by the Gan River. The canteen has sold out of chilled mung bean soup."],
      ["breeze","晚风从赣江吹来，校门口的旗子一下子展开了。","An evening breeze off the Gan River unfurls the flag at the school gate."],
      ["chilly","阴冷的早晨，粉店门口的热气模糊了整块玻璃。","Steam clouds the noodle shop window on a cold, grey morning."]
    ],
    Badong:['mist','valley',
      ['mist','巴东的雾顺着山坡往上走，三峡的轮船拉长了汽笛声。','Fog creeps up the hillside in Badong. A ship sounds its horn in the gorge.'],
      ['after','雨过天晴，窗外的长江亮得刺眼。你把电脑屏幕侧过来一点。','Sunlight flashes off the Yangtze after the rain. You turn the screen away from the glare.'],
      ['blue','从校门前的坡道望下去，江面上的船在桥下排成一线。','From the hill by the school gate, you can see a line of boats passing under the bridge.'],
      ['cool','江风有点冷。你把电脑装进书包，赶去搭回家的车。','A cold wind comes off the river. You pack up your laptop and hurry to the bus stop.']
    ],
    湖北:["river","mild",
      ["petal","武汉的樱花落在公交站顶，风一来就飘进车门。","Cherry petals blow off a bus shelter in Wuhan and drift through the open doors."],
      ["heat","长江大桥那头热气朦胧，你把水壶灌得满满的。","Heat shimmers beyond the Yangtze bridge. You fill your bottle to the brim."],
      ["sun","早读时飘来桂花香，你给靠窗的同学递了张草稿纸。","You smell osmanthus as you pass a sheet of paper to the student by the window."],
      ["wet","冷雨落在江面上，进校门前你吃完最后一口热干面。","Cold rain dots the river. You finish your sesame noodles just outside school."]
    ],
    湖南:["river","mild",
      ["wet","湘江边的雨细得像雾，校服肩头湿了一小片。","Rain along the Xiang River feels like mist. One shoulder of your uniform is damp."],
      ["storm","长沙午后打了几声雷，走廊里挤满等雨停的同学。","Thunder rolls over Changsha. Students pack the corridor to wait out the rain."],
      ["red","岳麓山上有了几抹红，放学的公交车沿江慢慢开。","You spot the first red leaves on Yuelu Mountain as your bus follows the river."],
      ["chilly","校门口一碗米粉吃完，握笔的手也暖和了。","By the time you finish a bowl of rice noodles at the gate, your hands are warm."]
    ],
    四川:["mist","valley",
      ["mist","成都的晨雾还没散，早餐铺已经摆出一笼包子。","Chengdu is still misty when the breakfast stall sets out a steamer of buns."],
      ["after","昨晚下过雨，车棚外的竹叶隔一会儿滴一声。","Rain from last night still drips from the bamboo by the bike shelter."],
      ["leaves","街边的银杏铺了一地，书包侧袋里也多了一片黄叶。","A golden ginkgo leaf from the street has found its way into the side pocket of your bag."],
      ["cloud","云层开了一条缝，课间大家都跑到走廊去晒太阳。","The clouds part. Everyone heads for a sunny spot in the corridor at break."]
    ],
    重庆:["mist","mild",
      ["mist","江雾遮住了半座桥，爬完石梯才看清对岸。","Mist hides half the bridge. At the top of the steps the far bank comes into view."],
      ["heat","上坡走得满头汗，楼梯拐角的风扇前排了三个人。","You climb the hill sweating. Three students are waiting for a turn by the fan."],
      ["after","山城雨歇，石梯上的水还在顺着台阶往下流。","The rain lets up in Chongqing. Water still trickles down the stone steps."],
      ["mist","早雾里先听见轻轨过桥，过了一会儿才看见车灯。","You hear the train on the bridge before its lights appear through the morning mist."]
    ],
    贵州:["mist","cloud",
      ["wet","贵阳的细雨挂在栏杆上，一排小水珠映着教学楼。","A row of raindrops on the rail reflects the school in Guiyang."],
      ["after","午后阵雨一停，凉风就从两座山之间穿进教室。","The shower passes. A cool breeze comes through the gap between two hills."],
      ["mist","上坡时街角还在雾里，到教室后山腰已经露了出来。","Mist hides the bend in the road. By the time you reach class, you can see the hillside."],
      ["chilly","湿冷的山风吹上台阶，你把围巾又绕了一圈。","A cold, damp wind blows up the steps. You wrap your scarf round once more."]
    ],
    云南:["mist","upland",
      ["blossom","昆明街头的花开了，花影随着公交车窗一闪而过。","You catch glimpses of flowering trees from the bus in Kunming."],
      ["rain","太阳还照着半边操场，另一边已经落起雨来。","One half of the playing field is still sunny. Rain falls on the other."],
      ["blue","雨云散开，远山露出来，教室里一下亮了许多。","The clouds part over the distant hills. The classroom fills with light."],
      ["sun","昆明早晨有点凉，晒到第二节课你就脱了外套。","The morning starts cool in Kunming. By the second lesson you can take your jacket off."]
    ],
    福建:["harbor","coast",
      ["after","榕树的气根还滴着水，校门口的积水映出一片新绿。","Water drips from the banyan roots. A puddle at the gate reflects fresh leaves."],
      ["shade","福州的榕树撑开一大片阴凉，足够全组人坐下。","A banyan in Fuzhou casts enough shade for your whole study group."],
      ["breeze","闽江的风从窗边吹过，纸飞机一下飞过了三排桌。","A breeze off the Min River carries a paper plane past three rows of desks."],
      ["cloud","天色阴沉，校门旁的榕树倒还是一片绿。","The sky is grey. The banyan by the school gate is as green as ever."]
    ],
    广东:["harbor","coast",
      ["mist","广州的窗子蒙着一层潮气，手指一划就能画个圆。","Guangzhou’s humid air fogs the window. You draw a circle with one finger."],
      ["storm","雷雨刚停，骑楼下躲雨的同学一起往校门口跑。","The storm lets up. Everyone dashes from the covered arcade to the school gate."],
      ["blue","珠江两岸都看得清，过桥时你终于找到了学校的楼顶。","Both banks of the Pearl River are clear. From the bridge you spot your school."],
      ["cool","榕树还绿着，北风一吹，大家把外套拉链拉到顶。","The banyans are still green. A gust from the north makes everyone zip up their jackets."]
    ],
    广西:["tropic","coast",
      ["after","南宁昨夜下了雨，校门外的芒果树冒出一簇新叶。","After a wet night in Nanning, fresh shoots appear on the mango tree by school."],
      ["storm","雨点打在大叶子上，一阵比一阵响，盖过了下课铃。","Rain pounds the broad leaves until it drowns out the bell."],
      ["blue","邕江边的天放晴了，放学路上的树影一块接一块。","The sky clears over the Yong River. You walk home in the shade of the trees."],
      ["cool","天气转凉，米粉摊前多了几个捧着热碗的同学。","On a cool morning, classmates warm their hands around bowls of rice noodles."]
    ],
    海南:["tropic","warm",
      ["sea","海口的椰叶沙沙响，海风掀起了你的衣领。","Palm leaves rustle in Haikou. The sea breeze lifts your collar."],
      ["rain","雨来得快，跑到连廊时后背已经湿了一片。","The rain comes so fast that your back is wet before you reach the covered walk."],
      ["after","雨停后，椰叶尖上的水珠一颗颗落在车铃上。","After the rain, drops fall one by one from a palm leaf onto your bike bell."],
      ["cloud","云层压得低，校门边的三角梅还开得热闹。","Low clouds hang over the school gate. The bougainvillea is in full bloom."]
    ]
  };
  function get(p={},month=0){
    const id=Object.hasOwn(starts,p?.id)?p.id:'CHN';
    const key=id==='USA'&&p?.stats?.castId===2?'LA':id==='CHN'?({3:'Hengshui',8:'Xuzhou',9:'Hengshui',11:'Badong',12:'Wenzhou'}[p?.stats?.castId]||p?.prov):id;
    const [place,wardrobe,...scenes]=towns[Object.hasOwn(towns,key)?key:'浙江'];
    const m=monthOK(month)?month:monthOf(p||{},id);
    const i=(Math.floor(m%12/3)+3+(south.has(id)?2:0))%4;
    const [coat,tee]=clothes[wardrobe];
    const outfit=coat.includes(m)?'warm':tee.includes(m)?'light':'normal';
    const [sky,zh,en]=scenes[i];
    const [cn,english,accessory]=weather[sky];
    const map=key==='Badong'?'badong':key==='甘肃'?'lanzhou':place;
    return {place:typeof ART_IDS!=='undefined'&&ART_IDS.has(map+'-'+keys[i])?map:place,season:keys[i],outfit,accessory,label:{zh:cn,en:english},line:{zh,en}};
  }
  return Object.freeze({get});
})();

