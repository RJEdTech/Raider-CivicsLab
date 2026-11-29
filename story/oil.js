/* Raider CivicsLab story: "Can an oil company push a country around?"  Part 4 of the "Bigger than a country?" series
   (Nov 29, 2026). Ecuador ties to the RJ Quito immersion. Math: ratios, timelines, choosing the denominator, shares over time.
   House rules: no party names; facts that cut both ways stay in; a memoir is tested like any other source; values not scored.
   Sources (checked Nov 29, 2026):
   John Perkins, Confessions of an Economic Hit Man (2004): his account of work at Chas. T. Main; critics say many claims
   are false or unverified (Wikipedia summary of reviews; Washington Post, S. Mallaby). Perkins says Ecuador's president
   Jaime Roldós (d. May 24, 1981) and Panama's Omar Torrijos were assassinated (Democracy Now, 2008). Roldós's plane crash:
   the official investigation called it an accident; Ecuador's attorney general later reopened it, with no definitive answer
   (Cuenca HighLife; HistoricMysteries).
   Lago Agrio field: Texaco began exploring in 1964 in a consortium with Gulf; production from 1972; the state company (CEPE,
   now Petroecuador) took 25% in 1974 and a majority by 1976; Texaco still ran operations; management passed to
   Petroecuador in 1990 (Wikipedia, Lago Agrio oil field). Texaco left in 1992 after a $40 million cleanup agreement
   (Reuters via Amazon Watch, 2003). Texaco reported opening 333 waste pits; satellite images in the court inspection showed
   990; Ecuador's environment ministry lists 1,107 waste sites tied to Texaco; Petroecuador says it cleaned up 1,127
   contamination sources in 2013-2022 (Mongabay, Nov 2023).
   Lago Agrio judgment (Feb 14, 2011): about $19 billion, cut to about $9.5 billion by Ecuador's high court; affirmed on
   appeal. Tribunal under the U.S.-Ecuador investment treaty (Aug 30, 2018): the judgment was procured through fraud,
   bribery and corruption, partly ghostwritten, and based on claims already settled (PCA Case 2009-23). Track III award
   (Nov 17, 2025; public Dec 2025): Ecuador to pay Chevron about $220 million (Law360: $221 million; IISD, Apr 2026).
   Chevron agreed to buy Texaco in Oct 2000. Chevron 2024 revenue $203 billion (Fortune Global 500, 2025); Ecuador 2025
   GDP $130 billion (IMF).
   UNCTAD (Sept 2025): 1,401 known investor-State treaty cases by end-2024, about 75% since 2010; 58 new in 2024, 55% against
   developing countries, about 77-80% brought by investors from developed countries; at least 249 fossil-fuel cases.
   UNCTAD (Dec 2025): about 40% of concluded cases decided in favour of the State, but investors prevailed in 58% of cases
   decided on the merits. Occidental v. Ecuador: $1.77 billion award (Oct 2012), cut to about $1 billion (Nov 2015).
   Botswana-De Beers (Feb 2025): Debswana is a 50:50 joint venture; new 10-year sales deal raises Botswana's share of
   Debswana's rough diamonds from 25% to 30%, then 40% after five years, and 50% in a possible 5-year extension; licences to
   2054; a Diamonds for Development Fund. Diamonds: about 80% of Botswana's exports and a quarter of GDP (IMF, via AP).
   Paul VI, Populorum Progressio (1967), nos. 58-61, on fairness in trade between unequal partners. */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow}=Story.h;
const W=1200,H=600;
const C={ink:'#26262b',soft:'#62626a',rj:'#C11430',blue:'#2f6db5',green:'#1f7a45',gold:'#a77d16',forest:'#2e6b3a',leaf:'#5f9a4c',river:'#7fb2d6',crude:'#1d1a17'};
const bg=(ctx,c)=>{ctx.fillStyle=c||'#f4f6f8';ctx.fillRect(0,0,W,H);};
function wrapT(ctx,s,x,y,w,lh,o){const words=s.split(' ');let line='',yy=y;ctx.font=(o.w||500)+' '+(o.s||14)+'px '+Story.h.FONT;
  words.forEach(wd=>{const t=line?line+' '+wd:wd;if(ctx.measureText(t).width>w&&line){txt(ctx,line,x,yy,o);line=wd;yy+=lh;}else line=t;});if(line)txt(ctx,line,x,yy,o);return yy;}

/* ---------- step 1: the size of the two sides ---------- */
function drawSizes(ctx,S){bg(ctx,'#f3f6f2');const fair=S.v&&S.v.fair;txt(ctx,'Chevron vs. Ecuador',444,50,{s:22,w:800,c:C.ink,a:'center'});
  const base=470,u=1.6,rows=[['Chevron','sales, 2024',203,C.rj,250],['Ecuador','whole economy (GDP), 2025',130,C.blue,600]];
  rows.forEach(([n,l,v,c,x])=>{ctx.fillStyle=c;rr(ctx,x-80,base-v*u,160,v*u,10);ctx.fill();txt(ctx,n,x,base+32,{s:20,w:800,c:C.ink,a:'center'});txt(ctx,l,x,base+54,{s:14,c:C.soft,a:'center'});
    txt(ctx,'$'+v+' billion',x,base-v*u-14,{s:18,w:800,c,a:'center'});});}

/* ---------- step 2: sort the storyteller's claims ---------- */
const BINS=[{k:'rec',l:'Matches the record',c:C.green},{k:'word',l:'His word only',c:C.gold},{k:'open',l:'Unresolved',c:C.blue}];
const CL=[{t:'Perkins worked as an economist for the Boston engineering firm Chas. T. Main.',b:'rec',why:'Former colleagues dispute many of his claims, but not that he worked there in the 1970s.'},
 {t:'A secret recruiter trained him to be an “economic hit man.”',b:'word',why:'Only Perkins tells this. Critics say much of the book is false or unverified.'},
 {t:'Ecuador’s president Jaime Roldós died in a plane crash in May 1981.',b:'rec',why:'Well documented, including a CIA daily report the next day.'},
 {t:'The crash that killed Roldós was a CIA assassination.',b:'open',why:'The official inquiry called it an accident. Ecuador reopened the case; no public proof either way.'},
 {t:'Big foreign loans left many Latin American countries in deep debt by the 1980s.',b:'rec',why:'The 1980s debt crisis is well documented. Why it happened is still debated.'}];
function cardBox(i){return {x:24+(i%3)*286,y:64+Math.floor(i/3)*150,w:270,h:136};}
function binBox(k){return {x:24+k*286,y:384,w:270,h:200};}
function drawClaims(ctx,S){bg(ctx,'#f7f5ef');txt(ctx,'Tap a claim from the book, then tap the box where it belongs.',444,40,{s:17,w:800,c:C.ink,a:'center'});
  CL.forEach((c,i)=>{const p=S.v.put[i];if(p)return;const b=cardBox(i),sel=S.v.selC===i;ctx.fillStyle=sel?'#fff3c4':'#fff';rr(ctx,b.x,b.y,b.w,b.h,12);ctx.fill();ctx.strokeStyle=sel?C.ink:'#c6cbd2';ctx.lineWidth=sel?3:1.5;ctx.stroke();
    wrapT(ctx,'“'+c.t+'”',b.x+14,b.y+30,b.w-28,20,{s:14,w:700,c:C.ink});});
  BINS.forEach((B,k)=>{const b=binBox(k);ctx.fillStyle=B.c+'18';rr(ctx,b.x,b.y,b.w,b.h,12);ctx.fill();ctx.strokeStyle=B.c;ctx.lineWidth=2;ctx.stroke();txt(ctx,B.l,b.x+b.w/2,b.y+26,{s:16,w:800,c:B.c,a:'center'});
    let yy=b.y+50;CL.forEach((c,i)=>{if(S.v.put[i]===B.k){txt(ctx,(c.b===B.k?'✓ ':'✗ ')+c.t.slice(0,34)+'…',b.x+12,yy,{s:12,w:700,c:c.b===B.k?C.ink:C.rj});yy+=18;
      if(c.b!==B.k){txt(ctx,'  belongs in: '+BINS.find(z=>z.k===c.b).l,b.x+12,yy,{s:11,c:C.rj});yy+=16;}}});});
  if(S.v.last!=null){const c=CL[S.v.last];ctx.fillStyle='#fff';rr(ctx,24,344,842,32,8);ctx.fill();txt(ctx,c.why,445,365,{s:13,w:600,c:C.ink,a:'center'});}}

/* ---------- step 3: the Amazon timeline ---------- */
const EV=[[1964,'Texaco and Gulf begin exploring'],[1972,'Full-scale oil production'],[1976,'Ecuador’s state company owns the majority; Texaco still runs the wells'],
  [1990,'Petroecuador takes over operations'],[1992,'Texaco leaves after a $40 million cleanup deal'],[2013,'Petroecuador: 1,127 sites cleaned up, 2013–2022']];
function pitsBy(y){return y<1972?Math.round((y-1964)*2):y<=1990?Math.round(16+(y-1972)/(1990-1972)*318):334;}  // 333-334 pits Texaco reported, spread over its years
function drawAmazon(ctx,S){const y=S.v.yr;bg(ctx,'#e9efe3');
  // forest and river
  ctx.fillStyle=C.forest;ctx.fillRect(20,60,840,380);for(let i=0;i<260;i++){const x=20+((i*97)%840),yy=60+((i*53)%380);ctx.fillStyle=i%3?C.leaf:'#3f7f45';ctx.beginPath();ctx.arc(x,yy,9+(i%4)*2,0,7);ctx.fill();}
  ctx.strokeStyle=C.river;ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(20,300);ctx.bezierCurveTo(250,240,420,380,860,320);ctx.stroke();
  const n=pitsBy(y),shown=Math.min(n,S.v.insp?990:334);
  for(let i=0;i<(S.v.insp?990:n);i++){const h1=Math.sin(i*12.9898)*43758.5,h2=Math.sin(i*78.233)*12345.6,px=40+(h1-Math.floor(h1))*800,py=76+(h2-Math.floor(h2))*348;
    const extra=i>=334;ctx.fillStyle=extra?'rgba(193,20,48,.9)':C.crude;ctx.beginPath();ctx.arc(px,py,extra?2.6:3.4,0,7);ctx.fill();}
  // road and camp
  ctx.strokeStyle='#b49a6e';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(60,420);ctx.lineTo(420,180);ctx.lineTo(820,120);ctx.stroke();pill(ctx,'Lago Agrio (Nueva Loja)',430,170,{s:13,bg:'#fff',bd:C.ink});
  // timeline
  const x0=40,x1=840,ty=500,f=v=>x0+(x1-x0)*(v-1964)/(2026-1964);ctx.fillStyle='#fff';rr(ctx,20,456,840,132,12);ctx.fill();
  ctx.fillStyle='#d5d9de';ctx.fillRect(x0,ty-2,x1-x0,4);ctx.fillStyle=C.rj;ctx.fillRect(x0,ty-2,f(y)-x0,4);
  EV.forEach(([v,l])=>{const on=y>=v;ctx.fillStyle=on?C.ink:'#c6cbd2';ctx.beginPath();ctx.arc(f(v),ty,6,0,7);ctx.fill();txt(ctx,String(v),f(v)+(v===1992?14:v===1990?-14:0),ty+22,{s:12,w:700,c:on?C.ink:'#9aa1ab',a:'center'});});
  const cur=EV.filter(e=>y>=e[0]).pop();txt(ctx,y+': '+(cur?cur[1]:'Rainforest, home to Cofán, Siona, Secoya and other peoples'),40,ty+52,{s:15,w:800,c:C.ink});
  pill(ctx,(S.v.insp?'990 pits seen in court images':n+' waste pits')+' (black = Texaco’s own count, 333)',640,436,{s:13,bg:'#fff',bd:C.crude,c:C.ink});}

/* ---------- step 4: the court fight ---------- */
const COURT=[{y:'1993',t:'Ecuador’s Amazon residents sue Texaco in New York.',m:0},{y:'2002',t:'U.S. courts send the case to Ecuador, as Texaco asked.',m:0},{y:'2003',t:'The Lago Agrio lawsuit is filed. Chevron now owns Texaco.',m:0},
 {y:'2011',t:'Ecuador’s court orders Chevron to pay about $19 billion.',m:19},{y:'2013',t:'Ecuador’s high court cuts it to about $9.5 billion. Chevron has no assets in Ecuador to seize.',m:9.5},
 {y:'2018',t:'An international tribunal rules the judgment was won by fraud and bribery, partly ghostwritten, and on claims settled in 1998.',m:0,x:1},
 {y:'2025',t:'The tribunal orders Ecuador to pay Chevron about $220 million.',m:0,pay:.22}];
function drawCourt(ctx,S){bg(ctx,'#f7f5ef');const k=S.v.ck,ev=COURT[k];txt(ctx,'Thirty-two years in court',444,40,{s:20,w:800,c:C.ink,a:'center'});
  COURT.forEach((e,i)=>{const x=60+i*124,on=i<=k;ctx.fillStyle=on?(e.x?C.rj:C.ink):'#c6cbd2';ctx.beginPath();ctx.arc(x,90,10,0,7);ctx.fill();txt(ctx,e.y,x,120,{s:13,w:800,c:on?C.ink:'#9aa1ab',a:'center'});if(i<COURT.length-1){ctx.fillStyle=i<k?C.ink:'#d5d9de';ctx.fillRect(x+12,88,100,4);}});
  // money owed to the Amazon plaintiffs, and money Ecuador pays
  const u=17,base=470,owed=COURT.slice(0,k+1).reduce((a,e)=>e.m||e.x?(e.x?0:e.m):a,0);
  ctx.fillStyle='#e6e8ec';rr(ctx,120,base-19*u,170,19*u,10);ctx.fill();ctx.fillStyle=C.green;if(owed)rr(ctx,120,base-owed*u,170,owed*u,10),ctx.fill();
  txt(ctx,'Owed to Amazon residents',205,base+26,{s:14,w:800,c:C.ink,a:'center'});txt(ctx,owed?'$'+owed+' billion':'$0 collected',205,base-Math.max(owed*u,0)-12,{s:17,w:800,c:C.green,a:'center'});
  if(ev.x){ctx.save();ctx.strokeStyle=C.rj;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(130,base-300);ctx.lineTo(280,base-20);ctx.moveTo(280,base-300);ctx.lineTo(130,base-20);ctx.stroke();ctx.restore();}
  const paid=k>=6?.22:0;ctx.fillStyle='#e6e8ec';rr(ctx,420,base-19*u,170,19*u,10);ctx.fill();if(paid){ctx.fillStyle=C.rj;ctx.fillRect(420,base-paid*u*4,170,paid*u*4);}
  txt(ctx,'Ecuador pays Chevron',505,base+26,{s:14,w:800,c:C.ink,a:'center'});txt(ctx,paid?'$0.22 billion (shown 4× tall)':'—',505,base-(paid?paid*u*4:0)-12,{s:15,w:800,c:C.rj,a:'center'});
  ctx.fillStyle='#fff';rr(ctx,620,150,240,320,12);ctx.fill();ctx.strokeStyle='#d5d9de';ctx.stroke();txt(ctx,ev.y,640,184,{s:22,w:800,c:ev.x?C.rj:C.ink});wrapT(ctx,ev.t,640,216,200,22,{s:15,c:C.ink});
  ctx.fillStyle='#fff';rr(ctx,40,520,820,66,10);ctx.fill();txt(ctx,'Two things are true at once: the pollution is real, and the judgment was won by fraud.',450,548,{s:15,w:800,c:C.ink,a:'center'});
  txt(ctx,'The people who live with the pits have received nothing from the case.',450,572,{s:14,c:C.soft,a:'center'});}

/* ---------- step 5: investor-state cases, and the denominator ---------- */
function grid(ctx,x0,y0,n,col,label,sub){for(let i=0;i<100;i++){const x=x0+(i%10)*30,y=y0+Math.floor(i/10)*30;ctx.fillStyle=i<n?col:'#dfe3e8';rr(ctx,x,y,25,25,4);ctx.fill();}
  txt(ctx,label,x0+147,y0-34,{s:16,w:800,c:C.ink,a:'center'});txt(ctx,sub,x0+147,y0-14,{s:13,c:C.soft,a:'center'});}
function drawISDS(ctx,S){bg(ctx,'#f3f6f9');const d=S.v.den;txt(ctx,'Investor–state cases: who wins?',444,36,{s:20,w:800,c:C.ink,a:'center'});
  if(d==='all'){grid(ctx,60,110,40,C.blue,'Out of 100 finished cases','about 40 went the country’s way');txt(ctx,'The rest: investor wins, settled, dropped, or no damages',207,430,{s:13,c:C.soft,a:'center'});}
  else{grid(ctx,60,110,58,C.rj,'Out of 100 cases a tribunal decided on the facts','the investor won 58');txt(ctx,'Cases thrown out early are not in this group',207,430,{s:13,c:C.soft,a:'center'});}
  ctx.fillStyle='#fff';rr(ctx,420,80,440,370,14);ctx.fill();ctx.strokeStyle='#d5d9de';ctx.stroke();
  [['1,401 known cases by end of 2024',800],['about 75% since 2010',500],['2024: 55% against developing countries',500],['about 4 in 5 brought by investors from richer countries',500],['at least 249 about oil, gas or coal',500],['',500],['Occidental v. Ecuador (2012): $1.77 billion,',800],['cut to about $1 billion in 2015',500]].forEach(([s,w],k)=>{if(s)txt(ctx,s,440,120+k*38,{s:15,w,c:C.ink});});
  ctx.fillStyle='#fff';rr(ctx,40,470,820,110,12);ctx.fill();
  txt(ctx,'Same cases, two true headlines: “Countries win most cases” and “Investors win most decisions.”',450,505,{s:15,w:800,c:C.ink,a:'center'});
  txt(ctx,'Always ask: out of what? The denominator changes the story.',450,535,{s:15,w:700,c:C.rj,a:'center'});
  txt(ctx,'Why the treaties exist: they protect investors if a government seizes their property without paying.',450,564,{s:13,c:C.soft,a:'center'});}

/* ---------- step 6: Botswana ---------- */
function shareAt(y){return y<2030?30:y<2035?40:50;}
function drawBots(ctx,S){bg(ctx,'#f6f1e7');const y=S.v.by,s=y<2025?25:shareAt(y);txt(ctx,'Who sells Debswana’s diamonds?',444,40,{s:20,w:800,c:C.ink,a:'center'});
  // 20 rough diamonds
  for(let i=0;i<20;i++){const x=120+(i%10)*66,yy=120+Math.floor(i/10)*90,bw=i<s/5;ctx.save();ctx.translate(x,yy);ctx.fillStyle=bw?'#9fd3e6':'#d7dde3';ctx.strokeStyle=bw?C.blue:'#9aa1ab';ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(-18,-6);ctx.lineTo(-8,-20);ctx.lineTo(10,-20);ctx.lineTo(20,-6);ctx.lineTo(0,22);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
  pill(ctx,'Botswana’s own company: '+s+'%',300,330,{s:16,w:800,bg:'#fff',bd:C.blue,c:C.blue});pill(ctx,'De Beers: '+(100-s)+'%',620,330,{s:16,w:800,bg:'#fff',bd:'#62626a',c:C.ink});
  ctx.fillStyle='#fff';rr(ctx,40,380,820,200,12);ctx.fill();ctx.strokeStyle='#d5d9de';ctx.stroke();
  const L=[['Debswana is a 50–50 partnership of Botswana and De Beers.',700],['Diamonds: about 80% of exports and a quarter of the economy.',500],
    [y<2025?'Before 2025: Botswana sold 25% of the output itself.':y<2030?'2025 deal, years 1–5: Botswana sells 30%.':y<2035?'Years 6–10: Botswana sells 40%.':'Possible 5-year extension: 50–50.',800],
    ['In return, De Beers keeps its mining licences to 2054 and funds a Diamonds for Development Fund.',500]];
  L.forEach(([t,w],k)=>txt(ctx,t,64,418+k*38,{s:15,w,c:C.ink}));}

/* ---------- tell-it pictures ---------- */
const fr=fn=>ctx=>{ctx.save();ctx.beginPath();ctx.rect(0,0,300,193.3);ctx.clip();ctx.fillStyle='#f3f6f2';ctx.fillRect(0,0,300,194);fn(ctx);ctx.restore();};
const FRAMES=[
 {label:'One oil company’s sales are bigger than a whole country’s economy',draw:fr(ctx=>{ctx.fillStyle=C.rj;ctx.fillRect(70,40,60,130);ctx.fillStyle=C.blue;ctx.fillRect(170,87,60,83);})},
 {label:'A famous book tells the story, but only some of it can be checked',draw:fr(ctx=>{['✓','?','✓'].forEach((s,k)=>pill(ctx,s,80+k*70,97,{s:26,bg:'#fff',bd:C.ink}));})},
 {label:'Decades of drilling left hundreds of waste pits in the rainforest',draw:fr(ctx=>{ctx.fillStyle=C.forest;ctx.fillRect(0,0,300,194);for(let i=0;i<40;i++){ctx.fillStyle=C.crude;ctx.beginPath();ctx.arc(20+(i*67)%260,20+(i*41)%160,4,0,7);ctx.fill();}})},
 {label:'A huge court award collapsed when the tribunal found fraud',draw:fr(ctx=>{ctx.fillStyle=C.green;ctx.fillRect(110,40,80,130);ctx.strokeStyle=C.rj;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(100,40);ctx.lineTo(200,170);ctx.moveTo(200,40);ctx.lineTo(100,170);ctx.stroke();})},
 {label:'Investor–state cases: the denominator changes who seems to win',draw:fr(ctx=>{for(let i=0;i<30;i++){ctx.fillStyle=i<12?C.blue:'#dfe3e8';ctx.fillRect(40+(i%10)*22,50+Math.floor(i/10)*22,18,18);}})},
 {label:'A small country can bargain well: Botswana’s diamond deal',draw:fr(ctx=>{for(let i=0;i<10;i++){ctx.fillStyle=i<4?'#9fd3e6':'#d7dde3';ctx.beginPath();ctx.arc(30+i*26,97,10,0,7);ctx.fill();}})}];

/* ---------- chapters ---------- */
Story.start({
  id:'oil',title:'Can an oil company push a country around?',W,H,labHref:'../index.html#jubileedebt',
  about:'<p><b>What is real (checked Nov 29, 2026).</b> The claims in step 2 are John Perkins’s, from <i>Confessions of an Economic Hit Man</i> (2004); reviewers have called many of them false or unverified. The Lago Agrio history comes from the oil field’s record, Reuters (2003) and Mongabay (2023). The court history: the 2011 Ecuadorian judgment, the 2013 reduction, the 2018 treaty-tribunal finding of fraud and bribery, and the Nov 2025 award of about $220 million to Chevron (IISD, Law360). Investor–state numbers are UNCTAD’s. The Botswana–De Beers terms are from the Feb 2025 agreement.</p><p><b>What is simplified.</b> The forest picture is a sketch, not a map. Pits are dotted at random; Texaco reported 333, spread here evenly over its years. Red dots are the extra pits court images showed (990 in all). The sales-vs-GDP bars use the unfair “viral” ruler on purpose; story 2 explains why value added is fairer. The Botswana diamonds show shares, not real stones.</p>',
  tell:{frames:FRAMES,terms:['Chevron|Texaco','Ecuador','pits|pollution','fraud|tribunal','denominator|out of','Botswana|bargain'],
    nudge:'For each picture ask: who had the power to act here, and who did not?',
    done:'<b>That is the story.</b> Now tell it in your own words.',
    prompt:'Can a giant company push a small country around? Use the Ecuador case and one number from the investor–state data. Then say what Botswana did differently, and what you think a fair deal looks like.',placeholder:'Chevron’s sales are… In Ecuador… The tribunal… Botswana…'},
  chapters:[
  {rail:'The question',title:'A company and a country',
   predict:{key:'size',q:'Which is bigger: one year of Chevron’s sales, or the whole yearly economy (GDP) of Ecuador?',opts:['Ecuador, by about 10 times','About the same','Chevron’s sales','Chevron, by about 10 times'],right:2,grade:true,
     after:i=>i===2?'<b>Right.</b> $203 billion vs. $130 billion.':'<b>It was Chevron’s sales:</b> $203 billion vs. $130 billion.'},
   text:'<p class="why">RJ students travel to Quito. East of the Andes, in Ecuador’s Amazon, is one of the longest legal fights in history between a country and an oil company.</p>',
   alt:'Remember story 2: sales are not the fair way to compare. By value added, Ecuador is bigger. But sales still show how much money the company can spend on a fight.',
   draw(ctx,S){drawSizes(ctx,S);
     Who.panel(ctx,'Ecuador',[['🏔️','Quito: RJ immersion'],['🌳','oil fields in the Amazon'],['🛢️','oil since 1972'],['⚖️','in court since 1993'],['💵','GDP: $130 billion']],['IMF (2025); Fortune Global','500 (2025).']);}},

  {rail:'Check the storyteller',title:'Check the storyteller',live:true,
   text(S){const n=Object.keys(S.v.put).length,ok=CL.filter((c,i)=>S.v.put[i]===c.b).length;return n<5?'<b>Who is John Perkins?</b> An American economist who, in the 1970s, worked for a Boston engineering firm that planned power plants and other big projects in poorer countries, often paid for with international loans. In 2004 he published a best-seller, <i>Confessions of an Economic Hit Man</i>, saying his real job was to push countries like Ecuador into debt so they would do what U.S. companies and leaders wanted. It is still widely shared online. Some of it can be checked; some cannot. <b>Tap a claim, then tap the box where it belongs.</b>':
     '<b>'+ok+' of 5</b> in the right box. A memoir can be true in parts and unproven in others. Test it like any source: what can someone else confirm? The next step looks at what <b>is</b> on the record in Ecuador’s Amazon.';},
   alt:'“Matches the record” means other sources confirm it. “His word only” means only he says so. “Unresolved” means people have looked and the answer is still not known.',
   todo:[{t:'Sort all 5 claims',ok:S=>Object.keys(S.v.put).length>=5}],
   enter(S){S.v.put={};S.v.selC=null;S.v.last=null;},
   click(S,x,y){for(let i=0;i<CL.length;i++){if(S.v.put[i])continue;const b=cardBox(i);if(x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h){S.v.selC=i;return;}}
     if(S.v.selC!=null)BINS.forEach((B,k)=>{const b=binBox(k);if(x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h){S.v.put[S.v.selC]=B.k;S.v.last=S.v.selC;S.v.selC=null;}});},
   draw(ctx,S){drawClaims(ctx,S);
     Who.panel(ctx,'Testing a memoir',[['📖','best-seller, 2004'],['✅','who else confirms it?'],['🗣️','only the author?'],['❓','still unknown?'],['⚖️','test every side the same way']],['Reviews of Confessions of an','Economic Hit Man.']);}},

  {rail:'The Amazon',title:'What happened in the Amazon',live:true,
   text(S){const y=S.v.yr;return S.v.insp?'Texaco reported <b>333</b> waste pits. Satellite images in the court inspection showed <b>990</b> (black + red). Ecuador’s environment ministry lists <b>1,107</b> waste sites tied to Texaco. Petroecuador kept drilling the same fields after 1990, and says it cleaned up 1,127 contamination sources in 2013–2022.':
     'Slide through the years. Ecuador’s state oil company (now Petroecuador) owned most of the project from 1976, but <b>Texaco ran the wells</b> until 1990. Oily wastewater went into unlined pits in the forest. '+(y>=1992?'<b>Now show what the court images found.</b>':'');},
   alt:'An unlined pit is a hole dug in the dirt and filled with oily water. In heavy rain it overflows into streams people use for drinking and bathing.',
   ui:[{type:'range',key:'yr',min:1964,max:2025,step:1,val:1964,label:'Year',fmt:v=>v,stops:[{v:1976,l:'1976'},{v:1990,l:'1990'},{v:1992,l:'1992'}]},
       {type:'button',label:'🛰️ Show the court images',act(S){S.v.insp=1;},show:S=>S.v.yr>=1992&&!S.v.insp}],
   todo:[{t:'Slide to 1992',ok:S=>S.v.yr>=1992},{t:'Show the court images',ok:S=>S.v.insp}],
   enter(S){S.v.yr=1964;S.v.insp=0;},
   draw(ctx,S){drawAmazon(ctx,S);
     Who.panel(ctx,'Who ran what',[['🛢️','1964: Texaco + Gulf'],['🇪🇨','1976: state owns majority'],['👷','Texaco runs the wells'],['🔄','1990: Petroecuador runs it'],['🧹','1992: $40 million cleanup deal']],['Lago Agrio field record;','Reuters (2003); Mongabay (2023).']);}},

  {rail:'The court fight',title:'Thirty-two years in court',live:true,
   text(S){const k=S.v.ck;return k<6?'Tap <b>Next</b> to follow the case. Watch the money owed to the people of the Amazon.':
     'The fraud ruling ended the award. Then Ecuador, the country, was ordered to pay Chevron about <b>$220 million</b>, under a treaty that protects foreign investors. Chevron could afford 32 years of lawyers. The families living next to the pits could not, and they have received nothing.';},
   alt:'Think of two true sentences: “The company left a real mess.” “The lawyers who sued cheated to win.” Holding both at once is what careful thinking about a hard case looks like.',
   ui:[{type:'button',label:'➡️ Next',pulse:true,act(S){S.v.ck=Math.min(COURT.length-1,S.v.ck+1);},show:S=>S.v.ck<COURT.length-1}],
   todo:[{t:'Follow the case to 2025',ok:S=>S.v.ck>=COURT.length-1}],
   enter(S){S.v.ck=0;},
   draw(ctx,S){drawCourt(ctx,S);
     Who.panel(ctx,'The money',[['💵','2011: $19 billion'],['✂️','2013: $9.5 billion'],['❌','2018: fraud ruling'],['🇪🇨','2025: Ecuador pays $220 M'],['🏡','residents: $0 so far']],['PCA Case 2009-23; IISD (2026);','Law360.']);}},

  {rail:'The pattern',title:'The bigger pattern: investor–state cases',live:true,
   text(S){return S.v.den==='all'?'Many countries sign <b>investment treaties</b>: promises to treat foreign companies fairly. They let a foreign company take a country to an international <b>tribunal</b> (a panel of arbitrators, not a national court) instead of the country’s own courts. Of all <b>finished</b> cases, about <b>40 of 100</b> went the country’s way. Now switch the denominator.':
     'Of cases decided <b>on the facts</b>, investors won <b>58 of 100</b>. Both are true; they count different groups. Ecuador lost $1.77 billion to Occidental Petroleum in 2012 (cut to about $1 billion) after cancelling its contract and taking its oil field. Countries say the threat of cases scares them off new rules; investors say treaties protect them when courts are not fair.';},
   alt:'If a team wins 3 of 10 games but 3 of 4 games that went to overtime, both numbers are true. Which one you report depends on which story you want to tell, so always say which group you counted.',
   ui:[{type:'seg',key:'den',val:'all',label:'Count out of',opts:[{v:'all',l:'All finished cases'},{v:'merits',l:'Cases decided on the facts'}],on(S,v){S.v.denSeen[v]=1;}}],
   todo:[{t:'Try both denominators',ok:S=>S.v.denSeen.all&&S.v.denSeen.merits}],
   enter(S){S.v.den='all';S.v.denSeen={all:1};},
   draw(ctx,S){drawISDS(ctx,S);
     Who.panel(ctx,'Investor–state cases',[['📁','1,401 known (end 2024)'],['🌍','2024: 55% vs. developing'],['🛢️','249+ about fossil fuels'],['🔵','40% of finished: country'],['🔴','58% of decided: investor']],['UNCTAD (Sept, Dec 2025).']);}},

  {rail:'Bargaining well',title:'A small country that bargained well',live:true,
   links:[{t:'UNCTAD Investment Dispute Settlement Navigator',u:'https://investmentpolicy.unctad.org/investment-dispute-settlement',d:'every known case'},{t:'IISD: Chevron to collect over $200 million',u:'https://www.iisd.org/itn/2026/04/21/chevron-collect-over-usd-200-million-decade-old-arbitration-ben-hefter/',d:'the 2025 award explained'},{t:'Mongabay: abandoned oil mess in Ecuador’s Amazon',u:'https://news.mongabay.com/2023/11/abandoned-oil-mess-still-plagues-communities-in-the-ecuadorian-amazon/',d:'what residents live with now'},{t:'Extractive Industries Transparency Initiative',u:'https://eiti.org/',d:'countries publishing what companies pay'}],
   text(S){return 'Botswana, in southern Africa, owns <b>half</b> of its diamond-mining company, Debswana; the other half belongs to De Beers, the world’s best-known diamond company. So Botswana shares in the profit and sits at the table for every big decision. In its 2025 deal it won a growing share of the stones to sell itself. <b>Slide the years.</b> Pope Paul VI wrote in 1967, as many former colonies were becoming independent nations, that trade between rich and poor partners is fair only when it serves justice, not just whoever is stronger (<i>Populorum Progressio</i>, “On the Development of Peoples”).';},
   alt:'A small country’s best bargaining chip is something the company cannot get anywhere else, like Botswana’s diamonds. Owning half the company means it shares the profit, not just the tax.',
   ui:[{type:'range',key:'by',min:2024,max:2039,step:1,val:2024,label:'Year',fmt:v=>v,stops:[{v:2025,l:'2025 deal'},{v:2030,l:'2030'},{v:2035,l:'2035'}]}],
   todo:[{t:'Slide past 2035',ok:S=>S.v.by>=2035}],
   enter(S){S.v.by=2024;},
   draw(ctx,S){drawBots(ctx,S);
     Who.panel(ctx,'Who is doing this',[['🇧🇼','Botswana: half-owner'],['💎','share sold itself: 25%→50%'],['📜','licences to 2054'],['🏫','Diamonds for Development'],['🔎','EITI: publish what’s paid']],['Govt. of Botswana and De Beers','(Feb 2025); AP; IMF.']);}},

  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
