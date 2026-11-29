/* Test yourself: "How many companies are on this shelf?" Steps are 1-based story steps. Math and facts only; no opinion is scored. */
TestYourself.mount({lab:'CivicsLab',id:'brands',title:'Raider CivicsLab · How many companies are on this shelf?',el:'#ty',scrollTo:'#story',go:i=>window.Story.go(i),
 questions:[
 {q:'A market has two companies with 50% each. What is its HHI?',answer:5000,tol:1,unit:'',
  hint:v=>Math.abs(v-100)<1?'Square each share first: 50² is not 50 × 2.':'HHI = 50² + 50².',step:4,stepName:'measure it',
  why:'50² + 50² = 2,500 + 2,500 = 5,000: far above the 1,800 line for “highly concentrated.”'},
 {q:'A market has 5 companies with 20% each. What is its HHI?',answer:2000,tol:1,unit:'',
  hint:'Each share is 20%, so each square is 20² = 400.',step:4,stepName:'measure it',
  why:'5 × 20² = 5 × 400 = 2,000. Even five equal companies is still just over 1,800.'},
 {q:'Meta reached 3.64 billion people a day. The world has about 8.2 billion people. About what percent is that?',answer:44,tol:1.5,unit:'%',
  hint:'Divide 3.64 by 8.2, then multiply by 100.',step:3,stepName:'your feed',
  why:'3.64 ÷ 8.2 ≈ 0.44, or about 44% of everyone on Earth, every day.'},
 {q:'Heinz ketchup cost $2.98 for 14 oz; the store brand cost $0.98 for 14 oz. About how many times as much per ounce is Heinz?',answer:3,tol:.15,unit:'times',
  hint:'Both are 14 oz, so just compare the prices: 2.98 ÷ 0.98.',step:6,stepName:'check the chart',
  why:'2.98 ÷ 0.98 ≈ 3.0. Same size, about three times the price per ounce.'},
 {q:'In FTC v. Meta, why did the judge rule that the FTC had not shown Meta holds monopoly power now?',choices:['He counted TikTok and YouTube as rivals, so the market was wider than the FTC drew it','Meta has more than 90% of all app use','Meta had already sold Instagram','The FTC did not count WhatsApp'],answer:0,
  hint:'Step 5: where you draw the market line changes the HHI.',step:5,stepName:'draw the line',
  why:'A wider market (every app competing for your time) makes Meta’s share, and the HHI, much smaller.'}]});
