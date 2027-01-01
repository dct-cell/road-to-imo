// Original vector lettering for a single scene. Paths keep the same silhouettes offline on all platforms.
const TrackLost=(()=>{
 const glyph={
  T:'M0 0 H114 V37 H77 V142 H37 V37 H0Z',
  R:'M4 0 H90 L112 22 V71 L94 89 L116 142 H72 L54 96 H44 V142 H4 Z M44 34 V63 H72 V34 Z',
  A:'M34 0 H86 L121 142 H78 L73 117 H43 L38 142 H-3 Z M57 35 L48 86 H68 Z',
  C:'M25 0 H93 L113 19 V51 H73 V36 H43 V106 H73 V91 H113 V120 L92 142 H23 L3 121 V22Z',
  K:'M4 0 H44 V54 L75 0 H121 L79 68 L122 142 H75 L51 95 L44 105 V142 H4Z',
  L:'M5 0 H48 V104 H111 V142 H5Z',
  O:'M24 0 H91 L113 22 V120 L91 142 H24 L3 120 V22Z M44 36 V106 H72 V36Z',
  S:'M24 0 H91 L110 19 V45 H72 V34 H44 V54 L93 58 L112 76 V120 L92 142 H23 L2 121 V95 H43 V108 H72 V87 L22 84 L3 64 V21Z'
 };
 const palette=[
  ['#ffed58','#ff7132','#ff1952'],['#fff45c','#ffc21c','#ff6242'],['#efff75','#93ee20','#14bc69'],
  ['#6cfff4','#0ee3e2','#117dfa'],['#aaceff','#8071ff','#b221fe'],
  ['#ffb9ec','#ff57ba','#ee1a55'],['#fff584','#ffbf12','#ff6711'],['#86fffd','#16edbf','#008fee'],['#fbafff','#f356ec','#9633ff']
 ];
 let serial=0;
 function mark(){
  const prefix='arcGame'+(++serial)+'v';
  const id=i=>prefix+i;
  const ref=i=>'url(#'+id(i)+')';
  const letters='TRACKLOST',offset=[0,120,244,370,486,679,794,914,1034];
  const paths=[...letters].map((letter,i)=>{
    const x=134+offset[i],y=[62,61,49,45,40,44,38,46,47][i],turn=[-7,0,-4,1,-2,4,-4,4,8][i];
    return {x,y,turn,d:glyph[letter],i}
  });
  const defs=palette.map(([light,mid,dark],i)=>`<linearGradient id="${id(i)}" x1="0" x2="0" y1="0" y2="1">
   <stop stop-color="white"/><stop offset=".13" stop-color="${light}"/><stop offset=".55" stop-color="${mid}"/>
   <stop offset=".56" stop-color="${dark}"/><stop offset=".96" stop-color="${mid}"/><stop offset="1" stop-color="${light}"/>
  </linearGradient>`).join('');
  const lettering=(dx,dy,stroke,width,fill)=>`<g transform="translate(${dx} ${dy})" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" fill-rule="evenodd" paint-order="stroke fill">${paths.map(({x,y,turn,d,i})=>
   `<path transform="translate(${x+20} ${y}) rotate(${turn} 58 71) skewX(-11)" d="${d}" fill="${fill||ref(i)}"/>`).join('')}</g>`;
  const burst='M120 159 L30 110 L127 116 L82 16 L196 91 L172 39 L262 76 L250 8 L355 67 L374 15 L406 52 L465 5 L495 66 L611 15 L639 54 L765 0 L743 53 L868 12 L916 42 L1066 10 L1043 55 L1170 15 L1183 53 L1323 4 L1280 82 L1383 40 L1305 129 L1426 121 L1306 181 L1361 249 L1224 210 L1197 274 L1112 205 L1000 256 L1027 199 L935 230 L910 200 L743 255 L766 191 L607 232 L592 213 L470 249 L489 190 L339 254 L339 218 L195 284 L221 224 L88 269 L125 212 L11 229Z';
  const stars=[[93,70,25],[178,226,20],[299,33,18],[390,194,21],[704,32,19],[815,138,12],[989,56,22],[1260,208,38],[1380,72,25],[47,258,10],[1106,193,12]];
  const sparks=stars.map(([x,y,r],i)=>`<path class="tlStar" style="--tl-delay:${90+i%4*70}ms" d="M0 -32 L7 -8 L25 0 L7 7 L0 32 L-6 7 L-24 0 L-7 -8Z" fill="${i%3===0?'#fffb6c':'white'}" stroke="#351b59" stroke-width="3.4" transform="translate(${x} ${y}) rotate(11) scale(${r/30})"/>`).join('');
  return `<svg class="trackLost" viewBox="0 0 1460 294" role="img" aria-label="TRACK LOST" xmlns="http://www.w3.org/2000/svg"><title>TRACK LOST</title>
  <defs>${defs}<pattern id="${id('dots')}" width="14" height="14" patternUnits="userSpaceOnUse"><circle r="3.9" cx="5" cy="6" fill="#4e055b" opacity=".54"/></pattern></defs>
  <g class="tlBurst" stroke-linejoin="round">
  <path d="${burst}" fill="#ff2883" stroke="#20103b" stroke-width="11"/>
  <path d="${burst}" fill="${ref('dots')}" stroke="#fff472" stroke-width="4"/>
  <path d="M78 184 L228 123 L176 85 L477 123 L564 27 L634 117 L678 38 L713 89 L800 49 L774 127 L1280 82 L1239 144 L1329 168 L804 173 L668 233 L670 177 L228 231 L261 199 Z" fill="#ffdc17" stroke="#34114c" stroke-width="5"/>
  </g>
  <g class="tlType">
  ${lettering(-7,18,'#170f37',27,'#211444')}
  ${lettering(-4,11,'#140f36',20,'#2d1a67')}
  ${lettering(-3,10,'#6032ac',10,'#321569')}
  ${lettering(0,0,'#130f32',21,'#21103a')}
  ${lettering(0,0,'white',10,'#fff')}
  ${lettering(0,0,'#2f1548',3.5,null)}
  </g><g>${sparks}</g></svg>`
 }
 return {mark}
})();
