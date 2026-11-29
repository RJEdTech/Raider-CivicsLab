/* Test yourself: "Is Walmart bigger than Norway?" Steps are 1-based story steps. */
TestYourself.mount({lab:'CivicsLab',id:'bigger',title:'Raider CivicsLab · Is Walmart bigger than Norway?',el:'#ty',scrollTo:'#story',go:i=>window.Story.go(i),
 questions:[
 {q:'A bakery sells bread for $400 and bought $250 of flour, butter and power from other businesses. What is its value added?',answer:150,tol:.5,unit:'$',
  hint:'Value added = sales − what it bought from others.',step:4,stepName:'double counting',
  why:'$400 − $250 = $150. That is the part of the price made at the bakery: mostly wages and profit.'},
 {q:'In 2000, Exxon’s value added was $63 billion on $210 billion of sales. What percent of its sales was value added?',answer:30,tol:1,unit:'%',
  hint:'63 ÷ 210, then × 100.',step:5,stepName:'ruler 3',
  why:'63 ÷ 210 = 0.30, so 30%.'},
 {q:'Four businesses each sell to the next: $2, $5, $9, $20. A student adds the sales and gets $36. What does GDP count for this chain?',answer:20,tol:.5,unit:'$',
  hint:'GDP adds only the value each step adds, which ends at the final price.',step:4,stepName:'double counting',
  why:'Value added: 2 + 3 + 4 + 11 = $20, the final price. Adding sales counted the earlier steps again.'},
 {q:'Which comparison is the fair way to compare a company’s size to a country’s economy?',choices:['The company’s value added vs. the country’s GDP','The company’s sales vs. the country’s GDP','The company’s profit vs. the country’s population','The company’s stock price vs. the country’s budget'],answer:0,
  hint:'Both sides need to measure the same kind of thing.',step:6,stepName:'which ruler',
  why:'GDP is a value-added number, so the company needs a value-added number too. UNCTAD called sales vs. GDP “conceptually flawed.”'},
 {q:'Ranked by money coming in (company revenue vs. government revenue), how many of the top 50 entities are companies?',answer:26,tol:.5,unit:'',
  hint:'Look at the badge on Ruler 1.',step:2,stepName:'ruler 1',
  why:'26 of 50 (and 67 of 100) in the June 2026 Católica Lisbon ranking. The answer changes with the ruler.'}]});
