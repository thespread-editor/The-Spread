/* Chapter 2: Reading a company.
   Running example: a small furniture maker with $10m of sales. Its numbers are consistent across all terms:
   revenue 10.0, cost of goods 6.0, operating costs 2.0, EBITDA 2.0, depreciation 0.5, operating profit 1.5,
   interest 0.3, tax 0.3 (25%), net income 0.9. Cash 1.0, receivables 1.5, inventory 2.0, fixed assets 5.5,
   payables 1.0, bank loan 4.0, equity 5.0. */
LIB.terms.push(
  {
    id: 'income-statement',
    term: 'Income statement (P&L)',
    aliases: ['income statement', 'P&L', 'profit and loss', 'profit and loss statement', 'net income', 'revenue', 'gross profit', 'operating profit', 'EBIT'],
    chapter: 'reading-a-company',
    level: 'Beginner',
    short: 'The financial statement that shows a company\'s sales, its costs and the profit left over, for a period such as a year.',
    body: 'The income statement reads from top to bottom like a staircase. It starts with **revenue** (sales), takes off each kind of cost in turn, and ends with **net income**, the profit that belongs to the shareholders. Each step down has its own name, and bankers quote whichever step suits the question: gross profit, [[ebitda|EBITDA]], operating profit (EBIT) or net income.\n\nIt measures performance over a period. Two other statements complete the picture: the [[balance-sheet|balance sheet]] (what the company owns and owes on one day) and the [[cash-flow-statement|cash flow statement]] (where the cash actually went).',
    example: {
      intro: 'A small furniture maker\'s year, in millions of dollars.',
      steps: [
        'Revenue $10.0m − cost of the wood, labour and parts that went into the furniture $6.0m = **gross profit $4.0m**.',
        'Minus operating costs (office salaries, rent, marketing) $2.0m = **EBITDA $2.0m**.',
        'Minus [[depreciation]] of machines $0.5m = **operating profit (EBIT) $1.5m**.',
        'Minus interest on the bank loan $0.3m = profit before tax $1.2m. Minus 25% tax ($0.3m) = **net income $0.9m**.',
      ],
    },
    visual: {
      kind: 'calc',
      caption: 'Where each dollar of sales ends up. Depreciation ($0.5m) and the 25% tax rate are fixed.',
      inputs: [
        { id: 'rev', label: 'Revenue', min: 5, max: 20, step: 0.5, value: 10, unit: 'm', dp: 1 },
        { id: 'cogs', label: 'Cost of goods, % of revenue', min: 40, max: 85, step: 1, value: 60, fmt: (x) => x + '%' },
        { id: 'opex', label: 'Operating costs', min: 0.5, max: 5, step: 0.25, value: 2, unit: 'm', dp: 2 },
        { id: 'int', label: 'Interest', min: 0, max: 1, step: 0.05, value: 0.3, unit: 'm', dp: 2 },
      ],
      draw(v, F) {
        const cogs = v.rev * v.cogs / 100, ebitda = v.rev - cogs - v.opex, dep = 0.5;
        const pbt = ebitda - dep - v.int, tax = Math.max(0, pbt) * 0.25, ni = pbt - tax;
        const m = (x) => F.money(x, 2) + 'm';
        return {
          stats: [
            { label: 'Gross profit', value: m(v.rev - cogs) },
            { label: 'EBITDA', value: m(ebitda), note: F.pct(ebitda / v.rev) + ' of revenue' },
            { label: 'Net income', value: m(ni), key: true },
          ],
          split: { parts: [
            { label: 'Cost of goods', value: cogs, tone: 'fill' }, { label: 'Operating costs', value: v.opex, tone: 'grey' },
            { label: 'Depreciation', value: dep, tone: 'grey' }, { label: 'Interest', value: v.int, tone: 'grey' },
            { label: 'Tax', value: tax, tone: 'fill' }, { label: 'Net income', value: Math.max(0, ni), tone: 'red' },
          ], format: m },
          note: ni < 0 ? 'Costs are bigger than revenue: the company makes a loss.' : '',
        };
      },
    },
    hear: ['"Top line grew 8%, but the bottom line was flat."', '"What does the P&L look like below EBITDA?"'],
    mixup: {
      title: 'Profit vs cash',
      text: 'A sale counts as revenue when it is made, even if the customer pays three months later. So a company can show a healthy profit and still run out of cash. The [[cash-flow-statement|cash flow statement]] shows the cash side.',
    },
    deeper: '"Top line" means revenue and "bottom line" means net income, because of where they sit on the page. Companies following IFRS or US GAAP accounting rules must also show earnings per share. Watch for one-off items ("exceptional" or "non-recurring" costs): analysts often add them back to see the underlying profit, and companies are tempted to call too many things one-off.',
    related: ['balance-sheet', 'cash-flow-statement', 'ebitda', 'depreciation'],
  },

  {
    id: 'balance-sheet',
    term: 'Balance sheet',
    aliases: ['balance sheet', 'assets', 'liabilities', 'shareholders\' equity', 'book value'],
    chapter: 'reading-a-company',
    level: 'Beginner',
    short: 'A snapshot of what a company owns (assets) and what it owes (liabilities) on one date. The difference belongs to the owners (equity).',
    body: 'The balance sheet always balances: **assets = liabilities + equity**. Assets are things the company owns that have value: cash, money customers owe it, stock, machines and buildings. Liabilities are what it owes: bills from suppliers, loans, taxes due. Equity is what is left for the shareholders.\n\nLenders read it to see how much the company owes compared with what it owns, and how much cash it holds. Unlike the [[income-statement|income statement]], which covers a year, the balance sheet is a picture of one day, usually the last day of the year.',
    example: {
      intro: 'The furniture maker\'s balance sheet at year end, in millions of dollars.',
      steps: [
        'Assets: cash $1.0m + money owed by customers $1.5m + stock of wood and furniture $2.0m + machines and workshop $5.5m = **$10.0m**.',
        'Liabilities: unpaid supplier bills $1.0m + bank loan $4.0m = **$5.0m**.',
        'Equity = $10.0m − $5.0m = **$5.0m**. Check: $10.0m = $5.0m + $5.0m.',
        'Buy a $1m machine with a new loan: assets rise to $11m and liabilities to $6m. Equity is unchanged and the sheet still balances.',
      ],
    },
    visual: {
      kind: 'calc',
      caption: 'Both bars always add up to the same total: that is why it is called a balance sheet.',
      inputs: [
        { id: 'loan', label: 'New loan used to buy machines', min: 0, max: 5, step: 0.5, value: 0, unit: 'm', dp: 1 },
        { id: 'profit', label: 'Profit kept this year (as cash)', min: -2, max: 2, step: 0.25, value: 0, fmt: (x) => (x < 0 ? '−$' + (-x).toFixed(2) : '$' + x.toFixed(2)) + 'm' },
      ],
      draw(v, F) {
        const cash = 1 + v.profit, fixed = 5.5 + v.loan, debt = 4 + v.loan, eq = 5 + v.profit;
        const m = (x) => F.money(x, 2) + 'm';
        return {
          stats: [
            { label: 'Total assets', value: m(cash + 1.5 + 2 + fixed) },
            { label: 'Total liabilities', value: m(1 + debt) },
            { label: 'Equity', value: m(eq), key: true },
          ],
          splits: [
            { title: 'Assets', format: m, parts: [{ label: 'Cash', value: Math.max(0, cash), tone: 'red' }, { label: 'Owed by customers', value: 1.5, tone: 'fill' }, { label: 'Stock', value: 2, tone: 'grey' }, { label: 'Machines and workshop', value: fixed, tone: 'ink' }] },
            { title: 'Liabilities + equity', format: m, parts: [{ label: 'Supplier bills', value: 1, tone: 'fill' }, { label: 'Bank loans', value: debt, tone: 'grey' }, { label: 'Equity', value: Math.max(0, eq), tone: 'ink' }] },
          ],
          note: cash < 0 ? 'Cash would go below zero: the company would need to borrow to cover the loss.' : '',
        };
      },
    },
    hear: ['"The balance sheet is strong: low debt, plenty of cash."', '"How much of the asset side is receivables?"'],
    mixup: {
      title: 'Book value vs market value',
      text: 'Equity on the balance sheet ("book value") is an accounting number built from past prices. What the shares are worth on the stock market ([[market-cap|market capitalisation]]) can be far higher or lower.',
    },
    deeper: 'Assets and liabilities are split into **current** (due or usable within a year) and **non-current**. Current assets minus current liabilities is closely related to [[working-capital|working capital]]. Some valuable things never appear on the balance sheet at all, such as a brand built up over years or a skilled team.',
    related: ['income-statement', 'cash-flow-statement', 'working-capital', 'equity-value'],
  },

  {
    id: 'cash-flow-statement',
    term: 'Cash flow statement',
    aliases: ['cash flow statement', 'statement of cash flows', 'operating cash flow', 'cash from operations'],
    chapter: 'reading-a-company',
    level: 'Beginner',
    short: 'The financial statement that shows the cash that actually came in and went out during a period, and why.',
    body: 'Profit and cash are not the same thing, so this statement starts from net income and adjusts it to real cash. It has three sections:\n\n**Operating**: cash made by the business itself (profit, plus non-cash costs like [[depreciation]] added back, minus cash tied up in [[working-capital|working capital]]). **Investing**: cash spent on, or received from selling, machines, buildings and other businesses. **Financing**: cash from or to lenders and shareholders (new loans, repayments, dividends). The three add up to the change in the company\'s cash balance.',
    example: {
      intro: 'The furniture maker\'s year, in millions of dollars.',
      steps: [
        'Operating: net income $0.9m + depreciation $0.5m (a cost, but no cash left) − $0.4m more tied up in stock and unpaid customer bills = **$1.0m**.',
        'Investing: new machines **−$0.7m**.',
        'Financing: loan repayment −$0.5m and dividend −$0.1m = **−$0.6m**.',
        'Change in cash: $1.0m − $0.7m − $0.6m = **−$0.3m**. The company made a $0.9m profit, yet its cash fell.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'ni', label: 'Net income', min: -1, max: 3, step: 0.1, value: 0.9, fmt: (x) => (x < 0 ? '−$' + (-x).toFixed(1) : '$' + x.toFixed(1)) + 'm' },
        { id: 'wc', label: 'Extra cash tied up in working capital', min: -1, max: 2, step: 0.1, value: 0.4, fmt: (x) => (x < 0 ? '−$' + (-x).toFixed(1) : '$' + x.toFixed(1)) + 'm' },
        { id: 'capex', label: 'Spent on machines', min: 0, max: 3, step: 0.1, value: 0.7, unit: 'm', dp: 1 },
        { id: 'fin', label: 'Paid to lenders and shareholders', min: 0, max: 2, step: 0.1, value: 0.6, unit: 'm', dp: 1 },
      ],
      draw(v, F) {
        const op = v.ni + 0.5 - v.wc, net = op - v.capex - v.fin;
        const m = (x) => F.money(x, 2) + 'm';
        return {
          stats: [
            { label: 'Operating', value: m(op), note: 'includes $0.5m depreciation added back' },
            { label: 'Investing', value: m(-v.capex) },
            { label: 'Financing', value: m(-v.fin) },
            { label: 'Change in cash', value: m(net), key: true },
          ],
        };
      },
    },
    hear: ['"Earnings were fine, but cash conversion was poor: working capital ate it."', '"Look at operating cash flow, not just net income."'],
    mixup: {
      title: 'Cash flow vs profit',
      text: 'Profit counts sales when they are made and spreads the cost of machines over years. Cash flow counts money when it actually moves. A growing company that gives customers time to pay can be profitable and short of cash at the same time.',
    },
    deeper: 'Lenders care most about the operating section, because loans are repaid from cash, not from profit. Operating cash flow minus spending on machines (capital expenditure, or **capex**) is [[free-cash-flow|free cash flow]], the cash available to repay debt or pay shareholders.',
    related: ['free-cash-flow', 'income-statement', 'working-capital', 'depreciation'],
  },

  {
    id: 'ebitda',
    term: 'EBITDA',
    aliases: ['EBITDA', 'earnings before interest, tax, depreciation and amortisation', 'EBITDA margin', 'adjusted EBITDA'],
    chapter: 'reading-a-company',
    level: 'Beginner',
    short: 'Earnings before interest, tax, depreciation and amortisation: a measure of the profit a business makes from its everyday operations.',
    body: 'EBITDA strips out four things to show how much the core business earns: **interest** (depends on how the company is financed), **tax** (depends on the country), and **depreciation and amortisation** (accounting charges for past investment, not cash spent this year). That makes companies easier to compare.\n\nBankers use it constantly: loan sizes are set as a multiple of EBITDA ([[leverage-ratio|leverage]]), and companies are valued at a multiple of it ([[valuation-multiple|EV/EBITDA]]). EBITDA divided by revenue is the **EBITDA margin**.',
    example: {
      intro: 'The furniture maker, in millions of dollars.',
      steps: [
        'Revenue $10.0m − cost of goods $6.0m − operating costs $2.0m = **EBITDA $2.0m**.',
        'Same answer from the bottom: operating profit $1.5m + depreciation $0.5m = $2.0m.',
        'EBITDA margin = $2.0m ÷ $10.0m = **20%**.',
        'With a $4.0m bank loan, debt is $4.0m ÷ $2.0m = **2.0 times** EBITDA.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'rev', label: 'Revenue', min: 5, max: 20, step: 0.5, value: 10, unit: 'm', dp: 1 },
        { id: 'cogs', label: 'Cost of goods, % of revenue', min: 40, max: 85, step: 1, value: 60, fmt: (x) => x + '%' },
        { id: 'opex', label: 'Operating costs', min: 0.5, max: 5, step: 0.25, value: 2, unit: 'm', dp: 2 },
        { id: 'debt', label: 'Debt', min: 0, max: 15, step: 0.5, value: 4, unit: 'm', dp: 1 },
      ],
      draw(v, F) {
        const e = v.rev * (1 - v.cogs / 100) - v.opex;
        return {
          stats: [
            { label: 'EBITDA', value: F.money(e, 2) + 'm', key: true },
            { label: 'EBITDA margin', value: F.pct(e / v.rev) },
            { label: 'Debt ÷ EBITDA', value: e > 0 ? (v.debt / e).toFixed(1) + 'x' : 'n/a', note: e > 0 ? '' : 'EBITDA is zero or negative' },
          ],
        };
      },
    },
    hear: ['"The business does about $2 million of EBITDA."', '"Is that reported or adjusted EBITDA?"'],
    mixup: {
      title: 'EBITDA vs cash flow',
      text: 'EBITDA ignores spending on new machines, cash tied up in [[working-capital|working capital]], interest and tax, all of which are real cash out. A company with high EBITDA can still burn cash. [[free-cash-flow|Free cash flow]] is the stricter measure.',
    },
    deeper: '**Adjusted EBITDA** adds back costs management calls one-off: restructuring, legal settlements, deal fees. Some adjustments are fair; others flatter the number. Loan agreements define exactly which add-backs are allowed, because covenants and pricing are tested on EBITDA.',
    related: ['income-statement', 'leverage-ratio', 'valuation-multiple', 'free-cash-flow'],
  },

  {
    id: 'free-cash-flow',
    term: 'Free cash flow (FCF)',
    aliases: ['free cash flow', 'FCF', 'capex', 'capital expenditure', 'cash conversion'],
    chapter: 'reading-a-company',
    level: 'Beginner',
    short: 'The cash a business generates after paying its running costs and the investment needed to keep going: the cash that is "free" to repay debt or pay owners.',
    body: 'The simplest version is **free cash flow = operating cash flow − capital expenditure (capex)**. Capex is spending on long-lasting assets such as machines, vehicles and buildings.\n\nLenders love this number because it is what actually repays a loan. Investors use it in [[dcf|DCF]] valuations. Free cash flow divided by [[ebitda|EBITDA]] is called **cash conversion**: how much of the headline profit turns into spendable cash.',
    example: {
      intro: 'The furniture maker, in millions of dollars.',
      steps: [
        'EBITDA $2.0m − interest $0.3m − tax $0.3m = $1.4m.',
        '− $0.4m extra tied up in stock and customer bills = operating cash flow **$1.0m**.',
        '− capex on new machines $0.7m = **free cash flow $0.3m**.',
        'Cash conversion = $0.3m ÷ $2.0m = 15%. Most of the EBITDA never became spare cash.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'e', label: 'EBITDA', min: 0.5, max: 5, step: 0.1, value: 2, unit: 'm', dp: 1 },
        { id: 'it', label: 'Interest and tax paid', min: 0, max: 2, step: 0.1, value: 0.6, unit: 'm', dp: 1 },
        { id: 'wc', label: 'Extra working capital', min: 0, max: 1.5, step: 0.1, value: 0.4, unit: 'm', dp: 1 },
        { id: 'cx', label: 'Capex', min: 0, max: 3, step: 0.1, value: 0.7, unit: 'm', dp: 1 },
      ],
      draw(v, F) {
        const fcf = v.e - v.it - v.wc - v.cx;
        const m = (x) => F.money(x, 2) + 'm';
        return {
          stats: [
            { label: 'Free cash flow', value: m(fcf), key: true },
            { label: 'Cash conversion', value: F.pct(fcf / v.e, 0), note: 'free cash flow ÷ EBITDA' },
          ],
          split: { parts: [{ label: 'Interest and tax', value: v.it, tone: 'grey' }, { label: 'Working capital', value: v.wc, tone: 'fill' }, { label: 'Capex', value: v.cx, tone: 'ink' }, { label: 'Free cash flow', value: Math.max(0, fcf), tone: 'red' }], format: m },
          note: fcf < 0 ? 'Negative free cash flow: the company must borrow or use its cash to keep going.' : '',
        };
      },
    },
    hear: ['"Free cash flow covers the debt service comfortably."', '"Capex-heavy business, so EBITDA overstates the cash."'],
    mixup: {
      title: 'Free cash flow to the firm vs to equity',
      text: '"Unlevered" free cash flow (to the firm) is measured before interest, and belongs to lenders and shareholders together. "Levered" free cash flow (to equity) is after interest and debt repayments, and belongs to shareholders alone. Always check which one a number means.',
    },
    deeper: 'Capex is often split into **maintenance capex** (replacing worn-out equipment just to stand still) and **growth capex** (expanding). A company can cut growth capex in hard times to protect cash, but not maintenance capex for long.',
    related: ['cash-flow-statement', 'ebitda', 'working-capital', 'dcf'],
  },

  {
    id: 'working-capital',
    term: 'Working capital',
    aliases: ['working capital', 'net working capital', 'receivables', 'payables', 'inventory', 'days sales outstanding', 'DSO', 'cash conversion cycle'],
    chapter: 'reading-a-company',
    level: 'Beginner',
    short: 'The cash a company has tied up in running its day-to-day business: stock waiting to be sold and money customers still owe, minus bills it hasn\'t paid yet.',
    body: '**Working capital = receivables + inventory − payables.** Receivables are sales not yet paid for by customers. Inventory is stock (raw materials and finished goods). Payables are supplier bills the company hasn\'t paid yet, which are effectively a free loan from suppliers.\n\nWhen a company grows, working capital usually grows too, and that absorbs cash. That\'s why fast-growing, profitable companies can run short of cash, and why banks offer [[revolving-credit-facility|revolving credit facilities]] to cover the swings.',
    example: {
      intro: 'The furniture maker at year end, in millions of dollars.',
      steps: [
        'Customers owe **$1.5m**: on $10m of sales, that\'s about 55 days of sales.',
        'Stock of wood and finished furniture: **$2.0m**.',
        'Unpaid supplier bills: **$1.0m**.',
        'Working capital = $1.5m + $2.0m − $1.0m = **$2.5m** of cash tied up in the business.',
      ],
    },
    visual: {
      kind: 'calc',
      caption: 'Cost of goods is 60% of revenue. Days are counted over a 365-day year.',
      inputs: [
        { id: 'rev', label: 'Revenue', min: 5, max: 20, step: 0.5, value: 10, unit: 'm', dp: 1 },
        { id: 'dso', label: 'Days customers take to pay', min: 0, max: 120, step: 1, value: 55, unit: 'days' },
        { id: 'dio', label: 'Days stock sits before it\'s sold', min: 0, max: 200, step: 1, value: 122, unit: 'days' },
        { id: 'dpo', label: 'Days taken to pay suppliers', min: 0, max: 120, step: 1, value: 61, unit: 'days' },
      ],
      draw(v, F) {
        const cogs = v.rev * 0.6, rec = v.rev * v.dso / 365, inv = cogs * v.dio / 365, pay = cogs * v.dpo / 365;
        const wc = rec + inv - pay;
        return {
          stats: [
            { label: 'Receivables', value: F.short(rec * 1e6) },
            { label: 'Inventory', value: F.short(inv * 1e6) },
            { label: 'Payables', value: F.short(pay * 1e6) },
            { label: 'Working capital', value: F.short(wc * 1e6), key: true },
          ],
          note: 'Cash conversion cycle: ' + (v.dso + v.dio - v.dpo) + ' days between paying suppliers and being paid by customers.',
        };
      },
    },
    hear: ['"Working capital was a big outflow this year: inventory built up."', '"They stretched payables to protect cash at year end."'],
    mixup: {
      title: 'Working capital vs cash',
      text: 'Working capital is not cash in the bank: it\'s cash that is stuck. Reducing it (collecting from customers faster, holding less stock) releases cash; increasing it uses cash up.',
    },
    deeper: 'Analysts track working capital in days: **DSO** (days sales outstanding, for receivables), **DIO** (days inventory outstanding) and **DPO** (days payables outstanding). DSO + DIO − DPO is the **cash conversion cycle**: how many days pass between paying suppliers and being paid by customers. Some accounting definitions also include cash and short-term debt, so check which is meant.',
    related: ['cash-flow-statement', 'free-cash-flow', 'balance-sheet', 'revolving-credit-facility'],
  },

  {
    id: 'depreciation',
    term: 'Depreciation',
    aliases: ['depreciation', 'depreciate', 'D&A', 'book value of an asset', 'useful life', 'residual value'],
    chapter: 'reading-a-company',
    level: 'Beginner',
    short: 'Spreading the cost of a long-lasting asset, such as a machine, over the years it is used, instead of counting it all as a cost in the year it is bought.',
    body: 'If a company buys a $500,000 machine that will last five years, charging the whole $500,000 in year one would make that year look terrible and the next four look too good. So accounting spreads the cost: each year the [[income-statement|income statement]] shows a depreciation charge, and the machine\'s value on the [[balance-sheet|balance sheet]] falls by the same amount.\n\nDepreciation is a **non-cash cost**: the cash left the business when the machine was bought, not when it is depreciated. That is why it is added back in [[ebitda|EBITDA]] and in the [[cash-flow-statement|cash flow statement]].',
    example: {
      intro: 'A machine costs $500,000, will be used for 5 years and will be worth nothing at the end.',
      steps: [
        'Yearly depreciation = $500,000 ÷ 5 = **$100,000** (the "straight-line" method).',
        'Book value after year 1: $400,000; after year 2: $300,000; and so on down to $0.',
        'Cash: $500,000 out in year 1, nothing after. Profit: $100,000 of cost every year for 5 years.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'c', label: 'Cost of the machine', min: 50000, max: 2000000, step: 50000, value: 500000, unit: 'short' },
        { id: 'n', label: 'Useful life', min: 1, max: 20, step: 1, value: 5, unit: 'years' },
        { id: 'res', label: 'Resale value at the end', min: 0, max: 50, step: 5, value: 0, fmt: (x) => x + '% of cost' },
      ],
      draw(v, F) {
        const resid = v.c * v.res / 100, dep = (v.c - resid) / v.n, bars = [];
        for (let t = 0; t <= v.n; t++) bars.push({ label: t === 0 ? 'New' : 'Y' + t, tip: t === 0 ? 'When bought' : 'End of year ' + t, parts: [{ name: 'Book value', value: v.c - dep * t, tone: 'ink' }, { name: 'Depreciated so far', value: dep * t, tone: 'fill' }] });
        return {
          stats: [{ label: 'Depreciation each year', value: F.money(dep), key: true }, { label: 'Book value at the end', value: F.money(resid) }],
          bars: { height: 200, bars, y: { format: (x) => F.short(x) }, tipFormat: (x) => F.money(x), aria: 'Book value of the machine falling each year' },
        };
      },
    },
    hear: ['"D&A was about $0.5 million, so EBIT is $1.5 million."', '"They depreciate the fleet over 25 years to a 15% residual value."'],
    mixup: {
      title: 'Depreciation vs amortisation',
      text: 'Depreciation spreads the cost of physical assets (machines, aircraft, buildings). [[amortisation|Amortisation]], in accounting, does the same for intangible ones (patents, software, licences). Together they are the "DA" in EBITDA.',
    },
    deeper: 'The useful life and resale (residual) value are estimates made by management, and they change reported profit: a longer life means a smaller yearly charge. In aircraft and ship finance, the gap between book value and what the asset would actually sell for matters a lot to lenders; see [[appraiser|appraisers]] and [[ltv|LTV]].',
    related: ['income-statement', 'ebitda', 'amortisation', 'free-cash-flow'],
  },

  {
    id: 'leverage-ratio',
    term: 'Leverage ratio (debt ÷ EBITDA)',
    aliases: ['leverage', 'leverage ratio', 'net leverage', 'debt to EBITDA', 'net debt', 'interest cover', 'interest coverage', 'leverage ratios'],
    chapter: 'reading-a-company',
    level: 'Beginner',
    short: 'How many years of operating profit (EBITDA) it would take to repay a company\'s debt. The higher the ratio, the more indebted the company.',
    body: '**Leverage = debt ÷ [[ebitda|EBITDA]].** "Net" leverage first subtracts the company\'s cash from its debt (**net debt**), because that cash could repay part of the loan. A company with $4m of debt, $1m of cash and $2m of EBITDA has 1.5x net leverage.\n\nIt is the single most quoted number in lending. Banks set maximum leverage when they lend, write it into [[covenant|covenants]], and price loans higher as leverage rises. As a rough guide, ordinary corporate borrowers often sit below about 3x, while companies bought in [[lbo|leveraged buyouts]] commonly start well above that.',
    example: {
      intro: 'The furniture maker, in millions of dollars.',
      steps: [
        'Debt $4.0m ÷ EBITDA $2.0m = **2.0x** gross leverage.',
        'Net debt = $4.0m − $1.0m cash = $3.0m. Net leverage = $3.0m ÷ $2.0m = **1.5x**.',
        'If EBITDA fell to $1.0m in a bad year, net leverage would jump to 3.0x with the same debt.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'd', label: 'Debt', min: 0, max: 20, step: 0.5, value: 4, unit: 'm', dp: 1 },
        { id: 'c', label: 'Cash', min: 0, max: 5, step: 0.25, value: 1, unit: 'm', dp: 2 },
        { id: 'e', label: 'EBITDA', min: 0.5, max: 6, step: 0.1, value: 2, unit: 'm', dp: 1 },
        { id: 'i', label: 'Interest per year', min: 0, max: 2, step: 0.05, value: 0.3, unit: 'm', dp: 2 },
      ],
      draw(v) {
        const net = (v.d - v.c) / v.e;
        return {
          stats: [
            { label: 'Net leverage', value: net.toFixed(1) + 'x', key: true },
            { label: 'Gross leverage', value: (v.d / v.e).toFixed(1) + 'x' },
            { label: 'Interest cover', value: v.i > 0 ? (v.e / v.i).toFixed(1) + 'x' : 'no interest', note: 'EBITDA ÷ interest' },
          ],
          note: net <= 0 ? 'More cash than debt: the company has "net cash".' : net < 3 ? 'Moderate leverage.' : net < 5 ? 'High leverage: typical of leveraged loans.' : 'Very high leverage: little room if profits fall.',
        };
      },
    },
    hear: ['"The company is levered at 4.5 times, net."', '"Leverage covenant is set at 3.5x, stepping down to 3.0x."'],
    mixup: {
      title: 'Company leverage vs bank leverage ratio',
      text: 'For companies, leverage means debt ÷ EBITDA. For banks, the "leverage ratio" is a regulatory test: Tier 1 capital ÷ total exposure, with a minimum of 3% under the [[basel-iii|Basel III]] rules. Same word, different measure.',
    },
    deeper: 'Lenders look at leverage alongside **interest cover** (EBITDA ÷ interest): can the company pay the interest today, as well as eventually repay the debt? The furniture maker\'s interest cover is $2.0m ÷ $0.3m = 6.7x. Debt definitions matter too: loan agreements specify whether leases, guarantees or shareholder loans count as debt.',
    related: ['ebitda', 'covenant', 'lbo', 'balance-sheet'],
  }
);
