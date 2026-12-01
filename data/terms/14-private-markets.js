/* Chapter 14: Private markets and asset management. */
(function () {
  const carry = (proceeds, called, hurdle, years) => {
    let lp = 0, gp = 0, left = proceeds;
    const cap = Math.min(left, called); lp += cap; left -= cap;
    const pref = Math.min(left, called * (Math.pow(1 + hurdle, years) - 1)); lp += pref; left -= pref;
    const catchup = Math.min(left, 0.25 * pref); gp += catchup; left -= catchup;
    lp += 0.8 * left; gp += 0.2 * left;
    return { lp, gp };
  };

  LIB.terms.push(
    {
      id: 'investment-fund',
      term: 'Investment fund',
      aliases: ['investment fund', 'fund', 'funds', 'mutual fund', 'asset manager', 'asset management', 'NAV', 'net asset value', 'management fee', 'LP', 'GP', 'limited partner', 'general partner', 'UCITS'],
      chapter: 'private-markets',
      level: 'Beginner',
      short: 'A pool of money from many investors, invested by a professional manager on their behalf.',
      body: 'Pooling lets investors share costs, spread their money across many holdings ([[diversification]]) and hire expertise. The fund\'s value per unit is its **net asset value (NAV)**: total assets minus liabilities, divided by the units outstanding. The manager is paid a **management fee**, a percentage of the money it manages each year.\n\nThe main families: everyday **mutual funds** (open every day for investors to buy and sell at NAV), [[etf|ETFs]] (traded on an exchange), [[hedge-fund|hedge funds]], and **private funds** for [[private-equity|private equity]], [[venture-capital|venture capital]] and [[private-credit|private credit]]. Private funds are usually partnerships: investors are **limited partners** (LPs), the manager is the **general partner** (GP), and money is locked in for around 10 years.',
      example: {
        intro: 'A fund holds $100m of investments and has 10 million units.',
        steps: [
          'NAV per unit = $100m ÷ 10m = **$10.00**.',
          'Its investments rise 8% to $108m: NAV = **$10.80**.',
          'A 1% management fee costs about $1.08m a year. Over decades, fees matter a lot: $10,000 growing at 7% a year becomes **$57,435** after 30 years with a 1% fee, versus **$74,017** with a 0.1% fee.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'r', label: 'Return before fees', min: 2, max: 12, step: 0.5, value: 7, unit: 'pct' },
          { id: 'f', label: 'Yearly fee', min: 0, max: 2.5, step: 0.05, value: 1, unit: 'pct', dp: 2 },
          { id: 'n', label: 'Years invested', min: 5, max: 40, step: 1, value: 30, unit: 'years' },
        ],
        draw(v, F) {
          const a = [], b = [];
          for (let t = 0; t <= v.n; t++) { a.push([t, 10000 * Math.pow(1 + (v.r - v.f) / 100, t)]); b.push([t, 10000 * Math.pow(1 + (v.r - 0.1) / 100, t)]); }
          const end = a[v.n][1], low = b[v.n][1];
          return {
            stats: [{ label: '$10,000 becomes', value: F.money(end), key: true }, { label: 'Lost to fees vs a 0.1% fund', value: F.money(low - end) }],
            line: {
              height: 220, series: [{ name: v.f.toFixed(2) + '% fee', label: v.f.toFixed(2) + '% fee', points: a, tone: 'red' }, { name: '0.10% fee', label: '0.10% fee', points: b, tone: 'grey', dash: true }],
              x: { min: 0, max: v.n, format: (x) => x + 'y', tipFormat: (x) => 'After ' + x + ' years', label: 'Years' },
              y: { min: 0, format: (x) => F.short(x) }, tipFormat: (x) => F.money(x), aria: 'Growth of $10,000 with two fee levels',
            },
          };
        },
      },
      hear: ['"The fund\'s NAV is struck daily at 4pm."', '"LPs have committed $2 billion to the new fund."'],
      mixup: {
        title: 'Open-ended vs closed-ended',
        text: 'An open-ended fund issues and redeems units whenever investors come or go, so it must keep some investments easy to sell. A closed-ended fund (including most private funds) has a fixed pool of money for a fixed life, so it can hold things that take years to sell.',
      },
      deeper: 'In Europe, funds sold to the general public mostly follow the **UCITS** rules on diversification, liquidity and leverage. Banks serve funds in many ways: as custodians holding their assets ([[custody]]), lenders to private funds ("fund finance"), and counterparties for their trades.',
      related: ['etf', 'hedge-fund', 'private-equity', 'diversification'],
    },

    {
      id: 'etf',
      term: 'ETF (exchange-traded fund)',
      aliases: ['ETF', 'ETFs', 'exchange-traded fund', 'index fund', 'passive investing', 'tracker'],
      chapter: 'private-markets',
      level: 'Beginner',
      short: 'A fund whose units trade on a stock exchange like shares, usually tracking an index at very low cost.',
      body: 'Most ETFs simply hold the shares or bonds in an [[stock-index|index]], so their performance follows it, minus a small fee. Because they trade on an exchange, investors can buy and sell them at any time during the day at market prices, rather than once a day at NAV like a traditional mutual fund.\n\nA behind-the-scenes mechanism keeps the price close to the value of the holdings: large dealers ("authorised participants") can create new ETF units by delivering the underlying shares, or redeem units for shares, and profit from any gap.',
      example: {
        intro: '$10,000 invested for 30 years in an index that returns 7% a year.',
        steps: [
          'Through an ETF with a 0.05% fee: about **$75,000**.',
          'Through an active fund charging 1.0% that merely matches the index: about **$57,400**.',
          'The difference, over $17,000, is entirely fees.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'ETF (index tracker)', 'Traditional active mutual fund'],
        rows: [
          ['Aim', 'Match an index', 'Beat an index'],
          ['Typical yearly fee', 'Very low (often well under 0.2%)', 'Higher (often around 0.5–1.5%)'],
          ['How you buy and sell', 'On a stock exchange, any time the market is open', 'Directly with the fund, once a day at NAV'],
          ['What it holds', 'Published daily', 'Published periodically'],
          ['Main risk', 'The market itself', 'The market, plus the manager\'s choices'],
        ],
      },
      hear: ['"Flows are moving from active funds into ETFs."', '"There\'s an ETF for almost every index now."'],
      mixup: {
        title: 'ETF vs index',
        text: 'An index is just a calculation. An ETF is a real fund you can buy that tries to follow it. Its returns can differ slightly from the index because of fees and trading costs ("tracking error").',
      },
      deeper: 'Not all ETFs are simple: some use derivatives to deliver two or three times the daily move of an index ("leveraged ETFs"), or the inverse. These behave very differently over longer periods and are meant for short-term trading.',
      related: ['investment-fund', 'stock-index', 'diversification', 'market-making'],
    },

    {
      id: 'hedge-fund',
      term: 'Hedge fund',
      aliases: ['hedge fund', 'hedge funds', 'long/short', 'short selling', 'short', 'shorting', 'prime broker', 'prime brokerage', 'alpha', '2 and 20'],
      chapter: 'private-markets',
      level: 'Intermediate',
      short: 'A lightly regulated private fund for professional or wealthy investors that uses a wide range of strategies (borrowing, short selling, derivatives) aiming to make money whether markets rise or fall.',
      body: 'Unlike a mutual fund, a hedge fund can **sell short**: borrow shares it doesn\'t own, sell them, and buy them back later, profiting if the price falls. Common strategies include long/short equity, global macro (betting on rates, currencies, economies), credit, and event-driven (mergers, bankruptcies).\n\nHedge funds traditionally charged "2 and 20": a 2% yearly management fee plus 20% of profits, though fees have come down. Banks serve them through **prime brokerage**: lending them cash and securities, holding their assets and clearing their trades, which creates [[counterparty-risk|counterparty risk]] for the banks (see [[archegos-2021|Archegos]]).',
      example: {
        intro: 'A long/short fund owns $100m of shares it likes and has sold short $80m of shares it dislikes. The market falls 10%.',
        steps: [
          'If everything moves with the market: the longs lose $10m, the shorts gain $8m. Net: **−$2m**.',
          'But suppose its picks are good: its longs do 3% better than the market and its shorts 3% worse. That adds $3m + $2.4m.',
          'Net result: **+$3.4m** in a falling market.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'm', label: 'Market move', min: -30, max: 30, step: 1, value: -10, fmt: (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x) + '%' },
          { id: 'l', label: 'Long positions', min: 0, max: 200, step: 10, value: 100, unit: 'm' },
          { id: 's', label: 'Short positions', min: 0, max: 200, step: 10, value: 80, unit: 'm' },
          { id: 'a', label: 'Stock-picking skill (outperformance)', min: -5, max: 5, step: 0.5, value: 3, fmt: (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(1) + '%' },
        ],
        draw(v, F) {
          const mkt = (v.l - v.s) * v.m / 100, skill = (v.l + v.s) * v.a / 100;
          return { stats: [{ label: 'From the market', value: F.money(mkt, 1) + 'm' }, { label: 'From stock picking', value: F.money(skill, 1) + 'm' }, { label: 'Total', value: F.money(mkt + skill, 1) + 'm', key: true }], note: 'Net exposure to the market: $' + (v.l - v.s) + 'm.' };
        },
      },
      hear: ['"The fund is running net long about 20%."', '"Prime brokers tightened margin terms after the losses."'],
      mixup: {
        title: 'Hedge fund vs hedging',
        text: 'Despite the name, many hedge funds take large risks. The name comes from early funds that "hedged" market risk by pairing long and short positions. [[hedging|Hedging]], the practice, means reducing a risk you already have.',
      },
      deeper: 'Because hedge funds borrow, their losses can force sudden selling. Banks manage that risk with margin requirements and limits on how much leverage they provide, and by monitoring concentrated positions. **Alpha** means returns from skill, after stripping out what came simply from market moves (**beta**).',
      related: ['investment-fund', 'counterparty-risk', 'archegos-2021', 'option'],
    },

    {
      id: 'private-equity',
      term: 'Private equity (PE)',
      aliases: ['private equity', 'PE', 'buyout', 'buyout fund', 'financial sponsor', 'sponsor', 'portfolio company', 'exit', 'dry powder'],
      chapter: 'private-markets',
      level: 'Beginner',
      short: 'Funds that buy whole companies (or large stakes), work to improve them over several years and sell them at a profit, often using a lot of debt.',
      body: 'A PE firm raises a fund from investors (pension funds, insurers, wealthy families) who commit money for about 10 years. It spends the first few years buying companies, usually through [[lbo|leveraged buyouts]], then works with management to grow profits, cut costs or make add-on acquisitions, and finally **exits** by selling the company or listing it in an [[ipo|IPO]].\n\nReturns come from three sources: growing the company\'s earnings, selling at a higher [[valuation-multiple|multiple]] than it paid, and paying down the debt with the company\'s cash. For banks, PE firms ("sponsors") are major clients of [[leveraged-finance|leveraged finance]] and M&A teams.',
      example: {
        intro: 'A fund buys a company with $50m of EBITDA for $500m (10x), using $275m of debt and $225m of its own money.',
        steps: [
          'Over five years, EBITDA grows to about $70m and the company\'s cash pays the debt down to $200m.',
          'It sells for 10 × $70m = $700m. After repaying the $200m of debt, the fund receives **$500m**.',
          'That is 2.2 times its $225m ([[moic|MOIC]]), an [[irr|IRR]] of about **17%** a year.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'Private equity (buyout)', 'Venture capital', 'Hedge fund'],
        rows: [
          ['Buys', 'Control of mature, profitable companies', 'Minority stakes in young startups', 'Tradable securities and derivatives'],
          ['Uses debt?', 'Heavily, at company level', 'Rarely', 'Often, at fund level'],
          ['Holding period', '3–7 years per company', '5–10 years per company', 'Days to years'],
          ['Money locked in', 'About 10 years', 'About 10 years', 'Usually withdrawable monthly or quarterly'],
          ['Typical outcome spread', 'Moderate', 'Most fail, a few win big', 'Depends on strategy'],
        ],
      },
      hear: ['"The sponsor is looking to exit in 2027."', '"There\'s a lot of dry powder chasing too few deals."'],
      mixup: {
        title: 'Private equity vs public equity',
        text: 'Public equity means shares traded on a stock exchange, which anyone can buy. Private equity means ownership stakes in companies that aren\'t listed, bought through private funds with long lock-ups.',
      },
      deeper: 'PE firms are paid a management fee (often around 1.5–2% of committed money) and [[carried-interest|carried interest]] (typically 20% of profits above a hurdle). Fund returns follow a [[j-curve|J-curve]]: negative in the early years, positive as companies are sold.',
      related: ['lbo', 'leveraged-finance', 'carried-interest', 'moic', 'j-curve'],
    },

    {
      id: 'lbo',
      term: 'LBO (leveraged buyout)',
      aliases: ['LBO', 'leveraged buyout', 'leveraged buy-out', 'buyout model', 'multiple expansion', 'deleveraging'],
      chapter: 'private-markets',
      level: 'Intermediate',
      short: 'Buying a company with a large amount of borrowed money, with the debt repaid out of the company\'s own cash flows.',
      body: 'It works like buying a rental flat with a mortgage: the rent pays the mortgage, and the owner keeps the whole increase in value on a small down payment. In an LBO, the company\'s cash flows service the debt, and the buyer\'s equity captures the growth.\n\nDebt magnifies returns: because the lenders\' claim is fixed, every dollar of extra value goes to the equity. It also magnifies risk: if profits fall, the company may not be able to pay its interest. See [[leverage-ratio|leverage]] and [[covenant|covenants]].',
      example: {
        intro: 'Price $500m (10 × $50m EBITDA); debt $275m (5.5x); equity $225m. After five years, EBITDA is about $70m and debt has been paid down to $200m. Exit at 10x.',
        steps: [
          'Exit value: 10 × $70m = $700m. Equity after repaying debt: $700m − $200m = **$500m**.',
          'MOIC = $500m ÷ $225m = **2.2x**; IRR ≈ **17%** a year.',
          'Without any debt, the same company would turn $500m into about $775m: 1.55x, an IRR of only about **9%**. The debt nearly doubled the yearly return.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'An LBO in five sliders. Starting EBITDA is $50m; the deal lasts five years.',
        inputs: [
          { id: 'em', label: 'Purchase price (× EBITDA)', min: 6, max: 14, step: 0.5, value: 10, unit: 'x' },
          { id: 'dm', label: 'Debt at purchase (× EBITDA)', min: 0, max: 7, step: 0.25, value: 5.5, unit: 'x', dp: 2 },
          { id: 'g', label: 'EBITDA growth per year', min: -5, max: 15, step: 0.5, value: 7, fmt: (x) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1) + '%' },
          { id: 'xm', label: 'Exit price (× EBITDA)', min: 6, max: 14, step: 0.5, value: 10, unit: 'x' },
          { id: 'pay', label: 'Debt repaid per year from cash', min: 0, max: 40, step: 1, value: 15, unit: 'm' },
        ],
        draw(v, F) {
          const price = 50 * v.em, debt0 = Math.min(price, 50 * v.dm), eq0 = price - debt0, e5 = 50 * Math.pow(1 + v.g / 100, 5);
          const debt5 = Math.max(0, debt0 - 5 * v.pay), eq5 = Math.max(0, e5 * v.xm - debt5), moic = eq0 > 0 ? eq5 / eq0 : 0;
          return {
            stats: [
              { label: 'Equity in', value: '$' + eq0.toFixed(0) + 'm' },
              { label: 'Equity out', value: '$' + eq5.toFixed(0) + 'm' },
              { label: 'MOIC', value: moic.toFixed(2) + 'x' },
              { label: 'IRR', value: moic > 0 ? F.pct(Math.pow(moic, 0.2) - 1, 1) : 'Total loss', key: true },
            ],
          };
        },
      },
      hear: ['"The model gets to a 20% IRR at a 10x exit."', '"Most of the return is deleveraging, not growth."'],
      mixup: {
        title: 'LBO vs MBO',
        text: 'In an LBO, a financial buyer (usually a PE fund) takes control. In a management buyout (MBO), the company\'s own managers lead the purchase, often backed by a PE fund. Both use a lot of debt.',
      },
      deeper: 'Returns are split into three "value creation" drivers: EBITDA growth, multiple expansion (selling at a higher multiple than you bought) and deleveraging (cash paying down debt). Lenders look at the same model from the other side: can the company service its debt if growth disappoints?',
      related: ['private-equity', 'leveraged-finance', 'moic', 'irr', 'leverage-ratio'],
    },

    {
      id: 'venture-capital',
      term: 'Venture capital (VC)',
      aliases: ['venture capital', 'VC', 'VCs', 'startup', 'startups', 'unicorn', 'power law', 'seed', 'Series A', 'Series B'],
      chapter: 'private-markets',
      level: 'Beginner',
      short: 'Investment in young, fast-growing private companies (startups) in exchange for shares, accepting that many will fail in the hope that a few become very large.',
      body: 'Startups raise money in rounds as they grow: **seed** (an idea and a small team), **Series A** (a product that works), **Series B, C** and beyond (scaling up). Each round sells new shares to investors at a higher value, if things go well ([[dilution]], [[cap-table|cap table]]).\n\nVC returns follow a **power law**: a small number of huge winners make up most of the gains, while many investments return little or nothing. So VCs look for companies that could grow very large, not merely survive. A company valued at over $1bn while still private is nicknamed a "unicorn".',
      example: {
        intro: 'A fund invests $1m in each of 20 startups.',
        steps: [
          '12 fail (return $0). 7 return an average of about 2.1x ($15m in total). 1 becomes a big success at 30x ($30m).',
          'Total returned: about $45m on $20m: **2.2x**.',
          'Without the single big winner, the fund would get back $15m: **0.75x**, a loss.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'A fund with 20 investments of $1m each.',
        inputs: [
          { id: 'f', label: 'How many fail completely', min: 0, max: 19, step: 1, value: 12 },
          { id: 's', label: 'Average multiple of the other survivors', min: 0, max: 5, step: 0.1, value: 2.1, unit: 'x' },
          { id: 'b', label: 'Multiple of the best company', min: 0, max: 100, step: 1, value: 30, unit: 'x', dp: 0 },
        ],
        draw(v) {
          const others = Math.max(0, 19 - v.f), total = v.b + others * v.s;
          return { stats: [{ label: 'Returned in total', value: '$' + total.toFixed(1) + 'm' }, { label: 'Fund multiple', value: (total / 20).toFixed(2) + 'x', key: true }, { label: 'Share from the best company', value: total > 0 ? Math.round(v.b / total * 100) + '%' : '0%' }] };
        },
      },
      hear: ['"We led the Series A at a $20m pre-money."', '"One deal will return the fund."'],
      mixup: {
        title: 'Venture capital vs private equity',
        text: 'VC buys minority stakes in young companies, mostly without debt, expecting many failures. [[private-equity|Private equity]] buys control of mature companies, using debt, expecting fewer but steadier wins.',
      },
      deeper: 'VCs usually receive **preferred shares** with protections such as liquidation preferences and anti-dilution rights. Corporate venture arms (large companies investing in startups in their industry) are common in sectors such as aerospace and defence. Some lenders also offer "venture debt" to startups that have already raised VC money.',
      related: ['cap-table', 'dilution', 'private-equity', 'moic', 'j-curve'],
    },

    {
      id: 'private-credit',
      term: 'Private credit (direct lending)',
      aliases: ['private credit', 'direct lending', 'private debt', 'unitranche', 'non-bank lender', 'BDC', 'fund finance'],
      chapter: 'private-markets',
      level: 'Intermediate',
      short: 'Loans made directly to companies by investment funds, rather than by banks or through public bond markets.',
      body: 'Since 2008, as banks became more constrained by capital rules, investment funds stepped in to lend directly, especially to mid-sized, [[private-equity|PE]]-owned companies. A typical product is the **unitranche**: one loan from one lender (or a small club) that replaces several layers of bank and bond debt.\n\nBorrowers pay more than for a syndicated bank loan, but get speed, certainty and flexibility: one counterparty, no [[credit-rating|rating]] needed, no public marketing. Investors (pension funds, insurers) get floating-rate income with [[covenant|covenants]]. Critics point to limited transparency and untested behaviour in a deep downturn.',
      example: {
        intro: 'A PE-owned company needs $200m to buy a competitor.',
        steps: [
          'Bank route: an underwritten term loan B, a rating, and syndication: about 6–8 weeks, at SOFR + 3.5% plus fees.',
          'Private credit route: a unitranche from one fund in 3–4 weeks, at SOFR + 5.75%, with no syndication risk.',
          'Extra cost: 2.25% × $200m = **$4.5m a year**, the price of speed and certainty.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'Syndicated bank loan', 'Private credit unitranche'],
        rows: [
          ['Lenders', 'Arranging banks, then many investors', 'One fund or a small club'],
          ['Speed and certainty', 'Depends on market conditions', 'Fast; terms fixed with one counterparty'],
          ['Pricing', 'Lower margin', 'Higher margin'],
          ['Covenants', 'Often covenant-lite', 'Usually financial maintenance tests'],
          ['Rating and public marketing', 'Usually needed', 'Not needed'],
          ['Can the loan be sold?', 'Traded in the secondary market', 'Usually held to maturity'],
        ],
      },
      hear: ['"Private credit took the deal from the banks."', '"It\'s a $400m unitranche at SOFR plus 575."'],
      mixup: {
        title: 'Private credit vs shadow banking',
        text: '"Shadow banking" is a broad, often critical label for credit provided outside regulated banks. Private credit is one part of it: lending funds, financed by long-term investors rather than deposits, so they can\'t suffer a deposit [[bank-run|run]], though they can face other pressures.',
      },
      deeper: 'Banks remain involved: they lend to private credit funds (subscription lines and asset-based "fund finance"), partner with them on deals, and compete with them. Regulators watch the links between banks and private credit closely.',
      related: ['leveraged-finance', 'term-loan', 'private-equity', 'covenant'],
    },

    {
      id: 'carried-interest',
      term: 'Carried interest (carry)',
      aliases: ['carried interest', 'carry', 'performance fee', 'hurdle rate', 'preferred return', 'catch-up', 'distribution waterfall', 'whole-fund waterfall'],
      chapter: 'private-markets',
      level: 'Intermediate',
      short: 'A private fund manager\'s share of the fund\'s profits, typically 20%, paid only after investors have their money back plus a minimum return.',
      body: 'Private funds pay out through a **distribution waterfall**. In the common "whole-fund" (European) version: first, investors get back all the money they put in; second, they receive a **preferred return** (a hurdle, often 8% a year); third, the manager receives a **catch-up** until it has 20% of the profits so far; finally, everything else is split 80% to investors, 20% to the manager.\n\nCarry aligns the manager with investors: it earns big only if they do. It is separate from the yearly management fee.',
      example: {
        intro: 'Investors put $100m into a fund. Five years later, it has returned $200m. The hurdle is 8% a year.',
        steps: [
          'Investors get their $100m back, then a preferred return of $100m × (1.08⁵ − 1) = **$46.9m**.',
          'The manager\'s catch-up: **$11.7m**, bringing it to 20% of the profit paid out so far.',
          'The remaining $41.3m is split 80/20. Totals: investors **$180m**, manager **$20m**, exactly 20% of the $100m profit.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'Whole-fund waterfall: $100m invested, 8% hurdle over five years, full catch-up, then 80/20.',
        inputs: [{ id: 'p', label: 'Total returned by the fund', min: 80, max: 300, step: 5, value: 200, unit: 'm' }],
        draw(v, F) {
          const r = carry(v.p, 100, 0.08, 5);
          return {
            stats: [{ label: 'Investors receive', value: '$' + r.lp.toFixed(1) + 'm', note: (r.lp / 100).toFixed(2) + 'x their money' }, { label: 'Manager\'s carry', value: '$' + r.gp.toFixed(1) + 'm', key: true }, { label: 'Carry as share of profit', value: v.p > 100 ? F.pct(r.gp / (v.p - 100), 1) : 'no profit' }],
            split: { parts: [{ label: 'To investors', value: r.lp, tone: 'ink' }, { label: 'To the manager', value: r.gp, tone: 'red' }], format: (x) => '$' + x.toFixed(1) + 'm' },
            note: v.p <= 146.9 ? 'Investors haven\'t yet received their capital plus the 8% hurdle: no carry is paid.' : '',
          };
        },
      },
      hear: ['"Carry is 20% over an 8% hurdle, with full catch-up."', '"The fund is in carry now."'],
      mixup: {
        title: 'Carry vs management fee',
        text: 'The management fee is paid every year regardless of results, to run the firm. Carry is paid only out of profits above the hurdle. Investors push for lower fees and higher hurdles; managers for the reverse.',
      },
      deeper: 'In the US-style "deal-by-deal" (American) waterfall, carry can be paid on each successful investment before investors have their whole fund back, so a **clawback** clause makes the manager return carry if later deals lose money. The tax treatment of carried interest is a long-running political debate in several countries.',
      related: ['private-equity', 'moic', 'j-curve', 'investment-fund'],
    },

    {
      id: 'moic',
      term: 'MOIC (multiple on invested capital)',
      aliases: ['MOIC', 'multiple on invested capital', 'money multiple', 'TVPI', 'DPI', 'cash-on-cash'],
      chapter: 'private-markets',
      level: 'Beginner',
      short: 'How many times an investment returns the money put in: total value out ÷ money in. 2.0x means you doubled your money.',
      body: 'MOIC is the simplest return measure: no formula, no time. That is its strength and its weakness. It shows the size of the gain, but ignores how long it took, so it is always quoted alongside the [[irr|IRR]], which does account for time.\n\nFor funds, you\'ll see two versions: **TVPI** (total value to paid-in: cash returned plus the value of what\'s still held) and **DPI** (distributions to paid-in: only cash actually returned). DPI is the one investors trust most, because it is real money.',
      example: {
        intro: 'You invest $10m and get back $25m.',
        steps: [
          'MOIC = $25m ÷ $10m = **2.5x**.',
          'If that took 5 years, the IRR is 2.5^(1/5) − 1 = **20.1%** a year.',
          'If it took 10 years, the IRR is only **9.6%**. Same multiple, very different investment.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'm', label: 'MOIC', min: 1, max: 5, step: 0.1, value: 2.5, unit: 'x' },
          { id: 'n', label: 'Years held', min: 1, max: 15, step: 1, value: 5, unit: 'years' },
        ],
        draw(v, F) {
          const pts = [];
          for (let t = 1; t <= 15; t++) pts.push([t, (Math.pow(v.m, 1 / t) - 1) * 100]);
          const irr = Math.pow(v.m, 1 / v.n) - 1;
          return {
            stats: [{ label: 'IRR', value: F.pct(irr, 1), key: true }],
            line: {
              height: 210, directLabels: false, series: [{ name: 'IRR', points: pts, tone: 'ink' }],
              x: { min: 1, max: 15, format: (x) => x + 'y', tipFormat: (x) => 'Over ' + x + ' years', label: 'Years held' },
              y: { min: 0, format: (x) => x.toFixed(0) + '%' }, tipFormat: (x) => x.toFixed(1) + '%',
              markers: [{ x: v.n, y: irr * 100, label: F.pct(irr, 1) }], aria: 'IRR for the same multiple over different holding periods',
            },
          };
        },
      },
      hear: ['"It\'s a 3x on a 6-year hold."', '"TVPI looks fine, but DPI is still under 0.5x."'],
      mixup: {
        title: 'MOIC vs IRR',
        text: 'MOIC answers "how much?"; [[irr|IRR]] answers "how fast?". A quick 1.3x can have a higher IRR than a slow 3x. Investors want both: a high multiple, achieved reasonably quickly.',
      },
      deeper: 'Because IRR can be boosted by returning money quickly (or by using short-term borrowing to delay calling investors\' money), sophisticated investors pay close attention to MOIC and DPI as a check on headline IRRs.',
      related: ['irr', 'private-equity', 'lbo', 'j-curve'],
    },

    {
      id: 'j-curve',
      term: 'J-curve',
      aliases: ['J-curve', 'j curve', 'capital call', 'drawdown', 'distributions', 'payback'],
      chapter: 'private-markets',
      level: 'Beginner',
      short: 'The typical pattern of a private equity or venture fund\'s cash flows: negative in the early years (money invested, fees paid, nothing sold yet), then rising as investments are sold.',
      body: 'Investors commit money upfront, but the fund only **calls** it as it finds deals, over the first few years. Fees start immediately, and early investments are rarely sold for years. So the investor\'s cumulative cash position dips first, then climbs as **distributions** arrive. Plotted over time, it looks like a "J".\n\nThe depth of the dip and how quickly the curve turns up both matter: investors plan their cash around capital calls, and a fund that takes longer to pay back ties up money for longer.',
      example: {
        intro: 'An investor commits $100m. The fund calls $25m a year in years 1–4, then returns $180m in total, spread evenly over years 5–10.',
        steps: [
          'By year 4, the investor is **$100m** out of pocket.',
          'Distributions of $30m a year start in year 5. The cumulative position turns positive in **year 8**.',
          'By year 10, the investor is **$80m** ahead: a 1.8x multiple.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'm', label: 'Final multiple', min: 0.8, max: 3, step: 0.1, value: 1.8, unit: 'x' },
          { id: 's', label: 'Year distributions start', min: 3, max: 7, step: 1, value: 5, fmt: (x) => 'Year ' + x },
        ],
        draw(v) {
          const pts = [[0, 0]];
          let cum = 0, low = 0, pay = null;
          for (let y = 1; y <= 12; y++) {
            if (y <= 4) cum -= 25;
            if (y >= v.s && y < v.s + 6) cum += v.m * 100 / 6;
            low = Math.min(low, cum);
            if (pay == null && y > 4 && cum >= 0) pay = y;
            pts.push([y, cum]);
          }
          return {
            stats: [{ label: 'Deepest point', value: '−$' + Math.abs(low).toFixed(0) + 'm' }, { label: 'Back in profit in', value: pay ? 'Year ' + pay : 'Never', key: true }, { label: 'Final position', value: (cum < 0 ? '−' : '+') + '$' + Math.abs(cum).toFixed(0) + 'm' }],
            line: {
              height: 220, directLabels: false, series: [{ name: 'Cumulative net cash', points: pts, tone: 'ink', area: true }],
              x: { min: 0, max: 12, format: (x) => 'Y' + x, tipFormat: (x) => 'End of year ' + x, label: 'Year' },
              y: { min: -120, max: 220, format: (x) => '$' + x + 'm' }, tipFormat: (x) => (x < 0 ? '−$' : '$') + Math.abs(x).toFixed(0) + 'm', aria: 'Cumulative cash position of the investor',
            },
          };
        },
      },
      hear: ['"The 2023 vintage is still at the bottom of its J-curve."', '"Capital calls have slowed as deal activity dropped."'],
      mixup: {
        title: 'Commitment vs invested capital',
        text: 'A $100m commitment is a promise to provide money when asked. Only the amount actually called is invested. Investors often commit more than they have spare in cash, counting on early distributions to fund later calls, which can strain them if exits slow down.',
      },
      deeper: 'A fund\'s **vintage** is the year it started investing; returns are compared with funds of the same vintage, because they faced the same market cycle. Secondary markets let investors sell their fund stakes before the end of the fund\'s life, usually at a discount.',
      related: ['private-equity', 'venture-capital', 'moic', 'carried-interest'],
    }
  );
})();
