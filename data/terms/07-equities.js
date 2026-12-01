/* Chapter 7: Equities. Running example: the furniture maker as if listed, 1,000,000 shares at $11, net income $900,000. */
LIB.terms.push(
  {
    id: 'share',
    term: 'Share (stock)',
    aliases: ['share', 'shares', 'stock', 'stocks', 'equity', 'equities', 'common stock', 'ordinary shares', 'preferred shares', 'shareholder', 'EPS', 'earnings per share'],
    chapter: 'equities',
    level: 'Beginner',
    short: 'A unit of ownership in a company. Owning shares gives you a slice of its profits and, usually, a vote on big decisions.',
    body: 'If a company has 1,000,000 shares and you own 10,000, you own 1% of it: 1% of its profits, 1% of any [[dividend|dividends]], and 1% of the votes at shareholder meetings. Shareholders are the owners, but they are paid **last**: lenders and suppliers come first ([[seniority]]). In exchange, their upside has no ceiling.\n\nShareholders also have **limited liability**: if the company fails, they can lose what they paid for their shares, but no more. **Preferred shares** sit between debt and ordinary shares: they get paid before ordinary shareholders, usually a fixed dividend, but often have no vote.',
    example: {
      intro: 'The furniture maker has 1,000,000 shares. You own 10,000. It earns $900,000 and pays out half as dividends. The share price is $11.',
      steps: [
        'Your ownership: 10,000 ÷ 1,000,000 = **1%**.',
        'Your slice of the profit: 1% × $900,000 = $9,000 (earnings per share, or EPS, = $0.90).',
        'Dividend you receive: 1% × $450,000 = **$4,500**.',
        'Your stake is worth 10,000 × $11 = **$110,000**.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'mine', label: 'Shares you own', min: 1000, max: 100000, step: 1000, value: 10000, unit: 'num' },
        { id: 'ni', label: 'Company net income', min: 100000, max: 3000000, step: 50000, value: 900000, unit: 'short' },
        { id: 'pay', label: 'Share of profit paid as dividends', min: 0, max: 100, step: 5, value: 50, fmt: (x) => x + '%' },
        { id: 'px', label: 'Share price', min: 1, max: 40, step: 0.5, value: 11, fmt: (x) => '$' + x.toFixed(2) },
      ],
      draw(v, F) {
        const own = v.mine / 1e6;
        return {
          stats: [
            { label: 'You own', value: F.pct(own, 2) },
            { label: 'Your dividend', value: F.money(own * v.ni * v.pay / 100), key: true },
            { label: 'Value of your shares', value: F.money(v.mine * v.px) },
            { label: 'Earnings per share', value: F.money(v.ni / 1e6, 2) },
          ],
        };
      },
    },
    hear: ['"The stock is up 12% this year."', '"Shareholders vote on the deal next month."'],
    mixup: {
      title: 'Shares vs bonds',
      text: 'A shareholder owns part of the company and shares in its success or failure, with no promised payment. A bondholder has lent money and is promised fixed payments, but gains nothing extra if the company does brilliantly. See [[bond]].',
    },
    deeper: 'Some companies have several share classes with different voting rights, for example founders holding shares with ten votes each. Shares are counted "fully diluted" by adding options and convertible securities that could become shares; see [[dilution]].',
    related: ['equity-value', 'dividend', 'market-cap', 'dilution', 'ipo'],
  },

  {
    id: 'dilution',
    term: 'Dilution',
    aliases: ['dilution', 'diluted', 'dilutive', 'fully diluted', 'pre-money', 'post-money', 'pre-money valuation', 'post-money valuation'],
    chapter: 'equities',
    level: 'Beginner',
    short: 'The drop in existing shareholders\' percentage ownership when a company issues new shares.',
    body: 'When a company sells new shares to raise money, the pie is cut into more slices, so each existing owner holds a smaller percentage. That is dilution.\n\nDilution of **ownership** is not the same as loss of **value**. If the new shares are sold at a fair price, the company also gains the cash, so each existing owner has a smaller slice of a bigger pie. Value is lost only if shares are sold too cheaply. Startups describe this with the **pre-money** value (before the new cash) and **post-money** value (after).',
    example: {
      intro: 'A founder owns all 1,000,000 shares of a company worth $10m (pre-money). An investor puts in $2.5m for new shares.',
      steps: [
        'Price per share = $10m ÷ 1,000,000 = $10. New shares = $2.5m ÷ $10 = 250,000.',
        'Total shares: 1,250,000. The founder now owns 1,000,000 ÷ 1,250,000 = **80%**.',
        'Post-money value = $10m + $2.5m = $12.5m. Founder\'s stake: 80% × $12.5m = **$10m**, unchanged.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'pre', label: 'Value before the new money (pre-money)', min: 2, max: 50, step: 0.5, value: 10, unit: 'm', dp: 1 },
        { id: 'raise', label: 'New money raised', min: 0.5, max: 20, step: 0.5, value: 2.5, unit: 'm', dp: 1 },
      ],
      draw(v, F) {
        const own = v.pre / (v.pre + v.raise), m = (x) => F.money(x, 2) + 'm';
        return {
          stats: [
            { label: 'Founder owns after', value: F.pct(own), key: true },
            { label: 'New shares issued', value: F.num(v.raise / (v.pre / 1e6)) },
            { label: 'Founder\'s stake is worth', value: m(own * (v.pre + v.raise)) },
          ],
          split: { parts: [{ label: 'Founder', value: own * 100, tone: 'ink' }, { label: 'New investor', value: (1 - own) * 100, tone: 'red' }], format: (x) => x.toFixed(1) + '%' },
        };
      },
    },
    hear: ['"The raise is about 20% dilutive."', '"What\'s the pre-money on this round?"'],
    mixup: {
      title: 'Dilution of ownership vs dilution of value',
      text: 'Owning a smaller percentage is fine if the company got fair value for the new shares. It hurts when shares are sold below their worth, for example in a "down round" when a startup raises money at a lower value than before.',
    },
    deeper: 'Analysts also look at **EPS dilution**: if new shares are issued to buy another company, earnings per share can fall if the acquired profits are small relative to the new shares. Stock options and convertible bonds are "potentially dilutive", which is why share counts are given on a fully diluted basis.',
    related: ['cap-table', 'share', 'venture-capital', 'ipo'],
  },

  {
    id: 'ipo',
    term: 'IPO (initial public offering)',
    aliases: ['IPO', 'initial public offering', 'listing', 'going public', 'float', 'flotation', 'greenshoe', 'over-allotment'],
    chapter: 'equities',
    level: 'Beginner',
    short: 'When a company first sells its shares to the public and lists them on a stock exchange.',
    body: 'Companies go public to raise money for growth, to let founders and early investors sell some shares, and to have listed shares they can use to buy other companies. The price: lots of public disclosure, regulatory oversight, and the scrutiny of the market every day.\n\nBanks run the process: they help write the prospectus, market the shares to investors on a **roadshow**, gather orders through [[bookbuilding]], and usually [[underwriting|underwrite]] the deal. IPOs are often priced a little below where shares are expected to trade, so that buyers see a first-day gain (a "pop").',
    example: {
      intro: 'A company sells 10 million new shares at $20 each.',
      steps: [
        'Money raised = 10,000,000 × $20 = **$200m** before costs.',
        'Banks\' underwriting fee of 5%: $10m. The company receives **$190m**.',
        'The shares open at $23: a 15% first-day gain.',
        'That gain, 10,000,000 × $3 = $30m, is money the company "left on the table" by pricing lower.',
      ],
    },
    visual: {
      kind: 'flow',
      steps: [
        { title: 'Choose the banks', text: 'The company hires one or more investment banks to lead the IPO and agrees their fees.', who: 'Company, lead banks', time: 'Months before' },
        { title: 'Due diligence and prospectus', text: 'Banks and lawyers investigate the business and write the prospectus: the legal document describing the company, its risks and its finances.', who: 'Company, banks, lawyers, auditors', docs: 'Prospectus (draft)', time: '2–4 months' },
        { title: 'Regulator review', text: 'The securities regulator (the SEC in the US, the AMF in France) reviews the prospectus before it can be used.', who: 'Regulator, lawyers', docs: 'Registration statement' },
        { title: 'Roadshow', text: 'Management presents the company to investors, usually over one or two weeks, with an indicative price range.', who: 'Management, banks, investors', time: '1–2 weeks' },
        { title: 'Bookbuilding', text: 'Investors place orders saying how many shares they want and at what price. The banks build the "book" of demand. See [[bookbuilding]].', who: 'Banks, investors' },
        { title: 'Pricing and allocation', text: 'The company and banks set the final price and decide which investors get how many shares.', who: 'Company, banks', docs: 'Underwriting agreement' },
        { title: 'First day of trading', text: 'Shares start trading on the exchange. The company receives the money a couple of days later, at settlement.', who: 'Exchange, investors' },
        { title: 'Stabilisation', text: 'For about 30 days, the banks may buy shares in the market to support the price, using an "over-allotment" option (the greenshoe).', who: 'Lead bank', time: 'About 30 days' },
      ],
    },
    hear: ['"The IPO was ten times oversubscribed."', '"They priced at the top of the range and traded up 15%."'],
    mixup: {
      title: 'Primary vs secondary shares',
      text: 'Primary shares are new shares issued by the company: the money goes to the company. Secondary shares are existing shares sold by current owners: the money goes to them. Many IPOs mix both.',
    },
    deeper: 'Alternatives to a classic IPO include a **direct listing** (shares simply start trading, no new money raised) and merging with a listed shell company (a SPAC). After an IPO, existing shareholders are usually barred from selling for a "lock-up" period, often around six months.',
    related: ['bookbuilding', 'underwriting', 'share', 'market-cap'],
  },

  {
    id: 'dividend',
    term: 'Dividend',
    aliases: ['dividend', 'dividends', 'dividend yield', 'payout ratio', 'ex-dividend'],
    chapter: 'equities',
    level: 'Beginner',
    short: 'A payment a company makes to its shareholders out of its profits, usually in cash and quoted per share.',
    body: 'A company\'s board decides how much of the year\'s profit to pay out (the **payout ratio**) and how much to keep to reinvest. Mature, steady companies often pay regular dividends; fast-growing ones usually pay none and reinvest everything.\n\n**Dividend yield = yearly dividend per share ÷ share price.** Lenders watch dividends closely: cash paid to shareholders is cash that can\'t repay debt, so loan agreements often restrict dividends when the company is highly indebted.',
    example: {
      intro: 'The furniture maker earns $900,000, has 1,000,000 shares and a share price of $11. It pays out half its profit.',
      steps: [
        'Total dividend = 50% × $900,000 = $450,000.',
        'Dividend per share = $450,000 ÷ 1,000,000 = **$0.45**.',
        'Dividend yield = $0.45 ÷ $11 = **4.1%**.',
        'The other $450,000 stays in the company.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'ni', label: 'Net income', min: 100000, max: 3000000, step: 50000, value: 900000, unit: 'short' },
        { id: 'pay', label: 'Payout ratio', min: 0, max: 100, step: 5, value: 50, fmt: (x) => x + '%' },
        { id: 'px', label: 'Share price', min: 2, max: 40, step: 0.5, value: 11, fmt: (x) => '$' + x.toFixed(2) },
      ],
      draw(v, F) {
        const dps = v.ni * v.pay / 100 / 1e6;
        return {
          stats: [{ label: 'Dividend per share', value: F.money(dps, 2) }, { label: 'Dividend yield', value: F.pct(dps / v.px), key: true }],
          split: { parts: [{ label: 'Paid to shareholders', value: v.ni * v.pay / 100, tone: 'red' }, { label: 'Kept in the company', value: v.ni * (1 - v.pay / 100), tone: 'ink' }], format: (x) => F.money(x) },
        };
      },
    },
    hear: ['"They cut the dividend to protect the balance sheet."', '"The stock yields about 4%."'],
    mixup: {
      title: 'Dividend vs interest',
      text: 'Interest is a contractual payment to lenders that must be paid. A dividend is optional: the board can cut or cancel it. Interest is usually tax-deductible for the company; dividends are paid from after-tax profit.',
    },
    deeper: 'Key dates: the board **declares** the dividend; shares bought on or after the **ex-dividend date** don\'t receive it (the share price typically drops by about the dividend that morning); the dividend is then **paid** to shareholders on record. Companies can also return cash through [[buyback|share buybacks]].',
    related: ['share', 'buyback', 'covenant', 'income-statement'],
  },

  {
    id: 'buyback',
    term: 'Share buyback',
    aliases: ['buyback', 'buybacks', 'share buyback', 'share repurchase', 'stock buyback', 'repurchase'],
    chapter: 'equities',
    level: 'Beginner',
    short: 'When a company uses its cash to buy back its own shares, reducing the number of shares in circulation.',
    body: 'A buyback is another way to return cash to shareholders, besides [[dividend|dividends]]. Shareholders who sell get cash; those who keep their shares end up owning a bigger percentage of the company, and profit per share (EPS) goes up because there are fewer shares.\n\nBuybacks are flexible (a company can stop at any time) and can be a good use of cash when management thinks the shares are cheap. Critics argue they are sometimes used to boost EPS, and executive bonuses, rather than investing in the business.',
    example: {
      intro: 'The furniture maker has 1,000,000 shares at $11 and earns $900,000. It spends $1.1m buying back shares.',
      steps: [
        'Shares bought = $1,100,000 ÷ $11 = 100,000. Shares left: 900,000.',
        'EPS before = $900,000 ÷ 1,000,000 = $0.90. After = $900,000 ÷ 900,000 = **$1.00**, up 11%.',
        'A shareholder with 10,000 shares now owns 1.11% instead of 1.00%.',
      ],
    },
    visual: {
      kind: 'calc',
      caption: 'Ignores the interest the cash would have earned, to keep it simple.',
      inputs: [
        { id: 'cash', label: 'Cash spent on the buyback', min: 0, max: 4, step: 0.1, value: 1.1, unit: 'm', dp: 1 },
        { id: 'px', label: 'Share price', min: 5, max: 30, step: 0.5, value: 11, fmt: (x) => '$' + x.toFixed(2) },
      ],
      draw(v, F) {
        const bought = Math.min(900000, v.cash * 1e6 / v.px), left = 1e6 - bought, eps = 900000 / left;
        return {
          stats: [{ label: 'Shares bought back', value: F.num(bought) }, { label: 'New EPS', value: F.money(eps, 2), key: true, note: 'from $0.90 (' + F.pct(eps / 0.9 - 1) + ')' }],
        };
      },
    },
    hear: ['"They announced a $2 billion buyback."', '"The buyback is EPS-accretive but adds leverage."'],
    mixup: {
      title: 'Buyback vs dividend',
      text: 'A dividend pays every shareholder in proportion, and is hard to cut without upsetting investors. A buyback pays only those who choose to sell, can be switched on and off, and raises the ownership share of everyone else.',
    },
    deeper: 'If a buyback is funded with new debt, it raises [[leverage-ratio|leverage]]: lenders often limit buybacks in loan agreements, just as they limit dividends. Bought-back shares are usually cancelled or held "in treasury" by the company.',
    related: ['dividend', 'share', 'market-cap', 'covenant'],
  },

  {
    id: 'stock-index',
    term: 'Stock index',
    aliases: ['stock index', 'index', 'indices', 'indexes', 'S&P 500', 'CAC 40', 'Euro Stoxx 50', 'benchmark index'],
    chapter: 'equities',
    level: 'Beginner',
    short: 'A single number that tracks the value of a group of shares, used to measure how a market or sector is doing.',
    body: 'Instead of following hundreds of share prices, investors follow an index: the S&P 500 for large US companies, the CAC 40 for large French ones, the Euro Stoxx 50 for the euro area. Most major indices are **weighted by [[market-cap|market capitalisation]]**: bigger companies move the index more.\n\nIndices are also products: index funds and [[etf|ETFs]] simply hold the shares in the index, and fund managers are judged against the index they aim to beat (their "benchmark").',
    example: {
      intro: 'A mini index of three companies, weighted by size: A is worth $60bn, B $30bn, C $10bn (total $100bn). The index stands at 1,000.',
      steps: [
        'Weights: A 60%, B 30%, C 10%.',
        'Today A rises 10%, B falls 5%, C is flat.',
        'Index change = 60% × 10% + 30% × (−5%) + 10% × 0% = 6% − 1.5% = **+4.5%**.',
        'The index moves from 1,000 to **1,045**. Most of the move came from A, the biggest company.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'a', label: 'Company A (60% weight) today', min: -20, max: 20, step: 1, value: 10, fmt: (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x) + '%' },
        { id: 'b', label: 'Company B (30% weight) today', min: -20, max: 20, step: 1, value: -5, fmt: (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x) + '%' },
        { id: 'c', label: 'Company C (10% weight) today', min: -20, max: 20, step: 1, value: 0, fmt: (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x) + '%' },
      ],
      draw(v, F) {
        const chg = 0.6 * v.a + 0.3 * v.b + 0.1 * v.c;
        return {
          stats: [{ label: 'Index change', value: F.pct(chg / 100, 2), key: true }, { label: 'New index level', value: F.num(1000 * (1 + chg / 100), 1) }],
          split: { parts: [{ label: 'A', value: 60, tone: 'ink' }, { label: 'B', value: 30, tone: 'grey' }, { label: 'C', value: 10, tone: 'fill' }], format: (x) => x + '% weight' },
        };
      },
    },
    hear: ['"The S&P closed up 1.2%."', '"The fund beat its benchmark by 2 points this year."'],
    mixup: {
      title: 'Index vs fund',
      text: 'An index is just a calculation: you can\'t invest in it directly. An index fund or ETF is a real fund that buys the shares in the index so that its value follows it, minus small fees.',
    },
    deeper: 'Not every index is weighted by size: some famous older ones are weighted by share price, and some newer ones give every company the same weight. Index providers set the rules for which companies get in or out, and changes can move share prices because index funds must then buy or sell.',
    related: ['market-cap', 'etf', 'share', 'diversification'],
  },

  {
    id: 'market-cap',
    term: 'Market capitalisation (market cap)',
    aliases: ['market cap', 'market capitalisation', 'market capitalization', 'large cap', 'small cap', 'mid cap'],
    chapter: 'equities',
    level: 'Beginner',
    short: 'The total stock-market value of a company\'s shares: share price × number of shares.',
    body: 'Market cap is the market\'s current verdict on what the shareholders\' stake is worth: the [[equity-value|equity value]] of a listed company. It changes every second the market is open.\n\nInvestors group companies by size: "large caps" (in the US, usually tens of billions of dollars and up), "mid caps" and "small caps". Size matters for which [[stock-index|indices]] include the company and which funds can buy it.',
    example: {
      intro: 'A listed company has 500 million shares trading at $40.',
      steps: [
        'Market cap = 500,000,000 × $40 = **$20bn**.',
        'It has $5bn of debt and $1bn of cash, so its [[enterprise-value|enterprise value]] = $20bn + $5bn − $1bn = **$24bn**.',
        'If the share price falls 10% to $36, market cap falls to $18bn; the debt doesn\'t change.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'px', label: 'Share price', min: 5, max: 100, step: 1, value: 40, fmt: (x) => '$' + x },
        { id: 'n', label: 'Shares (millions)', min: 50, max: 2000, step: 50, value: 500, fmt: (x) => x.toLocaleString('en-US') + 'm' },
        { id: 'nd', label: 'Net debt', min: -5, max: 20, step: 0.5, value: 4, fmt: (x) => (x < 0 ? '−$' + (-x).toFixed(1) : '$' + x.toFixed(1)) + 'bn' },
      ],
      draw(v, F) {
        const mc = v.px * v.n / 1000;
        return {
          stats: [{ label: 'Market cap', value: F.money(mc, 1) + 'bn', key: true }, { label: 'Enterprise value', value: F.money(mc + v.nd, 1) + 'bn' }],
        };
      },
    },
    hear: ['"It\'s a $20 billion market cap company."', '"Small caps underperformed large caps this year."'],
    mixup: {
      title: 'Market cap vs enterprise value',
      text: 'Market cap is the value of the shares only. [[enterprise-value|Enterprise value]] adds the company\'s net debt, giving the value of the whole business. Two companies with the same market cap can have very different enterprise values if one carries much more debt.',
    },
    deeper: '"Free float" market cap counts only the shares that actually trade, leaving out large blocks held by founders, governments or parent companies. Most major indices use free-float weights.',
    related: ['equity-value', 'enterprise-value', 'stock-index', 'share'],
  },

  {
    id: 'cap-table',
    term: 'Cap table (capitalisation table)',
    aliases: ['cap table', 'capitalisation table', 'capitalization table', 'option pool', 'funding round', 'Series A', 'seed round'],
    chapter: 'equities',
    level: 'Beginner',
    short: 'A table listing who owns a company\'s shares, options and other securities, and what percentage of the company each holds.',
    body: 'Cap tables matter most for startups, which raise money in rounds (seed, Series A, Series B...). Each round brings in new investors and new shares, so everyone else is [[dilution|diluted]]. The cap table shows founders, employees (through an **option pool** set aside for future hires), and each round\'s investors.\n\nInvestors in later rounds often get **preferred shares** with extra rights, such as getting their money back first in a sale ("liquidation preference"). So the cap table tells you not just who owns what, but who gets paid what in an exit.',
    example: {
      intro: 'Before Series A: founders 8m shares, option pool 1m, seed investor 1m (10m in total). A Series A investor puts in $5m at a $20m pre-money value.',
      steps: [
        'Price per share = $20m ÷ 10m = **$2.00**. New shares = $5m ÷ $2 = 2.5m. Total: 12.5m.',
        'Founders: 8m ÷ 12.5m = **64%** (from 80%).',
        'Option pool 8%, seed investor 8%, Series A investor **20%**.',
        'Post-money value: $25m. The founders\' 64% is worth $16m, the same as their 80% of $20m before.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'raise', label: 'Series A raised', min: 1, max: 20, step: 0.5, value: 5, unit: 'm', dp: 1 },
        { id: 'pre', label: 'Pre-money value', min: 5, max: 80, step: 1, value: 20, unit: 'm' },
      ],
      draw(v, F) {
        const k = v.pre / (v.pre + v.raise), pct = (x) => x.toFixed(1) + '%';
        return {
          stats: [{ label: 'Price per share', value: F.money(v.pre / 10, 2) }, { label: 'Founders own after', value: pct(80 * k), key: true }, { label: 'Series A owns', value: pct(100 * (1 - k)) }],
          splits: [
            { title: 'Before Series A', format: pct, parts: [{ label: 'Founders', value: 80, tone: 'ink' }, { label: 'Option pool', value: 10, tone: 'grey' }, { label: 'Seed', value: 10, tone: 'fill' }] },
            { title: 'After Series A', format: pct, parts: [{ label: 'Founders', value: 80 * k, tone: 'ink' }, { label: 'Option pool', value: 10 * k, tone: 'grey' }, { label: 'Seed', value: 10 * k, tone: 'fill' }, { label: 'Series A', value: 100 * (1 - k), tone: 'red' }] },
          ],
        };
      },
    },
    hear: ['"Send me the fully diluted cap table."', '"The new round tops up the option pool before the money comes in."'],
    mixup: {
      title: 'Ownership vs payout',
      text: 'A 20% owner doesn\'t always get 20% of the sale proceeds. With a 1x liquidation preference, an investor who put in $5m gets that $5m back first if the company sells cheaply, before ordinary shareholders see anything.',
    },
    deeper: 'Investors often insist the option pool is enlarged **before** their money comes in, so the dilution falls on existing holders only. Convertible notes and SAFEs (simple agreements for future equity) turn into shares at the next round, which is why they appear on a fully diluted cap table. See [[venture-capital|venture capital]].',
    related: ['dilution', 'venture-capital', 'share', 'equity-value'],
  }
);
