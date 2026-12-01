/* Chapter 13 (continued): the structured finance toolkit. Running example: the $500m car-loan pool from chapter 13
   (Class A $400m, Class B $50m, Class C $25m, equity $25m, reserve $5m). Standard market practice; illustrative levels. */
(function () {
  const walOf = (years, cpr) => {
    const n = years * 12, sch = 100 / n, smm = 1 - Math.pow(1 - cpr, 1 / 12);
    let bal = 100, s = 0, tot = 0;
    const path = [[0, 100]];
    for (let m = 1; m <= n; m++) {
      if (bal <= 1e-9) { path.push([m / 12, 0]); continue; }
      const p = Math.min(bal, sch); bal -= p;
      const pre = m < n ? bal * smm : bal; bal -= pre;
      s += (p + pre) * m / 12; tot += p + pre;
      path.push([m / 12, bal]);
    }
    return { wal: s / tot, path };
  };

  LIB.terms.push(
    {
      id: 'wal',
      term: 'WAL (weighted average life)',
      aliases: ['WAL', 'weighted average life', 'average life', 'principal window', 'expected maturity'],
      chapter: 'structured-and-asset-finance',
      level: 'Intermediate',
      short: 'The average time until investors get their principal back, weighting each repayment by its size. It is the main measure of how "long" an amortising bond really is.',
      body: 'A 5-year bullet bond returns all its principal at year 5, so its WAL is 5 years. An ABS tranche that repays a little every month returns principal much earlier, so its WAL might be 2 or 3 years, even if its legal final maturity is far later. Investors price ABS against the interest rate curve at the WAL, not the final maturity.\n\nWAL is not fixed: faster prepayments shorten it, and [[trigger|triggers]] or slower collections can lengthen it. That uncertainty is why investors ask for WAL under several prepayment and default scenarios, along with the **principal window** (first and last months in which principal is repaid).',
      example: {
        intro: 'Three ways to repay $100 over 5 years.',
        steps: [
          'Bullet at year 5: WAL = **5.0 years**.',
          'Equal yearly repayments of $20: WAL = (1×20 + 2×20 + 3×20 + 4×20 + 5×20) ÷ 100 = **3.0 years**.',
          'Equal monthly repayments: WAL ≈ **2.54 years**. Add 20% a year of prepayments and it falls to about **1.5 years**.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'A pool that amortises straight-line each month, plus prepayments.',
        inputs: [
          { id: 'y', label: 'Scheduled term', min: 1, max: 10, step: 1, value: 5, unit: 'years' },
          { id: 'cpr', label: 'Prepayments (CPR)', min: 0, max: 40, step: 1, value: 0, fmt: (x) => x + '% a year' },
        ],
        draw(v) {
          const r = walOf(v.y, v.cpr / 100), pts = r.path.filter((p, i) => i % 3 === 0 || i === r.path.length - 1);
          return {
            stats: [{ label: 'WAL', value: r.wal.toFixed(2) + ' years', key: true }, { label: 'Bullet equivalent', value: v.y + ' years' }],
            line: { height: 200, directLabels: false, series: [{ name: 'Balance outstanding', points: pts, tone: 'ink', area: true }], x: { min: 0, max: v.y, format: (x) => x.toFixed(0) + 'y', tipFormat: (x) => 'Year ' + x.toFixed(2), label: 'Years' }, y: { min: 0, max: 100, format: (x) => x + '%' }, tipFormat: (x) => x.toFixed(1) + '% left', markers: [{ x: r.wal, y: 50, label: 'WAL ' + r.wal.toFixed(2) + 'y' }], aria: 'Balance outstanding over time' },
          };
        },
      },
      investors: {
        who: 'Every ABS investor; bank treasuries and money market funds especially care about short, stable WALs.',
        lookFor: ['WAL and principal window under several prepayment and default speeds', 'Extension risk (WAL getting longer) and contraction risk (shorter)', 'Fit with their own investment horizon'],
        show: ['A WAL table: rows of prepayment speeds, columns of default rates, for each tranche', 'Principal window for each tranche', 'Expected and legal final maturity'],
      },
      hear: ['"The A2 notes have a 2.1-year WAL at 1.3% ABS speed."', '"Extension risk is limited: WAL only moves to 3.4 in the slow case."'],
      mixup: { title: 'WAL vs duration', text: 'WAL is the average time until principal is repaid. [[duration|Duration]] measures sensitivity to interest rates, counting interest payments too and discounting them. For a floating-rate ABS, duration is tiny even if the WAL is several years.' },
      deeper: 'Auto ABS speeds are often quoted on an "ABS" prepayment convention (a percentage of the original number of loans each month) rather than CPR; mortgages use CPR or PSA conventions. Always check the convention before comparing WALs.',
      related: ['abs', 'rmbs', 'duration', 'cash-flow-model'],
      maths: [{ title: 'Weighted average life', expr: 'WAL = Σ (tᵢ × Principalᵢ) ÷ Σ Principalᵢ', where: [['tᵢ', 'time of repayment i, in years'], ['Principalᵢ', 'principal repaid at that time']] }],
    },

    {
      id: 'default-rate-cdr',
      term: 'Default rates and loss curves (CDR)',
      aliases: ['CDR', 'constant default rate', 'MDR', 'loss curve', 'loss curves', 'cumulative net loss', 'CNL', 'static pool', 'vintage analysis', 'severity', 'loss severity'],
      chapter: 'structured-and-asset-finance',
      level: 'Intermediate',
      short: 'How structured finance measures and projects defaults: a yearly default rate (CDR), the loss on each default (severity), and the cumulative loss curve of a pool over its life.',
      body: 'The **CDR** (constant default rate) is the share of the remaining pool expected to default each year; its monthly version is the **MDR**. **Severity** is the share lost on each default ([[loss-given-default|LGD]]). Together they give the cumulative loss.\n\nAnalysts build **loss curves** from **static pools**: groups of loans originated in the same period ("vintages"), tracked month by month. The shape matters as much as the total: consumer loans usually lose most in the first two years, so a young deal with low losses may still have its worst ahead. Rating agencies project a base-case cumulative loss from these curves, then stress it ([[rating-stress|rating stresses]]).',
      example: {
        intro: 'A $500m pool (ignoring repayments) with a 2% CDR and 60% severity.',
        steps: [
          'Share defaulting over 5 years: 1 − 0.98⁵ = **9.6%**, about $48m.',
          'Losses: $48m × 60% = **$28.8m**, a cumulative net loss of about 5.8% of the pool.',
          'In practice the pool also repays, so defaults apply to a shrinking balance and the cumulative loss is lower.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'A non-amortising pool, to show the shape. Real pools amortise, which lowers the totals.',
        inputs: [
          { id: 'cdr', label: 'Default rate (CDR)', min: 0, max: 15, step: 0.5, value: 2, unit: 'pct' },
          { id: 'sev', label: 'Severity (loss on default)', min: 10, max: 100, step: 5, value: 60, fmt: (x) => x + '%' },
          { id: 'y', label: 'Years', min: 1, max: 10, step: 1, value: 5, unit: 'years' },
        ],
        draw(v, F) {
          const pts = [];
          for (let t = 0; t <= v.y; t++) pts.push([t, (1 - Math.pow(1 - v.cdr / 100, t)) * v.sev]);
          const cd = 1 - Math.pow(1 - v.cdr / 100, v.y);
          return {
            stats: [{ label: 'Cumulative defaults', value: F.pct(cd, 1) }, { label: 'Cumulative net loss', value: F.pct(cd * v.sev / 100, 1), key: true }, { label: 'Monthly default rate (MDR)', value: F.pct(1 - Math.pow(1 - v.cdr / 100, 1 / 12), 3) }],
            line: { height: 200, directLabels: false, series: [{ name: 'Cumulative loss', points: pts, tone: 'red' }], x: { min: 0, max: v.y, format: (x) => 'Y' + x, tipFormat: (x) => 'Year ' + x, label: 'Years' }, y: { min: 0, format: (x) => x.toFixed(0) + '%' }, tipFormat: (x) => x.toFixed(2) + '%', aria: 'Cumulative loss curve' },
          };
        },
      },
      investors: {
        who: 'All ABS investors and rating agencies.',
        lookFor: ['Static pool loss curves for every past vintage', 'How the deal\'s pool compares with past vintages (credit scores, terms, LTVs)', 'Performance in past recessions', 'Severity and recovery timing'],
        show: ['Vintage loss curves (cumulative net loss by month since origination)', 'Base-case and stressed CDR and severity assumptions', 'Tranche outcomes under each'],
      },
      hear: ['"The 2023 vintage is tracking above prior curves."', '"Base-case CNL is 4.5%; AAA break-even is about 5x that."'],
      mixup: { title: 'CDR vs cumulative default', text: 'CDR is a yearly rate applied to what is left; cumulative default adds up all defaults over the life as a share of the original pool. A 2% CDR is not 10% over five years: it is 9.6% on a static pool, and less on an amortising one.' },
      deeper: 'Losses also have timing: a "loss lag" (months between default and recovery) and a curve shape (front-loaded or back-loaded). Rating agencies test several timing patterns, because losses arriving early, before excess spread has built up, hurt junior tranches more.',
      related: ['probability-of-default', 'loss-given-default', 'rating-stress', 'cash-flow-model'],
      maths: [{ title: 'Default rates', expr: 'MDR = 1 − (1 − CDR)^(1 ÷ 12)\nDefaultsₘ = MDR × Performing balanceₘ\nLossesₘ = Defaultsₘ₋lag × Severity\nCumulative net loss = Σ Losses ÷ Original pool' }],
    },

    {
      id: 'delinquency',
      term: 'Delinquencies and roll rates',
      aliases: ['delinquency', 'delinquencies', 'arrears', '30+ days past due', '60+', '90+', 'roll rate', 'roll rates', 'days past due', 'DPD'],
      chapter: 'structured-and-asset-finance',
      level: 'Intermediate',
      short: 'Loans that have missed payments, grouped by how late they are (30, 60, 90+ days), and the share that move ("roll") from one group to the next each month.',
      body: 'Delinquencies are the earliest warning in a consumer or commercial pool: before a loan defaults, it first falls 30 days behind, then 60, then 90. **Roll rates** measure the share of each bucket that worsens the next month, and how many "cure" back to current. Multiplying roll rates gives a forecast of future defaults months before they happen.\n\nDeals use delinquency ratios in [[trigger|triggers]] (for example, 60+ day delinquencies above a set percentage of the pool), and investors watch the trend in monthly reports.',
      example: {
        intro: 'This month, $10m of loans are 30–59 days late. Historically, 40% roll to 60 days, 60% of those roll to 90, and 70% of 90-day loans end up in default.',
        steps: [
          'Expected to reach 60 days: $10m × 40% = $4.0m.',
          'Expected to reach 90 days: $4.0m × 60% = $2.4m.',
          'Expected defaults: $2.4m × 70% = **$1.68m**, visible about three months ahead.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'b', label: '30–59 days late', min: 1, max: 50, step: 1, value: 10, unit: 'm' },
          { id: 'r1', label: 'Roll to 60 days', min: 0, max: 100, step: 5, value: 40, fmt: (x) => x + '%' },
          { id: 'r2', label: 'Roll to 90 days', min: 0, max: 100, step: 5, value: 60, fmt: (x) => x + '%' },
          { id: 'r3', label: 'Roll to default', min: 0, max: 100, step: 5, value: 70, fmt: (x) => x + '%' },
        ],
        draw(v) {
          const a = v.b * v.r1 / 100, b = a * v.r2 / 100, c = b * v.r3 / 100;
          return { stats: [{ label: 'Reach 60 days', value: '$' + a.toFixed(2) + 'm' }, { label: 'Reach 90 days', value: '$' + b.toFixed(2) + 'm' }, { label: 'Expected defaults', value: '$' + c.toFixed(2) + 'm', key: true }] };
        },
      },
      investors: { who: 'ABS investors reading monthly servicer reports.', lookFor: ['Delinquency trends by bucket and vintage', 'Distance to delinquency triggers', 'Servicer collection practices (extensions and modifications can hide delinquencies)'], show: ['Monthly delinquency and roll-rate history', 'Trigger levels and headroom'] },
      hear: ['"60+ day delinquencies ticked up to 1.8%."', '"Roll rates from 30 to 60 are back to pre-pandemic levels."'],
      mixup: { title: 'Delinquent vs defaulted', text: 'A delinquent loan has missed payments but may still cure. A defaulted loan meets the deal\'s definition of default (often 90–120 days late, or charged off), at which point losses are recognised.' },
      deeper: 'Watch for loans that are "extended" or "modified" by the servicer: they may look current while being in difficulty. Deal documents often cap how many modifications are allowed.',
      related: ['default-rate-cdr', 'trigger', 'servicer', 'abs'],
      maths: [{ title: 'Roll-rate forecast', expr: 'Expected defaults in k months ≈ Balance in bucket × roll₁ × roll₂ × … × roll_k' }],
    },

    {
      id: 'excess-spread',
      term: 'Excess spread',
      aliases: ['excess spread', 'XS', 'trapped excess spread', 'spread account'],
      chapter: 'structured-and-asset-finance',
      level: 'Intermediate',
      short: 'The interest a securitised pool earns beyond what is needed to pay the notes\' interest and the deal\'s fees: the first line of defence against losses each month.',
      body: 'Loans in a pool usually pay more interest than the [[tranche|notes]] that fund them. After paying fees and note interest, what\'s left is **excess spread**. The [[waterfall]] uses it first to cover the month\'s losses (by paying down notes equal to defaulted principal), then to top up reserves, and only then releases it to the equity holder.\n\nBecause it is earned month by month, excess spread is "use it or lose it": a loss in one month can only be covered by that month\'s excess spread (or what was trapped earlier). Rating agencies give credit for it, but stress it: in a downturn, the highest-rate loans default first and prepayments shrink the pool, both reducing excess spread.',
      example: {
        intro: 'The $500m car-loan pool earns 9% a year; the notes cost $24.875m a year ($475m of notes at about 5.2%), servicing 1%, and losses run at 2%.',
        steps: [
          'Note interest as a share of the pool: $24.875m ÷ $500m = 4.975%.',
          'Excess spread = 9% − 4.975% − 1% − 2% = **1.025%** of the pool, about $5.1m a year.',
          'So annual losses could rise from 2% to about 3% of the pool before principal protection (subordination) is touched.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'y', label: 'Pool yield', min: 4, max: 16, step: 0.25, value: 9, unit: 'pct', dp: 2 },
          { id: 'c', label: 'Weighted note coupon (on notes)', min: 2, max: 10, step: 0.05, value: 5.24, unit: 'pct', dp: 2 },
          { id: 's', label: 'Servicing and fees', min: 0, max: 3, step: 0.25, value: 1, unit: 'pct', dp: 2 },
          { id: 'l', label: 'Losses per year', min: 0, max: 8, step: 0.25, value: 2, unit: 'pct', dp: 2 },
        ],
        draw(v) {
          const notes = v.c * 0.95, ex = v.y - notes - v.s - v.l;
          return { stats: [{ label: 'Note interest (% of pool)', value: notes.toFixed(2) + '%' }, { label: 'Excess spread', value: (ex < 0 ? '−' : '') + Math.abs(ex).toFixed(2) + '%', key: true, note: '$' + (ex * 5).toFixed(1) + 'm a year on $500m' }], note: ex < 0 ? 'Negative: losses exceed the spread, so subordinated notes and the equity start absorbing them.' : '' };
        },
      },
      investors: { who: 'All ABS investors, especially junior tranches.', lookFor: ['Excess spread at closing and under stress (defaults, prepayments, rate changes)', 'Whether excess spread is trapped (in a reserve) or released each month', 'Interest rate mismatch between assets and notes'], show: ['Excess spread path under base and stress cases', 'Annualised excess spread in monthly reports'] },
      hear: ['"Excess spread is about 6% annualised on subprime auto."', '"The deal traps excess spread until the reserve hits target."'],
      mixup: { title: 'Excess spread vs credit spread', text: 'Excess spread is the margin inside a securitisation between the assets\' yield and the notes\' cost. A [[spread|credit spread]] is the extra yield a bond pays over government bonds.' },
      deeper: 'High-yielding pools (subprime auto, consumer loans) rely heavily on excess spread, so their notes can have less subordination than lower-yielding pools with the same rating.',
      related: ['abs', 'credit-enhancement', 'waterfall', 'default-rate-cdr'],
      maths: [{ title: 'Excess spread', expr: 'XS = Pool yield − Σ (note coupon × note balance) ÷ Pool − Fees − Losses   (yearly, % of pool)' }],
    },

    {
      id: 'servicer',
      term: 'Servicer',
      aliases: ['servicer', 'servicing', 'backup servicer', 'master servicer', 'special servicer', 'servicing fee', 'servicer report'],
      chapter: 'structured-and-asset-finance',
      level: 'Beginner',
      short: 'The company that manages a securitised pool day to day: collecting payments, chasing arrears, handling defaults and recoveries, and reporting to investors.',
      body: 'In most deals, the originator stays on as servicer: it knows the borrowers and has the systems. It is paid a **servicing fee** (often a percentage of the pool a year) near the top of the [[waterfall]]. In aircraft ABS, the servicer is usually the lessor, which also re-leases and sells aircraft.\n\nBecause investors depend on it, deals include **servicer replacement** rights (after defaults or poor performance) and often a **backup servicer** ready to step in: "hot" (running in parallel), "warm" (systems mapped) or "cold" (named only).',
      example: {
        intro: 'One month in a car-loan ABS, from the servicer\'s side.',
        steps: [
          'It collects payments from 40,000 borrowers into the deal\'s collection account.',
          'It contacts late borrowers, repossesses and sells cars where loans default, and records recoveries.',
          'It sends the trustee and investors a monthly report: collections, delinquencies, defaults, triggers, and the payment amounts for each class.',
        ],
      },
      visual: {
        kind: 'flow',
        steps: [
          { title: 'Collect', text: 'Borrowers or lessees pay into accounts held for the deal.', who: 'Servicer, account bank' },
          { title: 'Manage arrears', text: 'Late payers are contacted; payment plans or repossessions as allowed by the documents.', who: 'Servicer' },
          { title: 'Recover', text: 'Defaulted assets are repossessed and sold; recoveries go to the deal.', who: 'Servicer' },
          { title: 'Report', text: 'A monthly report shows performance and tests, and calculates what each class is paid.', who: 'Servicer, cash manager', docs: 'Servicer report' },
          { title: 'Pay', text: 'The trustee or paying agent pays down the waterfall.', who: 'Trustee, paying agent' },
        ],
      },
      lender: ['Track record through downturns; collections strategy.', 'Systems, data and controls; audit results.', 'Financial strength: a servicer in trouble may lose staff and service badly.', 'Backup arrangements and how quickly a replacement could take over.'],
      protections: [['Servicer termination events', 'Insolvency, failure to pay over collections, breach of reporting, performance triggers.'], ['Backup servicer', 'A standby that can take over; its fee rises when activated.'], ['Commingling protection', 'Collections swept quickly into deal accounts so they aren\'t caught in the servicer\'s insolvency.']],
      hear: ['"The backup servicer is warm, with a 60-day transfer plan."', '"Servicer advances cover temporary shortfalls."'],
      mixup: { title: 'Servicer vs trustee', text: 'The servicer manages the assets and the collections. The [[trustee]] represents investors and oversees that the documents are followed. In some deals another party, the cash manager, calculates the waterfall.' },
      deeper: 'Commercial mortgage deals split servicing between a **master servicer** (routine collections) and a **special servicer** (loans in trouble), which is paid more when it works out problem loans, an incentive that investors watch.',
      related: ['securitisation', 'trustee', 'delinquency', 'aircraft-abs'],
    },

    {
      id: 'liquidity-facility',
      term: 'Liquidity facility',
      aliases: ['liquidity facility', 'liquidity reserve', 'liquidity support', 'servicer advance'],
      chapter: 'structured-and-asset-finance',
      level: 'Intermediate',
      short: 'A bank facility (or cash reserve) in a structured deal that pays senior note interest when collections are temporarily short, so a timing gap doesn\'t become a default.',
      body: 'Assets don\'t always pay on time: a lessee defers rent, a repossession takes months, a servicer changes. A **liquidity facility** lets the deal draw cash to keep paying senior interest during the gap. Drawings are repaid at the very top of the [[waterfall]] once collections resume.\n\nIt doesn\'t absorb losses: that is the job of [[credit-enhancement|credit enhancement]]. It is sized in months of interest: around **9 months** of senior interest is common in aircraft ABS, around **18 months** in [[eetc|EETCs]]. Providers must keep a minimum rating; if downgraded, they are replaced or the facility is drawn into cash.',
      example: {
        intro: 'An aircraft ABS with $650m of Series A notes at 5%.',
        steps: [
          'Monthly Series A interest: $650m × 5% ÷ 12 = about $2.71m.',
          'A 9-month liquidity facility: 9 × $2.71m ≈ **$24.4m**.',
          'If two lessees stop paying for six months while the aircraft are repossessed, the facility keeps Series A interest paid on time.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'n', label: 'Senior notes', min: 100, max: 2000, step: 50, value: 650, unit: 'm' },
          { id: 'c', label: 'Coupon', min: 2, max: 10, step: 0.25, value: 5, unit: 'pct', dp: 2 },
          { id: 'm', label: 'Months covered', min: 3, max: 24, step: 1, value: 9, unit: 'months' },
        ],
        draw(v) { return { stats: [{ label: 'Monthly senior interest', value: '$' + (v.n * v.c / 1200).toFixed(2) + 'm' }, { label: 'Facility size', value: '$' + (v.n * v.c / 1200 * v.m).toFixed(1) + 'm', key: true }] }; },
      },
      investors: { who: 'Senior noteholders and rating agencies.', lookFor: ['Months of interest covered', 'Provider rating and replacement triggers', 'Repayment priority of drawings', 'Whether the facility covers all senior classes'], show: ['Facility size and terms', 'Stress cases showing how long it lasts'] },
      hear: ['"The liquidity facility covers nine months of A and B interest."', '"The provider was downgraded, so the facility was drawn into a cash account."'],
      mixup: { title: 'Liquidity facility vs reserve account', text: 'Both cover timing gaps. A reserve account is cash already in the deal; a liquidity facility is a bank\'s commitment to lend when needed, which is cheaper to carry but depends on the bank.' },
      deeper: 'Because drawings are repaid senior, a long stress can leave the facility drawn for years, with its interest paid ahead of the notes. Investors check whether interest on drawings could crowd out note payments.',
      related: ['credit-enhancement', 'aircraft-abs', 'eetc', 'waterfall'],
      maths: [{ title: 'Sizing', expr: 'Facility = Months covered × Senior note balance × Coupon ÷ 12' }],
    },

    {
      id: 'eligibility-criteria',
      term: 'Eligibility criteria and concentration limits',
      aliases: ['eligibility criteria', 'concentration limits', 'concentration limit', 'eligible assets', 'excess concentration', 'pool criteria'],
      chapter: 'structured-and-asset-finance',
      level: 'Intermediate',
      short: 'The rules an asset must meet to be included in a securitisation or count in a warehouse borrowing base, and the caps on how much of the pool can come from any one obligor, country or type.',
      body: '**Eligibility criteria** are pass/fail tests on each asset: it must be performing, within size and term limits, originated under the standard credit policy, legally transferable, and so on. **Concentration limits** apply to the pool as a whole: the largest obligor, the top 5 or 10 obligors, each country, region or asset type, older assets.\n\nAssets that break a concentration limit usually aren\'t excluded entirely: the **excess** above the limit is given no value in the borrowing base or [[tranche-ltv|LTV]] calculation. These rules shape what lenders and investors are exposed to, so they are heavily negotiated.',
      example: {
        intro: 'A warehouse of aircraft leases worth $1bn, with a single-lessee limit of 15%. The largest lessee accounts for $220m (22%).',
        steps: [
          'Allowed: 15% × $1bn = $150m.',
          'Excess concentration: $220m − $150m = **$70m**, which gets no value in the borrowing base.',
          'At a 70% advance rate, the lessor can borrow $49m less than if the pool were more diversified.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'big', label: 'Largest lessee\'s share of the pool', min: 5, max: 40, step: 1, value: 22, fmt: (x) => x + '%' },
          { id: 'lim', label: 'Single-lessee limit', min: 5, max: 30, step: 1, value: 15, fmt: (x) => x + '%' },
          { id: 'ar', label: 'Advance rate', min: 50, max: 90, step: 5, value: 70, fmt: (x) => x + '%' },
        ],
        draw(v) { const ex = Math.max(0, v.big - v.lim) * 10; return { stats: [{ label: 'Excess concentration', value: '$' + ex.toFixed(0) + 'm' }, { label: 'Borrowing capacity lost', value: '$' + (ex * v.ar / 100).toFixed(1) + 'm', key: true }], note: 'Pool of $1bn.' }; },
      },
      lender: ['Criteria that keep the pool like the history the deal was underwritten on.', 'Concentration limits sized to the stress the lender can absorb if the largest obligors fail together.', 'Tests that apply when assets are added or substituted later.'],
      investors: { who: 'ABS and warehouse lenders, rating agencies.', lookFor: ['Top obligor and country concentrations', 'Room for the pool to deteriorate within the limits (worst-case pool)', 'Substitution and repurchase rules'], show: ['Stratification tables against each limit', 'Worst-case pool analysis: the riskiest pool the limits would allow'] },
      hear: ['"That lessee is over its concentration limit, so the excess gets no advance."', '"Rating agencies model the worst-case pool allowed by the criteria."'],
      mixup: { title: 'Eligibility vs concentration', text: 'Eligibility is about each asset (yes or no). Concentration is about the pool as a whole (how much of one kind). An asset can be eligible but partly excluded because of concentration.' },
      deeper: 'If an asset turns out not to have met the eligibility criteria at closing, the originator usually must buy it back ("repurchase obligation"), which is why the representations about the pool matter.',
      related: ['warehouse-facility', 'advance-rate', 'diversification', 'abs'],
      maths: [{ title: 'Excess concentration', expr: 'Excess = max(0, Exposure − Limit × Pool)\nValue counted = Exposure − Excess' }],
    },

    {
      id: 'risk-retention',
      term: 'Risk retention (skin in the game)',
      aliases: ['risk retention', 'skin in the game', 'vertical retention', 'horizontal retention', 'L-shaped retention', 'retention requirement'],
      chapter: 'structured-and-asset-finance',
      level: 'Intermediate',
      short: 'The rule that the originator or sponsor of a securitisation must keep at least 5% of its credit risk, so it suffers if the assets perform badly.',
      body: 'Before 2008, originators could sell all the risk of loans they made, weakening their incentive to lend carefully. US and EU rules now require a sponsor (or originator) to keep a **material net economic interest**, generally 5%, for the life of the deal, without hedging or selling it.\n\nThe main forms: **vertical** (5% of every tranche), **horizontal** (a first-loss piece equal to 5% of the pool, typically the equity) and **L-shaped** (a mix). The EU and US rules differ in details, such as who may hold it and which forms are allowed.',
      example: {
        intro: 'The $500m car-loan pool: Class A $400m, B $50m, C $25m, equity $25m.',
        steps: [
          'Vertical: keep 5% of each class: $20m of A, $2.5m of B, $1.25m of C and $1.25m of equity. Total **$25m**.',
          'Horizontal: keep the $25m equity (5% of the pool), which takes the first losses.',
          'Same $25m either way, but very different risk: the horizontal holder is hit first; the vertical holder shares losses like any investor.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'f', label: 'Form of retention', min: 1, max: 2, step: 1, value: 1, fmt: (x) => (x === 1 ? 'Vertical (5% of each class)' : 'Horizontal (first-loss 5%)') },
          { id: 'loss', label: 'Pool losses', min: 0, max: 100, step: 5, value: 20, unit: 'm' },
        ],
        draw(v) {
          const eqLoss = Math.min(25, v.loss), cLoss = Math.min(25, Math.max(0, v.loss - 25)), bLoss = Math.min(50, Math.max(0, v.loss - 50)), aLoss = Math.max(0, v.loss - 100);
          const lost = v.f === 1 ? 0.05 * (eqLoss + cLoss + bLoss + aLoss) : eqLoss;
          return { stats: [{ label: 'Retained', value: '$25.0m' }, { label: 'Retainer\'s loss', value: '$' + lost.toFixed(2) + 'm', key: true, note: (lost / 25 * 100).toFixed(0) + '% of what it kept' }] };
        },
      },
      investors: { who: 'Regulated investors (EU banks and insurers must check retention before investing).', lookFor: ['Who retains, in what form, and confirmation it won\'t be hedged or sold', 'Disclosure in the offering documents and reports'], show: ['Retention statement and form', 'Ongoing confirmations in investor reports'] },
      hear: ['"The sponsor holds a vertical 5%."', '"EU investors need the retention to be compliant before they can buy."'],
      mixup: { title: 'Vertical vs horizontal', text: 'Vertical retention aligns the sponsor with all investors equally. Horizontal retention puts the sponsor first in line for losses, a stronger incentive to originate well, but much riskier for the sponsor.' },
      deeper: 'In aircraft ABS and CLOs, sponsors or managers often hold part of the equity, which can satisfy retention and aligns the servicer or manager with investors. CLO managers in the US are generally not subject to the same retention rule as in the EU, a long-running difference.',
      related: ['securitisation', 'tranche', 'dodd-frank', 'clo'],
    },

    {
      id: 'tranche-ltv',
      term: 'Tranche LTV (LTV ladder)',
      aliases: ['tranche LTV', 'LTV ladder', 'cumulative LTV', 'attachment LTV', 'detachment LTV'],
      chapter: 'structured-and-asset-finance',
      level: 'Intermediate',
      short: 'The loan-to-value of each class of notes in an asset-backed deal, counting that class and every class above it against the value of the assets.',
      body: 'In asset-heavy deals (aircraft, ships, equipment), investors think in LTVs. A class\'s LTV is **(its balance + all senior classes) ÷ asset value**. It tells you how far values can fall before that class is no longer fully covered: Series A at 65% LTV can survive a 35% drop in values on a sale, before costs.\n\nThe ladder moves over time: notes amortise and assets depreciate. Investors want the LTVs to fall (or at least not rise) over the life, which depends on the [[aircraft-abs|amortisation schedule]] versus depreciation and on [[trigger|triggers]].',
      example: {
        intro: 'Assets worth $1bn back Series A $650m, Series B $120m and Series C $80m.',
        steps: [
          'LTV ladder: A **65%**, B **77%**, C **85%**.',
          'If values fall 20% to $800m: A 81%, B 96%, C 106%. Series C is now not fully covered by the assets.',
          'A 35% fall would take Series A to 100%.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [{ id: 'f', label: 'Fall in asset values', min: 0, max: 50, step: 1, value: 20, fmt: (x) => x + '%' }],
        draw(v) {
          const V = 1000 * (1 - v.f / 100), l = (x) => (x / V * 100);
          return {
            stats: [{ label: 'Series A LTV', value: l(650).toFixed(0) + '%', key: true }, { label: 'Series B LTV', value: l(770).toFixed(0) + '%' }, { label: 'Series C LTV', value: l(850).toFixed(0) + '%' }],
            split: { parts: [{ label: 'Series A', value: 650, tone: 'ink' }, { label: 'Series B', value: 120, tone: 'grey' }, { label: 'Series C', value: 80, tone: 'red' }, { label: 'Value cushion', value: Math.max(0, V - 850), tone: 'fill' }], format: (x) => '$' + x.toFixed(0) + 'm' },
            note: V < 850 ? 'Values are below total debt: the junior classes are not fully covered.' : '',
          };
        },
      },
      investors: { who: 'Investors in aircraft ABS, EETCs, ship and equipment financings.', lookFor: ['Starting LTVs by class', 'LTV path over time under the depreciation assumed', 'Which value basis is used (base or market, half-life or adjusted)', 'Break-even value decline for each class'], show: ['LTV ladder at closing and by year', 'Value decline that each class can withstand'] },
      hear: ['"The A notes are at a 65% LTV, B at 78%."', '"LTVs step down over time as long as the schedule is met."'],
      mixup: { title: 'Tranche LTV vs pool LTV', text: 'Pool LTV is total debt ÷ value. Tranche LTV is cumulative: it counts each class plus everything senior to it, so it is lowest for the most senior class.' },
      deeper: 'Value declines needed to hit each class should be compared with real history: how far did values of these asset types fall in past downturns, and how quickly did they recover?',
      related: ['ltv', 'aircraft-abs', 'aircraft-values', 'tranche'],
      maths: [{ title: 'LTV ladder', expr: 'LTV(class k) = Σ balances of classes 1…k ÷ Asset value\nValue decline to reach 100% = 1 − LTV(class k)' }],
    },

    {
      id: 'significant-risk-transfer',
      term: 'Significant risk transfer (SRT)',
      aliases: ['significant risk transfer', 'SRT', 'synthetic securitisation', 'credit risk transfer', 'CRT', 'capital relief trade', 'credit-linked note'],
      chapter: 'structured-and-asset-finance',
      level: 'Advanced',
      short: 'A deal in which a bank keeps a portfolio of loans but buys protection against a slice of their losses from investors, to reduce the capital it must hold.',
      body: 'Usually done as a **synthetic** securitisation: the bank buys credit protection (through a guarantee or credit-linked notes) on a junior or mezzanine slice of a reference portfolio, for example losses from 0.5% to 8%. If losses happen, investors pay the bank; in exchange the bank pays them a premium. The loans and client relationships stay with the bank.\n\nIf supervisors agree the risk transferred is "significant", the bank\'s [[risk-weighted-assets|RWA]] on the portfolio falls, freeing capital. Banks compare the cost of the protection with the capital saved.',
      example: {
        intro: 'A bank holds $1bn of corporate loans with $600m of RWA. It buys protection on losses between 0.5% and 8% of the portfolio ($75m) at 10% a year.',
        steps: [
          'Premium: 10% × $75m = **$7.5m a year**.',
          'RWA falls to, say, $200m. At a 12% capital target, capital freed = 12% × ($600m − $200m) = **$48m**.',
          'Cost of the capital relief: $7.5m ÷ $48m = **15.6%** a year. Worth it if the bank\'s cost of equity is higher, or if the capital is put to better use.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'rb', label: 'RWA before', min: 200, max: 1000, step: 50, value: 600, unit: 'm' },
          { id: 'ra', label: 'RWA after', min: 50, max: 800, step: 25, value: 200, unit: 'm' },
          { id: 'prem', label: 'Premium paid per year', min: 1, max: 20, step: 0.5, value: 7.5, unit: 'm', dp: 1 },
          { id: 'cap', label: 'Capital ratio target', min: 8, max: 16, step: 0.5, value: 12, unit: 'pct' },
        ],
        draw(v, F) {
          const freed = Math.max(0, v.rb - v.ra) * v.cap / 100;
          return { stats: [{ label: 'Capital freed', value: '$' + freed.toFixed(1) + 'm' }, { label: 'Cost of capital relief', value: freed > 0 ? F.pct(v.prem / freed, 1) : 'n/a', key: true }] };
        },
      },
      investors: {
        who: 'Specialist credit funds, insurers and pension funds, and some multilateral institutions.',
        lookFor: ['The bank\'s underwriting and the reference portfolio (granularity, sectors, ratings)', 'Attachment and detachment points', 'Replenishment rules and the bank\'s alignment (it keeps the first loss or a vertical slice)', 'Loss and recovery history of similar loans'],
        show: ['Portfolio data and historical loss performance', 'Tranche loss distribution under stress scenarios', 'Expected return vs expected loss'],
      },
      hear: ['"We did an SRT on the corporate book to free up RWA."', '"The mezz tranche priced at SOFR + 9%."'],
      mixup: { title: 'SRT vs true-sale securitisation', text: 'In a [[true-sale|true-sale]] deal the loans leave the bank. In an SRT the loans stay; only part of their credit risk is transferred, which keeps the client relationship and avoids moving the loans.' },
      deeper: 'Supervisors review each transaction: protection must be real, funded or from a strong provider, and the bank must not keep too much of the risk elsewhere. The market grew strongly as capital rules tightened.',
      related: ['risk-weighted-assets', 'cet1', 'securitisation', 'cds'],
      maths: [{ title: 'Cost of capital relief', expr: 'Capital freed = (RWA before − RWA after) × Capital ratio\nCost = Yearly premium ÷ Capital freed' }],
    },

    {
      id: 'rating-stress',
      term: 'Rating stresses (break-even multiples)',
      aliases: ['rating stress', 'rating stresses', 'stress multiple', 'break-even', 'breakeven', 'break-even loss', 'loss multiple', 'expected loss multiple'],
      chapter: 'structured-and-asset-finance',
      level: 'Advanced',
      short: 'How rating agencies decide how much protection each tranche needs: they estimate a base-case loss, then require the tranche to survive a multiple of it, higher for higher ratings.',
      body: 'For a granular pool (auto loans, cards, mortgages), agencies estimate a **base-case cumulative loss** from historical data, then apply a **stress multiple**: a AAA tranche must survive a much harsher loss than a BBB tranche. The protection a tranche has ([[credit-enhancement|credit enhancement]], plus some credit for [[excess-spread|excess spread]]) must cover the stressed loss.\n\nThe tranche\'s **break-even**: the highest loss (or default rate) it can take before missing a payment, often expressed as a multiple of the base case. Investors look at break-evens to compare tranches across deals. For asset-heavy deals (aircraft, ships), agencies apply stresses to values, lease rates, downtime and lessee defaults instead.',
      example: {
        intro: 'Base-case cumulative loss: 4%. Illustrative multiples: AAA 5x, A 3x, BBB 2x, BB 1.5x. The car-loan deal\'s credit enhancement: Class A 21%, Class B 11%, Class C 6%.',
        steps: [
          'AAA needs to survive 5 × 4% = 20%. Class A has 21%: consistent with **AAA**.',
          'A needs 12%; BBB needs 8%. Class B has 11%: consistent with **BBB**, not A.',
          'BB needs 6%. Class C has 6%: consistent with **BB**.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'Illustrative multiples; real agencies use their own published methods, and also give credit for excess spread.',
        inputs: [
          { id: 'base', label: 'Base-case cumulative loss', min: 1, max: 15, step: 0.5, value: 4, unit: 'pct' },
          { id: 'ce', label: 'Tranche credit enhancement', min: 1, max: 60, step: 1, value: 21, fmt: (x) => x + '%' },
        ],
        draw(v) {
          const lv = [['AAA', 5], ['AA', 4], ['A', 3], ['BBB', 2], ['BB', 1.5]], fit = lv.find(([, m]) => v.ce >= v.base * m);
          return { stats: [{ label: 'Break-even multiple', value: (v.ce / v.base).toFixed(1) + 'x' }, { label: 'Consistent rating', value: fit ? fit[0] : 'Below BB', key: true }], note: lv.map(([r, m]) => r + ' needs ' + (v.base * m).toFixed(1) + '%').join(' · ') };
        },
      },
      investors: { who: 'All rated structured finance investors.', lookFor: ['Break-even multiples by tranche vs comparable deals', 'Which loss timing and prepayment assumptions were used', 'Sensitivity of the base case to the latest vintages'], show: ['Break-even CDR and cumulative loss per tranche', 'Multiples of base case', 'Rating agency base cases and stresses side by side'] },
      hear: ['"The B notes break at 3.2x base case."', '"Agencies raised their base-case loss after the latest vintages."'],
      mixup: { title: 'Break-even vs expected loss', text: 'Expected (base-case) loss is what\'s most likely. Break-even is the worst loss a tranche can survive. A good senior tranche has a break-even many times the expected loss.' },
      deeper: 'Each agency publishes its own methodology and multiples, and they differ. Arrangers often "shop" structures across agencies, which is one reason regulators require disclosure of preliminary ratings.',
      related: ['credit-enhancement', 'default-rate-cdr', 'rating-agency', 'cash-flow-model'],
      maths: [{ title: 'Required protection', expr: 'Required CE(rating) ≈ Base-case loss × Stress multiple(rating) − credit for excess spread\nBreak-even multiple = Loss the tranche survives ÷ Base-case loss' }],
    },

    {
      id: 'cash-flow-model',
      term: 'Cash-flow model (structured finance)',
      aliases: ['cash-flow model', 'cash flow model', 'structuring model', 'deal model', 'Intex', 'data tape', 'stratification'],
      chapter: 'structured-and-asset-finance',
      level: 'Intermediate',
      short: 'The model that projects a securitised pool\'s cash month by month and runs it through the deal\'s waterfall, to show what each tranche receives under different assumptions.',
      body: 'Structured finance runs on models. The **asset side** projects collections from the pool (from the loan-level **data tape** or aggregated "rep lines"): scheduled payments, prepayments ([[rmbs|CPR]]), defaults ([[default-rate-cdr|CDR]]), recoveries and their timing. For leasing deals: rents, lease expiries, downtime, re-lease rates, maintenance and sale values. The **liability side** follows the [[waterfall]] exactly as written: fees, interest, principal, reserves, [[trigger|triggers]].\n\nOutputs per tranche: cash flows, [[wal|WAL]], yield, losses, principal window, and break-evens. Juniors build and check these models, so getting the waterfall exactly right, line by line against the documents, is a core skill.',
      example: {
        intro: 'Checking one month of a car-loan deal model.',
        steps: [
          'Asset side: opening pool $480m; scheduled principal $9m; prepayments $4m; defaults $2m (recoveries $0.8m after a lag).',
          'Interest collected at 9% ÷ 12 on the performing pool; fees and note interest paid; excess spread covers the $1.2m loss.',
          'Checks: pool balance rolls forward; notes ≤ pool plus OC target; cash in = cash out each month.',
        ],
      },
      visual: {
        kind: 'flow',
        steps: [
          { title: 'Data tape', text: 'Loan-level or asset-level data: balances, rates, terms, credit scores, lessees, values. Cleaned and checked against [[auditor|agreed-upon procedures]].', who: 'Originator, arranger', docs: 'Data tape, stratification tables' },
          { title: 'Assumptions', text: 'Prepayment, default, severity, recovery lag, delinquency; for leasing: lease rates, downtime, maintenance, values.', who: 'Arranger, rating agencies' },
          { title: 'Asset cash flows', text: 'Month-by-month collections from the pool under each scenario.', who: 'Model' },
          { title: 'Liability waterfall', text: 'Collections paid exactly as the documents say: fees, interest, principal, reserves, triggers.', who: 'Model', docs: 'Priority of payments' },
          { title: 'Outputs', text: 'Per tranche: cash flows, WAL, yield, losses, principal window, break-evens; deal-level: excess spread, trigger tests.', who: 'Arranger, investors' },
          { title: 'Checks', text: 'Balances roll forward, sources equal uses, results tie to the agencies\' and investors\' models.', who: 'Arranger, agencies, investors' },
        ],
      },
      investors: { who: 'Investors (often through industry-standard modelling platforms), rating agencies, arrangers.', lookFor: ['That the model matches the documents', 'Scenarios they can run themselves', 'Sensitivity tables'], show: ['A model or deal file investors can rerun', 'Scenario tables: WAL, yield, loss by tranche across CPR/CDR/severity grids', 'Reconciliation of model to rating agency results'] },
      hear: ['"Can you run the B notes at 2x base CDR with a 12-month lag?"', '"The waterfall in the model doesn\'t match the OM on the reserve top-up."'],
      mixup: { title: 'Cash-flow model vs corporate model', text: 'A corporate model forecasts a company\'s income statement, balance sheet and cash flow. A structured finance model forecasts a closed pool of assets and pays the cash through a fixed waterfall: there is no management, only rules.' },
      deeper: 'Typical checks juniors run: cash in equals cash out every period; pool and note balances roll correctly; triggers switch on and off at the right levels; results match a second, independent model. The "Run a securitisation" explainer in this chapter is a simple working version.',
      related: ['waterfall', 'wal', 'default-rate-cdr', 'rating-stress'],
    }
  );
})();
