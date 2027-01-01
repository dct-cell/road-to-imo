

const mark=`<svg viewBox="0 0 44 44" fill="none" aria-hidden="true"><rect width="44" height="44" rx="14" fill="#163c51"/><path d="M6 31 18 9 38 31H6ZM18 9v22L30 22 6 31" stroke="#d5f2ea" stroke-width="1.5" stroke-linejoin="round"/><path d="m30 14 1.8 5.1L37 21l-5.2 1.8L30 28l-1.9-5.2L23 21l5.1-1.9Z" fill="#f7c765"/></svg>`;
const glyphs={
 zoom:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM16 16l6 6M6 10h8m-4-4v8',
 arrow:'M3 12h17m-7-7 7 7-7 7',back:'M21 12H4m7-7-7 7 7 7',book:'M12 6C8 3 5 3 2 4v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-3-1-6-1-10 2Zm0 0v14',
 pin:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 star:'m12 2 3 7 7 .8-5 5 1.4 7L12 18l-6.4 3.8L7 14.8l-5-5L9 9Z', puzzle:'M3 6h6V3a3 3 0 0 1 6 0v3h6v6h-3a3 3 0 0 0 0 6h3v3H3Z',
 lang:'M3 4h11M8 2v2M12 4c-1 5-5 10-10 12M4 8c1 3 4 6 7 7m1 6 5-13 5 13m-8-4h6',calendar:'M4 5h16v16H4Zm4-3v6m8-6v6M4 11h16M8 15h1m3 0h1',
 person:'M17 8a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM3 21c1-8 17-8 18 0',die:'M4 3h16q1 0 1 1v16q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM7 8h1m8 0h1m-5 4h1m-6 4h1m8 0h1',
 lamp:'M9 18h6m-5 3h4M7 13a7 7 0 1 1 10 0l-2 2H9Z',
 cup:'M7 3h10v7a5 5 0 1 1-10 0V3ZM7 5H3c0 4 1 6 4 6m10-6h4c0 4-1 6-4 6m-5 4v5M8 21h8',check:'m4 12 5 5L20 6',
 save:'M3 3h15l3 3v15H3ZM7 3v7h9V3M8 21v-7h8v7',clock:'M12 6v6l4 2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
 chart:'M4 21V10m8 11V3m8 18v-7M1 21h22',home:'M2 11 12 2l10 9M5 10v11h14V10M10 21v-6h4v6',
 pen:'m4 16 12-12 4 4L8 20l-5 1ZM14 6l4 4M12 21h9',folder:'M3 20V5h7l2 3h9v12ZM3 12h18',
};
const ic=k=>`<svg aria-hidden="true" class="ic" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[k]||glyphs.star}"/></svg>`;

function skyline(tone=1){
 const wing=(x,y,n)=>`<g transform="translate(${x} ${y})"><rect y="8" width="${n*17+10}" height="112" fill="#20435d"/><path d="M-4 9 8 0H${n*17}l13 9" fill="#10334a"/>${Array.from({length:n*3},(_,i)=>`<rect x="${6+i%n*17}" y="${16+Math.floor(i/n)*19}" width="8" height="11" rx="1" fill="${[0,2,3,7,13,19,28,31].includes(i)?'#ffd398':'#527b86'}"/>`).join('')}</g>`;
 return `<svg aria-hidden="true" class="sky" viewBox="0 0 550 220" preserveAspectRatio="xMaxYMid meet">
 <defs><linearGradient id="masktown"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".29" stop-color="white"/></linearGradient><mask id="fade"><rect width="550" height="220" fill="url(#masktown)"/></mask></defs>
 <g mask="url(#fade)"><circle cx="418" cy="103" r="86" fill="#e5caff" opacity=".1"/><circle cx="418" cy="103" r="66" fill="#fff0d8" opacity=".09"/><circle cx="418" cy="103" r="51" fill="${["#ffd99b","#ffe2a0","#ebf5f4","#fce8b2","#f5b672"][tone]}"/>
 <g fill="#e5eeff">${Array.from({length:27},(_,i)=>`<circle cx="${(i*113)%545}" cy="${(i*i*177+19)%137}" r="${i%3?.9:1.6}"/>`).join('')}</g>
 <g fill="none" stroke="#becdff" opacity=".58"><path d="M44 150 202 26 281 125 64 54 272 62 148 158Z"/><circle cx="173" cy="104" r="86"/><path d="m202 26-54 132 133-33"/></g>
 <g fill="#ffda82">${[[44,150],[202,26],[281,125],[64,54],[272,62],[148,158]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>
 <path fill="#668a91" d="M0 157 74 137 88 142 213 102 270 132 376 98 449 127 550 60v160H0"/><path fill="#346478" d="M0 172 140 128 196 150 391 130 468 152 550 99v121H0"/>
 ${wing(60,163,10)}${wing(344,149,12)}${wing(199,135,11)}
 <g transform="translate(290 40)"><path fill="#173d55" d="M-24 134V52H24V134M-28 56-8 27 0 0 8 27 28 56Z"/><path d="M-22 58H22M-20 99H20" stroke="#9f9ad0" stroke-width="2"/><circle cy="77" r="13" fill="#ffe1a5"/><path d="M0 67v10l8 3" fill="none" stroke="#3d4272" stroke-width="2"/><path d="M-13 111v14M0 111v14M13 111v14" stroke="#ffda8f" stroke-width="5"/></g>
 <path d="M245 181h105v39H245zM232 181l59-32 70 32Z" fill="#193346"/><path stroke="#9c91b7" stroke-width="4" d="M242 181h105M251 185v28m17-28v28m18-28v28m18-28v28m18-28v28m17-28v28"/>
 <path fill="#0d2a40" d="m0 197 140 5 90-9 15 17 169 4 14-24 122-22v52H0"/>
 ${[98,128,153,395,445,515,535].map((x,i)=>`<path transform="translate(${x} ${165+i%3*10})" d="M0-55Q-5-35-18-2L-8-5-22 24H-3v23H3V24H22L9-6 16-1Q5-37 0-55" fill="#143346"/>`).join('')}</g></svg>`
}


function lamp(){
 return `<svg class="deskArt" viewBox="0 0 380 210" aria-hidden="true"><defs><linearGradient id="beam" x2="0" y2="1"><stop stop-color="#ffdf93" stop-opacity=".78"/><stop offset="1" stop-color="#ffdf93" stop-opacity=".12"/></linearGradient></defs>
 <path fill="#0f2737" d="M0 175H380V210H0Z"/><path d="M0 177H380" stroke="#eaa561" stroke-width="6"/>
 <g transform="translate(24 0)">
 <path d="M260 162 292 103 254 35" fill="none" stroke="#122d39" stroke-width="7"/>
 <path d="M229 162h56q10 0 12 12h-76q-2-12 8-12" fill="#142e3d"/>
 <circle cx="291" cy="103" r="9" fill="#203f4a" stroke="#e9b26c" stroke-width="4"/>
 <path d="m226 39 40 21-56 115H82Z" fill="url(#beam)"/>
 <ellipse cx="232" cy="53" rx="36" ry="11" fill="#fff0c7" transform="rotate(28,232,53)"/>
 <path d="M194 38q31-38 62-8 17 14 7 40Z" fill="#f5ac58"/>
 <path fill="#173953" d="M282 131h68v43h-68Z"/><path stroke="#e3ba8b" stroke-width="4" d="M290 140h47m-47 6h47m-55 15h60"/>
 <path d="M107 174q27-15 55-6 28-13 70 6l-70 4Z" fill="#fff9da"/>
 <path fill="#173144" d="M12 174 24 120q10-30 47-28l22-9 8 25q22 12 28 32l45 15-1 15-56 1-41-16-13 19Z"/>
 <path fill="#dd966c" d="M55 63h32v27q-12 15-32 5Z"/>
 <path d="m79 26 16 15-1 11 9 10-9 3q-3 23-31 14L49 67 43 34Z" fill="#f6c58b"/>
 <path d="M26 65Q9 24 34 15L25 9 47 8 42 0 63 6q27-9 37 9l12 10-18 4q-8 15-25 11l-2 14q-14-11-10 7l6 5-8 10Q38 83 26 65Z" fill="#132636"/>
 <path d="M80 50l7 2" stroke="#764b39" stroke-width="2.5" stroke-linecap="round"/>
 <path d="M37 103q30 25 60-4l6 9q-18 29-68 5Z" fill="#e7ba74"/>
 <path d="M77 108q18 1 27 27l54 19-4 18h-59q-17-12-34-37" fill="#438377"/>
 <path d="M151 159l15-4 14 8-4 4-20 3Z" fill="#ffce98"/><path d="M170 143l15 30" stroke="#f6c071" stroke-width="3"/>
 <rect x="-16" y="130" width="91" height="80" rx="11" fill="#0c2638"/><path d="M-6 139h70" stroke="#3a5a67" stroke-width="3"/>
 </g></svg>`
}
