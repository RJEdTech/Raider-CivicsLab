/* Test yourself: "What tax do the giants actually pay?" Steps are 1-based story steps. No opinion is scored. */
TestYourself.mount({lab:'CivicsLab',id:'tax',title:'Raider CivicsLab · What tax do the giants actually pay?',el:'#ty',scrollTo:'#story',go:i=>window.Story.go(i),
 questions:[
 {q:'A company earns $200 million in profit and pays $28 million in federal income tax. What is its effective tax rate?',answer:14,tol:.2,unit:'%',
  hint:'Effective rate = tax paid ÷ profit.',step:2,stepName:'paper vs. paid',
  why:'28 ÷ 200 = 0.14, or 14%, well below the 21% legal rate.'},
 {q:'Profit is $100. Write-offs remove $20 from taxed profit, the rate is 21%, and there are no credits. What is the tax?',answer:16.8,tol:.05,unit:'$',
  hint:'21% × (100 − 20).',step:2,stepName:'paper vs. paid',
  why:'0.21 × 80 = $16.80: an effective rate of 16.8%.'},
 {q:'A phone makes $500 of profit. A $200 royalty moves to a 0% haven, and the rest is taxed at 21%. What is the effective rate on the $500?',answer:12.6,tol:.1,unit:'%',
  hint:'Tax = 21% × (500 − 200). Then divide by 500.',step:3,stepName:'where is the profit',
  why:'0.21 × 300 = $63; 63 ÷ 500 = 12.6%.'},
 {q:'In Africa, corporate tax is 21.4% of all taxes. If 10% of corporate tax is lost to profit shifting, what percent of ALL taxes is lost?',answer:2.14,tol:.03,unit:'%',
  hint:'A percent of a percent: 10% × 21.4%.',step:4,stepName:'who loses most',
  why:'0.10 × 21.4% = 2.14% of all tax revenue, almost twice the OECD’s 1.19%.'},
 {q:'Under the 15% global minimum tax, a country taxes a company’s profit at 9%. What top-up applies, as a percent of profit?',answer:6,tol:.05,unit:'%',
  hint:'Top-up = 15% − local rate.',step:5,stepName:'a floor',
  why:'15 − 9 = 6% of profit, so the total reaches the 15% floor.'}]});
