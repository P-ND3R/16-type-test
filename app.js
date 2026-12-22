/* ---------- State ---------- */
const $=i=>document.getElementById(i),KEY='sixteen-v1',LIBS=['types','traits','functions','history','accuracy'];
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const fresh=()=>({a:Array(ALL).fill(null),t:Array(ALL).fill(0),i:0,v:'quiz',seenHalf:false,shown:false,pair:null});
let S=fresh(),shownAt=0,lock=false,awake=-1;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const done=()=>S.a.filter(x=>x!=null).length,enough=()=>S.a.slice(0,HALF).every(x=>x!=null);
const tint=c=>`--tb:${PAL[c][0]};--tf:${PAL[c][1]}`;
const and=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];

/* ---------- Quiz ---------- */
$('scale').innerHTML=OPT.map((o,i)=>`<button id="o${i}" aria-pressed="false">${o}</button>`).join('');
$('crowd').innerHTML=CODES.map(()=>'<div></div>').join('');
function wake(){const w=Math.floor(done()/ALL*16);if(w===awake)return;
 [...$('crowd').children].forEach((d,i)=>{const on=i<w;if(awake<0||on!==(i<awake)){d.innerHTML=face(CODES[i],on);d.className=on?(awake<0?'on':'on up'):''}});awake=w}
function quiz(dir){
 const half=S.v==='half',n=done();wake();
 $('bar').firstChild.style.transform=`scaleX(${n/ALL})`;
 $('count').textContent=half?'44 of 88 answered':`Question ${S.i+1} of ${ALL}`;
 $('text').textContent=half?"You're halfway":Q[S.i].x;
 $('scale').hidden=$('nav').hidden=$('hint').hidden=half;$('half').hidden=!half;
 OPT.forEach((_,i)=>$('o'+i).setAttribute('aria-pressed',S.a[S.i]===i-2));
 $('back').disabled=S.i===0;$('next').disabled=S.a[S.i]==null;$('see').hidden=!enough();
 $('card').className=dir?(dir>0?'in-r':'in-l'):'';shownAt=performance.now()}
function move(dir,fn){if(lock)return;lock=true;$('card').className=dir>0?'go-l':'go-r';setTimeout(()=>{lock=false;fn();save();S.v==='done'?finish():quiz(dir)},calm()?0:130)}
function step(){move(1,()=>{if(S.i===HALF-1&&!S.seenHalf&&S.a[HALF]==null){S.v='half';S.seenHalf=true}else if(S.i>=ALL-1)S.v='done';else S.i++})}
function pick(x){if(lock||S.v!=='quiz')return;
 if(!S.t[S.i])S.t[S.i]=Math.round(performance.now()-shownAt);
 S.a[S.i]=x-2;S.shown=false;OPT.forEach((_,i)=>$('o'+i).setAttribute('aria-pressed',i===x));save();
 lock=true;setTimeout(()=>{lock=false;step()},calm()?80:150)}
OPT.forEach((_,i)=>$('o'+i).onclick=()=>pick(i));
$('back').onclick=()=>{if(S.i)move(-1,()=>{S.i--})};
$('next').onclick=()=>{if(S.a[S.i]!=null)step()};
$('more').onclick=()=>move(1,()=>{S.v='quiz';S.i=HALF});
$('quick').onclick=$('see').onclick=()=>{if(lock)return;S.v='done';save();finish()};
addEventListener('keydown',e=>{if($('quiz').hidden||S.v!=='quiz'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||/TEXTAREA|INPUT|SELECT/.test(e.target.tagName))return;
 if(/^[1-5]$/.test(e.key))pick(+e.key-1);else if(e.key==='ArrowLeft'||e.key==='Backspace')$('back').click();else if(e.key==='ArrowRight')$('next').click()});
const readup=[['types','All 16 types','Full profiles, lookalikes and a compare tool'],['traits','What each trait measures','And the myths about each one'],['history','Where the types came from','From four humors to dating bios'],['accuracy','How accurate is it?','The scoring, the research and the limits']];
$('more-reading').innerHTML=readup.map(([h,t,d],i)=>`<a href="#${h}">${face(['ENFP','ISTP','INFJ','ESTJ'][i])}<div><strong>${t}</strong><span>${d}</span></div></a>`).join('');

/* ---------- Reveal ---------- */
function finish(){if(S.shown||calm()){S.shown=true;save();return route()}
 S.shown=true;save();
 const R=score(S.a,S.t),c=R.code,o=document.createElement('div');o.id='reveal';
 o.innerHTML=`<div class="disc" style="background:${PAL[c][0]}"></div><div class="who">${face(c)}</div><div class="let" aria-hidden="true">${[0,1,2,3].map(()=>'<span></span>').join('')}</div><button>Skip</button>`;
 document.body.append(o);
 const sp=[...o.querySelectorAll('.let span')],t0=performance.now();let set=0,over=false;
 const tm=setInterval(()=>{const n=Math.min(4,Math.floor((performance.now()-t0)/620));
  sp.forEach((s,i)=>{if(i>=n)s.textContent=Math.random()<.5?T[i].l:T[i].h});
  while(set<n){sp[set].textContent=c[set];sp[set].className='ok';set++}
  if(set===4){clearInterval(tm);setTimeout(()=>o.classList.add('full'),380);setTimeout(end,2000)}},70);
 const end=()=>{if(over)return;over=true;clearInterval(tm);route();o.remove()};
 o.querySelector('button').onclick=end;o.querySelector('button').focus()}

/* ---------- Shared pieces ---------- */
const side=(t,p)=>p>=50?t.hi:t.lo,pc=p=>Math.round(p>=50?p:100-p);
const word=t=>{const d=Math.abs(t.p-50);return t.close?'too close to call':d<10?'slight lean':d<25?'clear preference':'strong preference'};
const hero=(c,main,extra)=>`<section class="hero" style="${tint(c)}"><div class="art">${scene(c,1)}</div><div class="txt"><div class="big" role="text" aria-label="${c}">${[...c].map(l=>`<span aria-hidden="true">${l}</span>`).join('')}</div><h1 tabindex="-1">${TY[c].n}</h1><p class="lead">${TY[c].t}</p>${main||''}${extra||''}</div></section>`;
const prof=c=>{const y=TY[c],m=MORE[c],ul=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`,b=(h,x)=>`<div><h3>${h}</h3>${x}</div>`,p=x=>`<p>${x}</p>`;
 return `<div class="prof"><div class="wide">${y.o.map(p).join('')}</div>${b('What comes easily',ul(y.s))}${b('What trips you up',ul(y.b))}${b('An ordinary day',p(m.d))}${b('Under stress',p(y.p))}${b('Love',p(y.r))}${b('Friendship',p(m.fr))}${b('Work',p(y.w))}${b('In charge',p(m.bo))}${b('One thing to try',p(y.g))}${b(`Getting along with an ${c}`,p(y.h))}${b(`Easily mistaken for: <a href="#${m.m[0].toLowerCase()}">${m.m[0]}</a>`,p(m.m[1]))}</div>`};
const stackHtml=c=>`<div class="stack" style="${tint(c)}">${stack(c).map((f,i)=>`<div><strong>${f}</strong><span>${FUN[f][0]}. ${['Leads','Supports','Relief','Weak spot'][i]}</span></div>`).join('')}</div>`;
const flipCode=(c,k)=>[...c].map((l,i)=>i===k?(l===T[i].h?T[i].l:T[i].h):l).join('');
const near=c=>`<div class="near">${[0,1,2,3].map(k=>{const o=flipCode(c,k);return `<a href="#${o.toLowerCase()}">${face(o)}<div><strong>${o}</strong><span>${TY[o].n}. ${o[k]===T[k].h?T[k].hi:T[k].lo} where you're ${(c[k]===T[k].h?T[k].hi:T[k].lo).toLowerCase()}.</span></div></a>`}).join('')}</div>`;
const cards=()=>`<div class="cards">${CODES.map(c=>`<a href="#${c.toLowerCase()}" style="${tint(c)}">${scene(c)}<div><strong>${c}</strong><b>${TY[c].n}</b><span>${TY[c].t}</span></div></a>`).join('')}</div>`;
const track=(p,lo,hi)=>`<div class="track">${lo==null?'':`<i style="left:${lo}%;width:${hi-lo}%"></i>`}<b style="left:clamp(9px,${p}%,calc(100% - 9px))"></b></div>`;

/* ---------- Results ---------- */
function traitHtml(t,r,k){
 const main=k<4,up=r.p>=50,exact=Math.round(r.p)===50;
 const rows=t.f.map((f,j)=>{const p=r.fac[j];if(p==null)return'';const mid=Math.abs(p-50)<7,hi=p>=50,odd=main&&hi!==up&&Math.abs(p-50)>=12;
  return `<div class="facet"><div class="poles"><span class="${!mid&&!hi?'on':''}">${f.n[0]}</span><span class="${!mid&&hi?'on':''}" style="text-align:right">${f.n[1]}</span></div>${track(p)}<p>${mid?'You sit between these two, or it depends on the day.':f.s[+hi]}${odd?` <mark>Unusual for ${up?t.h:t.l}</mark>`:''}</p></div>`}).join('');
 const loP=Math.round(r.lo),hiP=Math.round(r.hi),A=up?loP:100-hiP,B=up?hiP:100-loP;
 return `<div class="trait look"><div><div class="score"><span class="big">${pc(r.p)}%</span><h3>${exact?'Split down the middle':side(t,r.p)}</h3></div>${track(r.p,r.lo,r.hi)}<div class="poles"><span>${t.lo}</span><span>${t.hi}</span></div><p style="margin-top:12px"><strong>${t.n}: ${word(r)}.</strong> The likely range is ${A}% to ${B}% ${side(t,r.p).toLowerCase()}${r.close&&main?`, which crosses the middle. Read ${t.l} and ${t.h} descriptions and keep what fits`:''}.</p></div><div>${rows}</div></div>`}
const summary=R=>[`${R.code}, ${TY[R.code].n}`,...R.tr.map((t,k)=>`${T[k].n}: ${pc(t.p)}% ${side(T[k],t.p)}${t.close?' (too close to call)':''}`),`Best fits: ${R.fit.slice(0,3).map(f=>`${f.c} ${Math.round(f.p*100)}%`).join(', ')}`,`Based on ${R.n} questions. Free 16-type personality test.`].join('\n');
function results(el){
 const R=score(S.a,S.t),c=R.code,y=TY[c],cl=R.tr.slice(0,4).map((t,i)=>t.close?`${T[i].l}/${T[i].h}`:0).filter(Boolean),st=R.tr[4],odd=[];
 R.tr.slice(0,4).forEach((t,k)=>T[k].f.forEach((f,j)=>{const p=t.fac[j];if(p!=null&&(p>=50)!==(t.p>=50)&&Math.abs(p-50)>=12)odd.push(f.n[+(p>=50)].toLowerCase())}));
 const sure=!cl.length?'All four letters came out clearly, so this is a solid fit.':cl.length===4?'All four letters are too close to call. Trust the percentages below more than the type.':`${and(cl)} ${cl.length>1?'are':'is'} too close to call, so read your runner-up types as well.`;
 const best=R.fit.slice(0,4).filter((f,i)=>i<2||f.p>=.03),run=best.find(f=>f.c!==c)||R.fit.find(f=>f.c!==c);
 const stT=st.close?"You're near the middle. Some stress rolls off you and some doesn't, and it probably depends on what's at stake.":st.p>=50?"Pressure and criticism don't shake you for long. The risk is missing a real warning, or not noticing when someone near you is struggling more than you would.":"You feel stress and criticism more strongly than most people. It can make you alert and conscientious, and it means rest and reassurance matter more for you.";
 el.innerHTML=hero(c,`<p>${sure}</p>`,`<div class="row"><button id="copy">Copy my result</button>${R.n<ALL?'<button id="cont">Answer the rest</button>':''}<button id="edit">Change answers</button><button id="again">Start over</button></div><textarea id="out" hidden readonly aria-label="Your result as text"></textarea>`)
 +`<section class="band panel"><h2>Your traits</h2><p>Based on ${R.n} of ${ALL} questions. The dot is your score and the shaded bar is its likely range.${R.n<ALL?' Answering the rest should narrow it.':''}</p>${T.slice(0,4).map((t,k)=>traitHtml(t,R.tr[k],k)).join('')}</section>
<section class="band"><div class="two"><div class="look"><h2>How well each type fits</h2><p>An estimate of how often you'd land on each type if you retook the test and your answers varied as much as they did today.</p>${best.map(f=>`<div class="fit"><a href="#${f.c.toLowerCase()}">${f.c}</a><div style="width:${Math.max(1,f.p*100)}%"></div><span>${f.p<.01?'<1':Math.round(f.p*100)}%</span></div>`).join('')}<div class="row" style="margin-top:18px"><button id="cmp">Compare ${c} and ${run.c}</button></div></div>
<div><h2>${R.flags.length?'Your answers look shaky':'Your answers hold together'}</h2><p>${R.flags.length?R.flags.join(' ')+' Take this result lightly, and try again when you have ten quiet minutes.':"Questions asked from opposite directions got matching answers, and there's no sign of rushing or autopilot."}</p><p>${odd.length?`You break from a typical ${c} in ${odd.length===1?'one habit':odd.length+' habits'}: ${and(odd)}. Where the profile disagrees with ${odd.length===1?'that':'those'}, believe the detail scores.`:`None of your detail scores pull hard against your letters, so the ${c} profile should read fairly true.`}</p></div></div></section>
<section class="band panel"><h2>Your profile</h2>${prof(c)}</section>
<section class="band"><h2>How stress hits you</h2><p>This isn't part of your four letters. Two people with the same type can be very different here.</p>${traitHtml(T[4],st,4)}<p style="margin-top:18px">${stT}</p></section>
<section class="band panel"><h2>Your nearest neighbors</h2><p>Each one is a single letter away from you.</p>${near(c)}</section>`;
 $('copy').onclick=async()=>{const x=summary(R);try{await navigator.clipboard.writeText(x);$('copy').textContent='Copied'}catch{$('out').hidden=false;$('out').value=x;$('out').select()}};
 $('cmp').onclick=()=>{S.pair=[c,run.c];save();location.hash='compare'};
 if($('cont'))$('cont').onclick=()=>{S.v='quiz';S.seenHalf=true;S.i=S.a.findIndex(x=>x==null);save();route()};
 $('edit').onclick=()=>{S.v='quiz';S.i=0;save();route()};
 $('again').onclick=e=>{const b=e.currentTarget;if(b.dataset.s){S=fresh();save();route()}else{b.dataset.s=1;b.textContent='Erase my answers?'}}}

/* ---------- Library pages ---------- */
const nudge=()=>done()<HALF?"<p>If you haven't taken the test yet, do that first. It's hard to answer honestly once you've picked a favorite.</p>":'';
const PAGES={
types(el){const p=S.pair||['INTJ','ENFP'],sel=(id,v)=>`<div><select id="${id}" aria-label="${id==='pa'?'First type':'Second type'}">${CODES.map(c=>`<option${c===v?' selected':''}>${c}</option>`).join('')}</select></div>`;
 el.innerHTML=`<section class="band"><h1 tabindex="-1">All sixteen types</h1><p>Every profile is here in full. Look closely and the faces follow the letters: open mouths are extraverted, upturned eyes are intuitive, square jaws are thinking and wild hair is flexible.</p>${nudge()}${cards()}</section><section class="band panel" id="compare-box"><h2>Compare two types</h2><p>Use it for you and a friend, or for two types you're stuck between.</p><div class="vs">${sel('pa',p[0])}${sel('pb',p[1])}<div id="fa"></div><div id="fb"></div></div><div id="cmpout" aria-live="polite"></div></section>`;
 const go=()=>{const a=$('pa').value,b=$('pb').value;S.pair=[a,b];save();$('fa').innerHTML=scene(a,1);$('fb').innerHTML=scene(b,1);
  const n=[...a].filter((l,i)=>l===b[i]).length;
  $('cmpout').innerHTML=`<p><strong>${a} is ${TY[a].n}, and ${b} is ${TY[b].n}.</strong> ${a===b?'Same type on both sides. You still might not be alike, since two people can share four letters and differ on every detail score.':n===0?'You share no letters, so you may find each other fascinating, tiring or both.':`You share ${n} of four letters.`}</p>`+T.slice(0,4).map((t,k)=>{const s=a[k]===b[k],lo=a[k]===t.l?a:b,hi=lo===a?b:a;return `<div class="line"><strong>${t.n}: ${s?'both '+(a[k]===t.h?t.hi:t.lo).toLowerCase():'different'}</strong><p>${s?PAIR[k].same[+(a[k]===t.h)]:PAIR[k].diff.replace('{l}',lo).replace('{h}',hi)}</p></div>`}).join('')};
 $('pa').onchange=$('pb').onchange=go;go()},
traits(el){el.innerHTML=`<section class="band"><h1 tabindex="-1">What the test measures</h1><p>Four traits make the letters, and a fifth covers stress. Each one is a sliding scale, and most people sit somewhere in the inner part of it. Under each trait are the narrower habits that the test scores separately.</p></section>`
 +T.map((t,k)=>{const r=READ[k],ex=[['ISFP','ESFP'],['ISTJ','INTJ'],['ENTJ','ENFJ'],['INTP','INTJ']][k];return `<section class="band ${k%2?'':'panel'}"><div class="tr"><div><h2>${t.lo} or ${t.hi.toLowerCase()}</h2><p><strong>${r.q}</strong></p>${r.p.map(x=>`<p>${x}</p>`).join('')}${ex?`<div class="pic2">${ex.map(c=>face(c)).join('')}</div>`:''}</div><div><h3 style="margin-bottom:10px">The habits inside it</h3>${t.f.map(f=>`<div class="ends"><div><b>${f.n[0]}</b>${f.s[0]}</div><div><b>${f.n[1]}</b>${f.s[1]}</div></div>`).join('')}</div><div><h3>The usual mix-up</h3><p>${r.my}</p></div><div><h3>If you're near the middle</h3><p>${r.mid}</p><p>${r.b}</p></div></div></section>`}).join('')},
functions(el){el.innerHTML=`<section class="band"><h1 tabindex="-1">The eight functions</h1><p>Go deep enough into type forums and people stop saying INTJ and start saying Ni-Te. This is the older layer underneath the letters. Jung described four mental functions, and each can point outward or inward, which makes eight.</p><p>Read it as a way of thinking about yourself. It hasn't held up well as science: critics who've tested it, including researchers who like the four letters, report that the function order adds little beyond the letters themselves. That's why this test doesn't score it.</p></section>
<section class="band panel"><div class="funs">${Object.entries(FUN).map(([k,[n,d]])=>`<div><strong>${k}</strong><p><b>${n}.</b> ${d}</p></div>`).join('')}</div></section>
<section class="band"><h2>How the letters turn into an order</h2><div class="two"><div><p>The last letter says which function faces the outside world. For J types it's the decision letter, T or F. For P types it's the attention letter, S or N. The other one faces inward.</p><p>Extraverts lead with the outward one and introverts lead with the inward one. The third is the opposite of the second, and the fourth is the opposite of the first. The fourth is supposed to be the one that trips you up under stress.</p></div><div><h3>Worked example: INTJ</h3>${stackHtml('INTJ')}</div></div>
<div class="orders">${CODES.map(c=>`<a href="#${c.toLowerCase()}"><span>${c}</span><span>${stack(c).join(' ')}</span></a>`).join('')}</div></section>`},
history(el){el.innerHTML=`<section class="band"><h1 tabindex="-1">Where the types came from</h1><p>A Swiss psychiatrist had a theory, a mother and daughter in America turned it into a questionnaire, and a publisher turned that into a business. The idea is about a hundred years old. The paywall is newer.</p></section><section class="band panel"><div class="time look">${PAST.map(([d,h,p])=>`<div><b>${d}</b><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>${sources([0,1])}</section>`},
accuracy(el){el.innerHTML=`<section class="band"><h1 tabindex="-1">How accurate is it?</h1><p>The percentages are a fair summary of what you told the test. The four letters are a rounded-off version of them, and rounding loses the most for people near the middle.</p>
<div class="two" style="margin-top:28px"><div><h2>Why types flip</h2><p>Move the slider to where someone really sits on one trait. The bar shows how often a 20-question score would hand them each letter.</p><label for="sl"><strong id="sltxt"></strong></label><input id="sl" type="range" min="20" max="80" value="54"></div><div><div class="flip"><div id="fl"></div><div id="fr"></div></div><p id="fltxt" style="margin-top:14px" aria-live="polite"></p><p class="hint">Assumes a typical margin of about 5.5 points either way.</p></div></div></section>
<section class="band panel"><div class="two"><div><h2>How the scoring works</h2></div><div><p>Each of the four main traits gets 20 questions across five narrower habits. Half are worded in the opposite direction, so agreeing with everything pushes you to the middle instead of toward a type.</p><p>Your percentage is your position between two poles. 50 is the middle of the scale, and it isn't a ranking against other people. The shaded range comes from how much your own answers varied. If it crosses the middle, the test says that letter is too close to call.</p><p>The test also looks for signs of autopilot: long runs of the same answer, agreeing with opposites, and answering faster than anyone can read. If it finds some, it tells you.</p></div>
<div><h2>What it can't tell you</h2></div><div><p>These questions are new and haven't been checked against a large group of test-takers. Nobody has measured how stable they are over months, or how well they match other tests.</p><p>It only knows what you say about yourself. People who know you well may see something different, and they may be right.</p><p>It isn't a diagnosis. Nobody should hire, reject or date anyone because of it. This test is independent and has no connection to any commercial one.</p></div>
<div><h2>What researchers say</h2></div><div><p>The criticism is mostly about the boxes. Scores on these traits pile up in the middle and don't form two separate groups, so a hard cut-off puts very similar people in different types. One well-known critique says up to half of people can get a different type on a retest about five weeks later. Defenders reply that this leans on older studies, and that the scores behind the letters are steadier than that.</p><p>The traits themselves do better. In 1989 McCrae and Costa found that the four scales line up with four of the Big Five, the model most researchers use, and found no support for separate types.</p>${sources([2,3,4])}</div>
<div><h2>How to spot a bad test</h2></div><div><ul><li>It asks for money or an email after you've answered everything.</li><li>Every statement points the same way, so agreeing always scores.</li><li>It gives you letters without saying how close they were.</li><li>The profile is all compliments. In a famous 1949 classroom experiment, Bertram Forer gave every student the same vague personality sketch, and they rated it over 4 out of 5 for accuracy.</li><li>It claims to know who you should marry.</li></ul></div></div></section>
<section class="band"><h2 style="margin-bottom:18px">Questions people ask</h2>${FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`;
 const up=()=>{const v=+$('sl').value,p=phi((v-50)/5.5),P=Math.round(p*100),same=Math.round((p*p+(1-p)**2)*100);$('sltxt').textContent=v===50?'Exactly in the middle':v>50?`${v}% extraverted`:`${100-v}% introverted`;
  $('fl').style.width=100-P+'%';$('fr').style.width=P+'%';$('fl').textContent=100-P>11?`I ${100-P}%`:'';$('fr').textContent=P>11?`E ${P}%`:'';$('fltxt').textContent=`Take the test twice, and the letter matches about ${same}% of the time.`};
 $('sl').oninput=up;up()}
};
const SRC=[['https://en.wikipedia.org/wiki/Myers%E2%80%93Briggs_Type_Indicator','Overview of the original indicator and its history, Wikipedia'],['https://eu.themyersbriggs.com/en/tools/MBTI/Myers-Briggs-history',"The publisher's own timeline"],['https://pubmed.ncbi.nlm.nih.gov/2709300/','McCrae and Costa, 1989, Journal of Personality'],['https://www.indiana.edu/~jobtalk/Articles/develop/mbti.pdf','Pittenger, 1993, on retest results'],['https://www.psychologytoday.com/za/blog/my-brothers-keeper/202002/in-defense-the-myers-briggs','A defense of the indicator, Psychology Today']];
const sources=a=>`<p class="hint" style="margin-top:14px">Sources: ${a.map(i=>`<a href="${SRC[i][0]}">${SRC[i][1]}</a>`).join('; ')}.</p>`;
function typePage(el,c){const i=CODES.indexOf(c),pv=CODES[(i+15)%16],nx=CODES[(i+1)%16];
 el.innerHTML=hero(c,'',`<div class="row"><a class="btn" href="#${pv.toLowerCase()}">Previous: ${pv}</a><a class="btn" href="#${nx.toLowerCase()}">Next: ${nx}</a></div>`)
 +`<section class="band panel">${prof(c)}</section><section class="band"><div class="two"><div><h2>The function order</h2><p>In the older theory, an ${c} leads with ${FUN[stack(c)[0]][0].toLowerCase()} and leans on ${FUN[stack(c)[1]][0].toLowerCase()}. <a href="#functions">What this means, and why to be careful with it</a>.</p></div><div>${stackHtml(c)}</div></div></section><section class="band panel"><h2>One letter away</h2><p>If this nearly fits, try these.</p>${near(c)}<div class="row" style="margin-top:26px"><a class="btn" href="#types">All sixteen types</a><a class="btn go" href="#test">${done()>=HALF?'Back to my result':'Take the test'}</a></div></section>`}

/* ---------- Routing ---------- */
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const x=e.target;x.classList.add('seen');io.unobserve(x);setTimeout(()=>x.classList.remove('seen'),1700)}}),{threshold:.15}):null;
let was=null,settle=0; // entry animations are removed once played, so a paused browser still ends on the true values
function route(){
 const h=location.hash.slice(1).toLowerCase(),c=CODES.find(x=>x.toLowerCase()===h),lib=c||h==='compare'||LIBS.includes(h),res=!lib&&S.v==='done',pg=$('page'),key=lib?h:res?'result':'quiz';
 $('quiz').hidden=$('extra').hidden=lib||res;pg.hidden=!(lib||res);
 if(!lib&&!res){pg.innerHTML='';quiz()}
 else{pg.classList.remove('view');void pg.offsetWidth;if(c)typePage(pg,c);else if(res)results(pg);else PAGES[h==='compare'?'types':h](pg);pg.classList.add('view');clearTimeout(settle);settle=setTimeout(()=>pg.classList.remove('view'),950);
  pg.querySelectorAll('.look').forEach(e=>io?.observe(e))}
 document.querySelectorAll('nav a').forEach(a=>{const k=a.hash.slice(1),on=k===(c||h==='compare'?'types':lib?h:'test');on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');if(on&&was)a.scrollIntoView({block:'nearest',inline:'center'})});
 if(was!==null&&was!==key){scrollTo(0,0);pg.querySelector('h1')?.focus({preventScroll:true})}
 if(h==='compare')$('compare-box').scrollIntoView();
 was=key}
addEventListener('hashchange',route);
const start=d=>{let s=d;if(!s?.a)try{s=JSON.parse(localStorage.getItem(KEY))}catch{}
 if(s?.a?.length===ALL)S={...fresh(),...s};if(S.v==='done'&&!enough())S.v='quiz';route()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>S);
hot?.ready?hot.ready(start):start(hot?.data);
