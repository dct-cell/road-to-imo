// A cut metal rim, enamel face and folded ribbons. Path-only markup keeps
// each copy self-contained, even when the same medal appears twice.
function awardArt(symbol,rank,earned){
  const tier=['bronze','silver','gold','platinum'].indexOf(rank);
  const level=tier<0?0:tier;
  // Edge, shadow, metal, highlight, glint, enamel, lit enamel, ribbon.
  const [edge,shade,metal,light,gleam,field,lit,silk]=earned?[
    ['#703b26','#ae592f','#db804a','#ffbd7f','#ffe7c5','#123d47','#22565a','#28776c'],
    ['#425f74','#7a96a9','#b2cad6','#e1f0f6','#ffffff','#153854','#27556a','#287883'],
    ['#81511b','#c88619','#f4b439','#ffdf7d','#fff6c7','#0d413f','#146055','#1b8069'],
    ['#21556e','#40999e','#7cdbd6','#c1faf3','#f7fffe','#122f48','#1b5968','#267d8c']
  ][level]:[
    ['#847a71','#9f9389','#bcb3ab','#d7d0c8','#f5ece3','#596e74','#6a8287','#95a5a6'],
    ['#708290','#92a1ad','#aabcc7','#ccd8e0','#edf3f6','#556d79','#69848e','#91a6af'],
    ['#807d6a','#9b9b89','#b8b9a6','#d8d9c1','#f0f3db','#596f73','#6a8587','#96a8a2'],
    ['#6d878a','#8da9aa','#a6c4c2','#c8dedc','#e9f6f5','#536e76','#65848a','#8daaad']
  ][level];
  const white=earned?'#fffbed':'#e8efee',sun=earned?'#ffce63':'#c6d6d5';
  const dark=earned?'#102c40':'#52686f',ice=earned?'#8ce5ca':'#c2d4d5';
  const parts=[];
  function path(d,fill,extra=''){
    parts.push('<path d="'+d+'" fill="'+fill+'"'+extra+'/>');
  }
  function disc(x,y,r){
    return 'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+(2*r)+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0Z';
  }
  function line(d,color,width,extra=''){
    path(d,'none',' stroke="'+color+'" stroke-width="'+width+'"'+extra);
  }
  // A pair of forked ribbons, with a small fold where the medal meets the cloth.
  for(const flip of ['', ' transform="translate(64 0) scale(-1 1)"']){
    path('M16 36 33 42 24.5 63 18 55.9 8.4 57.5Z',dark,flip);
    path('M17 37 31.3 42.6 24.1 60.8 18.5 54.3 10.5 55.7Z',silk,flip);
    path('M17.2 38 21.9 40 16.4 54.7 10.5 55.7Z',field,flip);
    path('M22.9 41.5 25.4 42.6 20.1 56.2 18.5 54.3 18 54.4Z',light,flip);
    path('M17 37 31.3 42.6 26.9 53.7Q19.3 52.4 13.3 47.6Z',dark,flip+' opacity=".34"');
  }
  // Each higher rank has a distinct silhouette as well as its own metal.
  if(level>0){
    const shoulders=level===1?'M4 28 13 19V37Z M60 28 51 19V37Z':
      level===2?'M2 23 15 19V38L6 34Z M62 23 49 19V38L58 34Z':
      'M2 28 12 17 17 28 12 39Z M62 28 52 17 47 28 52 39Z';
    path(shoulders,shade,' stroke="'+edge+'" stroke-width="1.1"');
    if(level===1)path('M5 28 12 21V28Z M59 28 52 21V28Z',light);
    if(level===2)path('M3 23.5 15 20 13 30Z M61 23.5 49 20 51 30Z',light);
    if(level===3)path('M3.1 28 12 18 15 28Z M60.9 28 52 18 49 28Z',gleam);
  }
  if(level===3){
    path('M32 .8 44 9H20Z',light,' stroke="'+edge+'" stroke-width="1.1"');
    path('M32 1.4V8H22Z',gleam);
  }
  path(disc(32,29.1,24.6),edge);
  path(disc(32,27.9,24.2),metal,' stroke="'+edge+'" stroke-width="1.1"');
  path('M8.6 32.1A23.8 23.8 0 0 1 48 10.3L40 21 19 37Z',light);
  path('M13 42A23.6 23.6 0 0 0 55.3 24L41 28 25 39Z',shade);
  path('M11.2 16.6A23.8 23.8 0 0 1 29.5 4.3L22.8 15Z M48.6 10.8A23.8 23.8 0 0 1 55.7 25.6L46 23Z',metal);
  path('M11.8 40.6 27.7 6.7A22 22 0 0 1 34 5.2L16.9 46Z',gleam,' opacity=".64"');
  line('M12.2 16.9A22.7 22.7 0 0 1 35.4 5.5M39 6.4 41 7.2',gleam,1.35);
  line('M33 50.4Q45 49.7 51 40',light,1.1);
  path(disc(32,28.5,20.4),light);
  path(disc(32,27.7,20.4),edge);
  path(disc(32,28.2,19.15),field);
  path('M13 27.7A19 19 0 0 1 49.6 21.1Q27.5 20.3 16.3 38.3A19 19 0 0 1 13 27.7Z',lit);
  line('M14.3 29.8A17.9 17.9 0 0 1 29.7 10.5',light,.85,' opacity=".42"');
  line('M49.7 26.7A17.8 17.8 0 0 1 36.7 45.3',light,.85,' opacity=".22"');
  // Tier marks are spaced apart to survive thumbnail scaling.
  for(let j=0;j<=level;j++){
    const dx=(j-level/2)*4.1,x=32+dx,y=50.45-dx*dx/44;
    path(disc(x,y,1.15),gleam,' stroke="'+edge+'" stroke-width=".6"');
  }
  const tr=' transform="translate(17.6 13.7) scale(1.2)"';
  const fill=(d,c=white)=>path(d,c,tr);
  const stroke=(d,c=white,w=2)=>line(d,c,w,tr);
  const star='M12 .9 15.4 8 23.2 9 17.5 14.6 18.9 22.3 12 18.6 5.1 22.3 6.5 14.6 .8 9 8.6 8Z';
  switch(symbol){
    case 'pencil':
      fill('M2 22 3.5 15 15 3.5 20.5 9 9 20.5Z',sun);
      fill('M15.9 2.6 17.2 1.3Q18.5 0 20 1.5L22.6 4.1Q24 5.5 22.6 6.9L21.4 8.1Z');
      fill('M2 22 3.5 15 9 20.5Z');fill('M2 22 2.7 18.7 5.3 21.3Z',field);
      stroke('M6.5 15.2 15.3 6.4',field,1.5);stroke('M12.5 21H21',ice,2.2);
      break;
    case 'check':
      fill('M1.3 12.8 4.6 9.5 9.5 14.4 19.7 3.9 23 7.1 9.6 21Z');
      fill('M9.6 21 1.3 12.8 4.6 9.5 9.5 14.4Z',ice);
      fill('M8 2 9 5 12 6 9 7 8 10 7 7 4 6 7 5Z',sun);
      break;
    case 'proof':
      fill('M5 1H14L20 7V21Q20 23 18 23H5Q3 23 3 21V3Q3 1 5 1Z');
      fill('M13.4 1 20 7.6H13.4Z',sun);
      stroke('M6.8 6H10M6.8 10.2H15M6.8 14.4H10.4',field,1.85);
      fill(disc(17.5,17.5,6.2),field);fill(disc(17.5,17.5,5.2),sun);
      stroke('M14.9 17.4 16.8 19.3 20.2 15.6',field,1.9);
      break;
    case 'switch':
      fill('M1.8 11Q2 5.2 8.1 5.2H15V1L23 7.1 15 13V8.9H8.2Q5.8 8.9 5.4 11Z',sun);
      fill('M22.2 13Q22 18.8 15.9 18.8H9V23L1 16.9 9 11V15.1H15.8Q18.2 15.1 18.6 13Z');
      break;
    case 'review':
      stroke('M15.4 15.4 22 22',sun,4.1);stroke('M16.6 16.6 21 21',white,1.3);
      stroke(disc(9.8,9.8,7.7),white,2.6);
      stroke('M6.4 10.1 8.9 12.5 13.2 7.8',ice,2.3);
      break;
    case 'idea':
      fill('M8 17C8 14 5 13 5 9A7 7 0 1 1 19 9C19 13 16 14 16 17Z',sun);
      fill('M6.8 9.2A5.3 5.3 0 0 1 12 3.9C8.9 6.6 8.2 9.6 9.3 13.8Q7 12 6.8 9.2Z');
      stroke('M12 16V12L9.6 9.5M12 12 14.4 9.5',field,1.6);
      stroke('M8.8 19.3H15.2M10.8 22.4H13.2M2.7 4.8 1.4 3.8M2.3 10H.7M21.3 4.8 22.6 3.8M21.7 10H23.3',white,1.9);
      break;
    case 'study':
      fill('M4.6 12 12 15.4 19.4 12V17.5Q12 23.7 4.6 17.5Z');
      fill('M.1 8.2 12 2.7 23.9 8.2 12 13.7Z',sun);
      stroke('M12 8.1 2.1 9V15.9',white,1.5);fill('M1.1 15H3.1L3.9 19H.3Z',sun);
      break;
    case 'book':
      fill('M1 4Q6.1 2.9 11.1 6V21Q6.5 18.3 1 19.4Z M23 4Q17.9 2.9 12.9 6V21Q17.5 18.3 23 19.4Z');
      fill('M16 4.6Q18 3.8 20.3 3.8V14L18.2 12.4 16 14Z',sun);
      stroke('M3.9 8.6Q6 8.6 8.5 9.7M3.9 12.4Q6 12.4 8.5 13.5',field,1.55);
      break;
    case 'compass':
      stroke(disc(12,12,10.1),white,1.8);
      stroke('M12 2.5V4.2M12 19.8V21.5M2.5 12H4.2M19.8 12H21.5',white,1.6);
      fill('M18.7 5.3 14.2 14.2 9.8 9.8Z',sun);
      fill('M5.3 18.7 9.8 9.8 14.2 14.2Z',ice);
      fill(disc(12,12,1.35),field);
      break;
    case 'team':
      fill(disc(4.8,9.4,3)+disc(19.2,9.4,3),sun);
      fill('M.2 18.8V17Q.4 13 5.5 13L7.9 13.5Q5 15.9 5 18.8Z M23.8 18.8V17Q23.6 13 18.5 13L16.1 13.5Q19 15.9 19 18.8Z',sun);
      fill(disc(12,6.8,4));fill('M6.4 21V18.4Q6.4 12.5 12 12.5Q17.6 12.5 17.6 18.4V21Z');
      break;
    case 'calendar':
      fill('M4 4H20Q22 4 22 6V19.5Q22 22 19.5 22H4.5Q2 22 2 19.5V6Q2 4 4 4Z');
      fill('M4 4H20Q22 4 22 6V9H2V6Q2 4 4 4Z',sun);
      stroke('M7 2V6M17 2V6',field,3.2);stroke('M7 1.4V5.4M17 1.4V5.4',white,2.1);
      stroke('M7.5 15.6 10.6 18.4 16.8 12.5',field,2.4);
      break;
    case 'globe':
      stroke(disc(12,12,10.35),white,2.15);
      stroke('M12 1.7C5.1 7.1 5.1 16.9 12 22.3C18.9 16.9 18.9 7.1 12 1.7Z',ice,1.65);
      stroke('M3.4 6.5Q11.6 10.1 20.6 6.5M3.4 17.5Q11.6 13.9 20.6 17.5',white,1.55);
      fill('M19.9 .1 21 3 23.9 4.1 21 5.2 19.9 8.1 18.8 5.2 15.9 4.1 18.8 3Z',sun);
      break;
    case 'flag':
      stroke('M4.4 3V22M1.4 22H7.4',white,2.3);
      fill('M5 4C11 -1 15 8 22 3V14C15 19 11 10 5 15Z',sun);
      fill('M5 4C9 1.4 10.8 3.4 13.5 4.3V15.3C10.7 14.2 8.4 12.8 5 15Z');
      fill(disc(4.4,2.3,1.8),sun);
      break;
    case 'crown':
      fill('M1.3 6.1 7.5 10.6 12 2.3 16.5 10.6 22.7 6.1 20 17.3H4Z',sun);
      fill('M12 2.3 16.5 10.6 12 15.3 7.5 10.6Z');
      fill('M12 8.6 14 11.2 12 13.8 10 11.2Z',field);
      stroke('M4.8 20.5H19.2',sun,2.5);
      fill(disc(1.7,5.7,1.4)+disc(12,2.5,1.6)+disc(22.3,5.7,1.4));
      break;
    case 'trophy':
      stroke('M6.1 5H1.7Q1.7 12 8.4 13.4M17.9 5H22.3Q22.3 12 15.6 13.4',white,2.1);
      fill('M5 2H19V7.8Q18.8 13.6 13.6 15.4L14.4 18.5H9.6L10.4 15.4Q5.2 13.6 5 7.8Z',sun);
      fill('M5.8 3H8V9Q8.3 12.3 10.2 13.8Q5.8 12.2 5.8 7Z');
      fill('M12 5 13 7.4 15.5 7.7 13.5 9.4 14.1 11.9 12 10.5 9.9 11.9 10.5 9.4 8.5 7.7 11 7.4Z',field);
      fill('M6.5 19.5H17.5L19 22.5H5Z');stroke('M5 2.2H19',white,1.8);
      break;
    case 'medal':
      fill('M2.5 1.2H9L14.6 10H8.2Z',ice);fill('M21.5 1.2H15L9.4 10H15.8Z');
      fill(disc(12,15.2,7.7),sun);stroke('M6.3 15.2A5.7 5.7 0 0 1 12 9.5',white,1.3);
      fill('M12 11.2 15.6 15.2 12 19.2 8.4 15.2Z',field);
      break;
    case 'route':
      stroke('M6.5 19.5H17.5C22.5 19.5 22.5 14 17.5 14H6.8C1.7 14 1.7 7 6.8 7H9',white,2.2);
      fill(disc(4.6,19.5,3.5),sun);fill(disc(4.6,19.5,1.4),field);
      fill('M16.7 12Q11.4 7.8 11.4 5.1A5.3 5.3 0 0 1 22 5.1Q22 7.8 16.7 12Z',sun);
      fill(disc(16.7,5,2.05),field);
      break;
    case 'star':
    default:
      fill(star,sun);
      fill('M12 .9V12L8.6 8Z M.8 9 12 12 6.5 14.6Z M17.5 14.6 12 12 23.2 9Z',white);
      fill('M12 12 12 18.6 5.1 22.3Z',light);
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" width="64" height="64" viewBox="0 0 64 64" stroke-linecap="round" stroke-linejoin="round">'+parts.join('')+'</svg>';
}
