/* Chapter 13: Structured and asset finance (LTV is in data/terms.js).
   Running example for securitisation: a $500m pool of car loans funding Class A $400m, Class B $50m,
   Class C $25m and $25m of equity kept by the lender that made the loans. All parties are invented; standard market practice only. */
LIB.terms.push(
  {
    id: 'securitisation',
    term: 'Securitisation',
    aliases: ['securitisation', 'securitization', 'securitise', 'securitize', 'structured finance', 'originator'],
    chapter: 'structured-and-asset-finance',
    level: 'Beginner',
    short: 'Turning a pool of loans or other income-producing assets into bonds: the assets are sold to a separate company, which pays investors from the cash they produce.',
    body: 'A lender (the **originator**) has many similar assets: car loans, mortgages, credit card balances, aircraft leases. It sells a pool of them to a [[spv|special purpose vehicle]], which pays for them by issuing bonds in [[tranche|tranches]]. Each month, the cash collected from the assets flows down a [[waterfall]] to pay investors in order of seniority.\n\nFor the originator it means funding, often cheaper than its own borrowing, and moving risk off its balance sheet. Investors get bonds whose risk depends on the assets, not on the originator\'s general credit. Rules require the originator to keep some "skin in the game", typically 5% of the risk ("risk retention").',
    example: {
      intro: 'A car-finance company has made $500m of car loans and wants to free up money to make more.',
      steps: [
        'It sells the $500m pool to an SPV, receiving cash from the notes sold to investors.',
        'The SPV issues Class A $400m (rated AAA), Class B $50m and Class C $25m; the company keeps the bottom $25m (the equity), which covers its 5% retention.',
        'Each month, borrowers\' payments are collected by the company acting as **servicer** and paid down the waterfall: Class A first, the equity last.',
      ],
    },
    visual: {
      kind: 'flow',
      steps: [
        { title: 'Originate', text: 'The originator makes loans (or leases assets) in its normal business.', who: 'Originator (a lender or lessor)' },
        { title: 'Pool and sell', text: 'It selects a pool that meets agreed criteria and sells it to the SPV in a [[true-sale|true sale]].', who: 'Originator, SPV, lawyers', docs: 'Sale agreement, legal opinions' },
        { title: 'Structure and rate', text: 'Arrangers design the [[tranche|tranches]] and [[credit-enhancement|credit enhancement]]; rating agencies test them under stress.', who: 'Arranging banks, rating agencies', docs: 'Cash-flow model, rating reports' },
        { title: 'Issue notes', text: 'The SPV sells the notes to investors and uses the cash to pay for the pool.', who: 'Arranging banks, investors', docs: 'Offering memorandum' },
        { title: 'Collect and pay', text: 'The servicer collects payments each month; a trustee oversees that cash is paid down the [[waterfall]].', who: 'Servicer, trustee, cash manager', docs: 'Monthly investor reports', time: 'Life of the deal' },
      ],
    },
    hear: ['"They securitise their auto book twice a year."', '"Risk retention is satisfied by holding the vertical slice."'],
    mixup: {
      title: 'Securitisation vs secured loan',
      text: 'In a secured loan, the assets stay with the borrower and are pledged to the lender. In a securitisation, the assets are sold to a separate company, so investors depend on the assets, not on the originator\'s survival.',
    },
    deeper: 'Securitisation was at the centre of the [[gfc-2008|2008 crisis]], when poorly underwritten US mortgages were packaged and repackaged with overly generous ratings. Post-crisis rules added risk retention, more disclosure and, in Europe, a "simple, transparent and standardised" (STS) label with lighter capital charges for qualifying deals.',
    related: ['spv', 'true-sale', 'tranche', 'waterfall', 'abs'],
  },

  {
    id: 'spv',
    term: 'SPV (special purpose vehicle)',
    aliases: ['SPV', 'SPE', 'special purpose vehicle', 'special purpose entity', 'bankruptcy remote', 'orphan company', 'issuer'],
    chapter: 'structured-and-asset-finance',
    level: 'Beginner',
    short: 'A company set up for one narrow job, such as owning a pool of loans or an aircraft and issuing debt against it, kept legally separate so other companies\' problems can\'t reach its assets.',
    body: 'An SPV is designed to be **bankruptcy-remote**: it can only do the one thing its documents allow, has no other creditors, often has independent directors, and is frequently owned by a charitable trust rather than by the originator (an "orphan" company). If the originator goes bust, the SPV and its assets are untouched.\n\nSPVs are everywhere in structured and asset finance: the issuer in a [[securitisation]], the owner of each aircraft in a lease financing, the company building a [[project-finance|project]].',
    example: {
      intro: 'A leasing company finances 15 aircraft through an aircraft ABS.',
      steps: [
        'An issuer SPV is created; each aircraft is owned by its own subsidiary SPV under it.',
        'The leasing company manages the aircraft for a fee, but doesn\'t own the issuer.',
        'Years later the leasing company goes bankrupt. The aircraft, the leases and the rent still belong to the SPVs, and keep paying the noteholders.',
      ],
    },
    visual: {
      kind: 'compare',
      columns: ['', 'Ordinary subsidiary', 'SPV'],
      rows: [
        ['Purpose', 'Any business', 'One narrow purpose written into its documents'],
        ['Other debts', 'Can borrow freely', 'None beyond the deal'],
        ['Employees', 'Usually has staff', 'None: a servicer or manager does the work'],
        ['Owner', 'The parent company', 'Often a charitable trust ("orphan"), not the originator'],
        ['If the parent goes bankrupt', 'Usually dragged in', 'Designed to stay out (bankruptcy-remote)'],
      ],
    },
    hear: ['"Each aircraft sits in its own SPV."', '"The issuer is an orphan SPV with independent directors."'],
    mixup: {
      title: 'SPV vs shell company',
      text: 'A shell company is often used loosely to suggest something with no real purpose. An SPV has a very real, narrow purpose and is usually heavily documented and audited; its emptiness (no staff, no other activity) is a deliberate protection for investors.',
    },
    deeper: 'Lawyers give "non-consolidation" opinions: that a court would not merge the SPV with its originator in a bankruptcy. SPVs are often set up in places with predictable laws for this purpose, and accounting rules decide separately whether the originator must still show the SPV on its own balance sheet.',
    related: ['securitisation', 'true-sale', 'project-finance', 'aviation-finance'],
  },

  {
    id: 'true-sale',
    term: 'True sale',
    aliases: ['true sale', 'true-sale', 'true sale opinion', 'recharacterisation', 'synthetic securitisation'],
    chapter: 'structured-and-asset-finance',
    level: 'Intermediate',
    short: 'A transfer of assets that is legally a real sale, so that if the seller goes bankrupt, its creditors can\'t claim the assets back.',
    body: 'A securitisation only works if investors are protected from the originator\'s failure. That requires the sale of the assets to the [[spv|SPV]] to be a genuine sale, not a loan in disguise. Courts look at the substance: was a fair price paid? Does the seller still carry the risk or control the assets? Can it take them back?\n\nLawyers issue a **true sale opinion** for each deal. If a court instead "recharacterised" the transfer as a secured loan, the assets would fall into the seller\'s bankruptcy, and investors could face long delays or losses.',
    example: {
      intro: 'A company sells $500m of receivables to an SPV for $500m. A year later the company goes bankrupt.',
      steps: [
        'If the sale was a true sale, the SPV owns the receivables. Customers keep paying, and investors keep being paid.',
        'If a court decides it was really a secured loan, the receivables belong to the bankrupt company. Investors become secured creditors in its bankruptcy, waiting for the court process.',
      ],
    },
    visual: {
      kind: 'compare',
      columns: ['', 'True sale', 'Secured loan'],
      rows: [
        ['Who owns the assets', 'The SPV', 'The borrower (pledged to the lender)'],
        ['If the seller goes bankrupt', 'Assets stay with the SPV', 'Assets are part of the bankruptcy'],
        ['Risk kept by the seller', 'Limited (normal warranties, retention)', 'All of it'],
        ['Legal comfort', 'True sale opinion', 'Security and enforceability opinions'],
      ],
    },
    hear: ['"We\'ll need a true sale opinion from local counsel."', '"Too much recourse to the seller could undermine the true sale."'],
    mixup: {
      title: 'True sale vs synthetic securitisation',
      text: 'In a true-sale deal the assets move to the SPV. In a **synthetic** securitisation, the bank keeps the loans and buys protection against their losses instead (through guarantees or credit derivatives), often to reduce its [[risk-weighted-assets|RWA]].',
    },
    deeper: 'True sale rules differ by country; in some, specific securitisation laws make the analysis easier. Accounting "derecognition" (whether the assets leave the seller\'s balance sheet) is a separate test from the legal true sale.',
    related: ['spv', 'securitisation', 'credit-enhancement', 'deal-lawyers'],
  },

  {
    id: 'tranche',
    term: 'Tranche',
    aliases: ['tranche', 'tranches', 'tranching', 'class A', 'senior notes', 'mezzanine notes', 'junior notes', 'attachment point', 'detachment point', 'equity tranche', 'first loss'],
    chapter: 'structured-and-asset-finance',
    level: 'Beginner',
    short: 'One slice of a structured deal. Each tranche has its own place in the payment order, its own risk, rating and interest rate.',
    body: '"Tranche" is French for slice. A [[securitisation]] cuts the risk of one pool into layers: senior (Class A), mezzanine (Class B, C) and junior, with the **equity** or "first loss" at the bottom. Losses hit the bottom first and work upwards; cash is paid from the top down.\n\nSo the same pool can create a AAA bond and a high-risk equity piece. The point where losses start to hit a tranche is its **attachment point**; where it would be wiped out is its **detachment point**.',
    example: {
      intro: 'The $500m car-loan pool: Class A $400m, Class B $50m, Class C $25m, equity $25m. Over its life, the pool loses $40m.',
      steps: [
        'The equity absorbs the first $25m and is wiped out.',
        'Class C absorbs the next $15m: it loses 60% of its $25m.',
        'Class B and Class A lose **nothing**. Class A would only start losing after $100m of losses (20% of the pool): its attachment point.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [{ id: 'loss', label: 'Losses on the $500m pool', min: 0, max: 200, step: 5, value: 40, fmt: (x) => '$' + x + 'm' }],
      draw(v, F) {
        const t = [['Equity', 25], ['Class C', 25], ['Class B', 50], ['Class A', 400]];
        let left = v.loss;
        const lost = t.map(([n, s]) => { const l = Math.min(s, left); left -= l; return [n, s, l]; });
        const order = [lost[3], lost[2], lost[1], lost[0]];
        return {
          stats: [{ label: 'Class A loss', value: F.pct(lost[3][2] / 400, 1), key: true }, { label: 'Class C loss', value: F.pct(lost[1][2] / 25, 0) }, { label: 'Equity loss', value: F.pct(lost[0][2] / 25, 0) }],
          bars: { height: 200, bars: order.map(([n, s, l]) => ({ label: n, tip: n + ' ($' + s + 'm)', parts: [{ name: 'Intact', value: s - l, tone: 'ink' }, { name: 'Lost', value: l, tone: 'red' }] })), y: { format: (x) => '$' + x + 'm' }, tipFormat: (x) => '$' + x.toFixed(0) + 'm', aria: 'Losses by tranche' },
        };
      },
    },
    hear: ['"The AAA tranche is 80% of the deal."', '"We\'re buying the mezz tranche: more yield, still investment grade."'],
    mixup: {
      title: 'Tranche vs class vs series',
      text: 'A tranche or class is a slice of one deal with its own seniority. A "series" usually means a separate issue under the same programme, which may itself contain several classes.',
    },
    deeper: 'The size of the layers below a tranche is its main protection ([[credit-enhancement|credit enhancement]]). Rating agencies size it by running the pool through stress scenarios: a AAA tranche must survive a severe downturn, a BBB tranche a milder one.',
    related: ['waterfall', 'credit-enhancement', 'seniority', 'securitisation'],
  },

  {
    id: 'waterfall',
    term: 'Waterfall (priority of payments)',
    aliases: ['waterfall', 'payment waterfall', 'priority of payments', 'cash waterfall', 'sequential pay', 'pro rata pay', 'residual'],
    chapter: 'structured-and-asset-finance',
    level: 'Beginner',
    short: 'The fixed order in which a structured deal\'s cash is paid out each period: fees and senior interest first, then principal and junior classes, and whatever is left to the equity.',
    body: 'Like water filling a stack of cups, each payment must be made in full before the next receives anything. The documents call it the **priority of payments**. A typical order: taxes and fees (trustee, servicer), Class A interest, Class B interest, topping up any reserve account, principal on the notes, and finally the **residual** to the equity holder.\n\nWhen the cash is enough, everyone is paid. When it falls short, the bottom of the waterfall goes without first. [[trigger|Triggers]] can rewrite the order, for example sending all cash to Class A principal.',
    example: {
      intro: 'One month in a deal: $10m is collected.',
      steps: [
        'Senior fees $0.3m → Class A interest $1.5m → Class B interest $0.4m → reserve top-up $0.3m.',
        'Class A scheduled principal $6.0m → Class B principal $0.5m.',
        'Total paid: $9.0m. The remaining **$1.0m** goes to the equity holder.',
        'If only $8.5m had come in, Class B principal would be $0.5m short and the equity would get nothing.',
      ],
    },
    visual: {
      kind: 'waterfall',
      input: { label: 'Cash collected this month', min: 0, max: 12, step: 0.1, value: 10, fmt: (x) => '$' + x.toFixed(1) + 'm' },
      tranches: [
        { name: 'Senior fees', due: 0.3 }, { name: 'Class A interest', due: 1.5 }, { name: 'Class B interest', due: 0.4 },
        { name: 'Reserve top-up', due: 0.3 }, { name: 'Class A principal', due: 6 }, { name: 'Class B principal', due: 0.5 },
      ],
      leftLabel: 'residual to the equity holder',
      format: (x) => '$' + x.toFixed(1) + 'm',
    },
    hear: ['"Equity is out of the money until the waterfall clears Class B."', '"Post-trigger, the waterfall switches to sequential."'],
    mixup: {
      title: 'Sequential vs pro rata',
      text: 'In a **sequential** waterfall, principal repays Class A in full before Class B gets any. In a **pro rata** one, principal is shared between classes in proportion to their size. Deals often start pro rata and switch to sequential if performance worsens, protecting the senior notes.',
    },
    deeper: 'Many deals have separate **interest** and **principal** waterfalls, with rules for when principal cash can cover interest shortfalls. Modelling the waterfall exactly as written in the documents is a core junior task, because investors, rating agencies and the deal itself rely on that model.',
    related: ['tranche', 'trigger', 'seniority', 'credit-enhancement'],
  },

  {
    id: 'trigger',
    term: 'Trigger (performance trigger)',
    aliases: ['trigger', 'triggers', 'performance trigger', 'early amortisation', 'rapid amortisation', 'cash trap', 'cash sweep'],
    chapter: 'structured-and-asset-finance',
    level: 'Intermediate',
    short: 'A pre-set test in a structured deal that, if failed, changes how cash is paid, usually redirecting money to repay the senior investors faster.',
    body: 'Triggers are an early-warning system written into the documents. Common tests: arrears or default rates above a limit, [[dscr|DSCR]] or [[ltv|LTV]] beyond a threshold, or the servicer itself getting into trouble.\n\nWhen a trigger is hit, the [[waterfall]] changes: cash that would have gone to junior notes or the equity is **trapped** or used to repay Class A early (**early** or **rapid amortisation**). That protects senior investors before losses reach them, at the expense of the junior ones.',
    example: {
      intro: 'An aircraft ABS has a DSCR trigger at 1.20x. Class A debt service is $6.2m a quarter.',
      steps: [
        'Rent collected: $8.0m. DSCR = $8.0m ÷ $6.2m = **1.29x**: no trigger, cash flows normally.',
        'Two airlines stop paying and rent falls to $7.2m. DSCR = **1.16x**: trigger hit.',
        'Cash that would have gone to the junior classes and the equity now repays Class A early, until the ratio recovers.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'c', label: 'Rent collected this quarter', min: 4, max: 10, step: 0.1, value: 8, unit: 'm', dp: 1 },
        { id: 't', label: 'Trigger level', min: 1, max: 1.5, step: 0.05, value: 1.2, unit: 'x', dp: 2 },
      ],
      draw(v) {
        const d = v.c / 6.2;
        return { stats: [{ label: 'DSCR', value: d.toFixed(2) + 'x', key: true }, { label: 'Class A debt service', value: '$6.2m' }], note: d >= v.t ? 'Trigger not hit: normal waterfall.' : 'Trigger hit: excess cash is trapped and repays Class A early.' };
      },
    },
    hear: ['"The deal is two months from hitting its delinquency trigger."', '"Once the trigger trips, everything goes to the A notes."'],
    mixup: {
      title: 'Trigger vs event of default',
      text: 'A trigger changes how cash is distributed while the deal keeps running. An event of default is more serious: it can allow the notes to be accelerated (made due at once) and the assets to be sold.',
    },
    deeper: 'Some triggers can be cured: if performance recovers for a set number of periods, the waterfall returns to normal. Others are "non-curable" and stay switched on for the rest of the deal. Investors read the trigger definitions closely, because they decide who gets cash in a downturn.',
    related: ['waterfall', 'dscr', 'warehouse-facility', 'covenant'],
  },

  {
    id: 'warehouse-facility',
    term: 'Warehouse facility',
    aliases: ['warehouse facility', 'warehouse', 'warehouse line', 'warehouse lending', 'borrowing base', 'take-out', 'term-out'],
    chapter: 'structured-and-asset-finance',
    level: 'Intermediate',
    short: 'A revolving loan from a bank to a lender or lessor that funds new loans or assets as they are created, until there are enough to sell in a securitisation.',
    body: 'A securitisation needs a large pool, but loans and leases are made a few at a time. The warehouse fills the gap: the originator puts new assets into an SPV as they are created, and the bank lends against them. When the pool is big enough, it is **termed out** into an [[abs|ABS]] deal and the warehouse is repaid ("take-out"), ready to fill again.\n\nThe amount available is the **borrowing base**: the value of the assets that meet the **eligibility criteria**, times the [[advance-rate|advance rate]]. **Concentration limits** stop the pool from depending too much on one borrower, country or asset type.',
    example: {
      intro: 'A leasing company\'s warehouse lends 70% of the appraised value of eligible aircraft.',
      steps: [
        'Eight eligible aircraft are worth $400m: borrowing base = 70% × $400m = **$280m**.',
        'Drawn so far: $250m. Headroom: **$30m**.',
        'If appraisals fall 10% to $360m, the borrowing base drops to $252m: nothing has to be repaid yet, but only $2m of headroom is left.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'val', label: 'Value of eligible assets', min: 100, max: 800, step: 10, value: 400, unit: 'm' },
        { id: 'ar', label: 'Advance rate', min: 50, max: 90, step: 1, value: 70, fmt: (x) => x + '%' },
        { id: 'dr', label: 'Amount drawn', min: 0, max: 600, step: 10, value: 250, unit: 'm' },
      ],
      draw(v, F) {
        const bb = v.val * v.ar / 100, head = bb - v.dr;
        return {
          stats: [{ label: 'Borrowing base', value: '$' + bb.toFixed(0) + 'm', key: true }, { label: head >= 0 ? 'Headroom' : 'Must repay', value: '$' + Math.abs(head).toFixed(0) + 'm' }],
          split: { parts: [{ label: 'Drawn', value: Math.min(v.dr, bb), tone: 'ink' }, { label: 'Headroom', value: Math.max(0, head), tone: 'fill' }, { label: 'Over-advanced', value: Math.max(0, -head), tone: 'red' }], format: (x) => '$' + x.toFixed(0) + 'm' },
          note: head < 0 ? 'Drawn amount exceeds the borrowing base: a borrowing base deficiency that must be cured, usually within days.' : '',
        };
      },
    },
    hear: ['"The warehouse is nearly full: time to term it out."', '"That aircraft fails the age eligibility criterion."'],
    mixup: {
      title: 'Warehouse vs term ABS',
      text: 'A warehouse is a bank loan that revolves: assets go in and the line is drawn up and down. A term ABS is a one-off bond sale to investors with a fixed pool that pays down over time. The warehouse is the waiting room; the ABS is the destination.',
    },
    deeper: 'Warehouse lenders protect themselves with tight terms: frequent asset valuations, performance [[trigger|triggers]], and a short commitment period. If no take-out happens, the facility usually starts amortising, or the bank can sell the assets.',
    related: ['advance-rate', 'abs', 'securitisation', 'trigger'],
  },

  {
    id: 'abs',
    term: 'ABS (asset-backed securities)',
    aliases: ['ABS', 'asset-backed securities', 'asset-backed security', 'aircraft ABS', 'auto ABS', 'credit card ABS', 'consumer ABS'],
    chapter: 'structured-and-asset-finance',
    level: 'Beginner',
    short: 'Bonds paid from the cash generated by a pool of assets, such as car loans, credit card balances or aircraft leases, rather than from a company\'s general promise to pay.',
    body: 'ABS investors analyse the **pool**: how borrowers have performed, how losses behave in a downturn, how much the assets are worth. Each [[tranche]] is [[credit-rating|rated]] according to how much stress it can survive.\n\nOne built-in protection is **excess spread**: the pool usually earns more interest than the notes cost. That surplus absorbs losses each month before they touch any investor. Most ABS pay down gradually as the assets repay, so investors look at the **weighted average life** (WAL) rather than the final maturity.',
    example: {
      intro: 'The $500m car-loan pool earns 9% a year. The notes: Class A $400m at 5.0%, Class B $50m at 6.0%, Class C $25m at 7.5%.',
      steps: [
        'Interest earned: 9% × $500m = $45m. Interest on the notes: $20m + $3m + $1.875m = $24.875m.',
        'Servicing costs 1% ($5m). Losses of 2% ($10m) a year.',
        'Excess spread left over: $45m − $24.875m − $5m − $10m = **$5.1m**: yearly losses could rise from $10m to about $15m before any note is touched.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'y', label: 'Interest earned on the pool', min: 5, max: 15, step: 0.25, value: 9, unit: 'pct', dp: 2 },
        { id: 'l', label: 'Losses per year', min: 0, max: 8, step: 0.25, value: 2, unit: 'pct', dp: 2 },
      ],
      draw(v) {
        const inc = 500 * v.y / 100, notes = 24.875, svc = 5, loss = 500 * v.l / 100, ex = inc - notes - svc - loss;
        return {
          stats: [{ label: 'Excess spread', value: (ex < 0 ? '−$' : '$') + Math.abs(ex).toFixed(1) + 'm', key: true, note: (ex / 500 * 100).toFixed(2) + '% of the pool' }],
          split: { parts: [{ label: 'Note interest', value: notes, tone: 'ink' }, { label: 'Servicing', value: svc, tone: 'grey' }, { label: 'Losses', value: Math.min(loss, Math.max(0, inc - notes - svc)), tone: 'red' }, { label: 'Excess spread', value: Math.max(0, ex), tone: 'fill' }], format: (x) => '$' + x.toFixed(1) + 'm' },
          note: ex < 0 ? 'Losses exceed the excess spread: the subordinated notes and equity start to absorb them.' : '',
        };
      },
    },
    hear: ['"Auto ABS spreads tightened on strong demand."', '"The A notes have a 2.8-year WAL."'],
    mixup: {
      title: 'ABS vs MBS',
      text: 'Strictly, mortgage-backed securities ([[rmbs|RMBS]], CMBS) are a type of asset-backed security. In market language, though, "ABS" usually means everything except mortgages: auto loans, cards, student loans, equipment, aircraft, and so on.',
    },
    deeper: 'Aircraft ABS are unusual: the pool is a small number of large assets (often 10–30 aircraft) leased to airlines around the world, so investors focus on aircraft values, lessee credit and the manager\'s ability to re-lease aircraft. See [[aviation-finance|aviation finance]].',
    related: ['securitisation', 'tranche', 'credit-enhancement', 'aviation-finance'],
  },

  {
    id: 'rmbs',
    term: 'RMBS (residential mortgage-backed securities)',
    aliases: ['RMBS', 'MBS', 'mortgage-backed securities', 'agency MBS', 'prepayment', 'CPR', 'prepayment risk', 'CMBS'],
    chapter: 'structured-and-asset-finance',
    level: 'Intermediate',
    short: 'Bonds backed by a pool of home loans: investors are paid from homeowners\' mortgage payments.',
    body: 'In the US, most mortgage-backed securities carry a guarantee from government-sponsored agencies (Fannie Mae, Freddie Mac) or a government agency (Ginnie Mae), so investors mainly worry about **prepayment**, not default. Bonds without such a guarantee ("private label" or "non-agency") also carry credit risk. Europe has large RMBS markets in countries such as the UK and the Netherlands.\n\nThe special risk is **prepayment**: homeowners can repay early, usually when rates fall and they refinance. Investors then get their money back just when they can only reinvest at lower rates. Prepayment speed is measured as the **CPR** (constant prepayment rate), the share of the pool repaid early each year.',
    example: {
      intro: 'A $300m pool of mortgages. Rates fall and 10% of the remaining balance is repaid early each year (10% CPR).',
      steps: [
        'Year 1: about **$30m** comes back early.',
        'After five years, ignoring scheduled repayments, $300m × 0.9⁵ = **$177m** is left.',
        'At a 25% CPR, only $71m would remain: the bonds would be much shorter than expected.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [{ id: 'cpr', label: 'Prepayment speed (CPR)', min: 0, max: 40, step: 1, value: 10, fmt: (x) => x + '% a year' }],
      draw(v) {
        const a = [], b = [];
        for (let t = 0; t <= 10; t++) { a.push([t, 300 * Math.pow(1 - v.cpr / 100, t)]); b.push([t, 300]); }
        return {
          stats: [{ label: 'Left after 5 years', value: '$' + (300 * Math.pow(1 - v.cpr / 100, 5)).toFixed(0) + 'm', key: true }, { label: 'Repaid early in year 1', value: '$' + (300 * v.cpr / 100).toFixed(0) + 'm' }],
          line: {
            height: 210, series: [{ name: 'Balance with prepayments', label: v.cpr + '% CPR', points: a, tone: 'red' }, { name: 'No prepayments', label: 'No prepay', points: b, tone: 'grey', dash: true }],
            x: { min: 0, max: 10, format: (x) => x + 'y', tipFormat: (x) => 'Year ' + x, label: 'Years' },
            y: { min: 0, max: 300, format: (x) => '$' + x + 'm' }, tipFormat: (x) => '$' + x.toFixed(0) + 'm', aria: 'Pool balance over time',
          },
          note: 'Teaching model: ignores scheduled repayments and defaults.',
        };
      },
    },
    hear: ['"Prepayments picked up as rates rallied."', '"Agency MBS is basically a rates and prepayment trade."'],
    mixup: {
      title: 'RMBS vs covered bonds',
      text: 'In RMBS, the mortgages are sold to an SPV and investors rely only on them. A [[covered-bond|covered bond]] is issued by the bank itself and backed by mortgages it keeps: investors can claim on both the bank and the mortgages.',
    },
    deeper: '**CMBS** are the commercial-property cousin: bonds backed by loans on offices, shops, hotels and warehouses, usually with far fewer, larger loans than RMBS. Subprime RMBS, and complex bonds built from them, were at the heart of the [[subprime]] crisis.',
    related: ['securitisation', 'covered-bond', 'subprime', 'duration'],
  },

  {
    id: 'clo',
    term: 'CLO (collateralised loan obligation)',
    aliases: ['CLO', 'CLOs', 'collateralised loan obligation', 'collateralized loan obligation', 'CLO manager', 'CLO equity', 'reinvestment period', 'OC test', 'IC test'],
    chapter: 'structured-and-asset-finance',
    level: 'Intermediate',
    short: 'A managed fund that buys a diversified portfolio of leveraged loans and pays for it by issuing tranches of notes, from AAA down to equity.',
    body: 'A CLO typically holds a couple of hundred [[term-loan|leveraged loans]] to different companies. Unlike most securitisations, it is **actively managed**: during a reinvestment period of a few years, the manager buys and sells loans and reinvests repayments. CLOs are the largest buyers of leveraged loans.\n\nInvestors are protected by [[tranche|tranching]] and by coverage tests: **OC** ([[overcollateralisation]]) and **IC** (interest coverage) tests. If they fail, cash is diverted from the junior notes and equity to pay down the senior notes.',
    example: {
      intro: 'A $500m CLO: AAA $310m, AA $55m, A $30m, BBB $30m, BB $25m, equity $50m (10%). The loans pay SOFR + 3.5%.',
      steps: [
        'The notes cost, on average, about SOFR + 1.9%; the loans earn SOFR + 3.5% on a bigger amount.',
        'After the manager\'s fees, the equity\'s income is roughly $9.2m a year if no loans default: about **18%** on $50m.',
        'If 2% of loans default each year and 70% is recovered, losses of $3m cut that to about **12%**. Equity is a leveraged bet on defaults staying low.',
      ],
    },
    visual: {
      kind: 'calc',
      caption: 'Teaching model of the CLO equity\'s yearly return (SOFR 4.3%, manager fees 0.4%, 70% recovery on defaults).',
      inputs: [
        { id: 'm', label: 'Margin earned on the loans', min: 2.5, max: 5, step: 0.25, value: 3.5, fmt: (x) => 'SOFR + ' + x.toFixed(2) + '%' },
        { id: 'd', label: 'Defaults per year', min: 0, max: 8, step: 0.5, value: 2, unit: 'pct' },
      ],
      draw(v, F) {
        const cash = 500 * v.m / 100 - 8.44 - 2 + 0.043 * 50 - 500 * v.d / 100 * 0.3;
        return {
          stats: [{ label: 'Cash to the equity', value: (cash < 0 ? '−$' : '$') + Math.abs(cash).toFixed(1) + 'm' }, { label: 'Equity return', value: F.pct(cash / 50, 1), key: true }],
          split: { parts: [{ label: 'AAA', value: 310, tone: 'ink' }, { label: 'AA–BB', value: 140, tone: 'grey' }, { label: 'Equity', value: 50, tone: 'red' }], format: (x) => '$' + x + 'm' },
        };
      },
    },
    hear: ['"CLO demand is what\'s driving loan pricing."', '"The deal is failing its junior OC test, so equity distributions are off."'],
    mixup: {
      title: 'CLO vs CDO',
      text: 'A CDO (collateralised debt obligation) is the general family. Before 2008, many CDOs were built from subprime mortgage bonds and performed disastrously. CLOs are built from corporate loans and, as a class, came through 2008 and later downturns far better.',
    },
    deeper: 'CLO managers must respect portfolio rules: limits on lower-rated loans, on any one industry or borrower, and minimum diversity scores. The equity holders can usually "call" the deal after a few years, refinancing the notes at lower spreads or selling the loans.',
    related: ['term-loan', 'tranche', 'overcollateralisation', 'leveraged-finance'],
  },

  {
    id: 'covered-bond',
    term: 'Covered bond',
    aliases: ['covered bond', 'covered bonds', 'Pfandbrief', 'obligations foncières', 'cover pool', 'dual recourse'],
    chapter: 'structured-and-asset-finance',
    level: 'Intermediate',
    short: 'A bond issued by a bank and backed by a ring-fenced pool of mortgages (or public-sector loans) that stays on the bank\'s balance sheet. Investors have a claim on both the bank and the pool.',
    body: 'That double protection is called **dual recourse**: investors are owed by the bank, and if the bank fails, they have a priority claim on the **cover pool**. The pool must be kept larger than the bonds (overcollateralised), and topped up if loans go bad.\n\nCovered bonds are governed by specific national laws (the German Pfandbrief is the best known; France has *obligations foncières* and *obligations de financement de l\'habitat*), harmonised in the EU by a directive. They are among the safest private-sector bonds and pay very low [[spread|spreads]].',
    example: {
      intro: 'A bank issues €1bn of covered bonds backed by a €1.2bn pool of home loans (20% overcollateralisation).',
      steps: [
        'Normally the bank pays the coupons and repays the bonds itself.',
        'If the bank fails, the cover pool is ring-fenced from its other creditors and keeps paying the covered bondholders.',
        'Investors would also have a claim against the bank\'s other assets for any shortfall.',
      ],
    },
    visual: {
      kind: 'compare',
      columns: ['', 'Covered bond', 'RMBS'],
      rows: [
        ['Issued by', 'The bank itself', 'An SPV that bought the mortgages'],
        ['Mortgages', 'Stay on the bank\'s balance sheet', 'Sold off the balance sheet'],
        ['Investor\'s claim', 'On the bank AND the cover pool', 'On the pool only'],
        ['Pool', 'Dynamic: bad loans must be replaced', 'Static: what was sold, paying down'],
        ['Tranching', 'Usually a single class', 'Several tranches'],
        ['Legal basis', 'Specific covered bond laws', 'General securitisation rules'],
      ],
    },
    hear: ['"Covered bonds came at 30 bps over swaps."', '"It\'s a soft-bullet covered bond with a 12-month extension."'],
    mixup: {
      title: 'Covered bond vs secured bond',
      text: 'Any bond can be secured on assets. A covered bond is a specific legal product, with its own law, a supervised cover pool and preferential treatment in bank capital and liquidity rules.',
    },
    deeper: 'Many covered bonds have **soft bullet** structures: if the cover pool can\'t repay on the scheduled date after the bank\'s failure, maturity extends (often by 12 months) to avoid a fire sale of the mortgages.',
    related: ['rmbs', 'overcollateralisation', 'securitisation', 'liquidity-coverage-ratio'],
  },

  {
    id: 'aviation-finance',
    term: 'Aviation finance',
    aliases: ['aviation finance', 'aircraft finance', 'aircraft leasing', 'operating lease', 'finance lease', 'lessor', 'lessee'],
    chapter: 'transportation-finance',
    level: 'Intermediate',
    short: 'How airlines and leasing companies pay for aircraft: bank loans, leases, export credit, capital markets (including aircraft ABS) and more.',
    body: 'An aircraft costs tens of millions of dollars and lasts 25 years or more, so it is ideal collateral: valuable, mobile and in demand worldwide. Around half of the world\'s commercial fleet is leased rather than owned. In an **operating lease**, a lessor owns the aircraft and rents it to an airline for, say, 8–12 years, then takes it back; in a **finance lease**, the airline effectively buys it over time.\n\nLenders look at the aircraft (type, age, value from independent [[appraiser|appraisers]]), the airline paying the rent, and the lessor\'s skill at re-leasing. Airlines also pay **maintenance reserves** to cover heavy maintenance. International rules (the Cape Town Convention) help lenders repossess aircraft across borders.',
    example: {
      intro: 'A leasing company buys a new narrowbody for $50m and leases it to an airline for 12 years at $350,000 a month.',
      steps: [
        '**Lease rate factor** = monthly rent ÷ price = $350,000 ÷ $50m = **0.70%** a month.',
        'Yearly rent: $4.2m, or 8.4% of the price.',
        'It borrows 75% of the price, $37.5m, at 6%: interest of $2.25m in year 1, covered 1.9 times by the rent.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'p', label: 'Aircraft price', min: 20, max: 150, step: 1, value: 50, unit: 'm' },
        { id: 'r', label: 'Monthly rent', min: 100, max: 1200, step: 10, value: 350, fmt: (x) => '$' + x + 'k' },
        { id: 'ltv', label: 'Share funded with debt', min: 0, max: 90, step: 5, value: 75, fmt: (x) => x + '%' },
        { id: 'i', label: 'Interest rate on the debt', min: 3, max: 10, step: 0.25, value: 6, unit: 'pct', dp: 2 },
      ],
      draw(v, F) {
        const lrf = v.r / 1000 / v.p, rent = v.r * 12 / 1000, int = v.p * v.ltv / 100 * v.i / 100;
        return { stats: [{ label: 'Lease rate factor', value: F.pct(lrf, 2) + ' a month', key: true }, { label: 'Yearly rent', value: F.money(rent, 2) + 'm' }, { label: 'Rent ÷ interest', value: int > 0 ? (rent / int).toFixed(1) + 'x' : 'no debt' }] };
      },
    },
    hear: ['"Lease rate factors on new narrowbodies are around 0.7%."', '"The lessor will place the aircraft with another airline at lease end."'],
    mixup: {
      title: 'Operating lease vs finance lease',
      text: 'In an operating lease, the lessor keeps the aircraft\'s value risk and gets it back at the end. In a finance lease, the airline takes that risk and usually ends up owning the aircraft. The difference changes who cares most about future aircraft values.',
    },
    deeper: 'Aircraft values are quoted several ways: **market value** today, **base value** in a balanced market, and lower **distressed** values. Financing sources include bank loans, export credit agency guarantees for new aircraft, sale-and-leaseback deals, unsecured bonds of large lessors, and [[abs|aircraft ABS]] backed by portfolios of leased aircraft.',
    related: ['abs', 'ltv', 'appraiser', 'security-collateral'],
  },

  {
    id: 'shipping-finance',
    term: 'Shipping finance',
    aliases: ['shipping finance', 'ship finance', 'maritime finance', 'vessel', 'charter', 'time charter', 'bareboat charter', 'spot market', 'value maintenance clause', 'Poseidon Principles'],
    chapter: 'transportation-finance',
    level: 'Intermediate',
    short: 'How shipowners pay for vessels: mainly secured bank loans, plus leasing, bonds and private funds, all relying on charter income and ship values that swing with freight markets.',
    body: 'Ships earn money through **charters**. On the **spot market**, a ship is hired for single voyages at today\'s freight rate. On a **time charter**, a charterer pays a daily rate for months or years. In a **bareboat charter**, the charterer runs the ship entirely, like an operating lease.\n\nFreight rates and ship values can halve or double within a few years, so lenders protect themselves with a **value maintenance clause**: the loan must stay below a set share of the ship\'s value, or the owner must repay part of it or add collateral. Many ship lenders also report how their portfolios align with climate targets (the Poseidon Principles).',
    example: {
      intro: 'An owner buys a bulk carrier for $30m with an $18m loan (60% LTV). The loan agreement says the loan must not exceed 70% of the ship\'s value.',
      steps: [
        'A freight slump cuts the ship\'s value to $22m. The loan is now 18 ÷ 22 = **82%** of value: a breach.',
        'At 70% of $22m, the most the loan can be is $15.4m.',
        'The owner must repay **$2.6m** (or add collateral) to restore the cover.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'v', label: 'Ship value today', min: 10, max: 45, step: 0.5, value: 22, unit: 'm', dp: 1 },
        { id: 'l', label: 'Loan outstanding', min: 5, max: 30, step: 0.5, value: 18, unit: 'm', dp: 1 },
        { id: 'max', label: 'Maximum loan-to-value', min: 50, max: 80, step: 5, value: 70, fmt: (x) => x + '%' },
      ],
      draw(v, F) {
        const ltv = v.l / v.v, cap = v.v * v.max / 100;
        return { stats: [{ label: 'Loan-to-value', value: F.pct(ltv, 0) }, { label: 'Prepayment needed', value: '$' + Math.max(0, v.l - cap).toFixed(1) + 'm', key: true }], note: ltv <= v.max / 100 ? 'Within the value maintenance clause.' : 'Breach: repay or add collateral, usually within 30 days.' };
      },
    },
    hear: ['"The vessel is fixed on a three-year time charter."', '"Values dropped and they had to top up under the VMC."'],
    mixup: {
      title: 'Time charter vs bareboat charter',
      text: 'On a time charter, the owner still crews and runs the ship; the charterer decides where it goes and pays a daily hire. On a bareboat charter, the charterer takes over the ship completely, crew and costs included, for years.',
    },
    deeper: 'Lenders also require minimum cash ("minimum liquidity") and assignments of charter income and insurance. Because a ship can be arrested in many ports, ship mortgages are a powerful form of [[security-collateral|security]], but enforcement still costs time and money.',
    related: ['ltv', 'security-collateral', 'covenant', 'aviation-finance'],
  },

  {
    id: 'project-finance',
    term: 'Project finance',
    aliases: ['project finance', 'PF', 'non-recourse', 'limited recourse', 'offtake', 'PPA', 'power purchase agreement', 'EPC contract', 'gearing'],
    chapter: 'structured-and-asset-finance',
    level: 'Intermediate',
    short: 'Funding a single large project, such as a wind farm, toll road or power plant, with loans repaid only from that project\'s own future cash flows.',
    body: 'The project sits in its own [[spv|SPV]]; lenders have little or no claim on the sponsors (**non-recourse** or limited recourse). So the lenders\' protection is a web of contracts that make the cash flows predictable: a long-term **offtake** contract (for power, a PPA), a fixed-price construction contract (EPC), and operation and maintenance agreements.\n\nDebt is sized from the expected cash: lenders decide how much the project can carry while keeping a minimum [[dscr|DSCR]], often repaying debt in a "sculpted" profile that matches cash flows. Projects are typically funded 70–80% with debt.',
    example: {
      intro: 'A solar farm costs $100m and will generate about $10m a year of cash available for debt service (CFADS). Lenders want a 1.30x DSCR, lend at 6% over 18 years, and cap debt at 80% of cost.',
      steps: [
        'Maximum debt service = $10m ÷ 1.30 = $7.69m a year.',
        'Debt that $7.69m a year can repay over 18 years at 6%: $7.69m × 10.83 = **$83.3m**.',
        'But the 80% cap limits debt to **$80m**; the sponsors put in $20m of equity.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'c', label: 'Cash available for debt service each year', min: 5, max: 15, step: 0.25, value: 10, unit: 'm', dp: 2 },
        { id: 'd', label: 'Minimum DSCR', min: 1.1, max: 1.6, step: 0.05, value: 1.3, unit: 'x', dp: 2 },
        { id: 'r', label: 'Interest rate', min: 3, max: 9, step: 0.25, value: 6, unit: 'pct', dp: 2 },
        { id: 'n', label: 'Loan tenor', min: 8, max: 25, step: 1, value: 18, unit: 'years' },
      ],
      draw(v, F) {
        const r = v.r / 100, af = (1 - Math.pow(1 + r, -v.n)) / r, sized = v.c / v.d * af, debt = Math.min(sized, 80);
        return {
          stats: [{ label: 'Debt the cash flows support', value: '$' + sized.toFixed(1) + 'm' }, { label: 'Debt (after 80% cap)', value: '$' + debt.toFixed(1) + 'm', key: true }, { label: 'Sponsor equity', value: '$' + (100 - debt).toFixed(1) + 'm' }],
          split: { parts: [{ label: 'Debt', value: debt, tone: 'ink' }, { label: 'Equity', value: 100 - debt, tone: 'red' }], format: (x) => '$' + x.toFixed(1) + 'm' },
        };
      },
    },
    hear: ['"Debt is sized at a 1.30x DSCR on the P50 case."', '"Construction risk sits with the EPC contractor."'],
    mixup: {
      title: 'Project finance vs corporate finance',
      text: 'A corporate loan relies on the whole company and all its businesses. Project finance relies on one project\'s cash flows, so lenders study the project contracts in detail and have little to fall back on if the project fails.',
    },
    deeper: 'Energy projects are often sized on probability cases: P50 (the output expected half the time) for equity, a more conservative P90 for debt. During construction there is no cash coming in, so lenders worry most about delays and cost overruns; after completion, about operations and offtaker credit.',
    related: ['dscr', 'spv', 'covenant', 'trigger'],
  },

  {
    id: 'dscr',
    term: 'DSCR (debt service coverage ratio)',
    aliases: ['DSCR', 'debt service coverage ratio', 'debt service cover ratio', 'CFADS', 'cash flow available for debt service', 'debt service', 'lock-up', 'sculpting'],
    chapter: 'structured-and-asset-finance',
    level: 'Beginner',
    short: 'Cash available to pay debt in a period, divided by the debt payments (interest plus principal) due. 1.30x means $1.30 of cash for every $1 owed.',
    body: '**DSCR = cash available for debt service (CFADS) ÷ debt service.** Debt service means interest and scheduled principal. It is the central measure in project finance, real estate and many asset-backed deals, because those loans are repaid from the asset\'s own cash.\n\nLenders set several levels: a **sizing** DSCR (used to decide how much to lend), a **lock-up** level below which dividends to the owners stop, and a **default** level. Unlike [[leverage-ratio|leverage]], DSCR looks at the cash due this period, including principal, not just the stock of debt.',
    example: {
      intro: 'A project generates $10m of CFADS this year. Interest and principal due: $7.5m.',
      steps: [
        'DSCR = $10m ÷ $7.5m = **1.33x**.',
        'A bad year cuts CFADS to $8.5m: DSCR = **1.13x**.',
        'If the lock-up is at 1.15x, the owners can\'t take dividends this year; the cash stays in the project.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'c', label: 'Cash available for debt service', min: 4, max: 14, step: 0.1, value: 10, unit: 'm', dp: 1 },
        { id: 'ds', label: 'Interest + principal due', min: 4, max: 10, step: 0.1, value: 7.5, unit: 'm', dp: 1 },
      ],
      draw(v) {
        const d = v.c / v.ds;
        return { stats: [{ label: 'DSCR', value: d.toFixed(2) + 'x', key: true }], note: d >= 1.15 ? 'Above the 1.15x lock-up: dividends allowed.' : d >= 1.05 ? 'Below the 1.15x lock-up: dividends blocked.' : d >= 1 ? 'Below the 1.05x default level.' : 'Below 1.00x: not enough cash to pay the debt due.' };
      },
    },
    hear: ['"Minimum DSCR over the life of the loan is 1.35x."', '"We\'re in lock-up after two weak quarters."'],
    mixup: {
      title: 'DSCR vs interest cover',
      text: 'Interest cover (EBITDA ÷ interest) ignores principal repayments. DSCR includes them, so it is the stricter test for loans that repay steadily.',
    },
    deeper: '**Sculpting** sets each period\'s principal repayment so that the DSCR is the same every period: more repayment in strong years, less in weak ones. Related measures include the loan life coverage ratio (LLCR), which compares the present value of all future CFADS with the debt outstanding.',
    related: ['project-finance', 'trigger', 'covenant', 'free-cash-flow'],
  },

  {
    id: 'haircut',
    term: 'Haircut',
    aliases: ['haircut', 'haircuts', 'collateral haircut', 'valuation haircut'],
    chapter: 'structured-and-asset-finance',
    level: 'Beginner',
    short: 'A percentage cut applied to the value of collateral, so a lender advances less than the collateral is worth.',
    body: 'If you pledge $10m of bonds with a 10% haircut, you can borrow $9m. The $1m gap protects the lender if the collateral loses value before it can be sold. The riskier, more volatile or harder to sell the collateral, the bigger the haircut: small for government bonds, larger for shares or corporate bonds.\n\nHaircuts appear in [[repo]], in collateral agreements ([[csa|CSA]]), at central banks, and in asset-based lending. A haircut of 10% is the same thing as an [[advance-rate|advance rate]] of 90%.',
    example: {
      intro: 'A fund borrows against $10m of corporate bonds with a 10% haircut.',
      steps: [
        'Cash lent = $10m × (1 − 10%) = **$9m**.',
        'The bonds fall 8% to $9.2m: the lender is still covered, with $0.2m of cushion.',
        'If they fell 15% to $8.5m, the lender would be $0.5m short and would call for more collateral.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'h', label: 'Haircut', min: 0, max: 40, step: 1, value: 10, fmt: (x) => x + '%' },
        { id: 'f', label: 'Fall in the collateral\'s value', min: 0, max: 40, step: 1, value: 8, fmt: (x) => x + '%' },
      ],
      draw(v, F) {
        const lent = 10 * (1 - v.h / 100), now = 10 * (1 - v.f / 100), c = now - lent;
        return { stats: [{ label: 'Cash lent', value: '$' + lent.toFixed(1) + 'm' }, { label: 'Collateral now worth', value: '$' + now.toFixed(1) + 'm' }, { label: c >= 0 ? 'Cushion left' : 'Shortfall', value: '$' + Math.abs(c).toFixed(1) + 'm', key: true }] };
      },
    },
    hear: ['"The repo haircut on those bonds went from 5% to 15%."', '"Equities get a 25% haircut at that lender."'],
    mixup: {
      title: 'Collateral haircut vs restructuring haircut',
      text: 'A collateral haircut is a safety margin on pledged assets. In a [[restructuring]], "taking a haircut" means creditors accept being repaid less than they are owed, for example 70 cents on the dollar.',
    },
    deeper: 'Haircuts tend to rise in a crisis, just when borrowers can least afford it: lenders demand more collateral for the same loan, forcing sales that push prices down further. This "procyclical" effect is one reason regulators set minimum haircuts for some secured financing.',
    related: ['advance-rate', 'repo', 'ltv', 'csa'],
  },

  {
    id: 'advance-rate',
    term: 'Advance rate',
    aliases: ['advance rate', 'advance rates', 'borrowing base', 'eligible receivables', 'asset-based lending', 'ABL'],
    chapter: 'structured-and-asset-finance',
    level: 'Beginner',
    short: 'The percentage of an asset\'s value that a lender will lend against it. An 80% advance rate on $100m of eligible assets allows borrowing up to $80m.',
    body: '**Advance rate = 1 − [[haircut]].** It is the language of [[warehouse-facility|warehouse facilities]] and asset-based lending (ABL), where a revolving loan is secured on receivables, inventory or equipment, and the amount available moves with those assets: the **borrowing base**.\n\nOnly **eligible** assets count. Receivables that are badly overdue, owed by related companies, or too concentrated on one customer are excluded. Each asset type gets its own advance rate, based on how reliably it could be turned into cash.',
    example: {
      intro: 'A company has an asset-based loan secured on its receivables and inventory.',
      steps: [
        'Receivables of $50m, of which $45m are eligible, at an 85% advance rate: **$38.25m**.',
        'Inventory of $30m at a 50% advance rate: **$15m**.',
        'Borrowing base: $38.25m + $15m = **$53.25m**, the most the company can borrow right now.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'r', label: 'Eligible receivables', min: 0, max: 100, step: 1, value: 45, unit: 'm' },
        { id: 'ra', label: 'Advance rate on receivables', min: 50, max: 95, step: 5, value: 85, fmt: (x) => x + '%' },
        { id: 'i', label: 'Eligible inventory', min: 0, max: 60, step: 1, value: 30, unit: 'm' },
        { id: 'ia', label: 'Advance rate on inventory', min: 20, max: 80, step: 5, value: 50, fmt: (x) => x + '%' },
      ],
      draw(v) {
        const a = v.r * v.ra / 100, b = v.i * v.ia / 100;
        return {
          stats: [{ label: 'Against receivables', value: '$' + a.toFixed(2) + 'm' }, { label: 'Against inventory', value: '$' + b.toFixed(2) + 'm' }, { label: 'Borrowing base', value: '$' + (a + b).toFixed(2) + 'm', key: true }],
        };
      },
    },
    hear: ['"Advance rate is 85% on eligible receivables."', '"Two big customers went over 90 days, so the borrowing base shrank."'],
    mixup: {
      title: 'Advance rate vs LTV',
      text: 'Both compare a loan with collateral. An advance rate is set in advance as a maximum ("we lend up to 80%"); [[ltv|LTV]] measures where a loan actually stands against its collateral at any moment.',
    },
    deeper: 'Lenders monitor the borrowing base closely, often monthly or weekly, with field exams and audits of the receivables. If the drawn amount exceeds the borrowing base, the borrower must repay the excess quickly.',
    related: ['haircut', 'warehouse-facility', 'ltv', 'security-collateral'],
  },

  {
    id: 'overcollateralisation',
    term: 'Overcollateralisation (OC)',
    aliases: ['overcollateralisation', 'overcollateralization', 'OC', 'OC ratio', 'OC test', 'over-collateralisation'],
    chapter: 'structured-and-asset-finance',
    level: 'Intermediate',
    short: 'Having more assets backing a deal than notes issued against them. The extra is a cushion that absorbs losses before investors are hit.',
    body: 'If $500m of loans back $475m of notes, the deal is overcollateralised by $25m: **OC ratio = assets ÷ notes = 105%**. That surplus is one form of [[credit-enhancement|credit enhancement]].\n\nCLOs and some other deals turn OC into a test for each class: assets ÷ (that class and all classes above it). If defaults shrink the assets and a test fails, cash is diverted from the junior classes and equity to pay down the seniors until it passes again.',
    example: {
      intro: 'A $500m pool backs $475m of notes, of which Class A is $400m. The Class A OC test requires 120%.',
      steps: [
        'Overall OC: $500m ÷ $475m = **105.3%**.',
        'Class A OC: $500m ÷ $400m = **125%**: passing.',
        'Defaults cut the pool to $470m: Class A OC = 117.5%, failing. Cash is diverted to repay Class A until it is back above 120%.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'p', label: 'Pool value', min: 400, max: 550, step: 5, value: 500, unit: 'm' },
        { id: 't', label: 'Class A OC test level', min: 105, max: 140, step: 1, value: 120, fmt: (x) => x + '%' },
      ],
      draw(v, F) {
        const oc = v.p / 400;
        return { stats: [{ label: 'Class A OC ratio', value: F.pct(oc, 1), key: true }, { label: 'Overall OC ratio', value: F.pct(v.p / 475, 1) }], note: oc * 100 >= v.t ? 'Test passed: normal payments.' : 'Test failed: cash is diverted to pay down Class A.' };
      },
    },
    hear: ['"The deal has 5% of hard OC."', '"The senior OC cushion is about 3 points above the trigger."'],
    mixup: {
      title: 'OC vs subordination',
      text: 'Subordination protects a class with other, junior classes of notes below it. OC protects with extra assets that have no notes issued against them. Both absorb losses first; they are often combined.',
    },
    deeper: 'OC can be built in at the start ("hard" OC) or grow over time as excess spread is used to pay down notes faster than the assets amortise ("turbo"). Covered bonds also rely on OC, with legal minimums set by covered bond laws.',
    related: ['credit-enhancement', 'clo', 'tranche', 'covered-bond'],
  },

  {
    id: 'credit-enhancement',
    term: 'Credit enhancement',
    aliases: ['credit enhancement', 'CE', 'subordination', 'reserve account', 'reserve fund', 'financial guarantee', 'wrap'],
    chapter: 'structured-and-asset-finance',
    level: 'Intermediate',
    short: 'The features of a structured deal that protect investors from losses: subordination, overcollateralisation, reserve accounts, excess spread and sometimes third-party guarantees.',
    body: 'The main forms: **subordination** (junior [[tranche|tranches]] take losses first), [[overcollateralisation]] (more assets than notes), a **reserve account** (cash set aside at the start), **excess spread** (the pool earns more than the notes cost; see [[abs|ABS]]), and sometimes a guarantee or insurance from a third party.\n\nA tranche\'s credit enhancement level is the share of the pool that could be lost before that tranche loses anything. Rating agencies decide how much is needed for each rating by running stress scenarios: AAA needs the most.',
    example: {
      intro: 'The $500m car-loan pool: Class A $400m, Class B $50m, Class C $25m, equity $25m, plus a $5m reserve account.',
      steps: [
        'Protection below Class A: $50m + $25m + $25m + $5m = $105m, or **21%** of the pool.',
        'Below Class B: $25m + $25m + $5m = $55m, or **11%**.',
        'So the pool could lose $105m before Class A loses a cent, before even counting excess spread.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'b', label: 'Class B', min: 0, max: 100, step: 5, value: 50, unit: 'm' },
        { id: 'c', label: 'Class C', min: 0, max: 60, step: 5, value: 25, unit: 'm' },
        { id: 'e', label: 'Equity', min: 0, max: 60, step: 5, value: 25, unit: 'm' },
        { id: 'r', label: 'Reserve account', min: 0, max: 25, step: 1, value: 5, unit: 'm' },
      ],
      draw(v, F) {
        const a = Math.max(0, 500 - v.b - v.c - v.e);
        return {
          stats: [{ label: 'Class A size', value: '$' + a + 'm' }, { label: 'Credit enhancement for Class A', value: F.pct((v.b + v.c + v.e + v.r) / 500, 1), key: true }, { label: 'For Class B', value: F.pct((v.c + v.e + v.r) / 500, 1) }],
          split: { parts: [{ label: 'Class A', value: a, tone: 'ink' }, { label: 'Class B', value: v.b, tone: 'grey' }, { label: 'Class C', value: v.c, tone: 'fill' }, { label: 'Equity', value: v.e, tone: 'red' }], format: (x) => '$' + x + 'm' },
        };
      },
    },
    hear: ['"AAA needs about 20% of credit enhancement on this collateral."', '"The reserve account gives three months of liquidity."'],
    mixup: {
      title: 'Credit enhancement vs liquidity support',
      text: 'Credit enhancement absorbs actual losses. Liquidity support (a reserve or a liquidity facility) only covers timing gaps, such as a month when collections are late, so that interest can still be paid on time. A deal can have plenty of one and too little of the other.',
    },
    deeper: 'Before 2008, many deals relied on guarantees from specialist insurers ("monolines"); when those insurers were downgraded, the bonds they wrapped were downgraded too. Today most credit enhancement is structural (built into the deal itself) rather than from third parties.',
    related: ['tranche', 'overcollateralisation', 'abs', 'credit-rating'],
  }
);
