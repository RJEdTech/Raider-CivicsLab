/* Test yourself: "Can an oil company push a country around?" Steps are 1-based story steps. No opinion is scored. */
TestYourself.mount({lab:'CivicsLab',id:'oil',title:'Raider CivicsLab · Can an oil company push a country around?',el:'#ty',scrollTo:'#story',go:i=>window.Story.go(i),
 questions:[
 {q:'Chevron’s 2024 sales were $203 billion; Ecuador’s 2025 GDP was $130 billion. About how many times Ecuador’s GDP are Chevron’s sales?',answer:1.56,tol:.03,unit:'times',
  hint:'203 ÷ 130.',step:1,stepName:'the question',
  why:'203 ÷ 130 ≈ 1.56. (By value added, the fair ruler from story 2, Ecuador is bigger.)'},
 {q:'Texaco reported 333 waste pits; court images showed 990. How many more pits than reported is that?',answer:657,tol:.5,unit:'pits',
  hint:'990 − 333.',step:3,stepName:'the Amazon',
  why:'990 − 333 = 657: almost twice as many again as reported.'},
 {q:'The Lago Agrio judgment fell from about $19 billion to about $9.5 billion. By what percent was it cut?',answer:50,tol:1,unit:'%',
  hint:'(19 − 9.5) ÷ 19.',step:4,stepName:'the court fight',
  why:'9.5 ÷ 19 = 0.5, so it was cut by 50%. Then the 2018 fraud ruling stopped it from being collected at all.'},
 {q:'Investors won 58% of cases decided on the facts, but countries won about 40% of all finished cases. Why can both be true?',choices:['They count different groups: cases thrown out early are only in the second group','One of the numbers must be wrong','Countries and investors win the same cases','The first number is from 1990 and the second from 2024'],answer:0,
  hint:'Step 5: always ask “out of what?”',step:5,stepName:'the pattern',
  why:'Cases dismissed for lack of jurisdiction count as country wins among all finished cases, but they never reach a decision on the facts.'},
 {q:'Under Botswana’s 2025 deal, its own company sells 30% of Debswana’s diamonds in years 1–5. Out of 20 diamonds, how many is that?',answer:6,tol:.01,unit:'diamonds',
  hint:'30% of 20.',step:6,stepName:'bargaining well',
  why:'0.30 × 20 = 6 diamonds; it rises to 8 of 20 (40%) in years 6–10.'}]});
