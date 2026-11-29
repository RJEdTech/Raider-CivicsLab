/* Raider CivicsLab story: "How many companies are on this shelf?"  Part 1 of the "Bigger than a country?" series on
   multinational companies (Nov 29, 2026). Math: counting and grouping, percent of a whole, squares (the HHI concentration
   score), unit price. House rules: no party names; both sides of each court case; sourced facts stay in; values not scored.
   Sources (checked Nov 29, 2026):
   Mars completed its purchase of Kellanova (Pringles, Cheez-It, Pop-Tarts, Kellogg's cereals outside North America) on
   Dec 11, 2025 (Mars/Kellanova 8-K). Ferrero completed its purchase of WK Kellogg Co (Frosted Flakes, Froot Loops in the
   U.S., Canada, Caribbean) in Sept 2025 (Ferrero). Unilever demerged The Magnum Ice Cream Company (Magnum, Ben & Jerry's)
   Dec 6-8, 2025 (Unilever, LSE). Kimberly-Clark completed its purchase of Kenvue (Tylenol, Neutrogena, Band-Aid) Nov 2,
   2026 (PR Newswire). Kraft Heinz announced a split into two companies on Sept 2, 2025, planned for 2H 2026 (Kraft Heinz
   8-K). Nestlé holds about 20% of L'Oréal (Nestlé CEO, July 2026; 20.1% after the 2021 sale). The 2013 "10 companies
   that own us" post (iliyanastareva.com, citing the 2012 "Illusion of Choice" chart) said Nestlé owns L'Oréal and Diesel.
   Tristan Harris, TED2017, "How a handful of tech companies control billions of minds every day."
   Pew Research Center (July 2025; Dec 2025): 9 in 10 U.S. teens use YouTube; TikTok 63%, Instagram 61%, Snapchat 55%.
   Meta Q3 2026 results: 3.64 billion daily active people across its apps (Sept 2026); revenue $64.60 billion in the
   quarter; an agreement with state attorneys general (Aug 2026) of up to about $18.59 billion over teen mental health.
   TikTok USDS Joint Venture closed Jan 22, 2026: Oracle, Silver Lake, MGX 15% each; ByteDance 19.9% (Axios, Reuters).
   StatCounter, Aug 2026 worldwide search share: Google 91.1%, Bing 4.5%, Yahoo 1.23%, Yandex 0.99%, DuckDuckGo 0.7%,
   Baidu 0.62%. 2023 DOJ/FTC Merger Guidelines: HHI above 1,800 = highly concentrated.
   U.S. v. Google: Aug 2024 ruling (illegal monopoly in search); Sept 2, 2025 remedies (no Chrome sale; no exclusive deals;
   share some search data); DOJ and states appealed Feb 3, 2026. FTC v. Meta: Nov 18, 2025, Judge Boasberg ruled the FTC
   had not shown Meta holds monopoly power now, counting TikTok and YouTube as rivals.
   AP (Sept 2025): at Walmart, 14 oz Heinz ketchup $2.98, Great Value 98 cents. Ben & Jerry's began in 1978 with $12,000
   and a $5 ice cream course (TMICC history). Benedict XVI, Caritas in Veritate 66 (2009). */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow}=Story.h;
const W=1200,H=600;
const C={ink:'#26262b',soft:'#62626a',rj:'#C11430',blue:'#2f6db5',green:'#1f7a45',gold:'#a77d16',shelf:'#c9b48f',wall:'#f6f1e7'};
const bg=(ctx,c)=>{ctx.fillStyle=c||'#f4f6f8';ctx.fillRect(0,0,W,H);};

/* ---------- the 24 brands and their owners (Nov 2026) ---------- */
const OWN=[{k:'mars',n:'Mars',c:'#7a4b2a'},{k:'pep',n:'PepsiCo',c:'#2f6db5'},{k:'coke',n:'Coca-Cola Co.',c:'#b3262d'},
  {k:'pg',n:'Procter & Gamble',c:'#2a7f9e'},{k:'uni',n:'Unilever',c:'#3a4fa3'},{k:'fer',n:'Ferrero',c:'#a77d16'}];
const OI=Object.fromEntries(OWN.map((o,i)=>[o.k,i]));
const B=[['M&M’s','mars','bag'],['Snickers','mars','bar'],['Skittles','mars','bag'],['Pringles','mars','can'],['Cheez-It','mars','box'],
 ['Doritos','pep','bag'],['Lay’s','pep','bag'],['Cheetos','pep','bag'],['Gatorade','pep','bottle'],['Mountain Dew','pep','bottle'],
 ['Sprite','coke','bottle'],['Powerade','coke','bottle'],['Minute Maid','coke','box'],['smartwater','coke','bottle'],
 ['Tide','pg','jug'],['Crest','pg','tube'],['Gillette','pg','box'],['Old Spice','pg','stick'],
 ['Dove','uni','tube'],['Axe','uni','can'],['Degree','uni','stick'],
 ['Nutella','fer','jar'],['Froot Loops','fer','box'],['Butterfinger','fer','bar']].map(([n,o,t],i)=>({n,o,t,i}));
const SHUF=[5,14,0,10,21,18,8,3,15,22,11,1,19,6,23,12,2,16,9,20,4,17,13,7];   // shelf order: mixed up, like a real store aisle
const TONE=['#d9c7a5','#c9d6e3','#e2cfcf','#d3e0d1','#ddd3e6','#e6dcc3'];
function pkg(ctx,x,y,t,label,col,s){s=s||1;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=col;ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=1.5;
  if(t==='bag'){ctx.beginPath();ctx.moveTo(-34,-44);ctx.lineTo(34,-44);ctx.lineTo(38,40);ctx.lineTo(-38,40);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(-34,-44,68,8);}
  else if(t==='bar'){rr(ctx,-42,-14,84,28,5);ctx.fill();ctx.stroke();}
  else if(t==='bottle'){rr(ctx,-17,-30,34,72,10);ctx.fill();ctx.stroke();rr(ctx,-8,-46,16,18,3);ctx.fill();ctx.stroke();}
  else if(t==='can'){rr(ctx,-20,-42,40,84,8);ctx.fill();ctx.stroke();ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(-20,-42,40,6);}
  else if(t==='box'){rr(ctx,-30,-44,60,86,3);ctx.fill();ctx.stroke();}
  else if(t==='jug'){rr(ctx,-30,-32,60,74,10);ctx.fill();ctx.stroke();rr(ctx,8,-44,16,14,3);ctx.fill();ctx.stroke();}
  else if(t==='tube'){ctx.beginPath();ctx.moveTo(-14,-42);ctx.lineTo(14,-42);ctx.lineTo(18,30);ctx.lineTo(-18,30);ctx.closePath();ctx.fill();ctx.stroke();rr(ctx,-10,30,20,12,3);ctx.fill();ctx.stroke();}
  else if(t==='stick'){rr(ctx,-16,-40,32,82,8);ctx.fill();ctx.stroke();}
  else if(t==='jar'){rr(ctx,-24,-30,48,70,10);ctx.fill();ctx.stroke();ctx.fillStyle='#fff';rr(ctx,-22,-42,44,14,4);ctx.fill();ctx.stroke();}
  ctx.restore();
  txt(ctx,label,x,y+(t==='bar'?5:4),{s:Math.round(12*s),w:800,c:C.ink,a:'center',halo:3});}
/* where brand b sits: on the shelf (mixed) or in its owner's column (sorted) */
function shelfPos(b){const k=SHUF.indexOf(b.i),r=Math.floor(k/6),c=k%6;return {x:95+c*138,y:132+r*120,s:1};}
function ownerPos(b){const col=OI[b.o],row=B.filter(z=>z.o===b.o).indexOf(b);return {x:80+col*143,y:150+row*86,s:.8};}
function posOf(S,b){const a=shelfPos(b),z=ownerPos(b);if(!S.v.sortT)return a;const p=ease((S.t-S.v.sortT-b.i*.035)/1.1);return {x:lerp(a.x,z.x,p),y:lerp(a.y,z.y,p)-Math.sin(p*Math.PI)*40,s:lerp(a.s,z.s,p),p};}
function drawShelf(ctx,S,opts){bg(ctx,C.wall);const sorted=S.v.sortT&&S.t-S.v.sortT>0.2;
  if(!sorted){for(let r=0;r<4;r++){ctx.fillStyle=C.shelf;ctx.fillRect(24,184+r*120,840,10);ctx.fillStyle='rgba(0,0,0,.08)';ctx.fillRect(24,194+r*120,840,6);}}
  else{const a=clamp((S.t-S.v.sortT-.4)/.8,0,1);ctx.save();ctx.globalAlpha=a;OWN.forEach((o,i)=>{const x=80+i*143;ctx.fillStyle='#fff';rr(ctx,x-66,70,132,500,12);ctx.fill();ctx.strokeStyle=o.c;ctx.lineWidth=2;ctx.stroke();
      txt(ctx,o.n,x,96,{s:15,w:800,c:o.c,a:'center'});txt(ctx,B.filter(b=>b.o===o.k).length+' on this shelf',x,556,{s:13,w:600,c:C.soft,a:'center'});});ctx.restore();}
  B.forEach(b=>{const p=posOf(S,b),col=S.v.sortT?OWN[OI[b.o]].c+'55':TONE[b.i%6];pkg(ctx,p.x,p.y,b.t,b.n,S.v.sortT?mix(TONE[b.i%6],OWN[OI[b.o]].c,.45*(p.p||0)):TONE[b.i%6],p.s);
    if(S.v.pick===b.i){ctx.save();ctx.strokeStyle=C.rj;ctx.lineWidth=3;rr(ctx,p.x-50*p.s,p.y-56*p.s,100*p.s,112*p.s,10);ctx.stroke();ctx.restore();
      pill(ctx,'Owner: '+OWN[OI[b.o]].n,clamp(p.x,120,760),p.y+66*p.s,{s:14,bg:'#fff',bd:C.rj,c:C.rj});}});
  if(opts&&opts.title)txt(ctx,opts.title,444,44,{s:20,w:800,c:C.ink,a:'center'});}
function mix(a,b,t){const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(a),Bc=h(b.slice(0,7));return 'rgb('+A.map((v,i)=>Math.round(lerp(v,Bc[i],t))).join(',')+')';}
function hitBrand(S,x,y){let best=null,bd=1e9;B.forEach(b=>{const p=posOf(S,b),d=Math.hypot(x-p.x,y-p.y);if(d<52*p.s&&d<bd){bd=d;best=b;}});return best;}

/* ---------- apps and who owns them ---------- */
const AOWN=[{k:'alpha',n:'Alphabet (Google)',c:'#2f6db5'},{k:'meta',n:'Meta',c:'#3a4fa3'},{k:'ms',n:'Microsoft',c:'#1f7a45'},{k:'tt',n:'TikTok USDS JV',c:'#26262b'},{k:'snap',n:'Snap Inc.',c:'#a77d16'}];
const AI=Object.fromEntries(AOWN.map((o,i)=>[o.k,i]));
const APPS=[['YouTube','alpha'],['Instagram','meta'],['TikTok','tt'],['Snapchat','snap'],['WhatsApp','meta'],['Gmail','alpha'],['Facebook','meta'],['Minecraft','ms'],
 ['Google Maps','alpha'],['Threads','meta'],['LinkedIn','ms'],['Messenger','meta']].map(([n,o],i)=>({n,o,i}));
function appPos(S,a){const gx=110+(a.i%4)*190,gy=120+Math.floor(a.i/4)*120,col=AI[a.o],row=APPS.filter(z=>z.o===a.o).indexOf(a),ox=95+col*172,oy=150+row*80;
  if(!S.v.appT)return {x:gx,y:gy,p:0};const p=ease((S.t-S.v.appT-a.i*.05)/1.1);return {x:lerp(gx,ox,p),y:lerp(gy,oy,p)-Math.sin(p*Math.PI)*30,p};}
function drawApps(ctx,S){bg(ctx,'#f3f4f8');const sorted=S.v.appT&&S.t-S.v.appT>.2;
  if(sorted){const a=clamp((S.t-S.v.appT-.4)/.8,0,1);ctx.save();ctx.globalAlpha=a;AOWN.forEach((o,i)=>{const x=95+i*172;ctx.fillStyle='#fff';rr(ctx,x-80,66,160,450,12);ctx.fill();ctx.strokeStyle=o.c;ctx.lineWidth=2;ctx.stroke();txt(ctx,o.n,x,92,{s:14,w:800,c:o.c,a:'center'});});
    ['U.S. owners since Jan 2026:','Oracle, Silver Lake, MGX','15% each. ByteDance','(China) kept 19.9%.'].forEach((s,k)=>txt(ctx,s,95+3*172,250+k*17,{s:12,c:C.soft,a:'center'}));ctx.restore();}
  else txt(ctx,'Apps on a typical phone',444,52,{s:20,w:800,c:C.ink,a:'center'});
  APPS.forEach(a=>{const p=appPos(S,a),col=sorted?AOWN[AI[a.o]].c:'#8a93a3';ctx.fillStyle=col;rr(ctx,p.x-30,p.y-36,60,60,14);ctx.fill();
    txt(ctx,a.n[0],p.x,p.y+3,{s:28,w:800,c:'#fff',a:'center'});txt(ctx,a.n,p.x,p.y+44,{s:13,w:700,c:C.ink,a:'center'});});}
function drawHours(ctx,S){const m=S.v.min,hy=m*365/60,job=2080,y=560;ctx.fillStyle='#fff';rr(ctx,30,y-26,830,52,10);ctx.fill();ctx.strokeStyle='#d5d9de';ctx.stroke();
  const w=Math.min(520,520*hy/job);ctx.fillStyle='#e6e8ec';rr(ctx,300,y-10,520,20,10);ctx.fill();ctx.fillStyle=C.rj;rr(ctx,300,y-10,Math.max(6,w),20,10);ctx.fill();
  txt(ctx,m+' min a day = '+Math.round(hy).toLocaleString()+' hours a year',46,y+6,{s:15,w:800,c:C.ink});
  txt(ctx,Math.round(100*hy/job)+'% of a full-time job (2,080 h)',820,y-14,{s:12,c:C.soft,a:'right'});}

/* ---------- concentration: the HHI ---------- */
const MK={search:{l:'Search engines, Aug 2026',f:[['Google',91.1],['Bing',4.5],['Yahoo',1.23],['Yandex',.99],['DuckDuckGo',.7],['Baidu',.62]]},
  eq:{l:'Equal companies'},friends:{l:'Market A: apps for keeping up with friends and family',f:[['Meta (FB+IG)',80],['Snapchat',15],['Others',5]],ill:1},
  time:{l:'Market B: every app that competes for your time',f:[['Meta (FB+IG)',35],['YouTube',25],['TikTok',20],['Snapchat',8],['Others ×4',12,4]],ill:1}};
function firms(S,key){if(key==='eq'){const n=S.v.n;return Array.from({length:n},(_,k)=>['Co. '+(k+1),100/n]);}return MK[key].f;}
const hhi=f=>f.reduce((a,[_,s,k])=>a+(k?k*(s/k)*(s/k):s*s),0);
function drawHHI(ctx,S,key,x0,y0,wmax,title){const f=firms(S,key),h=hhi(f),u=Math.min(3.9,wmax/ f.reduce((a,[_,s])=>a+Math.max(s,8),0)*1.6);
  if(title)txt(ctx,title,x0,y0-12,{s:15,w:800,c:C.ink});
  let x=x0;const base=y0+380;f.forEach(([n,s,k],i)=>{const side=Math.max(4,s*u*(k?1/Math.sqrt(k):1)),col=i===0?C.rj:['#2f6db5','#1f7a45','#a77d16','#62626a','#7a4b2a'][(i-1)%5];
    const reps=k||1;for(let r=0;r<reps;r++){ctx.fillStyle=col+'cc';ctx.fillRect(x,base-side,side,side);ctx.strokeStyle='#fff';ctx.strokeRect(x,base-side,side,side);x+=side+4;}
    if(side>=24)txt(ctx,n,x-side/2-4,base+18,{s:12,w:700,c:C.ink,a:'center'});if(side>40)txt(ctx,(k?s/k:s).toFixed(s<10?1:0)+'%',x-side/2-4,base-side/2+5,{s:13,w:800,c:'#fff',a:'center'});});
  const small=f.filter(([n,s,k])=>Math.max(4,s*u*(k?1/Math.sqrt(k):1))<24).map(([n,s,k])=>n+' '+(k?s/k:s).toFixed(s<10?(s<1?2:1):0)+'%');
  if(small.length)txt(ctx,'Small squares: '+small.join(', '),x0,base+40,{s:12,c:C.soft});
  return h;}
function gauge(ctx,h,x,y,w){ctx.fillStyle='#e6e8ec';rr(ctx,x,y,w,18,9);ctx.fill();const f=v=>x+w*Math.min(1,v/10000);
  ctx.fillStyle=h>1800?C.rj:h>1000?C.gold:C.green;rr(ctx,x,y,Math.max(8,f(h)-x),18,9);ctx.fill();
  [[1000,'1,000'],[1800,'1,800: highly concentrated']].forEach(([v,l])=>{ctx.fillStyle=C.ink;ctx.fillRect(f(v)-1,y-6,2,30);txt(ctx,l,f(v)+4,y-10,{s:12,c:C.soft});});
  txt(ctx,'HHI '+Math.round(h).toLocaleString(),x,y+44,{s:22,w:800,c:h>1800?C.rj:C.ink});txt(ctx,'of 10,000 (one company with 100%)',x+150,y+42,{s:13,c:C.soft});}

/* ---------- the viral chart, checked ---------- */
const CARDS=[{c:'Nestlé owns L’Oréal',v:'PARTLY',col:C.gold,a:'Nestlé holds about 20% of L’Oréal’s shares. That is a big stake, not ownership: the founding family holds more.'},
 {c:'Nestlé owns Diesel jeans',v:'FALSE',col:C.rj,a:'Diesel belongs to the Italian fashion group OTB. The 2013 post got this wrong, and it spread anyway.'},
 {c:'Kellogg’s is one company',v:'CHANGED',col:C.blue,a:'It split in 2023. Mars bought the snack side (Pringles, Cheez-It, Pop-Tarts) in Dec 2025; Ferrero bought the U.S. cereals.'},
 {c:'Unilever owns Ben & Jerry’s',v:'CHANGED',col:C.blue,a:'In Dec 2025 Unilever spun off its ice cream as The Magnum Ice Cream Company, now the world’s biggest ice cream maker.'},
 {c:'Johnson & Johnson makes Tylenol',v:'CHANGED',col:C.blue,a:'J&J spun those brands off as Kenvue in 2023. Kimberly-Clark (Huggies, Kleenex) bought Kenvue on Nov 2, 2026.'},
 {c:'Kraft and Heinz are one company',v:'CHANGING',col:C.blue,a:'Kraft Heinz announced in Sept 2025 that it would split into two companies, planned for the second half of 2026.'}];
function drawCards(ctx,S){bg(ctx);txt(ctx,'A chart that went viral in 2012–13. Tap each claim to check it in 2026.',444,40,{s:17,w:800,c:C.ink,a:'center'});
  CARDS.forEach((k,i)=>{const x=34+(i%3)*282,y=66+Math.floor(i/3)*240,w=262,h=222,f=S.v.flip[i],p=f?clamp((S.t-f)/.35,0,1):0,sx=Math.abs(Math.cos(p*Math.PI)),back=p>.5;
    ctx.save();ctx.translate(x+w/2,y+h/2);ctx.scale(Math.max(.02,sx),1);ctx.fillStyle=back?'#fff':'#eef1f5';rr(ctx,-w/2,-h/2,w,h,14);ctx.fill();ctx.strokeStyle=back?k.col:'#c6cbd2';ctx.lineWidth=2;ctx.stroke();ctx.restore();
    if(sx<.15)return;if(!back){const yy=wrapC(ctx,'“'+k.c+'”',x+w/2,y+h/2-10,w-36,22,{s:17,w:800,c:C.ink,a:'center'});txt(ctx,'tap to check',x+w/2,yy+30,{s:13,c:C.soft,a:'center'});}
    else{pill(ctx,k.v,x+w/2,y+30,{s:15,w:800,bg:k.col,bd:null,c:'#fff'});wrap(ctx,k.a,x+16,y+66,w-32,19,{s:14,c:C.ink});}});
  if(Object.keys(S.v.flip).length>=6){ctx.fillStyle='#fff';rr(ctx,34,544,826,44,10);ctx.fill();ctx.strokeStyle=C.green;ctx.lineWidth=2;ctx.stroke();
    txt(ctx,'Ownership keeps moving: companies merge, and they also split. A chart is only as good as its date and its sources.',447,571,{s:14,w:700,c:C.green,a:'center'});}}
function wrapC(ctx,s,x,y,w,lh,o){const words=s.split(' '),L=[];let line='';ctx.font=(o.w||500)+' '+(o.s||14)+'px '+Story.h.FONT;
  words.forEach(wd=>{const t=line?line+' '+wd:wd;if(ctx.measureText(t).width>w&&line){L.push(line);line=wd;}else line=t;});if(line)L.push(line);
  const y0=y-(L.length-1)*lh/2;L.forEach((l,k)=>txt(ctx,l,x,y0+k*lh,o));return y0+(L.length-1)*lh;}
function wrap(ctx,s,x,y,w,lh,o){const words=s.split(' ');let line='',yy=y;ctx.font=(o.w||500)+' '+(o.s||14)+'px '+Story.h.FONT;
  words.forEach(wd=>{const t=line?line+' '+wd:wd;if(ctx.measureText(t).width>w&&line){txt(ctx,line,x,yy,o);line=wd;yy+=lh;}else line=t;});if(line)txt(ctx,line,x,yy,o);}

/* ---------- tell-it pictures ---------- */
const fr=fn=>ctx=>{ctx.save();ctx.beginPath();ctx.rect(0,0,300,193.3);ctx.clip();ctx.fillStyle=C.wall;ctx.fillRect(0,0,300,194);fn(ctx);ctx.restore();};
const FRAMES=[
 {label:'A shelf shows many brands that look like rivals',draw:fr(ctx=>{for(let i=0;i<8;i++)pkg(ctx,40+(i%4)*72,60+Math.floor(i/4)*80,['bag','bottle','box','can'][i%4],'',TONE[i%6],.6);})},
 {label:'Sorted by owner, the brands collapse into a few companies',draw:fr(ctx=>{[0,1,2].forEach(c=>{ctx.fillStyle=OWN[c].c;rr(ctx,30+c*90,30,70,140,8);ctx.fill();});})},
 {label:'The apps that hold our attention also belong to a few owners',draw:fr(ctx=>{for(let i=0;i<6;i++){ctx.fillStyle=i<3?'#3a4fa3':'#2f6db5';rr(ctx,40+(i%3)*80,40+Math.floor(i/3)*70,50,50,10);ctx.fill();}})},
 {label:'Square each share and add: one giant scores far higher than many small companies',draw:fr(ctx=>{ctx.fillStyle=C.rj+'cc';ctx.fillRect(30,40,130,130);ctx.fillStyle='#2f6db5cc';ctx.fillRect(170,140,30,30);ctx.fillRect(206,150,20,20);})},
 {label:'Courts decide what counts as the market, and that changes the answer',draw:fr(ctx=>{txt(ctx,'⚖️',150,110,{s:60,a:'center'});})},
 {label:'Check the viral chart: owners merge, split and change',draw:fr(ctx=>{pill(ctx,'CHANGED',150,70,{s:18,bg:C.blue,bd:null,c:'#fff'});pill(ctx,'FALSE',150,130,{s:18,bg:C.rj,bd:null,c:'#fff'});})}];

/* ---------- chapters ---------- */
Story.start({
  id:'brands',title:'How many companies are on this shelf?',W,H,labHref:'../index.html',
  about:'<p><b>What is real (checked Nov 29, 2026).</b> Every brand-owner pair is current as of this date: Mars bought Kellanova (Dec 11, 2025); Ferrero bought WK Kellogg Co, the U.S. cereal maker (Sept 2025); Unilever spun off The Magnum Ice Cream Company (Dec 2025); Kimberly-Clark completed its purchase of Kenvue (Nov 2, 2026); Kraft Heinz announced a split in Sept 2025. Some brands have different owners in different countries (Kellogg’s cereals belong to Ferrero in North America and to Mars elsewhere). Pew Research Center: about 9 in 10 U.S. teens use YouTube; TikTok 63%, Instagram 61%, Snapchat 55%. Meta: 3.64 billion daily active people (Sept 2026). The U.S. TikTok app is run by TikTok USDS Joint Venture (Oracle, Silver Lake and MGX 15% each; ByteDance 19.9%). Search shares are StatCounter’s for Aug 2026.</p><p><b>What is simplified.</b> The shelf is 24 brands we picked; a real store has thousands, and many brands are small or independent. Packages are drawn as plain shapes, not real packaging. Market A and Market B in step 5 use <b>made-up round shares</b> to show the idea; the court did not publish those numbers. HHI uses market shares in percent; the 1,800 line is from the 2023 U.S. Merger Guidelines.</p>',
  tell:{frames:FRAMES,terms:['brand','owner|parent','HHI|concentrat','square','market','attention|feed'],
    nudge:'For each picture ask: what had to be true before this could happen?',
    done:'<b>That is the story.</b> Now tell it in your own words. Your opinion is not graded; your use of the numbers is.',
    prompt:'Do the brands on a shelf (or the apps on your phone) give you real choices? Use one count and one HHI from this page. Then say what, if anything, you would change about how you shop or scroll, and why.',placeholder:'On the shelf, 24 brands came from… The HHI for search is… I think… because…'},
  chapters:[
  {rail:'The question',title:'Twenty-four brands on one shelf',
   predict:{key:'owners',q:'These 24 brands look like rivals. How many different companies own all 24?',opts:['About 24: each its own company','About 12','About 6','About 2'],right:2,after:'<b>Locked in.</b> Step 2 sorts the shelf.'},
   text:'<p class="why">You choose between these every week: chips, sports drinks, deodorant, toothpaste. Do you really have 24 choices?</p>',
   alt:'Think about how a big company grows: it can build new brands, or it can buy brands that already have fans.',
   draw(ctx,S){drawShelf(ctx,S,{title:'A store aisle, Thanksgiving week 2026'});
     Who.panel(ctx,'In the news',[['🛒','Mars bought Pringles maker'],['🥣','Ferrero bought U.S. Kellogg’s'],['🍦','Ben & Jerry’s: new owner'],['💊','Tylenol: new owner (Nov 2)'],['❓','how many owners?']],['Checked Nov 29, 2026. Sources','under the picture.']);}},

  {rail:'Sort it',title:'Sort the shelf by owner',live:true,
   text(S){if(!S.v.sortT)return 'Tap any brand to see who owns it. Then <b>sort the whole shelf by owner</b> and watch the 24 brands move.';
     return '<b>24 brands, 6 owners.</b> Mars alone has 5 of them, and PepsiCo has 5 more. Some owners are in other countries: Ferrero is Italian, Unilever is British. And one brand can have two owners: Kellogg’s cereals belong to Ferrero in North America but to Mars everywhere else.';},
   alt:'It is like a family reunion: 24 cousins at the table, but only 6 families. They might argue, but at the end of the day the money goes home to the same 6 houses.',
   ui:[{type:'button',label:'🔀 Sort the shelf by owner',pulse:true,act(S){S.v.sortT=S.t;},show:S=>!S.v.sortT},{type:'button',label:'Put them back',ghost:true,act(S){S.v.sortT=0;},show:S=>!!S.v.sortT}],
   todo:[{t:'Tap 3 brands to see the owner',ok:S=>Object.keys(S.v.tapped).length>=3},{t:'Sort the shelf',ok:S=>!!S.v.sortT}],
   enter(S){S.v.sortT=0;S.v.pick=null;S.v.tapped={};},
   click(S,x,y){const b=hitBrand(S,x,y);if(b){S.v.pick=b.i;S.v.tapped[b.i]=1;}},
   draw(ctx,S){drawShelf(ctx,S);
     Who.panel(ctx,'The owners',OWN.map(o=>['🏢',o.n+': '+B.filter(b=>b.o===o.k).length]),['Owners as of Nov 29, 2026.','Mars is family-owned.']);}},

  {rail:'Your feed',title:'The apps on your phone',live:true,
   text(S){return S.v.appT?'Tristan Harris, a former design ethicist at Google, said in a 2017 TED talk that “a handful of people working at a handful of tech companies” steer what billions of people see. <b>Meta</b> alone reached <b>3.64 billion</b> people a day in Sept 2026: about <b>44%</b> of the world’s 8.2 billion. These apps are free because the product they sell is <b>your attention</b>, to advertisers.':
     'Nine in ten U.S. teens use YouTube; most use TikTok, Instagram or Snapchat (Pew Research Center, a nonpartisan survey group, 2025). <b>Sort these apps by owner.</b> Then slide how long you spend on feeds.';},
   alt:'A free app is like a free concert where the band is paid by the sponsors on the banners. The longer you stay, the more banners you see, and the more the sponsors pay.',
   ui:[{type:'button',label:'🔀 Sort the apps by owner',pulse:true,act(S){S.v.appT=S.t;},show:S=>!S.v.appT},
       {type:'range',key:'min',min:0,max:360,step:15,val:120,label:'Minutes a day on feeds',fmt:v=>v+' min',stops:[{v:60,l:'1 h'},{v:180,l:'3 h'},{v:300,l:'5 h'}],on(S){S.v.minSeen=1;}}],
   todo:[{t:'Sort the apps',ok:S=>!!S.v.appT},{t:'Slide your minutes',ok:S=>S.v.min!==120||S.v.minSeen}],
   enter(S){S.v.appT=0;S.v.min=120;S.v.minSeen=0;},
   draw(ctx,S){drawApps(ctx,S);drawHours(ctx,S);
     Who.panel(ctx,'Attention, by the numbers',[['📱','9 in 10 teens use YouTube'],['👥','Meta: 3.64 billion a day'],['🌍','≈ 44% of all people'],['💵','Meta: $64.6 billion in 3 months'],['⚖️','Aug 2026: up to $18.6 billion'],['','to states over teen mental health']],['Pew (2025); Meta Q3 2026 results;','Harris, TED2017.']);}},

  {rail:'Measure it',title:'Measure how squeezed a market is',live:true,
   text(S){const k=S.v.mk,h=hhi(firms(S,k));return k==='search'?'How do you put a number on “too few sellers”? Economists take each company’s <b>market share</b> (its percent of all sales), square it, and add them up. The total is called the <b>HHI</b> (Herfindahl–Hirschman Index). Google has <b>91.1%</b> of searches worldwide, so its square alone is <b>8,299</b>. Total: about <b>'+Math.round(h).toLocaleString()+'</b>. Each square in the picture is that company’s score.':
     'With <b>'+S.v.n+' equal companies</b>, each has '+(100/S.v.n).toFixed(1)+'%, so HHI = '+S.v.n+' × '+(100/S.v.n).toFixed(1)+'² = <b>'+Math.round(h).toLocaleString()+'</b>. '+(h>1800?'Still above 1,800: the government’s competition watchdogs (the FTC and the Justice Department) call that <b>highly concentrated</b>.':'Below 1,800: not highly concentrated.')+' Find the smallest number of companies that gets under 1,800.';},
   alt:'Why square? One company with 90% has far more power than nine companies with 10% each. Squaring makes big shares count much more: 90² = 8,100, but 9 × 10² = 900.',
   ui:[{type:'seg',key:'mk',val:'search',label:'Market',opts:[{v:'search',l:'Search engines (real)'},{v:'eq',l:'Equal companies'}],on(S,v){S.v.mkSeen[v]=1;}},
       {type:'range',key:'n',min:1,max:12,step:1,val:4,label:'How many equal companies',fmt:v=>v,stops:[{v:2,l:'2'},{v:6,l:'6'},{v:10,l:'10'}]}],
   todo:[{t:'Look at the real search market',ok:S=>S.v.mkSeen.search},{t:'Get equal companies under 1,800',ok:S=>S.v.mk==='eq'&&hhi(firms(S,'eq'))<1800}],
   strip:{terms:[{k:'h',html:'HHI',note:'The concentration score: 0 to 10,000.'},{k:'s',html:'s₁² + s₂² + …',note:'Each company’s market share in percent, squared, then added up.'}],ops:['='],hint:'HHI = s₁² + s₂² + s₃² + …'},
   enter(S){S.v.mk='search';S.v.n=4;S.v.mkSeen={search:1};},
   draw(ctx,S){bg(ctx);const h=drawHHI(ctx,S,S.v.mk,40,70,800,S.v.mk==='search'?MK.search.l+' (StatCounter)':S.v.n+' equal companies');gauge(ctx,h,40,500,800);
     Who.panel(ctx,'Reading the HHI',[['🟢','under 1,000: spread out'],['🟡','1,000–1,800: in between'],['🔴','over 1,800: highly concentrated'],['🔍','search: about 8,300'],['🧮','one company: 100² = 10,000']],['2023 U.S. Merger Guidelines;','StatCounter, Aug 2026.']);}},

  {rail:'Draw the line',title:'What counts as “the market”?',live:true,
   text(S){return S.v.def==='friends'?'In 2020 the <b>Federal Trade Commission</b> (FTC), the government’s competition watchdog, sued Meta for buying Instagram and WhatsApp to avoid competing with them. In <b>FTC v. Meta</b>, the FTC said the market is apps for keeping up with friends and family. Draw the line there and Meta looks huge (made-up round shares, to show the idea).':
     'The judge disagreed. On <b>Nov 18, 2025</b> he ruled the FTC had not shown Meta holds monopoly power <b>now</b>, because TikTok and YouTube compete for the same time. Same company, wider line, much lower HHI. In <b>U.S. v. Google</b>, a different judge found an illegal search monopoly (2024) but would not force a Chrome sale; both sides kept fighting on appeal in 2026.';},
   alt:'Is a hot dog stand a monopoly? If the market is “hot dogs on this corner,” yes. If it is “lunch downtown,” no. Lawyers spend years arguing about where that line goes.',
   ui:[{type:'seg',key:'def',val:'friends',label:'Draw the market as',opts:[{v:'friends',l:'Market A: friends and family'},{v:'time',l:'Market B: all apps for your time'}],on(S,v){S.v.defSeen[v]=1;}}],
   todo:[{t:'Look at both markets',ok:S=>S.v.defSeen.friends&&S.v.defSeen.time}],
   enter(S){S.v.def='friends';S.v.defSeen={friends:1};},
   draw(ctx,S){bg(ctx);const k=S.v.def,h=drawHHI(ctx,S,k,40,70,800,MK[k].l);gauge(ctx,h,40,500,800);txt(ctx,'Shares are made up to show the idea, not court figures.',860,60,{s:12,c:C.soft,a:'right'});
     Who.panel(ctx,'Two cases, two results',[['🔍','Google search: monopoly (2024)'],['🌐','no forced Chrome sale (2025)'],['📝','appeals filed Feb 2026'],['👥','Meta: FTC lost (Nov 2025)'],['🎵','TikTok, YouTube = rivals']],['U.S. v. Google; FTC v. Meta','(D.D.C.).']);}},

  {rail:'Check the chart',title:'Check the viral chart',live:true,
   links:[{t:'Tristan Harris, TED2017',u:'https://www.ted.com/talks/tristan_harris_how_a_handful_of_tech_companies_control_billions_of_minds_every_day',d:'the attention talk'},{t:'Pew: Teens, social media and AI chatbots 2025',u:'https://www.pewresearch.org/internet/2025/12/09/teens-social-media-and-ai-chatbots-2025/',d:'which apps teens use'},{t:'The Magnum Ice Cream Company: our story',u:'https://corporate.magnumicecream.com/en/investors/demerger-information.html',d:'how a brand changes hands'}],
   text(S){const n=Object.keys(S.v.flip).length;return n<6?'Ownership charts get shared for years. <b>Tap each claim</b> and check it against 2026.':
     'Of 6 claims, <b>1 was false</b>, 1 partly true, and <b>4 have changed</b> since the chart spread. What you can do: compare the <b>unit price</b>. At Walmart, Heinz ketchup cost $2.98 for 14 oz and the store brand cost 98¢ (2025): about <b>3 times</b> as much per ounce. And new brands still start small: Ben & Jerry’s began in 1978 with $12,000 and a $5 ice cream course. Pope Benedict XVI wrote in <i>Charity in Truth</i> (2009), a letter to the whole Church on the economy, that buying is <b>“always a moral — and not simply economic — act.”</b>';},
   alt:'Before you share a chart, ask three questions: When was it made? Who made it? Can I find the same fact in a second, newer source?',
   todo:[{t:'Check all 6 claims',ok:S=>Object.keys(S.v.flip).length>=6}],
   enter(S){S.v.flip={};},
   click(S,x,y){CARDS.forEach((k,i)=>{const cx=34+(i%3)*282,cy=66+Math.floor(i/3)*240;if(x>cx&&x<cx+262&&y>cy&&y<cy+222&&!S.v.flip[i])S.v.flip[i]=S.t;});},
   draw(ctx,S){drawCards(ctx,S);
     Who.panel(ctx,'Check any chart',[['📅','When was it made?'],['🧾','Who made it, from what?'],['🔁','Find a second source'],['🏷️','Compare unit prices'],['🌱','Small brands still start']],['Benedict XVI, Caritas in','Veritate 66 (2009).']);}},

  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
