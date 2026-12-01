/* Chapter 6: Bonds and credit.
   Running example: a 5-year bond with $1,000 face value and a 5% coupon paid once a year. */
(function () {
  const price = (face, cpn, years, y) => { let p = 0; for (let t = 1; t <= years; t++) p += face * cpn / Math.pow(1 + y, t); return p + face / Math.pow(1 + y, years); };
  const modDur = (cpn, years, y) => { let w = 0, p = 0; for (let t = 1; t <= years; t++) { const cf = (t === years ? 1 + cpn : cpn) / Math.pow(1 + y, t); w += t * cf; p += cf; } return w / p / (1 + y); };

  LIB.terms.push(
    {
      id: 'bond',
      term: 'Bond',
      aliases: ['bond', 'bonds', 'note', 'notes', 'fixed income', 'face value', 'par value', 'maturity', 'bond price'],
      chapter: 'bonds-and-credit',
      level: 'Beginner',
      short: 'A loan split into many small, tradable pieces: investors lend money to a company or government, receive interest (coupons) and get their money back on a set date.',
      body: 'A bond has three main features: its **face value** (the amount repaid at the end, often $1,000 per bond), its **[[coupon]]** (the interest paid each year as a percentage of face value) and its **maturity** (the repayment date). A company can raise hundreds of millions by selling bonds to many investors at once, instead of borrowing from a few banks.\n\nBonds can be bought and sold after they are issued, so they have a market **price** that moves. When market interest rates rise, existing bonds paying a lower coupon become less attractive and their price falls; when rates fall, prices rise. See [[yield-to-maturity|yield to maturity]].',
      example: {
        intro: 'A company issues 5-year bonds with a 5% coupon. You buy one with a $1,000 face value.',
        steps: [
          'Each year you receive 5% × $1,000 = **$50**.',
          'At the end of year 5 you also get your **$1,000** back.',
          'In total: $250 of coupons + $1,000 = $1,250 over five years.',
          'If market rates rise to 6% the next day, your bond (still paying 5%) would sell for about **$957.88**.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'c', label: 'Coupon', min: 0, max: 10, step: 0.25, value: 5, unit: 'pct', dp: 2 },
          { id: 'n', label: 'Years to maturity', min: 1, max: 30, step: 1, value: 5, unit: 'years' },
          { id: 'y', label: 'Market interest rate today', min: 0.5, max: 12, step: 0.25, value: 6, unit: 'pct', dp: 2 },
        ],
        draw(v, F) {
          const bars = [];
          for (let t = 1; t <= v.n; t++) bars.push({ label: String(t), tip: 'Year ' + t, parts: [{ name: 'Face value repaid', value: t === v.n ? 1000 : 0, tone: 'ink' }, { name: 'Coupon', value: 10 * v.c, tone: 'red' }] });
          const p = price(1000, v.c / 100, v.n, v.y / 100);
          return {
            stats: [{ label: 'Bond price today', value: F.money(p, 2), key: true, note: p < 999.995 ? 'below face value ("discount")' : p > 1000.005 ? 'above face value ("premium")' : 'at face value ("par")' }, { label: 'Total cash you\'ll receive', value: F.money(1000 + 10 * v.c * v.n, 2) }],
            bars: { height: 190, bars, y: { format: (x) => '$' + x.toFixed(0) }, tipFormat: (x) => F.money(x, 2), aria: 'Cash paid by the bond each year' },
          };
        },
      },
      hear: ['"The company priced $500 million of 5-year notes at a 5% coupon."', '"Bonds sold off as rates moved higher."'],
      mixup: {
        title: 'Bond vs loan',
        text: 'Both are debt. A loan usually comes from one bank or a small group, is privately negotiated and often has a floating rate. A bond is sold to many investors, can be traded, and usually pays a fixed rate. See the comparison in the [[term-loan|term loan]] entry.',
      },
      deeper: 'Bonds are often called "fixed income" because the payments are set in advance. Prices are quoted as a percentage of face value: a price of "95.79" means $957.90 per $1,000. Most bonds pay coupons twice a year; this example uses yearly payments to keep the arithmetic simple.',
      related: ['coupon', 'yield-to-maturity', 'duration', 'credit-rating', 'bond-issue'],
    },

    {
      id: 'coupon',
      term: 'Coupon',
      aliases: ['coupon', 'coupon rate', 'current yield', 'zero-coupon bond'],
      chapter: 'bonds-and-credit',
      level: 'Beginner',
      short: 'The interest a bond pays, as a percentage of its face value. It is usually fixed when the bond is issued and paid once or twice a year.',
      body: 'A $1,000 bond with a 6% coupon pays $60 a year, whatever happens to its market price. The name comes from paper bonds that had coupons attached, which investors cut off and handed in to collect each payment.\n\nBecause the coupon is fixed in dollars, the return you actually earn depends on the price you pay. **Current yield = yearly coupon ÷ price.** The fuller measure, which also counts the gain or loss to maturity, is the [[yield-to-maturity|yield to maturity]].',
      example: {
        intro: 'A bond with a $1,000 face value has a 6% coupon, paid twice a year.',
        steps: [
          'Yearly coupon = 6% × $1,000 = $60, paid as **$30 every six months**.',
          'If you buy the bond for $950, your current yield = $60 ÷ $950 = **6.32%**.',
          'If you pay $1,050, it is $60 ÷ $1,050 = 5.71%. Same coupon, different return.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'c', label: 'Coupon rate', min: 0, max: 12, step: 0.25, value: 6, unit: 'pct', dp: 2 },
          { id: 'f', label: 'Payments per year', min: 1, max: 4, step: 1, value: 2, fmt: (x) => ['yearly', 'twice a year', '3 times a year', 'quarterly'][x - 1] },
          { id: 'p', label: 'Price you pay (per $1,000)', min: 800, max: 1200, step: 10, value: 950, unit: 'money' },
        ],
        draw(v, F) {
          return {
            stats: [
              { label: 'Each payment', value: F.money(10 * v.c / v.f, 2) },
              { label: 'Coupons per year', value: F.money(10 * v.c, 2) },
              { label: 'Current yield', value: F.pct(10 * v.c / v.p, 2), key: true },
            ],
          };
        },
      },
      hear: ['"It\'s a 6% coupon, paid semi-annually."', '"The new issue came with a coupon of 5.25%."'],
      mixup: {
        title: 'Coupon vs yield',
        text: 'The coupon is fixed and paid on face value. The yield is the return you actually earn at today\'s price. They are equal only when the bond trades exactly at face value ("par").',
      },
      deeper: 'Some bonds pay no coupon at all: **zero-coupon bonds** are sold below face value and repaid at face value, and the gain is the interest. Floating-rate notes pay a coupon that resets with a benchmark such as [[sofr|SOFR]].',
      related: ['bond', 'yield-to-maturity', 'interest', 'day-count'],
    },

    {
      id: 'yield-to-maturity',
      term: 'Yield to maturity (YTM)',
      aliases: ['yield to maturity', 'YTM', 'yield', 'bond yield', 'yields'],
      chapter: 'bonds-and-credit',
      level: 'Beginner',
      short: 'The total yearly return you earn on a bond if you buy it at today\'s price and hold it to maturity, counting coupons and the gain or loss on repayment.',
      body: 'Yield to maturity is the single [[discount-rate|discount rate]] that makes the [[present-value|present value]] of all a bond\'s payments equal to its price. In other words, it is the bond\'s [[irr|IRR]].\n\nPrice and yield move in **opposite directions**, like a seesaw. If a bond\'s price falls, the buyer gets the same payments for less money, so the yield rises. When people say "yields rose", they also mean "bond prices fell".',
      example: {
        intro: 'A 5-year bond pays a 5% coupon yearly on $1,000 face value. It trades at $957.88.',
        steps: [
          'Payments: $50 a year for 5 years, plus $1,000 at the end.',
          'Discounted at 6%: $50 × 4.2124 + $1,000 ÷ 1.06⁵ = $210.62 + $747.26 = **$957.88**.',
          'So the yield to maturity is **6%**: 5% from the coupon, plus the $42.12 gain from buying below face value, spread over five years.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'The price–yield seesaw for a 5-year, 5% bond.',
        inputs: [{ id: 'y', label: 'Yield to maturity', min: 1, max: 10, step: 0.25, value: 6, unit: 'pct', dp: 2 }],
        draw(v, F) {
          const pts = [];
          for (let y = 1; y <= 10.0001; y += 0.25) pts.push([+y.toFixed(2), price(1000, 0.05, 5, y / 100)]);
          const p = price(1000, 0.05, 5, v.y / 100);
          return {
            stats: [{ label: 'Price', value: F.money(p, 2), key: true }, { label: 'Gain or loss to maturity', value: F.money(1000 - p, 2) }],
            line: {
              height: 220, directLabels: false, series: [{ name: 'Price', points: pts, tone: 'ink' }],
              x: { min: 1, max: 10, format: (x) => x + '%', tipFormat: (x) => 'Yield ' + x.toFixed(2) + '%', label: 'Yield to maturity' },
              y: { min: 800, max: 1200, format: (x) => '$' + x.toFixed(0) }, tipFormat: (x) => F.money(x, 2),
              hLines: [{ y: 1000, label: 'Face value $1,000' }], markers: [{ x: v.y, y: p, label: F.money(p, 2), below: true }], aria: 'Bond price at each yield',
            },
          };
        },
      },
      hear: ['"The 10-year is yielding 4.2%."', '"Yields backed up 20 bps on the inflation data."'],
      mixup: {
        title: 'Yield to maturity vs coupon',
        text: 'The [[coupon]] is fixed when the bond is issued. The yield changes every day with the price. A bond with a 5% coupon can yield 6% (bought cheaply) or 4% (bought expensively).',
      },
      deeper: 'YTM assumes you hold to maturity, the issuer pays everything on time, and coupons are reinvested at the same yield. For bonds that the issuer can repay early, bankers also quote **yield to call** and **yield to worst** (the lowest of the possible yields).',
      related: ['bond', 'coupon', 'duration', 'spread', 'irr'],
    },

    {
      id: 'duration',
      term: 'Duration',
      aliases: ['duration', 'modified duration', 'Macaulay duration', 'interest rate sensitivity', 'convexity', 'DV01'],
      chapter: 'bonds-and-credit',
      level: 'Intermediate',
      short: 'How sensitive a bond\'s price is to interest rates. A duration of 4.3 means the price falls about 4.3% if yields rise by 1 percentage point.',
      body: 'Longer bonds are more sensitive to rates, because more of their cash arrives far in the future, where discounting bites hardest. Duration turns that into one number. **Modified duration ≈ % price change for a 1-point change in yield**, in the opposite direction.\n\nIt also has a time meaning: **Macaulay duration** is the average time, in years, until you receive the bond\'s cash, weighted by how much each payment is worth today. Higher coupons pull cash earlier and shorten duration.',
      example: {
        intro: 'The 5-year, 5% bond priced at $1,000 (yield 5%).',
        steps: [
          'Macaulay duration = **4.55 years**: on average, the cash arrives a little before maturity because of the coupons.',
          'Modified duration = 4.55 ÷ 1.05 = **4.33**.',
          'If yields rise to 6%, the estimate is a fall of about 4.33%. The actual fall is 4.21% (to $957.88): duration is a straight-line estimate of a curve.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'n', label: 'Years to maturity', min: 1, max: 30, step: 1, value: 5, unit: 'years' },
          { id: 'c', label: 'Coupon', min: 0, max: 10, step: 0.5, value: 5, unit: 'pct' },
          { id: 'y', label: 'Yield today', min: 1, max: 10, step: 0.5, value: 5, unit: 'pct' },
        ],
        draw(v, F) {
          const d = modDur(v.c / 100, v.n, v.y / 100), p0 = price(1000, v.c / 100, v.n, v.y / 100), p1 = price(1000, v.c / 100, v.n, v.y / 100 + 0.01);
          return {
            stats: [
              { label: 'Modified duration', value: d.toFixed(2), key: true },
              { label: 'Estimated change if yields +1%', value: F.pct(-d / 100, 2) },
              { label: 'Actual change', value: F.pct(p1 / p0 - 1, 2) },
            ],
          };
        },
      },
      hear: ['"We\'re shortening duration ahead of the rate hike."', '"The portfolio runs about 6 years of duration."'],
      mixup: {
        title: 'Duration vs maturity',
        text: 'Maturity is when the bond is repaid. Duration is how sensitive it is to rates, which is usually shorter than maturity because coupons arrive along the way. Only a zero-coupon bond has a duration equal to its maturity.',
      },
      deeper: 'The gap between the duration estimate and the real price change is **convexity**: the price–yield line curves, so prices rise a bit more than duration predicts when yields fall, and fall a bit less when yields rise. Traders also use **DV01**, the dollar change in value for a 1 [[basis-point|basis point]] move. Banks that fund long fixed-rate assets with short deposits carry duration risk, which is what sank the bank in the case file [[svb-2023|SVB 2023]].',
      related: ['yield-to-maturity', 'bond', 'market-risk', 'svb-2023'],
    },

    {
      id: 'spread',
      term: 'Credit spread',
      aliases: ['spread', 'spreads', 'credit spread', 'credit spreads', 'spread over Treasuries', 'G-spread', 'Z-spread', 'OAS'],
      chapter: 'bonds-and-credit',
      level: 'Beginner',
      short: 'The extra yield a borrower pays over a government bond of the same maturity, to compensate investors for the risk of not being repaid.',
      body: 'Governments of large, stable countries are treated as (almost) certain to repay, so their bond yields are the base. A company\'s bond yields more; the difference is the **credit spread**, quoted in [[basis-point|basis points]].\n\nThe spread pays investors for three things: the [[expected-loss|expected loss]] from defaults, the uncertainty around that loss (a risk premium), and the fact that corporate bonds can be harder to sell quickly (liquidity). Spreads widen when investors get nervous and tighten when they are confident.',
      example: {
        intro: 'A company\'s 5-year bond yields 6.20%. The 5-year government bond yields 4.00%.',
        steps: [
          'Credit spread = 6.20% − 4.00% = **2.20%**, or 220 bp.',
          'If investors think the company has a 2% yearly chance of default and would lose 60% in that case, expected loss ≈ 2% × 60% = 1.20% a year.',
          'So about 120 bp of the spread covers expected losses; the other 100 bp pays for risk and liquidity.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'gov', label: 'Government bond yield', min: 0, max: 6, step: 0.1, value: 4, unit: 'pct' },
          { id: 'pd', label: 'Yearly chance of default', min: 0, max: 10, step: 0.25, value: 2, unit: 'pct', dp: 2 },
          { id: 'lgd', label: 'Loss if it defaults', min: 10, max: 100, step: 5, value: 60, fmt: (x) => x + '%' },
          { id: 'rp', label: 'Extra for risk and liquidity', min: 0, max: 300, step: 10, value: 100, unit: 'bp' },
        ],
        draw(v) {
          const el = v.pd * v.lgd, spread = el + v.rp;
          return {
            stats: [{ label: 'Credit spread', value: Math.round(spread) + ' bp', key: true }, { label: 'Company bond yield', value: (v.gov + spread / 100).toFixed(2) + '%' }],
            split: { parts: [{ label: 'Government yield', value: v.gov * 100, tone: 'fill' }, { label: 'Expected loss', value: el, tone: 'ink' }, { label: 'Risk and liquidity', value: v.rp, tone: 'red' }], format: (x) => Math.round(x) + ' bp' },
          };
        },
      },
      hear: ['"Spreads widened 30 bps on the recession fears."', '"The new bond came at Treasuries plus 165."'],
      mixup: {
        title: 'Credit spread vs bid–ask spread',
        text: 'A credit spread is extra yield for default risk. A [[bid-ask-spread|bid–ask spread]] is the gap between the price a dealer pays and the price it sells at. Same word, different things.',
      },
      deeper: 'There are several technical versions: the **G-spread** (over a government bond yield), the **Z-spread** (over the whole swap or government curve) and the **OAS** (option-adjusted spread, which strips out the value of features like early repayment). On loans, the equivalent of the spread is the [[margin]] over SOFR.',
      related: ['yield-to-maturity', 'credit-rating', 'expected-loss', 'margin'],
    },

    {
      id: 'credit-rating',
      term: 'Credit rating',
      aliases: ['credit rating', 'rating', 'ratings', 'downgrade', 'upgrade', 'AAA', 'BBB', 'fallen angel'],
      chapter: 'bonds-and-credit',
      level: 'Beginner',
      short: 'A letter grade, given by a rating agency, showing how likely a borrower or a bond is to be repaid in full and on time.',
      body: 'Ratings run from **AAA** (strongest) down through AA, A, BBB, BB, B and CCC to D (in default). The main agencies (S&P Global Ratings, Moody\'s and Fitch) use very similar scales; Moody\'s writes them slightly differently (Aaa, Aa, A, Baa, Ba, B, Caa). Pluses and minuses (or 1, 2, 3) give finer steps.\n\nThe key line is between BBB− and BB+: everything above is **[[investment-grade|investment grade]]**, everything below is **[[high-yield|high yield]]**. Many investors may only hold investment-grade bonds, so crossing that line changes who can buy, and at what price.',
      example: {
        intro: 'A company rated BBB− (the lowest investment-grade rating) is downgraded one notch to BB+.',
        steps: [
          'It is now high yield: a "fallen angel".',
          'Funds that may only hold investment-grade bonds have to sell, pushing the price down.',
          'Its spread might jump from, say, 180 bp to 280 bp, so refinancing a $500m bond costs about **$5m more a year**.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'S&P and Fitch', 'Moody\'s', 'In plain words'],
        rows: [
          ['Highest', 'AAA', 'Aaa', 'Extremely strong capacity to repay'],
          ['High', 'AA', 'Aa', 'Very strong'],
          ['Upper medium', 'A', 'A', 'Strong, but more sensitive to bad times'],
          ['Lower medium', 'BBB', 'Baa', 'Adequate. **Lowest investment grade**'],
          ['Speculative', 'BB', 'Ba', 'Real uncertainty. **Highest high yield**'],
          ['Highly speculative', 'B', 'B', 'Can pay now, but vulnerable'],
          ['Substantial risk', 'CCC and below', 'Caa and below', 'Default is a real possibility'],
          ['In default', 'D', '(C)', 'Has missed payments or restructured'],
        ],
      },
      hear: ['"They\'re a solid single-A credit."', '"The agencies have them on negative watch."'],
      mixup: {
        title: 'Credit rating vs credit score',
        text: 'A credit rating is given by an agency to a company, government or bond, and is published. A credit score (like a FICO score) rates an individual person for consumer loans. Banks also give every borrower an **internal rating**, which is private.',
      },
      deeper: 'Agencies also rate structured deals such as [[abs|ABS]] and [[clo|CLOs]], tranche by tranche, using their published methodologies. Ratings are opinions, not guarantees; the agencies\' overly high ratings on mortgage securities before 2008 are part of the [[gfc-2008|2008 crisis]] story. See [[rating-agency|rating agency]].',
      related: ['investment-grade', 'high-yield', 'rating-agency', 'probability-of-default'],
    },

    {
      id: 'seniority',
      term: 'Seniority (ranking)',
      aliases: ['seniority', 'senior', 'subordinated', 'junior', 'capital structure', 'capital stack', 'ranking', 'senior secured', 'mezzanine'],
      chapter: 'bonds-and-credit',
      level: 'Beginner',
      short: 'The order in which creditors are repaid if a borrower fails. Senior debt is paid first, then junior (subordinated) debt, and shareholders last.',
      body: 'A company\'s funding stacks up like floors of a building, the **capital stack**. At the bottom of the risk, top of the payment order: **senior secured** debt (backed by [[security-collateral|collateral]]). Then **senior unsecured** debt, then **subordinated** (junior) debt, sometimes "mezzanine", and finally **equity**.\n\nIn a bankruptcy, each layer is paid in full before the next gets anything. That is why senior debt pays lower interest, and why junior lenders and shareholders demand higher returns.',
      example: {
        intro: 'A failed company\'s assets are sold for $100m. It owes $60m of secured bank loans, $50m of senior bonds and $30m of subordinated bonds.',
        steps: [
          'Secured loans are paid first: **$60m of $60m** (100%).',
          'Senior bonds get what\'s left: **$40m of $50m** (80%).',
          'Subordinated bonds and shareholders get **nothing**.',
        ],
      },
      visual: {
        kind: 'waterfall',
        input: { label: 'Value recovered from the company\'s assets', min: 0, max: 160, step: 5, value: 100, unit: 'm' },
        tranches: [{ name: 'Secured loans', due: 60 }, { name: 'Senior bonds', due: 50 }, { name: 'Subordinated bonds', due: 30 }],
        leftLabel: 'left for shareholders',
        format: (x) => '$' + x.toFixed(0) + 'm',
      },
      hear: ['"We sit senior secured, so recovery should be strong."', '"The sub notes are deeply out of the money."'],
      mixup: {
        title: 'Seniority by contract vs by structure',
        text: 'Debt can be junior because the contract says so (contractual subordination), or because it was lent to a holding company while the assets sit in a subsidiary whose own creditors are paid first (structural subordination). Always check which company in the group owes the debt.',
      },
      deeper: 'In practice, bankruptcy courts sometimes bend the strict order to reach a deal, and costs of the process come off the top. The same ordering logic drives securitisation [[waterfall|waterfalls]] and [[tranche|tranches]].',
      related: ['recovery-rate', 'security-collateral', 'tranche', 'waterfall', 'restructuring'],
    },

    {
      id: 'recovery-rate',
      term: 'Recovery rate',
      aliases: ['recovery rate', 'recovery', 'recoveries'],
      chapter: 'bonds-and-credit',
      level: 'Beginner',
      short: 'The share of what is owed that a creditor gets back after a default.',
      body: '**Recovery rate = amount recovered ÷ amount owed**, and **[[loss-given-default|LGD]] = 1 − recovery rate**. Recoveries come from selling collateral, from the bankruptcy process, or from new debt or shares handed out in a [[restructuring]].\n\nTwo things matter most: where the debt ranks ([[seniority]]) and how good the collateral is. Timing matters too: a recovery that takes three years is worth less than the same amount received now.',
      example: {
        intro: 'A bond defaults. Holders are owed $1,000 per bond. After the restructuring, each bondholder receives new debt and shares worth $400.',
        steps: [
          'Recovery rate = $400 ÷ $1,000 = **40%**.',
          'LGD = 60%.',
          'If the payout only arrives two years later, and investors want 10% a year, it is worth $400 ÷ 1.1² = **$330.58** today: an effective recovery of 33%.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'r', label: 'Value received per $1,000 owed', min: 0, max: 1000, step: 25, value: 400, unit: 'money' },
          { id: 't', label: 'Years until it is received', min: 0, max: 5, step: 0.5, value: 2, fmt: (x) => x + (x === 1 ? ' year' : ' years') },
          { id: 'd', label: 'Return investors require', min: 0, max: 20, step: 1, value: 10, unit: 'pct', dp: 0 },
        ],
        draw(v, F) {
          const pv = v.r / Math.pow(1 + v.d / 100, v.t);
          return {
            stats: [{ label: 'Headline recovery', value: F.pct(v.r / 1000, 0) }, { label: 'Worth today', value: F.money(pv, 2) }, { label: 'Effective recovery', value: F.pct(pv / 1000, 0), key: true }],
          };
        },
      },
      hear: ['"Recoveries on secured loans have been about twice those on unsecured bonds."', '"The market is pricing a 40% recovery."'],
      mixup: {
        title: 'Recovery rate vs default rate',
        text: 'The default rate is how many borrowers fail. The recovery rate is how much creditors get back from the ones that do. Losses depend on both.',
      },
      deeper: 'Credit markets often assume a 40% recovery for senior unsecured bonds as a convention, for example when pricing [[cds|CDS]]. Historical studies consistently show secured loans recovering more than unsecured bonds, and recoveries falling in recessions, when many defaults happen at once.',
      related: ['loss-given-default', 'seniority', 'restructuring', 'cds'],
    },

    {
      id: 'investment-grade',
      term: 'Investment grade (IG)',
      aliases: ['investment grade', 'IG', 'high grade'],
      chapter: 'bonds-and-credit',
      level: 'Beginner',
      short: 'A credit rating of BBB− (or Baa3) or higher: borrowers judged to have a solid capacity to repay.',
      body: 'Investment-grade borrowers include most large governments and many big, established companies. Because their risk is lower, they pay smaller [[spread|spreads]] and can borrow for longer, often with fewer restrictions ([[covenant|covenants]]).\n\nThe label matters beyond pricing: insurers, pension funds and many bond funds are limited by rules or mandates to investment-grade debt, which gives these borrowers a much larger pool of buyers.',
      example: {
        intro: 'Two companies each issue $500m of 10-year bonds on the same day.',
        steps: [
          'Company A is rated A: spread 120 bp. Company B is rated BB: spread 300 bp.',
          'Difference: 180 bp × $500m = **$9m a year** more interest for B.',
          'Over 10 years, that is $90m, the price of being on the wrong side of the investment-grade line.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'Investment grade', 'High yield'],
        rows: [
          ['Ratings', 'AAA to BBB− (Aaa to Baa3)', 'BB+ (Ba1) and below'],
          ['Typical borrowers', 'Large governments, big established companies', 'Smaller or more indebted companies, buyout targets'],
          ['Spreads', 'Lower', 'Higher'],
          ['Covenants', 'Light', 'Tighter, especially on further borrowing'],
          ['Buyers', 'Insurers, pension funds, IG bond funds, central banks (in some programmes)', 'High-yield funds, [[clo|CLOs]], hedge funds'],
        ],
      },
      hear: ['"They want to protect their investment-grade rating at all costs."', '"It\'s an IG deal, so documentation is light."'],
      mixup: {
        title: 'Investment grade vs safe',
        text: 'Investment grade means a low probability of default, not zero. BBB companies default far more often than AAA ones, and ratings can be cut quickly in a crisis.',
      },
      deeper: 'Companies near the line (BBB−) are watched closely: a downgrade turns them into "fallen angels" and can force selling. Many investment-grade companies manage their debt levels to stay on the right side of the line.',
      related: ['credit-rating', 'high-yield', 'spread', 'bond'],
    },

    {
      id: 'high-yield',
      term: 'High yield (junk bonds)',
      aliases: ['high yield', 'HY', 'junk bonds', 'junk', 'sub-investment grade', 'non-investment grade', 'speculative grade'],
      chapter: 'bonds-and-credit',
      level: 'Beginner',
      short: 'Bonds and loans rated below investment grade (BB+ or lower). They pay higher interest because the risk of default is higher.',
      body: 'High-yield borrowers are often smaller companies, companies with a lot of debt, or companies bought in [[lbo|leveraged buyouts]]. Investors accept the extra risk in exchange for a higher yield, and they protect themselves with tighter [[covenant|covenants]], such as limits on borrowing more or paying dividends.\n\nWhat matters for a high-yield investor is not the headline yield but what is left after defaults: yield minus default rate × (1 − [[recovery-rate|recovery rate]]).',
      example: {
        intro: 'A high-yield portfolio yields 8% a year. In a typical year, 3% of borrowers default, and 40% is recovered.',
        steps: [
          'Losses from defaults ≈ 3% × (1 − 40%) = **1.8%** a year.',
          'Return after losses ≈ 8% − 1.8% = **6.2%**.',
          'In a recession year with 10% defaults and 30% recovery, losses would be 7%, wiping out almost all the yield.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'y', label: 'Portfolio yield', min: 4, max: 15, step: 0.25, value: 8, unit: 'pct', dp: 2 },
          { id: 'dr', label: 'Default rate this year', min: 0, max: 15, step: 0.5, value: 3, unit: 'pct' },
          { id: 'rr', label: 'Recovery on defaults', min: 0, max: 80, step: 5, value: 40, fmt: (x) => x + '%' },
        ],
        draw(v, F) {
          const loss = v.dr * (1 - v.rr / 100);
          return {
            stats: [{ label: 'Loss from defaults', value: loss.toFixed(2) + '%' }, { label: 'Return after losses', value: (v.y - loss).toFixed(2) + '%', key: true }],
            split: { parts: [{ label: 'Kept', value: Math.max(0, v.y - loss), tone: 'ink' }, { label: 'Lost to defaults', value: Math.min(v.y, loss), tone: 'red' }], format: (x) => x.toFixed(2) + '%' },
            note: v.y - loss < 0 ? 'Defaults cost more than the yield: a negative year.' : '',
          };
        },
      },
      hear: ['"High-yield issuance has reopened after a quiet quarter."', '"It\'s a single-B credit, so we need real covenant protection."'],
      mixup: {
        title: 'High yield vs distressed',
        text: 'High-yield companies are riskier but paying normally. Distressed debt belongs to companies near or in default, trading at deep discounts (often below 70 or 60 cents on the dollar). Different investors, different analysis.',
      },
      deeper: 'Leveraged loans are the loan-market cousin of high-yield bonds: floating rate, usually senior secured, and largely bought by [[clo|CLOs]]. Together, high-yield bonds and leveraged loans make up [[leveraged-finance|leveraged finance]].',
      related: ['credit-rating', 'investment-grade', 'leveraged-finance', 'covenant'],
    }
  );
})();
