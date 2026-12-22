/* ---------- Color and art for each type ----------
   PAL: [ground, text on ground, accent, second accent]. LOOK: [skin, hair, shirt, extra]. */
const PAL={
INTJ:['#1f3fd1','#ffffff','#9ad4ff','#5f7df0'],INTP:['#0b6e94','#ffffff','#ffd766','#3f9dbf'],
ENTJ:['#c4161c','#ffffff','#ffc22e','#8d0b14'],ENTP:['#ff7a1a','#2a0618','#fff1e6','#d2520a'],
INFJ:['#3a1c71','#ffffff','#ffd9a0','#5b38a0'],INFP:['#0c4a5e','#ffffff','#7fe0d4','#17697f'],
ENFJ:['#ff6680','#2a0618','#fff1a8','#d93a60'],ENFP:['#ffb800','#2a0618','#ff2e7e','#ff8a00'],
ISTJ:['#6b4a3a','#ffffff','#e8c39a','#4f3428'],ISFJ:['#a9d8ff','#0d2440','#d92b2b','#5aa2dd'],
ESTJ:['#22304a','#ffffff','#ff6b4a','#3c5078'],ESFJ:['#ff9fb8','#2a0618','#b3123f','#ffd0dc'],
ISTP:['#4d565e','#ffffff','#ffd000','#363d44'],ISFP:['#ecd0ff','#2a0618','#7a2bd6','#ff7f50'],
ESTP:['#ffe600','#1a1a1a','#e8231f','#1a1a1a'],ESFP:['#8e0f4f','#ffffff','#ffd23f','#5e0733']};
const LOOK={
INTJ:['#fff1e6','#0d1440','#ff6b4a','g'],INTP:['#ffd766','#ff6a3d','#ffe9f0','g'],ENTJ:['#ffd9c2','#3a0610','#ffc22e',''],ENTP:['#a9d8ff','#2a0618','#fff1e6','b'],
INFJ:['#cbb8ff','#ffd9a0','#f06a9b','e'],INFP:['#ffe3b0','#ff7f6b','#7fe0d4','c'],ENFJ:['#fff1e6','#6b1238','#3553f0','e'],ENFP:['#ffb3cc','#ff2e7e','#3553f0','c'],
ISTJ:['#f3d3ae','#2b1a12','#8fb8d8','b'],ISFJ:['#fff1e6','#d92b2b','#1c3f7a','c'],ESTJ:['#ffd0b8','#ffc22e','#ff6b4a','g'],ESFJ:['#fff1e6','#b3123f','#ffc22e','e'],
ISTP:['#f2e6d8','#1b1f23','#ffd000','b'],ISFP:['#ffe08a','#7a2bd6','#ff7f50','e'],ESTP:['#ffb3cc','#1a1a1a','#e8231f',''],ESFP:['#a9d8ff','#ffd23f','#ff5c9a','c']};

/* Faces carry the letters: T square head, F round; J neat hair, P wild; N eyes up, S straight ahead; E open mouth, I closed. */
function bust(c,on){const[E,N,F,J]=[c[0]==='E',c[1]==='N',c[2]==='F',c[3]==='J'],[sk,ha,sh,x]=LOOK[c],K='#2a0618',r=F?24:10,L=(d,w=2.6)=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,sd='rgba(50,0,50,.17)';
 const hair=J?(F?`<path d="M22 47Q18 14 50 14Q82 14 78 47Q72 33 50 32Q28 33 22 47Z" fill="${ha}"/>`:`<path d="M23 40V24Q23 14 33 14H67Q77 14 77 24V40H72V32H42L35 40Z" fill="${ha}"/>`)
  :(F?[[25,36,8],[30,24,10],[43,17,11],[58,17,11],[70,24,10],[75,36,8]].map(([a,b,q])=>`<circle cx="${a}" cy="${b}" r="${q}" fill="${ha}"/>`).join(''):`<path d="M22 42L15 27L26 28L24 11L38 19L47 5L56 18L70 9L71 24L85 23L77 42L69 32L58 36L47 31L36 37Z" fill="${ha}"/>`);
 const back=J&&F?`<path d="M20 44Q20 14 50 14Q80 14 80 44V74H20Z" fill="${ha}"/><path d="M50 14Q80 14 80 44V74H50Z" fill="${sd}"/>`:'';
 const eyes=[40,60].map(u=>on?(N?`<circle cx="${u}" cy="47" r="6" fill="#fff"/><circle cx="${u+1.6}" cy="44.8" r="3.3" fill="${K}"/>`:`<circle cx="${u}" cy="47" r="3.6" fill="${K}"/>`):L(`M${u-5} 47Q${u} 51 ${u+5} 47`)).join('');
 const mouth=!on?L('M46 63H54'):E?`<path d="M39 58H61Q60 69 50 69Q40 69 39 58Z" fill="${K}"/><path d="M44 66Q50 61 56 66Q53 69 50 69Q47 69 44 66Z" fill="#ff4a1c"/>`:L('M43 62Q50 66 57 62');
 const ex={g:[40,60].map(u=>`<circle cx="${u}" cy="47" r="8.6" fill="none" stroke="${K}" stroke-width="2.4"/>`).join('')+L('M48.6 46H51.4',2.4),b:`<path d="M26 54V${72-r}Q26 76 40 76H60Q74 76 74 ${72-r}V54Q70 57 62 55H38Q30 57 26 54Z" fill="${ha}"/>`,e:`<circle cx="25" cy="58" r="3.6" fill="#ffc22e"/><circle cx="75" cy="58" r="3.6" fill="#ffc22e"/>`,c:`<circle cx="33" cy="57" r="4.6" fill="#ff4a1c" opacity=".4"/><circle cx="67" cy="57" r="4.6" fill="#ff4a1c" opacity=".4"/>`,'':''}[x];
 // A light mouth keeps the smile readable on a dark beard.
 const m=x==='b'?`<rect x="36" y="55" width="28" height="16" rx="8" fill="${sk}"/>${mouth}`:mouth;
 return `<path d="M8 100Q10 80 36 77H64Q90 80 92 100Z" fill="${sh}"/><path d="M50 77H64Q90 80 92 100H50Z" fill="${sd}"/><g class="head">${back}<path d="M41 66H59V79Q50 87 41 79Z" fill="${sk}"/><path d="M41 70H59V77Q50 80 41 75Z" fill="${sd}"/><rect x="26" y="22" width="48" height="50" rx="${r}" fill="${sk}"/><path d="M50 22H${74-r}A${r} ${r} 0 0 1 74 ${22+r}V${72-r}A${r} ${r} 0 0 1 ${74-r} 72H50Z" fill="${sd}"/>${x==='b'?ex:''}${hair}<g class="eyes" style="animation-delay:${-(CODES.indexOf(c)*1.37%5).toFixed(2)}s">${eyes}</g>${x==='b'?'':ex}${L('M50 49L53 55H49',2)}${m}</g>`}
const face=(c,on=1)=>`<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${PAL[c][0]}"/>${bust(c,on)}</svg>`;

/* Scene helpers. cl = animation class, dl = seconds into the loop. */
const at=(cl,dl=0)=>cl?` class="${cl}" style="animation-delay:-${dl}s"`:'';
const ci=(x,y,r,f,cl,dl)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${at(cl,dl)}/>`;
const re=(x,y,w,h,f,rx=0,cl,dl)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"${at(cl,dl)}/>`;
const pa=(d,f,cl,dl)=>`<path d="${d}" fill="${f}"${at(cl,dl)}/>`;
const li=(d,s,w=3,cl,dl)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${cl==='draw'?' pathLength="100"':''}${at(cl,dl)}/>`;
const gr=(x,y,inner,cl,dl,s=1,rot=0)=>`<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})"><g${at(cl,dl)}>${inner}</g></g>`;
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const star=(x,y,r,f,cl,dl)=>pa(`M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z`,f,cl,dl);
const gear=(x,y,r,f,hole,cl,dl)=>`<g transform="translate(${x} ${y})"><g${at(cl,dl)}><circle r="${r}" fill="${f}"/><circle r="${r+r*.12}" fill="none" stroke="${f}" stroke-width="${r*.3}" pathLength="20" stroke-dasharray="1 1"/><circle r="${r*.42}" fill="${hole}"/>${many(4,i=>`<circle cx="${Math.cos(i*Math.PI/2)*r*.7}" cy="${Math.sin(i*Math.PI/2)*r*.7}" r="${r*.09}" fill="${hole}"/>`)}</g></g>`;
const boltP='M20 0L0 44H16L6 84L44 32H26L38 0Z';
const waves=(y,f,cl,dl)=>pa(`M-80 ${y}`+many(10,()=>'q20 -18 40 0t40 0')+'V400H-80Z',f,cl,dl);

const SCENE={
INTJ:(a,b)=>many(15,i=>li(`M${i*42} 0V360`,b,i%5?1:2.5))+many(9,i=>li(`M0 ${i*42}H600`,b,i%5?1:2.5))
 +li('M36 330V150L96 96L156 150V330M36 210H156M36 270H156M80 330V290H112V330',a,3.5,'draw')+li('M438 330V120H502V330M502 170H566V330M438 175H502M438 230H502M438 285H566M470 120V70',a,3.5,'draw',2)
 +li('M36 350H156M36 344V356M156 344V356',a,2)+li('M400 60A70 70 0 0 0 260 40',a,2.5,'draw',4)+gr(330,40,li('M0 -30L-22 44M0 -30L22 44M-12 12H12',a,4)+ci(0,-30,6,a),'sway'),
INTP:(a,b)=>{const p='M0 0H22a10 10 0 1 1 16 0H60V22a10 10 0 1 1 0 16V60H38a10 10 0 1 0 -16 0H0Z';return many(9,i=>gr([24,120,40,470,530,420,90,300,500][i],[40,96,190,40,130,170,280,24,260][i],pa(p,[a,b,'#ffe9f0','#ff6a3d'][i%4])+pa('M30 0H38H60V22V60H30Z','rgba(0,0,40,.12)'),'bob',i*.7,1+i%3*.15,[12,-18,40,-10,22,-35,8,-14,30][i]))},
ENTJ:(a,b)=>re(0,300,600,60,b)+gear(90,140,70,b,'#c4161c','spin')+gear(190,58,40,a,'#c4161c','spinr')+gear(515,120,78,a,'#c4161c','spinr')+gear(424,38,34,b,'#c4161c','spin')+gear(560,270,46,b,'#c4161c','spin')+gear(40,276,42,a,'#c4161c','spinr')+many(4,i=>ci(300+(i%2?22:-18),60,16+i*3,'rgba(255,255,255,.28)','rise',i*1.1)),
ENTP:(a,b)=>{const u=(w,t,f,k)=>pa(`M0 -40H${w}Q${w+18} -40 ${w+18} -22V22Q${w+18} 40 ${w} 40H34L8 64L12 40H0Q-18 40 -18 22V-22Q-18 -40 0 -40Z`,f)+`<text x="${w/2}" y="20" text-anchor="middle" font-family="Gabarito,sans-serif" font-weight="800" font-size="56" fill="${k}">${t}</text>`;
 return gr(70,90,u(70,'?!',a,b),'bob')+gr(450,80,u(90,'But…',a,b).replace('font-size="56"','font-size="38"'),'bob',1.2)+gr(34,240,u(60,'!',b,a),'bob',2)+gr(480,230,u(60,'?',b,a),'bob',.6)+gr(250,50,u(100,'What if',b,a).replace('font-size="56"','font-size="30"').replace('y="20"','y="10"'),'bob',2.6,.8)},
INFJ:(a,b)=>many(26,i=>star((i*97)%600,(i*53)%250+10,4+i%4*2.4,a,'twinkle',i*.43))+gr(300,170,ci(0,0,160,b)+`<circle r="146" fill="none" stroke="${a}" stroke-width="2.5"/>`+many(24,i=>`<path d="M0 -146V-${i%6?136:124}" stroke="${a}" stroke-width="2.5" transform="rotate(${i*15})"/>`)+[0,90,180,270].map(r=>`<path d="M0 -122L15 -15L0 0Z" fill="${a}" transform="rotate(${r})"/><path d="M0 -122L-15 -15L0 0Z" fill="#f06a9b" transform="rotate(${r})"/>`).join(''),'sway2'),
INFP:(a,b)=>pa('M120 0L20 360H150L190 0ZM330 0L380 360H500L400 0Z','rgba(127,224,212,.12)')+many(14,i=>ci((i*83)%600,330,5+i%4*4,'rgba(200,255,248,.55)','rise',i*.62))
 +[[60,110,1,'#ff7f6b'],[470,70,1.3,'#ffd766'],[500,190,.8,a]].map(([x,y,s,f],i)=>gr(x,y,pa('M0 0Q26 -26 60 0L82 -18V18L60 0Q26 26 0 0Z',f)+ci(17,-4,3.5,'#0c4a5e'),'swim',i*2,s)).join('')
 +[20,60,105,470,520,565].map((x,i)=>gr(x,360,pa(`M-9 0Q-26 -50 0 -90T0 -${140+i%3*30}Q22 -120 10 -80T9 0Z`,i%2?a:b),'weed',i*.8)).join('')+pa('M0 344Q150 320 300 344T600 340V360H0Z',b),
ENFJ:(a,b)=>li('M-10 26Q150 96 300 40T610 30','#2a0618',3)+many(11,i=>{const x=20+i*56,y=[44,58,66,64,54,45,38,34,36,38,38][i];return gr(x,y,pa('M-19 0H19L0 40Z',[a,'#3553f0',b][i%3]),'swing',i*.35)})
 +[[52,150,a],[120,205,'#3553f0'],[468,190,a],[540,140,'#3553f0']].map(([x,y,f],i)=>re(x-3,y,7,220,'#2a0618')+gr(x+2,y+2,pa('M0 0Q22 -12 44 2T86 0V54Q64 64 44 54T0 54Z',f),'wave',i*.6)).join(''),
ENFP:(a,b)=>[[90,110,1.1,a],[505,95,1.25,'#fff1e6'],[300,56,.8,b],[60,280,.65,'#3553f0'],[545,270,.75,a]].map(([x,y,s,f],i)=>gr(x,y,many(12,k=>`<g transform="rotate(${k*30})"><path d="M0 -26V-${k%2?62:80}" stroke="${f}" stroke-width="7" stroke-linecap="round"/><circle cy="-${k%2?76:96}" r="6" fill="${k%2?'#fff1e6':a}"/></g>`),'burst',i*.65,s)).join('')+many(12,i=>star((i*131)%600,(i*71)%340,9,'#fff1e6','twinkle',i*.5)),
ISTJ:(a,b)=>ci(470,84,44,a)+gr(0,60,pa('M40 40Q44 12 74 18Q92 -8 122 12Q152 8 150 40Z','rgba(255,255,255,.22)'),'drift')+gr(0,30,pa('M40 40Q44 12 74 18Q92 -8 122 12Q152 8 150 40Z','rgba(255,255,255,.14)'),'drift',9)
 +pa('M0 210L80 110L150 190L240 70L350 200L450 130L600 230V360H0Z','#8b6450')+pa('M240 70L350 200L300 240L250 170Z','rgba(0,0,0,.14)')+pa('M240 70L214 105L236 114L248 104L268 116L268 103Z','#fff1e6')
 +pa('M0 250Q160 225 300 255T600 240V360H0Z',a)+pa('M0 282Q160 258 300 288T600 272V360H0Z','#b07f58')+pa('M0 318Q160 296 300 322T600 308V360H0Z',b)+many(9,i=>ci(30+i*68,300+(i%3)*8,5,b)),
ISFJ:(a,b)=>ci(90,80,34,'#fff6d8')+gr(496,62,pa('M0 0L-420 -70V60Z','rgba(255,246,190,.65)'),'beam')+pa('M470 92H522L536 330H456Z','#fff')+pa('M467 140H525L528 184H464ZM461 236H531L534 282H458Z',a)+re(462,82,68,12,'#0d2440',3)+re(474,46,44,38,'#ffe27a')+pa('M466 48L496 20L526 48Z',a)
 +waves(290,b,'tide')+[[70,268,1],[200,282,.6]].map(([x,y,s],i)=>gr(x,y,pa('M-44 0H44L30 26H-30Z',a)+pa('M-2 -8V-86L38 -8Z','#fff')+pa('M-8 -8V-66L-34 -8Z','#fff1a8'),'rock',i,s)).join('')+waves(318,'#2f78b8','tide',3),
ESTJ:(a,b)=>many(12,i=>{const x=[24,90,156,24,90,156][i%6]+(i>5?396:0),y=(i%6<3?120:190);return re(x,y,54,54,b,6)+li(`M${x+13} ${y+28}L${x+23} ${y+39}L${x+42} ${y+16}`,i%4===3?'#ffc22e':a,6,'tick',i*.5)})+re(24,82,186,26,a,6)+re(420,82,186,26,a,6)
 +gr(300,62,ci(0,0,52,'#fff1e6')+many(12,i=>`<path d="M0 -44V-37" stroke="#22304a" stroke-width="3.5" transform="rotate(${i*30})"/>`)+`<g class="hand"><path d="M0 0V-32" stroke="#22304a" stroke-width="5" stroke-linecap="round"/></g><g class="hand slow"><path d="M0 0V-20" stroke="${a}" stroke-width="6" stroke-linecap="round"/></g>`+ci(0,0,4,'#22304a')),
ESFJ:(a,b)=>li('M-10 14Q140 92 300 34T610 20',a,3)+many(8,i=>gr(34+i*76,[38,56,58,46,35,38,40,32][i],li('M0 0V14',a,3)+`<ellipse cy="36" rx="21" ry="24" fill="${i%2?'#ffc22e':'#fff1e6'}"/>`+re(-10,10,20,6,a,2)+re(-10,57,20,6,a,2),'swing',i*.5))
 +re(0,304,600,60,a)+re(0,304,600,12,'#fff1e6')+gr(100,304,re(-58,-54,116,54,'#fff1e6',8)+pa('M-58 -40Q-44 -20 -29 -40T0 -40T29 -40T58 -40V-54H-58Z',a)+re(-36,-90,72,38,b,8)+[-20,0,20].map((x,i)=>re(x-3,-112,6,22,'#ffc22e')+pa(`M${x} -130Q${x+8} -118 ${x} -112Q${x-8} -118 ${x} -130Z`,'#ff4a1c','flick',i*.3)).join(''))
 +gr(500,304,pa('M-44 -56H36V-22Q36 0 14 0H-22Q-44 0 -44 -22Z','#fff1e6')+li('M36 -46Q60 -46 58 -30T34 -16','#fff1e6',8)+li('M-20 -70Q-32 -84 -20 -98T-20 -124',a,5,'steam')+li('M10 -70Q-2 -84 10 -98T10 -124',a,5,'steam',1)),
ISTP:(a,b)=>many(16,i=>many(6,j=>ci(18+i*38,18+j*42,3.6,b)))+gr(80,150,pa('M-14 -96A30 30 0 1 0 14 -96V-66H-14ZM-11 -48H11V96Q0 110 -11 96Z',a),'sway')
 +gr(166,120,re(-11,-88,22,74,'#e8231f',9)+re(-4,-16,8,96,'#d5dbe0')+pa('M-7 80H7L4 98H-4Z','#d5dbe0'),'sway',1.5)+gear(470,110,56,'#d5dbe0','#4d565e','spin')+gear(556,170,34,a,'#4d565e','spinr')+gr(452,254,pa('M0 -34L30 -17V17L0 34L-30 17V-17Z','#d5dbe0')+ci(0,0,14,b),'spin',0)+gr(540,270,pa('M0 -26L23 -13V13L0 26L-23 13V-13Z',a)+ci(0,0,10,b),'spinr',0),
ISFP:(a,b)=>li('M20 90Q120 20 210 80T390 60T580 80',b,46,'draw')+li('M30 190Q90 130 160 190','#3553f0',38,'draw',2)+li('M440 210Q500 140 575 200',a,40,'draw',3)+li('M40 290Q100 250 170 300','#ffc22e',32,'draw',4)+li('M430 300Q500 270 570 310','#e83e8c',28,'draw',5)
 +[[96,116,b],[330,84,b],[505,232,a],[80,212,'#3553f0']].map(([x,y,f],i)=>re(x,y-10,10,44,f,5,'drip',i*.9)).join('')+gr(545,130,re(-7,-130,14,104,'#8a4b2a',6)+re(-10,-32,20,22,'#d5dbe0')+pa('M-11 -10H11Q14 16 0 34Q-14 16 -11 -10Z',a),'sway',0,1,24),
ESTP:(a,b)=>many(14,i=>re((i*89)%600,20+i*24,90+i%4*40,i%3?6:12,i%4?'#ffb800':'#fff',4,'zip',i*.37))+[[46,60,2.2,a],[126,190,1.3,b],[470,40,2.4,b],[420,180,1.1,a],[540,210,1.4,a]].map(([x,y,s,f],i)=>gr(x,y,pa(boltP,f),'flash',i*.55,s)).join(''),
ESFP:(a,b)=>gr(110,-20,pa('M0 0L-60 400H110Z','rgba(255,210,63,.28)'),'beam2')+gr(490,-20,pa('M0 0L-110 400H60Z','rgba(255,92,154,.35)'),'beam2',2)+pa('M0 0H120Q104 180 20 280Q30 330 0 360ZM600 0H480Q496 180 580 280Q570 330 600 360Z','#d11f6a')+pa('M40 0Q42 160 0 250V0ZM86 0Q80 150 20 262Q60 140 60 0ZM560 0Q558 160 600 250V0ZM514 0Q520 150 580 262Q540 140 540 0Z',b)
 +pa('M0 0H600V26Q575 54 550 26Q525 54 500 26Q475 54 450 26Q425 54 400 26Q375 54 350 26Q325 54 300 26Q275 54 250 26Q225 54 200 26Q175 54 150 26Q125 54 100 26Q75 54 50 26Q25 54 0 26Z',a)
 +many(26,i=>re((i*71)%500+50,-14,9,15,[a,'#ff5c9a','#a9d8ff','#fff'][i%4],2,'fall',i*.33))+re(0,336,600,24,b)+many(12,i=>ci(26+i*50,340,7,a,'twinkle',i*.3))
};
const scene=(c,live)=>`<svg class="scene${live?' live':''}" viewBox="0 0 600 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="600" height="360" fill="${PAL[c][0]}"/>${SCENE[c](PAL[c][2],PAL[c][3])}<g transform="translate(180 120) scale(2.4)">${bust(c,1)}</g></svg>`;
