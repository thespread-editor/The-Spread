/* Chapter 3: Valuing a company.
   Running example: the furniture maker from chapter 2 (EBITDA $2.0m, debt $4.0m, cash $1.0m, net debt $3.0m, net income $0.9m). */
LIB.terms.push(
  {
    id: 'enterprise-value',
    term: 'Enterprise value (EV)',
    aliases: ['enterprise value', 'EV', 'firm value', 'equity bridge', 'EV bridge'],
    chapter: 'valuing-a-company',
    level: 'Beginner',
    short: 'The value of a whole business, whoever financed it: what it would cost to buy all of it, taking on its debt and keeping its cash.',
    body: 'Think of a house bought with a mortgage. The house price is the same whether the owner has a big mortgage or none; only the owner\'s share changes. Enterprise value is the house price: the value of the business itself.\n\n**Enterprise value = [[equity-value|equity value]] + net debt** (debt minus cash). Because it ignores how the company is financed, EV is the right number to compare with measures earned for everyone, such as [[ebitda|EBITDA]], which is why bankers quote EV/EBITDA [[valuation-multiple|multiples]].',
    example: {
      intro: 'The furniture maker makes $2.0m of EBITDA, and similar businesses are valued at 7 times EBITDA.',
      steps: [
        'Enterprise value = 7 × $2.0m = **$14.0m**.',
        'Net debt = $4.0m of loans − $1.0m of cash = $3.0m.',
        'Equity value = $14.0m − $3.0m = **$11.0m**: what the shareholders\' stake is worth.',
      ],
    },
    visual: {
      kind: 'calc',
      caption: 'The "bridge" from the value of the business to the value of the shares.',
      inputs: [
        { id: 'e', label: 'EBITDA', min: 0.5, max: 5, step: 0.1, value: 2, unit: 'm', dp: 1 },
        { id: 'm', label: 'EV ÷ EBITDA multiple', min: 3, max: 15, step: 0.5, value: 7, unit: 'x' },
        { id: 'nd', label: 'Net debt (negative = more cash than debt)', min: -3, max: 12, step: 0.5, value: 3, fmt: (x) => (x < 0 ? '−$' + (-x).toFixed(1) : '$' + x.toFixed(1)) + 'm' },
      ],
      draw(v, F) {
        const ev = v.e * v.m, eq = ev - v.nd, m = (x) => F.money(x, 1) + 'm';
        return {
          stats: [{ label: 'Enterprise value', value: m(ev) }, { label: 'Net debt', value: m(v.nd) }, { label: 'Equity value', value: m(eq), key: true }],
          split: v.nd >= 0
            ? { parts: [{ label: 'Net debt', value: Math.min(v.nd, ev), tone: 'grey' }, { label: 'Equity value', value: Math.max(0, eq), tone: 'ink' }], format: m }
            : { parts: [{ label: 'Business (EV)', value: ev, tone: 'ink' }, { label: 'Net cash on top', value: -v.nd, tone: 'fill' }], format: m },
          note: eq < 0 ? 'Debt is bigger than the value of the business: the shares would be worth nothing.' : '',
        };
      },
    },
    hear: ['"We\'re valuing the business at $14 million on an enterprise value basis."', '"Walk me from EV to equity value."'],
    mixup: {
      title: 'Enterprise value vs equity value',
      text: 'Enterprise value is the whole business. Equity value is only the shareholders\' slice, after lenders are taken into account. Buying a company for "$11m" (the equity) with $3m of net debt really means taking on a $14m business.',
    },
    deeper: 'The real bridge has more items than debt and cash. Other claims that rank ahead of shareholders are added to net debt: leases, unfunded pension deficits, preferred shares, and the share of subsidiaries owned by others (minority interests). Which items to include is a frequent source of argument in deals.',
    related: ['equity-value', 'valuation-multiple', 'ebitda', 'leverage-ratio'],
  },

  {
    id: 'equity-value',
    term: 'Equity value',
    aliases: ['equity value', 'value of equity', 'purchase price for the shares', 'share price'],
    chapter: 'valuing-a-company',
    level: 'Beginner',
    short: 'The value of the shareholders\' stake in a company: enterprise value minus net debt. For a listed company it is the market capitalisation.',
    body: 'Shareholders are paid last: lenders get their money first, and the owners keep whatever is left. So **equity value = [[enterprise-value|enterprise value]] − net debt**. Divide it by the number of shares and you get the value per share.\n\nBecause debt stays fixed while the business value moves, equity value moves **more** than the business does, in both directions. That amplifying effect is what "leverage" means for owners.',
    example: {
      intro: 'The furniture maker: enterprise value $14.0m, net debt $3.0m, 1 million shares.',
      steps: [
        'Equity value = $14.0m − $3.0m = **$11.0m**, or $11.00 per share.',
        'If the business becomes worth 10% more ($15.4m), equity value is $15.4m − $3.0m = $12.4m: up **12.7%**.',
        'If it falls 10% ($12.6m), equity value is $9.6m: down 12.7%. Debt magnifies gains and losses for shareholders.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'chg', label: 'Change in the value of the business', min: -40, max: 40, step: 5, value: 10, fmt: (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x) + '%' },
        { id: 'nd', label: 'Net debt', min: 0, max: 12, step: 0.5, value: 3, unit: 'm', dp: 1 },
      ],
      draw(v, F) {
        const ev0 = 14, ev1 = ev0 * (1 + v.chg / 100), eq0 = ev0 - v.nd, eq1 = ev1 - v.nd, m = (x) => F.money(x, 1) + 'm';
        return {
          stats: [
            { label: 'Business value', value: m(ev1), note: 'from $14.0m' },
            { label: 'Equity value', value: m(eq1), note: 'from ' + m(eq0) },
            { label: 'Change for shareholders', value: eq0 > 0 ? F.pct(eq1 / eq0 - 1) : 'n/a', key: true },
          ],
          split: { parts: [{ label: 'Net debt', value: Math.min(v.nd, ev1), tone: 'grey' }, { label: 'Equity', value: Math.max(0, eq1), tone: 'ink' }], format: m },
        };
      },
    },
    hear: ['"What\'s the equity value at that EV?"', '"The equity is worth $11 a share on our numbers."'],
    mixup: {
      title: 'Equity value vs book equity',
      text: 'Book equity is the accounting figure on the [[balance-sheet|balance sheet]] ($5.0m for the furniture maker). Equity value is what the shares are actually worth ($11.0m here). The gap reflects future profits, brand and know-how the accounts don\'t capture.',
    },
    deeper: 'For a listed company, equity value is simply the [[market-cap|market capitalisation]] (share price × shares). In a takeover, the buyer usually pays more than that: the extra is the **control premium**. Bankers count shares on a "fully diluted" basis, adding stock options and convertibles that would turn into shares.',
    related: ['enterprise-value', 'market-cap', 'share', 'balance-sheet'],
  },

  {
    id: 'valuation-multiple',
    term: 'Valuation multiple (EV/EBITDA, P/E)',
    aliases: ['valuation multiple', 'multiples', 'multiple', 'EV/EBITDA', 'P/E', 'price/earnings', 'price to earnings', 'trading multiple'],
    chapter: 'valuing-a-company',
    level: 'Beginner',
    short: 'A shortcut way to value a business: a measure of value divided by a measure of profit, such as EV ÷ EBITDA. Similar companies tend to trade at similar multiples.',
    body: 'Multiples turn "what is it worth?" into "how many years of profit is it worth?". The two most used:\n\n**EV/EBITDA** compares [[enterprise-value|enterprise value]] with [[ebitda|EBITDA]], both measured for the whole business. **P/E** (price/earnings) compares the share price with earnings per share, both measured for shareholders only. Always pair a whole-business value with a whole-business profit, and a shareholder value with a shareholder profit.\n\nCompanies that grow faster, earn steadier profits or carry less risk command higher multiples.',
    example: {
      intro: 'The furniture maker: EBITDA $2.0m, net income $0.9m, equity value $11.0m.',
      steps: [
        'Similar companies trade at about 7x EBITDA, so EV ≈ 7 × $2.0m = **$14.0m**.',
        'Its P/E = equity value ÷ net income = $11.0m ÷ $0.9m = **12.2x**.',
        'A faster-growing rival at 10x EBITDA would be worth $20m on the same profit.',
      ],
    },
    visual: {
      kind: 'calc',
      caption: 'Where a multiple comes from, in a teaching model of steady growth forever: the riskier the business, the lower the multiple; the faster it grows, the higher.',
      inputs: [
        { id: 'r', label: 'Return investors require', min: 6, max: 15, step: 0.5, value: 10, unit: 'pct' },
        { id: 'g', label: 'Long-term growth per year', min: 0, max: 5, step: 0.5, value: 3, unit: 'pct' },
        { id: 'c', label: 'Share of EBITDA that becomes free cash', min: 30, max: 80, step: 5, value: 50, fmt: (x) => x + '%' },
      ],
      draw(v, F) {
        const mult = (v.c / 100) * (1 + v.g / 100) / (v.r / 100 - v.g / 100);
        return {
          stats: [
            { label: 'Implied EV ÷ EBITDA', value: mult.toFixed(1) + 'x', key: true },
            { label: 'Value of $2.0m EBITDA', value: F.money(2 * mult, 1) + 'm' },
          ],
          note: 'Multiple = cash share × (1 + growth) ÷ (required return − growth).',
        };
      },
    },
    hear: ['"Listed peers trade at 7 to 8 times."', '"That\'s a full multiple for a business growing 3%."'],
    mixup: {
      title: 'EV/EBITDA vs P/E',
      text: 'EV/EBITDA ignores how a company is financed, so it compares businesses with different debt levels fairly. P/E is affected by debt, because interest is taken off before earnings. Two identical businesses with different debt will have the same EV/EBITDA but different P/Es.',
    },
    deeper: 'Multiples can be "trailing" (last 12 months of profit, often written LTM) or "forward" (next year\'s forecast). Forward multiples look lower for a growing company, so always check which one is quoted. Other multiples suit particular industries: EV/revenue for young companies with no profit yet, price/book for banks.',
    related: ['enterprise-value', 'comparable-companies', 'precedent-transactions', 'ebitda'],
  },

  {
    id: 'dcf',
    term: 'DCF (discounted cash flow)',
    aliases: ['DCF', 'discounted cash flow', 'discounted cash flow valuation', 'intrinsic value'],
    chapter: 'valuing-a-company',
    level: 'Intermediate',
    short: 'Valuing a business by forecasting the cash it will generate in future and discounting that cash back to today.',
    body: 'A DCF applies [[present-value|present value]] to a whole company, in four steps: forecast [[free-cash-flow|free cash flow]] for about five years; estimate a [[terminal-value|terminal value]] for everything after that; discount all of it back to today at the [[wacc|WACC]]; add it up. The result is the [[enterprise-value|enterprise value]].\n\nIt is the most "first principles" way to value a business, because it depends only on the company\'s own cash, not on how the market prices others. The catch: the answer is only as good as the forecasts and the discount rate.',
    example: {
      intro: 'A company expects $1.0m of free cash flow next year, growing 5% a year for five years, then 2% forever. WACC is 10%.',
      steps: [
        'Cash flows for years 1–5: $1.00m, $1.05m, $1.10m, $1.16m, $1.22m. Discounted at 10%, they are worth **$4.15m** today.',
        'Terminal value at year 5 = $1.22m × 1.02 ÷ (10% − 2%) = $15.5m, worth $15.5m ÷ 1.1⁵ = **$9.62m** today.',
        'Enterprise value = $4.15m + $9.62m = **$13.77m**.',
        'Notice that 70% of the value comes from the years after the forecast.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'f', label: 'Free cash flow next year', min: 0.5, max: 3, step: 0.1, value: 1, unit: 'm', dp: 1 },
        { id: 'g', label: 'Growth in years 1–5', min: 0, max: 15, step: 1, value: 5, unit: 'pct', dp: 0 },
        { id: 'w', label: 'WACC (discount rate)', min: 6, max: 15, step: 0.5, value: 10, unit: 'pct' },
        { id: 'tg', label: 'Growth after year 5', min: 0, max: 4, step: 0.5, value: 2, unit: 'pct' },
      ],
      draw(v, F) {
        const w = v.w / 100, bars = [];
        let cf = v.f, sum = 0;
        for (let t = 1; t <= 5; t++) {
          if (t > 1) cf *= 1 + v.g / 100;
          const pv = cf / Math.pow(1 + w, t);
          sum += pv;
          bars.push({ label: 'Y' + t, tip: 'Year ' + t, parts: [{ name: 'Value today', value: pv, tone: 'ink' }] });
        }
        const tv = cf * (1 + v.tg / 100) / (w - v.tg / 100), pvtv = tv / Math.pow(1 + w, 5), ev = sum + pvtv;
        bars.push({ label: 'After', tip: 'Terminal value (after year 5)', parts: [{ name: 'Value today', value: pvtv, tone: 'red' }] });
        const m = (x) => F.money(x, 2) + 'm';
        return {
          stats: [
            { label: 'Enterprise value', value: m(ev), key: true },
            { label: 'Years 1–5', value: m(sum) },
            { label: 'After year 5', value: m(pvtv), note: F.pct(pvtv / ev, 0) + ' of the total' },
          ],
          bars: { height: 200, bars, y: { format: (x) => '$' + x.toFixed(1) + 'm' }, tipFormat: m, aria: 'Value today of each year of cash, and of the terminal value' },
        };
      },
    },
    hear: ['"Our DCF gets to $14 million at a 10% WACC."', '"The DCF is very sensitive to the terminal growth rate."'],
    mixup: {
      title: 'DCF vs multiples',
      text: 'A DCF values a company on its own cash flows ("intrinsic" value). [[valuation-multiple|Multiples]] value it relative to what the market pays for similar companies. Bankers usually show both side by side and explain any gap.',
    },
    deeper: 'Because small changes in WACC or long-term growth swing the answer, DCFs are presented with a **sensitivity table**: the value at a grid of WACCs and growth rates. In the example, moving WACC from 10% to 9% raises the value from $13.8m to $15.8m, about 15%. A good habit is to check that the terminal value implies a sensible EV/EBITDA multiple.',
    related: ['wacc', 'terminal-value', 'free-cash-flow', 'npv', 'enterprise-value'],
  },

  {
    id: 'wacc',
    term: 'WACC (weighted average cost of capital)',
    aliases: ['WACC', 'weighted average cost of capital', 'cost of capital', 'cost of equity', 'cost of debt', 'CAPM', 'beta'],
    chapter: 'valuing-a-company',
    level: 'Intermediate',
    short: 'The average yearly return a company\'s lenders and shareholders expect, weighted by how much each has put in. It is the usual discount rate in a DCF.',
    body: 'A company is funded by lenders and by shareholders, and both expect a return. Lenders expect the interest rate on their loans; because interest is tax-deductible, the company\'s real **cost of debt** is the rate × (1 − tax rate). Shareholders take more risk, since they are paid last, so their **cost of equity** is higher.\n\n**WACC = (debt share × after-tax cost of debt) + (equity share × cost of equity).** An investment that earns more than the WACC creates value; one that earns less destroys it.',
    example: {
      intro: 'A company is funded 30% by debt and 70% by equity (at market values). Debt costs 6%, tax is 25%, and shareholders expect 12%.',
      steps: [
        'After-tax cost of debt = 6% × (1 − 25%) = 4.5%.',
        'Debt part: 30% × 4.5% = 1.35%. Equity part: 70% × 12% = 8.4%.',
        'WACC = 1.35% + 8.4% = **9.75%**.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'd', label: 'Share funded by debt', min: 0, max: 80, step: 5, value: 30, fmt: (x) => x + '%' },
        { id: 'kd', label: 'Interest rate on debt', min: 2, max: 12, step: 0.5, value: 6, unit: 'pct' },
        { id: 't', label: 'Tax rate', min: 0, max: 40, step: 1, value: 25, fmt: (x) => x + '%' },
        { id: 'ke', label: 'Return shareholders expect', min: 6, max: 20, step: 0.5, value: 12, unit: 'pct' },
      ],
      draw(v, F) {
        const kd = v.kd * (1 - v.t / 100), dp = v.d / 100 * kd, ep = (1 - v.d / 100) * v.ke;
        return {
          stats: [{ label: 'After-tax cost of debt', value: kd.toFixed(2) + '%' }, { label: 'WACC', value: (dp + ep).toFixed(2) + '%', key: true }],
          split: { parts: [{ label: 'From debt', value: dp, tone: 'grey' }, { label: 'From equity', value: ep, tone: 'ink' }], format: (x) => x.toFixed(2) + '%' },
        };
      },
    },
    hear: ['"We\'re discounting at a 9% WACC."', '"What beta did you use for the cost of equity?"'],
    mixup: {
      title: 'WACC vs the loan rate',
      text: 'The interest rate on a company\'s loan is only one ingredient. The WACC blends it with the (higher) return shareholders expect, so it is usually well above what the company pays its bank.',
    },
    deeper: 'The cost of equity is usually estimated with the **CAPM** (capital asset pricing model): risk-free rate + beta × equity risk premium. With a 4% government bond yield, a beta of 1.2 (the stock moves 20% more than the market) and a 5% premium, the cost of equity is 4% + 1.2 × 5% = 10%. More debt lowers WACC at first, because debt is cheaper, but beyond a point both lenders and shareholders demand more for the extra risk.',
    related: ['dcf', 'discount-rate', 'npv', 'enterprise-value'],
  },

  {
    id: 'terminal-value',
    term: 'Terminal value',
    aliases: ['terminal value', 'TV', 'perpetuity growth', 'Gordon growth', 'exit multiple'],
    chapter: 'valuing-a-company',
    level: 'Intermediate',
    short: 'In a DCF, the value of all the cash flows after the forecast period, rolled into one number.',
    body: 'Nobody can forecast a company year by year forever, so a [[dcf|DCF]] forecasts about five years and then estimates everything after with one formula. There are two common methods:\n\n**Perpetuity growth**: assume cash keeps growing at a modest rate forever. Terminal value = next year\'s cash ÷ (discount rate − growth). **Exit multiple**: assume the business is sold at the end of the forecast at a typical [[valuation-multiple|EV/EBITDA multiple]].\n\nThe terminal value is usually more than half of a DCF\'s total, so its assumptions deserve the most scrutiny.',
    example: {
      intro: 'Free cash flow in the last forecast year (year 5) is $1.20m. After that it grows 2% a year forever, and the WACC is 10%.',
      steps: [
        'Cash in year 6 = $1.20m × 1.02 = $1.224m.',
        'Terminal value at the end of year 5 = $1.224m ÷ (10% − 2%) = **$15.3m**.',
        'Discounted to today: $15.3m ÷ 1.10⁵ = **$9.5m**.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'f', label: 'Free cash flow in the final forecast year', min: 0.5, max: 3, step: 0.05, value: 1.2, unit: 'm', dp: 2 },
        { id: 'w', label: 'WACC (discount rate)', min: 6, max: 15, step: 0.5, value: 10, unit: 'pct' },
        { id: 'g', label: 'Growth forever after', min: 0, max: 4, step: 0.5, value: 2, unit: 'pct' },
      ],
      draw(v, F) {
        const tvAt = (g) => v.f * (1 + g / 100) / (v.w / 100 - g / 100);
        const tv = tvAt(v.g), m = (x) => F.money(x, 1) + 'm';
        return {
          stats: [
            { label: 'Terminal value (at year 5)', value: m(tv), key: true },
            { label: 'Worth today', value: m(tv / Math.pow(1 + v.w / 100, 5)) },
            { label: 'Multiple of final-year cash', value: (tv / v.f).toFixed(1) + 'x' },
          ],
          note: `Sensitivity: growth ${Math.max(0, v.g - 1)}% → ${m(tvAt(Math.max(0, v.g - 1)))}; growth ${v.g + 1}% → ${v.g + 1 < v.w ? m(tvAt(v.g + 1)) : 'n/a'}.`,
        };
      },
    },
    hear: ['"Terminal value is 70% of the DCF. I\'d want to stress that."', '"Cross-check the perpetuity growth TV against an exit multiple."'],
    mixup: {
      title: 'Perpetuity growth vs exit multiple',
      text: 'Perpetuity growth values the business on its own cash forever. The exit multiple values it at what buyers pay today. Bankers often calculate both: if a 2% growth rate implies a 12x exit multiple when peers trade at 7x, something is off.',
    },
    deeper: 'The long-term growth rate should not exceed the long-run growth of the economy (often taken as roughly 2–3% in nominal terms for mature markets), or the company would eventually become bigger than the economy. And the formula only works when the discount rate is above the growth rate.',
    related: ['dcf', 'wacc', 'valuation-multiple', 'annuity'],
  },

  {
    id: 'comparable-companies',
    term: 'Comparable companies (trading comps)',
    aliases: ['comparable companies', 'trading comps', 'comps', 'peer group', 'peers'],
    chapter: 'valuing-a-company',
    level: 'Beginner',
    short: 'Valuing a company by looking at the multiples at which similar listed companies trade on the stock market.',
    body: 'The method has three steps: pick a peer group of listed companies that resemble the target (same industry, similar size and growth); work out their [[valuation-multiple|multiples]], such as EV/EBITDA and P/E; apply the typical (usually median) multiple to the target\'s own profit.\n\nIt is quick and grounded in real market prices. Its weaknesses: no two companies are truly alike, and if the whole market is over- or under-valuing a sector, the comps will be too.',
    example: {
      intro: 'Four listed furniture makers (call them A, B, C, D) trade at 6.0x, 6.5x, 7.5x and 8.0x EBITDA.',
      steps: [
        'Median multiple = (6.5x + 7.5x) ÷ 2 = **7.0x**.',
        'Applied to the furniture maker\'s $2.0m EBITDA: enterprise value ≈ **$14.0m**.',
        'The full range, 6.0x to 8.0x, gives $12.0m to $16.0m.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'a', label: 'Peer A multiple', min: 3, max: 15, step: 0.5, value: 6, unit: 'x' },
        { id: 'b', label: 'Peer B multiple', min: 3, max: 15, step: 0.5, value: 6.5, unit: 'x' },
        { id: 'c', label: 'Peer C multiple', min: 3, max: 15, step: 0.5, value: 7.5, unit: 'x' },
        { id: 'd', label: 'Peer D multiple', min: 3, max: 15, step: 0.5, value: 8, unit: 'x' },
      ],
      draw(v, F) {
        const s = [v.a, v.b, v.c, v.d].sort((x, y) => x - y), med = (s[1] + s[2]) / 2, m = (x) => F.money(x, 1) + 'm';
        return {
          stats: [
            { label: 'Median multiple', value: med.toFixed(2) + 'x' },
            { label: 'Value of $2.0m EBITDA', value: m(2 * med), key: true },
            { label: 'Range', value: m(2 * s[0]) + ' to ' + m(2 * s[3]) },
          ],
        };
      },
    },
    hear: ['"Pull the comps and show me where we sit in the range."', '"Peer C isn\'t really comparable: it\'s twice the size."'],
    mixup: {
      title: 'Trading comps vs precedent transactions',
      text: 'Trading comps use the prices of small, everyday share trades, which don\'t give control of the company. [[precedent-transactions|Precedent transactions]] use the prices paid to buy whole companies, which usually include a premium for control.',
    },
    deeper: 'Bankers "clean" the peers\' numbers before comparing: removing one-off costs, aligning financial year ends, and using the same definition of debt for every company. They usually show the median rather than the average, because one unusual peer can pull an average a long way.',
    related: ['valuation-multiple', 'precedent-transactions', 'enterprise-value', 'market-cap'],
  },

  {
    id: 'precedent-transactions',
    term: 'Precedent transactions (deal comps)',
    aliases: ['precedent transactions', 'deal comps', 'transaction comps', 'control premium', 'takeover premium'],
    chapter: 'valuing-a-company',
    level: 'Beginner',
    short: 'Valuing a company by looking at the prices paid in past takeovers of similar businesses.',
    body: 'When a buyer acquires a whole company, it gains control: it can change the strategy, merge operations and cut costs. It usually pays extra for that, the **control premium**. So multiples from past acquisitions tend to be higher than the multiples at which shares trade day to day.\n\nPrecedent transactions answer the question a seller cares about: "what have buyers actually paid for businesses like mine?" Their weakness is that every deal happened at a different time, in different markets, for different reasons.',
    example: {
      intro: 'Three furniture makers were bought in recent years at 8.0x, 8.5x and 9.5x EBITDA.',
      steps: [
        'Median = **8.5x** EBITDA.',
        'Applied to $2.0m of EBITDA: enterprise value ≈ **$17.0m**.',
        'Trading comps gave $14.0m. The $3.0m gap (about 21%) is roughly what a buyer pays for control.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'm', label: 'Trading multiple of listed peers', min: 4, max: 12, step: 0.5, value: 7, unit: 'x' },
        { id: 'p', label: 'Premium paid for control', min: 0, max: 50, step: 5, value: 20, fmt: (x) => x + '%' },
        { id: 'e', label: 'EBITDA', min: 0.5, max: 5, step: 0.1, value: 2, unit: 'm', dp: 1 },
      ],
      draw(v, F) {
        const tr = v.m * v.e, tk = tr * (1 + v.p / 100), m = (x) => F.money(x, 1) + 'm';
        return {
          stats: [
            { label: 'Value from trading comps', value: m(tr) },
            { label: 'Likely takeover value', value: m(tk), key: true, note: (v.m * (1 + v.p / 100)).toFixed(1) + 'x EBITDA' },
          ],
          split: { parts: [{ label: 'Trading value', value: tr, tone: 'ink' }, { label: 'Control premium', value: tk - tr, tone: 'red' }], format: m },
        };
      },
    },
    hear: ['"Precedents point to 8 to 9 times for a business like this."', '"That deal was done at the top of the market, so I\'d discount it."'],
    mixup: {
      title: 'Control premium vs synergies',
      text: 'The control premium is what the buyer pays above the market price of the shares. Synergies are the cost savings or extra revenue the buyer expects from combining the businesses. Buyers justify a premium by pointing to synergies, but if they pay away all the synergies, the deal creates nothing for them.',
    },
    deeper: 'Public information on deals can be thin: private sellers often don\'t disclose prices, and EBITDA figures may be "adjusted" differently in each deal. Bankers note whether the buyer was a competitor (a "strategic" buyer, who can usually pay more because of synergies) or a [[private-equity|private equity]] fund (a "financial" buyer).',
    related: ['comparable-companies', 'valuation-multiple', 'm-and-a-sale-process', 'enterprise-value'],
  }
);
