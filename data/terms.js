/* Term cards. One object per term. How to add one: see README.md.
   Text fields understand three small codes:
     [[id]]            link to another term (shows its name)
     [[id|any words]]  link to another term with your own words
     **words**         bold
   A link to a term that isn't written yet still works: it shows as a dotted "coming soon" link.
   The interactive picture for a term lives in data/visuals.js under the same id. */
window.LIB = window.LIB || {};

LIB.terms = [
  {
    id: 'interest',
    term: 'Interest',
    aliases: ['interest', 'interest rate', 'rate of interest'],
    chapter: 'money-and-time',
    level: 'Beginner',
    short: 'The price of borrowing money, usually quoted as a percentage of the amount borrowed, per year.',
    body: 'When you borrow, you pay back the amount borrowed (the [[principal]]) plus interest: the lender\'s reward for parting with its money and for taking the risk that you don\'t repay. When you save, the bank pays you interest for the use of your money.\n\nRates are almost always quoted **per year**, even when interest is paid monthly or quarterly. Small changes in a rate are usually described in [[basis-point|basis points]].',
    example: {
      intro: 'You borrow $10,000 for one year at 5% a year.',
      steps: [
        'Interest = $10,000 × 5% = **$500**.',
        'At the end of the year you repay $10,000 + $500 = **$10,500**.',
        'At 6% instead, the interest would be $10,000 × 6% = $600. One extra percentage point costs you $100.',
      ],
    },
    hear: ['"The loan pays 5% a year."', '"What rate are they paying on that?"'],
    mixup: {
      title: 'Interest vs principal',
      text: 'The principal is the amount borrowed. Interest is the extra paid for borrowing it. Repaying $10,500 on a $10,000 loan means $10,000 of principal and $500 of interest.',
    },
    deeper: 'Banks quote two kinds of rate. A **fixed rate** stays the same for the whole life of the loan. A **floating rate** is reset regularly to a market benchmark, plus a fixed [[margin]] on top: for example "SOFR + 2.25%", where SOFR is the main US benchmark rate.',
    related: ['compounding', 'present-value', 'basis-point', 'discount-rate'],
  },

  {
    id: 'compounding',
    term: 'Compounding (compound interest)',
    aliases: ['compounding', 'compound interest', 'compounds', 'compounded', 'interest on interest'],
    chapter: 'money-and-time',
    level: 'Beginner',
    short: 'Earning interest on interest: each period\'s interest is added to the balance, so the next period\'s interest is calculated on a bigger amount.',
    body: 'With **simple interest**, you earn the same amount every year, always calculated on the original sum. With **compound interest**, each year\'s [[interest]] joins the balance and starts earning interest too.\n\nThe gap is small at first and grows over time, which is why compounding matters most over long periods. Everything rests on one formula: **future value = today\'s amount × (1 + rate) ^ years**.',
    example: {
      intro: 'You invest $1,000 at 5% a year for 3 years and leave the interest in.',
      steps: [
        'Year 1: $1,000 × 1.05 = **$1,050.00**',
        'Year 2: $1,050.00 × 1.05 = **$1,102.50**',
        'Year 3: $1,102.50 × 1.05 = **$1,157.63**',
        'Simple interest would give $1,000 + 3 × $50 = $1,150. The extra **$7.63** is interest earned on interest.',
      ],
    },
    hear: ['"Money compounding at 7% doubles roughly every ten years."', '"Is that rate compounded monthly or annually?"'],
    mixup: {
      title: 'Simple vs compound interest',
      text: 'Simple interest is always calculated on the original amount. Compound interest is calculated on the growing balance. On $1,000 at 5%, the difference is $7.63 after 3 years, but $1,821.94 after 30 years.',
    },
    deeper: '**The rule of 72**: divide 72 by the yearly rate (in percent) to estimate how many years money takes to double. At 6%, 72 ÷ 6 = 12 years; the exact answer is 11.9 years.\n\nInterest can also compound more often than once a year. 5% compounded monthly turns $1,000 into $1,051.16 after one year, rather than $1,050.',
    related: ['interest', 'present-value', 'discount-rate'],
  },

  {
    id: 'present-value',
    term: 'Present value (PV)',
    aliases: ['present value', 'PV', 'discounted value'],
    chapter: 'money-and-time',
    level: 'Beginner',
    short: 'What a future amount of money is worth today, once you allow for the interest you could earn in the meantime.',
    body: 'A dollar today is worth more than a dollar in three years, because today\'s dollar can be invested and grow. Present value runs [[compounding]] backwards: instead of growing today\'s money forward, you shrink future money back to today.\n\nThe shrinking is called **discounting**, and the yearly rate used for it is the [[discount-rate|discount rate]]. Present value is the base of almost every valuation in finance, from the price of a [[bond]] to the value of a whole company.',
    example: {
      intro: 'Someone promises you $1,000 in 3 years. Meanwhile, you could earn 5% a year elsewhere.',
      steps: [
        'Growth over 3 years at 5%: 1.05 × 1.05 × 1.05 = 1.157625',
        'Present value = $1,000 ÷ 1.157625 = **$863.84**',
        'Check it forwards: $863.84 invested at 5% for 3 years grows back to $1,000.00.',
      ],
    },
    hear: ['"What\'s the PV of those cash flows?"', '"Discounted at 8%, $1,000 in four years is worth about $735 today."'],
    mixup: {
      title: 'Present value vs future value',
      text: 'Future value grows today\'s money forward (multiply by 1.05 for each year). Present value shrinks future money back (divide by 1.05 for each year). At 5%, $863.84 today and $1,000 in 3 years are the same money, seen from two different dates.',
    },
    deeper: 'For several future payments, discount each one separately and add them up. $1,000 in one year plus $1,000 in two years, at 10%, is worth $909.09 + $826.45 = **$1,735.54** today. Subtract what the investment costs today and you get its [[npv|net present value (NPV)]].',
    related: ['compounding', 'discount-rate', 'interest'],
  },

  {
    id: 'discount-rate',
    term: 'Discount rate',
    aliases: ['discount rate', 'discount rates', 'discounting'],
    chapter: 'money-and-time',
    level: 'Beginner',
    short: 'The yearly rate used to turn future money into today\'s money. The higher the discount rate, the less future money is worth today.',
    body: 'To find a [[present-value|present value]], you divide a future amount by (1 + discount rate) once for every year you have to wait. The rate reflects what you could earn elsewhere on something equally risky, so **riskier money gets a higher discount rate** and is worth less today.\n\nThis is also why bond prices fall when interest rates rise: the same future payments are discounted at a higher rate.',
    example: {
      intro: 'The same $1,000, received in 3 years, valued at two different discount rates.',
      steps: [
        'At 5%: $1,000 ÷ 1.05³ = $1,000 ÷ 1.157625 = **$863.84**',
        'At 10%: $1,000 ÷ 1.10³ = $1,000 ÷ 1.331 = **$751.31**',
        'Doubling the rate makes the same payment worth **$112.53 less** today.',
      ],
    },
    hear: ['"We discount the cash flows at 8%."', '"At a 12% discount rate the project barely breaks even."'],
    mixup: {
      title: 'Discount rate vs "the" discount rate in the news',
      text: 'In valuation, a discount rate is any rate used to bring future money back to today. "The discount rate" in the news is something else: the rate the US Federal Reserve charges banks that borrow from it directly, through its "discount window".',
    },
    deeper: 'Companies often discount at their cost of capital: the blended return their lenders and shareholders expect (see [[wacc|WACC]]). A discount rate that is too low makes every project look better than it really is.',
    related: ['present-value', 'compounding', 'interest'],
  },

  {
    id: 'basis-point',
    term: 'Basis point (bp)',
    aliases: ['basis point', 'basis points', 'bp', 'bps', 'bips'],
    chapter: 'money-and-time',
    level: 'Beginner',
    short: 'One hundredth of one percent: 0.01%. Bankers use basis points to talk precisely about small differences between rates.',
    body: '100 basis points make 1%. Saying "rates rose 25 basis points" avoids the confusion of "rates rose 0.25%": did the rate go up by 0.25 points, or grow by a quarter of a percent of itself?\n\nYou\'ll hear basis points for interest rate moves, loan margins, bond [[spread|spreads]] and fees.',
    example: {
      intro: 'The rate on a $10 million loan rises from 4.25% to 4.50%.',
      steps: [
        'Change in rate: 4.50% − 4.25% = 0.25 percentage points = **25 bp**',
        'Extra interest per year: $10,000,000 × 0.25% = **$25,000**',
        'Rule of thumb: on $10 million, each basis point is worth $1,000 a year.',
      ],
    },
    hear: ['"The central bank raised rates by 25 bps."', '"The margin is SOFR plus 225" (that means 2.25% above SOFR).'],
    mixup: {
      title: 'Percentage points vs percent',
      text: 'If a rate goes from 4% to 5%, it rose by 1 percentage point (100 bp), but by 25% in relative terms (1 ÷ 4). Basis points always mean the first kind: an absolute change.',
    },
    deeper: 'Traders also talk about the **DV01** ("dollar value of one basis point"): how much a position gains or loses when rates move by 0.01%. On a large bond portfolio, a single basis point can be worth hundreds of thousands of dollars.',
    related: ['interest', 'discount-rate'],
  },

  {
    id: 'ltv',
    term: 'LTV (loan-to-value)',
    aliases: ['LTV', 'loan-to-value', 'loan to value', 'loan-to-value ratio'],
    chapter: 'structured-and-asset-finance',
    level: 'Beginner',
    short: 'The loan divided by the value of the asset that secures it.',
    body: 'LTV tells a lender how much room there is between what it is owed and what it could recover by selling the asset. That room is the **cushion**: at 80% LTV, the asset could lose 20% of its value before the loan is no longer fully covered.\n\nLenders set a maximum LTV when they lend, and test it again during the life of the loan, because asset values move. In asset-backed deals, each class of notes has its own LTV. The most senior class has the lowest, because it is paid first.',
    example: {
      intro: 'A $40 million loan is secured on one aircraft.',
      steps: [
        'Aircraft worth $50 million: LTV = $40m ÷ $50m = **80%**. Cushion = 20%.',
        'The aircraft\'s value falls to $44 million: LTV = $40m ÷ $44m = **91%**. Cushion = 9%.',
        'The loan didn\'t change, but the lender\'s protection more than halved.',
      ],
    },
    hear: ['"The senior notes are at 65% LTV, so there\'s a 35% cushion."', '"LTV is creeping up as the fleet gets older."'],
    mixup: {
      title: 'LTV vs LTC (loan-to-cost)',
      text: 'LTV compares the loan with what the asset is worth today. LTC compares it with what was paid for the asset. Buy a building for $100m with a $70m loan (70% LTC); if it is now worth $120m, the LTV is only 58%.',
    },
    deeper: 'Asset values come from independent appraisers, and different appraisers give different values. So the loan documents say exactly which value to use, often the lower or the average of several appraisals. See also [[haircut]] and [[advance-rate|advance rate]], two other ways lenders build in a cushion.',
    related: ['haircut', 'advance-rate', 'overcollateralisation', 'credit-enhancement'],
  },
];
