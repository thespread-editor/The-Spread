/* Chapter 4: Risk and numbers. */
(function () {
  /* Same random numbers on every redraw, so the picture only changes when a slider moves */
  function seeded(seed) {
    let s = seed;
    const u = () => (s = (s * 16807) % 2147483647) / 2147483647;
    return () => Math.sqrt(-2 * Math.log(u())) * Math.cos(2 * Math.PI * u());
  }
  const binom = (n, k, p) => { let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); return c * Math.pow(p, k) * Math.pow(1 - p, n - k); };

  LIB.terms.push(
    {
      id: 'average',
      term: 'Average (mean and median)',
      aliases: ['average', 'mean', 'median', 'arithmetic mean', 'geometric average', 'compound annual growth rate', 'CAGR'],
      chapter: 'risk-and-numbers',
      level: 'Beginner',
      short: 'A single number that stands for a group of numbers. The mean adds them up and divides by how many there are; the median is the middle one when they are lined up in order.',
      body: 'The **mean** is the everyday "average". The **median** is the middle value. When one number is much bigger than the rest, it drags the mean up but barely moves the median, which is why bankers often quote medians (for example, the median [[valuation-multiple|multiple]] of a peer group).\n\nAverages of **returns** hide a trap. A simple average of yearly returns overstates what you actually earn, because losses hit a bigger or smaller base than gains. The honest measure is the compound (geometric) average, also called the **CAGR** (compound annual growth rate).',
      example: {
        intro: 'A small loan book has five loans: $1m, $2m, $2m, $3m and $12m.',
        steps: [
          'Mean = ($1m + $2m + $2m + $3m + $12m) ÷ 5 = $20m ÷ 5 = **$4m**.',
          'Median = the middle loan = **$2m**. The single $12m loan pulls the mean up.',
          'Returns trap: $100 rises 50% to $150, then falls 50% to $75. The simple average return is 0%, but you lost 25%.',
          'The compound average is √(1.5 × 0.5) − 1 = **−13.4%** a year, which matches what really happened.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'big', label: 'Size of the largest loan', min: 3, max: 30, step: 1, value: 12, unit: 'm' },
          { id: 'r1', label: 'Return in year 1', min: -60, max: 60, step: 5, value: 50, fmt: (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x) + '%' },
          { id: 'r2', label: 'Return in year 2', min: -60, max: 60, step: 5, value: -50, fmt: (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x) + '%' },
        ],
        draw(v, F) {
          const mean = (1 + 2 + 2 + 3 + v.big) / 5, g = Math.sqrt((1 + v.r1 / 100) * (1 + v.r2 / 100)) - 1;
          return {
            stats: [
              { label: 'Mean loan', value: F.money(mean, 1) + 'm' },
              { label: 'Median loan', value: '$2.0m' },
              { label: 'Simple average return', value: F.pct((v.r1 + v.r2) / 200) },
              { label: 'Compound average return', value: F.pct(g), key: true, note: '$100 ends at ' + F.money(100 * (1 + v.r1 / 100) * (1 + v.r2 / 100), 2) },
            ],
          };
        },
      },
      hear: ['"Use the median: one outlier is skewing the average."', '"The fund\'s CAGR since launch is 9%."'],
      mixup: {
        title: 'Average return vs compound return',
        text: 'A simple average of +50% and −50% is 0%, but the money actually fell 25%. When returns vary, the compound average is always lower than the simple one, and it is the one that matches your account balance.',
      },
      deeper: 'A **weighted average** gives some items more say than others, for example the average interest rate of a loan book, weighted by loan size. [[wacc|WACC]] is a weighted average of the costs of debt and equity.',
      related: ['volatility', 'compounding', 'irr', 'comparable-companies'],
    },

    {
      id: 'volatility',
      term: 'Volatility',
      aliases: ['volatility', 'vol', 'standard deviation', 'implied volatility'],
      chapter: 'risk-and-numbers',
      level: 'Beginner',
      short: 'How much a price or return swings around its average, usually measured as the standard deviation of returns over a year.',
      body: 'Two investments can have the same average return and very different rides. Volatility measures the size of the swings. Technically it is the **standard deviation**: roughly, the typical distance of each result from the average.\n\nA useful rule of thumb, if returns follow a bell curve: in about two years out of three, the return lands within one volatility of the average. Volatility drives the price of [[option|options]], the size of risk measures like [[var|VaR]], and how much capital banks hold against market positions.',
      example: {
        intro: 'Two shares both average 10% a year over four years.',
        steps: [
          'Share A returns +8%, +12%, +10%, +10%. Its volatility is about **1.4%**: a smooth ride.',
          'Share B returns +30%, −10%, +25%, −5%. Its volatility is about **17.7%**: a bumpy ride.',
          'With 17.7% volatility, a "normal" year for B ranges roughly from −7.7% to +27.7%.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'One year of weekly prices for two investments that both expect +8% a year. Same random shocks, different volatility.',
        inputs: [{ id: 'vol', label: 'Volatility (per year)', min: 5, max: 60, step: 5, value: 20, fmt: (x) => x + '%' }],
        draw(v, F) {
          const z = seeded(42), mu = 0.08, a = [[0, 100]], b = [[0, 100]];
          let pa = 100, pb = 100;
          for (let w = 1; w <= 52; w++) {
            const e = z();
            pa *= Math.exp((mu - 0.5 * 0.05 * 0.05) / 52 + 0.05 * Math.sqrt(1 / 52) * e);
            pb *= Math.exp((mu - 0.5 * Math.pow(v.vol / 100, 2)) / 52 + (v.vol / 100) * Math.sqrt(1 / 52) * e);
            a.push([w, pa]); b.push([w, pb]);
          }
          return {
            stats: [{ label: 'Typical yearly range (2 years in 3)', value: F.pct(0.08 - v.vol / 100, 0) + ' to ' + F.pct(0.08 + v.vol / 100, 0), key: true }],
            line: {
              height: 240, series: [{ name: v.vol + '% volatility', label: v.vol + '% vol', points: b, tone: 'red' }, { name: '5% volatility', label: '5% vol', points: a, tone: 'grey', dash: true }],
              x: { min: 0, max: 52, format: (x) => 'W' + x, tipFormat: (x) => 'Week ' + x, label: 'Weeks' },
              y: { min: Math.floor(Math.min(...b.map((p) => p[1]), 90) / 10) * 10, format: (x) => '$' + x.toFixed(0) }, tipFormat: (x) => F.money(x, 2), aria: 'Two simulated price paths',
            },
          };
        },
      },
      hear: ['"Vol is up: the market is nervous."', '"That stock runs at about 30% annualised volatility."'],
      mixup: {
        title: 'Volatility vs risk of loss',
        text: 'Volatility counts swings up as well as down, and assumes a bell-shaped spread of results. Real markets have more extreme days than a bell curve predicts, so low volatility does not mean an investment cannot fall sharply.',
      },
      deeper: '**Historical** volatility is measured from past prices. **Implied** volatility is worked backwards from option prices: what the market expects. Daily volatility converts to yearly roughly by multiplying by √252 (the number of trading days), so 1% a day is about 16% a year.',
      related: ['average', 'var', 'option', 'diversification'],
    },

    {
      id: 'correlation',
      term: 'Correlation',
      aliases: ['correlation', 'correlated', 'correlation coefficient', 'concentration'],
      chapter: 'risk-and-numbers',
      level: 'Beginner',
      short: 'A number between −1 and +1 that measures how closely two things move together.',
      body: '**+1** means they always move in the same direction, **0** means there is no relationship, and **−1** means they always move in opposite directions. An ice-cream seller and an umbrella seller have negatively correlated sales: sunny weeks help one and hurt the other.\n\nCorrelation decides how much [[diversification]] helps. For a lender, it is the danger behind concentration: loans to ten hotels in one city are highly correlated, because one bad tourist season hits all of them at once.',
      example: {
        intro: 'Two loans each have a 10% chance of defaulting this year.',
        steps: [
          'If they are unrelated (correlation 0), the chance both default = 10% × 10% = **1%**.',
          'If they always default together (correlation +1), the chance both default is **10%**, ten times higher.',
          'Same loans, same individual risk: correlation alone changes the chance of a double loss.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'Half your money in each of two investments, each with 20% volatility.',
        inputs: [{ id: 'rho', label: 'Correlation between them', min: -1, max: 1, step: 0.1, value: 0, fmt: (x) => (x < -0.001 ? '−' : x > 0.001 ? '+' : '') + Math.abs(x).toFixed(1) }],
        draw(v) {
          const pv = (r) => 20 * Math.sqrt((1 + r) / 2), pts = [];
          for (let r = -10; r <= 10; r++) pts.push([r / 10, pv(r / 10)]);
          const now = pv(Math.round(v.rho * 10) / 10);
          return {
            stats: [{ label: 'Volatility of the mix', value: now.toFixed(1) + '%', key: true }, { label: 'Risk removed by mixing', value: (20 - now).toFixed(1) + ' points' }],
            line: {
              height: 220, directLabels: false, series: [{ name: 'Volatility of the mix', points: pts, tone: 'ink' }],
              x: { min: -1, max: 1, ticks: [-1, -0.5, 0, 0.5, 1], format: (x) => x.toFixed(1), tipFormat: (x) => 'Correlation ' + x.toFixed(1), label: 'Correlation' },
              y: { min: 0, max: 20, format: (x) => x + '%' }, tipFormat: (x) => x.toFixed(1) + '%',
              markers: [{ x: Math.round(v.rho * 10) / 10, y: now, label: now.toFixed(1) + '%' }], aria: 'Risk of a 50/50 mix at each correlation',
            },
          };
        },
      },
      hear: ['"In a crisis, correlations go to one."', '"The book is too correlated: it\'s all commercial real estate."'],
      mixup: {
        title: 'Correlation vs causation',
        text: 'Two things moving together doesn\'t mean one causes the other: both may be driven by a third factor, such as the economy. And correlations measured in calm years often jump in a crisis, just when you need diversification most.',
      },
      deeper: 'For a two-asset mix with equal weights and equal volatility σ, the mix\'s volatility is σ × √((1 + correlation) ÷ 2). At correlation 0, 20% becomes 14.1%; at −1, the risk disappears entirely. Credit models such as those behind bank capital rules include a correlation term for exactly this reason.',
      related: ['diversification', 'volatility', 'probability-of-default', 'credit-risk'],
    },

    {
      id: 'diversification',
      term: 'Diversification',
      aliases: ['diversification', 'diversified', 'diversify', 'concentration risk', 'granularity'],
      chapter: 'risk-and-numbers',
      level: 'Beginner',
      short: 'Spreading money across many different investments or borrowers, so that one bad result doesn\'t sink the whole portfolio.',
      body: 'If you lend $10m to one company and it fails, you lose a lot. Lend $1m each to ten unrelated companies and one failure costs you $1m. The **average** loss is the same, but the chance of a very bad year shrinks dramatically.\n\nDiversification works only when the investments are not too [[correlation|correlated]]. Risk specific to one company can be diversified away; risk that hits everyone at once (a recession) cannot. That is why lenders set concentration limits by borrower, industry and country.',
      example: {
        intro: 'You have $10m to lend. Each borrower has a 5% chance of defaulting, and a default loses the whole loan.',
        steps: [
          'One $10m loan: a **5%** chance of losing everything. Expected loss: $0.5m.',
          'Ten unrelated $1m loans: expected loss is still $0.5m.',
          'But the chance of losing more than $2m (three or more defaults) is only **1.2%**, and losing everything is almost impossible.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'How many loans default in a year, out of a portfolio of equal, unrelated loans.',
        inputs: [
          { id: 'n', label: 'Number of equal loans', min: 1, max: 40, step: 1, value: 10 },
          { id: 'p', label: 'Chance each defaults', min: 1, max: 20, step: 1, value: 5, fmt: (x) => x + '%' },
        ],
        draw(v, F) {
          const p = v.p / 100, bars = [];
          let tail = 0;
          for (let k = 0; k <= v.n; k++) { const pr = binom(v.n, k, p); if (k / v.n > 0.2) tail += pr; if (k <= Math.min(v.n, 15)) bars.push({ label: String(k), tip: k + (k === 1 ? ' default' : ' defaults'), parts: [{ name: 'Chance', value: pr * 100, tone: k / v.n > 0.2 ? 'red' : 'ink' }] }); }
          return {
            stats: [
              { label: 'Expected loss (any portfolio)', value: F.pct(p, 0) + ' of the money' },
              { label: 'Chance of losing more than 20%', value: tail < 0.0001 ? '< 0.01%' : F.pct(tail, 2), key: true },
            ],
            bars: { height: 200, bars, x: { label: 'Number of defaults' }, y: { format: (x) => x.toFixed(0) + '%' }, tipFormat: (x) => x.toFixed(2) + '%', aria: 'Chance of each number of defaults' },
          };
        },
      },
      hear: ['"The book is well diversified: no single name is more than 2%."', '"Don\'t put all your eggs in one basket."'],
      mixup: {
        title: 'Diversification vs lower average return',
        text: 'Diversification doesn\'t raise or lower the average outcome; it narrows the range around it. Its benefit is fewer disasters, not higher returns.',
      },
      deeper: 'In securitisation, rating agencies reward **granular** pools (thousands of small loans) because they are naturally diversified, and penalise pools where a few big borrowers dominate. The same logic sets single-name limits in bank loan books.',
      related: ['correlation', 'expected-loss', 'probability-of-default', 'securitisation'],
    },

    {
      id: 'probability-of-default',
      term: 'Probability of default (PD)',
      aliases: ['probability of default', 'PD', 'default probability', 'default rate'],
      chapter: 'risk-and-numbers',
      level: 'Beginner',
      short: 'The chance that a borrower fails to pay what it owes within a given period, usually one year.',
      body: 'Banks estimate a PD for every borrower, using its financial statements, its industry, its [[credit-rating|credit rating]] and statistical models of how similar companies have behaved. A 2% PD means that, out of 100 similar borrowers, about 2 are expected to default in the next year.\n\nPD is the first of the three ingredients of [[expected-loss|expected loss]] (with [[loss-given-default|LGD]] and [[exposure-at-default|EAD]]). It drives loan pricing, approvals and the capital banks must hold.',
      example: {
        intro: 'A bank\'s model gives a borrower a 2% one-year PD.',
        steps: [
          'Chance of surviving one year = 98%.',
          'Chance of surviving five years in a row = 0.98⁵ = 90.4%.',
          'So the chance of defaulting at some point in five years is **9.6%**, nearly five times the one-year figure.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'pd', label: 'One-year PD', min: 0.1, max: 15, step: 0.1, value: 2, unit: 'pct' },
          { id: 'n', label: 'Years', min: 1, max: 15, step: 1, value: 5, unit: 'years' },
        ],
        draw(v, F) {
          const pts = [];
          for (let t = 0; t <= 15; t++) pts.push([t, (1 - Math.pow(1 - v.pd / 100, t)) * 100]);
          const c = 1 - Math.pow(1 - v.pd / 100, v.n);
          return {
            stats: [{ label: `Chance of default within ${v.n} ${v.n === 1 ? 'year' : 'years'}`, value: F.pct(c), key: true }, { label: 'Chance of surviving', value: F.pct(1 - c) }],
            line: {
              height: 220, directLabels: false, series: [{ name: 'Cumulative chance of default', points: pts, tone: 'ink' }],
              x: { min: 0, max: 15, format: (x) => x + 'y', tipFormat: (x) => 'Within ' + x + ' years', label: 'Years' },
              y: { min: 0, format: (x) => x.toFixed(0) + '%' }, tipFormat: (x) => x.toFixed(1) + '%',
              markers: [{ x: v.n, y: c * 100, label: F.pct(c) }], aria: 'Cumulative probability of default over time',
            },
          };
        },
      },
      hear: ['"The model puts the PD at about 2%."', '"Default rates in high yield picked up this year."'],
      mixup: {
        title: 'PD vs default rate',
        text: 'A PD is a forecast for one borrower. A default rate is what actually happened across a group: "3% of high-yield issuers defaulted last year". Default rates are how PD models are checked.',
      },
      deeper: '"Default" has a precise meaning in loan agreements and regulation: typically missing a payment by more than a set number of days (90 days in bank capital rules), going bankrupt, or a distressed restructuring of the debt. Banks distinguish "through-the-cycle" PDs (averaged over good and bad years) from "point-in-time" PDs (reflecting today\'s economy).',
      related: ['loss-given-default', 'expected-loss', 'credit-rating', 'credit-risk'],
    },

    {
      id: 'loss-given-default',
      term: 'Loss given default (LGD)',
      aliases: ['loss given default', 'LGD', 'loss severity'],
      chapter: 'risk-and-numbers',
      level: 'Beginner',
      short: 'The share of the money owed that a lender loses if the borrower defaults, after recovering what it can.',
      body: 'When a borrower defaults, the lender rarely loses everything: it can sell the [[security-collateral|collateral]], claim in the bankruptcy, or negotiate. LGD is what is lost after all that, as a percentage of what was owed. **LGD = 1 − [[recovery-rate|recovery rate]].**\n\nLGD depends on how good the collateral is, where the loan ranks among creditors ([[seniority]]), and how long and costly recovery takes. Secured senior loans typically have far lower LGDs than unsecured debt.',
      example: {
        intro: 'A borrower defaults owing $10m. The loan is secured on equipment.',
        steps: [
          'The lender sells the equipment for $7.0m.',
          'Legal and sale costs: $0.5m. Net recovery: **$6.5m** (65%).',
          'Loss: $10m − $6.5m = $3.5m. LGD = **35%**.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'sale', label: 'Collateral sold for', min: 0, max: 12, step: 0.5, value: 7, unit: 'm', dp: 1 },
          { id: 'cost', label: 'Legal and sale costs', min: 0, max: 2, step: 0.1, value: 0.5, unit: 'm', dp: 1 },
        ],
        draw(v, F) {
          const rec = Math.min(10, Math.max(0, v.sale - v.cost)), lgd = (10 - rec) / 10, m = (x) => F.money(x, 1) + 'm';
          return {
            stats: [{ label: 'Recovered', value: m(rec) }, { label: 'LGD', value: F.pct(lgd, 0), key: true }],
            split: { parts: [{ label: 'Recovered', value: rec, tone: 'ink' }, { label: 'Lost', value: 10 - rec, tone: 'red' }], format: m },
            note: v.sale - v.cost > 10 ? 'Anything above the $10m owed goes back to the borrower or other creditors.' : 'Owed: $10.0m.',
          };
        },
      },
      hear: ['"We assume a 40% LGD on the unsecured piece."', '"Recoveries took three years, which pushed the effective loss up."'],
      mixup: {
        title: 'LGD vs probability of default',
        text: 'PD is whether the borrower fails; LGD is how much you lose if it does. A loan can have a high PD but a low LGD (risky borrower, excellent collateral), or the reverse.',
      },
      deeper: 'Recovery takes time, and money received in three years is worth less than money today, so LGD models discount recoveries back to the default date. In a recession, collateral values fall just when defaults rise, which pushes LGDs up ("downturn LGD").',
      related: ['probability-of-default', 'expected-loss', 'recovery-rate', 'security-collateral'],
    },

    {
      id: 'exposure-at-default',
      term: 'Exposure at default (EAD)',
      aliases: ['exposure at default', 'EAD', 'credit conversion factor', 'CCF'],
      chapter: 'risk-and-numbers',
      level: 'Intermediate',
      short: 'How much a lender will be owed at the moment a borrower defaults, including money the borrower may still draw before then.',
      body: 'For a simple loan, EAD is roughly what is outstanding. For a [[revolving-credit-facility|revolving credit facility]], it is trickier: a company heading into trouble tends to draw its unused credit lines to survive. So banks assume part of the unused amount will be drawn before default.\n\n**EAD = amount drawn + credit conversion factor (CCF) × amount not yet drawn.** The CCF is the share of the unused line expected to be drawn.',
      example: {
        intro: 'A company has a $20m revolving facility. It has drawn $8m, leaving $12m unused.',
        steps: [
          'The bank assumes 60% of the unused part would be drawn before a default.',
          'EAD = $8m + 60% × $12m = $8m + $7.2m = **$15.2m**.',
          'So the bank plans for almost twice the amount drawn today.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'lim', label: 'Facility limit', min: 5, max: 50, step: 1, value: 20, unit: 'm' },
          { id: 'dr', label: 'Drawn today', min: 0, max: 50, step: 1, value: 8, unit: 'm' },
          { id: 'ccf', label: 'Share of unused part drawn before default', min: 0, max: 100, step: 5, value: 60, fmt: (x) => x + '%' },
        ],
        draw(v, F) {
          const dr = Math.min(v.dr, v.lim), un = v.lim - dr, extra = un * v.ccf / 100, m = (x) => F.money(x, 1) + 'm';
          return {
            stats: [{ label: 'Drawn', value: m(dr) }, { label: 'EAD', value: m(dr + extra), key: true }],
            split: { parts: [{ label: 'Drawn', value: dr, tone: 'ink' }, { label: 'Expected extra drawing', value: extra, tone: 'red' }, { label: 'Never drawn', value: un - extra, tone: 'fill' }], format: m },
          };
        },
      },
      hear: ['"EAD assumes they max out the revolver before they go."', '"What CCF are we applying to the undrawn commitment?"'],
      mixup: {
        title: 'EAD vs the facility limit',
        text: 'The limit is the most the borrower can draw. EAD is the bank\'s best estimate of what it will actually be owed at default: usually between today\'s drawn amount and the full limit.',
      },
      deeper: 'For derivatives such as [[interest-rate-swap|swaps]], exposure depends on how market prices move before default, so banks model it with [[pfe|potential future exposure]] instead of a fixed CCF. Bank capital rules set standard CCFs for different products.',
      related: ['expected-loss', 'probability-of-default', 'loss-given-default', 'revolving-credit-facility'],
    },

    {
      id: 'expected-loss',
      term: 'Expected loss (EL)',
      aliases: ['expected loss', 'EL', 'unexpected loss'],
      chapter: 'risk-and-numbers',
      level: 'Beginner',
      short: 'The average loss a lender expects on a loan over a year: probability of default × loss given default × exposure at default.',
      body: '**EL = PD × LGD × EAD.** [[probability-of-default|PD]] is how likely the borrower is to fail, [[loss-given-default|LGD]] how much of the debt would be lost, and [[exposure-at-default|EAD]] how much would be owed.\n\nExpected loss is a cost of doing business: lenders build it into the [[margin]] they charge and set aside provisions for it. Losses bigger than expected in a bad year (**unexpected loss**) are what bank [[cet1|capital]] is there to absorb.',
      example: {
        intro: 'The revolving facility from the EAD example: PD 2%, LGD 35%, EAD $15.2m.',
        steps: [
          'EL = 2% × 35% × $15.2m = **$106,400** a year.',
          'As a share of the exposure: 2% × 35% = 0.70%.',
          'So the loan\'s margin needs at least 0.70% a year (70 [[basis-point|bp]]) just to cover average losses, before funding, costs and a return on capital.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'pd', label: 'Probability of default (PD)', min: 0.1, max: 15, step: 0.1, value: 2, unit: 'pct' },
          { id: 'lgd', label: 'Loss given default (LGD)', min: 5, max: 100, step: 5, value: 35, fmt: (x) => x + '%' },
          { id: 'ead', label: 'Exposure at default (EAD)', min: 1, max: 50, step: 0.1, value: 15.2, unit: 'm', dp: 1 },
        ],
        draw(v, F) {
          const el = v.pd / 100 * v.lgd / 100;
          return {
            stats: [{ label: 'Expected loss per year', value: F.money(el * v.ead * 1e6), key: true }, { label: 'As a share of exposure', value: F.bp(el), note: F.pct(el, 2) }],
          };
        },
      },
      hear: ['"Expected loss on the portfolio is about 40 bps."', '"Pricing has to cover EL plus the cost of capital."'],
      mixup: {
        title: 'Expected loss vs unexpected loss',
        text: 'Expected loss is the average year, and is covered by pricing and provisions. Unexpected loss is how much worse a bad year can be, and is covered by capital. A portfolio with the same EL can have very different unexpected losses depending on [[correlation]] and concentration.',
      },
      deeper: 'Accounting rules turn expected loss into provisions on the balance sheet: [[ifrs-9|IFRS 9]] outside the US and [[cecl|CECL]] in the US. Both look forward, so provisions rise when the economic outlook worsens, even before borrowers miss payments.',
      related: ['probability-of-default', 'loss-given-default', 'exposure-at-default', 'credit-risk'],
    },

    {
      id: 'var',
      term: 'VaR (value at risk)',
      aliases: ['VaR', 'value at risk', 'expected shortfall', 'ES'],
      chapter: 'risk-and-numbers',
      level: 'Intermediate',
      short: 'A loss amount that a portfolio should not exceed on most days. "One-day 99% VaR of $1m" means losses bigger than $1m are expected on only about 1 day in 100.',
      body: 'VaR answers "how bad is a bad day?" with three ingredients: a **time horizon** (one day, ten days), a **confidence level** (95%, 99%) and an **amount**. Trading desks have VaR limits, and banks use it to monitor and report market risk.\n\nIts big weakness: VaR says nothing about how large losses are on the days it is exceeded. A portfolio with a modest VaR can still suffer a catastrophic day.',
      example: {
        intro: 'A $50m portfolio moves by about 1% on a typical day (daily [[volatility]] 1%).',
        steps: [
          'For 99% confidence on a bell curve, losses go beyond 2.326 typical moves only 1% of the time.',
          '99% one-day VaR = 2.326 × 1% × $50m = **$1.163m**.',
          'Over a year of 250 trading days, expect about 2 or 3 days with losses bigger than that.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'size', label: 'Portfolio size', min: 5, max: 200, step: 5, value: 50, unit: 'm' },
          { id: 'vol', label: 'Daily volatility', min: 0.2, max: 4, step: 0.1, value: 1, unit: 'pct' },
          { id: 'c', label: 'Confidence level', min: 1, max: 4, step: 1, value: 3, fmt: (x) => ['95%', '97.5%', '99%', '99.5%'][x - 1] },
        ],
        draw(v, F) {
          const z = [1.645, 1.96, 2.326, 2.576][v.c - 1], conf = [0.95, 0.975, 0.99, 0.995][v.c - 1];
          return {
            stats: [
              { label: 'One-day VaR', value: F.money(z * v.vol / 100 * v.size * 1e6), key: true },
              { label: 'Days a year it should be exceeded', value: (250 * (1 - conf)).toFixed(1) },
            ],
            note: 'Teaching model: assumes daily gains and losses follow a bell curve.',
          };
        },
      },
      hear: ['"The desk is running close to its VaR limit."', '"We had three VaR breaches this quarter, more than the model allows."'],
      mixup: {
        title: 'VaR vs the worst possible loss',
        text: 'VaR is not a maximum. A 99% VaR of $1.16m says nothing about the other 1% of days, which can be far worse. That is why regulators now prefer **expected shortfall**: the average loss on the days beyond VaR.',
      },
      deeper: 'Banks calculate VaR in three main ways: assuming a bell curve (as above), replaying actual past market moves ("historical simulation"), or simulating thousands of random scenarios ("Monte Carlo"). They also **backtest**: count how often real losses exceeded VaR. Bank capital rules for trading books now use a 97.5% expected shortfall measure.',
      related: ['volatility', 'market-risk', 'stress-test', 'risk-limits'],
    }
  );
})();
