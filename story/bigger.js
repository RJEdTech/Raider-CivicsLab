/* Raider CivicsLab story: "Is Walmart bigger than Norway?"  Part 2 of the "Bigger than a country?" series (Nov 29, 2026).
   Math: ranking, percent, why sales double count (value added), choosing a fair unit before comparing.
   Sources (checked Nov 29, 2026):
   Martins, F., "Top 100 Economies: The New Map of Global Economic Power," Católica Lisbon CRBL research note, June 2026
   (doi 10.34632/2a83-3558): countries' government revenue (IMF World Revenue Longitudinal Data) vs companies' revenue
   (Fortune Global 500, 2025): 67 of the top 100 are companies; the table below is that ranking (USD billions).
   Global Justice Now (2016, 2018): 69 of the top 100 by the same method.
   IMF World Economic Outlook nominal GDP, 2025 estimates (via Worldometers): the GDP list below.
   UNCTAD press release (Aug 2002): sales vs GDP is "conceptually flawed"; value added = salaries and benefits +
   depreciation and amortization + pre-tax income; by value added, 29 of the 100 largest economic entities were
   companies (2000 data); Exxon's value added $63 billion. Fortune 500 (2001): Exxon Mobil 2000 revenue $210.4 billion.
   Walmart (FY2026): about 2.1 million associates, 1.6 million in the U.S. UNCTAD (Feb 2013): value chains run by
   transnational corporations carry about 80% of global trade; developing countries' share of value-added trade rose from
   20% (1990) to over 40%. OECD Corporate Tax Statistics 2026: multinationals pay almost 45% of corporate tax revenue.
   EU Tax Observatory (2023): $1 trillion of profits shifted to tax havens in 2022, 35% of foreign profits.
   OpenSecrets: U.S. federal lobbying passed $5 billion in 2025 (companies, unions, trade groups and others).
   Meta Q3 2026 results: agreement with state attorneys general of up to about $18.59 billion (Aug 2026).
   U.S. v. Google (Aug 2024): illegal monopoly in search. */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow}=Story.h;
const W=1200,H=600;
const C={ink:'#26262b',soft:'#62626a',rj:'#C11430',blue:'#2f6db5',green:'#1f7a45',gold:'#a77d16'};
const bg=(ctx,c)=>{ctx.fillStyle=c||'#f4f6f8';ctx.fillRect(0,0,W,H);};

/* ---------- data ---------- */
// Católica 2026 ranking: [name, 'c' country | 'f' firm, USD billions]. Countries = government revenue; firms = revenue.
const GOVREV=[['United States','c',8564],['China','c',4799],['Germany','c',2179],['France','c',1624],['Japan','c',1429],['United Kingdom','c',1396],['Italy','c',1118],['Canada','c',948],['Brazil','c',860],['India','c',817],
 ['Russia','c',768],['Spain','c',728],['Walmart','f',681],['Amazon','f',638],['Australia','c',631],['State Grid','f',548],['Netherlands','c',528],['Saudi Aramco','f',480],['Mexico','c',423],['South Korea','c',415],
 ['China Natl. Petroleum','f',413],['Sinopec','f',407],['UnitedHealth','f',400],['Poland','c',392],['Apple','f',391],['Türkiye','c',380],['CVS Health','f',373],['Berkshire Hathaway','f',371],['McKesson','f',359],['Volkswagen','f',351],
 ['Alphabet','f',350],['Exxon Mobil','f',350],['Belgium','c',335],['Saudi Arabia','c',332],['Toyota','f',315],['Switzerland','c',304],['China State Constr.','f',304],['Cencora','f',294],['Norway','c',292],['Shell','f',289],
 ['Sweden','c',289],['JPMorgan Chase','f',279],['Austria','c',275],['Costco','f',254],['Cigna','f',247],['Microsoft','f',245],['Trafigura','f',243],['Glencore','f',231],['Cardinal Health','f',227],['ICBC','f',221],
 ['Samsung','f',221],['Denmark','c',219],['Hon Hai (Foxconn)','f',214],['Chevron','f',203],['Agricultural Bank of China','f',197],['China Construction Bank','f',197],['TotalEnergies','f',196],['BP','f',195],['Bank of America','f',192],['General Motors','f',187],
 ['Argentina','c',187],['Israel','c',185],['Ford','f',185],['Indonesia','c',179],['Elevance Health','f',177],['Bank of China','f',176],['Citigroup','f',171],['Stellantis','f',170],['Meta','f',165],['Centene','f',163],
 ['China Railway Eng.','f',161],['JD.com','f',161],['Ireland','c',160],['China Life','f',160],['Home Depot','f',160],['Finland','c',159],['Ping An','f',159],['Mercedes-Benz','f',157],['BMW','f',154],['UAE','c',154],
 ['Fannie Mae','f',153],['China Railway Constr.','f',148],['Walgreens','f',148],['Kroger','f',147],['BNP Paribas','f',146],['Santander','f',146],['HSBC','f',146],['Phillips 66','f',145],['China Mobile','f',145],['Honda','f',142],
 ['Marathon Petroleum','f',140],['China Communications Constr.','f',139],['CITIC','f',139],['Alibaba','f',138],['Czechia','c',137],['Portugal','c',136],['Verizon','f',135],['CNOOC','f',131],['NVIDIA','f',130],['China Resources','f',130]];
const FIRMS=GOVREV.filter(e=>e[1]==='f');
// IMF 2025 nominal GDP, USD billions (every economy at or above $123 billion)
const GDP=[['United States',30860],['China',19630],['Germany',5120],['Japan',4450],['United Kingdom',4010],['India',3910],['France',3380],['Russia',2570],['Italy',2550],['Canada',2320],['Brazil',2280],['Spain',1910],
 ['South Korea',1880],['Australia',1840],['Mexico',1840],['Türkiye',1600],['Indonesia',1450],['Netherlands',1320],['Saudi Arabia',1270],['Switzerland',1060],['Poland',1040],['Taiwan',921],['Belgium',725],['Argentina',684],
 ['Ireland',680],['Sweden',677],['Israel',617],['UAE',614],['Singapore',604],['Austria',580],['Thailand',577],['Norway',530],['Vietnam',494],['Philippines',487],['Malaysia',473],['Denmark',471],['Bangladesh',458],['Colombia',457],
 ['Romania',429],['South Africa',427],['Hong Kong',427],['Pakistan',408],['Czechia',392],['Iran',371],['Egypt',365],['Chile',357],['Portugal',346],['Peru',342],['Finland',318],['Kazakhstan',306],['Nigeria',290],['Algeria',284],
 ['Greece',280],['Iraq',264],['New Zealand',260],['Hungary',247],['Qatar',216],['Ukraine',214],['Cuba',202],['Morocco',184],['Kuwait',157],['Slovakia',154],['Uzbekistan',147],['Angola',141],['Kenya',136],['Bulgaria',131],['Ecuador',130],['Guatemala',123]];
function rank(m,share){let L;if(m==='gov')L=GOVREV.map(([n,t,v])=>({n,t,v}));
  else{L=GDP.map(([n,v])=>({n,t:'c',v})).concat(FIRMS.map(([n,t,v])=>({n,t,v:m==='va'?v*share:v,rev:v})));}
  return L.sort((a,b)=>b.v-a.v).slice(0,50);}
const count=(m,share)=>rank(m,share).filter(e=>e.t==='f').length;
const fmtB=v=>v>=1000?'$'+(v/1000).toFixed(v>=10000?0:1)+'T':'$'+Math.round(v)+'B';

/* ---------- 50 tiles that slide to their new rank when the ruler changes ---------- */
function tiles(ctx,S,m,share){const L=rank(m,share),lay=S.v.lay||(S.v.lay={}),k=1-Math.exp(-(S.dt||.016)*7);const ids=new Set();
  L.forEach((e,i)=>{const tx=24+(i%10)*86,ty=62+Math.floor(i/10)*96;ids.add(e.n);const p=lay[e.n]||(lay[e.n]={x:tx,y:ty+30,a:0});p.x+= (tx-p.x)*k;p.y+=(ty-p.y)*k;p.a+=(1-p.a)*k;p.e=e;p.r=i+1;});
  Object.keys(lay).forEach(id=>{if(!ids.has(id)){const p=lay[id];p.a+=(0-p.a)*k;p.y+=1.5;if(p.a<.02)delete lay[id];}});
  Object.values(lay).forEach(p=>{const e=p.e,firm=e.t==='f',sel=S.v.sel===e.n;ctx.save();ctx.globalAlpha=clamp(p.a,0,1);
    ctx.fillStyle='#fff';rr(ctx,p.x,p.y,80,86,9);ctx.fill();ctx.strokeStyle=sel?C.ink:firm?C.rj:C.blue;ctx.lineWidth=sel?3:1.5;ctx.stroke();
    ctx.fillStyle=firm?C.rj:C.blue;rr(ctx,p.x,p.y,80,20,9);ctx.fill();ctx.fillRect(p.x,p.y+10,80,10);
    txt(ctx,'#'+p.r+(firm?' company':' country'),p.x+40,p.y+14,{s:11,w:700,c:'#fff',a:'center'});
    const nm=e.n,w2=nm.split(' ');let l1=nm,l2='';if(nm.length>12&&w2.length>1){const h=Math.ceil(w2.length/2);l1=w2.slice(0,h).join(' ');l2=w2.slice(h).join(' ');}
    txt(ctx,l1,p.x+40,p.y+40,{s:l1.length>13?10.5:12,w:700,c:C.ink,a:'center'});if(l2)txt(ctx,l2,p.x+40,p.y+54,{s:l2.length>13?10.5:12,w:700,c:C.ink,a:'center'});
    txt(ctx,fmtB(e.v),p.x+40,p.y+76,{s:13,w:800,c:firm?C.rj:C.blue,a:'center'});ctx.restore();});
  const n=L.filter(e=>e.t==='f').length;return {n,L};}
function hitTile(S,x,y){const lay=S.v.lay||{};for(const id in lay){const p=lay[id];if(p.a>.5&&x>p.x&&x<p.x+80&&y>p.y&&y<p.y+86)return id;}return null;}
function header(ctx,s,n){txt(ctx,s,24,40,{s:17,w:800,c:C.ink});pill(ctx,n+' of the top 50 are companies',870,34,{s:15,w:800,bg:n?C.rj:C.green,bd:null,c:'#fff',a:'right'});}

/* ---------- the T-shirt chain (value added) ---------- */
const CHAIN=[{w:'Cotton farm',i:'🌱',sale:2,buy:0},{w:'Yarn mill',i:'🧵',sale:5,buy:2},{w:'T-shirt factory',i:'🏭',sale:9,buy:5},{w:'Store',i:'🏬',sale:20,buy:9}];
function drawChain(ctx,S){bg(ctx,'#f7f5ef');const n=S.v.links,u=15;txt(ctx,'One T-shirt, four businesses',444,40,{s:20,w:800,c:C.ink,a:'center'});
  let salesSum=0,vaSum=0;CHAIN.forEach((s,k)=>{const x=60+k*205,on=k<n;ctx.save();ctx.globalAlpha=on?1:.25;txt(ctx,s.i,x+60,100,{s:38,a:'center'});txt(ctx,s.w,x+60,132,{s:15,w:800,c:C.ink,a:'center'});
    const base=470,hS=s.sale*u,hB=s.buy*u;ctx.fillStyle='#d9dde3';rr(ctx,x+20,base-hS,80,hS,6);ctx.fill();
    ctx.fillStyle=C.green;rr(ctx,x+20,base-hS,80,hS-hB,6);ctx.fill();if(hB){ctx.fillStyle='#b9c0ca';ctx.fillRect(x+20,base-hB,80,hB);txt(ctx,'bought $'+s.buy,x+60,base-hB/2+5,{s:12,w:700,c:C.ink,a:'center'});}
    txt(ctx,'added $'+(s.sale-s.buy),x+60,base-hS+(hS-hB)/2+5,{s:12,w:800,c:'#fff',a:'center'});txt(ctx,'sells for $'+s.sale,x+60,base-hS-10,{s:14,w:800,c:C.ink,a:'center'});
    if(k<3&&on&&k+1<n)arrow(ctx,x+108,base-hS/2,x+222,base-CHAIN[k+1].sale*u/2,{c:C.soft,lw:2});ctx.restore();
    if(on){salesSum+=s.sale;vaSum+=s.sale-s.buy;}});
  ctx.fillStyle='#fff';rr(ctx,40,496,820,90,12);ctx.fill();ctx.strokeStyle='#d5d9de';ctx.stroke();
  txt(ctx,'Add up every sale: $'+salesSum,70,530,{s:18,w:800,c:C.soft});txt(ctx,'Add up value added: $'+vaSum,70,566,{s:18,w:800,c:C.green});
  if(n>=4)txt(ctx,'Sales counted the cotton 4 times. Value added counts it once.',840,548,{s:15,w:700,c:C.rj,a:'right'});}

/* ---------- the full ledger ---------- */
const LEDGER=[{s:1,i:'👷',t:'Jobs',d:'Walmart: about 2.1 million workers, 1.6 million in the U.S.'},
 {s:1,i:'🚢',t:'Trade links',d:'Supply chains run by multinationals carry about 80% of world trade.'},
 {s:1,i:'📈',t:'A way up',d:'Poorer countries’ share of value-added trade: 20% (1990) to over 40%.'},
 {s:1,i:'🧾',t:'Taxes',d:'Multinationals pay almost 45% of all corporate tax collected.'},
 {s:-1,i:'🏝️',t:'Profit shifting',d:'About 35% of foreign profits were booked in tax havens (2022).'},
 {s:-1,i:'🏛️',t:'Lobbying',d:'U.S. federal lobbying passed $5 billion in 2025.'},
 {s:-1,i:'📱',t:'Harms paid later',d:'Meta: up to $18.6 billion to states over teen mental health (2026).'},
 {s:-1,i:'🔒',t:'Market power',d:'Google was ruled an illegal search monopoly (2024).'}];
function drawLedger(ctx,S){bg(ctx,'#f7f5ef');txt(ctx,'What a giant company brings, and what it can take. Tap each card.',444,36,{s:16,w:800,c:C.ink,a:'center'});
  const on=S.v.led,plus=LEDGER.filter((c,i)=>on[i]&&c.s>0).length,minus=LEDGER.filter((c,i)=>on[i]&&c.s<0).length;
  // the balance
  const tilt=clamp((minus-plus)*.05,-.2,.2),cx=444,cy=330;ctx.save();ctx.translate(cx,cy);ctx.rotate(tilt);ctx.fillStyle=C.ink;ctx.fillRect(-300,-4,600,8);ctx.restore();
  ctx.fillStyle=C.ink;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx-30,cy+70);ctx.lineTo(cx+30,cy+70);ctx.closePath();ctx.fill();
  [[-1,'Brings',C.green,plus],[1,'Takes',C.rj,minus]].forEach(([sd,l,c,n])=>{const px=cx+sd*270,py=cy+Math.sin(tilt)*270*sd;ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px,py+34);ctx.stroke();
    ctx.fillStyle=c+'22';rr(ctx,px-90,py+34,180,40,10);ctx.fill();ctx.strokeStyle=c;ctx.stroke();txt(ctx,l+': '+n,px,py+60,{s:16,w:800,c,a:'center'});});
  LEDGER.forEach((c,i)=>{const col=c.s>0?0:1,row=c.s>0?i:i-4,x=col?470:24,y=60+row*0,yy=[60,60,60,60][row];const bx=24+(i%4)*212,by=c.s>0?58:430;
    const show=on[i];ctx.fillStyle=show?'#fff':'#eef1f5';rr(ctx,bx,by,200,show?150:96,12);ctx.fill();ctx.strokeStyle=show?(c.s>0?C.green:C.rj):'#c6cbd2';ctx.lineWidth=2;ctx.stroke();
    txt(ctx,c.i,bx+28,by+36,{s:26,a:'center'});txt(ctx,c.t,bx+52,by+34,{s:15,w:800,c:C.ink});
    if(show)wrapT(ctx,c.d,bx+14,by+64,172,18,{s:13,c:C.ink});else txt(ctx,'tap to read',bx+52,by+62,{s:12,c:C.soft});});}
function wrapT(ctx,s,x,y,w,lh,o){const words=s.split(' ');let line='',yy=y;ctx.font=(o.w||500)+' '+(o.s||14)+'px '+Story.h.FONT;
  words.forEach(wd=>{const t=line?line+' '+wd:wd;if(ctx.measureText(t).width>w&&line){txt(ctx,line,x,yy,o);line=wd;yy+=lh;}else line=t;});if(line)txt(ctx,line,x,yy,o);}

/* ---------- tell-it pictures ---------- */
const fr=fn=>ctx=>{ctx.save();ctx.beginPath();ctx.rect(0,0,300,193.3);ctx.clip();ctx.fillStyle='#f4f6f8';ctx.fillRect(0,0,300,194);fn(ctx);ctx.restore();};
const tile=(ctx,x,y,c)=>{ctx.fillStyle=c;rr(ctx,x,y,22,22,4);ctx.fill();};
const FRAMES=[
 {label:'Rank by money coming in: about half the top 50 are companies',draw:fr(ctx=>{for(let i=0;i<20;i++)tile(ctx,30+(i%10)*25,50+Math.floor(i/10)*30,i%2?C.rj:C.blue);})},
 {label:'Compare sales to GDP and companies still look huge',draw:fr(ctx=>{ctx.fillStyle=C.rj;ctx.fillRect(60,60,60,110);ctx.fillStyle=C.blue;ctx.fillRect(170,90,60,80);})},
 {label:'But sales count the same cotton again at every step',draw:fr(ctx=>{[2,5,9,20].forEach((v,k)=>{ctx.fillStyle='#b9c0ca';ctx.fillRect(30+k*65,170-v*6,45,v*6);});})},
 {label:'Value added counts each dollar once, like GDP does',draw:fr(ctx=>{[2,3,4,11].forEach((v,k)=>{ctx.fillStyle=C.green;ctx.fillRect(30+k*65,170-v*9,45,v*9);});})},
 {label:'With a fair ruler, no company makes the top 50',draw:fr(ctx=>{for(let i=0;i<20;i++)tile(ctx,30+(i%10)*25,50+Math.floor(i/10)*30,C.blue);})},
 {label:'Size is not the whole story: count what a company brings and what it takes',draw:fr(ctx=>{txt(ctx,'⚖️',150,115,{s:64,a:'center'});})}];

/* ---------- chapters ---------- */
const RUL={gov:'Ruler 1: money coming in (company revenue vs. government revenue)',gdp:'Ruler 2: company sales vs. country GDP',va:'Ruler 3: value added vs. GDP (a fair match)'};
Story.start({
  id:'bigger',title:'Is Walmart bigger than Norway?',W,H,labHref:'../index.html#measurewealth',
  about:'<p><b>What is real (checked Nov 29, 2026).</b> Ruler 1 is the June 2026 ranking by Felipe Martins (Católica Lisbon School of Business): company revenues from the Fortune Global 500 (2025), country government revenues from IMF data; 67 of the top 100 are companies, and by our count 26 of the top 50. It repeats the method Global Justice Now used in 2016 (69 of 100). Ruler 2 uses IMF 2025 GDP estimates and the same company revenues. UNCTAD (2002) explained why sales vs. GDP is unfair and ranked by value added instead: 29 of the top 100 were companies in 2000; Exxon’s value added was $63 billion on $210 billion of sales (30%).</p><p><b>What is simplified.</b> Ruler 3 uses <b>one value-added share for every company</b> (you choose it). Real shares differ a lot: a grocery chain keeps a thin slice of each sale, an oil producer or software company keeps much more. To do it properly you would add up each company’s wages, depreciation and pre-tax profit from its annual report. The T-shirt prices are made up. The ledger cards are a sample, not a full accounting, and the same company can do things on both sides.</p>',
  tell:{frames:FRAMES,terms:['revenue|sales','GDP','value added','double count|counted','top 50','ruler|compare'],
    nudge:'For each picture ask: what changed between this picture and the one before it?',
    done:'<b>That is the story.</b> Now tell it in your own words.',
    prompt:'Is Walmart bigger than Norway? Answer it twice: once the way the viral chart does, and once with value added. Then say which comparison is fairer, and why.',placeholder:'If you compare sales to GDP… But sales count… With value added…'},
  chapters:[
  {rail:'The question',title:'Companies vs. countries',
   predict:{key:'top50',q:'Rank all countries and companies together. Of the 50 biggest, how many are companies?',opts:['0','About 5','About 25','About 40'],right:2,after:'<b>Hold that number.</b> The answer depends on the ruler you use, and the next steps try three.'},
   text:'<p class="why">You may have seen posts saying Walmart is bigger than Norway. Is that true? It depends on what you measure.</p>',
   alt:'Comparing a company to a country is like comparing a runner to a swimmer. First you have to agree on the race.',
   draw(ctx,S){bg(ctx);txt(ctx,'The claim you see online',444,60,{s:20,w:800,c:C.ink,a:'center'});
     const base=480,u=.5;[['Walmart','sales, FY2025',681,C.rj,240],['Norway','GDP, 2025',530,C.blue,560]].forEach(([n,l,v,c,x])=>{ctx.fillStyle=c;rr(ctx,x-70,base-v*u,140,v*u,10);ctx.fill();
       txt(ctx,n,x,base+32,{s:20,w:800,c:C.ink,a:'center'});txt(ctx,l,x,base+54,{s:14,c:C.soft,a:'center'});txt(ctx,'$'+v+' billion',x,base-v*u-14,{s:18,w:800,c,a:'center'});});
     txt(ctx,'?',400,300,{s:64,w:800,c:C.gold,a:'center'});
     Who.panel(ctx,'Three rulers',[['💵','money coming in'],['📦','sales vs. GDP'],['⚖️','value added vs. GDP'],['🔢','top 50: how many firms?']],['Católica Lisbon (2026); IMF;','UNCTAD.']);}},

  {rail:'Ruler 1',title:'Ruler 1: money coming in',live:true,
   text(S){return 'A June 2026 study from a business school in Lisbon, Portugal, ranked governments by the <b>money they collect</b> (mostly taxes) and companies by the <b>money they take in</b>. Red tiles are companies. <b>26 of the top 50</b> are companies, and 67 of the top 100. Walmart (#13) takes in more than Australia’s government (#15). <b>Tap any tile</b> to see it.'+(S.v.sel?' <br><b>'+S.v.sel+'</b>.':'');},
   alt:'This ruler answers one question well: who has more money passing through their hands in a year? A government’s revenue is mostly taxes; a company’s is mostly sales.',
   todo:[{t:'Tap a company and a country',ok:S=>S.v.selF&&S.v.selC}],
   enter(S){S.v.sel=null;S.v.selF=S.v.selC=0;},
   click(S,x,y){const id=hitTile(S,x,y);if(id){S.v.sel=id;const e=S.v.lay[id].e;if(e.t==='f')S.v.selF=1;else S.v.selC=1;}},
   draw(ctx,S){const r=tiles(ctx,S,'gov');header(ctx,RUL.gov,r.n);
     Who.panel(ctx,'Ruler 1',[['💵','company revenue'],['🏛️','vs. government revenue'],['🔴','top 50: 26 companies'],['🔴','top 100: 67 companies'],['📜','2016 version: 69 of 100']],['Martins, Católica Lisbon (2026);','Global Justice Now (2016).']);}},

  {rail:'Ruler 2',title:'Ruler 2: the viral one',live:true,
   text(S){const n=count('gdp');return 'Now compare company <b>sales</b> to each country’s whole economy, its <b>GDP</b> (gross domestic product: the value of everything its people and businesses produce in a year). Countries move up, because GDP is much bigger than what a government collects. Still <b>'+n+' companies</b> make the top 50, and Walmart ($681 billion) beats Norway ($530 billion). That is where the viral claim comes from. But is it a fair race?';},
   alt:'GDP is everything a country produces in a year: every haircut, harvest and app. Sales are what one company sells. The next step shows why those two are not the same kind of number.',
   todo:[{t:'Find Walmart and Norway',ok:S=>S.v.selW&&S.v.selN}],
   enter(S){S.v.sel=null;S.v.selW=S.v.selN=0;},
   click(S,x,y){const id=hitTile(S,x,y);if(id){S.v.sel=id;if(id==='Walmart')S.v.selW=1;if(id==='Norway')S.v.selN=1;}},
   draw(ctx,S){const r=tiles(ctx,S,'gdp');header(ctx,RUL.gdp,r.n);
     Who.panel(ctx,'Ruler 2',[['📦','company sales'],['🌍','vs. country GDP'],['🔴','top 50: '+r.n+' companies'],['🛒','Walmart: $681 billion'],['🇳🇴','Norway: $530 billion']],['IMF 2025 GDP; Fortune','Global 500 (2025).']);}},

  {rail:'Double counting',title:'Why sales count things twice',live:true,
   text(S){const n=S.v.links;return n<4?'Follow one T-shirt. Each business <b>buys</b> from the one before and <b>sells</b> for more. Tap <b>Next business</b>.':
     'Add every sale and you get <b>$36</b> for a $20 shirt: the cotton was counted 4 times. GDP counts only what each business <b>adds</b> (green), so the shirt adds <b>$20</b>. A company’s sales include everything it bought from others. UNCTAD, the United Nations agency that studies trade and development, called comparing sales to GDP “conceptually flawed.”';},
   alt:'Value added = what you sell for − what you bought from other businesses. It is mostly the wages you paid and the profit you kept.',
   ui:[{type:'button',label:'➡️ Next business',pulse:true,act(S){S.v.links=Math.min(4,S.v.links+1);},show:S=>S.v.links<4}],
   todo:[{t:'Follow the shirt to the store',ok:S=>S.v.links>=4}],
   strip:{terms:[{k:'va',html:'value added',note:'What this business adds: the part of the price that is new here.'},{k:'s',html:'sales',note:'What it sells for.'},{k:'b',html:'bought',note:'What it paid other businesses for materials and parts.'}],ops:['=','−'],hint:'value added = sales − bought'},
   enter(S){S.v.links=1;},
   draw(ctx,S){drawChain(ctx,S);
     Who.panel(ctx,'UNCTAD’s fix',[['➕','wages and benefits'],['➕','wear on machines'],['➕','profit before tax'],['=','value added'],['⚖️','now compare to GDP']],['UNCTAD (2002): value added','for firms.']);}},

  {rail:'Ruler 3',title:'Ruler 3: a fair match',live:true,
   text(S){const sh=S.v.sh/100,n=count('va',sh),L=rank('va',sh),last=L[49].v,need=Math.round(last/681*100);
     return 'Turn each company’s sales into <b>value added</b>. The oil company Exxon (now ExxonMobil) had value added in 2000 of <b>30%</b> of its sales (UNCTAD). At '+S.v.sh+'% for every company, <b>'+n+' companies</b> make the top 50. '+(n?'':'To enter, Walmart would need to keep about <b>'+need+'%</b> of every sale. Slide until a red tile appears.')+' UNCTAD’s own 2000 ranking found 29 companies in the top <b>100</b>.';},
   alt:'Imagine shrinking every company tile to its fair size. The biggest companies are still bigger than many countries, just not the top 50.',
   ui:[{type:'range',key:'sh',min:10,max:80,step:1,val:30,label:'Value added as a share of sales',fmt:v=>v+'%',stops:[{v:20,l:'20% (thin)'},{v:30,l:'30% (Exxon, 2000)'},{v:60,l:'60%'}],on(S,v){S.v.shSeen=1;}}],
   todo:[{t:'Find the share where a company enters',ok:S=>count('va',S.v.sh/100)>0}],
   enter(S){S.v.sh=30;S.v.sel=null;},
   click(S,x,y){const id=hitTile(S,x,y);if(id)S.v.sel=id;},
   draw(ctx,S){const r=tiles(ctx,S,'va',S.v.sh/100);header(ctx,RUL.va,r.n);
     Who.panel(ctx,'Ruler 3',[['⚖️','value added vs. GDP'],['🛢️','Exxon 2000: $63 of $210 B'],['🧮','63 ÷ 210 = 30%'],['🔴','top 50 at '+S.v.sh+'%: '+r.n],['📜','UNCTAD 2000: 29 of 100']],['UNCTAD (2002); Fortune','500 (2001).']);}},

  {rail:'Which ruler?',title:'Which ruler answers which question?',live:true,
   text(S){const m=S.v.rul,n=m==='va'?count('va',.3):count(m);
     return (m==='gov'?'<b>Money coming in</b> is fair for one question: who has more to spend in a year. ':m==='gdp'?'<b>Sales vs. GDP</b> answers no fair question: it mixes two different kinds of number. ':'<b>Value added</b> answers: how much of the world’s production happens inside this company? ')+
       '<b>'+n+' of 50.</b> Size is still not the same as power. A government can tax, pass laws and enforce them. A company can move its money and jobs to another country, and a country cannot move.';},
   alt:'Before you share a comparison, ask what is being measured on each side. If the two sides are measured differently, the comparison is not fair.',
   ui:[{type:'seg',key:'rul',val:'gov',label:'Ruler',opts:[{v:'gov',l:'Money in'},{v:'gdp',l:'Sales vs. GDP'},{v:'va',l:'Value added (30%)'}],on(S,v){S.v.rulSeen[v]=1;}}],
   todo:[{t:'Switch between all three rulers',ok:S=>S.v.rulSeen.gov&&S.v.rulSeen.gdp&&S.v.rulSeen.va}],
   enter(S){S.v.rul='gov';S.v.rulSeen={gov:1};},
   draw(ctx,S){const m=S.v.rul,r=tiles(ctx,S,m,.3);header(ctx,RUL[m],r.n);
     Who.panel(ctx,'Same world, three answers',[['💵','money in: '+count('gov')+' of 50'],['📦','sales vs. GDP: '+count('gdp')+' of 50'],['⚖️','value added: '+count('va',.3)+' of 50'],['❓','which question?'],['🌍','companies can move']],['Martins (2026); IMF;','UNCTAD.']);}},

  {rail:'The full ledger',title:'More than size: what giants bring and take',live:true,
   links:[{t:'Top 100 Economies (Católica Lisbon, 2026)',u:'https://repositorio.ucp.pt/bitstreams/6da6bf67-834a-49ee-a4fa-1864803fffaa/download',d:'the full ranking and its limits'},{t:'UNCTAD: Are transnationals bigger than countries?',u:'https://unctad.org/press-material/are-transnationals-bigger-countries',d:'the value-added method'},{t:'UNCTAD: 80% of trade in value chains',u:'https://unctad.org/press-material/80-trade-takes-place-value-chains-linked-transnational-corporations-unctad-report',d:'how chains link poorer countries'}],
   text(S){const n=Object.keys(S.v.led).length;return n<8?'A company’s effect on an economy is much more than its size or its tax bill. <b>Tap all 8 cards</b> and watch the balance.':
     'Both sides are real, often in the <b>same</b> company. Supply chains helped poorer countries more than double their share of world trade, and the same companies can shift profits, lobby and leave harms for others to pay. Catholic teaching asks businesses to serve the <b>common good</b>, not only their owners. The next two stories look at taxes, then at oil and small countries.';},
   alt:'Think of a big new factory in a small town: jobs and suppliers on one side, traffic, pollution and a company that can threaten to leave on the other. Both lists matter.',
   todo:[{t:'Read all 8 cards',ok:S=>Object.keys(S.v.led).length>=8}],
   enter(S){S.v.led={};},
   click(S,x,y){LEDGER.forEach((c,i)=>{const bx=24+(i%4)*212,by=c.s>0?58:430;if(x>bx&&x<bx+200&&y>by&&y<by+150)S.v.led[i]=1;});},
   draw(ctx,S){drawLedger(ctx,S);
     Who.panel(ctx,'Where these come from',[['👷','Walmart (FY2026)'],['🚢','UNCTAD (2013)'],['🧾','OECD (2026)'],['🏝️','EU Tax Observatory'],['🏛️','OpenSecrets (2025)'],['📱','Meta Q3 2026 report']],['Not a full accounting; a sample.']);}},

  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
