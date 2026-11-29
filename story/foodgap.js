/* Raider CivicsLab story: "Can food banks fill the gap?"  Ratios, percent of a whole, a geometric series (the spending
   multiplier) and testing claims from both sides, told through SNAP changes and Colorado food banks, Thanksgiving 2026.
   Written Nov 29, 2026; all figures checked that day. House rules: programs and laws are named, parties are not; each side's
   strongest case is shown and tested the same way, including the bishops'; value questions are not scored.
   Sources: Feeding America ("for every meal the network provides, SNAP provides nine"; nearly 6 billion meals a year, Axios
   2025). USDA ERS (FY2025 SNAP $101.7 billion, 42.1 million people a month; June 2026) and CRS ($188.30 per person per month).
   CBO (One Big Beautiful Bill Act, 2025: about $186 billion less SNAP spending over 2025-2034; work-requirement changes reduce
   participation by about 2.4 million people in an average month). USDA data via CBPP: 37.4 million participants in March 2026.
   USDA ERS (2019): $1 billion more SNAP in a slowing economy raises GDP by $1.54 billion; general government spending
   multipliers 0.8-1.5. USDA FNS: FY2024 payment error rate 10.93%, FY2025 10.62% ($10.1 billion); error rates count over- and
   underpayments and are not a measure of fraud. Cost share from FY2028: 0% under 6%, 5% for 6-7.99%, 10% for 8-9.99%, 15% at
   10% or more. Colorado: FY2024 9.97% (CDHS: 10% share, about $120-140 million a year); FY2025 10.09%. Chairs of the House and
   Senate Agriculture Committees (2025 joint statement on FY2024 error rates) on state incentives. USCCB (June 2025) on the SNAP changes. Denver Inner City Parish:
   45% more traffic during the November 2025 benefit pause (CPR News). */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow}=Story.h;
const W=1200,H=600;
const C={ink:'#26262b',soft:'#62626a',rj:'#C11430',snap:'#2f6db5',fb:'#e08a1e',green:'#1f7a45',plate:'#f4f1ea',gold:'#a77d16'};
const bg=(ctx,c)=>{ctx.fillStyle=c||'#f4f6f8';ctx.fillRect(0,0,W,H);};
function plate(ctx,x,y,r,col,a){ctx.save();ctx.globalAlpha=a==null?1:a;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle='#d8d2c4';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle=C.plate;ctx.beginPath();ctx.arc(x,y,r*.72,0,7);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.arc(x-r*.18,y-r*.1,r*.3,0,7);ctx.fill();ctx.fillStyle='#7aa35a';ctx.beginPath();ctx.ellipse(x+r*.25,y+r*.15,r*.22,r*.14,.5,0,7);ctx.fill();ctx.restore();}
function person(ctx,x,y,s,col,a){ctx.save();ctx.globalAlpha=a==null?1:a;ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y-10*s,5*s,0,7);ctx.fill();rr(ctx,x-6*s,y-4*s,12*s,16*s,4*s);ctx.fill();ctx.restore();}

/* ---------- step 2: the plates ---------- */
function drawPlates(ctx,S){bg(ctx,'#fbf8f1');const cut=S.v.cut/100,need=9*cut;
  txt(ctx,'10 meals of help',440,52,{s:20,w:800,c:C.ink,a:'center'});
  for(let i=0;i<10;i++){const x=110+i*74,y=130,fbk=i===9,lost=fbk?0:clamp(need-(8-i),0,1);plate(ctx,x,y,30,fbk?C.fb:C.snap,1-.78*lost);}
  txt(ctx,'9 from SNAP',110+4*74,186,{s:15,w:700,c:C.snap,a:'center'});txt(ctx,'1 from food banks',110+9*74,186,{s:15,w:700,c:C.fb,a:'center'});
  // the food bank's stack has to grow
  const bx=560,by=520,unit=60;ctx.fillStyle='#eee5d3';ctx.fillRect(80,by,780,6);
  txt(ctx,'Food banks today',220,by+30,{s:15,w:700,c:C.ink,a:'center'});ctx.fillStyle=C.fb;rr(ctx,180,by-unit,80,unit,6);ctx.fill();txt(ctx,'1',220,by-unit/2+6,{s:16,w:800,c:'#fff',a:'center'});
  const hh=unit*(1+need);ctx.fillStyle=C.fb;rr(ctx,bx,by-unit,80,unit,6);ctx.fill();ctx.fillStyle='rgba(224,138,30,.45)';rr(ctx,bx,by-hh,80,hh-unit,6);ctx.fill();
  ctx.strokeStyle=C.fb;ctx.setLineDash([5,4]);ctx.strokeRect(bx,by-hh,80,hh-unit);ctx.setLineDash([]);
  txt(ctx,'Food banks needed to fill the gap',bx+40,by+30,{s:15,w:700,c:C.ink,a:'center'});txt(ctx,'+'+Math.round(need*100)+'%',bx+130,by-hh+24,{s:22,w:800,c:C.rj});
  if(S.v.cut>0)arrow(ctx,270,by-unit/2,bx-10,by-unit/2,{c:C.soft,lw:2});}

/* ---------- step 3: people ---------- */
const PEOPLE={y25:{n:42.1,l:'FY2025 average (USDA)'},cbo:{n:42.1-2.4,l:'CBO: −2.4 million from work-rule changes'},mar26:{n:37.4,l:'March 2026 actual (USDA data)'}};
function drawPeople(ctx,S){bg(ctx);const P=PEOPLE[S.v.pp],n=P.n;txt(ctx,'People getting SNAP in a month: 1 figure = 1 million people',440,46,{s:17,w:800,c:C.ink,a:'center'});
  for(let i=0;i<43;i++){const x=80+(i%11)*72,y=130+Math.floor(i/11)*96;const on=i<Math.floor(n),part=i===Math.floor(n)?n-Math.floor(n):0;
    person(ctx,x,y,2.4,i<42.1?(on?C.snap:'#c6cbd2'):'#eef0f2',on?1:part?.5:i<42.1?.35:0);}
  pill(ctx,P.l+': '+n.toFixed(1)+' million',440,540,{s:16,bg:'#fff',bd:C.snap,c:C.snap});}

/* ---------- step 4: follow the dollar ---------- */
function drawDollar(ctx,S){bg(ctx,'#f6f8f4');const m=S.v.eco==='slow'?.35:.15,R=S.v.rounds;let sum=0;
  txt(ctx,'Follow $1 of SNAP through the town',440,46,{s:18,w:800,c:C.ink,a:'center'});
  const who=['family buys groceries','grocer pays a worker','worker buys at a shop','shop owner spends','…'];
  for(let k=0;k<5;k++){const v=Math.pow(m,k),on=k<R;if(on)sum+=v;const x=90+k*160,h=260*v;
    ctx.fillStyle=on?(k?C.green:C.snap):'#e2e6ea';rr(ctx,x,400-h,110,Math.max(4,h),8);ctx.fill();txt(ctx,'$'+v.toFixed(2),x+55,400-h-10,{s:16,w:800,c:on?C.ink:'#9aa1ab',a:'center'});
    txt(ctx,who[k],x+55,428,{s:13,w:600,c:on?C.ink:'#9aa1ab',a:'center'});if(k<4&&on&&k+1<R)arrow(ctx,x+112,400-h/2,x+158,400-260*Math.pow(m,k+1)/2,{c:C.soft,lw:2});}
  txt(ctx,'Total activity so far: $'+sum.toFixed(2)+(R>=5?' (and a little more after that)':''),440,486,{s:20,w:800,c:C.green,a:'center'});
  txt(ctx,S.v.eco==='slow'?'Slowing economy: people spend most extra money right away':'Strong economy: more of each dollar is saved or crowds out other spending',440,520,{s:14,c:C.soft,a:'center'});
  if(S.v.verdict){ctx.fillStyle='#fff';rr(ctx,120,544,640,46,10);ctx.fill();ctx.strokeStyle=C.gold;ctx.lineWidth=2;ctx.stroke();txt(ctx,'Claim “$1.50 to $1.80”: PARTLY SUPPORTED. USDA: about $1.54, in a slowdown.',440,573,{s:15,w:800,c:C.gold,a:'center'});}}

/* ---------- step 5: both sides, tested the same way ---------- */
const tier=e=>e<6?0:e<8?5:e<10?10:15;
function drawSides(ctx,S){bg(ctx);const e=S.v.err,t=tier(e),base=1.3;   // Colorado benefits, about $1.3 billion a year (CDHS: 10% ≈ $120-140 million)
  const L={x:20,y:20,w:420,h:560},R={x:460,y:20,w:420,h:560};
  [[L,'Supporters of the 2025 changes',C.snap],[R,'The U.S. bishops and food banks',C.rj]].forEach(([b,t1,c])=>{ctx.fillStyle='#fff';rr(ctx,b.x,b.y,b.w,b.h,14);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=2;ctx.stroke();txt(ctx,t1,b.x+b.w/2,b.y+30,{s:17,w:800,c,a:'center'});});
  const line=(b,y,s,o)=>txt(ctx,s,b.x+20,y,Object.assign({s:14,c:C.ink},o||{}));
  line(L,L.y+66,'The case: “states have had little incentive to',{w:700});line(L,L.y+86,'properly administer their SNAP programs.”',{w:700});line(L,L.y+106,'(Chairs, House and Senate Agriculture Committees, 2025)',{s:12,c:C.soft});line(L,L.y+128,'The U.S. paid 100% of benefits; make states share it.');
  line(L,L.y+166,'Tested:',{w:800,c:C.green});line(L,L.y+188,'✓ FY2025 error rate: 10.62% ($10.1 billion).');line(L,L.y+208,'⚠ Counts underpayments too, and USDA says it is');line(L,L.y+228,'   not a measure of fraud.');
  // Colorado calculator
  line(L,L.y+276,'Try Colorado (FY2024 9.97%, FY2025 10.09%):',{w:700});
  ctx.fillStyle='#eef0f2';rr(ctx,L.x+20,L.y+296,380,24,12);ctx.fill();[6,8,10].forEach(v=>{const x=L.x+20+380*v/15;ctx.fillStyle='#9aa1ab';ctx.fillRect(x-1,L.y+292,2,32);txt(ctx,v+'%',x,L.y+340,{s:12,c:C.soft,a:'center'});});
  const ex=L.x+20+380*clamp(e,0,15)/15;ctx.fillStyle=C.snap;ctx.beginPath();ctx.arc(ex,L.y+308,11,0,7);ctx.fill();
  txt(ctx,'error rate '+e.toFixed(2)+'% → state pays '+t+'% of benefits',L.x+L.w/2,L.y+376,{s:16,w:800,c:C.snap,a:'center'});
  txt(ctx,'≈ $'+Math.round(base*t*10)+' million a year for Colorado',L.x+L.w/2,L.y+400,{s:15,w:700,c:C.ink,a:'center'});
  line(L,L.y+446,'Also: work rules for more adults, to',{});line(L,L.y+466,'encourage work. CBO: about $186 billion');line(L,L.y+486,'less spending over 10 years.');
  // bishops
  line(R,R.y+66,'The case: “the changes to SNAP will cause',{w:700});line(R,R.y+86,'millions of people to go hungry.” (USCCB, 2025)',{w:700});line(R,R.y+110,'Food banks: we give 1 meal for SNAP’s 9;');line(R,R.y+130,'we cannot make up a cut that size.');
  line(R,R.y+166,'Tested:',{w:800,c:C.green});line(R,R.y+188,'✓ CBO: about 2.4 million fewer people in an');line(R,R.y+208,'   average month from the work-rule changes.');
  line(R,R.y+228,'✓ USDA data: 37.4 million in March 2026, about');line(R,R.y+248,'   4.7 million below the FY2025 average.');
  line(R,R.y+272,'⚠ USDA: participation moves for many reasons,');line(R,R.y+292,'   not one policy.');line(R,R.y+316,'⚠ “Go hungry” is harder to measure: USDA');line(R,R.y+336,'   ended its yearly food security report (2025).');
  line(R,R.y+382,'Catholic teaching gives principles, not a',{w:700,c:C.gold});line(R,R.y+402,'policy answer: solidarity (we are responsible',{c:C.gold});line(R,R.y+422,'for each other) and subsidiarity (the closest',{c:C.gold});line(R,R.y+442,'level that can do the job well should).',{c:C.gold});
  line(R,R.y+486,'Error rates and work matter to both sides;',{s:13,c:C.soft});line(R,R.y+504,'they disagree on how to weigh them.',{s:13,c:C.soft});}

/* ---------- step 6: who carries it (not scored) ---------- */
const LEVELS=[{k:'fam',l:'Families and neighbors',i:'🏠'},{k:'par',l:'Parishes and food banks',i:'⛪'},{k:'st',l:'The state (Colorado)',i:'🏔️'},{k:'fed',l:'The federal government',i:'🏛️'}];
function drawLevels(ctx,S){bg(ctx,'#fbf8f1');txt(ctx,'Who should carry the most of feeding hungry neighbors? Tap to give each level a share.',440,44,{s:16,w:800,c:C.ink,a:'center'});
  const tot=LEVELS.reduce((a,L)=>a+(S.v.sh[L.k]||0),0)||1;
  LEVELS.forEach((L,k)=>{const x=40+k*210,y=80,v=S.v.sh[L.k]||0;ctx.fillStyle='#fff';rr(ctx,x,y,190,330,14);ctx.fill();ctx.strokeStyle='#d8d2c4';ctx.stroke();
    txt(ctx,L.i,x+95,y+50,{s:36,a:'center'});txt(ctx,L.l,x+95,y+92,{s:14,w:700,c:C.ink,a:'center'});
    const h=200*v/tot;ctx.fillStyle=C.fb;rr(ctx,x+55,y+310-h,80,Math.max(2,h),8);ctx.fill();txt(ctx,Math.round(100*v/tot)+'%',x+95,y+300-h,{s:16,w:800,c:C.ink,a:'center'});});
  txt(ctx,'There is no right answer here, and nothing is scored. Copy your answer and your reasons for Canvas in the last step.',440,450,{s:14,c:C.soft,a:'center'});
  ctx.fillStyle='#fff';rr(ctx,40,470,800,110,12);ctx.fill();
  txt(ctx,'What it costs each level to replace a 10% SNAP cut (about $10 billion a year nationally):',60,500,{s:14,w:700,c:C.ink});
  txt(ctx,'Food banks: +90% more food · Colorado: about $130 million a year per 10% of benefits · each U.S. household: about $75 a year',60,524,{s:12.5,c:C.soft});
  txt(ctx,'Denver Inner City Parish saw 45% more visitors during the Nov 2025 pause.',60,548,{s:12.5,c:C.soft});}

/* ---------- tell-it pictures ---------- */
const fr=fn=>ctx=>{ctx.save();ctx.beginPath();ctx.rect(0,0,300,193.3);ctx.clip();ctx.fillStyle='#fbf8f1';ctx.fillRect(0,0,300,194);fn(ctx);ctx.restore();};
const FRAMES=[
 {label:'For every 1 meal food banks give, SNAP gives 9',draw:fr(ctx=>{for(let i=0;i<10;i++)plate(ctx,20+i*29,97,13,i===9?C.fb:C.snap);})},
 {label:'A cut to SNAP means food banks must grow 9 times as much',draw:fr(ctx=>{ctx.fillStyle=C.fb;rr(ctx,60,130,50,40,5);ctx.fill();rr(ctx,180,40,50,130,5);ctx.fill();})},
 {label:'Millions fewer people get SNAP than a year ago',draw:fr(ctx=>{for(let i=0;i<20;i++)person(ctx,30+(i%10)*26,70+Math.floor(i/10)*60,1.6,i<16?C.snap:'#c6cbd2');})},
 {label:'Each SNAP dollar is spent again in town, but how much depends on the economy',draw:fr(ctx=>{[1,.35,.12,.04].forEach((v,k)=>{ctx.fillStyle=k?C.green:C.snap;rr(ctx,30+k*66,160-120*v,50,120*v+4,5);ctx.fill();});})},
 {label:'Both sides make claims; test each one the same way',draw:fr(ctx=>{ctx.fillStyle='#fff';rr(ctx,20,30,120,130,10);ctx.fill();rr(ctx,160,30,120,130,10);ctx.fill();txt(ctx,'✓ ⚠',80,100,{s:22,a:'center'});txt(ctx,'✓ ⚠',220,100,{s:22,a:'center'});})},
 {label:'Families, parishes, states and the nation each carry part',draw:fr(ctx=>{['🏠','⛪','🏔️','🏛️'].forEach((e,k)=>txt(ctx,e,45+k*70,100,{s:32,a:'center',b:'middle'}));})}];

/* ---------- chapters ---------- */
const PICK=['About the same: 1','About 3','About 9','About 100'];
Story.start({
  id:'foodgap',title:'Can food banks fill the gap?',W,H,labHref:'../index.html#foodmath',
  about:'<p><b>What is real (checked Nov 29, 2026).</b> Feeding America: for every meal its food banks provide, SNAP provides nine; the network gave nearly 6 billion meals a year. USDA: SNAP cost $101.7 billion in FY2025 for 42.1 million people a month (about $188 per person per month). CBO: the 2025 law cuts SNAP spending by about $186 billion over 10 years and its work-rule changes lower participation by about 2.4 million people in an average month. USDA data: 37.4 million participants in March 2026. USDA ERS: $1 of SNAP in a slowing economy adds about $1.54 to GDP. USDA: payment error rate 10.62% in FY2025; it counts over- and underpayments and is not a fraud measure. Colorado’s rates: 9.97% (FY2024), 10.09% (FY2025).</p><p><b>What is simplified.</b> The “food banks must grow” bar assumes every lost SNAP meal would be replaced by a food bank meal. The dollar-following rounds use a simple model (each round passes on 35% in a slowing economy, 15% in a strong one) chosen to land near USDA’s $1.54; real multipliers are estimated with economic models. Colorado’s cost assumes about $1.3 billion a year in benefits, from CDHS’s estimate that 10% is $120–140 million. The household figure divides $10 billion by about 130 million U.S. households.</p>',
  tell:{frames:FRAMES,terms:['SNAP','food bank','9|nine','percent|%','multiplier|spent again','error rate|error','solidarity|subsidiarity'],
    nudge:'For each picture ask: what had to happen just before this could happen?',
    done:'<b>That is the story.</b> Now tell it in your own words, and add what you think and why. Your opinion is not graded; your use of the numbers is.',
    prompt:'Can food banks fill the gap if SNAP shrinks? Use the 9-to-1 ratio and one claim you tested. Then say which level should carry the most, and why.',placeholder:'SNAP gives 9 meals for every 1… so a cut of… The claim I tested… I think… because…'},
  chapters:[
  {rail:'The question',title:'Thanksgiving week at the food bank',
   predict:{key:'ratio',q:'For every meal that food banks in the Feeding America network give out, how many meals does SNAP (food stamps) provide?',opts:PICK,right:2,after:'<b>Locked in.</b> Step 2 shows you.'},
   text:'<p class="why">Colorado food banks say lines are longer this year. This page tests what people on every side are saying, with the numbers.</p>',
   alt:'Think about scale: SNAP is a $100-billion-a-year federal program. Food banks run on donations and volunteers.',
   draw(ctx,S){bg(ctx,'#fbf8f1');ctx.fillStyle='#e9e2cf';rr(ctx,60,300,760,200,16);ctx.fill();for(let i=0;i<14;i++){ctx.fillStyle=['#c43c2c','#e7b22b','#7aa35a','#2f6db5'][i%4];rr(ctx,90+i*50,230+((i*7)%3)*8,40,70,6);ctx.fill();}
     for(let i=0;i<12;i++)person(ctx,120+i*58,560,2.2,i%3?'#5b6470':'#8a6a4b');txt(ctx,'Food pantry line, Denver metro',440,120,{s:22,w:800,c:C.ink,a:'center'});
     Who.panel(ctx,'In the news',[['📰','Thanksgiving 2026'],['🥫','food banks: more demand'],['💲','groceries cost more'],['📉','SNAP changes from 2025 law'],['❓','can food banks fill it?']],['Checked Nov 29, 2026. Sources','listed under the picture.']);}},

  {rail:'9 to 1',title:'Nine plates from SNAP, one from food banks',live:true,
   text(S){const c=S.v.cut;return c===0?'Of every 10 meals of help, about <b>9 come from SNAP</b> and <b>1 from food banks</b> (Feeding America). <b>Slide a SNAP cut</b> and see how much food banks would have to grow to replace it.':
     'A <b>'+c+'%</b> cut to SNAP removes '+(9*c/100).toFixed(2)+' of the 9 plates. To replace it, food banks would need <b>'+(9*c)+'% more food</b>. '+(c>=18?'CBO’s $186 billion over 10 years is about 18% of a year’s SNAP: food banks would need to grow about <b>2.6 times</b>. Feeding America says they would have to “more than double.”':'Try 18%: about the size of the 2025 law’s cut.');},
   alt:'If 9 friends each bring a pizza and 1 friend brings a pizza, and 2 of the 9 can’t come, the 1 friend now has to bring 3 pizzas. Small cuts to the big giver are huge jobs for the small one.',
   ui:[{type:'range',key:'cut',min:0,max:30,step:1,val:0,label:'Cut to SNAP',fmt:v=>v+'%',stops:[{v:5,l:'5%'},{v:10,l:'10%'},{v:18,l:'18% (2025 law, avg.)'}]}],
   todo:[{t:'Tap each part of the formula',ok:S=>S.v.termsHit&&S.v.termsHit.r&&S.v.termsHit.c},{t:'Slide to 18%',ok:S=>S.v.cut>=18}],
   strip:{terms:[{k:'g',html:'extra food needed',note:'How much food banks must grow, as a share of what they give now.'},{k:'r',html:'9',note:'SNAP gives 9 meals for every 1 from food banks, so each 1% of SNAP is 9% of food banks.'},{k:'c',html:'cut %',note:'The share of SNAP meals that goes away.'}],ops:['=','×'],hint:'extra food needed = 9 × cut'},
   enter(S){S.v.cut=0;},
   draw(ctx,S){drawPlates(ctx,S);
     Who.panel(ctx,'The numbers',[['🥫','food banks: ~6 billion meals'],['🍽️','SNAP: 9 for every 1'],['💵','SNAP: $101.7 billion (FY25)'],['✂️','2025 law: −$186 billion / 10 yr'],['📈','food banks needed: +'+(9*S.v.cut)+'%']],['Feeding America; USDA ERS;','CBO. Checked Nov 29, 2026.']);}},

  {rail:'Who it reaches',title:'How many people, and how much help?',live:true,
   text(S){const p=S.v.pp;return p==='y25'?'In FY2025 about <b>42.1 million</b> people a month got SNAP, about <b>$188</b> each a month: about <b>$2 a meal</b>. Tap the other counts.':
     p==='cbo'?'CBO estimated the 2025 work-rule changes would lower participation by about <b>2.4 million</b> people in an average month (2025–2034).':
     'USDA data: <b>37.4 million</b> in March 2026, about 4.7 million below the FY2025 average: faster than CBO expected. USDA notes participation rises and falls for many reasons, not one policy.';},
   alt:'Each figure is one million people: about everyone in Denver and Aurora together.',
   ui:[{type:'seg',key:'pp',val:'y25',label:'Show',opts:[{v:'y25',l:'FY2025'},{v:'cbo',l:'CBO estimate'},{v:'mar26',l:'March 2026'}],on(S,v){S.v.ppSeen[v]=1;}}],
   todo:[{t:'Look at all three counts',ok:S=>S.v.ppSeen.cbo&&S.v.ppSeen.mar26}],
   enter(S){S.v.pp='y25';S.v.ppSeen={y25:1};},
   draw(ctx,S){drawPeople(ctx,S);
     Who.panel(ctx,'Per person',[['👤','42.1 million a month (FY25)'],['💵','$188 a month each'],['📅','≈ $6.20 a day'],['🍽️','≈ $2 a meal'],['📉','Mar 2026: 37.4 million']],['USDA ERS; CRS; CBO; USDA data','via CBPP. Checked Nov 29, 2026.']);}},

  {rail:'Check a claim',title:'“Each SNAP dollar makes $1.50 to $1.80 for the town”',live:true,
   text(S){const R=S.v.rounds;if(R<2)return 'A Colorado podcast said each SNAP dollar turns into $1.50 to $1.80 of local activity. Let’s test it. <b>Follow the dollar</b>: each round, some of the money is spent again.';
     if(!S.v.verdict)return 'Each round passes on a share of the last one: $1 + 0.35 + 0.35² + … That is a <b>geometric series</b>; it adds up to 1 ÷ (1 − 0.35) ≈ <b>$1.54</b>. Now switch to a strong economy, then <b>give your verdict</b>.';
     return '<b>Partly supported.</b> USDA’s economists estimate about <b>$1.54</b> per $1 when the economy is slowing. $1.80 is higher than their estimate, and in a strong economy the effect is smaller. Same test for every claim: what is the source, and under what conditions?';},
   alt:'Picture a dollar bill with a sticker on it. The family spends it at the grocer, who pays part of it to a worker, who spends part at a shop… Add up every time the sticker changes hands.',
   ui:[{type:'button',label:'➡️ Next round',pulse:true,act(S){S.v.rounds=Math.min(5,S.v.rounds+1);},show:S=>S.v.rounds<5},{type:'seg',key:'eco',val:'slow',label:'Economy',opts:[{v:'slow',l:'Slowing'},{v:'strong',l:'Strong'}],on(S,v){S.v.ecoSeen[v]=1;}},
       {type:'button',label:'⚖️ Give the verdict',act(S){S.v.verdict=1;},show:S=>S.v.rounds>=5&&S.v.ecoSeen.strong&&!S.v.verdict}],
   todo:[{t:'Follow the dollar 5 rounds',ok:S=>S.v.rounds>=5},{t:'Try a strong economy',ok:S=>S.v.ecoSeen.strong},{t:'Give the verdict',ok:S=>S.v.verdict}],
   enter(S){S.v.rounds=1;S.v.eco='slow';S.v.ecoSeen={slow:1};S.v.verdict=0;},
   draw(ctx,S){drawDollar(ctx,S);
     Who.panel(ctx,'The claim test',[['🗣️','claim: $1.50–$1.80'],['📚','source: USDA ERS (2019)'],['📉','slowing economy: $1.54'],['📈','strong economy: less'],['🧮','1 ÷ (1 − 0.35) ≈ 1.54'],['⚖️','verdict: partly supported']],['Rounds are a model tuned to','USDA’s estimate.']);}},

  {rail:'Both sides',title:'Both sides’ strongest case, tested the same way',live:true,
   text(S){const e=S.v.err,t=tier(e);return 'Read both cards. Each claim gets the same test: <b>✓ supported</b> or <b>⚠ needs a caution</b>. Slide Colorado’s error rate: at <b>'+e.toFixed(2)+'%</b> the state would pay <b>'+t+'%</b> of benefits starting in fiscal 2028. '+(t>0?'Getting under 6% would cost Colorado nothing.':'Under 6%: the federal government keeps paying it all.');},
   alt:'Good arguments can point the same way on facts and still disagree on values: how much error is acceptable, and who should catch people who fall through.',
   ui:[{type:'range',key:'err',min:2,max:14,step:.01,val:10.09,label:'Colorado’s payment error rate',fmt:v=>v.toFixed(2)+'%',stops:[{v:5.99,l:'5.99%'},{v:9.97,l:'FY2024'},{v:10.09,l:'FY2025'}]}],
   todo:[{t:'Slide Colorado under 6%',ok:S=>S.v.err<6}],
   enter(S){S.v.err=10.09;},
   draw(ctx,S){drawSides(ctx,S);
     Who.panel(ctx,'Cost share (from FY2028)',[['🟢','under 6%: 0%'],['🟡','6–7.99%: 5%'],['🟠','8–9.99%: 10%'],['🔴','10% or more: 15%'],['🏔️','Colorado FY25: 10.09%']],['USDA FNS; CDHS; FFIS.','Checked Nov 29, 2026.']);}},

  {rail:'Your view',title:'Who should carry it? (not scored)',live:true,
   links:[{t:'Food Bank of the Rockies',u:'https://www.foodbankrockies.org/',d:'volunteer shifts and food drives'},{t:'USCCB on hunger and SNAP',u:'https://www.usccb.org/resources/2025%20Farm%20Bill%20letter.pdf',d:'the bishops’ 2025 Farm Bill letter'},{t:'USDA: SNAP payment error rates',u:'https://www.fns.usda.gov/snap/qc/per',d:'every state’s rate'}],
   text(S){const n=Object.values(S.v.sh).reduce((a,b)=>a+b,0);return n<4?'Catholic teaching asks for <b>solidarity</b> and <b>subsidiarity</b> together, and leaves the policy to prudent judgment. <b>Tap each level</b> to give it a share of the job. Your split is yours; nothing here is graded.':
     'That is your split. The facts below show what each level would face. In the last step, write your view <b>and the numbers behind it</b>.';},
   alt:'Subsidiarity: let the closest level that can do the job well do it. Solidarity: nobody gets left out. The disagreement is mostly about which level can do this job well.',
   ui:[{type:'button',label:'Clear my split',ghost:true,act(S){S.v.sh={};}}],
   todo:[{t:'Give at least 4 shares',ok:S=>Object.values(S.v.sh).reduce((a,b)=>a+b,0)>=4}],
   enter(S){S.v.sh={};},
   click(S,x,y){LEVELS.forEach((L,k)=>{const bx=40+k*210;if(x>bx&&x<bx+190&&y>80&&y<410)S.v.sh[L.k]=(S.v.sh[L.k]||0)+1;});},
   draw(ctx,S){drawLevels(ctx,S);
     Who.panel(ctx,'Who is doing this',[['🥫','Food Bank of the Rockies'],['⛪','Catholic Charities, parishes'],['🏙️','Denver Inner City Parish'],['🏔️','Colorado: error-rate work'],['🏛️','Congress and USDA']],['CPR News (2025); CDHS (2025).']);}},

  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
