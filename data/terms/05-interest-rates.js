/* Chapter 5: Interest rates. Public institutions (central banks, benchmark administrators) are named; banks are not. */
(function () {
  const eur = (x, dp = 2) => '€' + new Intl.NumberFormat('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp }).format(x);

  LIB.terms.push(
    {
      id: 'central-bank',
      term: 'Central bank',
      aliases: ['central bank', 'central banks', 'Federal Reserve', 'Fed', 'ECB', 'European Central Bank', 'Banque de France', 'lender of last resort'],
      chapter: 'interest-rates',
      level: 'Beginner',
      short: 'The public institution that manages a country\'s (or currency area\'s) money: it sets the main interest rate, keeps the banking system supplied with cash, and lends to banks in emergencies.',
      body: 'The US central bank is the **Federal Reserve** (the Fed). The euro area\'s is the **European Central Bank** (ECB), working with national central banks such as the Banque de France. Their main job is keeping prices stable: they raise or cut their [[policy-rate|policy rate]] to cool or support the economy.\n\nCentral banks are also the **lender of last resort**: when a sound bank runs short of cash, it can borrow from the central bank against good collateral, which helps stop a [[bank-run|bank run]] from spreading. Many also supervise banks and run the systems that settle large payments.',
      example: {
        intro: 'What happens when a central bank raises its rate by 0.25 percentage points.',
        steps: [
          'The decision is announced after a scheduled meeting (the Fed\'s committee meets eight times a year).',
          'Overnight market rates, such as [[sofr|SOFR]], move up by about the same amount within a day.',
          'Floating-rate loans reprice at their next reset: a company paying a floating rate on $50m pays **$125,000 more a year**.',
          'Over the following months, borrowing and spending slow, which is meant to bring [[inflation]] down.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'United States', 'Euro area'],
        rows: [
          ['Central bank', 'Federal Reserve (the Fed)', 'European Central Bank (ECB), with national central banks such as the Banque de France'],
          ['Who decides on rates', 'Federal Open Market Committee (FOMC)', 'ECB Governing Council'],
          ['Main policy rate', 'Federal funds rate (a target range)', 'Deposit facility rate'],
          ['Overnight benchmark', '[[sofr|SOFR]] (secured by government bonds)', '[[estr|€STR]] (unsecured)'],
          ['Bank supervision', 'Shared with other federal and state agencies', 'ECB directly supervises the largest banks'],
        ],
      },
      hear: ['"The Fed is expected to hold rates this meeting."', '"Markets are pricing two ECB cuts by the summer."'],
      mixup: {
        title: 'Central bank vs commercial bank',
        text: 'A commercial bank takes deposits and lends to people and companies. A central bank is the bank for banks and for the government: it doesn\'t lend to you or your company, and its goals are public (stable prices, a stable financial system), not profit.',
      },
      deeper: 'Central banks also buy or sell large amounts of bonds to influence longer-term rates: see [[qe|quantitative easing]] and [[qt|quantitative tightening]]. Most are independent of the government by law, so that rate decisions are not driven by elections.',
      related: ['policy-rate', 'monetary-policy', 'sofr', 'bank-supervisor'],
    },

    {
      id: 'policy-rate',
      term: 'Policy rate',
      aliases: ['policy rate', 'base rate', 'fed funds rate', 'federal funds rate', 'deposit facility rate', 'rate hike', 'rate cut'],
      chapter: 'interest-rates',
      level: 'Beginner',
      short: 'The interest rate a central bank sets to steer the economy. Raising it makes borrowing dearer and cools spending; cutting it does the opposite.',
      body: 'The policy rate is the anchor for every other rate. Banks lend to each other overnight at rates very close to it, and [[margin|floating-rate loans]] are priced as a benchmark plus a margin, so a change flows quickly into what companies and households pay.\n\nIn the US it is the **federal funds rate**, set as a target range. In the euro area, the ECB steers through its **deposit facility rate**: what banks earn on money they leave at the central bank.',
      example: {
        intro: 'A company has $50m of floating-rate debt at the benchmark + 2.00%. The central bank raises its rate from 4.00% to 4.25%.',
        steps: [
          'The benchmark follows: about 4.00% → 4.25%. The company\'s rate goes from about 6.00% to 6.25%.',
          'Extra interest per year: $50,000,000 × 0.25% = **$125,000**.',
          'A company with fixed-rate debt (or a [[interest-rate-swap|swap]]) would pay nothing extra until it refinances.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'chg', label: 'Change in the policy rate', min: -200, max: 200, step: 25, value: 25, fmt: (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x) + ' bp' },
          { id: 'debt', label: 'Floating-rate debt', min: 5, max: 500, step: 5, value: 50, unit: 'm' },
        ],
        draw(v, F) {
          return {
            stats: [
              { label: 'New benchmark (from 4.00%)', value: (4 + v.chg / 100).toFixed(2) + '%' },
              { label: 'Change in yearly interest', value: F.money(v.debt * 1e6 * v.chg / 1e4), key: true },
            ],
          };
        },
      },
      hear: ['"A 25 basis point hike was fully priced in."', '"Rates are on hold until inflation comes down."'],
      mixup: {
        title: 'Policy rate vs long-term rates',
        text: 'The central bank sets the overnight rate directly. Longer rates, such as 10-year government bond yields, are set by the market and reflect where investors expect the policy rate to go. See [[yield-curve|yield curve]].',
      },
      deeper: 'Central banks move rates in steps, usually 0.25 percentage points (25 [[basis-point|bp]]), and signal their plans in advance ("forward guidance") so markets aren\'t surprised. Market prices of futures on overnight rates show how many moves traders expect.',
      related: ['central-bank', 'monetary-policy', 'sofr', 'yield-curve'],
    },

    {
      id: 'sofr',
      term: 'SOFR (Secured Overnight Financing Rate)',
      aliases: ['SOFR', 'Secured Overnight Financing Rate', 'Term SOFR', 'compounded SOFR'],
      chapter: 'interest-rates',
      level: 'Beginner',
      short: 'The main US benchmark interest rate: the cost of borrowing cash overnight, secured by US government bonds. Most dollar loans are priced as SOFR plus a margin.',
      body: 'SOFR is calculated from real transactions in the [[repo]] market, where firms borrow cash overnight and hand over US Treasury bonds as collateral, more than a trillion dollars a day. The Federal Reserve Bank of New York publishes it every business day, and has done so since April 2018. It replaced [[libor|LIBOR]] as the standard dollar benchmark.\n\nBecause the borrowing is secured by government bonds, SOFR contains almost no bank credit risk. Loans either use **Term SOFR** (a forward-looking 1-, 3- or 6-month rate known at the start of each period) or **compounded SOFR** (daily rates compounded over the period, known only at the end).',
      example: {
        intro: 'A $20m loan pays Term SOFR + 2.25%. For the next 90-day period, 3-month Term SOFR is 4.30%. Interest is counted Actual/360.',
        steps: [
          'All-in rate = 4.30% + 2.25% = **6.55%**.',
          'Interest for the period = $20,000,000 × 6.55% × 90/360 = **$327,500**.',
          'If Term SOFR is 4.10% at the next reset, the rate becomes 6.35% automatically.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'sofr', label: 'Term SOFR', min: 0, max: 6, step: 0.05, value: 4.3, unit: 'pct', dp: 2 },
          { id: 'm', label: 'Margin', min: 50, max: 600, step: 25, value: 225, unit: 'bp' },
          { id: 'amt', label: 'Loan amount', min: 1, max: 200, step: 1, value: 20, unit: 'm' },
          { id: 'd', label: 'Days in the period', min: 28, max: 184, step: 1, value: 90, unit: 'days' },
        ],
        draw(v, F) {
          const all = v.sofr + v.m / 100;
          return {
            stats: [{ label: 'All-in rate', value: all.toFixed(2) + '%' }, { label: 'Interest for the period', value: F.money(v.amt * 1e6 * all / 100 * v.d / 360), key: true }],
            split: { parts: [{ label: 'SOFR part', value: v.amt * 1e6 * v.sofr / 100 * v.d / 360, tone: 'ink' }, { label: 'Margin part', value: v.amt * 1e6 * v.m / 1e4 * v.d / 360, tone: 'red' }], format: (x) => F.money(x) },
          };
        },
      },
      hear: ['"The loan is priced at SOFR plus 225."', '"Are we on Term SOFR or daily compounded in arrears?"'],
      mixup: {
        title: 'SOFR vs the fed funds rate',
        text: 'Both are US overnight rates and move closely together. The fed funds rate is unsecured lending between banks and is the Fed\'s policy target. SOFR is secured by Treasury bonds, covers a far bigger market, and is the rate written into loans and derivatives.',
      },
      deeper: 'Because SOFR has no bank credit risk built in, it is usually a little lower than LIBOR was. When old LIBOR loans switched to SOFR, a fixed **credit spread adjustment** was added (about 0.26% for 3-month dollar loans under the standard fallback) so borrowers and lenders were treated fairly.',
      related: ['libor', 'repo', 'margin', 'day-count'],
    },

    {
      id: 'estr',
      term: '€STR (euro short-term rate)',
      aliases: ['€STR', 'ESTR', 'euro short-term rate', 'EURIBOR', 'EONIA'],
      chapter: 'interest-rates',
      level: 'Beginner',
      short: 'The euro area\'s overnight benchmark rate: what large banks pay to borrow euros overnight without collateral. The European Central Bank publishes it every business day.',
      body: '€STR (pronounced "euro-ster") is calculated from real transactions reported by banks, and has been published by the ECB since October 2019. It replaced the old overnight benchmark, EONIA, and is the standard reference for euro [[interest-rate-swap|swaps]].\n\nUnlike the dollar market, euro loans still widely use **EURIBOR**, a reformed term rate for periods such as 3 or 6 months, which includes some bank credit risk. €STR is the fallback if EURIBOR ever stops.',
      example: {
        intro: 'A bank lends €100m overnight at an €STR of 2.00%, counted Actual/360.',
        steps: [
          'Interest for one night = €100,000,000 × 2.00% × 1/360 = **€5,555.56**.',
          'Over a 30-day month, at the same rate, about €166,667 (compounding each day adds a few euros more).',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'amt', label: 'Amount', min: 10, max: 500, step: 10, value: 100, fmt: (x) => '€' + x + 'm' },
          { id: 'r', label: '€STR', min: 0, max: 5, step: 0.05, value: 2, unit: 'pct', dp: 2 },
          { id: 'd', label: 'Days', min: 1, max: 90, step: 1, value: 1, unit: 'days' },
        ],
        draw(v) {
          const simple = v.amt * 1e6 * v.r / 100 * v.d / 360, comp = v.amt * 1e6 * (Math.pow(1 + v.r / 100 / 360, v.d) - 1);
          return {
            stats: [{ label: 'Simple interest', value: eur(simple), key: true }, { label: 'Compounded daily', value: eur(comp), note: 'extra from compounding: ' + eur(comp - simple) }],
          };
        },
      },
      hear: ['"The swap references €STR flat."', '"The loan is priced off 3-month EURIBOR plus 250."'],
      mixup: {
        title: '€STR vs EURIBOR',
        text: '€STR is a backward-looking overnight rate built from actual trades. EURIBOR is a term rate (for example 3 months), known at the start of the period, and includes bank credit risk, so it is usually a little higher.',
      },
      deeper: 'Each country\'s main currency now has its own overnight benchmark built from real transactions: SOFR for dollars, €STR for euros, SONIA for sterling. Together they replaced the [[libor|LIBOR]] family.',
      related: ['sofr', 'libor', 'central-bank', 'day-count'],
    },

    {
      id: 'libor',
      term: 'LIBOR',
      aliases: ['LIBOR', 'London Interbank Offered Rate', 'IBOR', 'credit spread adjustment'],
      chapter: 'interest-rates',
      level: 'Beginner',
      short: 'The London Interbank Offered Rate: for decades the world\'s main benchmark for floating-rate loans, now discontinued and replaced by rates such as SOFR.',
      body: 'LIBOR was meant to show what large banks paid to borrow from each other without collateral, for periods from overnight to a year. Each day, a panel of banks submitted **estimates**; the extremes were dropped and the rest averaged. Trillions of dollars of loans and derivatives were priced off it.\n\nTwo problems ended it. After 2008, banks rarely borrowed from each other this way, so submissions were mostly judgement rather than real trades. And investigations revealed that some submissions had been manipulated. Regulators pushed markets onto rates built from real transactions: [[sofr|SOFR]] for dollars, [[estr|€STR]] for euros. The last dollar LIBOR settings stopped in 2023, and temporary "synthetic" versions ended in September 2024.',
      example: {
        intro: 'An older loan priced at "3-month USD LIBOR + 2.00%" had to switch when LIBOR ended.',
        steps: [
          'The standard fallback replaced LIBOR with 3-month Term SOFR plus a fixed adjustment of about 0.26%, because SOFR has no bank credit risk built in.',
          'With Term SOFR at 4.30%, the new rate = 4.30% + 0.26% + 2.00% = **6.56%**.',
          'The adjustment was designed so that, on average, neither side gained or lost from the switch.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'LIBOR (old)', 'SOFR (new)'],
        rows: [
          ['What it measured', 'Banks\' estimated cost of borrowing from each other, unsecured', 'The actual cost of borrowing overnight, secured by US government bonds'],
          ['Built from', 'Daily estimates submitted by a panel of banks', 'Real transactions, over a trillion dollars a day'],
          ['Periods', 'Overnight to 12 months, known in advance', 'Overnight; term versions (1, 3, 6 months) derived from futures'],
          ['Bank credit risk inside', 'Yes', 'Almost none'],
          ['Status', 'Ended (last dollar settings in 2023, synthetic ones in 2024)', 'The main US dollar benchmark'],
        ],
      },
      hear: ['"That\'s a legacy LIBOR deal: check the fallback language."', '"Post-LIBOR, everything is SOFR-based."'],
      mixup: {
        title: 'LIBOR vs SOFR',
        text: 'LIBOR was an unsecured term rate based on estimates; SOFR is a secured overnight rate based on trades. That is why converting old contracts needed a spread adjustment: they measure different things.',
      },
      deeper: 'The full history is in the case file [[libor-to-sofr|LIBOR to SOFR]]. The lesson for benchmarks generally: a rate that billions of contracts depend on should be built from real, plentiful transactions, not from opinions.',
      related: ['sofr', 'estr', 'libor-to-sofr', 'margin'],
    },

    {
      id: 'yield-curve',
      term: 'Yield curve',
      aliases: ['yield curve', 'inverted yield curve', 'term structure', 'curve steepening', 'curve flattening', '2s10s'],
      chapter: 'interest-rates',
      level: 'Beginner',
      short: 'A line showing the interest rates (yields) on government bonds of different maturities, from a few months to 30 years.',
      body: 'Normally the curve slopes **upwards**: lenders want a higher rate for tying money up longer. When short rates are above long rates, the curve is **inverted**. That usually means markets expect the [[central-bank|central bank]] to cut rates in future, often because they expect the economy to weaken, and in the US an inversion has preceded most recessions of recent decades.\n\nThe gap between the 10-year and 2-year yields ("2s10s") is the most watched measure of the curve\'s shape. Banks care because they often borrow short and lend long: a steep curve helps their [[net-interest-margin|net interest margin]].',
      example: {
        intro: 'Government bond yields on two dates.',
        steps: [
          'Normal: 2-year 3.0%, 10-year 4.0%. The curve slopes up; 2s10s = **+100 bp**.',
          'Inverted: 2-year 4.8%, 10-year 4.0%. Short rates are higher; 2s10s = **−80 bp**.',
          'A bank funding itself at short rates and lending at longer ones earns less when the curve flattens or inverts.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'A simple curve from 3 months to 30 years. Drag the short and long ends.',
        inputs: [
          { id: 's', label: 'Short-term rate (3 months)', min: 0, max: 8, step: 0.1, value: 3, unit: 'pct' },
          { id: 'l', label: 'Long-term rate (30 years)', min: 0, max: 8, step: 0.1, value: 4.3, unit: 'pct' },
        ],
        draw(v) {
          const y = (m) => v.l + (v.s - v.l) * Math.exp(-m / 3);
          const ms = [0.25, 0.5, 1, 2, 3, 5, 7, 10, 20, 30], pts = ms.map((m) => [m, y(m)]);
          const s2s10 = (y(10) - y(2)) * 100;
          return {
            stats: [{ label: '2-year', value: y(2).toFixed(2) + '%' }, { label: '10-year', value: y(10).toFixed(2) + '%' }, { label: '10-year minus 2-year', value: (s2s10 < 0 ? '−' : '+') + Math.abs(Math.round(s2s10)) + ' bp', key: true }],
            line: {
              height: 220, directLabels: false, series: [{ name: 'Yield', points: pts, tone: 'ink' }],
              x: { min: 0, max: 30, ticks: [0, 2, 5, 10, 20, 30], format: (x) => x + 'y', tipFormat: (x) => (x < 1 ? x * 12 + ' months' : x + (x === 1 ? ' year' : ' years')), label: 'Maturity' },
              y: { min: 0, max: 8, format: (x) => x + '%' }, tipFormat: (x) => x.toFixed(2) + '%', aria: 'Yield at each maturity',
            },
            note: Math.abs(s2s10) < 15 ? 'Shape: flat.' : s2s10 > 0 ? 'Shape: normal (upward sloping).' : 'Shape: inverted.',
          };
        },
      },
      hear: ['"The curve is inverted: the market is pricing cuts."', '"2s10s steepened 15 bps today."'],
      mixup: {
        title: 'Yield curve vs credit spread',
        text: 'The yield curve uses government bonds, which carry (almost) no default risk, so it shows the pure cost of time. A company\'s bond yields more than the government bond of the same maturity; that extra is its [[spread|credit spread]].',
      },
      deeper: 'The curve also lets you read market expectations: if the 1-year rate is 4% and the 2-year rate 4.5%, the implied rate for year 2 alone is about 5% (because 1.04 × 1.05 ≈ 1.045²). These **forward rates** are what swaps and Term SOFR are built from.',
      related: ['policy-rate', 'yield-to-maturity', 'spread', 'net-interest-margin'],
    },

    {
      id: 'real-interest-rate',
      term: 'Real interest rate',
      aliases: ['real interest rate', 'real rate', 'real interest rates', 'nominal interest rate', 'Fisher equation'],
      chapter: 'interest-rates',
      level: 'Beginner',
      short: 'The interest rate after taking inflation into account: how much more you can actually buy with your money, not just how many more dollars you have.',
      body: 'The rates quoted by banks are **nominal**: they count dollars. But if prices rise, each dollar buys less. The **real** rate removes that effect. A quick approximation: **real rate ≈ nominal rate − [[inflation]]**.\n\nReal rates explain why 5% interest can feel generous one year and poor the next. When inflation is higher than the interest rate, the real rate is negative: savers lose purchasing power and borrowers gain.',
      example: {
        intro: 'You save $1,000 at 5% for a year. Prices rise 3% over the same year.',
        steps: [
          'After a year you have $1,050.',
          'Prices are 3% higher, so $1,050 buys what $1,050 ÷ 1.03 = $1,019.42 bought a year ago.',
          'Real rate = **1.94%** (the quick approximation, 5% − 3% = 2%, is close).',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'n', label: 'Nominal interest rate', min: 0, max: 12, step: 0.25, value: 5, unit: 'pct', dp: 2 },
          { id: 'i', label: 'Inflation', min: -2, max: 12, step: 0.25, value: 3, fmt: (x) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2) + '%' },
        ],
        draw(v, F) {
          const real = (1 + v.n / 100) / (1 + v.i / 100) - 1;
          return {
            stats: [
              { label: '$1,000 becomes', value: F.money(1000 * (1 + v.n / 100), 2) },
              { label: 'Worth in today\'s prices', value: F.money(1000 * (1 + real), 2) },
              { label: 'Real interest rate', value: F.pct(real, 2), key: true },
            ],
            note: real < 0 ? 'Negative real rate: your savings buy less after a year, even with interest.' : '',
          };
        },
      },
      hear: ['"Real rates are still positive, so policy is restrictive."', '"With inflation at 6%, a 4% deposit rate is a real loss."'],
      mixup: {
        title: 'Real vs nominal',
        text: 'Nominal rates count dollars; real rates count what the dollars can buy. Loan contracts, bond coupons and bank deposits are almost always nominal. Some government bonds (TIPS in the US, inflation-linked bonds in Europe) pay a real rate plus inflation.',
      },
      deeper: 'The exact relationship is (1 + nominal) = (1 + real) × (1 + inflation), known as the Fisher equation. Central banks watch real rates to judge whether policy is tight (positive real rates) or loose (negative ones).',
      related: ['inflation', 'interest', 'policy-rate', 'time-value-of-money'],
    },

    {
      id: 'repo',
      term: 'Repo (repurchase agreement)',
      aliases: ['repo', 'repurchase agreement', 'reverse repo', 'repo rate', 'repo market'],
      chapter: 'interest-rates',
      level: 'Intermediate',
      short: 'A short-term loan secured by bonds: one side sells bonds for cash and agrees to buy them back later at a slightly higher price. The difference is the interest.',
      body: 'Legally a repo is a sale and a repurchase; economically it is a secured loan. The cash borrower hands over bonds (often government bonds) as collateral; if it fails to repay, the lender keeps the bonds. Because of that safety, repo rates are close to the [[policy-rate|policy rate]], and US repo trades are the raw material for [[sofr|SOFR]].\n\nThe lender usually advances a little less than the bonds are worth. That gap is the **[[haircut]]**, protecting the lender if the bonds fall in value. Banks, funds and central banks use repo every day to borrow and lend cash, often overnight.',
      example: {
        intro: 'A dealer needs cash overnight and owns $100m of US Treasury bonds. The repo rate is 5.00% with a 2% haircut.',
        steps: [
          'Cash received today = $100m × (1 − 2%) = **$98m**.',
          'Interest for one night (Actual/360) = $98,000,000 × 5% × 1/360 = **$13,611.11**.',
          'Tomorrow the dealer buys the bonds back for $98,013,611.11.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'b', label: 'Market value of the bonds', min: 10, max: 500, step: 10, value: 100, unit: 'm' },
          { id: 'h', label: 'Haircut', min: 0, max: 20, step: 0.5, value: 2, unit: 'pct' },
          { id: 'r', label: 'Repo rate', min: 0, max: 8, step: 0.05, value: 5, unit: 'pct', dp: 2 },
          { id: 'd', label: 'Term', min: 1, max: 90, step: 1, value: 1, unit: 'days' },
        ],
        draw(v, F) {
          const cash = v.b * 1e6 * (1 - v.h / 100), int = cash * v.r / 100 * v.d / 360;
          return {
            stats: [{ label: 'Cash borrowed', value: F.money(cash) }, { label: 'Interest', value: F.money(int, 2), key: true }, { label: 'Repurchase price', value: F.money(cash + int, 2) }],
            split: { parts: [{ label: 'Cash lent', value: cash, tone: 'ink' }, { label: 'Haircut (lender\'s cushion)', value: v.b * 1e6 - cash, tone: 'red' }], format: (x) => F.short(x, 2) },
          };
        },
      },
      hear: ['"We\'re funding the position in repo overnight."', '"Repo rates spiked at quarter end."'],
      mixup: {
        title: 'Repo vs reverse repo',
        text: 'It is the same trade seen from two sides. The party borrowing cash (and handing over bonds) does a repo; the party lending cash (and receiving bonds) does a reverse repo.',
      },
      deeper: 'Repo is the plumbing of the financial system: if it seizes up, firms that rely on it for overnight funding can fail quickly, which is what happened to some lenders in 2008. Central banks now run standing repo facilities so that sound institutions can always swap good bonds for cash.',
      related: ['sofr', 'haircut', 'policy-rate', 'liquidity-risk'],
    }
  );
})();
