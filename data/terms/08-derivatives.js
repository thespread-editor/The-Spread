/* Chapter 8: Derivatives. The bank on the other side of client trades is always "the Bank". */
(function () {
  const sign = (x, dp, unit) => (x < -1e-9 ? '−' : x > 1e-9 ? '+' : '') + Math.abs(x).toFixed(dp) + (unit || '');
  const pfeModel = (N, T, vol, z, F) => {
    const ann = (t) => { let a = 0; for (let p = 0.25; p <= T + 1e-9; p += 0.25) if (p > t + 1e-9) a += 0.25 * Math.exp(-F * (p - t)); return a; };
    const pts = [];
    for (let i = 0; i <= 60; i++) { const t = (T * i) / 60, s = vol * Math.sqrt(t) * ann(t) * N; pts.push({ t, pfe: z * s, ee: 0.39894 * s }); }
    return pts;
  };

  LIB.terms.push(
    {
      id: 'forward',
      term: 'Forward contract',
      aliases: ['forward', 'forwards', 'forward contract', 'forward price'],
      chapter: 'derivatives',
      level: 'Beginner',
      short: 'A private agreement to buy or sell something at a price fixed today, for delivery on a future date.',
      body: 'A forward removes uncertainty: both sides know the price now, whatever happens in the market later. Usually no money changes hands at the start. On the delivery date, the buyer pays the agreed price and the seller delivers (or they simply settle the difference in cash).\n\nBoth sides are **obliged** to go through with it, which is the difference from an [[option]]. Because forwards are private contracts between two parties ("over the counter", see [[otc|OTC]]), each side is exposed to the other failing to pay: [[counterparty-risk|counterparty risk]].',
      example: {
        intro: 'An airline will need 1 million gallons of jet fuel in six months. It agrees a forward at $2.50 a gallon.',
        steps: [
          'Locked-in cost: 1,000,000 × $2.50 = **$2.5m**, whatever happens.',
          'If the market price in six months is $3.00, the airline still pays $2.50: it is $0.5m better off than without the forward.',
          'If the market price is $2.00, it still pays $2.50: $0.5m worse off. The forward traded the chance of a gain for certainty.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [{ id: 'p', label: 'Fuel price in six months (per gallon)', min: 1.5, max: 3.5, step: 0.05, value: 3, fmt: (x) => '$' + x.toFixed(2) }],
        draw(v, F) {
          const pts = [];
          for (let p = 1.5; p <= 3.5001; p += 0.1) pts.push([+p.toFixed(2), (p - 2.5) * 1e6]);
          return {
            stats: [
              { label: 'Cost without the forward', value: F.money(v.p * 1e6) },
              { label: 'Cost with the forward', value: '$2,500,000' },
              { label: 'Gain or loss on the forward', value: F.money((v.p - 2.5) * 1e6), key: true },
            ],
            line: {
              height: 210, directLabels: false, series: [{ name: 'Value of the forward to the airline', points: pts, tone: 'ink' }],
              x: { min: 1.5, max: 3.5, ticks: [1.5, 2, 2.5, 3, 3.5], format: (x) => '$' + x.toFixed(2), tipFormat: (x) => 'Fuel at $' + x.toFixed(2), label: 'Fuel price at delivery' },
              y: { min: -1e6, max: 1e6, format: (x) => F.short(x) }, tipFormat: (x) => F.money(x),
              markers: [{ x: v.p, y: (v.p - 2.5) * 1e6, label: F.short((v.p - 2.5) * 1e6) }], aria: 'Value of the forward at each fuel price',
            },
          };
        },
      },
      hear: ['"We\'ve hedged 70% of next year\'s fuel with forwards."', '"The client wants to lock in the rate with a forward."'],
      mixup: {
        title: 'Forward vs futures',
        text: 'A forward is a private, tailor-made contract. A [[futures-contract|futures contract]] does the same job but is standardised, traded on an exchange and settled every day through a clearing house, which removes most counterparty risk.',
      },
      deeper: 'The forward price is not a forecast. It comes from today\'s price plus the cost of "carrying" the asset until delivery (interest, storage) minus any income it pays. For currencies, see [[fx-forward|FX forward]] and [[interest-rate-parity|interest rate parity]].',
      related: ['futures-contract', 'option', 'hedging', 'fx-forward'],
    },

    {
      id: 'futures-contract',
      term: 'Futures contract',
      aliases: ['futures', 'future', 'futures contract', 'variation margin', 'initial margin', 'margin call'],
      chapter: 'derivatives',
      level: 'Beginner',
      short: 'A standardised forward contract traded on an exchange, where gains and losses are settled in cash every day through a clearing house.',
      body: 'Futures exist on oil, wheat, gold, stock indices, government bonds and interest rates (SOFR futures, for example). Each contract has a fixed size and delivery date, so buyers and sellers can trade them easily.\n\nEvery trade goes through a **clearing house**, which stands between buyer and seller ([[clearing]]). To make that safe, each side deposits **initial margin** at the start, and every day the losing side pays its loss to the winning side (**variation margin**). If your margin account falls too low, you get a **margin call** and must top it up.',
      example: {
        intro: 'You buy one oil futures contract for 1,000 barrels at $80 a barrel and deposit $8,000 of initial margin.',
        steps: [
          'Day 1: price falls to $78. You pay $2 × 1,000 = **$2,000**; your margin account drops to $6,000.',
          'Day 2: price rises to $81. You receive $3 × 1,000 = **$3,000**; account at $9,000.',
          'Net result so far: +$1,000, settled day by day rather than all at the end.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'One contract of 1,000 barrels bought at $80, with $8,000 of initial margin. A margin call comes if the account falls below $6,000.',
        inputs: [
          { id: 'd1', label: 'Price at end of day 1', min: 70, max: 90, step: 0.5, value: 78, fmt: (x) => '$' + x.toFixed(2) },
          { id: 'd2', label: 'Price at end of day 2', min: 70, max: 90, step: 0.5, value: 81, fmt: (x) => '$' + x.toFixed(2) },
          { id: 'd3', label: 'Price at end of day 3', min: 70, max: 90, step: 0.5, value: 81, fmt: (x) => '$' + x.toFixed(2) },
        ],
        draw(v, F) {
          let acc = 8000, prev = 80, calls = 0;
          const flows = [v.d1, v.d2, v.d3].map((p) => { const f = (p - prev) * 1000; prev = p; acc += f; if (acc < 6000) { calls += 8000 - acc; acc = 8000; } return f; });
          return {
            stats: [
              { label: 'Day 1 / 2 / 3 cash', value: flows.map((f) => F.money(f)).join(' / ') },
              { label: 'Total gain or loss', value: F.money((v.d3 - 80) * 1000), key: true },
              { label: 'Topped up after margin calls', value: F.money(calls) },
            ],
          };
        },
      },
      hear: ['"We hedge the rate exposure with SOFR futures."', '"The fund got a margin call after the sell-off."'],
      mixup: {
        title: 'Margin (futures) vs margin (loans)',
        text: 'In futures, margin is collateral you deposit to cover possible losses. In lending, the [[margin]] is the interest a bank charges above the benchmark rate. Same word, unrelated meanings.',
      },
      deeper: 'Most futures are closed out before delivery: the holder simply sells an equal contract and keeps the gain or loss. Because profits and losses are paid daily, the clearing house is never owed more than about one day\'s move, which is why exchange-traded derivatives carry far less [[counterparty-risk|counterparty risk]] than private ones.',
      related: ['forward', 'clearing', 'hedging', 'counterparty-risk'],
    },

    {
      id: 'option',
      term: 'Option',
      aliases: ['option', 'options', 'call option', 'put option', 'call', 'put', 'strike', 'strike price', 'premium', 'Black-Scholes', 'greeks'],
      chapter: 'derivatives',
      level: 'Beginner',
      short: 'A contract giving the buyer the right, but not the obligation, to buy (a call) or sell (a put) something at a fixed price on or before a set date. The buyer pays a premium for that right.',
      body: 'The fixed price is the **strike**. A **call** pays off if the price ends above the strike; a **put** pays off if it ends below. If the option is not worth using, the buyer simply lets it expire and loses only the premium. The seller keeps the premium but takes on the obligation.\n\nOptions work like insurance: limited cost, protection against a big move. They are priced with models (the best known is Black–Scholes) that depend on the price today, the strike, time, interest rates and, above all, [[volatility]]: the more the price might move, the more the option is worth. An [[interest-rate-cap|interest rate cap]] is a series of options on an interest rate.',
      example: {
        intro: 'You buy a call option on a share with a strike of $100, expiring in three months, for a premium of $5.',
        steps: [
          'If the share ends at $120, you buy at $100 and could sell at $120: payoff $20, profit **$15** after the premium.',
          'If it ends at $95, buying at $100 makes no sense. You let the option expire: loss **$5**, the premium.',
          'Break-even: $100 + $5 = **$105**.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'type', label: 'Option type', min: 1, max: 2, step: 1, value: 1, fmt: (x) => (x === 1 ? 'Call (right to buy)' : 'Put (right to sell)') },
          { id: 'k', label: 'Strike', min: 80, max: 120, step: 1, value: 100, fmt: (x) => '$' + x },
          { id: 'prem', label: 'Premium paid', min: 1, max: 15, step: 0.5, value: 5, fmt: (x) => '$' + x.toFixed(2) },
          { id: 's', label: 'Share price at expiry', min: 60, max: 140, step: 1, value: 120, fmt: (x) => '$' + x },
        ],
        draw(v, F) {
          const pay = (s) => (v.type === 1 ? Math.max(s - v.k, 0) : Math.max(v.k - s, 0)) - v.prem;
          const pts = [];
          for (let s = 60; s <= 140; s += 2) pts.push([s, pay(s)]);
          return {
            stats: [{ label: 'Profit or loss', value: F.money(pay(v.s), 2), key: true }, { label: 'Break-even price', value: F.money(v.type === 1 ? v.k + v.prem : v.k - v.prem, 2) }],
            line: {
              height: 220, directLabels: false, series: [{ name: 'Profit at expiry', points: pts, tone: 'ink' }],
              x: { min: 60, max: 140, format: (x) => '$' + x, tipFormat: (x) => 'Share at $' + x, label: 'Share price at expiry' },
              y: { min: -20, max: 60, format: (x) => '$' + x }, tipFormat: (x) => F.money(x, 2),
              markers: [{ x: v.s, y: pay(v.s), label: F.money(pay(v.s), 2) }], aria: 'Profit of the option at each share price',
            },
          };
        },
      },
      hear: ['"We bought puts to protect the portfolio."', '"The option is deep in the money."'],
      mixup: {
        title: 'Option vs forward',
        text: 'A [[forward]] obliges both sides to trade, so it can lose money as well as gain. An option gives the buyer a choice: the most the buyer can lose is the premium. That flexibility is why options cost money upfront and forwards usually don\'t.',
      },
      deeper: 'Traders describe an option\'s sensitivities with the **greeks**: delta (to the underlying price), gamma (how delta changes), vega (to volatility), theta (to the passing of time) and rho (to interest rates). "In the money" means exercising would pay off today; "out of the money" means it wouldn\'t.',
      related: ['volatility', 'interest-rate-cap', 'forward', 'hedging'],
    },

    {
      id: 'interest-rate-swap',
      term: 'Interest rate swap',
      aliases: ['interest rate swap', 'swap', 'swaps', 'IRS', 'swap rate', 'pay fixed', 'receive fixed', 'notional', 'mark-to-market', 'MTM'],
      chapter: 'derivatives',
      level: 'Beginner',
      short: 'A contract in which two parties exchange interest payments on the same amount: typically one pays a fixed rate and the other pays a floating rate.',
      body: 'The classic use: a company has a floating-rate loan and wants certainty. It enters a swap with the Bank in which it **pays fixed** and **receives floating** ([[sofr|SOFR]]). The floating payment it receives cancels out the floating interest on its loan, leaving it with a fixed cost.\n\nThe amount the payments are calculated on (the **notional**) is never exchanged. On day one the fixed rate is set so the swap is worth nothing to either side. After that its value moves with rates: if rates fall, the company is paying above market and owes the Bank money on the swap. That is why the Bank must measure its [[pfe|potential future exposure]].',
      example: {
        intro: 'A company has a $50m loan at SOFR + 2.00%. It swaps: it pays 3.75% fixed to the Bank and receives SOFR.',
        steps: [
          'All-in cost = SOFR + 2.00% (loan) − SOFR (received) + 3.75% (paid) = **5.75%**, whatever SOFR does.',
          'If SOFR is 5%: loan 7%, swap nets +1.25% to the company → 5.75%.',
          'If SOFR is 3%: loan 5%, swap nets −0.75% → 5.75%. The company gave up the benefit of falling rates for certainty.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [{ id: 's', label: 'SOFR', min: 0, max: 8, step: 0.25, value: 5, unit: 'pct', dp: 2 }],
        draw(v) {
          const un = [], sw = [];
          for (let s = 0; s <= 8; s += 0.5) { un.push([s, s + 2]); sw.push([s, 5.75]); }
          return {
            stats: [
              { label: 'Loan rate (unhedged)', value: (v.s + 2).toFixed(2) + '%' },
              { label: 'Swap: company receives − pays', value: sign(v.s - 3.75, 2, '%') },
              { label: 'All-in fixed cost', value: '5.75%', key: true },
            ],
            line: {
              height: 220, series: [{ name: 'With the swap', label: 'Swapped', points: sw, tone: 'red' }, { name: 'Without', label: 'Unhedged', points: un, tone: 'grey', dash: true }],
              x: { min: 0, max: 8, format: (x) => x + '%', tipFormat: (x) => 'SOFR ' + x.toFixed(2) + '%', label: 'SOFR' },
              y: { min: 0, max: 10, format: (x) => x + '%' }, tipFormat: (x) => x.toFixed(2) + '%', aria: 'Borrowing cost with and without the swap',
            },
          };
        },
      },
      hear: ['"The client wants to swap the loan to fixed."', '"The swap is out of the money for the client after the rally."'],
      mixup: {
        title: 'Swap vs cap',
        text: 'A swap fixes the rate both ways, costs nothing upfront, and exposes the Bank to the client\'s credit. An [[interest-rate-cap|interest rate cap]] only protects against rises, keeps the benefit of falling rates, and costs an upfront premium. The [[pfe|PFE]] entry shows why the Bank treats the two so differently.',
      },
      deeper: 'The value of a swap at any time is its **mark-to-market** (MTM): the present value of the remaining fixed payments minus the floating ones. If the loan is repaid early, the swap must be terminated at its MTM, which can mean a break payment. The swap rate quoted to a client includes the Bank\'s charges for credit risk ([[cva|CVA]]) and capital.',
      related: ['interest-rate-cap', 'pfe', 'counterparty-risk', 'isda', 'sofr'],
    },

    {
      id: 'interest-rate-cap',
      term: 'Interest rate cap',
      aliases: ['interest rate cap', 'cap', 'caps', 'caplet', 'rate cap'],
      chapter: 'derivatives',
      level: 'Beginner',
      short: 'An option that pays out whenever a floating interest rate rises above a set level (the strike). It caps a borrower\'s rate, in exchange for an upfront premium.',
      body: 'A cap is a series of [[option|options]], one per interest period (each is a "caplet"). In any period when SOFR is above the strike, the cap pays the borrower the difference × the notional × the period length. The borrower\'s rate effectively can\'t go above the strike plus its margin.\n\nUnlike a [[interest-rate-swap|swap]], the borrower still benefits if rates fall. The cost is the **premium**, paid upfront. Lenders often require a cap on floating-rate real estate and asset-backed loans, so that a rate spike can\'t make the loan unaffordable.',
      example: {
        intro: 'A company has a $50m loan at SOFR + 2.00%, and buys a 3-year cap with a 5% strike.',
        steps: [
          'A quarter when SOFR is 6.5%: the cap pays (6.5% − 5%) × $50m × 90/360 = **$187,500**.',
          'The company pays 8.5% on the loan but receives 1.5% from the cap: net **7.0%**, the most it can pay (plus the premium).',
          'A quarter when SOFR is 3%: the cap pays nothing, and the company simply pays 5%.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 's', label: 'SOFR this quarter', min: 0, max: 9, step: 0.25, value: 6.5, unit: 'pct', dp: 2 },
          { id: 'k', label: 'Cap strike', min: 2, max: 8, step: 0.25, value: 5, unit: 'pct', dp: 2 },
        ],
        draw(v, F) {
          const un = [], cp = [];
          for (let s = 0; s <= 9; s += 0.5) { un.push([s, s + 2]); cp.push([s, Math.min(s, v.k) + 2]); }
          return {
            stats: [{ label: 'Cap pays this quarter', value: F.money(Math.max(0, v.s - v.k) / 100 * 50e6 * 90 / 360), key: true }, { label: 'Net rate (before premium)', value: (Math.min(v.s, v.k) + 2).toFixed(2) + '%' }],
            line: {
              height: 220, series: [{ name: 'With the cap', label: 'Capped', points: cp, tone: 'red' }, { name: 'Without', label: 'Unhedged', points: un, tone: 'grey', dash: true }],
              x: { min: 0, max: 9, format: (x) => x + '%', tipFormat: (x) => 'SOFR ' + x.toFixed(2) + '%', label: 'SOFR' },
              y: { min: 0, max: 12, format: (x) => x + '%' }, tipFormat: (x) => x.toFixed(2) + '%', aria: 'Borrowing cost with and without the cap',
            },
          };
        },
      },
      hear: ['"The lender requires a cap struck at 5%."', '"Caps got expensive when rate volatility jumped."'],
      mixup: {
        title: 'Cap vs swap, from the Bank\'s side',
        text: 'Once the premium is paid, the client can never owe the Bank anything under a cap: only the Bank can owe the client. So a cap creates almost no [[counterparty-risk|counterparty risk]] for the Bank, while a swap can. That is why swaps need a credit line and caps usually don\'t.',
      },
      deeper: 'The premium depends on how far the strike is above expected rates, how long the cap lasts, and above all on rate [[volatility]]. A higher strike is cheaper but protects less. Buying a cap and selling a [[interest-rate-floor|floor]] together (a "collar") can reduce or cancel the premium.',
      related: ['interest-rate-swap', 'interest-rate-floor', 'option', 'sofr'],
    },

    {
      id: 'interest-rate-floor',
      term: 'Interest rate floor',
      aliases: ['interest rate floor', 'floor', 'floors', 'SOFR floor', 'collar'],
      chapter: 'derivatives',
      level: 'Beginner',
      short: 'The mirror image of a cap: something that stops a floating rate from going below a set level. It protects whoever receives the interest.',
      body: 'A floor appears in two forms. As a **derivative**, it is an option that pays its buyer when a floating rate falls below the strike, used by investors and lenders to protect their income. As a **loan clause**, a "SOFR floor" says the benchmark is treated as at least, say, 0.50% when calculating interest, even if the real rate is lower.\n\nLoan floors became common when rates sat near (or below) zero: lenders wanted a minimum return. A borrower who hedges a floored loan with a swap must make sure the swap has a matching floor, or the hedge won\'t fit.',
      example: {
        intro: 'A $20m loan pays SOFR + 3.00%, with a 0.50% SOFR floor. SOFR falls to 0.25%.',
        steps: [
          'Without the floor: 0.25% + 3.00% = 3.25%.',
          'With the floor, SOFR counts as 0.50%: rate = **3.50%**.',
          'Extra cost to the borrower: 0.25% × $20m = **$50,000 a year**.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 's', label: 'Actual SOFR', min: -0.5, max: 3, step: 0.05, value: 0.25, fmt: (x) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2) + '%' },
          { id: 'f', label: 'Floor', min: 0, max: 2, step: 0.25, value: 0.5, unit: 'pct', dp: 2 },
        ],
        draw(v, F) {
          const used = Math.max(v.s, v.f);
          return {
            stats: [{ label: 'SOFR used', value: used.toFixed(2) + '%' }, { label: 'Loan rate', value: (used + 3).toFixed(2) + '%' }, { label: 'Extra cost per year', value: F.money((used - v.s) / 100 * 20e6), key: true }],
          };
        },
      },
      hear: ['"The loan has a zero floor on SOFR."', '"We sold a floor to pay for the cap: a costless collar."'],
      mixup: {
        title: 'Floor vs cap',
        text: 'A [[interest-rate-cap|cap]] protects the payer of interest against high rates. A floor protects the receiver of interest against low rates. A borrower buys caps; a lender or investor buys floors.',
      },
      deeper: 'A **collar** combines a bought cap and a sold floor: the borrower\'s rate stays between the two strikes, and the premium received for the floor pays for some or all of the cap.',
      related: ['interest-rate-cap', 'interest-rate-swap', 'sofr', 'margin'],
    },

    {
      id: 'cds',
      term: 'CDS (credit default swap)',
      aliases: ['CDS', 'credit default swap', 'credit default swaps', 'CDS spread', 'protection buyer', 'protection seller'],
      chapter: 'derivatives',
      level: 'Intermediate',
      short: 'A contract that works like insurance against a borrower defaulting: the buyer pays a yearly fee, and the seller pays out if the borrower defaults.',
      body: 'The **protection buyer** pays a regular premium (the CDS spread, in [[basis-point|basis points]] of the notional). If the named borrower (the "reference entity") defaults, the **protection seller** pays the notional minus what the borrower\'s debt is still worth, so the buyer is made whole.\n\nBanks use CDS to reduce their exposure to a large borrower without selling the loan; investors use them to bet on or against a company\'s credit. CDS spreads are watched as a live market price of default risk.',
      example: {
        intro: 'The Bank has lent $10m to a company and buys 5-year protection on $10m at a CDS spread of 150 bp.',
        steps: [
          'Yearly premium = 1.50% × $10m = **$150,000**.',
          'The company defaults, and its debt is valued at 40 cents on the dollar.',
          'The protection seller pays $10m × (1 − 40%) = **$6m**, roughly the Bank\'s loss on the loan.',
          'Rule of thumb: spread ≈ yearly default probability × (1 − recovery), so 150 bp implies about 2.5% a year.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'n', label: 'Notional protected', min: 1, max: 100, step: 1, value: 10, unit: 'm' },
          { id: 's', label: 'CDS spread', min: 25, max: 1000, step: 25, value: 150, unit: 'bp' },
          { id: 'r', label: 'Recovery if it defaults', min: 0, max: 80, step: 5, value: 40, fmt: (x) => x + '%' },
        ],
        draw(v, F) {
          return {
            stats: [
              { label: 'Premium per year', value: F.money(v.n * 1e6 * v.s / 1e4) },
              { label: 'Payout on default', value: F.money(v.n * 1e6 * (1 - v.r / 100)) },
              { label: 'Implied yearly default probability', value: F.pct(v.s / 1e4 / (1 - v.r / 100)), key: true },
            ],
            note: v.r >= 80 ? 'With high recovery, even a small spread implies a high default probability.' : '',
          };
        },
      },
      hear: ['"Their 5-year CDS blew out to 400."', '"We bought protection to hedge the single-name exposure."'],
      mixup: {
        title: 'CDS vs insurance',
        text: 'Unlike insurance, you don\'t need to own the debt to buy CDS protection, and CDS aren\'t regulated as insurance. The seller must also be able to pay when defaults happen, which is itself a [[counterparty-risk|counterparty risk]].',
      },
      deeper: 'CDS are documented under [[isda|ISDA]] standards, which define the "credit events" that trigger a payout (bankruptcy, failure to pay, certain restructurings) and run an auction after a default to set the recovery price for all contracts at once. Much CDS trading is now centrally [[clearing|cleared]].',
      related: ['spread', 'recovery-rate', 'counterparty-risk', 'isda'],
    },

    {
      id: 'counterparty-risk',
      term: 'Counterparty risk',
      aliases: ['counterparty risk', 'counterparty credit risk', 'CCR', 'netting', 'close-out netting', 'replacement cost'],
      chapter: 'derivatives',
      level: 'Beginner',
      short: 'The risk that the other side of a financial contract fails before it has paid what it owes.',
      body: 'With a loan, the risk only runs one way: the borrower owes the bank. With a derivative, it can run **either way**, and its size changes every day with markets. A swap can be worth $2m to the Bank today and owe the client $1m next month.\n\nIf the client defaults while owing the Bank on a derivative, the Bank loses that amount and also has to replace the hedge it had put in place, at current prices. The main defences are **netting** (adding up all trades with the client into one amount), **collateral** ([[csa|CSA]]) and central [[clearing]].',
      example: {
        intro: 'The Bank has two trades with a company under the same [[isda|ISDA]] agreement. Rates have fallen.',
        steps: [
          'Trade A, a swap: the company owes the Bank $2.0m.',
          'Trade B, an FX forward: the Bank owes the company $0.5m.',
          'Without netting, the Bank would be owed $2.0m and still have to pay $0.5m. With netting, the Bank\'s exposure is **$1.5m**.',
          'If the company had posted $1.0m of collateral, the remaining exposure would be **$0.5m**.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'a', label: 'Trade A: value to the Bank', min: -5, max: 5, step: 0.25, value: 2, fmt: (x) => sign(x, 2) + 'm' },
          { id: 'b', label: 'Trade B: value to the Bank', min: -5, max: 5, step: 0.25, value: -0.5, fmt: (x) => sign(x, 2) + 'm' },
          { id: 'c', label: 'Collateral held by the Bank', min: 0, max: 5, step: 0.25, value: 0, unit: 'm', dp: 2 },
        ],
        draw(v, F) {
          const gross = Math.max(0, v.a) + Math.max(0, v.b), net = Math.max(0, v.a + v.b), after = Math.max(0, net - v.c), m = (x) => F.money(x, 2) + 'm';
          return {
            stats: [{ label: 'Exposure without netting', value: m(gross) }, { label: 'With netting', value: m(net) }, { label: 'After collateral', value: m(after), key: true }],
          };
        },
      },
      hear: ['"Counterparty risk on the swap needs a credit line."', '"Netting cuts our exposure to them by half."'],
      mixup: {
        title: 'Counterparty risk vs credit risk on a loan',
        text: 'Both are the risk of not being paid. On a loan the amount at risk is known (what was lent). On a derivative it depends on future market moves, so it has to be estimated, for example with [[pfe|PFE]].',
      },
      deeper: 'The failure of a major dealer in 2008 showed how counterparty risk can spread: firms suddenly owed money on derivatives by a bankrupt counterparty had to replace thousands of hedges at once. Reforms since then pushed standard derivatives into central [[clearing]] and required collateral on the rest.',
      related: ['pfe', 'cva', 'csa', 'isda', 'clearing'],
    },

    {
      id: 'pfe',
      term: 'PFE (potential future exposure)',
      aliases: ['PFE', 'potential future exposure', 'expected exposure', 'EE', 'exposure profile', 'derivative line'],
      chapter: 'derivatives',
      level: 'Advanced',
      short: 'A high-end estimate of how much a counterparty could owe the Bank on a derivative at future dates, at a chosen confidence level such as 95%.',
      body: 'Today a new swap is worth zero, but its value will drift as rates move. PFE asks: at each future date, how large could the amount the client owes us get, in all but the worst few percent of scenarios? Risk teams simulate thousands of rate paths, revalue the trade on each, keep only the amounts owed to the Bank, and take the 95th or 99th percentile.\n\nFor a swap, the PFE profile is **hump-shaped**: rates have more time to move as the swap ages, but fewer payments remain, so the peak usually comes about a third of the way through. The Bank\'s credit team approves a derivative credit line sized to that peak, alongside any loan.',
      example: {
        intro: 'A 5-year, $50m interest rate swap with a client. Rates move by about 1 percentage point a year (rate volatility). Confidence level 95%.',
        steps: [
          'PFE starts at zero (the swap is worth nothing on day one).',
          'It peaks at about **$3.5m** (7% of the notional), roughly two years in.',
          'It falls back to zero at maturity, as the remaining payments run out.',
          'Average ("expected") exposure is much lower, about $0.6m over the life: that drives the [[cva|CVA]] charge.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'Teaching model: rates follow a simple random walk with constant volatility; quarterly payments.',
        inputs: [
          { id: 'n', label: 'Notional', min: 10, max: 200, step: 10, value: 50, unit: 'm' },
          { id: 't', label: 'Term', min: 2, max: 10, step: 1, value: 5, unit: 'years' },
          { id: 'vol', label: 'Rate volatility (per year)', min: 50, max: 150, step: 10, value: 100, unit: 'bp' },
          { id: 'c', label: 'Confidence level', min: 1, max: 3, step: 1, value: 1, fmt: (x) => ['95%', '97.5%', '99%'][x - 1] },
        ],
        draw(v, F) {
          const z = [1.645, 1.96, 2.326][v.c - 1], pts = pfeModel(v.n * 1e6, v.t, v.vol / 1e4, z, 0.0375);
          const pk = pts.reduce((a, b) => (b.pfe > a.pfe ? b : a), pts[0]);
          return {
            stats: [{ label: 'Peak PFE', value: F.short(pk.pfe, 2), key: true, note: 'after ' + pk.t.toFixed(1) + ' years, ' + F.pct(pk.pfe / (v.n * 1e6)) + ' of notional' }],
            line: {
              height: 230, series: [{ name: 'PFE', points: pts.map((p) => [p.t, p.pfe]), tone: 'red', area: true }, { name: 'Expected exposure', label: 'Expected', points: pts.map((p) => [p.t, p.ee]), tone: 'ink' }],
              x: { min: 0, max: v.t, format: (x) => x.toFixed(0) + 'y', tipFormat: (x) => 'Year ' + x.toFixed(2), label: 'Time into the swap' },
              y: { min: 0, format: (x) => F.short(x) }, tipFormat: (x) => F.short(x, 2), aria: 'Exposure profile of the swap over time',
            },
          };
        },
      },
      hear: ['"Peak PFE on the swap is about 7% of notional."', '"Credit needs to approve a derivative line before we can trade."'],
      mixup: {
        title: 'PFE vs expected exposure',
        text: 'PFE is a bad-case number (95th or 99th percentile): it sizes the credit limit. Expected exposure is the average of the positive values: it drives the cost of the credit risk ([[cva|CVA]]). PFE is always the larger of the two.',
      },
      deeper: 'For an [[interest-rate-cap|interest rate cap]] sold to a client, PFE is about zero once the premium is paid, because the client can never owe the Bank. Collateral under a [[csa|CSA]] shrinks PFE to roughly the move possible over a few days. Regulators use a standardised version of this measure (SA-CCR) for bank capital.',
      related: ['counterparty-risk', 'cva', 'interest-rate-swap', 'csa'],
    },

    {
      id: 'cva',
      term: 'CVA (credit valuation adjustment)',
      aliases: ['CVA', 'credit valuation adjustment', 'xVA', 'DVA', 'FVA'],
      chapter: 'derivatives',
      level: 'Advanced',
      short: 'The price of a counterparty\'s default risk on a derivative: the amount the Bank deducts from a trade\'s value, and builds into the client\'s rate, to cover the chance the client defaults while owing it money.',
      body: 'A swap with a risk-free counterparty and the same swap with a risky company are not worth the same to the Bank: with the company, there\'s a chance of losing what it owes. CVA puts a price on that.\n\nIn words: **CVA ≈ expected exposure × probability of default × loss given default, added up over the life of the trade and discounted**. In practice, a quick estimate is average [[pfe|expected exposure]] × the client\'s credit spread × years. Banks charge it upfront by adding a few basis points to the swap rate, and a dedicated desk manages the resulting risk.',
      example: {
        intro: 'The 5-year, $50m swap: average expected exposure about $0.6m. The client\'s credit spread is 2.5% a year.',
        steps: [
          'CVA ≈ $0.6m × 2.5% × 5 years = **$75,000** (ignoring discounting).',
          'Spread over the swap\'s life: the swap\'s payments are worth about $4.5 per $1 of yearly rate, so $75,000 ÷ ($50m × 4.54) ≈ 0.033%.',
          'So the Bank adds about **3 bp** to the fixed rate quoted to the client.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'ee', label: 'Average expected exposure', min: 0.1, max: 3, step: 0.1, value: 0.6, unit: 'm', dp: 1 },
          { id: 's', label: 'Client credit spread', min: 25, max: 800, step: 25, value: 250, unit: 'bp' },
          { id: 't', label: 'Term', min: 1, max: 10, step: 1, value: 5, unit: 'years' },
        ],
        draw(v, F) {
          const cva = v.ee * 1e6 * v.s / 1e4 * v.t;
          let ann = 0;
          for (let p = 0.25; p <= v.t + 1e-9; p += 0.25) ann += 0.25 * Math.exp(-0.0375 * p);
          return { stats: [{ label: 'CVA', value: F.money(cva), key: true }, { label: 'Added to the swap rate', value: (cva / (50e6 * ann) * 1e4).toFixed(1) + ' bp', note: 'on a $50m notional' }] };
        },
      },
      hear: ['"The CVA charge pushed the swap rate up 5 bps."', '"Collateral would cut the CVA to almost nothing."'],
      mixup: {
        title: 'CVA vs a credit line',
        text: 'A credit line (sized with PFE) decides whether the Bank may take the risk at all. CVA decides how much to charge for it. Both are needed before trading with a client.',
      },
      deeper: 'CVA is one of a family of adjustments, collectively "xVA": **DVA** (the Bank\'s own default risk, seen from the client), **FVA** (the cost of funding uncollateralised trades) and **KVA** (the cost of capital). Bank capital rules include a separate charge for the risk that CVA itself changes.',
      related: ['pfe', 'counterparty-risk', 'spread', 'interest-rate-swap'],
    },

    {
      id: 'isda',
      term: 'ISDA Master Agreement',
      aliases: ['ISDA', 'ISDA Master Agreement', 'master agreement', 'schedule', 'confirmation', 'events of default', 'termination event'],
      chapter: 'derivatives',
      level: 'Intermediate',
      short: 'The standard legal contract under which most over-the-counter derivatives are traded. Two parties sign it once, and every later trade between them falls under it.',
      body: 'The template is published by ISDA (the International Swaps and Derivatives Association), so banks and clients don\'t reinvent the rules each time. The parties negotiate a **Schedule** that adjusts the standard terms, and optionally a [[csa|CSA]] for collateral. Each individual trade is then recorded in a short **confirmation**.\n\nIts most important feature is **close-out netting**: if one side defaults, all trades under the agreement are ended and combined into a single amount owed one way. That turns many exposures into one, which hugely reduces [[counterparty-risk|counterparty risk]].',
      example: {
        intro: 'The Bank and a company sign an ISDA in March. In April they trade a swap; in June, an FX forward.',
        steps: [
          'Each trade gets a confirmation, but both sit under the same Master Agreement.',
          'In September the company goes bankrupt. The swap is worth +$2.0m to the Bank; the forward is worth −$0.5m.',
          'Close-out netting: everything is ended and combined. The company owes the Bank **$1.5m**, one claim instead of two.',
        ],
      },
      visual: {
        kind: 'flow',
        steps: [
          { title: 'Negotiate the Master Agreement', text: 'The standard ISDA form is used as-is. What gets negotiated is the Schedule: which events count as defaults, thresholds, governing law (usually English or New York law).', who: 'The Bank and the client, with lawyers', docs: 'ISDA Master Agreement, Schedule', time: 'Weeks to months' },
          { title: 'Agree collateral terms', text: 'Optionally, a [[csa|Credit Support Annex]] sets out what collateral is exchanged as trades move in value.', who: 'Both sides', docs: 'CSA' },
          { title: 'Trade', text: 'A trade is agreed, often by phone or electronically, and becomes binding at once.', who: 'Sales and trading, the client' },
          { title: 'Confirmation', text: 'A short document records the economic terms of that trade (dates, rates, notional).', who: 'Operations teams', docs: 'Confirmation' },
          { title: 'Life of the trade', text: 'Payments are exchanged on the scheduled dates; collateral moves daily if there is a CSA.', who: 'Operations, collateral team' },
          { title: 'Default and close-out', text: 'If one side defaults, the other can terminate every trade under the agreement and net them into one amount.', who: 'Legal, risk, trading', docs: 'Termination notice, close-out calculation' },
        ],
      },
      hear: ['"Do we have an ISDA in place with them?"', '"The ISDA schedule has a cross-default to the loan."'],
      mixup: {
        title: 'ISDA the organisation vs ISDA the contract',
        text: 'ISDA is the trade association that publishes the documents and definitions. "An ISDA" in everyday speech means the signed Master Agreement between two parties.',
      },
      deeper: 'Two versions are in common use, from 1992 and 2002. Loan-related swaps often include a **cross-default**: a default on the client\'s loan also counts as a default under the ISDA, so the Bank can close out the swap at the same time. ISDA also publishes standard definitions, for example for interest rates and for [[cds|credit derivatives]].',
      related: ['csa', 'counterparty-risk', 'interest-rate-swap', 'cds'],
    },

    {
      id: 'csa',
      term: 'CSA (credit support annex)',
      aliases: ['CSA', 'credit support annex', 'collateral agreement', 'threshold', 'minimum transfer amount', 'MTA', 'initial margin'],
      chapter: 'derivatives',
      level: 'Intermediate',
      short: 'The part of the ISDA documentation that sets out how two parties exchange collateral as the value of their derivatives changes.',
      body: 'Under a CSA, whichever side is owing money on the trades (by their current value) posts collateral, usually cash or government bonds, to the other. It is recalculated regularly, often daily ("variation margin"). If the owing side then defaults, the other side keeps the collateral.\n\nThe key terms are the **threshold** (exposure allowed before any collateral is due), the **minimum transfer amount** (no transfers smaller than this, to avoid tiny daily movements) and the list of **eligible collateral**, with [[haircut|haircuts]] for anything other than cash.',
      example: {
        intro: 'The swaps under an ISDA are worth $3.2m to the Bank. The CSA has a $1.0m threshold and a $250,000 minimum transfer. The Bank already holds $1.5m.',
        steps: [
          'Collateral required = $3.2m − $1.0m threshold = $2.2m.',
          'Already held: $1.5m. The Bank calls for **$0.7m** (more than the $250,000 minimum, so it goes ahead).',
          'Next day the value drops to $2.8m: required $1.8m, held $2.2m, so the Bank returns **$0.4m**.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'mtm', label: 'Value of trades to the Bank', min: 0, max: 8, step: 0.1, value: 3.2, unit: 'm', dp: 1 },
          { id: 'th', label: 'Threshold', min: 0, max: 3, step: 0.25, value: 1, unit: 'm', dp: 2 },
          { id: 'held', label: 'Collateral already held', min: 0, max: 6, step: 0.1, value: 1.5, unit: 'm', dp: 1 },
        ],
        draw(v, F) {
          const req = Math.max(0, v.mtm - v.th), move = req - v.held, m = (x) => F.money(x, 2) + 'm';
          const act = Math.abs(move) < 0.25 ? 'No transfer: below the $0.25m minimum.' : move > 0 ? 'The Bank calls for collateral.' : 'The Bank returns collateral.';
          return { stats: [{ label: 'Collateral required', value: m(req) }, { label: 'Transfer', value: Math.abs(move) < 0.25 ? '$0' : m(Math.abs(move)), key: true }], note: act };
        },
      },
      hear: ['"It\'s a zero-threshold CSA, cash only."', '"We\'re in a collateral dispute about the valuation."'],
      mixup: {
        title: 'Variation margin vs initial margin',
        text: 'Variation margin covers the current value of the trades and moves every day. Initial margin is an extra buffer posted upfront by both sides to cover how much values could move before a defaulting party\'s trades are closed out. Regulations now require initial margin on many uncleared trades between large financial firms.',
      },
      deeper: 'Many corporate clients don\'t sign a CSA because they don\'t want to manage daily cash calls; their swaps are often secured by the same collateral as their loan instead. Without a CSA, the Bank\'s full [[pfe|PFE]] remains, and the [[cva|CVA]] charge is higher.',
      related: ['isda', 'counterparty-risk', 'pfe', 'haircut'],
    }
  );
})();
