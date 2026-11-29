/* Test yourself questions for "Can food banks fill the gap?" Steps are 1-based story steps. Math only: no opinion is scored. */
TestYourself.mount({lab:'CivicsLab',id:'foodgap',title:'Raider CivicsLab · Can food banks fill the gap?',el:'#ty',scrollTo:'#story',go:i=>window.Story.go(i),
 questions:[
 {q:'SNAP provides 9 meals for every 1 from food banks. If SNAP meals fall by 10%, by what percent must food banks grow to replace them?',answer:90,tol:1,unit:'%',
  hint:v=>Math.abs(v-10)<1?'10% of SNAP is 0.9 of a plate, but food banks only have 1 plate now.':'Extra food needed = 9 × the cut.',step:2,stepName:'nine plates to one',
  why:'10% of 9 plates = 0.9 plates. Food banks have 1 plate now, so they must grow by 0.9 ÷ 1 = 90%.'},
 {q:'SNAP averaged $188 per person per month. About how much is that per meal, with 3 meals a day for 30 days?',answer:2.09,tol:.05,unit:'$',
  hint:'188 ÷ (3 × 30).',step:3,stepName:'how many people',
  why:'188 ÷ 90 ≈ $2.09 per meal.'},
 {q:'In a model, each person passes on 35% of what they receive. Starting with $1, what is the total spending? (1 + 0.35 + 0.35² + …)',answer:1.54,tol:.02,unit:'$',
  hint:'A geometric series adds up to 1 ÷ (1 − r).',step:4,stepName:'check a claim',
  why:'1 ÷ (1 − 0.35) = 1 ÷ 0.65 ≈ $1.54, close to USDA’s estimate for a slowing economy.'},
 {q:'A state’s SNAP payment error rate is 7.2%. Under the 2025 law, what share of benefits would the state pay from fiscal 2028?',choices:['5%','0%','10%','15%'],answer:0,
  hint:'Use the tiers in the step 5 panel.',step:5,stepName:'both sides',
  why:'6% to 7.99% falls in the 5% tier.'},
 {q:'Which statement about the SNAP payment error rate is accurate?',choices:['It counts both overpayments and underpayments, and USDA says it is not a measure of fraud','It measures only fraud','It counts only underpayments','It is the share of people who should not get SNAP'],answer:0,
  hint:'Look at the “Tested” lines on the supporters’ card.',step:5,stepName:'both sides',
  why:'The rate is about payment accuracy: too much or too little paid. Testing a claim means checking what a number actually measures, whichever side uses it.'}]});
