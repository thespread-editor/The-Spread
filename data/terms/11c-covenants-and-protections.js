/* Chapter 11 (Loans and lending), part 3: the covenant and protection toolkit.
   One page per covenant or protection a banker can propose, with a "Proposing it" section:
   when to propose it, and what the borrower will push back on (with a typical answer).
   Levels describe general market practice and are illustrative; every deal is negotiated. */
(function () {
  const yr = (x) => 'Y' + x;

  LIB.terms.push(
    /* ---------------- Financial covenants ---------------- */
    {
      id: 'covenant-headroom',
      term: 'Covenant headroom and step-downs',
      aliases: ['headroom', 'covenant headroom', 'step-down', 'step-downs', 'covenant cushion', 'covenant set', 'banking case'],
      chapter: 'loans-and-lending',
      level: 'Intermediate',
      short: 'How far results can fall before a financial covenant is breached, and how covenant levels tighten over time to follow the business plan.',
      body: 'Bankers set financial covenants off the borrower\'s own forecast, the **banking case**. Each covenant level is the forecast ratio plus a **cushion**: typically 25–35% of EBITDA. So if the plan works, the company never comes close; if it misses badly, the lenders find out early and get a seat at the table.\n\nBecause the plan usually has debt falling and EBITDA growing, leverage should fall each year. The covenant **steps down** with it. A flat covenant would give the company more and more room, and so warn the lenders later and later.',
      example: {
        intro: 'The banking case: net debt $200m and EBITDA $50m in year 1; $180m and $55m in year 2; $160m and $60m in year 3. The lenders want a 30% EBITDA cushion.',
        steps: [
          'Year 1 leverage: $200m ÷ $50m = 4.0x. Covenant: 4.0x ÷ (1 − 30%) = **5.7x**.',
          'At 5.7x, EBITDA could fall to $200m ÷ 5.7 = $35m before a breach: 30% below plan.',
          'Years 2 and 3: planned leverage 3.3x and 2.7x, so the covenant steps down to about **4.7x** and **3.8x**.',
          'If EBITDA comes in 35% below plan in year 2 ($35.75m), leverage is $180m ÷ $35.75m = 5.0x: above 4.7x, so a breach.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'The banking case (ink), the covenant (red) and what happens if EBITDA comes in below plan (grey). Debt follows the plan in every case.',
        inputs: [
          { id: 'c', label: 'Cushion to the banking case', min: 10, max: 50, step: 5, value: 30, fmt: (x) => x + '% of EBITDA' },
          { id: 'p', label: 'Actual EBITDA vs plan', min: 50, max: 110, step: 5, value: 65, fmt: (x) => x + '% of plan' },
        ],
        draw(v) {
          const debt = [200, 180, 160, 140, 120], e = [50, 55, 60, 63, 66];
          const base = [], cov = [], act = [];
          let first = null;
          for (let i = 0; i < 5; i++) {
            const b = debt[i] / e[i], cv = b / (1 - v.c / 100), a = debt[i] / (e[i] * v.p / 100);
            base.push([i + 1, b]); cov.push([i + 1, cv]); act.push([i + 1, a]);
            if (first === null && a > cv + 1e-9) first = i + 1;
          }
          return {
            stats: [
              { label: 'Year 1 covenant', value: cov[0][1].toFixed(1) + 'x' },
              { label: 'Year 5 covenant', value: cov[4][1].toFixed(1) + 'x' },
              { label: 'First breach', value: first ? 'Year ' + first : 'None', key: true },
            ],
            line: {
              height: 220,
              series: [
                { name: 'Actual leverage', label: 'Actual', points: act, tone: 'grey', dash: true },
                { name: 'Banking case', label: 'Plan', points: base, tone: 'ink' },
                { name: 'Covenant', label: 'Covenant', points: cov, tone: 'red' },
              ],
              x: { min: 1, max: 5, format: yr, tipFormat: (x) => 'Year ' + x, label: 'Year' },
              y: { min: 0, max: 8, format: (x) => x + 'x' }, tipFormat: (x) => x.toFixed(2) + 'x', aria: 'Leverage against the covenant over five years',
            },
            note: first ? 'With a ' + v.c + '% cushion, earnings at ' + v.p + '% of plan breach the covenant in year ' + first + '.' : 'No breach: earnings at ' + v.p + '% of plan stay inside a ' + v.c + '% cushion.',
          };
        },
      },
      propose: {
        when: 'In every loan with maintenance covenants: corporate, leveraged, mid-market and asset-backed. The banker proposes the cushion and the step-down schedule together, based on the borrower\'s own banking case, and shows the borrower the headroom in each year.',
        pushback: [
          ['A wider cushion (40% or more)', 'Possible for a stable business or a strong sponsor, usually in exchange for lower opening leverage or a margin that rises if leverage goes up.'],
          ['No step-downs (a flat covenant)', 'Offer fewer, later step-downs (starting in year 2 or 3) so the covenant still follows the planned deleveraging.'],
          ['Test on adjusted EBITDA with generous add-backs', 'Cap add-backs (often 20–25% of EBITDA) and require cost savings to be realised within 12–18 months.'],
        ],
      },
      maths: [
        { title: 'Covenant level from the banking case', expr: 'Covenant = Base-case leverage ÷ (1 − Cushion)' },
        { title: 'EBITDA headroom', expr: 'Headroom = 1 − (Net debt ÷ Covenant) ÷ EBITDA', note: 'A 30% EBITDA cushion lets leverage rise by 1 ÷ 0.7 − 1 = 43% before a breach.' },
      ],
      hear: ['"We set the covenants at a 30% cushion to the banking case."', '"The step-downs are too steep for a business this seasonal."'],
      mixup: { title: 'EBITDA headroom vs ratio headroom', text: 'The same cushion looks different depending on what you measure. 30% EBITDA headroom (earnings can fall 30%) is the same as 43% ratio headroom (leverage can rise from 4.0x to 5.7x). Always say which one you mean.' },
      related: ['covenant', 'leverage-ratio', 'equity-cure', 'waiver-and-amendment', 'covenant-lite'],
    },

    {
      id: 'interest-cover-covenant',
      term: 'Interest cover and fixed charge cover covenants',
      aliases: ['interest cover covenant', 'interest coverage ratio', 'ICR', 'fixed charge cover', 'fixed charge coverage ratio', 'fixed charge cover covenant'],
      chapter: 'loans-and-lending',
      level: 'Intermediate',
      short: 'Tests that the borrower\'s earnings comfortably cover its interest (interest cover) or all its fixed payments (fixed charge cover).',
      body: '**Interest cover** = EBITDA ÷ net interest. Typical minimums: 2.0–3.0x in leveraged loans, 3.0–4.0x in corporate loans. It reacts to **higher interest rates**, which a leverage covenant doesn\'t: debt and EBITDA can stay the same while the interest bill jumps.\n\n**Fixed charge cover** (FCCR) is stricter: (EBITDA − capex − cash taxes) ÷ (interest + scheduled debt repayments, sometimes plus rent). It catches companies whose cash goes into investment or repayments, and is the standard test in [[asset-based-lending|ABL]] (often only "springing" when availability is low).',
      example: {
        intro: 'A company has EBITDA of $50m and $200m of floating-rate debt at SOFR + 3%. Its covenant: interest cover of at least 3.0x.',
        steps: [
          'SOFR at 4%: interest = 7% × $200m = $14m. Interest cover = $50m ÷ $14m = **3.6x**.',
          'SOFR rises to 6%: interest = 9% × $200m = $18m. Interest cover = **2.8x**: a breach, although leverage (4.0x) has not moved.',
          'Break-even: SOFR can rise to $50m ÷ (3.0 × $200m) − 3% = **5.3%** before a breach.',
          'Fixed charge cover, with $12m capex, $6m tax and $10m scheduled repayments: ($50m − $12m − $6m) ÷ ($14m + $10m) = **1.33x**.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'e', label: 'EBITDA', min: 20, max: 80, step: 1, value: 50, unit: 'm' },
          { id: 'd', label: 'Floating-rate debt', min: 100, max: 400, step: 10, value: 200, unit: 'm' },
          { id: 'b', label: 'SOFR', min: 0, max: 8, step: 0.25, value: 4, unit: 'pct', dp: 2 },
          { id: 'cov', label: 'Covenant: minimum interest cover', min: 1.5, max: 4, step: 0.25, value: 3, unit: 'x', dp: 2 },
        ],
        draw(v, F) {
          const rate = (v.b + 3) / 100, int = v.d * rate, icr = v.e / int, be = v.e / (v.cov * v.d) - 0.03;
          return {
            stats: [
              { label: 'Interest (at SOFR + 3%)', value: '$' + int.toFixed(1) + 'm' },
              { label: 'Interest cover', value: icr.toFixed(2) + 'x', key: true },
              { label: 'SOFR at which it breaches', value: be > 0 ? F.pct(be, 2) : 'Already below' },
            ],
            note: icr >= v.cov ? 'Compliant.' : 'Breach: the borrower needs a waiver, an equity injection or cheaper debt.',
          };
        },
      },
      propose: {
        when: 'For borrowers with floating-rate debt that isn\'t fully hedged (interest cover), and for capex-heavy or asset-based borrowers (fixed charge cover). Often proposed together with a [[hedging-requirement|hedging requirement]].',
        pushback: [
          ['Drop interest cover and keep only leverage', 'Accept if most of the debt is fixed or hedged for several years; otherwise keep it, since rates are the risk leverage doesn\'t catch.'],
          ['Leave out non-cash (PIK) interest', 'Fine for a cash interest test, as long as PIK debt is capped elsewhere.'],
          ['Leave growth capex out of fixed charge cover', 'Allow only maintenance capex in the test, with a separate cap on total capex.'],
        ],
      },
      maths: [
        { title: 'Interest cover', expr: 'ICR = EBITDA ÷ Net interest' },
        { title: 'Fixed charge cover', expr: 'FCCR = (EBITDA − Capex − Cash taxes) ÷ (Interest + Scheduled repayments)' },
        { title: 'Break-even base rate', expr: 'Max base rate = EBITDA ÷ (Covenant × Debt) − Margin' },
      ],
      hear: ['"Interest cover is now the tightest test, not leverage."', '"The FCCR only springs if availability drops below 10%."'],
      mixup: { title: 'Interest cover vs DSCR', text: 'Interest cover compares earnings with interest only. A [[dscr|DSCR]] compares cash flow with interest **and** principal, so it is the stricter test for amortising loans, projects and assets.' },
      related: ['leverage-ratio', 'hedging-requirement', 'dscr', 'asset-based-lending', 'covenant'],
    },

    {
      id: 'cash-trap',
      term: 'Lock-up and cash trap',
      aliases: ['lock-up', 'cash trap', 'distribution lock-up', 'distribution block', 'distribution test', 'dividend lock-up', 'lock-up ratio'],
      chapter: 'loans-and-lending',
      level: 'Intermediate',
      short: 'A ratio level, set above the default level, below which spare cash can\'t be paid to shareholders and is kept in the deal instead.',
      body: 'In project finance, ship and aircraft loans and securitisations, lenders don\'t want to choose only between "all fine" and "default". So they add a middle band. Usually tested on the [[dscr|DSCR]]:\n\n**Above the lock-up level** (say 1.15x): spare cash can be paid out. **Between default and lock-up** (1.05x–1.15x): cash is **trapped** in a blocked account; it is released if the ratio recovers for two test dates, or used to prepay the loan if it stays trapped too long. **Below the default level**: an [[event-of-default|event of default]].\n\nThe lock-up gives early warning and keeps cash in the deal exactly when it is needed.',
      example: {
        intro: 'A project must pay $10m of debt service a year. Lock-up DSCR: 1.15x. Default DSCR: 1.05x.',
        steps: [
          'Cash available (CFADS) $12m: DSCR = **1.20x**. Above lock-up: the $2m left over goes to shareholders.',
          'CFADS falls to $11m: DSCR = **1.10x**. Lock-up: the $1m left over is trapped.',
          'If the ratio stays below 1.15x for a year, the trapped cash prepays the loan (a cash sweep).',
          'CFADS falls to $10m: DSCR = **1.00x**. Below 1.05x: an event of default.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'cf', label: 'Cash available for debt service', min: 8, max: 16, step: 0.25, value: 12, unit: 'm', dp: 2 },
          { id: 'ds', label: 'Debt service', min: 6, max: 12, step: 0.5, value: 10, unit: 'm', dp: 1 },
          { id: 'lu', label: 'Lock-up level', min: 1.05, max: 1.4, step: 0.05, value: 1.15, unit: 'x', dp: 2 },
          { id: 'df', label: 'Default level', min: 1, max: 1.2, step: 0.05, value: 1.05, unit: 'x', dp: 2 },
        ],
        draw(v) {
          const d = v.cf / v.ds, spare = Math.max(0, v.cf - v.ds);
          const status = d < v.df ? 'Event of default' : d < v.lu ? 'Lock-up: cash trapped' : 'Distribution allowed';
          return {
            stats: [{ label: 'DSCR', value: d.toFixed(2) + 'x' }, { label: 'Status', value: status, key: true }],
            split: { format: (x) => '$' + x.toFixed(2) + 'm', parts: [
              { label: 'Debt service paid', value: Math.min(v.cf, v.ds), tone: 'ink' },
              { label: 'Trapped', value: d < v.lu ? spare : 0, tone: 'red' },
              { label: 'To shareholders', value: d >= v.lu ? spare : 0, tone: 'fill' },
            ] },
            note: v.lu <= v.df ? 'The lock-up level should sit above the default level, or there is no warning band.' : 'Warning band: DSCR between ' + v.df.toFixed(2) + 'x and ' + v.lu.toFixed(2) + 'x.',
          };
        },
      },
      propose: {
        when: 'Whenever shareholders take cash out regularly from an asset or project: project finance, shipping, aircraft and lessor portfolios, real estate, and as the trigger for cash traps in securitisations. Propose it with a [[cash-sweep|cash sweep]] for long lock-ups and a [[reserve-account|reserve account]] to be refilled first.',
        pushback: [
          ['A lower lock-up level, close to the default level', 'Keep a real gap, typically 0.05x–0.15x above the default level, or there is no warning period.'],
          ['Release trapped cash after one good test date', 'Ask for two consecutive test dates above lock-up, with both historic and forecast DSCR passing.'],
          ['Never sweep trapped cash to prepay', 'Agree a sweep only if the lock-up lasts longer than a set period (often 12 months or two to four test dates).'],
        ],
      },
      maths: [
        { title: 'Lock-up test', expr: 'Distribution allowed if DSCR (historic and forecast) ≥ Lock-up level', where: [['DSCR', 'cash available for debt service ÷ debt service over the test period']] },
      ],
      hear: ['"We\'ve been in lock-up for two quarters, so the cash is building up in the account."', '"Lock-up at 1.15x, default at 1.05x."'],
      mixup: { title: 'Cash trap vs cash sweep', text: 'A cash trap **holds** cash in the deal (it can be released later). A [[cash-sweep|cash sweep]] **uses** it to repay debt, permanently.' },
      related: ['dscr', 'project-finance', 'cash-sweep', 'reserve-account', 'trigger'],
    },

    {
      id: 'ltv-covenant',
      term: 'LTV and value maintenance covenants',
      aliases: ['LTV covenant', 'value maintenance covenant', 'value maintenance clause', 'VMC', 'minimum security cover', 'security cover', 'collateral maintenance test', 'asset cover test'],
      chapter: 'loans-and-lending',
      level: 'Intermediate',
      short: 'A test that the loan stays below a set percentage of the appraised value of the assets securing it, with a cure if values fall.',
      body: 'In loans secured on assets whose value moves (ships, aircraft, property, portfolios of investments), lenders test the [[ltv|LTV]] regularly against fresh appraisals. It is written either as a **maximum LTV** (say 75%) or as a **minimum security cover** (value at least 133% of the loan): the same test, since 1 ÷ 75% = 133%.\n\nIf values fall and the test fails, the borrower usually gets around 30 days to **cure**: prepay part of the loan, post cash collateral, or add security over another asset. Only if it can\'t does the breach become an [[event-of-default|event of default]].',
      example: {
        intro: 'A $35m loan on a vessel valued at $50m. Covenant: LTV no higher than 75%.',
        steps: [
          'At closing: LTV = $35m ÷ $50m = **70%**: compliant.',
          'A year later the market falls and the vessel is valued at $40m: LTV = **87.5%**, a breach.',
          'The most the loan can be: 75% × $40m = $30m. Cure: prepay **$5m**, or post $5m of cash collateral, or add another vessel with at least $6.7m of spare value (75% × $6.7m ≈ $5m).',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'l', label: 'Loan', min: 10, max: 60, step: 1, value: 35, unit: 'm' },
          { id: 'v0', label: 'Asset value at closing', min: 20, max: 100, step: 1, value: 50, unit: 'm' },
          { id: 'chg', label: 'Change in value since closing', min: -50, max: 20, step: 5, value: -20, fmt: (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x) + '%' },
          { id: 'max', label: 'Covenant: maximum LTV', min: 50, max: 90, step: 5, value: 75, fmt: (x) => x + '%' },
        ],
        draw(v, F) {
          const val = v.v0 * (1 + v.chg / 100), ltv = v.l / val, cure = Math.max(0, v.l - v.max / 100 * val);
          return {
            stats: [
              { label: 'Asset value now', value: '$' + val.toFixed(1) + 'm' },
              { label: 'LTV now', value: F.pct(ltv) },
              { label: 'Cure needed', value: '$' + cure.toFixed(1) + 'm', key: true },
            ],
            split: { format: (x) => '$' + x.toFixed(1) + 'm', parts: [
              { label: 'Loan allowed', value: Math.min(v.l, v.max / 100 * val), tone: 'ink' },
              { label: 'Cure needed', value: cure, tone: 'red' },
            ] },
            note: cure > 0 ? 'Breach: prepay, post cash or add security within the cure period.' : 'Compliant. Values can fall to $' + (v.l / (v.max / 100)).toFixed(1) + 'm before a breach.',
          };
        },
      },
      propose: {
        when: 'In any loan secured on assets that are valued regularly and can lose value fast: shipping, aviation, real estate, [[nav-facility|NAV facilities]], margin loans. It protects the lender\'s recovery, whatever happens to earnings.',
        pushback: [
          ['Test only once a year', 'Annual testing is common in aviation; shipping is often semi-annual or quarterly. Ask for the right to test at any time at the borrower\'s cost when markets fall.'],
          ['Use the most favourable appraisal', 'Use the average of two or three approved independent appraisers, or the lower of their mean and median.'],
          ['A longer cure period', '30 days is usual for cash cures; up to 60–90 days if the cure is adding security, which takes paperwork.'],
          ['A looser test level', 'Set it with real room to the closing LTV (often 10–15 points), so normal market swings don\'t trigger it.'],
        ],
      },
      maths: [
        { title: 'Loan-to-value and security cover', expr: 'LTV = Loan ÷ Appraised value      Security cover = 1 ÷ LTV' },
        { title: 'Cure amount', expr: 'Cure = Loan − Maximum LTV × Current value' },
      ],
      hear: ['"Security cover is 140%, tested semi-annually."', '"Values dropped and two borrowers are in cure."'],
      mixup: { title: 'Value maintenance vs earnings covenants', text: 'An LTV test protects against the **asset** losing value; leverage and DSCR tests protect against **cash flow** falling. Shipping and aircraft loans usually have both, because a ship can earn well while its value falls, and the other way round.' },
      related: ['ltv', 'shipping-finance', 'aircraft-values', 'tranche-ltv', 'nav-facility', 'security-collateral'],
    },

    {
      id: 'minimum-liquidity-covenant',
      term: 'Minimum liquidity and net worth covenants',
      aliases: ['minimum liquidity', 'minimum liquidity covenant', 'minimum cash', 'liquidity covenant', 'minimum net worth', 'tangible net worth', 'net worth covenant'],
      chapter: 'loans-and-lending',
      level: 'Intermediate',
      short: 'Tests that the borrower always keeps a minimum amount of cash or available liquidity, and sometimes a minimum amount of equity.',
      body: 'When earnings swing a lot, as in shipping, airlines, leasing and real estate, an earnings ratio can be meaningless at the bottom of the cycle. What matters is whether the company survives until things improve. So lenders ask for **minimum liquidity**: free cash, sometimes plus committed undrawn credit lines, at least a set amount, often the higher of a fixed sum, an amount per vessel or aircraft, and a percentage of debt.\n\nA **minimum net worth** (book equity) or maximum gearing (debt ÷ equity) covenant adds a balance-sheet floor: the owners must keep a real stake in the business.',
      example: {
        intro: 'A shipowner with 10 vessels and $500m of debt. Covenant: liquidity at least the higher of $0.75m per vessel and 5% of total debt.',
        steps: [
          'Per vessel: 10 × $0.75m = $7.5m. Percentage of debt: 5% × $500m = $25m. Requirement: **$25m**.',
          'The company holds $30m of free cash: **$5m** of headroom.',
          'Its fixed costs (running costs plus debt service) are $8m a month, so $30m covers almost **4 months** with no revenue at all.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'n', label: 'Number of vessels', min: 2, max: 30, step: 1, value: 10, unit: 'num' },
          { id: 'd', label: 'Total debt', min: 100, max: 1000, step: 50, value: 500, unit: 'm' },
          { id: 'c', label: 'Free cash held', min: 0, max: 80, step: 1, value: 30, unit: 'm' },
          { id: 'fc', label: 'Fixed costs per month', min: 2, max: 20, step: 0.5, value: 8, unit: 'm', dp: 1 },
        ],
        draw(v) {
          const req = Math.max(0.75 * v.n, 0.05 * v.d), head = v.c - req;
          return {
            stats: [
              { label: 'Requirement', value: '$' + req.toFixed(1) + 'm', note: 0.75 * v.n >= 0.05 * v.d ? 'per-vessel amount' : '5% of debt' },
              { label: 'Headroom', value: (head < 0 ? '−$' : '$') + Math.abs(head).toFixed(1) + 'm', key: true },
              { label: 'Months of fixed costs covered', value: (v.c / v.fc).toFixed(1) },
            ],
            note: head >= 0 ? 'Compliant.' : 'Breach: the company must raise cash (sell an asset, inject equity) or ask for a waiver.',
          };
        },
      },
      propose: {
        when: 'For cyclical businesses (shipping, airlines, lessors), holding companies that own assets through subsidiaries, and borrowers whose EBITDA is too volatile for a sensible leverage test. Often proposed together with an [[ltv-covenant|LTV covenant]].',
        pushback: [
          ['Count undrawn credit lines as liquidity', 'Allow committed lines with more than 12 months to run, perhaps capped at half the requirement.'],
          ['Count cash held anywhere in the group', 'Count only cash that is freely available: not pledged, not trapped in a deal, not stuck in a country with currency controls.'],
          ['A lower per-asset amount', 'Scale it with fleet size and age, but keep an overall floor.'],
        ],
      },
      maths: [{ title: 'Liquidity requirement', expr: 'Requirement = max(Fixed amount, Amount per asset × Assets, % × Total debt)' }],
      hear: ['"Minimum liquidity of $0.75m per vessel, tested monthly."', '"They\'re close to the net worth covenant after the impairment."'],
      mixup: { title: 'Liquidity vs net worth', text: 'Liquidity is cash available **now** to pay bills. Net worth is book equity: a company can have a large net worth (valuable ships) and still run out of cash.' },
      related: ['liquidity-risk', 'shipping-finance', 'ltv-covenant', 'lessee-credit', 'covenant'],
    },

    {
      id: 'equity-cure',
      term: 'Equity cure',
      aliases: ['equity cure', 'cure right', 'EBITDA cure', 'debt cure', 'cure amount'],
      chapter: 'loans-and-lending',
      level: 'Intermediate',
      short: 'The right of the shareholders to fix a financial covenant breach by putting new money into the company, within limits set by the lenders.',
      body: 'If a financial covenant is breached, the owners can inject new equity, usually within 15–20 business days of the compliance certificate. The new money is counted either as extra **EBITDA** (an "EBITDA cure") or as a reduction of **net debt** (a "debt cure"), and the covenant is re-tested.\n\nLenders accept cures because a sponsor willing to put in more money is a good sign. But they limit them: a maximum number over the life of the loan (often 4–5), not in consecutive quarters, no more than needed to comply, the cure counts only for the covenant test, and debt cures must actually prepay the loan.',
      example: {
        intro: 'Covenant: net leverage of 4.0x or less. Net debt $200m, EBITDA $45m: leverage 4.44x, a breach.',
        steps: [
          'EBITDA cure: EBITDA needed = $200m ÷ 4.0 = $50m. Inject **$5m**, counted as EBITDA.',
          'Debt cure: net debt allowed = 4.0 × $45m = $180m. Inject **$20m** to cut net debt.',
          'The EBITDA cure is four times cheaper for the sponsor, and since EBITDA is a last-12-months figure, the $5m keeps counting for four quarters. That is why lenders cap it.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'd', label: 'Net debt', min: 100, max: 400, step: 10, value: 200, unit: 'm' },
          { id: 'e', label: 'EBITDA (last 12 months)', min: 20, max: 80, step: 1, value: 45, unit: 'm' },
          { id: 'cov', label: 'Covenant: maximum leverage', min: 2, max: 7, step: 0.25, value: 4, unit: 'x', dp: 2 },
        ],
        draw(v) {
          const lev = v.d / v.e, ec = Math.max(0, v.d / v.cov - v.e), dc = Math.max(0, v.d - v.cov * v.e);
          return {
            stats: [
              { label: 'Leverage', value: lev.toFixed(2) + 'x' },
              { label: 'EBITDA cure needed', value: '$' + ec.toFixed(1) + 'm', key: true },
              { label: 'Debt cure needed', value: '$' + dc.toFixed(1) + 'm' },
            ],
            bars: { height: 170, bars: [{ label: 'EBITDA cure', parts: [{ name: 'Cash needed', value: ec, tone: 'red' }] }, { label: 'Debt cure', parts: [{ name: 'Cash needed', value: dc, tone: 'ink' }] }], y: { format: (x) => '$' + x + 'm' }, tipFormat: (x) => '$' + x.toFixed(1) + 'm', aria: 'Cash needed for each type of cure' },
            note: lev <= v.cov ? 'Compliant: no cure needed.' : 'An EBITDA cure needs about ' + (dc / Math.max(ec, 1e-9)).toFixed(1) + ' times less cash (the covenant multiple).',
          };
        },
      },
      propose: {
        when: 'In sponsor-backed and family-owned company loans. Lenders don\'t usually propose cures themselves; the borrower asks for them, and the banker proposes the limits.',
        pushback: [
          ['EBITDA cures (cheaper for the sponsor)', 'Allow them only for the covenant test, with a cap on the number of cures and none in consecutive quarters.'],
          ['"Overcure" (putting in more than needed)', 'Cap the cure at the amount needed to comply.'],
          ['Debt cures without repaying the loan', 'Require the money to prepay the loan or sit in a blocked account.'],
          ['Unlimited cures', 'Usually 4–5 over the life of the loan, and no more than 2 in any 4 consecutive quarters.'],
        ],
      },
      maths: [
        { title: 'EBITDA cure', expr: 'Cure = Net debt ÷ Covenant − EBITDA' },
        { title: 'Debt cure', expr: 'Cure = Net debt − Covenant × EBITDA', note: 'A debt cure costs the covenant multiple times as much as an EBITDA cure.' },
      ],
      hear: ['"The sponsor will cure."', '"We\'ve used two of the four cure rights already."'],
      mixup: { title: 'Equity cure vs waiver', text: 'A cure fixes the breach with new money, without needing the lenders\' vote. A [[waiver-and-amendment|waiver]] is the lenders agreeing to ignore the breach, usually for a fee.' },
      related: ['covenant', 'covenant-headroom', 'private-equity', 'leveraged-finance', 'waiver-and-amendment'],
    },

    /* ---------------- Negative covenants ---------------- */
    {
      id: 'negative-pledge',
      term: 'Negative pledge and pari passu',
      aliases: ['negative pledge', 'pari passu clause', 'pari passu', 'permitted security', 'permitted liens'],
      chapter: 'loans-and-lending',
      level: 'Beginner',
      short: 'The borrower\'s promise not to give security over its assets to other lenders, and that the loan will rank at least equally with its other unsecured debt.',
      body: 'An unsecured lender\'s big fear is that the borrower later gives its best assets as security to a new lender, who then gets paid first in a default. The **negative pledge** forbids that, apart from listed exceptions ("permitted security"). The **pari passu** clause adds that the loan will rank at least equally with the borrower\'s other unsecured, unsubordinated debt.\n\nIt is the core protection in investment-grade loans and bonds. In secured deals it also stops security being given to anyone outside the agreed package.',
      example: {
        intro: 'A company has $400m of unsecured debt. In a default, its assets would sell for $300m.',
        steps: [
          'Today: unsecured lenders would recover $300m ÷ $400m = **75%**.',
          'It borrows $100m more, unsecured: everyone shares $300m ÷ $500m = **60%**.',
          'If instead the new lender takes security over assets that would sell for $120m, it is repaid its $100m in full. The other $200m is shared by the $400m of unsecured debt: **50%**.',
          'The negative pledge stops step 3 unless the existing lenders agree.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'Without a negative pledge', 'With a negative pledge'],
        rows: [
          ['New secured loan', 'Allowed: the new lender gets first claim on the assets it chooses.', 'Not allowed, except within the permitted security baskets.'],
          ['Existing lenders in a default', 'Paid only from what is left after the secured lender.', 'Share equally with other unsecured creditors.'],
          ['Usual exceptions', '–', 'Security existing at signing, liens arising by law, cash pooling and netting, security for new asset purchases, and a small general basket.'],
          ['Where it\'s used', '–', 'Almost every corporate loan and bond.'],
        ],
      },
      propose: {
        when: 'In every unsecured loan and bond, and in secured deals to keep the security package exclusive. The banker\'s work is in the exceptions: each one is a door for another creditor.',
        pushback: [
          ['A large general basket for security', 'Allow a capped basket: often the greater of a fixed amount and a small percentage (e.g. 5–10%) of total assets.'],
          ['Freedom to finance new assets with secured debt', 'Allow security over newly bought assets that secures only the debt used to buy them ("purchase-money" security), capped.'],
          ['Security arising in the ordinary course of business', 'Accept liens arising by law, retention of title by suppliers, and bank netting arrangements.'],
        ],
      },
      hear: ['"The negative pledge has a 10% of total assets basket."', '"We rank pari passu with the bonds."'],
      mixup: { title: 'Negative pledge vs security', text: 'A negative pledge is a promise **not to give** security to others; it doesn\'t give the lender any security itself. If the borrower breaks it, the lender has a claim for breach, but the new secured lender usually keeps its security.' },
      related: ['covenant', 'security-collateral', 'seniority', 'investment-grade', 'recovery-rate'],
    },

    {
      id: 'debt-baskets',
      term: 'Permitted debt and baskets',
      aliases: ['basket', 'baskets', 'permitted debt', 'permitted indebtedness', 'debt basket', 'ratio debt', 'grower basket', 'incurrence test'],
      chapter: 'loans-and-lending',
      level: 'Advanced',
      short: 'The listed exceptions that let a borrower take on more debt: fixed amounts, amounts that grow with earnings, and any amount that keeps a ratio inside a test.',
      body: 'Loan agreements and bonds don\'t usually ban all new borrowing. They forbid it, then allow specific **baskets**: a **general basket** (a fixed amount for anything); a **grower basket** (the greater of a fixed amount and a percentage of EBITDA or total assets, so it grows as the company does); purpose baskets (leases, local working-capital lines, acquired debt); and **ratio debt**: any amount, as long as leverage or interest cover **after** the new debt ("pro forma") stays inside an **incurrence test**.\n\nEvery basket is capacity for a new creditor who may rank alongside or ahead of you. Bankers size baskets to the borrower\'s realistic needs, and watch the details: whether basket debt can be secured, and whether it can be moved between baskets.',
      example: {
        intro: 'EBITDA $80m, net debt $280m (3.5x). Grower basket: the greater of $20m and 25% of EBITDA. Ratio debt: allowed if pro forma net leverage stays at 4.0x or less.',
        steps: [
          'Grower basket: the greater of $20m and 25% × $80m = $20m: **$20m**.',
          'Ratio debt: 4.0 × $80m = $320m allowed, minus $280m existing = **$40m**.',
          'Total new debt possible: about **$60m**.',
          'If EBITDA grows to $100m: grower $25m and ratio debt $400m − $280m = $120m: **$145m**. Capacity grows faster than earnings.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'e', label: 'EBITDA', min: 40, max: 150, step: 5, value: 80, unit: 'm' },
          { id: 'd', label: 'Existing net debt', min: 100, max: 500, step: 10, value: 280, unit: 'm' },
          { id: 't', label: 'Ratio debt test (maximum pro forma leverage)', min: 2.5, max: 6, step: 0.25, value: 4, unit: 'x', dp: 2 },
          { id: 'g', label: 'Grower basket (% of EBITDA)', min: 0, max: 50, step: 5, value: 25, fmt: (x) => x + '% (floor $20m)' },
        ],
        draw(v) {
          const grow = Math.max(20, v.e * v.g / 100), ratio = Math.max(0, v.t * v.e - v.d);
          return {
            stats: [
              { label: 'Grower basket', value: '$' + grow.toFixed(0) + 'm' },
              { label: 'Ratio debt', value: '$' + ratio.toFixed(0) + 'm' },
              { label: 'Total new debt possible', value: '$' + (grow + ratio).toFixed(0) + 'm', key: true },
            ],
            bars: { height: 170, bars: [{ label: 'New debt capacity', parts: [{ name: 'Grower basket', value: grow, tone: 'grey' }, { name: 'Ratio debt', value: ratio, tone: 'red' }] }], y: { format: (x) => '$' + x + 'm' }, tipFormat: (x) => '$' + x.toFixed(0) + 'm', aria: 'New debt the borrower can take on' },
            note: 'Leverage if all of it is used: ' + ((v.d + grow + ratio) / v.e).toFixed(2) + 'x.',
          };
        },
      },
      propose: {
        when: 'In every leveraged loan and high-yield bond, and especially in [[covenant-lite|covenant-lite]] deals, where incurrence tests and baskets are the main protection left.',
        pushback: [
          ['A bigger general basket', 'Link it to EBITDA (a grower basket) rather than a large fixed amount, so it shrinks if earnings fall.'],
          ['Ratio debt secured on the same assets', 'Allow it unsecured or junior, or set a tighter leverage test for secured ratio debt.'],
          ['Moving debt between baskets ("reclassification")', 'Limit it, so the same capacity can\'t be used twice.'],
          ['Count expected cost savings in pro forma EBITDA', 'Cap them and require them to be achievable within 12–18 months.'],
        ],
      },
      maths: [
        { title: 'Grower basket', expr: 'Basket = max(Fixed amount, % × EBITDA)' },
        { title: 'Ratio debt capacity', expr: 'Capacity = Test level × Pro forma EBITDA − Existing net debt' },
      ],
      hear: ['"There\'s $150m of debt capacity across the baskets."', '"The general basket is the greater of $25m and 30% of EBITDA."'],
      mixup: { title: 'Incurrence test vs maintenance covenant', text: 'An incurrence test is checked only when the borrower **does** something (borrows, pays a dividend). A maintenance covenant is checked every quarter, whatever happens. See [[covenant-lite|covenant-lite]].' },
      related: ['covenant', 'covenant-lite', 'high-yield', 'leveraged-finance', 'restricted-payments'],
    },

    {
      id: 'restricted-payments',
      term: 'Restricted payments',
      aliases: ['restricted payments', 'RP covenant', 'dividend restriction', 'leakage', 'builder basket', 'available amount', 'permitted payments'],
      chapter: 'loans-and-lending',
      level: 'Intermediate',
      short: 'Limits on cash leaving the borrowing group to its owners or junior creditors: dividends, share buybacks, shareholder loan repayments.',
      body: 'The cash that services the lenders\' debt should stay inside the group they lend to. So "restricted payments" (dividends, [[buyback|buybacks]], repaying shareholder loans, paying junior or holding-company debt) are banned unless they fit an exception:\n\n- a small **general basket**;\n- a **builder basket** (also called "available amount") that grows over time, typically 50% of cumulative net income since closing, with 100% of losses deducted, or retained excess cash flow;\n- payments allowed only while leverage is below a set level and no default is continuing.\n\nThe point is to let owners share in success, but only out of earnings actually made, and not when the credit is weak.',
      example: {
        intro: 'Net income: $20m in year 1, $30m in year 2, a $10m loss in year 3. Builder basket: 50% of cumulative net income. General basket: $5m.',
        steps: [
          'Cumulative net income: $20m + $30m − $10m = $40m.',
          'Builder basket: 50% × $40m = **$20m**.',
          'With the general basket: up to **$25m** of dividends over the three years, but only while leverage is at or below 3.0x and there is no default.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'y1', label: 'Net income, year 1', min: -30, max: 50, step: 5, value: 20, fmt: (x) => (x < 0 ? '−$' : '$') + Math.abs(x) + 'm' },
          { id: 'y2', label: 'Net income, year 2', min: -30, max: 50, step: 5, value: 30, fmt: (x) => (x < 0 ? '−$' : '$') + Math.abs(x) + 'm' },
          { id: 'y3', label: 'Net income, year 3', min: -30, max: 50, step: 5, value: -10, fmt: (x) => (x < 0 ? '−$' : '$') + Math.abs(x) + 'm' },
          { id: 'b', label: 'Builder basket share', min: 25, max: 100, step: 25, value: 50, fmt: (x) => x + '% of net income' },
        ],
        draw(v) {
          const cni = v.y1 + v.y2 + v.y3, build = Math.max(0, cni * v.b / 100);
          return {
            stats: [
              { label: 'Cumulative net income', value: (cni < 0 ? '−$' : '$') + Math.abs(cni) + 'm' },
              { label: 'Builder basket', value: '$' + build.toFixed(1) + 'm' },
              { label: 'Dividends allowed (plus $5m general basket)', value: '$' + (build + 5).toFixed(1) + 'm', key: true },
            ],
            note: 'Losses reduce the basket in full; the basket can\'t go below zero.',
          };
        },
      },
      propose: {
        when: 'In all leveraged financings, holding-company structures and project finance (where it works through the [[cash-trap|lock-up]]). Propose it together with [[debt-baskets|debt baskets]], since both control what leaves the lenders\' reach.',
        pushback: [
          ['Unlimited dividends below a leverage level', 'Accept a leverage-based permission, set well below closing leverage (e.g. 1.0x lower).'],
          ['A large starting amount in the builder basket', 'Keep the opening amount small and the build-up at 50% of net income.'],
          ['Payments to the holding company for its costs', 'Allow taxes, audit and admin costs, capped per year.'],
          ['Investments in unrestricted subsidiaries', 'Cap them tightly: assets moved there are outside the lenders\' covenants and security.'],
        ],
      },
      maths: [{ title: 'Builder basket', expr: 'Basket = 50% × Cumulative net income since closing (losses count 100%) + Equity raised' }],
      hear: ['"The builder basket has about $40m of capacity."', '"Lenders are worried about leakage to the parent."'],
      mixup: { title: 'Restricted payments vs restricted subsidiaries', text: 'Restricted payments are **cash going out**. Restricted subsidiaries are the **companies inside** the covenants; "unrestricted" ones sit outside them, which is why moving assets there is a known way to escape lenders.' },
      related: ['debt-baskets', 'dividend', 'covenant', 'holdco-pik', 'private-equity'],
    },

    {
      id: 'cash-sweep',
      term: 'Cash sweep',
      aliases: ['cash sweep', 'excess cash flow sweep', 'ECF sweep', 'excess cash flow', 'turbo amortisation', 'turbo'],
      chapter: 'loans-and-lending',
      level: 'Intermediate',
      short: 'A rule that part (or all) of the borrower\'s spare cash each year must be used to repay the loan early.',
      body: '**Excess cash flow** is what is left after operating costs, capex, taxes, interest and scheduled repayments. A **cash sweep** sends a share of it to prepay the loan every year, on top of the normal schedule. In leveraged loans the share steps down as leverage falls: for example 50% above 3.5x, 25% above 2.5x, then nothing.\n\nIn project finance, ship and aircraft deals and securitisations, a sweep (sometimes 100%, called a **turbo**) is often switched on by a trigger: a low DSCR, a long [[cash-trap|lock-up]], or a value test. It cuts the balloon left at maturity, which is where asset value risk sits.',
      example: {
        intro: 'A $200m loan at 7%. EBITDA $50m, capex $10m, tax $5m, scheduled repayment $10m a year. Sweep: 50% of excess cash flow.',
        steps: [
          'Interest: 7% × $200m = $14m.',
          'Excess cash flow: $50m − $10m − $5m − $14m − $10m = **$11m**.',
          'Sweep: 50% × $11m = **$5.5m** of extra repayment, so the loan falls by $15.5m in year 1, not $10m.',
          'Less debt means less interest next year, so excess cash flow grows: the sweep speeds up over time.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'Teaching model: EBITDA grows each year; capex $10m and tax $5m a year; 7% interest; $10m scheduled repayment.',
        inputs: [
          { id: 's', label: 'Sweep share', min: 0, max: 100, step: 25, value: 50, fmt: (x) => x + '% of excess cash' },
          { id: 'g', label: 'EBITDA growth', min: -5, max: 10, step: 1, value: 3, fmt: (x) => (x < 0 ? '−' : '') + Math.abs(x) + '% a year' },
        ],
        draw(v) {
          const run = (share) => {
            let d = 200, e = 50; const pts = [[0, d]];
            for (let y = 1; y <= 7; y++) {
              const int = 0.07 * d, sched = Math.min(d, 10), ecf = Math.max(0, e - 10 - 5 - int - sched);
              d = Math.max(0, d - sched - Math.min(d - sched, ecf * share));
              pts.push([y, d]); e *= 1 + v.g / 100;
            }
            return pts;
          };
          const w = run(v.s / 100), n = run(0);
          return {
            stats: [
              { label: 'Debt after 7 years, with sweep', value: '$' + w[7][1].toFixed(0) + 'm', key: true },
              { label: 'Without sweep', value: '$' + n[7][1].toFixed(0) + 'm' },
            ],
            line: {
              height: 220,
              series: [
                { name: 'No sweep', label: 'No sweep', points: n, tone: 'grey', dash: true },
                { name: 'With sweep', label: 'Sweep', points: w, tone: 'red' },
              ],
              x: { min: 0, max: 7, format: yr, tipFormat: (x) => 'Year ' + x, label: 'Year' },
              y: { min: 0, max: 220, format: (x) => '$' + x + 'm' }, tipFormat: (x) => '$' + x.toFixed(1) + 'm', aria: 'Loan balance with and without a cash sweep',
            },
          };
        },
      },
      propose: {
        when: 'In term loans to leveraged companies, project finance, and asset loans with a large balloon at maturity (ships, aircraft, real estate). Propose a stepped sweep for corporates, a trigger-based or full sweep for assets.',
        pushback: [
          ['A lower sweep share', 'Agree step-downs linked to leverage: 50% → 25% → 0% as the company deleverages.'],
          ['Deduct voluntary prepayments and acquisition spending', 'Deduct voluntary prepayments; cap the deduction for acquisitions.'],
          ['A minimum amount before any sweep', 'A small threshold is fine, to avoid tiny prepayments.'],
        ],
      },
      maths: [
        { title: 'Excess cash flow', expr: 'ECF = EBITDA − Capex − Cash taxes − Cash interest − Scheduled repayments − Increase in working capital' },
        { title: 'Sweep', expr: 'Prepayment = ECF × Sweep %' },
      ],
      hear: ['"The ECF sweep steps down to 25% below 3.5x."', '"After the trigger, the deal goes into full turbo."'],
      mixup: { title: 'Cash sweep vs amortisation', text: 'Amortisation is the **fixed** repayment schedule agreed at the start. A sweep is **variable**: it depends on how much spare cash the business actually makes.' },
      related: ['term-loan', 'leveraged-finance', 'cash-trap', 'amortisation', 'project-finance'],
    },

    {
      id: 'change-of-control',
      term: 'Change of control',
      aliases: ['change of control', 'CoC', 'change-of-control clause', 'portability', 'put at 101', 'change of control put'],
      chapter: 'loans-and-lending',
      level: 'Beginner',
      short: 'A clause that lets lenders get their money back if the borrower\'s owner changes.',
      body: 'Lenders lend to a business **and** to the people who own it: a sponsor\'s track record, a parent\'s support. If control changes (the company is sold, a new investor takes a majority), they want the right to leave. In loans, a change of control usually triggers **mandatory prepayment** (each lender can demand repayment) or an event of default. In bonds, holders can sell their bonds back to the issuer at **101%** of face value.\n\n**Portability** is the borrower\'s counter-request: the debt stays in place after a sale if conditions are met, such as leverage below a set level or a buyer from an approved list.',
      example: {
        intro: 'A company has a $300m bond trading at 92 (92% of face value). A weaker buyer agrees to acquire the company.',
        steps: [
          'Without protection, bondholders could only sell in the market at 92: **$276m**.',
          'With a change of control put at 101, they can sell back to the issuer at **$303m**.',
          'The clause is worth **$27m** to them, and it makes the buyer refinance the bonds or pay to keep them.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'Loan', 'High-yield bond', 'With portability'],
        rows: [
          ['What triggers it', 'Someone other than the sponsor (or parent) gains control, usually over 50% of votes or the right to appoint the board.', 'A change of control, often only if a rating downgrade follows.', 'A change of control that fails the agreed conditions.'],
          ['What lenders get', 'Each lender can demand repayment at par within 30–60 days.', 'Holders can sell bonds back to the issuer at 101%.', 'Nothing if conditions are met: the debt stays in place.'],
          ['Usual conditions', '–', '–', 'Leverage at or below a set level; a buyer of a minimum size or on an approved list; usually allowed once.'],
        ],
      },
      propose: {
        when: 'In virtually every loan and bond. It matters most for sponsor-owned and family-owned companies, where a sale is likely during the life of the debt.',
        pushback: [
          ['Portability', 'Allow it once, if pro forma leverage is at or below the closing level and the buyer meets a size or reputation test.'],
          ['A higher threshold for "control"', 'Usually more than 50% of votes, or the power to appoint the majority of the board.'],
          ['Make it a prepayment right, not an event of default', 'Fine: individual lenders choose whether to be repaid, and others can stay in.'],
        ],
      },
      hear: ['"The bonds have a change of control put at 101."', '"The sponsor wants portability so the next buyer can keep the debt."'],
      mixup: { title: 'Change of control vs assignment', text: 'Change of control is about who owns the **borrower**. Assignment and transfer clauses are about who owns the **loan**: lenders selling their share to others.' },
      related: ['covenant', 'high-yield', 'm-and-a-sale-process', 'private-equity', 'bond'],
    },

    /* ---------------- Defaults, voting and documents ---------------- */
    {
      id: 'event-of-default',
      term: 'Events of default',
      aliases: ['event of default', 'events of default', 'EoD', 'acceleration', 'cross-default', 'cross-acceleration', 'grace period', 'default interest'],
      chapter: 'loans-and-lending',
      level: 'Beginner',
      short: 'The listed events that let lenders end a loan early, demand immediate repayment and enforce their security.',
      body: 'The usual list: **non-payment** (with a few business days\' grace for technical errors); breach of a **financial covenant**; breach of other obligations (with 15–30 days to fix it); a statement in the agreement turning out to be untrue; **cross-default** (a default on other debt above a threshold); insolvency or insolvency proceedings; the agreement becoming unlawful; sometimes a [[material-adverse-change|material adverse change]], a qualified audit report or a [[change-of-control|change of control]].\n\nOnce an event of default is "continuing", the majority lenders (through the [[facility-agent|agent]]) can **accelerate**: cancel commitments, declare all debt due at once, and enforce security. In practice they rarely do it straight away: the default gives them leverage to renegotiate (a waiver, a standstill, tighter terms) while the business still has value.',
      example: {
        intro: 'A $300m loan. The borrower misses a $5m interest payment. A subsidiary also misses a $12m payment on another loan. Cross-default threshold: $10m.',
        steps: [
          'The interest is not paid within the 3-business-day grace period: an **event of default**. Default interest (usually an extra 1–2% a year) runs on the overdue amount.',
          'The subsidiary\'s $12m default is above the $10m threshold: a **cross-default** too.',
          'Majority lenders can now accelerate the full **$300m**. Usually they first send a "reservation of rights" letter and start negotiating.',
        ],
      },
      visual: {
        kind: 'flow',
        steps: [
          { title: 'Trigger', text: 'Something on the list happens: a missed payment, a covenant breach, insolvency, a default on other debt above the threshold.', who: 'Borrower, agent', time: 'Day 0' },
          { title: 'Grace or remedy period', text: 'Short for payment (often 3–5 business days, for administrative errors); longer for other breaches that can be fixed (often 15–30 days).', who: 'Borrower', time: 'Days 1–30' },
          { title: 'Event of default continuing', text: 'Not fixed in time. Lenders can now act, but don\'t have to.', who: 'Agent, lenders', docs: 'Default notice' },
          { title: 'Lenders choose', text: 'Waive it (often for a fee), reserve their rights while negotiating, agree a standstill, or accelerate.', who: 'Majority lenders', docs: 'Waiver, reservation of rights letter, standstill agreement' },
          { title: 'Acceleration and enforcement', text: 'All debt becomes due at once; the security agent enforces: takes control of accounts, sells shares or assets.', who: 'Agent, security agent', docs: 'Acceleration notice, enforcement' },
        ],
      },
      propose: {
        when: 'Every loan and bond has them. The banker\'s work is in the details: grace periods, thresholds and what counts as "material".',
        pushback: [
          ['Long grace periods', 'Keep payment grace short (3–5 business days, for administrative errors only); allow 15–30 days for breaches that can be fixed.'],
          ['Cross-acceleration instead of cross-default', 'Common in bonds and investment-grade loans; leveraged and asset loans usually keep cross-default, with a threshold.'],
          ['A high cross-default threshold', 'Size it to the company: big enough to ignore small disputes, small enough to catch real trouble.'],
          ['No material adverse change event of default', 'Often accepted for strong borrowers; keep it for less proven credits.'],
        ],
      },
      maths: [{ title: 'Default interest', expr: 'Default interest = Overdue amount × (Normal rate + Default margin) × Days overdue ÷ 360' }],
      hear: ['"We\'re sending a reservation of rights letter."', '"There\'s a cross-default to the bonds above $25m."'],
      mixup: { title: 'Default vs event of default', text: 'In many agreements a "**default**" is an event that will become an event of default once the grace period ends or notice is given. An **event of default** is the real thing: the one that lets lenders accelerate.' },
      related: ['covenant', 'waiver-and-amendment', 'material-adverse-change', 'facility-agent', 'restructuring', 'intercreditor-agreement'],
    },

    {
      id: 'material-adverse-change',
      term: 'Material adverse change (MAC)',
      aliases: ['material adverse change', 'MAC', 'MAC clause', 'material adverse effect', 'MAE'],
      chapter: 'loans-and-lending',
      level: 'Intermediate',
      short: 'A catch-all protection for lenders: if something seriously damages the borrower\'s business or its ability to pay, they can refuse new money or, in some deals, call a default.',
      body: 'A MAC clause appears in up to three places: (1) a **statement** the borrower repeats at every drawing ("no material adverse change has occurred"); (2) a **condition to drawing**, so lenders can refuse to fund a new loan or a revolver drawing; (3) sometimes an **event of default**.\n\nCourts set a high bar for proving a MAC, and a lender that refuses to fund wrongly is itself in breach. So lenders rarely rely on a MAC alone; it works mostly as leverage in negotiations. In acquisition financing, buyers insist on **certain funds**: during the acquisition period, lenders can\'t refuse to fund for a MAC.',
      example: {
        intro: 'A borrower with an undrawn $100m revolver has a fire at its main plant. It wants to draw $40m.',
        steps: [
          'Each drawing request repeats the borrower\'s statements, including "no material adverse change".',
          'The lenders could argue a MAC has occurred and refuse to fund.',
          'If a court later disagrees, the lenders have broken their commitment to lend: a real risk for them.',
          'In practice they agree the drawing in exchange for more reporting, or a tighter covenant, while insurance claims are settled.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'Statement at drawing', 'Condition to drawing', 'Event of default'],
        rows: [
          ['What it lets lenders do', 'Treat the drawing request as untrue', 'Refuse to fund', 'Accelerate existing debt'],
          ['How common', 'Very common', 'Common in revolvers; not during an acquisition\'s "certain funds" period', 'Less common, mostly for weaker borrowers'],
          ['How strong in practice', 'Hard to prove', 'Used cautiously', 'Rarely used alone'],
        ],
      },
      propose: {
        when: 'In corporate loans and revolvers, especially to less proven borrowers. Not during the certain-funds period of an acquisition financing.',
        pushback: [
          ['Remove MAC entirely', 'Keep it at least as a condition for new revolver drawings.'],
          ['Limit it to the borrower\'s ability to pay', 'A common compromise for good credits (dropping "business, assets or prospects").'],
          ['Exclude general market or economic events', 'Accept: the clause should be about this borrower, not the whole economy.'],
        ],
      },
      hear: ['"Is there a MAC drawstop on the revolver?"', '"It\'s certain funds: no MAC condition."'],
      mixup: { title: 'MAC in a loan vs MAC in an acquisition', text: 'The **acquisition agreement** may have its own MAC (letting the buyer walk away from the purchase). The **loan** MAC is about the borrower\'s ability to pay. Buyers want the two to match, so the bank can\'t refuse to fund a deal the buyer must complete.' },
      related: ['event-of-default', 'conditions-precedent', 'revolving-credit-facility', 'signing-and-closing', 'covenant'],
    },

    {
      id: 'waiver-and-amendment',
      term: 'Waivers, amendments and lender votes',
      aliases: ['waiver', 'waivers', 'amendment', 'amendments', 'consent request', 'majority lenders', 'required lenders', 'all-lender matters', 'sacred rights', 'consent fee', 'amendment fee'],
      chapter: 'loans-and-lending',
      level: 'Intermediate',
      short: 'How lenders agree to change a loan or forgive a breach: who has to vote yes, and what the borrower usually pays for it.',
      body: 'A loan agreement can only be changed, or a breach forgiven (**waived**), if enough lenders agree. **Majority lenders** decide most things: commonly 66⅔% of commitments in European deals and more than 50% ("required lenders") in US deals. **All-lender** or "affected lender" matters, often called sacred rights, protect each lender\'s money: amount, interest, fees, maturity, currency, and releasing all the security or guarantees. Some deals have a super-majority (e.g. 85–90%) for security releases.\n\nBorrowers usually pay a **consent fee** (for example 10–25 bp on the commitments of the lenders who agree), and may accept a higher margin or tighter terms.',
      example: {
        intro: 'A $500m syndicated loan with 12 lenders. The borrower breaches its leverage covenant and asks for a waiver. Majority lenders: 66⅔%.',
        steps: [
          'Votes needed: 66⅔% × $500m = **$333.3m**.',
          'Five lenders holding $350m agree: the waiver passes, and it binds all 12 lenders.',
          'Consent fee of 15 bp on the $350m that agreed: **$525,000**.',
          'Extending the maturity is an affected-lender matter: a lender with $20m that says no keeps its original maturity.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'y', label: 'Lenders voting yes (share of commitments)', min: 0, max: 100, step: 5, value: 70, fmt: (x) => x + '%' },
          { id: 't', label: 'Type of decision', min: 1, max: 4, step: 1, value: 2, fmt: (x) => ['Simple majority (> 50%)', 'Majority lenders (66⅔%)', 'Super-majority (85%)', 'All lenders (100%)'][x - 1] },
        ],
        draw(v) {
          const need = [50.0001, 66.6667, 85, 100][v.t - 1], pass = v.y >= need - 1e-6;
          return {
            stats: [{ label: 'Votes needed', value: ['> 50%', '66⅔%', '85%', '100%'][v.t - 1] }, { label: 'Result', value: pass ? 'Passes' : 'Fails', key: true }],
            split: { format: (x) => x + '%', parts: [{ label: 'Yes', value: v.y, tone: 'ink' }, { label: 'No or no reply', value: 100 - v.y, tone: 'fill' }] },
            note: pass ? 'Binding on every lender in the facility.' : 'Short by ' + (Math.ceil(need) - v.y) + ' percentage points.',
          };
        },
      },
      propose: {
        when: 'Voting rules are set in the documents at the start. Bankers propose them with the deal\'s future in mind: syndicated loans need workable thresholds, so a small lender can\'t block a sensible fix.',
        pushback: [
          ['A lower majority threshold', 'More than 50% is US practice; 66⅔% is common in Europe. Lenders resist going lower.'],
          ['"Snooze you lose": lenders who don\'t reply aren\'t counted', 'Accept for routine requests, with a 10–15 business day deadline.'],
          ['"Yank the bank": replace a lender who blocks', 'Accept for all-lender votes that most lenders support, with the blocking lender repaid at par.'],
        ],
      },
      maths: [
        { title: 'Does it pass?', expr: 'Passes if Σ yes commitments ≥ Threshold × Total commitments' },
        { title: 'Consent fee', expr: 'Fee = Fee rate × Commitments of consenting lenders' },
      ],
      hear: ['"We need majority lenders for the covenant reset."', '"Extending the maturity is a sacred right."'],
      mixup: { title: 'Waiver vs amendment', text: 'A **waiver** forgives one specific breach or event, once. An **amendment** changes the agreement for the future (a new covenant level, a new maturity).' },
      related: ['covenant', 'syndication', 'facility-agent', 'event-of-default', 'equity-cure', 'restructuring'],
    },

    /* ---------------- Structural protections ---------------- */
    {
      id: 'reserve-account',
      term: 'Reserve accounts (DSRA and others)',
      aliases: ['reserve account', 'reserve accounts', 'DSRA', 'debt service reserve account', 'debt service reserve', 'maintenance reserve account', 'MRA', 'cash reserve'],
      chapter: 'loans-and-lending',
      level: 'Intermediate',
      short: 'Cash set aside in an account pledged to the lenders, ready to cover a specific shortfall such as a few months of debt service.',
      body: 'The **debt service reserve account** (DSRA) holds the next few months of principal and interest, usually 6 months, sometimes 3 to 12. If cash falls short, the reserve pays the lenders; it must then be refilled before any money goes to shareholders. Other reserves cover major maintenance (projects, aircraft, ships), liquidity gaps in securitisations, or specific risks such as a lease expiring.\n\nIt can be funded at closing (from the loan or equity), built up from cash flow, or replaced by a [[letter-of-credit|letter of credit]] or guarantee from a highly rated bank, which is often cheaper.',
      example: {
        intro: 'A loan has debt service of $5m a quarter. The lenders ask for a 6-month DSRA. The loan costs 6% and cash in the account earns 4%.',
        steps: [
          'DSRA size: 2 quarters × $5m = **$10m**.',
          'Funded with borrowed money, it costs 6% but earns 4%: a net cost of 2% × $10m = **$200,000 a year**.',
          'A letter of credit from a highly rated bank for 1.5% a year: **$150,000 a year**, and no cash tied up.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'q', label: 'Debt service per quarter', min: 1, max: 20, step: 0.5, value: 5, unit: 'm', dp: 1 },
          { id: 'm', label: 'Months covered', min: 3, max: 12, step: 3, value: 6, unit: 'months' },
          { id: 'r', label: 'Cost of the money that funds it', min: 3, max: 10, step: 0.25, value: 6, unit: 'pct', dp: 2 },
          { id: 'lc', label: 'Letter of credit fee', min: 0.5, max: 3, step: 0.25, value: 1.5, unit: 'pct', dp: 2 },
        ],
        draw(v) {
          const size = v.q * v.m / 3, cash = size * Math.max(0, v.r - 4) / 100, lc = size * v.lc / 100;
          return {
            stats: [
              { label: 'DSRA size', value: '$' + size.toFixed(1) + 'm', key: true },
              { label: 'Yearly cost if funded in cash (earning 4%)', value: '$' + (cash * 1000).toFixed(0) + 'k' },
              { label: 'Yearly cost with a letter of credit', value: '$' + (lc * 1000).toFixed(0) + 'k' },
            ],
            note: 'A cash reserve pays the lenders instantly; a letter of credit depends on the issuing bank staying highly rated.',
          };
        },
      },
      propose: {
        when: 'Wherever cash flow can be lumpy or interrupted: project finance, ship and aircraft loans, lessor portfolios, securitisations (as a liquidity reserve). Propose it together with a [[cash-trap|lock-up]] that applies until the reserve is full.',
        pushback: [
          ['A smaller reserve (3 months)', 'Fine for very stable, contracted cash flows; 6 months is the norm elsewhere.'],
          ['Fund it over time instead of at closing', 'Accept if distributions are locked up until it is full.'],
          ['Replace it with a letter of credit or guarantee', 'Accept if the provider is highly rated (e.g. A− or better) and the lenders can draw the full amount if it isn\'t renewed.'],
        ],
      },
      maths: [
        { title: 'Reserve size', expr: 'DSRA = Debt service due in the next N months' },
        { title: 'Cost of carrying it', expr: 'Net cost = DSRA × (Funding rate − Deposit rate)' },
      ],
      hear: ['"The DSRA is funded at financial close with a six-month balance."', '"We\'ll accept a DSRA letter of credit from an A-rated bank."'],
      mixup: { title: 'Reserve account vs liquidity facility', text: 'A reserve account is **cash already set aside**. A [[liquidity-facility|liquidity facility]] is a bank\'s **promise to lend** if needed. The facility costs less to hold, but depends on the bank.' },
      related: ['dscr', 'project-finance', 'liquidity-facility', 'cash-trap', 'letter-of-credit', 'maintenance-reserves'],
    },

    {
      id: 'guarantee',
      term: 'Guarantees and credit support',
      aliases: ['guarantee', 'guarantees', 'parent guarantee', 'upstream guarantee', 'guarantor coverage', 'guarantor coverage test', 'completion guarantee', 'keepwell', 'comfort letter', 'credit support'],
      chapter: 'loans-and-lending',
      level: 'Intermediate',
      short: 'A promise by a company other than the borrower to pay if the borrower doesn\'t, and the weaker forms of support between them.',
      body: 'Types bankers use: a **parent guarantee** (a parent stands behind its subsidiary\'s loan); **upstream and cross-stream guarantees** (operating subsidiaries guarantee the holding company\'s debt, so the lenders have direct claims on the companies that own the assets and earn the cash); a **completion guarantee** (a sponsor covers a project\'s debt until it is built and performing); and weaker letters of support (a **keepwell** or **comfort letter**), which are often not a legal promise to pay.\n\nIn groups with many subsidiaries, lenders set a **guarantor coverage test**: the guarantors must together account for, say, 80% of group EBITDA and assets.',
      example: {
        intro: 'Group EBITDA $100m, earned by five subsidiaries: A $45m, B $25m, C $15m, D $10m, E $5m. Guarantor coverage test: 80% of EBITDA.',
        steps: [
          'A, B and C guarantee: $85m ÷ $100m = **85%**: the test passes.',
          'The group sells A. Group EBITDA is now $55m, and B and C give $40m ÷ $55m = **73%**: the test fails.',
          'D must become a guarantor: ($40m + $10m) ÷ $55m = **91%**.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'Parent guarantee', 'Upstream guarantee', 'Completion guarantee', 'Comfort letter'],
        rows: [
          ['Who gives it', 'The parent company', 'Operating subsidiaries', 'The project\'s sponsor', 'The parent'],
          ['What it covers', 'The subsidiary\'s debt', 'The holding company\'s debt', 'The debt until the project passes a completion test', 'A statement of support, usually not a promise to pay'],
          ['Why lenders want it', 'Brings the parent\'s strength behind a weaker borrower', 'Direct claims on the companies with the assets and cash', 'Covers construction risk', 'Better than nothing'],
          ['Watch out for', 'The parent\'s own credit quality', 'Local legal limits on how much a subsidiary may guarantee', 'A clear, measurable completion test', 'Courts may treat it as non-binding'],
        ],
      },
      propose: {
        when: 'Whenever the value or cash sits in a different company from the borrower: holding company loans, subsidiaries of strong parents, projects under construction.',
        pushback: [
          ['A lower coverage test (e.g. 70%)', 'Accept for groups with many small foreign subsidiaries, if every "material" subsidiary (e.g. over 5% of EBITDA) guarantees.'],
          ['A comfort letter instead of a guarantee', 'Accept only from a strong parent, and price the loan as unsupported.'],
          ['A cap on the guarantee amount', 'Some countries limit what a subsidiary may guarantee; check legal limits early and plan around them.'],
          ['The completion guarantee ends at mechanical completion', 'Release it only after a completion test: built, and operating at target performance for a set period.'],
        ],
      },
      maths: [{ title: 'Guarantor coverage', expr: 'Coverage = Σ EBITDA of guarantors ÷ Group EBITDA (also tested on assets)' }],
      hear: ['"Guarantor coverage is 80% of EBITDA and assets."', '"The sponsor gives a completion guarantee until the plant passes its reliability test."'],
      mixup: { title: 'Guarantee vs security', text: 'A guarantee is a **promise to pay** by another company: only as good as that company. [[security-collateral|Security]] is a **claim on specific assets**: only as good as those assets. Strong packages have both.' },
      related: ['security-collateral', 'seniority', 'project-finance', 'letter-of-credit', 'holdco-pik'],
    },

    {
      id: 'intercreditor-agreement',
      term: 'Intercreditor agreement',
      aliases: ['intercreditor agreement', 'intercreditor', 'ICA', 'subordination agreement', 'standstill period', 'payment blockage', 'turnover clause', 'super senior'],
      chapter: 'loans-and-lending',
      level: 'Advanced',
      short: 'The contract between different groups of lenders to the same borrower that sets who is paid first and who controls enforcement.',
      body: 'When a borrower has more than one layer of debt (senior and mezzanine, first and second lien, a **super senior** revolver that is repaid first from enforcement, hedge providers), the lenders sign an intercreditor agreement. Its key clauses:\n\n- **Ranking**: of payments and of security.\n- **Payment blockage**: juniors stop receiving payments while seniors are in default.\n- **Standstill**: juniors must wait (often 90–179 days) before enforcing.\n- **Turnover**: anything a junior receives that it shouldn\'t have is handed to the seniors.\n- **Release on enforcement**: when seniors sell the business, juniors\' claims and security are released, so a buyer gets clean assets.\n- **Purchase option**: juniors may buy out the seniors at par to take control.',
      example: {
        intro: 'Senior debt $300m and mezzanine $100m. After a default, the business is sold on enforcement for $340m.',
        steps: [
          'Seniors are paid first: **$300m**, in full.',
          'The mezzanine gets what\'s left: $40m of $100m: **40%**.',
          'During the standstill, the mezzanine could have bought out the seniors at par ($300m) and run the sale itself if it thought the business was worth more.',
        ],
      },
      visual: {
        kind: 'flow',
        steps: [
          { title: 'Senior event of default', text: 'The borrower breaches a covenant or misses a senior payment.', who: 'Borrower, senior agent' },
          { title: 'Payment blockage', text: 'Seniors notify the juniors; junior interest stops being paid (often for up to 120–179 days per year).', who: 'Senior agent', docs: 'Blockage notice' },
          { title: 'Standstill', text: 'Juniors can\'t enforce for a set period, while seniors decide what to do.', who: 'Junior lenders', time: 'Often 90–179 days' },
          { title: 'Junior options', text: 'Buy out the seniors at par plus accrued interest, or let them enforce.', who: 'Junior lenders' },
          { title: 'Enforcement and waterfall', text: 'Seniors sell the business or assets; proceeds are paid in order of ranking, and junior claims are released so the buyer gets clean assets.', who: 'Security agent', docs: 'Enforcement, release' },
        ],
      },
      propose: {
        when: 'Whenever there is more than one class of creditor: senior and mezzanine, first and second lien, unitranche with a super senior revolver, holding company debt, or hedging with the same security.',
        pushback: [
          ['A shorter standstill (from juniors)', 'Common ranges: around 90 days for payment defaults, 120 for financial covenants, 150–179 for others.'],
          ['A right to buy out the seniors (from juniors)', 'Usually granted, at par plus accrued interest and costs.'],
          ['A cap on how much senior debt can grow (from juniors)', 'Agree a "senior headroom" cap, often 10–15% above the closing amount.'],
        ],
      },
      hear: ['"The mezz has a 120-day standstill."', '"The revolver is super senior under the intercreditor."'],
      mixup: { title: 'Contractual vs structural subordination', text: 'An intercreditor agreement creates **contractual** subordination: juniors agree to be paid later. **Structural** subordination happens without any agreement: lenders to a holding company are paid only after the creditors of the subsidiaries that own the assets.' },
      related: ['seniority', 'holdco-pik', 'leveraged-finance', 'private-credit', 'event-of-default', 'waterfall'],
    },

    {
      id: 'hedging-requirement',
      term: 'Hedging requirement',
      aliases: ['hedging requirement', 'hedging covenant', 'hedging policy', 'hedging letter', 'minimum hedging'],
      chapter: 'loans-and-lending',
      level: 'Intermediate',
      short: 'A promise by a floating-rate borrower to protect a set share of its debt against rising interest rates, usually with swaps or caps.',
      body: 'A borrower paying a floating rate can be hurt badly if rates jump, even if its business is fine. Lenders therefore often require a share of the debt to be hedged for several years: commonly 50–75% for 2–3 years in leveraged loans, and close to 100% for the whole life in project finance and asset finance, where cash flows are fixed.\n\nHedges are usually provided by banks in the lending group. Their claims share the security, ranking equally with the loans or ahead of them in some deals.',
      example: {
        intro: 'A $200m loan at SOFR + 3%. EBITDA $50m. Interest cover covenant: at least 3.0x. 75% of the debt is hedged with a swap fixing SOFR at 4%. SOFR rises to 6%.',
        steps: [
          'Unhedged: 9% × $200m = $18m. Interest cover = **2.8x**: a breach.',
          'Hedged: $150m at 4% + 3% = $10.5m, plus $50m at 6% + 3% = $4.5m. Total **$15m**.',
          'Interest cover = $50m ÷ $15m = **3.3x**: compliant.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'h', label: 'Share of debt hedged', min: 0, max: 100, step: 25, value: 75, fmt: (x) => x + '%' },
          { id: 'b', label: 'SOFR', min: 0, max: 9, step: 0.25, value: 6, unit: 'pct', dp: 2 },
          { id: 's', label: 'Swap rate fixed at', min: 2, max: 6, step: 0.25, value: 4, unit: 'pct', dp: 2 },
        ],
        draw(v) {
          const d = 200, e = 50, m = 3, hed = d * v.h / 100, un = d - hed;
          const int = hed * (v.s + m) / 100 + un * (v.b + m) / 100, raw = d * (v.b + m) / 100;
          return {
            stats: [
              { label: 'Interest with hedge', value: '$' + int.toFixed(1) + 'm' },
              { label: 'Interest cover with hedge', value: (e / int).toFixed(2) + 'x', key: true },
              { label: 'Interest cover without hedge', value: (e / raw).toFixed(2) + 'x' },
            ],
            note: 'Covenant: 3.0x. EBITDA $50m, debt $200m at SOFR + 3%. If SOFR falls below the swap rate, the hedge costs money instead.',
          };
        },
      },
      propose: {
        when: 'For floating-rate borrowers with high leverage or fixed revenues: leveraged loans, project finance, ship, aircraft and real estate loans. Propose it alongside an [[interest-cover-covenant|interest cover covenant]].',
        pushback: [
          ['Hedge less, or not at all', 'Accept less if leverage is low or revenue rises with rates; keep at least 50% in leveraged deals.'],
          ['Use caps rather than swaps', 'Fine: a [[interest-rate-cap|cap]] costs an upfront premium but keeps the benefit if rates fall.'],
          ['Hedge for only 1–2 years', '2–3 years is common for leveraged loans; whole life for projects and assets with fixed income.'],
        ],
      },
      maths: [{ title: 'Interest with a partial hedge', expr: 'Interest = Hedged debt × (Swap rate + Margin) + Unhedged debt × (Benchmark + Margin)' }],
      hear: ['"Minimum hedging of 75% for three years."', '"The hedge counterparties rank pari passu with the term loan."'],
      mixup: { title: 'Hedging requirement vs hedging the bank\'s own risk', text: 'The requirement makes the **borrower** hedge its interest cost. The bank that sells the swap then manages its **own** market risk on its trading desk; that is separate.' },
      related: ['interest-rate-swap', 'interest-rate-cap', 'interest-cover-covenant', 'project-finance', 'counterparty-risk'],
    },

    {
      id: 'information-covenants',
      term: 'Information covenants and reporting',
      aliases: ['information covenant', 'information covenants', 'reporting covenant', 'compliance certificate', 'reporting requirements', 'information undertakings'],
      chapter: 'loans-and-lending',
      level: 'Beginner',
      short: 'The borrower\'s promises to send lenders accounts, covenant calculations and other information on time.',
      body: 'Financial covenants are useless without numbers to test them. So borrowers promise to deliver: **annual audited accounts** (often within 90–150 days of year end); **quarterly management accounts** (often 45–60 days); a **compliance certificate** signed by a director, showing each covenant calculation; an annual budget; and prompt notice of any default, major litigation or change in the business.\n\nIn asset finance and securitisation, the reporting is about the assets: monthly [[servicer]] reports, lessee payments and arrears, utilisation, appraisals, insurance certificates. In [[asset-based-lending|ABL]], borrowing base certificates come monthly or even weekly.',
      example: {
        intro: 'A borrower\'s year ends on 31 December. Annual accounts are due within 120 days; quarterly accounts and a compliance certificate within 45 days.',
        steps: [
          'Q1 (to 31 March): management accounts and compliance certificate by **15 May**.',
          'Annual audited accounts for the year: by **30 April** of the next year.',
          'If a certificate is late, the borrower usually has 5–15 business days to deliver before it becomes an event of default.',
        ],
      },
      visual: {
        kind: 'timeline',
        events: [
          { when: '31 Mar', title: 'Q1 ends', text: 'Test date for the financial covenants.' },
          { when: '30 Apr', title: 'Annual accounts due', text: 'Audited accounts for the previous year (120 days).', hl: true },
          { when: '15 May', title: 'Q1 reporting due', text: 'Management accounts plus a compliance certificate with the covenant calculations (45 days).', hl: true },
          { when: '30 Jun', title: 'Q2 ends', text: 'Next test date.' },
          { when: 'Any time', title: 'Notices', text: 'Defaults, litigation, a change in the business, lost key contracts: as soon as they happen.' },
        ],
      },
      propose: {
        when: 'In every loan. The banker tailors it: monthly reporting for ABL, warehouses, construction and turnarounds; asset-level reporting for asset finance and ABS; quarterly for ordinary corporates.',
        pushback: [
          ['Longer deadlines', 'Accept 150 days for annual and 60 days for quarterly accounts for smaller private companies.'],
          ['No monthly reporting', 'Ask for monthly only where the risk moves fast: ABL, warehouses, construction, troubled credits.'],
          ['Keep information from some lenders', 'Allow "public-side" lenders, who also trade the borrower\'s bonds or shares, to receive only public information.'],
        ],
      },
      hear: ['"The Q3 compliance certificate shows 3.8x against a 4.5x covenant."', '"We need the borrowing base certificate by the 15th."'],
      mixup: { title: 'Information covenant vs financial covenant', text: 'An information covenant is about **delivering** numbers on time. A financial covenant is about what the numbers **show**.' },
      related: ['covenant', 'mnpi', 'servicer', 'facility-agent', 'asset-based-lending'],
    },

    {
      id: 'controlled-accounts',
      term: 'Controlled accounts and cash dominion',
      aliases: ['controlled account', 'controlled accounts', 'blocked account', 'account control agreement', 'cash dominion', 'springing cash dominion', 'lockbox', 'account bank'],
      chapter: 'loans-and-lending',
      level: 'Intermediate',
      short: 'Arrangements that send the borrower\'s income into bank accounts the lenders control, so the cash can\'t disappear before they are paid.',
      body: 'The best security is useless if the cash goes elsewhere first. So lenders have the borrower\'s customers, lessees or charterers pay into accounts pledged to them, held at an acceptable bank (the **account bank**). The level of control varies:\n\n- **Pledged accounts**: the borrower uses them freely until a default.\n- **Springing cash dominion**: when availability or a ratio falls below a trigger, the lender takes control and collections repay the loan daily, as in [[asset-based-lending|ABL]].\n- **Full control**: an agent or trustee runs a [[waterfall|payment waterfall]] and releases cash only as the documents allow, as in securitisations, project finance and lease-backed financings.',
      example: {
        intro: 'A $100m ABL facility. Cash dominion springs if availability falls below 12.5% of the line ($12.5m). The borrowing base is $90m and $80m is drawn.',
        steps: [
          'Availability = the lower of the borrowing base and the line, minus what is drawn: $90m − $80m = **$10m**.',
          '$10m is below $12.5m: cash dominion springs.',
          'From now on, customer payments go to the lender every day to repay the revolver, and the borrower re-borrows only what the borrowing base allows.',
        ],
      },
      visual: {
        kind: 'flow',
        steps: [
          { title: 'Customers or lessees pay', text: 'Payments go only into the collection account, as instructed in notices to the customers.', who: 'Customers, lessees, charterers' },
          { title: 'Collection account', text: 'Held at an acceptable bank, pledged to the lenders under an account control agreement.', who: 'Account bank', docs: 'Account pledge, account control agreement' },
          { title: 'Trigger check', text: 'Normal times: the borrower can use the cash. After a trigger or default: the lenders take control.', who: 'Agent' },
          { title: 'Waterfall or sweep', text: 'Cash pays fees, interest and principal in order; then reserves; then anything left goes to the borrower.', who: 'Agent or trustee', docs: 'Waterfall in the facility agreement' },
        ],
      },
      propose: {
        when: 'In ABL, warehouses, securitisations, project finance, and any financing backed by specific income: leases, charters, receivables, contracts.',
        pushback: [
          ['No account control until a default', 'Accept for strong corporates; for ABL and asset finance, insist on at least springing control.'],
          ['A higher trigger for cash dominion', 'Typical triggers are 10–15% of the line, or a fixed amount.'],
          ['Keep some accounts outside the pledge', 'Allow small, capped accounts for payroll, taxes and petty cash.'],
        ],
      },
      hear: ['"Dominion springs below 12.5% availability."', '"All lease rentals go to the collection account at the account bank."'],
      mixup: { title: 'Account pledge vs account control', text: 'A pledge gives lenders a **claim** on the account. Control (an account control agreement, or the account sitting with the agent) means they can actually **stop** money leaving it. In many countries you need both for the security to work.' },
      related: ['asset-based-lending', 'security-collateral', 'waterfall', 'servicer', 'warehouse-facility'],
    },

    {
      id: 'covenant-lite',
      term: 'Covenant-lite',
      aliases: ['covenant-lite', 'cov-lite', 'covenant lite', 'incurrence-only', 'cov-loose'],
      chapter: 'loans-and-lending',
      level: 'Intermediate',
      short: 'A loan with no maintenance financial covenants: only incurrence tests, checked when the borrower does something, like a high-yield bond.',
      body: 'In large institutional term loans to sponsor-owned companies, bought mostly by [[clo|CLOs]] and funds, the market has largely moved to **covenant-lite**: no quarterly leverage or interest cover test, only incurrence tests on new debt, dividends and acquisitions. The revolver alongside often keeps a **springing** leverage covenant, tested only when it is more than 35–40% drawn. **Cov-loose** deals keep one maintenance covenant with very wide headroom.\n\nFor lenders, it means losing the early seat at the table. Problems surface later, often when the company can\'t pay interest or needs new money, by which point value may have fallen further.',
      example: {
        intro: 'A company\'s EBITDA falls 40% over two quarters.',
        steps: [
          'Full-covenant loan with 30% headroom: breached after quarter 2. Lenders negotiate at once: a fee, a higher margin, an equity injection, tighter terms.',
          'Covenant-lite loan: no breach. Nothing happens until the company can\'t pay interest or must refinance, possibly 18 months later.',
          'By then the lenders\' choices are fewer, and recoveries are often lower.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'Full covenant', 'Covenant-lite'],
        rows: [
          ['Financial tests', 'Maintenance: tested every quarter', 'Incurrence only: tested when the borrower borrows, pays out or acquires'],
          ['Early warning', 'Breach while value remains: lenders renegotiate early', 'No breach until payment trouble'],
          ['Typical market', 'Bank loans, mid-market, private credit, asset finance', 'Large syndicated term loans and high-yield bonds'],
          ['What protects lenders instead', '–', '[[debt-baskets|Baskets]], [[restricted-payments|restricted payments]], [[change-of-control|change of control]], a springing covenant on the revolver'],
          ['Price', 'Lower margin for the same risk', 'Higher margin, to compensate'],
        ],
      },
      propose: {
        when: 'Lenders don\'t propose it; strong borrowers ask for it when investors compete. The banker\'s job is to judge whether the market will accept it for this credit, and to protect what\'s left: incurrence tests and baskets.',
        pushback: [
          ['Covenant-lite for a mid-sized company', 'Offer a single maintenance covenant with wide headroom (cov-loose) instead.'],
          ['No springing covenant on the revolver', 'Keep it: it is the revolver lenders\' only early warning.'],
          ['Wide baskets on top of covenant-lite', 'Tighten the incurrence tests and baskets, since they are now the main protection.'],
        ],
      },
      hear: ['"It\'s cov-lite with a springing leverage test on the RCF at 40% drawn."', '"Cov-lite recoveries have been lower this cycle."'],
      mixup: { title: 'Covenant-lite vs no covenants', text: 'Covenant-lite loans still have many covenants: negative covenants, incurrence tests, information covenants. What they lack is the **maintenance** financial test.' },
      related: ['covenant', 'debt-baskets', 'leveraged-finance', 'clo', 'high-yield', 'covenant-headroom'],
    }
  );
})();
