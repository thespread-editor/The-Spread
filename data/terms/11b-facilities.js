/* Chapter 11 (continued): more facility types, each with uses, the lender's view, covenants and protections.
   Standard market practice; illustrative levels only. */
LIB.terms.push(
  {
    id: 'bridge-loan',
    term: 'Bridge loan',
    aliases: ['bridge loan', 'bridge facility', 'bridge financing', 'bridge-to-bond', 'duration fee', 'certain funds'],
    chapter: 'loans-and-lending',
    level: 'Intermediate',
    short: 'A short-term loan that "bridges" a company to its long-term financing, typically funding an acquisition until bonds or shares can be issued to repay it.',
    body: 'A buyer often has to prove it has the money before it can sign an acquisition, but can\'t issue bonds until the deal is announced. Banks commit a bridge loan for the full amount; the plan is never to draw it, or to repay it within months from a [[bond-issue|bond issue]] or rights issue (the "take-out").\n\nBridges are priced to be refinanced: the margin **steps up** every few months, and **duration fees** are charged if it is still outstanding at set dates. Banks earn commitment fees even if it is never drawn, but take [[underwriting]] risk if markets close.',
    example: {
      intro: 'A $1bn bridge at SOFR (4.30%) + 1.00%, with the margin rising 0.25% every three months, and duration fees of 0.25%, 0.50% and 0.75% if still outstanding at 3, 6 and 9 months. The company repays after 7 months from a bond issue.',
      steps: [
        'Interest: 3 months at 5.30%, 3 at 5.55%, 1 at 5.80%: about **$31.96m**.',
        'Duration fees at 3 and 6 months: 0.25% + 0.50% = 0.75% = **$7.5m**.',
        'Total about **$39.5m** for seven months. Each month of delay costs more, which pushes the company to refinance quickly.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'amt', label: 'Bridge drawn', min: 100, max: 5000, step: 100, value: 1000, unit: 'm' },
        { id: 'mo', label: 'Months outstanding', min: 1, max: 12, step: 1, value: 7, unit: 'months' },
      ],
      draw(v, F) {
        const marg = (k) => 1 + 0.25 * Math.floor(k / 3);
        let int = 0;
        for (let k = 0; k < v.mo; k++) int += v.amt * 1e6 * (4.3 + marg(k)) / 100 / 12;
        const fee = v.amt * 1e6 * ((v.mo > 3 ? 0.25 : 0) + (v.mo > 6 ? 0.5 : 0) + (v.mo > 9 ? 0.75 : 0)) / 100;
        return {
          stats: [{ label: 'Interest', value: F.short(int, 2) }, { label: 'Duration fees', value: F.short(fee, 2) }, { label: 'Total cost', value: F.short(int + fee, 2), key: true }],
          note: 'Margin in the last month: ' + marg(v.mo - 1).toFixed(2) + '% over SOFR (4.30%).',
        };
      },
    },
    uses: [
      'Giving an acquirer **certain funds** to sign a deal before its bonds or shares are sold.',
      'Bridging to an asset sale, a rights issue or a securitisation.',
      'Funding quickly when the market window is closed, with a plan to refinance when it reopens.',
    ],
    lender: [
      'Take-out risk: how likely and how fast the bond or equity refinancing will happen, and what happens if markets close.',
      'The combined credit after the acquisition: leverage, ratings impact, integration risk.',
      'Flex rights: how far terms of the take-out debt can change to get it sold.',
      'Syndication plan: banks usually sell down part of the bridge commitment to other banks.',
    ],
    covenants: [
      ['Same as the target capital structure', 'Usually mirrors the expected bond or loan terms', 'Light for investment-grade bridges'],
      ['Certain funds conditions', 'Very limited reasons the banks can refuse to fund at closing', 'Major defaults, insolvency, illegality only'],
    ],
    protections: [
      ['Margin step-ups and duration fees', 'Make the bridge increasingly expensive the longer it stays outstanding.'],
      ['Mandatory prepayment', 'Proceeds of any bonds, shares or asset sales must repay the bridge first.'],
      ['Securities demand', 'Banks can require the company to issue bonds to refinance the bridge, within agreed limits.'],
      ['Conversion to term loan', 'If not repaid at maturity, the bridge may convert into a longer loan at a high rate, to avoid a default.'],
    ],
    hear: ['"It\'s a bridge-to-bond: we expect to take it out within three months."', '"The bridge was syndicated to the relationship banks."'],
    mixup: { title: 'Bridge loan vs revolver', text: 'A bridge is a one-off, short-term facility for a specific transaction, expected to be repaid by a refinancing. A [[revolving-credit-facility|revolver]] is a standing line for everyday liquidity, drawn and repaid repeatedly.' },
    deeper: 'Many bridges are never drawn: the bonds are issued before the acquisition closes and the bridge commitment is cancelled. The banks still earn commitment and arrangement fees for having provided certainty.',
    related: ['bond-issue', 'underwriting', 'signing-and-closing', 'term-loan'],
    maths: [{ title: 'Cost of staying in the bridge', expr: 'Cost = Σ monthly interest at (benchmark + margin for that quarter) + duration fees reached', note: 'Step-ups make each extra month more expensive than the last.' }],
  },

  {
    id: 'asset-based-lending',
    term: 'Asset-based lending (ABL)',
    aliases: ['asset-based lending', 'ABL', 'asset-based loan', 'borrowing base facility', 'cash dominion', 'fixed charge coverage ratio', 'FCCR', 'NOLV', 'field exam'],
    chapter: 'loans-and-lending',
    level: 'Intermediate',
    short: 'A revolving loan whose size moves with the value of the borrower\'s receivables and inventory, rather than being based on its earnings.',
    body: 'An ABL lender lends against a **borrowing base**: eligible receivables times an [[advance-rate|advance rate]] (often around 85%), plus inventory times a rate applied to its appraised liquidation value. As sales and stock rise and fall, so does what the company can borrow.\n\nABL suits companies with lots of working capital but thin or volatile profits: retailers, distributors, manufacturers, companies in turnaround. Because the lender relies on collateral, financial covenants are light, but monitoring is intense: frequent borrowing base reports, field exams and inventory appraisals.',
    example: {
      intro: 'A distributor has a $60m ABL facility.',
      steps: [
        'Receivables of $50m, of which $45m are eligible, at 85%: **$38.25m**.',
        'Inventory costing $30m, valued at a 60% net orderly liquidation value ($18m), at 85% of that value: **$15.30m**.',
        'Minus $2m of reserves (rent, taxes): borrowing base **$51.55m**. Availability is the lower of that and the $60m line, minus what is drawn.',
      ],
    },
    visual: {
      kind: 'calc',
      caption: 'A $60m facility. The fixed charge cover test applies only if availability falls below 10% of the line ($6m).',
      inputs: [
        { id: 'r', label: 'Eligible receivables', min: 0, max: 80, step: 1, value: 45, unit: 'm' },
        { id: 'inv', label: 'Inventory at cost', min: 0, max: 60, step: 1, value: 30, unit: 'm' },
        { id: 'nolv', label: 'Liquidation value of inventory', min: 30, max: 90, step: 5, value: 60, fmt: (x) => x + '% of cost' },
        { id: 'dr', label: 'Drawn', min: 0, max: 60, step: 1, value: 40, unit: 'm' },
      ],
      draw(v, F) {
        const bb = v.r * 0.85 + v.inv * v.nolv / 100 * 0.85 - 2, cap = Math.min(60, bb), avail = cap - v.dr;
        return {
          stats: [{ label: 'Borrowing base', value: '$' + bb.toFixed(2) + 'm' }, { label: 'Availability', value: (avail < 0 ? '−$' : '$') + Math.abs(avail).toFixed(2) + 'm', key: true }],
          note: avail < 0 ? 'Over-advanced: the excess must be repaid at once.' : avail < 6 ? 'Availability below $6m: the springing fixed charge cover test applies and cash dominion starts.' : 'Above the $6m threshold: no financial covenant tested.',
        };
      },
    },
    uses: [
      'Funding working capital for companies whose assets are strong but earnings are thin or seasonal.',
      'Retailers building stock before peak season.',
      'Turnarounds and recapitalisations, where cash-flow lenders are reluctant.',
      'Often alongside a term loan: the ABL takes first claim on receivables and inventory, the term loan on fixed assets.',
    ],
    lender: [
      'Collateral quality: who the customers are, how quickly they pay, how much is lost to credit notes and disputes ("dilution").',
      'Inventory liquidity: how much it would fetch in an orderly sale, from independent appraisals.',
      'Concentrations: a single large customer, or stock that only sells in one season.',
      'Reporting quality: borrowing base certificates (monthly or weekly) checked by field exams.',
    ],
    covenants: [
      ['Springing fixed charge cover', '(EBITDA − capex − taxes) ÷ (interest + scheduled principal), tested only when availability is low', '≥ 1.0x, when availability < 10–12.5% of the line'],
      ['Minimum availability', 'Some deals require availability above a floor at all times', 'e.g. 10% of the line'],
      ['Reporting', 'Borrowing base certificate', 'Monthly; weekly when availability is low'],
    ],
    protections: [
      ['Cash dominion', 'When availability is low, all collections sweep to the lender each day to repay the loan.'],
      ['Reserves', 'The lender can cut the borrowing base for rent, taxes or other claims that would rank ahead.'],
      ['Eligibility criteria', 'Old, disputed or concentrated receivables and slow-moving stock are excluded.'],
      ['Field exams and appraisals', 'Regular on-site checks of the collateral and the reporting.'],
    ],
    hear: ['"Availability dropped below the springing threshold."', '"Dilution on the receivables is running at 4%."'],
    mixup: { title: 'ABL vs cash flow lending', text: 'A cash flow loan is sized on EBITDA and protected by financial covenants. An ABL is sized on collateral and protected by the borrowing base and cash control. A company with weak EBITDA but strong receivables can borrow more through an ABL.' },
    deeper: 'ABL is the corporate cousin of a [[warehouse-facility|warehouse facility]]: both lend against a pool of eligible assets with an advance rate. In a downturn, the borrowing base shrinks just as the company needs cash, which can accelerate distress.',
    related: ['advance-rate', 'revolving-credit-facility', 'working-capital', 'warehouse-facility'],
    maths: [
      { title: 'Borrowing base', expr: 'BB = Eligible receivables × AR advance + Inventory × NOLV % × Inventory advance − Reserves\nAvailability = min(Facility, BB) − Drawn' },
      { title: 'Fixed charge coverage ratio', expr: 'FCCR = (EBITDA − Capex − Cash taxes) ÷ (Interest + Scheduled principal)' },
    ],
  },

  {
    id: 'delayed-draw-term-loan',
    term: 'Delayed-draw term loan (DDTL)',
    aliases: ['delayed-draw term loan', 'DDTL', 'delayed draw', 'ticking fee', 'capex facility', 'acquisition facility', 'accordion', 'incremental facility'],
    chapter: 'loans-and-lending',
    level: 'Intermediate',
    short: 'A committed term loan the borrower can draw in pieces over an agreed period, usually to fund future acquisitions or capital spending.',
    body: 'Instead of borrowing everything on day one and paying interest on cash it doesn\'t need yet, the borrower gets a commitment it can draw over, say, 12–24 months. It pays a **ticking fee** on the undrawn part. Each drawing is usually conditional on a test, such as pro forma [[leverage-ratio|leverage]] staying below a limit.\n\nDDTLs are common in buy-and-build strategies (a [[private-equity|private equity]]-owned company buying smaller competitors) and in capex-heavy businesses. A related feature is the **accordion** (or incremental facility): the right to add more debt later on the same terms, if lenders agree to provide it.',
    example: {
      intro: 'A $100m DDTL for add-on acquisitions, available for 18 months, with a ticking fee of 1.75% a year on undrawn amounts.',
      steps: [
        'First 6 months, nothing drawn: ticking fee = $100m × 1.75% × ½ = **$875,000**.',
        'At month 6, the company draws $40m for an acquisition; $60m stays undrawn.',
        'If nothing more is drawn: $60m × 1.75% × 1 year = **$1.05m** more. Total ticking fees: **$1.925m**.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'c', label: 'Commitment', min: 25, max: 500, step: 5, value: 100, unit: 'm' },
        { id: 'd', label: 'Drawn at month 6', min: 0, max: 500, step: 5, value: 40, unit: 'm' },
        { id: 'f', label: 'Ticking fee', min: 0.25, max: 4, step: 0.25, value: 1.75, unit: 'pct', dp: 2 },
      ],
      draw(v, F) {
        const d = Math.min(v.d, v.c), fee = v.c * 1e6 * v.f / 100 * 0.5 + (v.c - d) * 1e6 * v.f / 100;
        return { stats: [{ label: 'Ticking fees over 18 months', value: F.money(fee), key: true }, { label: 'Undrawn after month 6', value: '$' + (v.c - d) + 'm' }], note: 'Assumes nothing more is drawn after month 6, so the rest stays undrawn until the availability period ends.' };
      },
    },
    uses: [
      'Funding a pipeline of acquisitions without negotiating new debt each time.',
      'Financing capex that is spent over a construction or rollout period.',
      'Avoiding negative carry: no interest paid on money not yet needed.',
    ],
    lender: [
      'The acquisition strategy: how targets are chosen, integrated and valued.',
      'Draw conditions: pro forma leverage and EBITDA of the acquired businesses.',
      'The return on undrawn money: ticking fees compensate for capital held against the commitment.',
    ],
    covenants: [
      ['Draw-stop leverage test', 'Pro forma leverage after each drawing', 'Often at or below opening leverage'],
      ['Use of proceeds', 'Drawings only for permitted acquisitions or capex', 'Defined in the agreement'],
      ['Availability period', 'Time during which the loan can be drawn', 'Typically 12–24 months'],
    ],
    protections: [
      ['Ticking fee', 'Rises over time in some deals (e.g. half the margin, then the full margin).'],
      ['Permitted acquisition criteria', 'Same business line, minimum EBITDA, no losses, jurisdiction limits.'],
      ['Same security and ranking', 'Drawn amounts join the existing security package.'],
    ],
    hear: ['"The DDTL gives them firepower for bolt-ons."', '"Ticking starts at 50% of the margin after three months."'],
    mixup: { title: 'DDTL vs revolver', text: 'Once a DDTL drawing is repaid, it can\'t be redrawn, and it is meant for long-term uses. A [[revolving-credit-facility|revolver]] can be drawn and repaid repeatedly for short-term needs.' },
    deeper: 'Asset finance has close relatives: pre-delivery payment and capex facilities that fund an asset in stages while it is built ([[pdp-financing|PDP financing]]).',
    related: ['term-loan', 'revolving-credit-facility', 'loan-fees', 'private-equity'],
    maths: [{ title: 'Ticking fee', expr: 'Ticking fee = Σ Undrawn amount × fee rate × time it stays undrawn' }],
  },

  {
    id: 'letter-of-credit',
    term: 'Letter of credit and guarantee facility',
    aliases: ['letter of credit', 'letters of credit', 'LC', 'LCs', 'standby letter of credit', 'SBLC', 'bank guarantee', 'performance bond', 'bid bond', 'guarantee facility', 'trade finance'],
    chapter: 'loans-and-lending',
    level: 'Beginner',
    short: 'A bank\'s promise to pay a third party (the beneficiary) on behalf of its client, if the client doesn\'t, or when agreed documents are presented.',
    body: 'Letters of credit and bank guarantees replace cash or trust: a seller ships goods because a bank guarantees payment; a lessor accepts a bank\'s promise instead of a cash security deposit. A **commercial** (documentary) LC pays when shipping documents are presented; a **standby** LC or guarantee pays if the client fails to perform or pay.\n\nThe bank lends no money upfront, so these are "unfunded" or contingent exposures, but if the beneficiary claims, the bank must pay at once and recover from its client. Clients pay a yearly fee on the amount. A guarantee facility or the LC sub-limit of a [[revolving-credit-facility|revolver]] lets a client issue many of them.',
    example: {
      intro: 'An airline leasing an aircraft must give the lessor a $2m security deposit. Instead of cash, it provides a standby LC from its bank.',
      steps: [
        'The airline pays its bank a fee, say 1.50% a year: **$30,000**, and keeps the $2m of cash in its business.',
        'If the airline defaults on the lease, the lessor draws on the LC: the bank pays **$2m** at once.',
        'The bank then claims the $2m from the airline, as a loan it now has to recover.',
      ],
    },
    visual: {
      kind: 'calc',
      caption: 'Capital treatment uses credit conversion factors that depend on the type of instrument (simplified standardised values).',
      inputs: [
        { id: 'amt', label: 'Amount', min: 0.5, max: 50, step: 0.5, value: 2, unit: 'm', dp: 1 },
        { id: 'fee', label: 'Fee per year', min: 0.25, max: 4, step: 0.25, value: 1.5, unit: 'pct', dp: 2 },
        { id: 'type', label: 'Type', min: 1, max: 3, step: 1, value: 3, fmt: (x) => ['Trade LC (20%)', 'Performance guarantee (50%)', 'Financial standby LC (100%)'][x - 1] },
      ],
      draw(v, F) {
        const ccf = [0.2, 0.5, 1][v.type - 1];
        return { stats: [{ label: 'Fee per year', value: F.money(v.amt * 1e6 * v.fee / 100) }, { label: 'Exposure counted for capital', value: '$' + (v.amt * ccf).toFixed(2) + 'm', key: true }, { label: 'Paid out if called', value: '$' + v.amt.toFixed(1) + 'm' }] };
      },
    },
    uses: [
      '**Trade**: importers guarantee payment to exporters through documentary LCs.',
      '**Performance and bid bonds**: contractors guarantee they will complete a project or honour a bid.',
      '**Security deposits**: lessees, tenants and borrowers post LCs instead of cash, as in aircraft leases.',
      '**Reserve accounts**: in [[project-finance|project finance]] and structured deals, an LC can replace cash in a debt service reserve.',
    ],
    lender: [
      'The client\'s credit, exactly as for a loan: if called, the bank becomes a lender.',
      'The likelihood of a call: financial guarantees are called on default; performance guarantees depend on contract disputes.',
      'Documentation risk on trade LCs: banks pay against documents, not on whether goods are actually as described.',
      'The beneficiary and the bank\'s country exposure.',
    ],
    covenants: [
      ['Facility limit and tenor', 'Maximum outstanding and longest expiry', 'Per instrument type'],
      ['Same financial covenants as the client\'s loans', 'Through the revolver or guarantee facility agreement', 'Shared with other facilities'],
    ],
    protections: [
      ['Counter-indemnity', 'The client must repay the bank immediately when an LC is drawn.'],
      ['Cash collateral', 'For weaker clients, the bank may hold cash against the LC.'],
      ['Expiry dates and evergreen clauses', 'Limit how long the bank is exposed; renewals need the bank\'s consent.'],
      ['Security', 'Shares the security package of the client\'s main facilities.'],
    ],
    hear: ['"They\'ll post an LC instead of a cash deposit."', '"The revolver has a $50m LC sub-limit."'],
    mixup: { title: 'Letter of credit vs loan', text: 'A loan moves money on day one. An LC is a promise that moves money only if it is called. Both carry the same credit risk if the client fails, which is why banks approve LCs through the same credit process.' },
    deeper: 'Banks treat these as off-balance-sheet exposures and apply credit conversion factors for capital: commonly 20% for short self-liquidating trade LCs, 50% for performance guarantees and 100% for financial guarantees and standbys under standardised rules. International rules (such as the ICC\'s uniform customs for documentary credits) standardise how LCs are examined and paid.',
    related: ['revolving-credit-facility', 'exposure-at-default', 'aviation-finance', 'project-finance'],
    maths: [{ title: 'Fee and capital exposure', expr: 'Yearly fee = Amount × fee rate\nExposure for capital = Amount × CCF', where: [['CCF', 'credit conversion factor for that instrument type']] }],
  },

  {
    id: 'subscription-line',
    term: 'Subscription line (capital call facility)',
    aliases: ['subscription line', 'subscription facility', 'capital call facility', 'sub line', 'fund finance', 'uncalled commitments'],
    chapter: 'loans-and-lending',
    level: 'Intermediate',
    short: 'A loan to a private fund, secured on its investors\' promises to provide money (their uncalled commitments), used to bridge capital calls.',
    body: 'A private equity or credit fund has commitments from investors but calls the money only when it needs it, giving notice of 10 days or more. A subscription line lets the fund pay for a deal at once, then call investors\' money later (sometimes months later) to repay the line.\n\nThe lender\'s security is the fund\'s right to call capital from its investors (and the accounts that money is paid into). The amount it will lend depends on who the investors are: highly rated institutions count for more.',
    example: {
      intro: 'A fund invests in a company and sells it two years later for 1.5 times the money (1.5x [[moic|MOIC]]).',
      steps: [
        'If investors\' money is called on the day of investment: IRR = 1.5^(1/2) − 1 = **22.5%**.',
        'If the fund uses a subscription line and calls the money six months later, investors\' money is out for only 1.5 years: IRR = 1.5^(1/1.5) − 1 = **31.0%** (before the line\'s interest cost).',
        'The investment didn\'t improve; the timing did. That is why investors look at MOIC as well as IRR.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'm', label: 'MOIC of the investment', min: 1.1, max: 3, step: 0.1, value: 1.5, unit: 'x' },
        { id: 'y', label: 'Years held', min: 1, max: 6, step: 0.5, value: 2, fmt: (x) => x + ' years' },
        { id: 'b', label: 'Months the call is delayed', min: 0, max: 12, step: 1, value: 6, unit: 'months' },
      ],
      draw(v, F) {
        const t = Math.max(0.25, v.y - v.b / 12), a = Math.pow(v.m, 1 / v.y) - 1, b = Math.pow(v.m, 1 / t) - 1;
        return { stats: [{ label: 'IRR without the line', value: F.pct(a, 1) }, { label: 'IRR with the line', value: F.pct(b, 1), key: true }, { label: 'MOIC (unchanged)', value: v.m.toFixed(1) + 'x' }], note: 'Before the interest paid on the line, which slightly reduces the boost.' };
      },
    },
    uses: [
      'Paying for investments immediately, without waiting for capital calls.',
      'Smoothing calls: one call a quarter instead of one per deal.',
      'Bridging until investors who joined the fund later pay their share.',
      'Funding letters of credit or hedging for the fund.',
    ],
    lender: [
      'The investors: credit quality, concentration, track record of meeting capital calls.',
      'The fund documents: does the partnership agreement allow pledging the right to call capital, and limit investors\' excuses not to pay?',
      'Borrowing base: eligible investors\' uncalled commitments × advance rates.',
      'The manager\'s track record and the fund\'s strategy.',
    ],
    covenants: [
      ['Borrowing base', 'Loans ≤ Σ eligible uncalled commitments × advance rate', 'e.g. 90% for highly rated institutions, 65% for others; some investors excluded'],
      ['Clean-down or term-out', 'Each loan must be repaid within a period', 'Often 90–365 days'],
      ['Exclusion events', 'Investors that default, transfer or are downgraded drop out of the borrowing base', 'Defined list of events'],
    ],
    protections: [
      ['Security over the right to call capital', 'If the fund defaults, the lender can make capital calls on investors directly.'],
      ['Collection account', 'Investors pay capital into an account pledged to the lender.'],
      ['Investor concentration limits', 'No single investor can make up too much of the borrowing base.'],
    ],
    investors: {
      who: 'The fund\'s own investors (limited partners) are the ones affected by how the line is used.',
      lookFor: ['How long calls are delayed, and the interest cost borne by the fund', 'IRR shown with and without the line', 'Disclosure of the line\'s size and use'],
      show: ['IRR and MOIC both with and without the facility', 'Average days outstanding and cost'],
    },
    hear: ['"The sub line lets us close in days, not weeks."', '"LPs want IRRs shown with and without the facility."'],
    mixup: { title: 'Subscription line vs NAV facility', text: 'A subscription line is secured on investors\' unpaid commitments, early in a fund\'s life. A [[nav-facility|NAV facility]] is secured on the fund\'s investments, later in its life, when most commitments have been called.' },
    deeper: 'Subscription lines have historically had very low losses, because institutional investors rarely fail to meet capital calls. Industry bodies have issued guidance asking managers to disclose how lines affect reported returns.',
    related: ['nav-facility', 'private-equity', 'moic', 'irr'],
    maths: [
      { title: 'Borrowing base', expr: 'BB = Σ (uncalled commitment of eligible investor × advance rate)' },
      { title: 'Effect on IRR', expr: 'IRR = MOIC^(1 ÷ years money is out) − 1', note: 'Delaying the call shortens the denominator.' },
    ],
  },

  {
    id: 'nav-facility',
    term: 'NAV facility',
    aliases: ['NAV facility', 'NAV loan', 'NAV lending', 'net asset value facility'],
    chapter: 'loans-and-lending',
    level: 'Advanced',
    short: 'A loan to a private fund secured on the value of its portfolio of investments (its net asset value), usually later in the fund\'s life.',
    body: 'Once a fund has called most of its commitments, there is little left to secure a [[subscription-line|subscription line]]. A NAV facility lends against the portfolio itself, typically at a low loan-to-value (often around 10–30%), with repayment from future exits.\n\nUses include supporting portfolio companies, making add-on investments, and sometimes returning cash to investors early, which is controversial because it adds leverage to the fund. Lenders rely on a diversified portfolio and conservative valuations.',
    example: {
      intro: 'A fund\'s portfolio is valued at $1bn. It borrows $200m.',
      steps: [
        'LTV = $200m ÷ $1bn = **20%**.',
        'Portfolio values fall 20% to $800m: LTV rises to **25%**, hitting a cash sweep level, so exit proceeds must repay the loan first.',
        'A further fall to about $570m would take LTV to 35%, an event of default in this example.',
      ],
    },
    visual: {
      kind: 'calc',
      caption: 'Example tests: cash sweep at 25% LTV, default at 35%.',
      inputs: [
        { id: 'nav', label: 'Portfolio value (NAV)', min: 300, max: 1500, step: 10, value: 1000, unit: 'm' },
        { id: 'loan', label: 'Loan', min: 0, max: 400, step: 10, value: 200, unit: 'm' },
      ],
      draw(v, F) {
        const ltv = v.loan / v.nav;
        return { stats: [{ label: 'LTV', value: F.pct(ltv, 1), key: true }], note: ltv >= 0.35 ? 'Default level reached.' : ltv >= 0.25 ? 'Cash sweep: exit proceeds repay the loan first.' : 'Within limits.' };
      },
    },
    uses: [
      'Supporting existing portfolio companies (follow-on investments, refinancing).',
      'Funding add-on acquisitions late in the fund\'s life.',
      'Returning capital to investors before exits (the most debated use).',
    ],
    lender: [
      'Portfolio diversification: number of companies, sectors, largest positions.',
      'Valuation quality and how often it is checked.',
      'Exit pipeline and expected timing of repayment.',
      'Structural position: lending at fund level, structurally behind each company\'s own debt.',
    ],
    covenants: [
      ['Maximum LTV', 'Loan ÷ portfolio NAV', 'e.g. sweep at 20–25%, default at 30–40%'],
      ['Concentration and diversity', 'Minimum number of assets; maximum single-asset share', 'e.g. at least 5–8 assets'],
      ['Valuation reporting', 'Quarterly NAV; lender may require independent valuations', 'Quarterly'],
    ],
    protections: [
      ['Cash sweep', 'Exit proceeds repay the loan, more so as LTV rises.'],
      ['Security over holding vehicles and accounts', 'Shares of the companies holding the investments and the fund\'s distribution accounts.'],
      ['Low starting LTV', 'Leaves a large cushion for valuation falls.'],
    ],
    hear: ['"NAV loans are filling the gap while exits are slow."', '"LTV is 15% with a sweep stepping up at 20%."'],
    mixup: { title: 'NAV facility vs portfolio company debt', text: 'Each portfolio company has its own loans, secured on its own business. A NAV facility sits above them all at the fund level, repaid only from what is left after each company\'s lenders.' },
    deeper: 'Because the fund\'s equity in each company is already leveraged by that company\'s own debt, a NAV loan is a second layer of leverage. Lenders stress how a fall in company values flows through to the fund\'s equity stakes.',
    related: ['subscription-line', 'private-equity', 'ltv', 'holdco-pik'],
    maths: [{ title: 'LTV', expr: 'LTV = Loan ÷ NAV\nNAV fall to reach a trigger = 1 − LTV now ÷ Trigger LTV' }],
  },

  {
    id: 'holdco-pik',
    term: 'Holdco PIK loan',
    aliases: ['holdco PIK', 'PIK', 'payment in kind', 'PIK toggle', 'holdco loan', 'structural subordination'],
    chapter: 'loans-and-lending',
    level: 'Advanced',
    short: 'A loan to a holding company above the operating group, whose interest is added to the debt ("paid in kind") instead of paid in cash. It ranks behind all the operating companies\' debt.',
    body: 'Owners use holdco PIK loans to raise extra money, for example to pay a dividend or fund an acquisition, without adding cash interest that the operating companies must pay, and without breaking their lenders\' [[covenant|covenants]]. The lender is paid when the company is sold or refinanced.\n\nThe risk is high: the holdco owns only shares in the operating group, so its lenders are paid only after **all** operating-company creditors (**structural subordination**). And because interest compounds, the debt grows quickly. Interest rates are correspondingly high, typically in the double digits.',
    example: {
      intro: 'A holding company borrows $100m at 12% PIK for five years.',
      steps: [
        'Each year the interest is added to the debt: $100m → $112m → $125.4m → $140.5m → $157.4m → **$176.2m**.',
        'Nothing is paid in cash until year 5.',
        'If the group\'s equity value at exit is below $176.2m (after all operating debt is repaid), the PIK lender loses money.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'p', label: 'Amount borrowed', min: 25, max: 500, step: 25, value: 100, unit: 'm' },
        { id: 'r', label: 'PIK rate', min: 6, max: 18, step: 0.5, value: 12, unit: 'pct' },
        { id: 'n', label: 'Years', min: 1, max: 8, step: 1, value: 5, unit: 'years' },
      ],
      draw(v, F) {
        const pts = [];
        for (let t = 0; t <= v.n; t++) pts.push([t, v.p * Math.pow(1 + v.r / 100, t)]);
        return {
          stats: [{ label: 'Owed at the end', value: '$' + pts[v.n][1].toFixed(1) + 'm', key: true }, { label: 'Interest rolled up', value: '$' + (pts[v.n][1] - v.p).toFixed(1) + 'm' }],
          line: { height: 200, directLabels: false, series: [{ name: 'Amount owed', points: pts, tone: 'ink' }], x: { min: 0, max: v.n, format: (x) => 'Y' + x, tipFormat: (x) => 'Year ' + x, label: 'Years' }, y: { min: 0, format: (x) => '$' + x.toFixed(0) + 'm' }, tipFormat: (x) => '$' + x.toFixed(1) + 'm', aria: 'Debt growing with PIK interest' },
        };
      },
    },
    uses: [
      'Funding a dividend to the owners without adding cash interest at the operating level.',
      'Adding leverage for an acquisition when the operating group\'s debt capacity is used up.',
      'Bridging to an exit when the owner expects a sale or IPO.',
    ],
    lender: [
      'The equity cushion: value of the group minus all operating debt, compared with the growing PIK balance.',
      'The sponsor and exit plan: PIK lenders are paid at the exit.',
      'Restrictions in the operating group\'s debt on paying money up to the holdco.',
    ],
    covenants: [
      ['Incurrence tests', 'Limits on more debt at holdco and sometimes opco', 'Ratio-based'],
      ['Change of control and exit', 'Repayment (often with a premium) at a sale or IPO', 'Premium in early years'],
    ],
    protections: [
      ['Share pledge', 'Over the holdco\'s shares in the operating group: the main security.'],
      ['High rate and call premiums', 'Compensate for subordination and time to repayment.'],
      ['PIK toggle', 'Some loans let the borrower choose cash or PIK interest each period, usually at a higher rate for PIK.'],
    ],
    hear: ['"They put a holdco PIK above the senior to fund the dividend."', '"The PIK is structurally subordinated to everything at opco."'],
    mixup: { title: 'Structural vs contractual subordination', text: 'Contractual subordination is written into an agreement. Structural subordination comes from where the debt sits: a holdco lender only owns claims on shares, so every creditor of the operating companies is paid first. See [[seniority]].' },
    deeper: 'Ratings agencies and lenders look at "total leverage" including holdco PIK, even though it pays no cash, because it still has to be repaid at exit.',
    related: ['seniority', 'leveraged-finance', 'private-credit', 'lbo'],
    maths: [{ title: 'PIK compounding', expr: 'Owed after n years = Amount × (1 + PIK rate)^n' }],
  }
);
