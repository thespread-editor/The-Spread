/* Chapter 9: FX and commodities. Running example: a French company that sells in dollars and reports in euros. */
(function () {
  const eur = (x) => (x < 0 ? '−' : '') + '€' + new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(Math.abs(x));
  const curve = (title) => ({
    kind: 'calc',
    caption: title,
    inputs: [
      { id: 's', label: 'Spot price (per barrel)', min: 50, max: 120, step: 1, value: 80, fmt: (x) => '$' + x },
      { id: 'c', label: 'Cost of carry: financing + storage (per year)', min: 0, max: 15, step: 0.5, value: 7, unit: 'pct' },
      { id: 'y', label: 'Benefit of holding it now: convenience yield (per year)', min: 0, max: 25, step: 0.5, value: 0, unit: 'pct' },
    ],
    draw(v, F) {
      const k = (v.c - v.y) / 100, pts = [];
      for (let m = 0; m <= 12; m++) pts.push([m, v.s * Math.exp(k * m / 12)]);
      const f12 = pts[12][1];
      return {
        stats: [{ label: '12-month futures price', value: F.money(f12, 2), key: true }, { label: 'Difference from spot', value: F.money(f12 - v.s, 2) }],
        line: {
          height: 210, directLabels: false, series: [{ name: 'Futures price', points: pts, tone: 'ink' }],
          x: { min: 0, max: 12, format: (x) => x + 'm', tipFormat: (x) => (x === 0 ? 'Spot' : x + '-month futures'), label: 'Delivery in (months)' },
          y: { min: Math.floor(Math.min(...pts.map((p) => p[1])) * 0.9 / 10) * 10, format: (x) => '$' + x.toFixed(0) }, tipFormat: (x) => F.money(x, 2),
          aria: 'Futures prices by delivery month',
        },
        note: Math.abs(k) < 0.001 ? 'Flat curve.' : k > 0 ? 'Contango: later delivery costs more than spot.' : 'Backwardation: later delivery is cheaper than spot.',
      };
    },
  });

  LIB.terms.push(
    {
      id: 'spot-rate',
      term: 'Spot exchange rate',
      aliases: ['spot rate', 'spot exchange rate', 'exchange rate', 'FX rate', 'FX', 'foreign exchange', 'EUR/USD', 'pip', 'pips', 'base currency'],
      chapter: 'fx-and-commodities',
      level: 'Beginner',
      short: 'The price of one currency in another, for exchange now (in practice, usually two business days later).',
      body: 'Currencies are quoted in pairs. **EUR/USD = 1.0800** means one euro costs 1.08 dollars: the first currency (the "base") is priced in the second. If EUR/USD rises, the euro has strengthened and the dollar weakened.\n\nSmall moves are counted in **pips**, the fourth decimal place: from 1.0800 to 1.0850 is 50 pips. Companies that earn in one currency and report in another feel every move in their results, which is why many [[hedging|hedge]].',
      example: {
        intro: 'A French company is paid $1,080,000 by an American customer. EUR/USD is 1.0800.',
        steps: [
          'Converted today: $1,080,000 ÷ 1.08 = **€1,000,000**.',
          'If the payment arrives after EUR/USD has risen to 1.1000: $1,080,000 ÷ 1.10 = **€981,818**.',
          'The stronger euro cost the company €18,182, without anything changing in its business.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'usd', label: 'Dollars received', min: 0.1, max: 5, step: 0.01, value: 1.08, fmt: (x) => '$' + x.toFixed(2) + 'm' },
          { id: 'r', label: 'EUR/USD when it is converted', min: 0.9, max: 1.3, step: 0.005, value: 1.1, fmt: (x) => x.toFixed(4) },
        ],
        draw(v) {
          const e = v.usd * 1e6 / v.r, e0 = v.usd * 1e6 / 1.08;
          return { stats: [{ label: 'Euros received', value: eur(e) }, { label: 'Compared with converting at 1.0800', value: eur(e - e0), key: true }] };
        },
      },
      hear: ['"Euro-dollar is trading at 1.08."', '"The dollar weakness cost them two points of margin."'],
      mixup: {
        title: 'EUR/USD vs USD/EUR',
        text: 'EUR/USD = 1.08 (dollars per euro) is the same fact as USD/EUR = 0.926 (euros per dollar). Always check which currency is the base before deciding whether a rise is good or bad for you.',
      },
      deeper: 'Most currency pairs settle two business days after the trade ("T+2"). The FX market is the largest financial market in the world and trades around the clock on weekdays, mostly [[otc|over the counter]] between banks and their clients.',
      related: ['fx-forward', 'hedging', 'interest-rate-parity', 'cross-currency-swap'],
    },

    {
      id: 'fx-forward',
      term: 'FX forward',
      aliases: ['FX forward', 'currency forward', 'forward exchange rate', 'forward points', 'outright forward'],
      chapter: 'fx-and-commodities',
      level: 'Beginner',
      short: 'An agreement to exchange two currencies at a rate fixed today, on a future date.',
      body: 'An exporter that will receive dollars in a year can fix today the euros it will get, whatever happens to the [[spot-rate|spot rate]]. It is the most common hedge for companies with foreign sales or costs.\n\nThe forward rate is **not a forecast**. It is the spot rate adjusted for the difference in interest rates between the two currencies (see [[interest-rate-parity|interest rate parity]]). The difference between forward and spot is quoted in **forward points**.',
      example: {
        intro: 'Spot EUR/USD is 1.0800. One-year interest rates: 4.5% in dollars, 2.5% in euros. A French exporter will receive $5m in a year.',
        steps: [
          'Forward rate = 1.0800 × 1.045 ÷ 1.025 = **1.1011**: 211 forward points above spot.',
          'The exporter locks in $5,000,000 ÷ 1.1011 = about **€4.54m**, whatever the spot rate is next year.',
          'That is fewer euros than converting at today\'s spot (€4.63m), not because of a forecast, but because dollar interest rates are higher than euro rates.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 's', label: 'Spot EUR/USD', min: 0.9, max: 1.3, step: 0.005, value: 1.08, fmt: (x) => x.toFixed(4) },
          { id: 'ru', label: 'Dollar interest rate', min: 0, max: 8, step: 0.25, value: 4.5, unit: 'pct', dp: 2 },
          { id: 're', label: 'Euro interest rate', min: -0.5, max: 6, step: 0.25, value: 2.5, fmt: (x) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2) + '%' },
          { id: 'm', label: 'Months ahead', min: 1, max: 24, step: 1, value: 12, unit: 'months' },
        ],
        draw(v) {
          const t = v.m / 12, f = v.s * (1 + v.ru / 100 * t) / (1 + v.re / 100 * t);
          return {
            stats: [{ label: 'Forward rate', value: f.toFixed(4), key: true }, { label: 'Forward points', value: ((f - v.s) * 1e4 < 0 ? '−' : '+') + Math.abs(Math.round((f - v.s) * 1e4)) }, { label: 'Euros locked in for $5m', value: eur(5e6 / f) }],
          };
        },
      },
      hear: ['"We sold dollars forward for the next four quarters."', '"Forward points are positive because dollar rates are higher."'],
      mixup: {
        title: 'Forward rate vs expected future rate',
        text: 'If the forward rate were a forecast, you could get rich betting against it. It\'s simply the rate at which nobody can make a risk-free profit from the interest rate difference. The actual spot rate in a year could be far above or below it.',
      },
      deeper: 'Forwards for less common currencies that can\'t be delivered offshore are settled in cash in dollars instead: these are **non-deliverable forwards** (NDFs). Banks treat FX forwards as derivatives with [[counterparty-risk|counterparty risk]], so a company needs a credit line to trade them.',
      related: ['spot-rate', 'interest-rate-parity', 'hedging', 'forward'],
    },

    {
      id: 'interest-rate-parity',
      term: 'Interest rate parity',
      aliases: ['interest rate parity', 'covered interest parity', 'carry trade'],
      chapter: 'fx-and-commodities',
      level: 'Intermediate',
      short: 'The rule linking spot and forward exchange rates to interest rates: you can\'t earn a risk-free profit by moving money to the currency with the higher interest rate and hedging it back.',
      body: 'Imagine euros earn 2.5% and dollars 4.5%. Why not convert euros to dollars, earn 4.5%, and lock in the conversion back with a forward? Because the forward rate makes the dollars convert back at a worse rate, exactly cancelling the extra interest.\n\n**Forward = spot × (1 + rate of the quote currency) ÷ (1 + rate of the base currency).** The currency with the higher interest rate trades at a discount in the forward market. This is what sets [[fx-forward|FX forward]] prices.',
      example: {
        intro: 'You have €1,000,000 for one year. Spot EUR/USD 1.0800; euro rate 2.5%; dollar rate 4.5%; forward rate 1.10107.',
        steps: [
          'Path A, stay in euros: €1,000,000 × 1.025 = **€1,025,000**.',
          'Path B: convert to $1,080,000, earn 4.5% → $1,128,600, convert back at the forward: $1,128,600 ÷ 1.10107 = **€1,025,000**.',
          'Same result. The higher dollar interest was exactly offset by the forward rate.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'Two ways to invest €1,000,000 for one year. With the forward priced by the rule, they always end up equal.',
        inputs: [
          { id: 're', label: 'Euro interest rate', min: -0.5, max: 6, step: 0.25, value: 2.5, fmt: (x) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2) + '%' },
          { id: 'ru', label: 'Dollar interest rate', min: 0, max: 8, step: 0.25, value: 4.5, unit: 'pct', dp: 2 },
          { id: 's', label: 'Spot EUR/USD', min: 0.9, max: 1.3, step: 0.005, value: 1.08, fmt: (x) => x.toFixed(4) },
        ],
        draw(v) {
          const f = v.s * (1 + v.ru / 100) / (1 + v.re / 100), a = 1e6 * (1 + v.re / 100), b = 1e6 * v.s * (1 + v.ru / 100) / f;
          return { stats: [{ label: 'Forward rate', value: f.toFixed(5) }, { label: 'Stay in euros', value: eur(a) }, { label: 'Via dollars, hedged', value: eur(b), key: true }] };
        },
      },
      hear: ['"It\'s just interest rate parity: the forward reflects the rate differential."', '"The carry trade works until the currency moves against you."'],
      mixup: {
        title: 'Covered vs uncovered',
        text: 'Covered interest parity (with a forward) holds very closely, because any gap would be a risk-free profit. Uncovered (betting on the spot rate without hedging) often fails, which is what the **carry trade** tries to exploit: borrow in a low-rate currency, invest in a high-rate one, and hope the currency doesn\'t move against you.',
      },
      deeper: 'Since 2008, covered parity hasn\'t held perfectly: there is a small, persistent gap known as the **cross-currency basis**, reflecting the cost for banks of using their balance sheets to close it. It shows up in [[cross-currency-swap|cross-currency swap]] prices.',
      related: ['fx-forward', 'spot-rate', 'cross-currency-swap', 'interest'],
    },

    {
      id: 'hedging',
      term: 'Hedging',
      aliases: ['hedging', 'hedge', 'hedges', 'hedged', 'hedge ratio', 'hedge accounting', 'basis risk'],
      chapter: 'fx-and-commodities',
      level: 'Beginner',
      short: 'Taking a position that offsets a risk you already have, so that a bad market move hurts less.',
      body: 'A company that will receive dollars is exposed to the dollar falling. Selling those dollars forward ([[fx-forward|FX forward]]) means a fall in the dollar no longer matters, but a rise no longer helps either. Hedging trades away some upside for **predictability**.\n\nThe main tools are forwards, [[futures-contract|futures]], [[interest-rate-swap|swaps]] and [[option|options]]. Companies rarely hedge 100%, because forecasts of future sales are uncertain: the share hedged is the **hedge ratio**. Lenders often require borrowers to hedge interest rate risk on floating-rate loans.',
      example: {
        intro: 'A French exporter expects $5m in six months and budgets at EUR/USD 1.09. It hedges 75% with a forward at 1.09.',
        steps: [
          'Budget: $5m ÷ 1.09 = €4,587,156.',
          'In six months EUR/USD is 1.20 (the dollar has weakened). Unhedged, $5m would be worth only **€4,166,667**.',
          'Hedged: $3.75m at 1.09 = €3,440,367, plus $1.25m at 1.20 = €1,041,667. Total **€4,482,034**, much closer to budget.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'h', label: 'Share hedged at 1.09', min: 0, max: 100, step: 5, value: 75, fmt: (x) => x + '%' },
          { id: 'r', label: 'EUR/USD when paid', min: 0.95, max: 1.25, step: 0.005, value: 1.2, fmt: (x) => x.toFixed(4) },
        ],
        draw(v) {
          const got = (r, h) => 5e6 * h / 1.09 + 5e6 * (1 - h) / r, un = [], hd = [];
          for (let r = 0.95; r <= 1.2501; r += 0.01) { un.push([+r.toFixed(2), got(r, 0)]); hd.push([+r.toFixed(2), got(r, v.h / 100)]); }
          return {
            stats: [{ label: 'Euros received', value: eur(got(v.r, v.h / 100)), key: true }, { label: 'Versus budget', value: eur(got(v.r, v.h / 100) - 5e6 / 1.09) }],
            line: {
              height: 220, series: [{ name: 'Hedged ' + v.h + '%', label: 'Hedged', points: hd, tone: 'red' }, { name: 'Not hedged', label: 'Unhedged', points: un, tone: 'grey', dash: true }],
              x: { min: 0.95, max: 1.25, ticks: [0.95, 1.05, 1.15, 1.25], format: (x) => x.toFixed(2), tipFormat: (x) => 'EUR/USD ' + x.toFixed(2), label: 'EUR/USD when paid' },
              y: { min: 3.8e6, max: 5.4e6, format: (x) => '€' + (x / 1e6).toFixed(1) + 'm' }, tipFormat: (x) => eur(x), aria: 'Euros received at each exchange rate',
            },
          };
        },
      },
      hear: ['"We\'re 75% hedged for next year."', '"The hedge offset most of the currency loss."'],
      mixup: {
        title: 'Hedging vs speculating',
        text: 'Hedging reduces a risk you already have. Speculating takes on a risk you didn\'t have, hoping to profit. The same trade (selling dollars forward) is a hedge for an exporter and a bet for someone with no dollars coming in.',
      },
      deeper: '**Basis risk** is what\'s left when the hedge doesn\'t move exactly like the exposure, for example hedging jet fuel with crude oil futures. **Hedge accounting** rules let companies record the hedge and the exposure together, so the hedge\'s gains and losses don\'t make profits jump around.',
      related: ['fx-forward', 'interest-rate-swap', 'forward', 'option'],
    },

    {
      id: 'cross-currency-swap',
      term: 'Cross-currency swap',
      aliases: ['cross-currency swap', 'cross currency swap', 'CCS', 'currency swap', 'cross-currency basis'],
      chapter: 'fx-and-commodities',
      level: 'Intermediate',
      short: 'A swap in which two parties exchange principal and interest in two different currencies, typically to turn borrowing in one currency into borrowing in another.',
      body: 'A company may borrow where it\'s cheapest or easiest (often in dollars) but need the money in its home currency. A cross-currency swap fixes that: the two sides exchange the principal amounts at the start, swap interest payments in each currency during the life, and swap the principal back at the end **at the same exchange rate as at the start**.\n\nUnlike an [[interest-rate-swap|interest rate swap]], real principal changes hands, so a currency move during the life creates a large exposure for one side. That makes cross-currency swaps heavy users of [[pfe|PFE]] and credit lines.',
      example: {
        intro: 'A French company issues a $100m, 5-year bond at 5% fixed, but needs euros. It enters a cross-currency swap with the Bank at 1.0800.',
        steps: [
          'Start: the company gives the Bank $100m and receives **€92.59m**.',
          'Each year: the Bank pays the company $5m (to pay the bond coupon); the company pays the Bank euro interest, say 3.2%: **€2.96m**.',
          'End: the company gives back €92.59m and receives $100m to repay the bond.',
          'Net effect: the company has a €92.59m, 3.2% fixed-rate euro loan.',
        ],
      },
      visual: {
        kind: 'flow',
        steps: [
          { title: 'Day one: exchange principal', text: 'The company hands over the $100m raised from its bond and receives €92.59m (at 1.0800).', who: 'The company and the Bank', docs: 'ISDA confirmation' },
          { title: 'Every year: exchange interest', text: 'The Bank pays $5m (5% on $100m), which the company passes to its bondholders. The company pays the Bank €2.96m (3.2% on €92.59m).', who: 'The company and the Bank', time: '5 years' },
          { title: 'Maturity: exchange principal back', text: 'The company returns €92.59m and receives $100m, which repays the bond. The exchange rate in between has not mattered to the company.', who: 'The company and the Bank' },
        ],
      },
      hear: ['"They swapped the dollar issue back to euros."', '"Cross-currency basis has widened."'],
      mixup: {
        title: 'Cross-currency swap vs FX forward',
        text: 'An [[fx-forward|FX forward]] exchanges currencies once, on one date. A cross-currency swap covers a whole financing: principal at both ends and every interest payment in between.',
      },
      deeper: 'Pricing includes the **cross-currency basis**: a small extra spread on one leg reflecting demand for one currency over another, often for dollars. Because the principal is exchanged back at the original rate, a big currency move can leave one side owing the other tens of millions; many such swaps "reset" the principal periodically to limit this.',
      related: ['interest-rate-swap', 'fx-forward', 'interest-rate-parity', 'pfe'],
    },

    {
      id: 'contango',
      term: 'Contango',
      aliases: ['contango', 'futures curve', 'cost of carry', 'roll yield', 'cash and carry'],
      chapter: 'fx-and-commodities',
      level: 'Intermediate',
      short: 'When futures prices for later delivery are higher than today\'s spot price, so the futures curve slopes upward.',
      body: 'Holding a commodity costs money: you must finance it and store it. So a buyer who takes delivery later saves those costs, and pays more for the privilege: later futures are priced above spot. That upward-sloping curve is **contango**, and it is the "normal" shape when supply is comfortable.\n\nContango hurts investors who hold commodities through futures: each time a contract nears expiry, they sell it and buy the next, more expensive one ("rolling"), losing a little each time.',
      example: {
        intro: 'Oil trades at $80 a barrel today. The 6-month futures price is $83 and the 12-month price is $86.',
        steps: [
          'The curve slopes up: contango.',
          'A trader could buy oil at $80 today, store it, and sell a 12-month futures contract at $86.',
          'If financing and storage cost $5 a barrel for the year, the trade locks in **$1 a barrel** with no price risk. That kind of trade keeps futures prices tied to the cost of carry.',
        ],
      },
      visual: curve('A simple futures curve: futures price = spot, grown by the cost of carry minus the benefit of holding the commodity now.'),
      hear: ['"The oil curve is in steep contango: storage is filling up."', '"Roll costs are eating the fund\'s returns."'],
      mixup: {
        title: 'Contango vs backwardation',
        text: 'Contango: later futures are more expensive than spot (the curve slopes up). [[backwardation|Backwardation]]: later futures are cheaper (the curve slopes down), usually because the commodity is scarce right now.',
      },
      deeper: 'In extreme contango, when storage is nearly full, futures for the nearest month can collapse; in 2020 a US oil futures contract briefly traded below zero for exactly this reason, as holders paid to avoid taking delivery with nowhere to store it.',
      related: ['backwardation', 'futures-contract', 'forward', 'hedging'],
    },

    {
      id: 'backwardation',
      term: 'Backwardation',
      aliases: ['backwardation', 'backwardated', 'convenience yield'],
      chapter: 'fx-and-commodities',
      level: 'Intermediate',
      short: 'When futures prices for later delivery are lower than today\'s spot price: buyers pay extra to have the commodity now.',
      body: 'Sometimes having the physical commodity today is worth a lot: a refinery that runs short of oil must stop, a power plant needs gas in a cold snap. That benefit of holding the real thing, the **convenience yield**, can outweigh financing and storage costs, pushing spot above futures. The curve slopes down: **backwardation**.\n\nBackwardation usually signals tight supply. Investors holding long futures in backwardation earn a positive roll: each expiring contract is replaced by a cheaper one.',
      example: {
        intro: 'During a supply shortage, oil trades at $90 today, but the 12-month futures price is $84.',
        steps: [
          'Later delivery is $6 cheaper than spot: backwardation.',
          'Refiners pay up for oil now because running out would be far more costly.',
          'An investor holding futures gains as each cheaper contract rises towards spot when it nears delivery, if prices stay put.',
        ],
      },
      visual: Object.assign(curve('Raise the convenience yield above the cost of carry and the curve flips from contango to backwardation.'), {}),
      hear: ['"The curve flipped into backwardation as inventories drew down."', '"Backwardation tells you the market is tight right now."'],
      mixup: {
        title: 'Backwardation vs a forecast of falling prices',
        text: 'A downward-sloping curve doesn\'t mean traders expect prices to fall. It mostly reflects how valuable the commodity is today compared with later, given current inventories.',
      },
      deeper: 'The futures price ≈ spot × e^((financing + storage − convenience yield) × time). When convenience yield is larger than the carrying costs, the curve is backwardated; when smaller, it is in [[contango]].',
      related: ['contango', 'futures-contract', 'hedging', 'spot-rate'],
    }
  );

  /* Backwardation starts with a high convenience yield */
  const b = LIB.terms.find((t) => t.id === 'backwardation');
  b.visual.inputs = b.visual.inputs.map((i) => (i.id === 'y' ? Object.assign({}, i, { value: 14 }) : i.id === 's' ? Object.assign({}, i, { value: 90 }) : i));
})();
