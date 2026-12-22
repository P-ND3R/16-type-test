/* ---------- Questions ----------
   Each trait runs from lo (0) to hi (100). a = first half, b = second half.
   In each pair the first item points to hi and the second to lo. */
const T=[
{n:'Energy',lo:'Introverted',hi:'Extraverted',l:'I',h:'E',f:[
 {n:['Recharges alone','Recharges with people'],a:["A good night out with people leaves me with more energy than I started with.","After a full day around people, I need time alone before I feel like myself."],b:["A weekend with no social plans makes me restless.","When plans with friends get cancelled, part of me is relieved."],s:["Company costs you energy, even good company. Time alone is how you refill.","Being around people charges you up, and too much quiet drains you."]},
 {n:['Waits to be approached','Makes the first move'],a:["At a party, I walk up to people I don't know.","At an event, I stick with whoever I came with."],b:["I can get a conversation going with almost anyone.","I wait for new people to talk to me first."],s:["You let new people come to you, so some of them mistake caution for disinterest.","You start conversations with strangers without much of a warm-up."]},
 {n:['Private','Open book'],a:["People get to know me quickly.","Even people close to me are sometimes surprised by what I've been keeping to myself."],b:["I tell stories about my own life without being asked.","It takes me a long time to open up to someone."],s:["You share yourself slowly, and people have to earn the full version.","What you think and feel is on show early, so people know where they stand."]},
 {n:['Thinks, then talks','Talks to think'],a:["I work out what I think by talking about it.","I like to have my thoughts straight before I say anything."],b:["In group discussions, I'm one of the first to speak.","I often think of what I wanted to say after the conversation has moved on."],s:["You draft in your head. Fast group conversations can move on before you're ready.","You find out what you think by saying it, so your first version isn't always your final one."]},
 {n:['Prefers calm','Prefers a crowd'],a:["I like busy, loud places where a lot is happening.","Big gatherings wear me out, even when I like everyone there."],b:["I enjoy having a room's full attention.","I'd pick dinner with one close friend over a party."],s:["You're at your best in small groups and quiet places.","Noise, crowds and attention wake you up."]}]},
{n:'Focus',lo:'Observant',hi:'Intuitive',l:'S',h:'N',f:[
 {n:['Concrete','Abstract'],a:["I enjoy conversations about ideas that have no practical use.","I lose interest when a discussion gets too abstract."],b:["I notice links between subjects that seem to have nothing in common.","I'd rather talk about things that really happened than things that might."],s:["You want to know what something means in practice, and soon.","You like ideas for their own sake, useful or not."]},
 {n:['Present-minded','Imaginative'],a:["My mind wanders into made-up scenarios several times a day.","I keep my attention on what's in front of me."],b:["I can picture several ways the future could go, in detail.","Daydreaming isn't something I do much."],s:["Your attention stays on what's really there, so you catch what dreamers miss.","Part of your mind is usually somewhere else, running through what could be."]},
 {n:['Trusts experience','Trusts hunches and theory'],a:["I learn best by understanding the underlying theory.","I trust hands-on experience more than a good theory."],b:["I'll follow a hunch before I have the facts to back it up.","I need to see proof before I take an idea seriously."],s:["You believe what you've seen work. A clever argument alone won't move you.","You'll back a theory or a gut feeling before the evidence is all in."]},
 {n:['Keeps what works','Tries the new way'],a:["I'd rather invent a new way to do something than use the standard one.","If a method works, I see no reason to change it."],b:["I'm drawn to unusual or experimental art, films or music.","I prefer things that are familiar and proven."],s:["You stick with what has proved itself and save the energy for other things.","You get bored of the standard way and go looking for another."]},
 {n:['Details first','Big picture first'],a:["I understand the overall shape of something long before I know the details.","I notice small physical details that other people miss."],b:["Step-by-step instructions bore me, and I jump ahead.","I like to get the specifics right before I think about the larger plan."],s:["You build understanding from the parts up, and you spot what's off.","You see where something is heading first and fill in the parts later, or never."]}]},
{n:'Decisions',lo:'Thinking',hi:'Feeling',l:'T',h:'F',f:[
 {n:['Decides by logic','Decides by impact'],a:["When I make a hard decision, how it will affect people weighs most.","I make big decisions with my head, even when my heart disagrees."],b:["I'd choose the option that feels right over the one that looks best on paper.","A decision can be right even if it leaves everyone upset."],s:["You go with the option that holds up on paper, even when it's unpopular.","You weigh who gets helped or hurt before you weigh anything else."]},
 {n:['Blunt','Tactful'],a:["I soften criticism so it doesn't sting.","I tell people the truth even when it isn't what they want to hear."],b:["I'd hold back an honest opinion to spare someone's feelings.","People have told me I'm too blunt."],s:["You say it straight. People know it's honest, and sometimes it stings.","You cushion hard news, sometimes so well that the message gets lost."]},
 {n:['Enjoys debate','Keeps the peace'],a:["Tension between other people makes me want to smooth it over.","I enjoy a good argument."],b:["I'd let a small point go rather than start a disagreement.","When someone's reasoning is wrong, I point it out."],s:["You treat disagreement as a way to test ideas, and you don't take it personally.","Conflict costs you something, so you'll give up a point to keep things calm."]},
 {n:['Same rules for all','Case by case'],a:["Rules should bend when someone's circumstances call for it.","Fair means the same rules for everybody, no exceptions."],b:["Before I judge what someone did, I want to know what they were going through.","Good intentions don't change my view of a bad result."],s:["To you, fair means consistent. Exceptions look like favoritism.","To you, fair means looking at the person as well as the rule."]},
 {n:['Stays detached','Feels it too'],a:["When someone near me is upset, I feel it too.","When a friend brings me a problem, I go straight to solving it."],b:["I can get teary over a film, a song or a stranger's story.","I can stay detached when everybody around me is emotional."],s:["You keep a clear head around strong feelings and reach for a fix.","You pick up other people's moods, and it can be hard to put them down."]}]},
{n:'Structure',lo:'Flexible',hi:'Structured',l:'P',h:'J',f:[
 {n:['Plays it by ear','Plans ahead'],a:["I plan trips in detail before I leave.","I prefer to see where the day takes me."],b:["I like knowing today what I'll be doing next week.","I make plans at the last minute, and that suits me fine."],s:["You'd rather leave room for whatever turns up.","You feel freer once there's a plan, because the thinking is done."]},
 {n:['Keeps options open','Likes things settled'],a:["I feel better once a decision is made.","I like to keep my options open as long as I can."],b:["I settle on a choice and stop looking at alternatives.","I often change my mind after I've decided."],s:["You hold off on deciding in case something better appears.","Open questions bother you. You pick, and you move on."]},
 {n:['Relaxed about mess','Orderly'],a:["Everything I own has a place, and it's usually in it.","My space gets messy and it doesn't bother me much."],b:["I keep lists, and I use them.","I often lose track of where I put things."],s:["Mess doesn't slow you down much, though finding your keys might.","You keep your things and tasks in order, and disorder nags at you."]},
 {n:['Works in bursts','Starts early'],a:["I start work well before it's due.","I do my best work in a last-minute rush."],b:["I finish the chore before I let myself relax.","I have several half-finished projects right now."],s:["Deadlines switch you on. You get a lot done late and not much early.","You work steadily and finish with time to spare."]},
 {n:['Craves variety','Likes routine'],a:["I like my days to follow a regular pattern.","Doing the same thing every day makes me feel trapped."],b:["A sudden change of plans throws me off.","I'm happy to drop what I'm doing if something better comes up."],s:["Repetition wears you down, and a surprise is usually welcome.","A steady rhythm suits you, and sudden changes cost you more than people realize."]}]},
{n:'Stress response',lo:'Sensitive',hi:'Steady',l:'',h:'',f:[
 {n:['Replays things','Lets things go'],a:[null,"I replay awkward moments long after they happen."],b:["I rarely lie awake worrying.",null],s:["Your mind goes back over things long after everyone else has forgotten them.","You don't spend much time on worry or old embarrassments."]},
 {n:['Slow to recover','Bounces back'],a:["I bounce back quickly after a bad day.",null],b:[null,"One bad comment can ruin my mood for hours."],s:["A knock stays with you for a while.","Bad days end when they end."]},
 {n:['Self-questioning','Self-assured'],a:["I feel sure of myself even when others disagree.",null],b:[null,"I often wonder whether I'm good enough."],s:["You question yourself often. It keeps you improving, and it's tiring.","You trust your own judgment without needing it confirmed."]},
 {n:['Feels the pressure','Calm under pressure'],a:[null,"Stress gets to me easily."],b:["I stay calm when several things go wrong at once.",null],s:["Pressure gets into your body and mood quickly.","You keep working when things pile up."]}]}
];
const Q=[],add=(t,f,h,r)=>{const x=T[t].f[f][h][r];if(x)Q.push({t,f,k:r?-1:1,x})};
['a','b'].forEach((h,hi)=>{const st=[0,1,2,3];
 for(let j=0;j<10;j++){for(let k=0;k<4;k++){const f=(j+k)%5;add(k,f,h,((j<5?0:1)+f+[0,1,1,0][k]+hi)%2)}
  if(j%2&&j<8){const f=st[(j-1)/2];add(4,f,h,0);add(4,f,h,1)}}});
const HALF=44,ALL=Q.length,OPT=['Strongly disagree','Disagree','Depends','Agree','Strongly agree'];

/* ---------- Scoring ---------- */
const phi=z=>{const t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2);const p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p};
const mean=v=>v.reduce((s,x)=>s+x,0)/v.length;
const CUT=[.15,.14];
function score(a,times){
 const tr=T.map((t,k)=>{const v=[];Q.forEach((q,i)=>{if(q.t===k&&a[i]!=null)v.push({f:q.f,k:q.k,y:q.k*a[i]})});
  const m=mean(v.map(o=>o.y)),n=v.length,ss=v.reduce((s,o)=>s+(o.y-m)**2,0);
  const se=Math.sqrt((ss+4)/(n-1+4)/n),p=50+25*m,w=1.64*se*25;
  const fac=t.f.map((_,j)=>{const g=v.filter(o=>o.f===j).map(o=>o.y);return g.length?50+25*mean(g):null});
  return{p,lo:Math.max(0,p-w),hi:Math.min(100,p+w),z:m/se,close:Math.abs(p-50)<=w,fac,v}});
 const pr=tr.slice(0,4).map(t=>phi(t.z));
 const fit=CODES.map(c=>({c,p:[...c].reduce((s,ch,i)=>s*(ch===T[i].h?pr[i]:1-pr[i]),1)})).sort((x,y)=>y.p-x.p);
 const code=tr.slice(0,4).map((t,i)=>t.p>=50?T[i].h:T[i].l).join('');
 const raw=a.filter(x=>x!=null),n=raw.length;let run=0,best=0,prev;for(const x of raw){run=x===prev?run+1:1;prev=x;best=Math.max(best,run)}
 const d=[];tr.slice(0,4).forEach((t,k)=>T[k].f.forEach((_,j)=>{const P=t.v.filter(o=>o.f===j&&o.k>0),N=t.v.filter(o=>o.f===j&&o.k<0);if(P.length&&N.length)d.push(Math.abs(mean(P.map(o=>o.y))-mean(N.map(o=>o.y))))}));
 // Agreement between same-habit answers after flipping the reversed ones: about 0 for random clicking, higher for real answers.
 let hit=0,pairs=0;tr.slice(0,4).forEach((t,k)=>T[k].f.forEach((_,j)=>{const g=t.v.filter(o=>o.f===j);for(let x=0;x<g.length;x++)for(let y=x+1;y<g.length;y++){hit+=g[x].y*g[y].y;pairs++}}));
 const sq=mean(tr.slice(0,4).flatMap(t=>t.v.map(o=>o.y*o.y))),agree=sq?hit/pairs/sq:1;
 const flags=[],clash=mean(d),lean=mean(raw),ms=(times||[]).filter(x=>x>0).sort((x,y)=>x-y),med=ms[ms.length>>1];
 if(best>=11)flags.push(`You gave the same answer ${best} times in a row, which usually means autopilot.`);
 if(sq>1.45&&agree<(n>=ALL?CUT[1]:CUT[0]))flags.push('You often agreed with a statement and also with its opposite, or disagreed with both.');
 if(Math.abs(lean)>.7)flags.push(`You ${lean>0?'agreed':'disagreed'} with most statements, whichever way they were worded.`);
 if(raw.filter(x=>x===0).length>n*.6)flags.push('You chose "Depends" for most of the questions, which pulls every score to the middle.');
 if(med&&med<1100)flags.push('Half your answers took about a second or less, which is faster than most people can read the question.');
 return{tr,fit,code,flags,n,agree,sq}}

