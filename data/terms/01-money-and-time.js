/* Chapter 1: Money and time (the rest of the chapter; the first five terms are in data/terms.js). */
LIB.terms.push(
  {
    id: 'principal',
    term: 'Principal',
    aliases: ['principal', 'principal amount', 'outstanding principal'],
    chapter: 'money-and-time',
    level: 'Beginner',
    short: 'The amount of money borrowed or invested, before any interest.',
    body: 'When you take out a loan, the principal is the sum you actually received. [[interest|Interest]] is charged on whatever principal is still **outstanding** (not yet repaid), so paying back principal early reduces the interest you owe.\n\nSome loans repay principal a little at a time ([[amortisation]]); others repay it all on the last day, which is called a **bullet** repayment.',
    example: {
      intro: 'You borrow $10,000 for one year at 6% a year, and repay $2,000 of principal halfway through.',
      steps: [
        'The $10,000 is the principal.',
        'First six months: interest on $10,000 = $10,000 × 6% × ½ = **$300**.',
        'After you repay $2,000, the outstanding principal is $8,000. Second six months: $8,000 × 6% × ½ = **$240**.',
        'Total interest: $540 instead of $600. Repaying principal early saved $60.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'a', label: 'Amount borrowed', min: 1000, max: 50000, step: 1000, value: 10000, unit: 'money' },
        { id: 'r', label: 'Interest rate (per year)', min: 0, max: 15, step: 0.5, value: 6, unit: 'pct' },
        { id: 'p', label: 'Principal repaid after 6 months', min: 0, max: 100, step: 5, value: 20, fmt: (x) => x + '%' },
      ],
      draw(v, F) {
        const r = v.r / 100, early = v.a * v.p / 100, rest = v.a - early;
        const i1 = v.a * r / 2, i2 = rest * r / 2;
        return {
          stats: [
            { label: 'Total interest for the year', value: F.money(i1 + i2, 2), key: true },
            { label: 'Saved by repaying early', value: F.money(v.a * r - (i1 + i2), 2) },
          ],
          split: { parts: [{ label: 'Principal repaid early', value: early, tone: 'grey' }, { label: 'Principal repaid at the end', value: rest, tone: 'ink' }, { label: 'Interest', value: i1 + i2, tone: 'red' }], format: (x) => F.money(x, 2) },
        };
      },
    },
    hear: ['"How much principal is still outstanding on the loan?"', '"It\'s interest-only for two years, then principal starts amortising."'],
    mixup: {
      title: 'Principal vs notional',
      text: 'Principal is real money that is lent and repaid. A notional amount, used in derivatives such as an [[interest-rate-swap|interest rate swap]], is only the number that payments are calculated on: it never changes hands.',
    },
    deeper: 'On a [[bond]], the principal is the **face value** (or par value) printed on it, usually repaid in full at maturity. Bankers also say "pay down" or "prepay" for repaying principal before it is due; loan agreements say whether that is allowed, and whether a fee applies.',
    related: ['interest', 'amortisation', 'annuity', 'bond'],
  },

  {
    id: 'time-value-of-money',
    term: 'Time value of money',
    aliases: ['time value of money', 'TVM'],
    chapter: 'money-and-time',
    level: 'Beginner',
    short: 'The idea that a dollar today is worth more than the same dollar later, because today\'s dollar can earn interest in the meantime.',
    body: 'There are three reasons money now beats money later. You can invest it and earn [[interest]]. Prices tend to rise over time ([[inflation]]), so later money buys less. And a promise of future money might not be kept.\n\nEvery calculation that compares amounts at different dates rests on this idea: [[future-value|future value]], [[present-value|present value]] and [[npv|NPV]] are all ways of putting money on the same date before comparing it.',
    example: {
      intro: 'You are offered $1,000 today or $1,000 in 2 years. You can earn 4% a year.',
      steps: [
        'Take it today and invest it: $1,000 × 1.04 × 1.04 = **$1,081.60** in 2 years.',
        'So $1,000 today beats $1,000 in 2 years by $81.60.',
        'Looked at from today, $1,000 in 2 years is worth $1,000 ÷ 1.0816 = **$924.56**.',
        'You should only be indifferent if the later offer were $1,081.60.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'r', label: 'Interest you could earn (per year)', min: 0, max: 15, step: 0.5, value: 4, unit: 'pct' },
        { id: 'n', label: 'Years until the later payment', min: 1, max: 30, step: 1, value: 2, unit: 'years' },
      ],
      draw(v, F) {
        const g = Math.pow(1 + v.r / 100, v.n), pv = 1000 / g;
        return {
          stats: [
            { label: '$1,000 today grows to', value: F.money(1000 * g, 2) },
            { label: '$1,000 later is worth today', value: F.money(pv, 2), key: true },
          ],
          split: { parts: [{ label: 'Value today', value: pv, tone: 'ink' }, { label: 'Cost of waiting', value: 1000 - pv, tone: 'fill' }], format: (x) => F.money(x, 2) },
        };
      },
    },
    hear: ['"A dollar today is worth more than a dollar tomorrow."', '"Don\'t forget the time value of money: that payment is three years out."'],
    mixup: {
      title: 'Time value of money vs inflation',
      text: 'Inflation is one reason money loses value over time, but not the only one. Even with zero inflation, $1,000 today is worth more than $1,000 in a year, because today\'s money can earn interest.',
    },
    deeper: 'The two key formulas are the same equation read in two directions: **future value = today × (1 + r)^n** and **present value = future ÷ (1 + r)^n**. To separate the part of a rate that only makes up for rising prices, see [[real-interest-rate|real interest rate]].',
    related: ['present-value', 'future-value', 'compounding', 'discount-rate'],
  },

  {
    id: 'future-value',
    term: 'Future value (FV)',
    aliases: ['future value', 'FV'],
    chapter: 'money-and-time',
    level: 'Beginner',
    short: 'What an amount of money today will grow to by a future date, at a given interest rate.',
    body: '**Future value = today\'s amount × (1 + rate)^years.** It is [[compounding]] written as a formula, and it answers questions like "what will my savings be worth in 10 years?" or "how much will an unpaid debt have grown to?"\n\nThe reverse calculation, bringing future money back to today, is [[present-value|present value]].',
    example: {
      intro: '$5,000 is invested at 6% a year for 10 years.',
      steps: [
        'Growth factor: 1.06^10 = 1.7908',
        'Future value = $5,000 × 1.7908 = **$8,954.24**',
        'Of that, $3,954.24 is interest: $3,000 of simple interest ($300 a year for 10 years) plus $954.24 of interest on interest.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'a', label: 'Amount today', min: 500, max: 20000, step: 500, value: 5000, unit: 'money' },
        { id: 'r', label: 'Interest rate (per year)', min: 0, max: 15, step: 0.5, value: 6, unit: 'pct' },
        { id: 'n', label: 'Years', min: 1, max: 40, step: 1, value: 10, unit: 'years' },
      ],
      draw(v, F) {
        const g = 1 + v.r / 100, fv = v.a * Math.pow(g, v.n), pts = [];
        for (let t = 0; t <= v.n; t++) pts.push([t, v.a * Math.pow(g, t)]);
        return {
          stats: [
            { label: `Future value after ${v.n} ${v.n === 1 ? 'year' : 'years'}`, value: F.money(fv, 2), key: true },
            { label: 'Total interest earned', value: F.money(fv - v.a, 2) },
          ],
          line: {
            height: 230, directLabels: false, series: [{ name: 'Balance', points: pts, tone: 'ink' }],
            x: { min: 0, max: v.n, format: (x) => x + 'y', tipFormat: (x) => 'After ' + x + ' years', label: 'Years' },
            y: { min: 0, format: (x) => F.short(x) }, tipFormat: (x) => F.money(x, 2),
            markers: [{ x: v.n, y: fv, label: F.money(fv, 2) }], aria: 'Growth of the amount over time',
          },
        };
      },
    },
    hear: ['"What\'s the future value of that at 6%?"', '"Left alone, the debt would roll up to about $9,000 by maturity."'],
    mixup: {
      title: 'Future value vs face value',
      text: 'Face value is the amount printed on a [[bond]], repaid when it matures. Future value is a calculation of what money will grow to at a given rate. They are only the same by coincidence.',
    },
    deeper: 'When interest is added more often than once a year, use the rate per period and the number of periods. 6% a year added monthly over 10 years is 0.5% a month for 120 months: 1.005^120 = 1.8194, so $5,000 grows to **$9,096.98** instead of $8,954.24.',
    related: ['compounding', 'present-value', 'time-value-of-money', 'interest'],
  },

  {
    id: 'npv',
    term: 'NPV (net present value)',
    aliases: ['NPV', 'net present value'],
    chapter: 'money-and-time',
    level: 'Beginner',
    short: 'The present value of all the cash an investment will bring in, minus what it costs today. A positive NPV means it earns more than the return you require.',
    body: 'To work out NPV, [[discount-rate|discount]] each future cash flow back to today, add them up, and subtract the upfront cost. The discount rate is the return you require, often the company\'s cost of capital ([[wacc|WACC]]).\n\nThe rule is simple: **NPV above zero, the investment beats your required return; below zero, it doesn\'t.** Because NPV is in dollars, it also tells you how much value the investment adds.',
    example: {
      intro: 'A machine costs $10,000 today and will bring in $4,000 at the end of each of the next 3 years. You require an 8% return.',
      steps: [
        'Year 1: $4,000 ÷ 1.08 = $3,703.70',
        'Year 2: $4,000 ÷ 1.08² = $3,429.36',
        'Year 3: $4,000 ÷ 1.08³ = $3,175.33',
        'Present value of the cash coming in: $10,308.39. NPV = $10,308.39 − $10,000 = **$308.39**, so the machine is worth buying.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'c', label: 'Cost today', min: 5000, max: 15000, step: 500, value: 10000, unit: 'money' },
        { id: 'cf', label: 'Cash in each year', min: 1000, max: 8000, step: 250, value: 4000, unit: 'money' },
        { id: 'n', label: 'Number of years', min: 1, max: 10, step: 1, value: 3, unit: 'years' },
        { id: 'r', label: 'Required return', min: 0, max: 20, step: 0.5, value: 8, unit: 'pct' },
      ],
      draw(v, F) {
        const r = v.r / 100, bars = [];
        let pv = 0;
        for (let t = 1; t <= v.n; t++) {
          const p = v.cf / Math.pow(1 + r, t);
          pv += p;
          bars.push({ label: 'Y' + t, tip: 'Cash in year ' + t, parts: [{ name: 'Worth today', value: p, tone: 'ink' }, { name: 'Lost to waiting', value: v.cf - p, tone: 'fill' }] });
        }
        const npv = pv - v.c;
        return {
          stats: [
            { label: 'Present value of cash in', value: F.money(pv, 2) },
            { label: 'NPV', value: F.money(npv, 2), key: true },
          ],
          bars: { height: 200, bars, y: { format: (x) => F.short(x) }, tipFormat: (x) => F.money(x, 2), aria: 'Each year of cash, split into its value today and the part lost to waiting' },
          note: npv >= 0 ? 'NPV is positive: the investment beats the required return.' : 'NPV is negative: the investment falls short of the required return.',
        };
      },
    },
    hear: ['"The project is NPV-positive at a 10% hurdle rate."', '"What discount rate takes the NPV to zero?" (that rate is the [[irr|IRR]])'],
    mixup: {
      title: 'NPV vs profit',
      text: 'Profit simply adds up the cash: $12,000 in minus $10,000 out = $2,000. NPV discounts each payment for time, so at 8% the same machine adds only $308.39 of value.',
    },
    deeper: 'NPV depends heavily on the discount rate. At 12%, the same machine has an NPV of **−$392.67**: the future cash is worth less today, and the investment no longer clears the bar. The rate at which NPV is exactly zero is the [[irr|internal rate of return]].',
    related: ['present-value', 'discount-rate', 'irr', 'wacc', 'dcf'],
  },

  {
    id: 'irr',
    term: 'IRR (internal rate of return)',
    aliases: ['IRR', 'internal rate of return'],
    chapter: 'money-and-time',
    level: 'Beginner',
    short: 'The yearly return an investment earns, worked out from its cash flows. Technically, the discount rate at which its NPV is exactly zero.',
    body: 'IRR turns a series of cash flows (pay out now, get paid back later) into one yearly percentage you can compare with other options or with the return you require. If the IRR is above your required return, the investment is worth making.\n\nThere is no simple formula: it is found by trying discount rates until the [[npv|NPV]] reaches zero. Spreadsheets do this with an IRR function.',
    example: {
      intro: 'The same machine: it costs $10,000 and brings in $4,000 a year for 3 years.',
      steps: [
        'At 8%, NPV = +$308.39. Positive, so the true return is higher: try a higher rate.',
        'At 12%, NPV = −$392.67. Negative, so that rate is too high.',
        'At **9.70%**, NPV = $0. That is the IRR.',
        '9.70% is above the 8% you require, so the machine passes, just as the NPV said.',
      ],
    },
    visual: {
      kind: 'calc',
      caption: 'The curve shows the NPV at every discount rate. The IRR is where it crosses zero.',
      inputs: [
        { id: 'c', label: 'Cost today', min: 5000, max: 15000, step: 500, value: 10000, unit: 'money' },
        { id: 'cf', label: 'Cash in each year', min: 1000, max: 8000, step: 250, value: 4000, unit: 'money' },
        { id: 'n', label: 'Number of years', min: 1, max: 10, step: 1, value: 3, unit: 'years' },
      ],
      draw(v, F) {
        const npvAt = (r) => { let s = -v.c; for (let t = 1; t <= v.n; t++) s += v.cf / Math.pow(1 + r, t); return s; };
        let irr = null;
        if (npvAt(0) > 0) { let lo = 0, hi = 10; for (let k = 0; k < 100; k++) { const m = (lo + hi) / 2; if (npvAt(m) > 0) lo = m; else hi = m; } irr = (lo + hi) / 2; }
        const pts = [];
        for (let x = 0; x <= 30; x += 1) pts.push([x, npvAt(x / 100)]);
        const lo = Math.min(...pts.map((p) => p[1])), hi = Math.max(...pts.map((p) => p[1]));
        const step = 1000;
        return {
          stats: [
            { label: 'IRR', value: irr == null ? 'Below 0%' : F.pct(irr, 2), key: true },
            { label: 'Cash back in total', value: F.money(v.cf * v.n) },
            { label: 'Money multiple', value: (v.cf * v.n / v.c).toFixed(2) + 'x' },
          ],
          line: {
            height: 230, directLabels: false, series: [{ name: 'NPV', points: pts, tone: 'ink' }],
            x: { min: 0, max: 30, format: (x) => x + '%', tipFormat: (x) => 'Discount rate ' + x + '%', label: 'Discount rate' },
            y: { min: Math.floor(Math.min(lo, 0) / step) * step, max: Math.ceil(Math.max(hi, 0) / step) * step, format: (x) => F.short(x) }, tipFormat: (x) => F.money(x, 2),
            markers: irr != null && irr <= 0.3 ? [{ x: irr * 100, y: 0, label: 'IRR ' + F.pct(irr, 2) }] : [], aria: 'NPV at each discount rate',
          },
        };
      },
    },
    hear: ['"We\'re underwriting the deal to a 15% IRR."', '"The IRR looks great, but the money is only out for a year."'],
    mixup: {
      title: 'IRR vs MOIC',
      text: 'IRR is a yearly rate and rewards speed. [[moic|MOIC]] (multiple on invested capital) is how many times you get your money back, however long it takes. Doubling your money in 2 years is an IRR of about 41%; in 10 years it is about 7.2%. Both are a 2.0x MOIC.',
    },
    deeper: 'IRR quietly assumes that any cash you get back along the way can be reinvested at that same IRR, which may not be realistic. It can also give odd answers when cash flows switch between negative and positive more than once (there can be several IRRs). That is why professionals look at IRR and NPV together.',
    related: ['npv', 'discount-rate', 'moic', 'private-equity'],
  },

  {
    id: 'annuity',
    term: 'Annuity',
    aliases: ['annuity', 'annuities', 'perpetuity'],
    chapter: 'money-and-time',
    level: 'Beginner',
    short: 'A series of equal payments made at regular intervals for a set time, like the monthly payments on a car loan.',
    body: 'Loans with level repayments, leases, pensions and many bonds all pay annuities. Because every payment is the same, one formula gives the [[present-value|present value]] of the whole stream, instead of discounting each payment separately.\n\n**Present value of an annuity = payment × (1 − (1 + r)^−n) ÷ r**, where r is the rate per period and n the number of payments. The part after "payment ×" is called the annuity factor.',
    example: {
      intro: 'You will receive $1,000 at the end of each year for 5 years. The discount rate is 5%.',
      steps: [
        'Annuity factor = (1 − 1.05^−5) ÷ 0.05 = 4.3295',
        'Present value = $1,000 × 4.3295 = **$4,329.48**',
        'Without discounting you might say $5,000. The $670.52 difference is the cost of waiting.',
        'Turned around, the same formula sets loan payments: borrow $4,329.48 at 5% over 5 years and the level yearly payment is $1,000.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'p', label: 'Payment each year', min: 100, max: 5000, step: 100, value: 1000, unit: 'money' },
        { id: 'r', label: 'Discount rate', min: 0, max: 15, step: 0.5, value: 5, unit: 'pct' },
        { id: 'n', label: 'Number of payments', min: 1, max: 30, step: 1, value: 5, unit: 'years' },
      ],
      draw(v, F) {
        const r = v.r / 100, bars = [];
        let pv = 0;
        for (let t = 1; t <= v.n; t++) {
          const x = v.p / Math.pow(1 + r, t);
          pv += x;
          bars.push({ label: String(t), tip: 'Payment ' + t, parts: [{ name: 'Worth today', value: x, tone: 'ink' }, { name: 'Lost to waiting', value: v.p - x, tone: 'fill' }] });
        }
        return {
          stats: [
            { label: 'Present value of all payments', value: F.money(pv, 2), key: true },
            { label: 'Total paid', value: F.money(v.p * v.n) },
            { label: 'Annuity factor', value: (pv / v.p).toFixed(4) },
          ],
          bars: { height: 200, bars, y: { format: (x) => F.short(x) }, tipFormat: (x) => F.money(x, 2), aria: 'Each payment, split into its value today and the part lost to waiting' },
        };
      },
    },
    hear: ['"The lease is basically an annuity: the same rent every month for 12 years."', '"Run the annuity factor at 6% and you get the loan payment."'],
    mixup: {
      title: 'Annuity in finance vs an insurance annuity',
      text: 'In finance, an annuity is any level stream of payments. An insurance "annuity" is a product you buy with a lump sum that then pays you an income, often for life.',
    },
    deeper: 'If payments come at the start of each period instead of the end (an "annuity due"), multiply the value by (1 + r). A level payment that never ends is a **perpetuity**: its present value is simply payment ÷ r, so $1,000 a year forever at 5% is worth $20,000 today.',
    related: ['present-value', 'amortisation', 'discount-rate', 'principal'],
  },

  {
    id: 'amortisation',
    term: 'Amortisation',
    aliases: ['amortisation', 'amortization', 'amortising', 'amortizing', 'amortisation schedule', 'amortization schedule', 'repayment schedule'],
    chapter: 'money-and-time',
    level: 'Beginner',
    short: 'Paying off a loan gradually, through regular payments that cover both interest and part of the principal.',
    body: 'With an amortising loan, each payment covers the [[interest]] due for the period and repays a slice of [[principal]]. As the balance shrinks, so does the interest, and each later payment is lighter or goes more towards principal.\n\nThe table showing how every payment splits is the **amortisation schedule**. The opposite is a **bullet** loan: only interest is paid along the way, and all the principal is repaid on the final day.',
    example: {
      intro: 'You borrow $9,000 at 5% a year and repay $3,000 of principal at the end of each year.',
      steps: [
        'Year 1: interest on $9,000 = $450. Payment = $3,000 + $450 = **$3,450**. Balance left: $6,000.',
        'Year 2: interest on $6,000 = $300. Payment = **$3,300**. Balance left: $3,000.',
        'Year 3: interest on $3,000 = $150. Payment = **$3,150**. Loan repaid.',
        'Total interest: $900. With a bullet loan it would be $1,350 ($450 every year).',
      ],
    },
    visual: {
      kind: 'calc',
      caption: 'Equal slices of principal each year; the interest on top shrinks as the balance falls.',
      inputs: [
        { id: 'a', label: 'Amount borrowed', min: 1000, max: 50000, step: 1000, value: 9000, unit: 'money' },
        { id: 'r', label: 'Interest rate (per year)', min: 0, max: 15, step: 0.5, value: 5, unit: 'pct' },
        { id: 'n', label: 'Years to repay', min: 1, max: 25, step: 1, value: 3, unit: 'years' },
      ],
      draw(v, F) {
        const r = v.r / 100, slice = v.a / v.n, bars = [];
        let bal = v.a, total = 0;
        for (let t = 1; t <= v.n; t++) {
          const i = bal * r;
          total += i;
          bars.push({ label: String(t), tip: 'Year ' + t + ' payment', parts: [{ name: 'Principal', value: slice, tone: 'ink' }, { name: 'Interest', value: i, tone: 'red' }] });
          bal -= slice;
        }
        return {
          stats: [
            { label: 'First payment', value: F.money(slice + v.a * r, 2) },
            { label: 'Last payment', value: F.money(slice + slice * r, 2) },
            { label: 'Total interest', value: F.money(total, 2), key: true, note: 'bullet loan: ' + F.money(v.a * r * v.n, 2) },
          ],
          bars: { height: 200, bars, y: { format: (x) => F.short(x) }, tipFormat: (x) => F.money(x, 2), aria: 'Each year\'s payment split into principal and interest' },
        };
      },
    },
    hear: ['"The term loan amortises 10% a year, with a bullet at maturity."', '"It\'s fully amortising: nothing is left to repay at the end."'],
    mixup: {
      title: 'Amortising vs bullet',
      text: 'An amortising loan repays principal along the way. A bullet loan repays it all on the final day, so the borrower owes the full amount until the end, and the lender carries more risk for longer.',
    },
    deeper: 'Mortgages and car loans usually use **level payments** instead: the payment stays the same and the split shifts from mostly interest to mostly principal. $10,000 at 6% over 3 years costs $3,741.10 a year, of which $600 is interest in year 1 and about $212 in year 3. The level payment comes from the [[annuity]] formula.\n\nIn accounting, "amortisation" also means spreading the cost of an intangible asset, such as a patent, over its useful life: the twin of [[depreciation]].',
    related: ['principal', 'annuity', 'term-loan', 'interest'],
  },

  {
    id: 'day-count',
    term: 'Day count convention',
    aliases: ['day count convention', 'day count', 'day counts', 'Actual/360', 'Actual/365', '30/360', 'accrued interest'],
    chapter: 'money-and-time',
    level: 'Intermediate',
    short: 'The rule that says how many days of interest a period counts, and how many days make a year, so everyone calculates interest the same way.',
    body: 'Interest for a period = principal × rate × (days in the period ÷ days in the year). Markets disagree about what "days" means, so every loan and bond names its convention:\n\n**Actual/360**: count the real days and divide by 360. Used for most US dollar and euro loans and money-market rates, including loans priced off [[sofr|SOFR]]. **Actual/365**: real days over 365, common in sterling. **30/360**: every month counts as 30 days and every year as 360, common for many bonds.',
    example: {
      intro: '$10 million borrowed at 5% for a quarter that has 92 days.',
      steps: [
        'Actual/360: $10,000,000 × 5% × 92/360 = **$127,777.78**',
        'Actual/365: $10,000,000 × 5% × 92/365 = **$126,027.40**',
        '30/360 (three months of 30 days = 90 days): $10,000,000 × 5% × 90/360 = **$125,000.00**',
        'Same loan, same rate: up to $2,777.78 of difference in one quarter.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'p', label: 'Amount', min: 1e6, max: 100e6, step: 1e6, value: 10e6, unit: 'short' },
        { id: 'r', label: 'Interest rate (per year)', min: 0.25, max: 10, step: 0.25, value: 5, unit: 'pct', dp: 2 },
        { id: 'd', label: 'Days in the period', min: 1, max: 366, step: 1, value: 92, unit: 'days' },
      ],
      draw(v, F) {
        const a360 = v.p * v.r / 100 * v.d / 360, a365 = v.p * v.r / 100 * v.d / 365;
        return {
          stats: [
            { label: 'Actual/360', value: F.money(a360, 2) },
            { label: 'Actual/365', value: F.money(a365, 2) },
            { label: 'Difference', value: F.money(a360 - a365, 2), key: true },
          ],
        };
      },
    },
    hear: ['"Is that Act/360 or 30/360?"', '"Remember the loan accrues on Actual/360, so it costs a bit more than the headline rate."'],
    mixup: {
      title: 'The quoted rate vs what you really pay',
      text: 'Actual/360 divides by 360, but a year has 365 days. So a full year of interest is 365/360 of the quoted rate: a "5%" Actual/360 loan really costs 5% × 365/360 = 5.07% over a year.',
    },
    deeper: 'When you buy a bond between two coupon dates, you pay the seller the interest it has earned so far: the **accrued interest**, counted with the bond\'s day count convention. Contracts also say what happens when a payment date falls on a weekend or holiday ("business day conventions").',
    related: ['interest', 'sofr', 'coupon', 'basis-point'],
  }
);
