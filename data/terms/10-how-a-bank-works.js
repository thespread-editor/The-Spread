/* Chapter 10: How a bank works.
   Running example: a small bank with $100bn of assets: $10bn of central bank reserves, $20bn of government bonds,
   $30bn of home loans and $40bn of company loans. Funded by $80bn of deposits ($60bn retail, $20bn corporate),
   $12bn of short-term wholesale borrowing and $8bn of equity. */
LIB.terms.push(
  {
    id: 'deposits',
    term: 'Deposits',
    aliases: ['deposits', 'deposit', 'demand deposits', 'term deposits', 'deposit beta', 'deposit funding'],
    chapter: 'how-a-bank-works',
    level: 'Beginner',
    short: 'Money customers place with a bank. For the bank, deposits are borrowed money: a liability it must repay on demand or at an agreed date.',
    body: 'To a customer, a deposit is an asset: money in the bank. To the bank, it\'s the opposite: money it owes. Deposits are most banks\' biggest and cheapest source of funding, because many accounts pay little or no interest. Current accounts can be withdrawn at any time (**demand deposits**); savings locked for a period are **term deposits**.\n\nDeposits are insured up to a limit (in the US, $250,000 per depositor per bank; in the EU, €100,000), which makes most of them "sticky". Large uninsured corporate deposits are more likely to run in a crisis; see [[bank-run|bank run]].',
    example: {
      intro: 'The bank has $80bn of deposits paying an average of 2.0%. The central bank raises rates by 2 percentage points.',
      steps: [
        'Customers don\'t get the full increase straight away. If the bank passes on 40% (a "deposit beta" of 40%), its deposit rate rises by 0.8 points to 2.8%.',
        'Extra cost: $80bn × 0.8% = **$640m a year**.',
        'Its loans reprice by more, so margins usually widen when rates rise, at least until depositors start moving money to better-paying accounts.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'd', label: 'Deposits', min: 10, max: 200, step: 5, value: 80, fmt: (x) => '$' + x + 'bn' },
        { id: 'r', label: 'Rate rise by the central bank', min: 0, max: 500, step: 25, value: 200, unit: 'bp' },
        { id: 'b', label: 'Share passed on to depositors (deposit beta)', min: 0, max: 100, step: 5, value: 40, fmt: (x) => x + '%' },
      ],
      draw(v, F) {
        const up = v.r / 100 * v.b / 100;
        return { stats: [{ label: 'New average deposit rate', value: (2 + up).toFixed(2) + '%', note: 'from 2.00%' }, { label: 'Extra cost per year', value: F.money(v.d * up * 10, 0) + 'm', key: true }] };
      },
    },
    hear: ['"Deposit outflows have stabilised."', '"Deposit betas are catching up with the rate hikes."'],
    mixup: {
      title: 'Deposit (bank liability) vs asset',
      text: 'On a bank\'s [[balance-sheet|balance sheet]], deposits sit on the liability side. Loans the bank makes sit on the asset side. Beginners often flip them, because to the customer a deposit feels like an asset.',
    },
    deeper: 'Regulators treat deposits differently by type: insured retail deposits are assumed to be very stable, large corporate and financial deposits much less so. That treatment drives the [[liquidity-coverage-ratio|LCR]] and the [[nsfr|NSFR]].',
    related: ['bank-run', 'net-interest-margin', 'deposit-insurance', 'liquidity-coverage-ratio'],
  },

  {
    id: 'net-interest-margin',
    term: 'Net interest margin (NIM)',
    aliases: ['net interest margin', 'NIM', 'net interest income', 'NII', 'maturity transformation'],
    chapter: 'how-a-bank-works',
    level: 'Beginner',
    short: 'What a bank earns on its loans and investments minus what it pays on deposits and borrowing, as a percentage of its interest-earning assets.',
    body: 'Most banks make most of their money from the gap between lending rates and funding rates. **Net interest income (NII) = interest earned − interest paid. NIM = NII ÷ interest-earning assets.**\n\nBanks typically borrow short (deposits) and lend long (loans and bonds), which usually earns a positive margin because longer rates tend to be higher (see [[yield-curve|yield curve]]). This "maturity transformation" is useful for the economy, but it is also a risk if short rates jump or depositors leave.',
    example: {
      intro: 'The $100bn bank for one year.',
      steps: [
        'Earned: loans $70bn × 6% = $4.2bn; bonds $20bn × 4% = $0.8bn; reserves $10bn × 4% = $0.4bn. Total **$5.4bn**.',
        'Paid: deposits $80bn × 2% = $1.6bn; wholesale borrowing $12bn × 5% = $0.6bn. Total **$2.2bn**.',
        'Net interest income = $5.4bn − $2.2bn = **$3.2bn**. NIM = $3.2bn ÷ $100bn = **3.2%**.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'l', label: 'Average rate on loans', min: 2, max: 10, step: 0.25, value: 6, unit: 'pct', dp: 2 },
        { id: 'b', label: 'Rate on bonds and reserves', min: 0, max: 8, step: 0.25, value: 4, unit: 'pct', dp: 2 },
        { id: 'd', label: 'Rate paid on deposits', min: 0, max: 6, step: 0.25, value: 2, unit: 'pct', dp: 2 },
        { id: 'w', label: 'Rate on wholesale borrowing', min: 0, max: 8, step: 0.25, value: 5, unit: 'pct', dp: 2 },
      ],
      draw(v, F) {
        const inc = 70 * v.l / 100 + 30 * v.b / 100, exp = 80 * v.d / 100 + 12 * v.w / 100, nii = inc - exp, bn = (x) => F.money(x, 2) + 'bn';
        return {
          stats: [{ label: 'Interest earned', value: bn(inc) }, { label: 'Interest paid', value: bn(exp) }, { label: 'NIM', value: F.pct(nii / 100, 2), key: true }],
          split: { parts: [{ label: 'Paid out to depositors and lenders', value: exp, tone: 'fill' }, { label: 'Net interest income', value: Math.max(0, nii), tone: 'red' }], format: bn },
        };
      },
    },
    hear: ['"NIM compressed 10 bps as deposit costs caught up."', '"Net interest income is 70% of revenue for them."'],
    mixup: {
      title: 'NIM vs profit',
      text: 'NIM is before the bank pays its staff, branches and IT, and before loan losses and tax. A bank with a high NIM can still be unprofitable if its costs or credit losses are high.',
    },
    deeper: 'Banks also earn **fees** (payments, advisory, asset management), which make up most of the revenue for investment banks. Analysts watch the **cost-income ratio** (costs ÷ revenue) and the **return on equity** (profit ÷ shareholders\' equity) to judge overall performance.',
    related: ['deposits', 'yield-curve', 'interest', 'cet1'],
  },

  {
    id: 'cet1',
    term: 'CET1 capital (Common Equity Tier 1)',
    aliases: ['CET1', 'Common Equity Tier 1', 'CET1 ratio', 'bank capital', 'capital ratio', 'Tier 1', 'capital buffer'],
    chapter: 'how-a-bank-works',
    level: 'Intermediate',
    short: 'A bank\'s highest-quality capital, mainly shareholders\' equity and retained profits, measured against its risk-weighted assets.',
    body: 'Capital is the bank\'s own money, the cushion that absorbs losses before depositors and lenders are hurt. CET1 is the strongest form: ordinary shares and accumulated profits, minus items that wouldn\'t help in a crisis (such as goodwill).\n\n**CET1 ratio = CET1 capital ÷ [[risk-weighted-assets|risk-weighted assets]].** Under the [[basel-iii|Basel III]] rules the minimum is 4.5%, plus a 2.5% conservation buffer and further buffers for larger or systemic banks, so large banks typically run well above 10%. Falling below the buffers restricts dividends and bonuses; falling below the minimum triggers regulatory action.',
    example: {
      intro: 'The bank has $8bn of CET1 capital and $60bn of risk-weighted assets. Its requirement, with buffers, is 10%.',
      steps: [
        'CET1 ratio = $8bn ÷ $60bn = **13.3%**.',
        'Headroom above 10%: $8bn − 10% × $60bn = **$2bn** of losses it could absorb before hitting its requirement.',
        'A $2bn loss on a bad loan book would take the ratio to $6bn ÷ $60bn = 10.0%: right at the line.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'c', label: 'CET1 capital', min: 2, max: 15, step: 0.5, value: 8, fmt: (x) => '$' + x.toFixed(1) + 'bn' },
        { id: 'r', label: 'Risk-weighted assets', min: 30, max: 100, step: 1, value: 60, fmt: (x) => '$' + x + 'bn' },
        { id: 'l', label: 'Loss this year', min: 0, max: 6, step: 0.25, value: 0, fmt: (x) => '$' + x.toFixed(2) + 'bn' },
      ],
      draw(v, F) {
        const ratio = (v.c - v.l) / v.r;
        return {
          stats: [{ label: 'CET1 ratio', value: F.pct(ratio), key: true }, { label: 'Headroom above 10%', value: F.money(v.c - v.l - 0.1 * v.r, 2) + 'bn' }],
          note: ratio >= 0.1 ? 'Above the 10% requirement.' : ratio >= 0.045 ? 'Inside the buffers: dividends and bonuses are restricted, and the bank must rebuild capital.' : 'Below the 4.5% minimum: the supervisor steps in.',
        };
      },
    },
    hear: ['"They run a CET1 ratio of about 13%."', '"The buyback is funded from excess capital above the target."'],
    mixup: {
      title: 'Capital vs liquidity',
      text: 'Capital is about **losses**: can the bank absorb them and stay solvent? Liquidity is about **cash**: can it pay what is due today? A solvent bank can still fail from a lack of cash, as in a [[bank-run|bank run]], and liquidity has its own rules ([[liquidity-coverage-ratio|LCR]], [[nsfr|NSFR]]).',
    },
    deeper: 'Tier 1 capital adds certain perpetual bonds that convert into shares or are written off in trouble (AT1). Total capital adds Tier 2 (subordinated debt). Banks also face a simple **leverage ratio** (Tier 1 ÷ total exposure, minimum 3%), which ignores risk weights and acts as a backstop.',
    related: ['risk-weighted-assets', 'basel-iii', 'stress-test', 'expected-loss'],
  },

  {
    id: 'risk-weighted-assets',
    term: 'Risk-weighted assets (RWA)',
    aliases: ['risk-weighted assets', 'RWA', 'RWAs', 'risk weight', 'risk weights', 'IRB', 'standardised approach'],
    chapter: 'how-a-bank-works',
    level: 'Intermediate',
    short: 'A bank\'s assets, each multiplied by a risk weight reflecting how risky it is. Capital requirements are set as a percentage of RWA.',
    body: 'Not all assets need the same capital. Cash at the central bank and the bank\'s own government\'s bonds carry a **0%** risk weight. A typical home loan might carry around 30–35%. An ordinary unrated company loan carries **100%**; riskier exposures can carry more.\n\nBanks use either the regulator\'s **standardised** weights or, with permission, their own models (the **IRB**, internal ratings-based, approach) built on [[probability-of-default|PD]] and [[loss-given-default|LGD]]. RWA also includes charges for market risk and operational risk.',
    example: {
      intro: 'The bank\'s $100bn of assets, using simple standardised weights.',
      steps: [
        'Reserves $10bn × 0% + government bonds $20bn × 0% = **$0**.',
        'Home loans $30bn × 35% = **$10.5bn**. Company loans $40bn × 100% = **$40bn**.',
        'Credit RWA = $50.5bn. Adding $9.5bn for market and operational risk: total RWA **$60bn**.',
        'At a 10% capital requirement, the bank needs $6bn of CET1, against $100bn of assets.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'b', label: 'Government bonds (0%)', min: 0, max: 40, step: 1, value: 20, fmt: (x) => '$' + x + 'bn' },
        { id: 'h', label: 'Home loans (35%)', min: 0, max: 60, step: 1, value: 30, fmt: (x) => '$' + x + 'bn' },
        { id: 'c', label: 'Company loans (100%)', min: 0, max: 60, step: 1, value: 40, fmt: (x) => '$' + x + 'bn' },
      ],
      draw(v, F) {
        const rwa = v.h * 0.35 + v.c + 9.5, bn = (x) => F.money(x, 1) + 'bn';
        return {
          stats: [{ label: 'Total assets', value: bn(10 + v.b + v.h + v.c) }, { label: 'Risk-weighted assets', value: bn(rwa), key: true, note: 'includes $9.5bn for market and operational risk' }, { label: 'CET1 needed at 10%', value: bn(rwa * 0.1) }],
          split: { parts: [{ label: 'Home loans (RWA)', value: v.h * 0.35, tone: 'grey' }, { label: 'Company loans (RWA)', value: v.c, tone: 'ink' }, { label: 'Market and operational', value: 9.5, tone: 'fill' }], format: bn },
        };
      },
    },
    hear: ['"The deal is RWA-heavy for what it pays."', '"Moving to the IRB approach cut their RWAs by 15%."'],
    mixup: {
      title: 'RWA vs total assets',
      text: 'Total assets count every dollar the same. RWA count risky dollars more and safe ones less, so two banks of the same size can need very different amounts of capital.',
    },
    deeper: 'Because capital is expensive, bankers judge deals by return on RWA, not just on the loan amount. That is one reason banks sell or insure parts of their loan books (for example through securitisation or "significant risk transfer" deals): to free up RWA. The final Basel III package limits how far internal models can push RWA below standardised levels (the "output floor").',
    related: ['cet1', 'basel-iii', 'probability-of-default', 'securitisation'],
  },

  {
    id: 'liquidity-coverage-ratio',
    term: 'LCR (liquidity coverage ratio)',
    aliases: ['liquidity coverage ratio', 'LCR', 'HQLA', 'high-quality liquid assets'],
    chapter: 'how-a-bank-works',
    level: 'Intermediate',
    short: 'A rule that makes banks hold enough easy-to-sell assets to survive 30 days of heavy cash outflows in a stress scenario.',
    body: '**LCR = high-quality liquid assets (HQLA) ÷ net cash outflows over the next 30 days, and must be at least 100%.** HQLA are cash, central bank reserves and top-quality government bonds that can be sold or pledged quickly in a crisis.\n\nThe outflows are not actual forecasts but stressed assumptions set by regulators: for example, that 5% of stable insured retail deposits leave, 40% of ordinary corporate deposits, and 100% of short-term borrowing from other financial firms that comes due.',
    example: {
      intro: 'The bank holds $30bn of HQLA (its reserves and government bonds).',
      steps: [
        'Stressed outflows: insured retail $50bn × 5% = $2.5bn; uninsured retail $10bn × 10% = $1.0bn; corporate deposits $20bn × 40% = $8.0bn; wholesale borrowing due $5bn × 100% = $5.0bn. Total **$16.5bn**.',
        'Minus $2.5bn of loan repayments expected in: net outflows **$14.0bn**.',
        'LCR = $30bn ÷ $14bn = **214%**, comfortably above 100%.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'hqla', label: 'High-quality liquid assets', min: 5, max: 40, step: 1, value: 30, fmt: (x) => '$' + x + 'bn' },
        { id: 'corp', label: 'Corporate deposits (40% assumed to leave)', min: 0, max: 50, step: 1, value: 20, fmt: (x) => '$' + x + 'bn' },
        { id: 'wh', label: 'Wholesale borrowing due in 30 days (100%)', min: 0, max: 30, step: 1, value: 5, fmt: (x) => '$' + x + 'bn' },
      ],
      draw(v, F) {
        const out = 2.5 + 1 + v.corp * 0.4 + v.wh, net = out - Math.min(2.5, 0.75 * out), lcr = v.hqla / net;
        return {
          stats: [{ label: 'Net stressed outflows', value: F.money(net, 1) + 'bn' }, { label: 'LCR', value: F.pct(lcr, 0), key: true }],
          note: lcr >= 1 ? 'Meets the 100% minimum.' : 'Below 100%: the bank must add liquid assets or reduce flighty funding.',
        };
      },
    },
    hear: ['"LCR is running at 140%."', '"Those corporate deposits are expensive in LCR terms."'],
    mixup: {
      title: 'LCR vs NSFR',
      text: 'The LCR is a 30-day survival test: enough cash-like assets for a short, sharp run. The [[nsfr|NSFR]] looks at the whole balance sheet over a year: are long-term assets funded with stable money?',
    },
    deeper: 'Not all HQLA count fully: "Level 1" assets (cash, reserves, top government bonds) count at 100%, while "Level 2" assets (some corporate bonds, covered bonds) take haircuts and are capped. Expected inflows can offset at most 75% of outflows, so a bank can\'t rely on inflows alone.',
    related: ['nsfr', 'bank-run', 'deposits', 'liquidity-risk'],
  },

  {
    id: 'nsfr',
    term: 'NSFR (net stable funding ratio)',
    aliases: ['NSFR', 'net stable funding ratio', 'stable funding'],
    chapter: 'how-a-bank-works',
    level: 'Advanced',
    short: 'A rule that makes banks fund long-term assets with stable, long-term money rather than short-term borrowing. Available stable funding must be at least 100% of required stable funding.',
    body: 'Each source of funding gets a weight for how stable it is (**available stable funding**): equity 100%, retail deposits around 90–95%, corporate deposits 50%, short-term borrowing from financial firms 0%. Each asset gets a weight for how much stable funding it needs (**required stable funding**): cash 0%, government bonds about 5%, home loans 65%, long company loans 85%.\n\n**NSFR = available ÷ required, at least 100%.** It stops a bank from funding long loans with money that could vanish overnight.',
    example: {
      intro: 'The bank\'s funding and assets.',
      steps: [
        'Available: equity $8bn × 100% + retail deposits $60bn × 90% + corporate deposits $20bn × 50% + short wholesale $12bn × 0% = **$72bn**.',
        'Required: reserves $10bn × 0% + bonds $20bn × 5% + home loans $30bn × 65% + company loans $40bn × 85% = **$54.5bn**.',
        'NSFR = $72bn ÷ $54.5bn = **132%**.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'ret', label: 'Retail deposits (90% stable)', min: 20, max: 80, step: 1, value: 60, fmt: (x) => '$' + x + 'bn' },
        { id: 'corp', label: 'Corporate deposits (50% stable)', min: 0, max: 50, step: 1, value: 20, fmt: (x) => '$' + x + 'bn' },
        { id: 'cl', label: 'Company loans (85% required)', min: 10, max: 80, step: 1, value: 40, fmt: (x) => '$' + x + 'bn' },
      ],
      draw(v, F) {
        const asf = 8 + v.ret * 0.9 + v.corp * 0.5, rsf = 20 * 0.05 + 30 * 0.65 + v.cl * 0.85, r = asf / rsf;
        return {
          stats: [{ label: 'Available stable funding', value: F.money(asf, 1) + 'bn' }, { label: 'Required stable funding', value: F.money(rsf, 1) + 'bn' }, { label: 'NSFR', value: F.pct(r, 0), key: true }],
          note: (r >= 1 ? 'Meets the 100% minimum.' : 'Below 100%: too many long-term assets funded with flighty money.') + ' Short-term wholesale borrowing counts for nothing here, however large.',
        };
      },
    },
    hear: ['"NSFR constrains how much we can fund in repo."', '"That long-dated loan is expensive on NSFR."'],
    mixup: {
      title: 'Stable funding vs cheap funding',
      text: 'Short-term wholesale borrowing can be cheap, but the NSFR gives it no credit for stability. Retail deposits are both cheap and stable, which is why banks compete hard for them.',
    },
    deeper: 'The NSFR was introduced after 2008, when several lenders that had funded long-term mortgages with very short-term market borrowing collapsed as soon as that funding dried up. The weights above are simplified; the full rules have many more categories.',
    related: ['liquidity-coverage-ratio', 'deposits', 'liquidity-risk', 'basel-iii'],
  },

  {
    id: 'bank-run',
    term: 'Bank run',
    aliases: ['bank run', 'run on the bank', 'deposit run', 'fire sale'],
    chapter: 'how-a-bank-works',
    level: 'Beginner',
    short: 'When many depositors try to withdraw their money at the same time because they fear the bank will fail, which can make it fail.',
    body: 'A bank lends out most of its deposits, so it never has enough cash to repay everyone at once. Normally that\'s fine: only a few people withdraw each day. But if depositors fear for the bank, it is rational to withdraw first, and the rush can force the bank to sell assets at a loss (a **fire sale**) until it really does fail. A run can be self-fulfilling.\n\nThe defences are [[deposit-insurance|deposit insurance]] (insured depositors have no reason to run), the [[central-bank|central bank]] as lender of last resort, and liquidity rules such as the [[liquidity-coverage-ratio|LCR]]. Online banking and social media mean runs can now happen in hours rather than days; see [[svb-2023|SVB 2023]].',
    example: {
      intro: 'The bank has $10bn of reserves and $20bn of government bonds, now worth 10% less than it paid because rates have risen. Depositors pull 20% of its $80bn deposits.',
      steps: [
        'Withdrawals: $16bn. Reserves cover the first **$10bn**.',
        'It must sell $6bn of bonds at market value. They cost $6.67bn, so selling turns a paper loss into a real **$0.67bn** loss.',
        'Losses eat capital, which can scare more depositors. That spiral is what turns a run into a failure.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'w', label: 'Share of deposits withdrawn', min: 0, max: 50, step: 1, value: 20, fmt: (x) => x + '%' },
        { id: 'd', label: 'Fall in the value of its bonds', min: 0, max: 30, step: 1, value: 10, fmt: (x) => x + '%' },
      ],
      draw(v, F) {
        const W = 80 * v.w / 100, fromCash = Math.min(10, W), bondMv = 20 * (1 - v.d / 100), sold = Math.min(bondMv, W - fromCash), short = W - fromCash - sold, loss = v.d < 100 ? sold / (1 - v.d / 100) * v.d / 100 : 0, bn = (x) => F.money(x, 2) + 'bn';
        return {
          stats: [{ label: 'Withdrawn', value: bn(W) }, { label: 'Bonds sold', value: bn(sold) }, { label: 'Loss made selling bonds', value: bn(loss), key: true }],
          note: short > 0.001 ? `Cash and bonds run out: ${bn(short)} more is needed, from emergency central bank lending or selling loans at fire-sale prices.` : loss > 8 ? 'The losses exceed the bank\'s $8bn of capital.' : '',
        };
      },
    },
    hear: ['"It was the fastest bank run in history: $42 billion in a day."', '"Deposit insurance exists to stop runs before they start."'],
    mixup: {
      title: 'Insolvent vs illiquid',
      text: 'An **insolvent** bank owes more than its assets are worth. An **illiquid** bank has enough value but not enough cash right now. A run can turn an illiquid bank into an insolvent one by forcing fire sales, which is why central banks lend to solvent banks in a run.',
    },
    deeper: 'Runs can also hit non-banks that fund themselves short-term: money market funds, and lenders relying on [[repo]] or commercial paper. In 2008, much of the run happened in these wholesale markets rather than at bank branches.',
    related: ['deposits', 'deposit-insurance', 'liquidity-coverage-ratio', 'svb-2023', 'central-bank'],
  }
);
