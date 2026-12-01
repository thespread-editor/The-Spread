/* Chapter 17: Risk management. Running example: the $100bn bank from chapter 10. */
(function () {
  /* Normal distribution helpers for the credit capital formula */
  const ncdf = (x) => { const t = 1 / (1 + 0.2316419 * Math.abs(x)), d = 0.3989423 * Math.exp(-x * x / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - p : p; };
  const ninv = (p) => { /* Acklam's approximation */
    const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239], b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572], c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783], d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
    const pl = 0.02425;
    if (p < pl) { const q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    if (p > 1 - pl) { const q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    const q = p - 0.5, r = q * q; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  };

  LIB.terms.push(
    {
      id: 'credit-risk',
      term: 'Credit risk',
      aliases: ['credit risk', 'default risk', 'unexpected loss', 'economic capital', 'credit capital', 'Vasicek', 'IRB formula', 'concentration'],
      chapter: 'risk-management',
      level: 'Intermediate',
      short: 'The risk of losing money because a borrower or counterparty doesn\'t pay what it owes. For most banks it is by far the largest risk.',
      body: 'Credit risk is measured loan by loan with [[probability-of-default|PD]], [[loss-given-default|LGD]] and [[exposure-at-default|EAD]], giving the [[expected-loss|expected loss]]. Expected losses are priced in and provisioned. The real danger is the **unexpected** loss in a bad year, when many borrowers default together because they share the same economy ([[correlation]]).\n\nBank capital rules size that bad year with a formula: given a loan\'s PD and an assumed correlation with the economy, it works out the default rate in a 1-in-1,000-year downturn. Capital covers the loss in that scenario, above the expected loss.',
      example: {
        intro: 'A company loan: PD 1%, LGD 45%. The rules assume a correlation of 20% with the wider economy.',
        steps: [
          'In an average year, expected loss = 1% × 45% = **0.45%** of the loan.',
          'In a 1-in-1,000-year downturn, the formula says the default rate for loans like this jumps to about **14.6%**.',
          'Capital needed ≈ 45% × (14.6% − 1%) ≈ **6.1%** of the loan (before an adjustment for loan maturity): over 13 times the expected loss.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'The core of the bank capital formula for loans (the "Vasicek" model), without the maturity adjustment.',
        inputs: [
          { id: 'pd', label: 'Probability of default', min: 0.1, max: 10, step: 0.1, value: 1, unit: 'pct' },
          { id: 'lgd', label: 'Loss given default', min: 10, max: 80, step: 5, value: 45, fmt: (x) => x + '%' },
          { id: 'rho', label: 'Correlation with the economy', min: 5, max: 30, step: 1, value: 20, fmt: (x) => x + '%' },
        ],
        draw(v, F) {
          const pd = v.pd / 100, r = v.rho / 100, w = ncdf((ninv(pd) + Math.sqrt(r) * ninv(0.999)) / Math.sqrt(1 - r));
          return { stats: [{ label: 'Expected loss', value: F.pct(pd * v.lgd / 100, 2) }, { label: 'Default rate in a 1-in-1,000 year', value: F.pct(w, 1) }, { label: 'Capital needed (% of loan)', value: F.pct(v.lgd / 100 * (w - pd), 1), key: true }] };
        },
      },
      hear: ['"Credit risk is 80% of our RWA."', '"Concentration to commercial real estate is the main credit risk on the book."'],
      mixup: {
        title: 'Credit risk vs counterparty risk',
        text: 'Credit risk usually means loans and bonds, where the amount owed is known. [[counterparty-risk|Counterparty risk]] is the same risk on derivatives and trades, where the amount owed depends on market moves.',
      },
      deeper: 'The formula: worst-case default rate = N[(N⁻¹(PD) + √ρ × N⁻¹(0.999)) ÷ √(1 − ρ)], where N is the normal distribution and ρ the correlation. Regulators set ρ by asset class (for corporate loans it falls from 24% to 12% as PD rises). Concentration to single names or sectors is managed with [[risk-limits|limits]], because the formula assumes a well-[[diversification|diversified]] portfolio.',
      related: ['expected-loss', 'probability-of-default', 'correlation', 'risk-weighted-assets'],
    },

    {
      id: 'market-risk',
      term: 'Market risk',
      aliases: ['market risk', 'trading risk', 'interest rate risk', 'FX risk', 'sensitivities', 'delta', 'DV01', 'mark to market'],
      chapter: 'risk-management',
      level: 'Beginner',
      short: 'The risk of losses from moves in market prices: interest rates, exchange rates, share prices, credit spreads and commodity prices.',
      body: 'Any position valued at market prices carries market risk: a trading desk\'s bonds, a bank\'s holdings of government bonds, a foreign currency balance. Risk managers measure it in two ways: **sensitivities** ("how much do we lose if rates rise 0.01%?", see DV01 under [[duration]]) and statistical measures such as [[var|VaR]]. Then they set [[risk-limits|limits]] on both.\n\nBanks also carry interest rate risk in their ordinary loans and deposits (the "banking book"), which can be very large; see [[svb-2023|SVB 2023]].',
      example: {
        intro: 'A desk holds $200m of bonds with a duration of 5, and a €50m position against the dollar.',
        steps: [
          'Rates rise 0.5%: bonds lose about 5 × 0.5% × $200m = **$5.0m**.',
          'The euro falls 2% against the dollar: the euro position loses about 2% × €50m ≈ **€1.0m** (about $1.1m).',
          'Total: roughly −$6.1m in one move: compare it with the desk\'s limits and VaR.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'b', label: 'Bond holdings', min: 0, max: 500, step: 10, value: 200, unit: 'm' },
          { id: 'd', label: 'Duration', min: 1, max: 15, step: 0.5, value: 5, unit: 'num', dp: 1 },
          { id: 'r', label: 'Change in rates', min: -150, max: 150, step: 5, value: 50, fmt: (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x) + ' bp' },
          { id: 'fx', label: 'Change in the euro', min: -10, max: 10, step: 0.5, value: -2, fmt: (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(1) + '%' },
        ],
        draw(v, F) {
          const bond = -v.b * v.d * v.r / 1e4, fx = 50 * 1.08 * v.fx / 100;
          return { stats: [{ label: 'Bonds', value: F.money(bond, 2) + 'm' }, { label: 'Euro position (in $)', value: F.money(fx, 2) + 'm' }, { label: 'Total', value: F.money(bond + fx, 2) + 'm', key: true }], note: 'The €50m position is converted at 1.08 dollars per euro.' };
        },
      },
      hear: ['"The desk\'s DV01 is about $100,000."', '"We\'re long rates risk into the meeting."'],
      mixup: {
        title: 'Trading book vs banking book',
        text: 'The trading book holds positions meant to be traded, valued at market prices daily. The banking book holds loans and deposits meant to be kept, mostly not marked to market. Both carry interest rate risk, but they are measured and capitalised differently.',
      },
      deeper: 'Sensitivities are aggregated into "greeks" for options (delta, gamma, vega) and into risk buckets by maturity for rates. Losses in a crisis come from moves bigger than models expected and from positions that can\'t be sold, which is why [[stress-test|stress tests]] complement VaR.',
      related: ['var', 'duration', 'risk-limits', 'stress-test'],
    },

    {
      id: 'liquidity-risk',
      term: 'Liquidity risk',
      aliases: ['liquidity risk', 'funding risk', 'funding liquidity', 'market liquidity', 'survival horizon', 'ALM', 'asset-liability management'],
      chapter: 'risk-management',
      level: 'Beginner',
      short: 'The risk of not having enough cash when payments fall due, or of being unable to sell assets quickly without a large loss.',
      body: 'There are two kinds. **Funding liquidity risk**: depositors and lenders withdraw or won\'t roll over their money ([[bank-run|bank run]]). **Market liquidity risk**: you can only sell assets at a deep discount because buyers have vanished. In a crisis they feed on each other.\n\nBanks manage it with buffers of liquid assets, diverse and long-dated funding, contingency funding plans, and the regulatory tests [[liquidity-coverage-ratio|LCR]] and [[nsfr|NSFR]]. A simple internal measure is the **survival horizon**: how many days of stressed outflows the liquid assets would cover.',
      example: {
        intro: 'The bank holds $30bn of liquid assets. In a stress scenario, it assumes outflows of $1.2bn a day.',
        steps: [
          'Survival horizon = $30bn ÷ $1.2bn = **25 days**.',
          'The bank\'s internal target is at least 30 days, so it is short.',
          'It can add liquid assets, lengthen its funding, or reduce flighty deposits until the horizon is back above 30 days.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'l', label: 'Liquid assets', min: 5, max: 60, step: 1, value: 30, fmt: (x) => '$' + x + 'bn' },
          { id: 'o', label: 'Stressed outflows per day', min: 0.2, max: 4, step: 0.1, value: 1.2, fmt: (x) => '$' + x.toFixed(1) + 'bn' },
        ],
        draw(v) {
          const d = v.l / v.o;
          return { stats: [{ label: 'Survival horizon', value: d.toFixed(0) + ' days', key: true }], note: d >= 30 ? 'Meets a 30-day target.' : 'Below a 30-day target: the bank needs more liquidity or more stable funding.' };
        },
      },
      hear: ['"Liquidity is fine: we\'ve got 140% LCR."', '"The market for those bonds just isn\'t there right now."'],
      mixup: {
        title: 'Liquidity vs solvency',
        text: 'A solvent firm has more assets than debts. A liquid firm can pay what\'s due today. Banks fail from illiquidity surprisingly often, even when solvent on paper, because cash needs can arrive faster than assets can be sold.',
      },
      deeper: 'Asset-liability management (ALM) teams match the timing of the bank\'s assets and liabilities and manage the interest rate risk that mismatch creates. Central banks act as lenders of last resort for solvent banks short of liquidity, against good collateral.',
      related: ['liquidity-coverage-ratio', 'nsfr', 'bank-run', 'repo'],
    },

    {
      id: 'operational-risk',
      term: 'Operational risk',
      aliases: ['operational risk', 'op risk', 'fat finger', 'cyber risk', 'conduct risk', 'fraud', 'model risk'],
      chapter: 'risk-management',
      level: 'Beginner',
      short: 'The risk of losses from failed processes, people or systems, or from external events: errors, fraud, IT failures, cyber attacks, legal breaches.',
      body: 'Unlike credit or market risk, operational risk isn\'t taken on purpose to earn a return; it comes with doing business. It ranges from a "fat finger" (typing an extra zero in a trade) to rogue traders, cyber attacks, mis-selling and a data centre outage.\n\nBanks manage it with controls (four-eyes checks, reconciliations, system limits), incident reporting, scenario analysis and insurance, and hold capital against it. Losses are rare but can be huge, especially fines and legal settlements.',
      example: {
        intro: 'A trader means to sell 1,000 shares at $50 but types 1,000,000.',
        steps: [
          'Intended trade: $50,000. Order sent: **$50m**.',
          'A pre-trade limit (say, no single order above $5m without a second approval) blocks it automatically.',
          'Without that control, the bank could lose millions buying the shares back, and disrupt the market.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['Type of event', 'Example'],
        rows: [
          ['Internal fraud', 'An employee hides losses or steals client money'],
          ['External fraud', 'Cyber theft, forged documents, payment fraud'],
          ['Employment practices and workplace safety', 'Discrimination claims, health and safety failures'],
          ['Clients, products and business practices', 'Mis-selling, market manipulation, breaches of client duty'],
          ['Damage to physical assets', 'Fire, flood, terrorism'],
          ['Business disruption and system failures', 'IT outage, failed software release'],
          ['Execution, delivery and process management', 'Fat-finger trades, missed payments, wrong data'],
        ],
      },
      hear: ['"It was an op risk event: a booking error."', '"Cyber is now the top operational risk on the register."'],
      mixup: {
        title: 'Operational risk vs credit risk',
        text: 'If a borrower can\'t pay, that\'s credit risk. If the bank forgets to register its security and so can\'t recover, that\'s operational risk: the loss came from a process failure.',
      },
      deeper: 'The seven categories above come from the Basel framework, which banks use to collect loss data. Capital for operational risk is now set with a standardised approach based mainly on the size of a bank\'s business, adjusted for its own loss history.',
      related: ['three-lines-of-defence', 'risk-limits', 'aml', 'back-office'],
    },

    {
      id: 'risk-limits',
      term: 'Risk limits (risk appetite)',
      aliases: ['risk limits', 'limit', 'limits', 'risk appetite', 'limit breach', 'utilisation', 'single name limit', 'sector limit'],
      chapter: 'risk-management',
      level: 'Beginner',
      short: 'The maximum amounts of risk a bank allows itself to take, by borrower, sector, country, desk or measure, set from the board\'s overall risk appetite.',
      body: 'The board sets a **risk appetite**: how much risk the bank is willing to take to meet its goals (for example, "no more than a 2-point fall in CET1 in a severe stress"). Risk teams translate it into **limits**: per borrower and group, per industry and country, per trading desk (VaR, sensitivities), and for liquidity.\n\nUsage against a limit is its **utilisation**. Approaching a limit triggers warnings; going over is a **breach**, which must be reported, explained and either fixed or formally approved.',
      example: {
        intro: 'The bank\'s limit for lending to aviation is $5bn. Current exposure: $4.3bn. A new $400m deal is proposed.',
        steps: [
          'Utilisation today: $4.3bn ÷ $5bn = 86%.',
          'After the deal: $4.7bn ÷ $5bn = **94%**, above an early-warning level of 90%.',
          'The deal can go ahead, but needs extra sign-off; a $800m deal would breach the limit.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'lim', label: 'Sector limit', min: 1, max: 10, step: 0.5, value: 5, fmt: (x) => '$' + x.toFixed(1) + 'bn' },
          { id: 'cur', label: 'Current exposure', min: 0, max: 10, step: 0.1, value: 4.3, fmt: (x) => '$' + x.toFixed(1) + 'bn' },
          { id: 'new', label: 'New deal', min: 0, max: 2, step: 0.1, value: 0.4, fmt: (x) => '$' + x.toFixed(1) + 'bn' },
        ],
        draw(v, F) {
          const u = (v.cur + v.new) / v.lim;
          return {
            stats: [{ label: 'Utilisation after the deal', value: F.pct(u, 0), key: true }],
            split: { parts: [{ label: 'Current', value: Math.min(v.cur, v.lim), tone: 'ink' }, { label: 'New deal', value: Math.max(0, Math.min(v.new, v.lim - v.cur)), tone: 'red' }, { label: 'Spare', value: Math.max(0, v.lim - v.cur - v.new), tone: 'fill' }], format: (x) => '$' + x.toFixed(1) + 'bn' },
            note: u > 1 ? 'Breach: the deal can\'t proceed without a limit increase.' : u > 0.9 ? 'Above the 90% early-warning level: extra approval needed.' : 'Within limits.',
          };
        },
      },
      hear: ['"We\'re close to our single-name limit on that group."', '"Any limit breach goes to the risk committee."'],
      mixup: {
        title: 'Limit vs target',
        text: 'A limit is a ceiling not to be crossed; a target is where the bank aims to be. Running constantly at the limit leaves no room for surprises, so most banks aim well inside their limits.',
      },
      deeper: 'Limits must add up coherently: desk limits within division limits within the bank-wide appetite. Large exposure rules also cap how much a bank may lend to one counterparty group, as a share of its capital.',
      related: ['credit-risk', 'market-risk', 'var', 'three-lines-of-defence'],
    },

    {
      id: 'stress-test',
      term: 'Stress test',
      aliases: ['stress test', 'stress testing', 'stress scenario', 'scenario analysis', 'reverse stress test', 'DFAST', 'CCAR', 'EBA stress test'],
      chapter: 'risk-management',
      level: 'Intermediate',
      short: 'Working out how a bank, portfolio or deal would fare in a severe but plausible scenario, such as a deep recession, to check it would survive.',
      body: 'Models like [[var|VaR]] describe normal times. Stress tests ask "what if?": unemployment doubles, house prices fall 30%, rates jump 3 points. Each scenario is turned into higher defaults and losses, lower income and higher risk-weighted assets, and the result is the capital ratio at the worst point.\n\nRegulators run stress tests on large banks every year or two (the Federal Reserve in the US, the European Banking Authority with the ECB in the EU), and results can limit dividends. Deal teams stress individual transactions too: rating agencies stress every [[tranche]] of a securitisation.',
      example: {
        intro: 'The bank has $70bn of loans, $8bn of CET1 and $60bn of RWA. Normally 1% of loans default each year, with 40% losses.',
        steps: [
          'Severe recession: defaults rise to 6% and losses on defaults to 55%: credit losses = $70bn × 6% × 55% = **$2.3bn**.',
          'Profit before losses still covers $1.5bn of that, so capital falls by about $0.8bn.',
          'CET1 ratio: $7.2bn ÷ $60bn = **12.0%** (from 13.3%), still above a 10% requirement.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'A simple bank stress test: loans $70bn, CET1 $8bn, RWA $60bn, $1.5bn of yearly profit before losses.',
        inputs: [{ id: 's', label: 'Severity of the recession', min: 0, max: 100, step: 5, value: 100, fmt: (x) => (x === 0 ? 'Normal year' : x + '%') }],
        draw(v, F) {
          const pd = 0.01 + 0.05 * v.s / 100, lgd = 0.4 + 0.15 * v.s / 100, loss = 70 * pd * lgd, cet1 = 8 - Math.max(0, loss - 1.5), ratio = cet1 / 60;
          return {
            stats: [{ label: 'Default rate', value: F.pct(pd, 1) }, { label: 'Credit losses', value: '$' + loss.toFixed(2) + 'bn' }, { label: 'CET1 ratio after', value: F.pct(ratio, 1), key: true }],
            note: (ratio >= 0.1 ? 'Above the 10% requirement.' : 'Below 10%: dividends would be restricted and capital rebuilt.') + ' Profit in good years is not added to capital here, to keep it simple.',
          };
        },
      },
      hear: ['"We pass the severely adverse scenario with 200 bps to spare."', '"Run a reverse stress test: what breaks us?"'],
      mixup: {
        title: 'Stress test vs forecast',
        text: 'A forecast is what you expect. A stress test is deliberately pessimistic: not a prediction, but a check that you would survive if things went very wrong.',
      },
      deeper: 'A **reverse stress test** works backwards: what scenario would make the bank fail? It forces attention onto hidden weak points. Stress results also feed capital buffers: in the US, the stress capital buffer is set from the stress test outcome.',
      related: ['cet1', 'credit-risk', 'var', 'basel-iii'],
    },

    {
      id: 'ifrs-9',
      term: 'IFRS 9 (expected credit loss provisions)',
      aliases: ['IFRS 9', 'expected credit loss', 'ECL', 'provisions', 'provision', 'loan loss provisions', 'impairment', 'stage 1', 'stage 2', 'stage 3', 'SICR'],
      chapter: 'risk-management',
      level: 'Intermediate',
      short: 'The international accounting rule (used outside the US) that makes banks set aside provisions for expected credit losses in advance, in three stages depending on how a loan is performing.',
      body: 'Each loan sits in one of three stages. **Stage 1** (performing): provide for the losses expected over the next 12 months. **Stage 2** (credit risk has increased significantly since the loan was made): provide for losses over the **whole remaining life**. **Stage 3** (credit-impaired, in or near default): lifetime losses, and interest is recognised only on the net amount.\n\nProvisions are an [[expected-loss|expected loss]] calculation (PD × LGD × EAD), using forecasts of the economy. Moving a loan from Stage 1 to Stage 2 can multiply its provision, which is why the trigger, a "significant increase in credit risk", matters so much.',
      example: {
        intro: 'A $10m loan with 40% LGD. Its 12-month PD is 1%; its lifetime PD is 6%.',
        steps: [
          'Stage 1: provision = $10m × 1% × 40% = **$40,000**.',
          'The borrower\'s rating falls sharply: the loan moves to Stage 2. Provision = $10m × 6% × 40% = **$240,000**.',
          'The provision rose six times without the borrower missing a single payment: the "cliff effect".',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'st', label: 'Stage', min: 1, max: 3, step: 1, value: 2, fmt: (x) => 'Stage ' + x },
          { id: 'p12', label: '12-month PD', min: 0.1, max: 10, step: 0.1, value: 1, unit: 'pct' },
          { id: 'pl', label: 'Lifetime PD', min: 0.5, max: 40, step: 0.5, value: 6, unit: 'pct' },
          { id: 'lgd', label: 'LGD', min: 10, max: 80, step: 5, value: 40, fmt: (x) => x + '%' },
        ],
        draw(v, F) {
          const pd = v.st === 1 ? v.p12 / 100 : v.st === 2 ? v.pl / 100 : 1;
          return { stats: [{ label: 'PD used', value: v.st === 3 ? '100% (in default)' : F.pct(pd, 1) }, { label: 'Provision on $10m', value: F.money(10e6 * pd * v.lgd / 100), key: true }], note: ['Stage 1: 12 months of expected losses.', 'Stage 2: lifetime expected losses.', 'Stage 3: credit-impaired; lifetime losses on a defaulted loan.'][v.st - 1] };
        },
      },
      hear: ['"Stage 2 loans went up as the outlook worsened."', '"Provisions are a big swing factor in the quarter."'],
      mixup: {
        title: 'Provisions vs capital',
        text: 'Provisions cover losses the bank **expects**, and reduce profit as they are booked. [[cet1|Capital]] covers **unexpected** losses beyond that. Higher provisions do reduce capital, through lower retained profit.',
      },
      deeper: 'Because forecasts of the economy feed provisions, banks run several scenarios (base, upside, downside) and weight them. Movements between stages are tracked closely by investors as an early sign of credit trouble. The US equivalent is [[cecl|CECL]].',
      related: ['cecl', 'expected-loss', 'probability-of-default', 'credit-risk'],
    },

    {
      id: 'cecl',
      term: 'CECL (current expected credit loss)',
      aliases: ['CECL', 'current expected credit loss', 'allowance for credit losses', 'ACL'],
      chapter: 'risk-management',
      level: 'Intermediate',
      short: 'The US accounting rule that makes lenders provide for all the credit losses they expect over a loan\'s whole life, from the day it is made.',
      body: 'CECL replaced an older "incurred loss" approach, under which banks only provided once a loss was probable, often too late. Under CECL there are no stages: every loan carries a **lifetime** expected loss provision from day one, updated as forecasts change. Large US public companies adopted it in 2020 and others by 2023.\n\nThe result is earlier, larger provisions than the old rules, especially for long loans, and a big jump in provisions when the economic outlook darkens.',
      example: {
        intro: 'A bank makes a new $10m, 5-year loan with a 6% lifetime PD and 40% LGD.',
        steps: [
          'Under CECL, it provides for lifetime expected losses immediately: $10m × 6% × 40% = **$240,000**.',
          'Under IFRS 9, the same performing loan would start in Stage 1 with 12 months of expected losses, say **$40,000**.',
          'Same loan, same risk, very different day-one provision.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'IFRS 9', 'CECL (US)'],
        rows: [
          ['Where used', 'Most countries outside the US', 'United States'],
          ['Performing loans', 'Stage 1: 12 months of expected losses', 'Lifetime expected losses'],
          ['Deteriorated loans', 'Stage 2: lifetime expected losses', 'Lifetime expected losses (no change in method)'],
          ['Cliff effect', 'Yes, when loans move from Stage 1 to Stage 2', 'No stages, so no cliff'],
          ['Day-one provision on a new loan', 'Smaller', 'Larger'],
        ],
      },
      hear: ['"The CECL reserve build hit earnings this quarter."', '"Under CECL, longer loans need bigger day-one reserves."'],
      mixup: {
        title: 'CECL vs IFRS 9',
        text: 'Both look forward and both use expected losses. The difference is timing: CECL books lifetime losses on every loan from day one; IFRS 9 books 12 months for performing loans and switches to lifetime only after credit risk rises significantly.',
      },
      deeper: 'Regulators allowed banks to phase in the capital impact of CECL over several years. In ABS and loan markets, CECL also changes how lenders and investors in some structures account for purchased assets.',
      related: ['ifrs-9', 'expected-loss', 'credit-risk', 'probability-of-default'],
    },

    {
      id: 'three-lines-of-defence',
      term: 'Three lines of defence',
      aliases: ['three lines of defence', 'three lines of defense', 'first line', 'second line', 'third line', 'internal audit', 'compliance', 'risk function'],
      chapter: 'risk-management',
      level: 'Beginner',
      short: 'The standard way banks organise risk control: the business owns its risks (first line), independent risk and compliance teams oversee them (second line), and internal audit checks the whole system (third line).',
      body: 'The **first line** is the business itself: deal teams, traders, operations. They take the risks and must run controls day to day. The **second line** (risk management, compliance) sets the rules, approves larger risks (for example through the [[credit-committee|credit committee]]) and challenges the first line, independently. The **third line**, internal audit, reports to the board and checks that both lines actually work.\n\nThe point is that nobody marks their own homework: each line has a different job and reporting line.',
      example: {
        intro: 'A new loan to a mid-sized company.',
        steps: [
          'First line: the deal team structures the loan, analyses the borrower and monitors the covenants afterwards.',
          'Second line: credit risk reviews the memo and approves it with conditions; compliance checks KYC and conflicts.',
          'Third line: a year later, internal audit samples loans to test whether approvals and monitoring followed the rules.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'First line', 'Second line', 'Third line'],
        rows: [
          ['Who', 'Business: deal teams, traders, operations', 'Risk management, compliance', 'Internal audit'],
          ['Job', 'Take and manage risk within the rules', 'Set rules, approve, monitor, challenge', 'Independently test the whole system'],
          ['Reports to', 'Business heads', 'Chief risk officer / compliance head', 'The board\'s audit committee'],
          ['Example', 'Monitoring a borrower\'s covenants', 'Approving the loan at credit committee', 'Auditing a sample of loan files'],
        ],
      },
      hear: ['"That\'s a first-line control; risk shouldn\'t be doing it."', '"Audit raised a finding on the covenant monitoring process."'],
      mixup: {
        title: 'Compliance vs risk management',
        text: 'Both sit in the second line. Compliance is about obeying laws and regulations (KYC, sanctions, market abuse, conduct). Risk management is about the financial risks the bank takes (credit, market, liquidity, operational).',
      },
      deeper: 'External auditors and regulators are sometimes called a "fourth line". The model is criticised when the lines blur or duplicate work; the key test is whether someone independent really challenges the risk-takers.',
      related: ['credit-committee', 'operational-risk', 'risk-limits', 'front-office'],
    }
  );
})();
