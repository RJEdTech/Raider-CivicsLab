/* Raider CivicsLab story: "What tax do the giants actually pay?"  Part 3 of the "Bigger than a country?" series (Nov 29, 2026).
   Math: percent of a whole, the legal (statutory) rate vs. the effective rate, a royalty model of profit shifting,
   percent of a percent, a minimum-tax top-up. House rules: no party names; both sides' strongest case; values not scored.
   Sources (checked Nov 29, 2026):
   ITEP, "Corporate Tax Avoidance in the First Five Years of the Trump Tax Law" (Feb 2024): 342 companies profitable every
   year 2018-2022 paid an effective federal income tax rate of 14.1%; 87 paid under 10%; 109 paid zero in at least one
   year. The 2017 law set the federal corporate rate at 21%. The 2022 Inflation Reduction Act added a 15% minimum tax for
   companies with over $1 billion in average yearly income (HuffPost summary of ITEP).
   EU Tax Observatory, Global Tax Evasion Report 2024 (Oct 2023): $1 trillion of profits shifted to tax havens in 2022,
   35% of profits booked outside headquarters countries; revenue loss nearly 10% of corporate tax collected worldwide.
   Gidron, Wier & Zucman (2026), "Global profit shifting, 1975-2023": share of multinational profits shifted to havens
   rose from 4% (1975) to 34% (2023).
   Court of Justice of the EU, Commission v Ireland, C-465/20 P (Sept 10, 2024): Ireland gave Apple illegal tax benefits
   worth €13 billion and must recover them; rates as low as 0.005% (ICIJ).
   OECD Corporate Tax Statistics 2026 (data for 2023): corporate income tax as a share of all tax revenue: OECD 11.9%,
   Latin America & Caribbean 18.7%, Asia-Pacific 19.5%, Africa 21.4%; average across 135 jurisdictions 17.3% (12.3% in 2000).
   OECD/G20 Inclusive Framework: 15% global minimum tax agreed by 130+ countries in 2021, in effect in the EU, UK, Japan
   and others from 2024. Side-by-side package, Jan 5, 2026: U.S.-parented groups exempt from most Pillar Two rules for
   years from 2026, alongside U.S. minimum taxes (OECD; U.S. Treasury; EY; FACT Coalition brief, Jan 2026).
   Compendium of the Social Doctrine of the Church, no. 355 (fair taxes and public spending in solidarity). */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow}=Story.h;
const W=1200,H=600;
const C={ink:'#26262b',soft:'#62626a',rj:'#C11430',blue:'#2f6db5',green:'#1f7a45',gold:'#a77d16',coin:'#e2b33c',coinD:'#a77d16'};
const bg=(ctx,c)=>{ctx.fillStyle=c||'#f4f6f8';ctx.fillRect(0,0,W,H);};
function coin(ctx,x,y,r,fill,a){ctx.save();ctx.globalAlpha=a==null?1:a;ctx.fillStyle=fill||C.coin;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=1.2;ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.arc(x,y,r*.68,0,7);ctx.stroke();ctx.restore();}
/* 100 coins = $100 of profit. The red ones go to tax. The dashed ring marks what the legal rate would take. */
function coins(ctx,x0,y0,paid,legal,label){for(let i=0;i<100;i++){const x=x0+(i%10)*34,y=y0+Math.floor(i/10)*34,taxed=i<paid;coin(ctx,x,y,14,taxed?C.rj:C.coin);
    if(legal&&i<legal&&!taxed){ctx.save();ctx.setLineDash([3,3]);ctx.strokeStyle=C.rj;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,16,0,7);ctx.stroke();ctx.restore();}}
  if(label)txt(ctx,label,x0+153,y0-26,{s:16,w:800,c:C.ink,a:'center'});}

/* ---------- step 2: the rate on paper vs. the rate paid ---------- */
const eff=S=>clamp((0.21*(100-S.v.ded)-S.v.cred),0,21);
function drawRates(ctx,S){bg(ctx,'#fbf8f1');const e=eff(S);coins(ctx,60,110,Math.round(e),21,'$100 of profit');
  ctx.fillStyle='#fff';rr(ctx,440,90,420,330,14);ctx.fill();ctx.strokeStyle='#d5d9de';ctx.stroke();
  txt(ctx,'Legal rate: 21%',460,130,{s:18,w:800,c:C.ink});txt(ctx,'(dashed red rings: $21)',640,130,{s:13,c:C.soft});
  txt(ctx,'Write-offs: −$'+S.v.ded+' of profit taxed',460,178,{s:16,w:700,c:C.blue});txt(ctx,'→ 21% × $'+(100-S.v.ded)+' = $'+(0.21*(100-S.v.ded)).toFixed(2),480,202,{s:15,c:C.ink});
  txt(ctx,'Credits: −$'+S.v.cred.toFixed(1)+' off the tax bill',460,246,{s:16,w:700,c:C.green});
  txt(ctx,'Tax paid: $'+e.toFixed(2),460,302,{s:24,w:800,c:C.rj});txt(ctx,'Effective rate = '+e.toFixed(1)+'%',460,338,{s:20,w:800,c:C.ink});
  const ok=Math.abs(e-14.1)<.6;if(ok)pill(ctx,'≈ 14.1%: what 342 big companies paid, 2018–2022',650,388,{s:13,w:700,bg:'#fff',bd:C.rj,c:C.rj});
  txt(ctx,'Red coins = tax actually paid',60,476,{s:14,w:700,c:C.rj});}

/* ---------- step 3: profit shifting ---------- */
function drawShift(ctx,S){bg(ctx,'#f3f6f9');const roy=S.v.roy,profit=500,us=profit-roy,taxUS=us*.21,eRate=100*taxUS/profit;
  txt(ctx,'One phone sold in Colorado: $500 of profit',444,40,{s:19,w:800,c:C.ink,a:'center'});
  // two places
  [[40,'Colorado, U.S.','tax 21%',us,C.blue],[500,'Tax haven','tax 0%',roy,C.gold]].forEach(([x,n,t,v,c])=>{ctx.fillStyle='#fff';rr(ctx,x,70,340,360,16);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=2;ctx.stroke();
    txt(ctx,n,x+170,104,{s:18,w:800,c,a:'center'});txt(ctx,t,x+170,126,{s:14,c:C.soft,a:'center'});
    const n2=Math.round(v/10);for(let i=0;i<n2;i++)coin(ctx,x+38+(i%10)*30,x<400?160+Math.floor(i/10)*30:160+Math.floor(i/10)*30,12,C.coin);
    txt(ctx,'profit booked here: $'+Math.round(v),x+170,410,{s:16,w:800,c:C.ink,a:'center'});});
  // the royalty arrow
  if(roy>0){const k=(S.t*1.2)%1;arrow(ctx,384,250,496,250,{c:C.gold,lw:4,head:14});coin(ctx,lerp(390,490,k),236,9,C.coin);txt(ctx,'“royalty” for the brand',440,280,{s:13,w:700,c:C.gold,a:'center'});}
  ctx.fillStyle='#fff';rr(ctx,40,452,800,128,12);ctx.fill();ctx.strokeStyle='#d5d9de';ctx.stroke();
  txt(ctx,'Tax paid: 21% × $'+Math.round(us)+' = $'+taxUS.toFixed(0),64,490,{s:19,w:800,c:C.rj});
  txt(ctx,'Effective rate on the whole $500: '+eRate.toFixed(1)+'%',64,526,{s:19,w:800,c:C.ink});
  txt(ctx,'The phone, the store and the buyer never moved. Only the paperwork did.',64,560,{s:14,c:C.soft});}

/* ---------- step 4: who loses most ---------- */
const REG=[['OECD (richer countries)',11.9],['Latin America & Caribbean',18.7],['Asia & Pacific',19.5],['Africa',21.4]];
function drawLoss(ctx,S){bg(ctx,'#fbf8f1');const lost=S.v.lost/100;txt(ctx,'Every $100 a government collects in taxes',444,40,{s:19,w:800,c:C.ink,a:'center'});
  REG.forEach(([n,cit],k)=>{const x=40+k*212,y0=80,bw=180,bh=380;ctx.fillStyle='#e6e8ec';rr(ctx,x,y0,bw,bh,10);ctx.fill();
    const hC=bh*cit/100,hL=hC*lost;ctx.fillStyle=C.blue;rr(ctx,x,y0+bh-hC,bw,hC,10);ctx.fill();
    ctx.save();ctx.fillStyle='rgba(193,20,48,.85)';ctx.setLineDash([4,3]);ctx.fillRect(x,y0+bh-hC,bw,hL);ctx.restore();
    txt(ctx,'$'+cit.toFixed(1)+' corporate tax',x+bw/2,y0+bh-hC-10,{s:14,w:800,c:C.blue,a:'center'});
    txt(ctx,'other taxes',x+bw/2,y0+60,{s:13,c:C.soft,a:'center'});
    txt(ctx,n,x+bw/2,y0+bh+26,{s:14,w:800,c:C.ink,a:'center'});txt(ctx,'lost: $'+(cit*lost).toFixed(2)+' of $100',x+bw/2,y0+bh+48,{s:15,w:800,c:C.rj,a:'center'});});
  txt(ctx,'Red = corporate tax lost to profit shifting',444,586,{s:13,c:C.soft,a:'center'});}

/* ---------- step 5: the 15% floor ---------- */
function drawFloor(ctx,S){bg(ctx,'#f3f6f9');const r=S.v.loc,top=Math.max(0,15-r),u=16;txt(ctx,'$100 of profit booked in a country with a '+r+'% tax rate',444,40,{s:18,w:800,c:C.ink,a:'center'});
  const base=470;ctx.fillStyle='#e6e8ec';rr(ctx,120,base-25*u,200,25*u,10);ctx.fill();
  ctx.fillStyle=C.blue;rr(ctx,120,base-r*u,200,Math.max(0,r*u),r?8:0);ctx.fill();if(top){ctx.fillStyle=C.rj;ctx.fillRect(120,base-15*u,200,top*u);}
  ctx.strokeStyle=C.ink;ctx.setLineDash([6,4]);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(100,base-15*u);ctx.lineTo(336,base-15*u);ctx.stroke();ctx.setLineDash([]);
  txt(ctx,'15% floor',340,base-15*u+5,{s:15,w:800,c:C.ink});txt(ctx,'local tax $'+r,220,base-r*u/2+6,{s:14,w:800,c:'#fff',a:'center'});
  if(top)txt(ctx,'top-up $'+top,220,base-r*u-top*u/2+6,{s:15,w:800,c:'#fff',a:'center'});
  ctx.fillStyle='#fff';rr(ctx,430,90,430,370,14);ctx.fill();ctx.strokeStyle='#d5d9de';ctx.stroke();
  const L=[['Top-up = 15% − local rate',C.ink,18,800],['= 15 − '+r+' = '+top+'% of profit',C.rj,18,800],['',0],['2021: 130+ countries agreed',C.ink,15,700],['2024: began in the EU, UK, Japan…',C.ink,15,600],
    ['Jan 2026: U.S.-based companies exempt',C.ink,15,700],['from most of it, in “side by side”',C.ink,15,600],['with U.S. minimum taxes',C.ink,15,600]];
  L.forEach(([s,c,z,w],k)=>{if(s)txt(ctx,s,452,130+k*36,{s:z,w,c});});}

/* ---------- step 6: your rule (not scored) ---------- */
function drawVote(ctx,S){bg(ctx,'#fbf8f1');const r=S.v.myr;txt(ctx,'You write the rule: the lowest rate any country may charge big multinationals',444,40,{s:16,w:800,c:C.ink,a:'center'});
  [[30,'Subsidiarity','Each country sets its own taxes to fit its people. A low rate can bring factories and jobs to a small country; Ireland is the best-known example.',C.blue],
   [460,'Solidarity','When every country races to the bottom, schools, clinics and roads lose. The floor protects countries that rely most on corporate tax.',C.green]].forEach(([x,t,d,c])=>{
    ctx.fillStyle='#fff';rr(ctx,x,70,400,200,14);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=2;ctx.stroke();txt(ctx,t,x+20,104,{s:18,w:800,c});wrapT(ctx,d,x+20,136,360,22,{s:15,c:C.ink});});
  const x0=80,x1=800,y=360,f=v=>x0+(x1-x0)*v/30;ctx.fillStyle='#e6e8ec';rr(ctx,x0,y-8,x1-x0,16,8);ctx.fill();
  [[0,'no floor'],[15,'today’s floor (15%)'],[21,'U.S. legal rate'],[30,'30%']].forEach(([v,l])=>{ctx.fillStyle=C.ink;ctx.fillRect(f(v)-1,y-14,2,28);txt(ctx,l,f(v),y+36,{s:12,c:C.soft,a:'center'});});
  ctx.fillStyle=C.rj;ctx.beginPath();ctx.arc(f(r),y,13,0,7);ctx.fill();txt(ctx,'Your floor: '+r+'%',f(r),y-24,{s:16,w:800,c:C.rj,a:'center'});
  ctx.fillStyle='#fff';rr(ctx,60,430,780,140,12);ctx.fill();ctx.strokeStyle='#d5d9de';ctx.stroke();
  const L=r===0?['No floor: countries compete freely on rates.','Watch for: profits drifting to the lowest-rate places (34% of profits in 2023).']:
    r<15?['Below today’s 15% floor.','A haven at 0% would add a top-up of '+r+'% of profit; low-tax countries keep more room.']:
    r<=21?['At or above today’s floor.','A haven at 0% would add a top-up of '+r+'% of profit; less room for countries to compete on rates.']:
    ['Above the U.S. legal rate (21%).','Countries would lose most of their freedom to set their own rates.'];
  txt(ctx,L[0],80,466,{s:17,w:800,c:C.ink});txt(ctx,L[1],80,498,{s:15,c:C.ink});txt(ctx,'Nothing here is scored. Write your reasons in the last step.',80,540,{s:13,c:C.soft});}
function wrapT(ctx,s,x,y,w,lh,o){const words=s.split(' ');let line='',yy=y;ctx.font=(o.w||500)+' '+(o.s||14)+'px '+Story.h.FONT;
  words.forEach(wd=>{const t=line?line+' '+wd:wd;if(ctx.measureText(t).width>w&&line){txt(ctx,line,x,yy,o);line=wd;yy+=lh;}else line=t;});if(line)txt(ctx,line,x,yy,o);}

/* ---------- tell-it pictures ---------- */
const fr=fn=>ctx=>{ctx.save();ctx.beginPath();ctx.rect(0,0,300,193.3);ctx.clip();ctx.fillStyle='#fbf8f1';ctx.fillRect(0,0,300,194);fn(ctx);ctx.restore();};
const FRAMES=[
 {label:'The law says 21%, but big profitable companies paid about 14%',draw:fr(ctx=>{for(let i=0;i<40;i++)coin(ctx,30+(i%10)*25,40+Math.floor(i/10)*25,10,i<6?C.rj:C.coin);})},
 {label:'Write-offs and credits that Congress wrote lower the bill',draw:fr(ctx=>{txt(ctx,'21% → 14%',150,105,{s:36,w:800,c:C.rj,a:'center'});})},
 {label:'A royalty moves profit on paper to a 0% tax haven',draw:fr(ctx=>{arrow(ctx,60,97,240,97,{c:C.gold,lw:5,head:16});coin(ctx,150,80,12);})},
 {label:'Poorer regions rely more on corporate tax, so they lose more',draw:fr(ctx=>{[12,19,20,21].forEach((v,k)=>{ctx.fillStyle=C.blue;ctx.fillRect(30+k*65,170-v*6,45,v*6);});})},
 {label:'Countries agreed on a 15% floor, then changed it for U.S. companies',draw:fr(ctx=>{ctx.fillStyle=C.blue;ctx.fillRect(110,110,80,60);ctx.fillStyle=C.rj;ctx.fillRect(110,80,80,30);ctx.setLineDash([5,4]);ctx.strokeStyle=C.ink;ctx.beginPath();ctx.moveTo(80,80);ctx.lineTo(220,80);ctx.stroke();})},
 {label:'Each person weighs subsidiarity and solidarity in setting the rule',draw:fr(ctx=>{txt(ctx,'⚖️',150,115,{s:64,a:'center'});})}];

/* ---------- chapters ---------- */
Story.start({
  id:'tax',title:'What tax do the giants actually pay?',W,H,labHref:'../index.html#taxhistory',
  about:'<p><b>What is real (checked Nov 29, 2026).</b> ITEP (a tax research group that favors closing corporate tax breaks) studied 342 companies that were profitable every year from 2018 to 2022: together they paid 14.1% of their U.S. profits in federal income tax; 87 paid under 10%; 109 paid nothing in at least one year. The EU Tax Observatory estimates $1 trillion of profits were booked in tax havens in 2022, 35% of profits made outside companies’ home countries, costing nearly 10% of corporate tax worldwide; a 2026 paper puts the share at 34% in 2023, up from 4% in 1975. The EU’s top court ruled in 2024 that Ireland gave Apple €13 billion in illegal tax benefits. Regional shares of corporate tax are OECD figures for 2023. The global minimum tax and the Jan 2026 side-by-side package are described by the OECD and the U.S. Treasury.</p><p><b>What is simplified.</b> The write-off and credit sliders are a model: real tax returns have hundreds of lines, and some breaks only delay tax rather than erase it. The phone royalty is a made-up example of a real method. The 15% top-up ignores details such as the carve-out for real factories and workers. The “lost” slider applies one share to every region; real losses differ by country.</p>',
  tell:{frames:FRAMES,terms:['21%|legal rate','effective','profit shifting|haven|royalty','corporate tax','15%|floor|minimum','subsidiarity|solidarity'],
    nudge:'For each picture ask: who gains, and who pays, when this happens?',
    done:'<b>That is the story.</b> Now tell it in your own words. Your opinion is not graded; your use of the numbers is.',
    prompt:'Do the biggest companies pay their fair share of tax? Use the effective rate and one other number from this page. Then say what floor you would set, and why.',placeholder:'The legal rate is 21%, but… Profit shifting… The floor I would set is…, because…'},
  chapters:[
  {rail:'The question',title:'The rate on paper',
   predict:{key:'eff',q:'The U.S. federal corporate tax rate is 21%. What share of their U.S. profits did 342 big, always-profitable companies actually pay in federal income tax, 2018–2022?',opts:['21%, the legal rate','About 18%','About 14%','About 5%'],right:2,after:'<b>Locked in.</b> Step 2 shows you, and lets you see how.'},
   text:'<p class="why">If you work a summer job, tax comes out of every paycheck. How does it work for a company that earns billions?</p>',
   alt:'A tax rate is a percent of profit. The rate written in the law and the rate actually paid can be different numbers.',
   draw(ctx,S){bg(ctx,'#fbf8f1');coins(ctx,60,110,0,21,'$100 of company profit');txt(ctx,'21% by law',620,250,{s:44,w:800,c:C.rj,a:'center'});txt(ctx,'the dashed red rings',620,290,{s:16,c:C.soft,a:'center'});txt(ctx,'Paid: ?',620,360,{s:44,w:800,c:C.ink,a:'center'});
     Who.panel(ctx,'The numbers',[['📜','legal rate: 21% (2017 law)'],['🏢','342 companies, 2018–22'],['💰','all profitable every year'],['❓','what did they pay?']],['ITEP, a tax research group (2024),','from reports companies must file.']);}},

  {rail:'Paper vs. paid',title:'The legal rate vs. the effective rate',live:true,
   text(S){const e=eff(S);return 'Congress wrote breaks into the law on purpose. <b>Write-offs</b> shrink the profit that is taxed (for example, deducting new equipment right away). <b>Credits</b> come straight off the bill (for example, for research). Here the effective rate is <b>'+e.toFixed(1)+'%</b>. '+(Math.abs(e-14.1)<.6?'That matches the <b>14.1%</b> the 342 companies paid. 87 of them paid under 10%, and 109 paid nothing in at least one year.':'Try to land on 14.1%.')+' Supporters say the breaks pay for factories, research and jobs; critics say profitable giants pay less than workers. Since 2023, companies averaging over $1 billion a year face a <b>15% minimum</b>.';},
   alt:'Effective rate = tax actually paid ÷ profit. If you earn $100 and pay $14, your effective rate is 14%, whatever the law’s headline rate says.',
   ui:[{type:'range',key:'ded',min:0,max:60,step:1,val:0,label:'Write-offs (profit not taxed)',fmt:v=>'$'+v},{type:'range',key:'cred',min:0,max:10,step:.1,val:0,label:'Credits (off the bill)',fmt:v=>'$'+(+v).toFixed(1)}],
   todo:[{t:'Make the effective rate about 14.1%',ok:S=>Math.abs(eff(S)-14.1)<.6}],
   strip:{terms:[{k:'e',html:'effective rate',note:'The share of profit actually paid in tax.'},{k:'t',html:'tax paid',note:'21% of the taxed profit, minus credits.'},{k:'p',html:'profit',note:'Here, $100.'}],ops:['=','÷'],hint:'effective rate = tax paid ÷ profit'},
   enter(S){S.v.ded=0;S.v.cred=0;},
   draw(ctx,S){drawRates(ctx,S);
     Who.panel(ctx,'342 companies, 2018–22',[['📊','paid 14.1% on average'],['🔻','87 paid under 10%'],['0️⃣','109 paid $0 in some year'],['🧱','2022 law: 15% minimum'],['','for $1 billion+ companies']],['ITEP (2024).']);}},

  {rail:'Where’s the profit?',title:'Moving profit without moving anything',live:true,
   text(S){const r=S.v.roy;return r===0?'A phone company earns <b>$500</b> of profit on a phone sold in Colorado. Now let a company-owned office in a <b>tax haven</b> “own” the brand and charge a <b>royalty</b> (a fee for using a brand or invention). Slide it.':
     'The U.S. side now books $'+(500-r)+' of profit, so the effective rate falls to <b>'+(21*(500-r)/500).toFixed(1)+'%</b>. Researchers at the EU Tax Observatory, a research center in Paris, estimate <b>$1 trillion</b> of profits were booked in tax havens in 2022: <b>35%</b> of profits made outside companies’ home countries, up from 4% in 1975. In 2024 the European Union’s top court ruled that Ireland had given Apple <b>€13 billion</b> in illegal tax breaks, with rates as low as 0.005%.';},
   alt:'Profit shifting is like a family where the kid with the summer job “pays” rent to a brother with no income, so the family’s tax bill drops. The money stays in the family; only the paperwork changes.',
   ui:[{type:'range',key:'roy',min:0,max:450,step:10,val:0,label:'Royalty paid to the haven office',fmt:v=>'$'+v,stops:[{v:175,l:'35% of profit'},{v:400,l:'$400'}]}],
   todo:[{t:'Shift 35% of the profit',ok:S=>S.v.roy>=170}],
   enter(S){S.v.roy=0;},
   draw(ctx,S){drawShift(ctx,S);
     Who.panel(ctx,'Profit shifting',[['🏝️','$1 trillion in havens (2022)'],['📈','4% (1975) → 34% (2023)'],['💸','≈10% of world corporate tax'],['🍎','Apple–Ireland: €13 billion'],['⚖️','EU court, Sept 2024']],['EU Tax Observatory; Gidron,','Wier & Zucman (2026); CJEU.']);}},

  {rail:'Who loses most?',title:'Who loses most when profit moves?',live:true,
   text(S){const L=S.v.lost/100;return 'Poorer regions get a <b>bigger share</b> of their taxes from companies: <b>$21.40 of every $100</b> in Africa, $11.90 in the 38 mostly wealthy countries of the OECD (a group that tracks their economies and taxes). If '+S.v.lost+'% of corporate tax is lost, Africa loses <b>$'+(21.4*L).toFixed(2)+'</b> of every $100 of taxes and the OECD loses $'+(11.9*L).toFixed(2)+'. A percent of a percent: '+S.v.lost+'% × 21.4% = '+(21.4*L).toFixed(2)+'%. Good news too: corporate tax’s share of revenue rose worldwide, from 12.3% (2000) to 17.3% (2023).';},
   alt:'If your family gets 20% of its money from one job and that job cuts your pay by 10%, you lose 2% of everything. A family that gets 12% from that job loses 1.2%.',
   ui:[{type:'range',key:'lost',min:0,max:30,step:1,val:10,label:'Share of corporate tax lost to shifting',fmt:v=>v+'%',stops:[{v:10,l:'≈10% (estimate)'},{v:20,l:'20%'}]}],
   todo:[{t:'Try two different losses',ok:S=>Object.keys(S.v.lostSeen).length>=2}],
   enter(S){S.v.lost=10;S.v.lostSeen={10:1};},
   tick(S){S.v.lostSeen[S.v.lost]=1;},
   draw(ctx,S){drawLoss(ctx,S);
     Who.panel(ctx,'Corporate tax, % of all tax',[['🏦','OECD: 11.9%'],['🌎','Latin America: 18.7%'],['🌏','Asia & Pacific: 19.5%'],['🌍','Africa: 21.4%'],['📈','world avg: 12.3% → 17.3%']],['OECD Corporate Tax Statistics','2026 (data for 2023).']);}},

  {rail:'A floor',title:'A floor under the race: the 15% minimum',live:true,
   text(S){const r=S.v.loc;return 'Countries used to compete by cutting tax rates, a “race to the bottom.” In 2021, 130+ countries agreed big multinationals should pay at least <b>15%</b> wherever they book profit. Below that, a <b>top-up</b> tax fills the gap: here '+Math.max(0,15-r)+'% of profit. In <b>Jan 2026</b> they exempted U.S.-based companies from most of the rules, since the U.S. has its own minimum taxes. The U.S. Treasury (the department in charge of federal taxes) said this protects breaks like the research credit; a tax-transparency group said it “preserves, but weakens” the deal.';},
   alt:'A floor is like a minimum price for a ticket. Sellers can still charge more, but nobody can race all the way to zero.',
   ui:[{type:'range',key:'loc',min:0,max:25,step:1,val:0,label:'The country’s own tax rate',fmt:v=>v+'%',stops:[{v:0,l:'0% (haven)'},{v:12.5,l:'12.5%'},{v:21,l:'21% (U.S.)'}]}],
   todo:[{t:'Find the rate where the top-up is $0',ok:S=>S.v.loc>=15}],
   strip:{terms:[{k:'t',html:'top-up',note:'Extra tax that brings the total to 15%.'},{k:'f',html:'15%',note:'The global minimum rate.'},{k:'r',html:'local rate',note:'What the country already charges.'}],ops:['=','−'],hint:'top-up = 15% − local rate (never below 0)'},
   enter(S){S.v.loc=0;},
   draw(ctx,S){drawFloor(ctx,S);
     Who.panel(ctx,'The global minimum',[['🤝','2021: 130+ countries agree'],['🇪🇺','2024: EU, UK, Japan start'],['🇺🇸','Jan 2026: “side by side”'],['📝','U.S. groups mostly exempt'],['💬','“preserves, but weakens”']],['OECD (Jan 5, 2026); U.S.','Treasury; FACT Coalition.']);}},

  {rail:'Your rule',title:'You write the rule (not scored)',live:true,
   links:[{t:'ITEP: Corporate tax avoidance, 2018–2022',u:'https://itep.org/corporate-tax-avoidance-trump-tax-law/',d:'the 342 companies'},{t:'EU Tax Observatory: Global Tax Evasion Report',u:'https://www.taxobservatory.eu/',d:'profit shifting estimates'},{t:'OECD: Corporate Tax Statistics',u:'https://www.oecd.org/en/publications/corporate-tax-statistics-2026_73af6222-en/full-report/corporate-tax-revenues_923d652c.html',d:'corporate tax by region'}],
   text(S){return 'The Church’s social teaching (summed up in the <i>Compendium of the Social Doctrine of the Church</i>) asks that taxes be fair and serve <b>solidarity</b>: caring for everyone, especially the poor (no. 355), and it also values <b>subsidiarity</b>: decisions made as close to the people as possible. Both principles are on this table. <b>Slide your floor.</b> Then, in the last step, say why.';},
   alt:'There is no single right number. People who share the same values can weigh them differently. What matters is that you can say which numbers moved you.',
   ui:[{type:'range',key:'myr',min:0,max:30,step:1,val:15,label:'Your minimum rate',fmt:v=>v+'%',stops:[{v:0,l:'none'},{v:15,l:'15%'},{v:21,l:'21%'}]}],
   todo:[{t:'Choose your floor',ok:S=>S.v.myrMoved}],
   enter(S){S.v.myr=15;S.v.myrMoved=0;},
   tick(S){if(S.v.myr!==15)S.v.myrMoved=1;},
   draw(ctx,S){drawVote(ctx,S);
     Who.panel(ctx,'Two principles',[['🏘️','subsidiarity: decide locally'],['🤝','solidarity: no one left out'],['🧾','fair taxes (no. 355)'],['🗳️','your floor: '+S.v.myr+'%']],['Compendium of the Social','Doctrine of the Church.']);}},

  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
