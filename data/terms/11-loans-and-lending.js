/* Chapter 11: Loans and lending. Standard market practice only; no bank's internal procedures. */
LIB.terms.push(
  {
    id: 'revolving-credit-facility',
    term: 'Revolving credit facility (RCF)',
    aliases: ['revolving credit facility', 'RCF', 'revolver', 'credit line', 'line of credit', 'undrawn', 'drawn'],
    chapter: 'loans-and-lending',
    level: 'Beginner',
    short: 'A flexible credit line a company can draw, repay and draw again, up to a limit, for a set number of years.',
    body: 'Think of it as a corporate credit card with a much bigger limit and better terms. The company pays interest only on what it has **drawn**, plus a smaller **commitment fee** on the **undrawn** part, because the banks must keep that money available.\n\nCompanies use revolvers to cover swings in [[working-capital|working capital]] and as an emergency backstop: rating agencies and investors like to see a large undrawn RCF. For banks, the undrawn part is still a risk, because companies tend to draw just before trouble (see [[exposure-at-default|EAD]]).',
    example: {
      intro: 'A company has a $100m RCF at SOFR + 1.50%, with a commitment fee of 35% of the margin on undrawn amounts. It draws $30m for a 90-day quarter; SOFR is 4.30%.',
      steps: [
        'Interest on the drawn $30m: (4.30% + 1.50%) × $30m × 90/360 = **$435,000**.',
        'Commitment fee: 35% × 1.50% = 0.525% on the undrawn $70m × 90/360 = **$91,875**.',
        'Total cost for the quarter: $526,875. Next quarter it can repay the $30m and owe only the commitment fee.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'lim', label: 'Facility limit', min: 10, max: 500, step: 10, value: 100, unit: 'm' },
        { id: 'dr', label: 'Amount drawn', min: 0, max: 500, step: 5, value: 30, unit: 'm' },
        { id: 'm', label: 'Margin', min: 50, max: 400, step: 25, value: 150, unit: 'bp' },
        { id: 'cf', label: 'Commitment fee (share of margin)', min: 0, max: 50, step: 5, value: 35, fmt: (x) => x + '%' },
      ],
      draw(v, F) {
        const dr = Math.min(v.dr, v.lim), int = dr * 1e6 * (4.3 + v.m / 100) / 100 * 0.25, fee = (v.lim - dr) * 1e6 * v.m / 1e4 * v.cf / 100 * 0.25;
        return {
          stats: [{ label: 'Interest this quarter', value: F.money(int) }, { label: 'Commitment fee', value: F.money(fee) }, { label: 'Total cost', value: F.money(int + fee), key: true }],
          split: { parts: [{ label: 'Drawn', value: dr, tone: 'ink' }, { label: 'Undrawn', value: v.lim - dr, tone: 'fill' }], format: (x) => '$' + x + 'm' },
          note: 'SOFR assumed at 4.30%; a 90-day quarter, Actual/360.',
        };
      },
    },
    hear: ['"The revolver is fully undrawn: it\'s a liquidity backstop."', '"They drew the RCF in full at the start of the crisis."'],
    mixup: {
      title: 'Revolver vs term loan',
      text: 'A revolver can be drawn and repaid again and again. A [[term-loan|term loan]] is drawn once; repaid amounts can\'t be borrowed again.',
    },
    deeper: 'Many revolvers carry a "springing" covenant: a [[covenant]] that applies only when the facility is drawn above a certain level, for example 40%. Some also charge a **utilisation fee** when usage is high.',
    related: ['term-loan', 'loan-fees', 'working-capital', 'exposure-at-default'],
  },

  {
    id: 'term-loan',
    term: 'Term loan',
    aliases: ['term loan', 'term loans', 'TLA', 'TLB', 'term loan A', 'term loan B', 'bullet', 'balloon', 'leveraged loan'],
    chapter: 'loans-and-lending',
    level: 'Beginner',
    short: 'A loan of a fixed amount, drawn at the start, and repaid on an agreed schedule or all at the end.',
    body: 'Companies use term loans for long-term needs: buying another company, building a factory, refinancing older debt. Once repaid, the money can\'t be borrowed again (unlike a [[revolving-credit-facility|revolver]]).\n\nIn leveraged finance there are two main kinds. **Term loan A** is held by banks and [[amortisation|amortises]] steadily. **Term loan B** is sold to institutional investors (largely [[clo|CLOs]]), repays only about 1% a year and the rest at maturity, and usually pays a higher margin.',
    example: {
      intro: 'A $50m, 5-year term loan A repays 10% of the original amount each year, with the rest at maturity.',
      steps: [
        'Repayments: $5m at the end of each year for years 1 to 4.',
        'Final payment in year 5: $5m + the remaining "balloon" of $25m = **$30m**.',
        'A 7-year term loan B of the same size would repay $0.5m a year and **$46.5m** at maturity.',
      ],
    },
    visual: {
      kind: 'compare',
      columns: ['', 'Term loan A', 'Term loan B', 'High-yield bond'],
      rows: [
        ['Who lends', 'Banks', 'Institutional investors, largely [[clo|CLOs]]', 'Bond investors and funds'],
        ['Repayment', 'Steady [[amortisation]]', 'About 1% a year, rest at maturity', 'All at maturity'],
        ['Interest', 'Floating: SOFR + [[margin]]', 'Floating, higher margin', 'Usually fixed'],
        ['Typical length', '5 years', '7 years', '7–8 years'],
        ['Covenants', 'Financial maintenance tests', 'Often "covenant-lite"', 'Incurrence tests only'],
        ['Early repayment', 'Usually free', 'Usually free after a short period', 'Costly (call protection)'],
      ],
    },
    hear: ['"The TLB is being syndicated to institutional investors."', '"It\'s a five-year term loan with a 60% balloon."'],
    mixup: {
      title: 'Term loan vs bond',
      text: 'Both are long-term debt. A term loan is usually floating-rate, can be repaid early without penalty, and is documented in a private loan agreement. A [[bond]] usually pays a fixed rate, is sold to many investors, and charges a premium to repay early.',
    },
    deeper: 'Term loans are often part of a package: a term loan for the acquisition, plus a revolver for day-to-day needs, all under one facility agreement and sharing the same [[security-collateral|security]].',
    related: ['revolving-credit-facility', 'amortisation', 'syndication', 'leveraged-finance'],
  },

  {
    id: 'syndication',
    term: 'Syndication (syndicated loan)',
    aliases: ['syndication', 'syndicated loan', 'syndicated loans', 'syndicate', 'arranger', 'lead arranger', 'MLA', 'bookrunner', 'hold', 'ticket', 'flex'],
    chapter: 'loans-and-lending',
    level: 'Beginner',
    short: 'When a group of lenders (a syndicate) shares one large loan, so no single bank takes all the risk.',
    body: 'A company wanting a $1bn loan usually doesn\'t want to negotiate with 15 banks. Instead it hires one or a few **arrangers**. They agree the terms, often promise to provide the whole amount (**underwriting**), then sell pieces ("tickets") to other banks and investors. Everyone lends under one shared agreement, and a [[facility-agent|facility agent]] handles the admin.\n\nThe arranger earns fees for the work and the risk, and keeps a slice (its **final hold**). If investors want more than is available, allocations are scaled back; if demand is weak, the arranger may keep more than planned, or the terms may be sweetened under pre-agreed **flex** rights.',
    example: {
      intro: 'A bank underwrites a $1bn loan and wants to keep $150m.',
      steps: [
        'It sells $850m: five banks take $100m each and seven take $50m each.',
        'Final hold: **$150m**. The bank earned arranging fees on the full $1bn while keeping 15% of the risk.',
        'If only $600m of orders had come in, it would be left holding **$400m**, a "hung" deal.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'size', label: 'Loan size', min: 100, max: 2000, step: 50, value: 1000, unit: 'm' },
        { id: 'hold', label: 'Amount the arranger wants to keep', min: 0, max: 500, step: 25, value: 150, unit: 'm' },
        { id: 'orders', label: 'Orders from other lenders', min: 0, max: 3000, step: 50, value: 850, unit: 'm' },
      ],
      draw(v, F) {
        const sell = Math.max(0, v.size - v.hold), placed = Math.min(sell, v.orders), final = v.size - placed;
        return {
          stats: [{ label: 'Arranger\'s final hold', value: '$' + final + 'm', key: true }, { label: 'Others get of what they asked for', value: v.orders > 0 ? F.pct(placed / v.orders, 0) : 'n/a' }],
          split: { parts: [{ label: 'Kept by arranger', value: final, tone: 'red' }, { label: 'Sold to the syndicate', value: placed, tone: 'ink' }], format: (x) => '$' + x + 'm' },
          note: v.orders > sell ? 'Oversubscribed: allocations are scaled back (or the margin could be cut).' : v.orders < sell ? 'Undersubscribed: the arranger holds more than it wanted.' : 'Exactly covered.',
        };
      },
    },
    hear: ['"We\'re lead arranger and bookrunner on the facility."', '"The deal was twice oversubscribed, so tickets were scaled back."'],
    mixup: {
      title: 'Underwritten vs best efforts',
      text: 'In an underwritten deal, the arranger guarantees the full amount and takes the risk of not selling it. In a "best efforts" deal, it only promises to try; if demand is short, the loan is smaller.',
    },
    deeper: 'Syndication is the loan-market cousin of [[bookbuilding]]. The arrangers prepare an **information memorandum** for potential lenders, who must be cleared for inside information first if the borrower is listed (see [[wall-crossing|wall-crossing]]). Once a loan is syndicated, lenders can usually sell their pieces to others in the secondary loan market.',
    related: ['facility-agent', 'underwriting', 'term-loan', 'loan-fees'],
  },

  {
    id: 'facility-agent',
    term: 'Facility agent',
    aliases: ['facility agent', 'agent', 'agent bank', 'administrative agent', 'security agent'],
    chapter: 'loans-and-lending',
    level: 'Beginner',
    short: 'The bank that administers a syndicated loan for all the lenders: it collects and passes on payments, sends notices and coordinates votes.',
    body: 'With 15 lenders, the borrower deals with one point of contact. The agent receives the borrower\'s payments and pays each lender its share, passes on financial reports and requests, works out interest rates for each period, and counts lender votes on changes to the agreement.\n\nThe role is **mechanical**: the agent doesn\'t advise the lenders or make credit decisions for them. A separate **security agent** (or trustee) usually holds the [[security-collateral|collateral]] on behalf of all lenders. The agent is paid a fixed yearly agency fee.',
    example: {
      intro: 'A $1bn syndicated loan. Your bank holds $100m. The borrower pays $15m of interest for the quarter.',
      steps: [
        'The borrower pays $15m to the agent, not to each bank.',
        'The agent pays your bank its share: $100m ÷ $1bn × $15m = **$1.5m**.',
        'The borrower asks for a change to a [[covenant]]. It needs "majority lenders" (often 66⅔%). Lenders holding 70% vote yes, so it passes.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'mine', label: 'Your bank\'s share of the $1bn loan', min: 10, max: 500, step: 10, value: 100, unit: 'm' },
        { id: 'pay', label: 'Interest paid by the borrower', min: 1, max: 50, step: 0.5, value: 15, unit: 'm', dp: 1 },
        { id: 'yes', label: 'Lenders voting yes on a change', min: 0, max: 100, step: 1, value: 70, fmt: (x) => x + '%' },
      ],
      draw(v, F) {
        return {
          stats: [{ label: 'Your bank receives', value: F.money(v.mine / 1000 * v.pay * 1e6), key: true }, { label: 'Your voting weight', value: F.pct(v.mine / 1000) }],
          note: v.yes >= 66.67 ? 'Majority lenders (66⅔%) reached: the change passes.' : 'Short of the 66⅔% majority: the change fails.',
        };
      },
    },
    hear: ['"Send it to the agent and they\'ll circulate it to the lenders."', '"We need majority lender consent for the waiver."'],
    mixup: {
      title: 'Agent vs arranger',
      text: 'The arranger structures and sells the loan, then its main job is done. The agent administers it for its whole life. Often the same bank does both, but the roles are separate and paid separately.',
    },
    deeper: 'Some changes need everyone\'s consent ("all lender" matters), typically anything that cuts what lenders are paid or when: the margin, the amount, the maturity, or releasing the security. Others need only majority lenders. Getting all lenders to agree can be hard, so these thresholds matter in a [[restructuring]].',
    related: ['syndication', 'covenant', 'security-collateral', 'loan-fees'],
  },

  {
    id: 'margin',
    term: 'Margin (loan margin)',
    aliases: ['margin', 'loan margin', 'applicable margin', 'margin ratchet', 'margin grid', 'pricing grid', 'all-in rate'],
    chapter: 'loans-and-lending',
    level: 'Beginner',
    short: 'The extra interest a lender charges above the benchmark rate on a floating-rate loan. It pays the lender for credit risk, the capital it must hold and its costs.',
    body: 'A loan at "SOFR + 2.25%" has a margin of 2.25% (225 [[basis-point|bp]]). The benchmark ([[sofr|SOFR]], [[estr|€STR]], EURIBOR) moves with the market; the margin stays fixed unless the agreement says otherwise. **All-in rate = benchmark + margin.**\n\nRiskier borrowers pay higher margins. Many loans include a **margin ratchet** (or grid): the margin steps down as the borrower\'s [[leverage-ratio|leverage]] falls, and back up if it rises, so pricing follows the risk.',
    example: {
      intro: 'A $50m loan has a margin grid: 2.75% above 3.5x leverage, 2.50% from 3.0x to 3.5x, 2.25% from 2.0x to 3.0x, and 2.00% below 2.0x.',
      steps: [
        'At 2.4x leverage, the margin is **2.25%**.',
        'The company pays down debt and its leverage falls to 1.8x: the margin drops to **2.00%**.',
        'Saving: 0.25% × $50m = **$125,000 a year**.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'lev', label: 'Net leverage (debt ÷ EBITDA)', min: 1, max: 5, step: 0.1, value: 2.4, unit: 'x' },
        { id: 'amt', label: 'Loan amount', min: 10, max: 500, step: 10, value: 50, unit: 'm' },
      ],
      draw(v, F) {
        const m = v.lev >= 3.5 ? 2.75 : v.lev >= 3 ? 2.5 : v.lev >= 2 ? 2.25 : 2;
        return {
          stats: [{ label: 'Margin from the grid', value: m.toFixed(2) + '%', key: true }, { label: 'Margin cost per year', value: F.money(v.amt * 1e6 * m / 100) }, { label: 'All-in rate (SOFR 4.30%)', value: (4.3 + m).toFixed(2) + '%' }],
        };
      },
    },
    hear: ['"It\'s priced at SOFR plus 225 with a ratchet."', '"Margins have tightened 25 bps since the summer."'],
    mixup: {
      title: 'Margin vs spread vs interest rate',
      text: 'The margin is the fixed add-on over the benchmark on a loan. A bond\'s [[spread|credit spread]] plays the same role over government yields. The interest rate is the total of benchmark and margin.',
    },
    deeper: 'Margins are only part of a lender\'s return: [[loan-fees|fees]] matter too. In leveraged loans, lenders also quote **OID** (original issue discount): lending $99 for every $100 the borrower must repay, an upfront fee in disguise.',
    related: ['sofr', 'loan-fees', 'leverage-ratio', 'spread'],
  },

  {
    id: 'loan-fees',
    term: 'Loan fees',
    aliases: ['loan fees', 'fees', 'upfront fee', 'arrangement fee', 'commitment fee', 'agency fee', 'ticking fee', 'prepayment fee', 'OID', 'original issue discount'],
    chapter: 'loans-and-lending',
    level: 'Beginner',
    short: 'The one-off and ongoing charges on a loan on top of interest: arrangement (upfront), commitment, agency and sometimes prepayment fees.',
    body: 'The main ones: an **arrangement or upfront fee**, a percentage of the loan paid at signing to the arrangers and lenders; a **commitment fee** on undrawn amounts, often a share of the [[margin]]; an **agency fee**, a fixed yearly amount for the [[facility-agent|agent]]; sometimes a **prepayment fee** for repaying early.\n\nTo compare loans fairly, lenders spread the upfront fee over the expected life of the loan and add it to the margin, giving an **all-in** return.',
    example: {
      intro: 'A $100m, 5-year loan at SOFR + 2.00%, with a 1.00% upfront fee and a $50,000 yearly agency fee.',
      steps: [
        'Upfront fee: 1.00% × $100m = **$1m** at signing.',
        'Spread over 5 years: about 0.20% a year (ignoring discounting).',
        'All-in for the lenders ≈ SOFR + **2.20%**. The agency fee goes to the agent alone.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'm', label: 'Margin', min: 100, max: 500, step: 25, value: 200, unit: 'bp' },
        { id: 'f', label: 'Upfront fee', min: 0, max: 3, step: 0.125, value: 1, unit: 'pct', dp: 3 },
        { id: 'n', label: 'Expected life of the loan', min: 1, max: 7, step: 1, value: 5, unit: 'years' },
      ],
      draw(v) {
        const add = v.f / v.n * 100;
        return { stats: [{ label: 'Fee spread per year', value: add.toFixed(0) + ' bp' }, { label: 'All-in margin', value: (v.m + add).toFixed(0) + ' bp', key: true }], note: 'A shorter life makes the same fee worth more per year.' };
      },
    },
    hear: ['"Fees are 100 bps upfront on the term loan."', '"All-in, the deal pays about SOFR plus 260."'],
    mixup: {
      title: 'Upfront fee vs OID',
      text: 'An upfront fee is paid by the borrower to the lenders. OID (original issue discount) has the same effect but works differently: the lender pays out less than the face amount (for example $99 for $100 of loan). Investors compare both in the same "all-in yield" terms.',
    },
    deeper: 'Fee letters are usually kept separate from the main loan agreement and confidential, because arrangers\' fees differ from what other lenders receive. A **ticking fee** compensates lenders for committed money that isn\'t yet drawn, common when a loan is signed long before an acquisition closes.',
    related: ['margin', 'revolving-credit-facility', 'syndication', 'facility-agent'],
  },

  {
    id: 'covenant',
    term: 'Covenant',
    aliases: ['covenant', 'covenants', 'financial covenant', 'maintenance covenant', 'incurrence covenant', 'covenant breach'],
    chapter: 'loans-and-lending',
    level: 'Beginner',
    short: 'A promise a borrower makes in a loan or bond agreement: things it must do, things it must not do, or financial tests it must pass.',
    body: 'There are three families. **Positive** covenants: things the borrower must do (send accounts on time, keep insurance). **Negative** covenants: things it must not do without permission (borrow more, sell key assets, pledge assets to others). **Financial** covenants: tests such as maximum [[leverage-ratio|leverage]] or minimum interest cover.\n\nBank loans usually have **maintenance** covenants, tested every quarter. Bonds and "covenant-lite" loans use **incurrence** covenants, tested only when the borrower wants to do something, such as take on new debt. Breaking a covenant is an **event of default**: lenders can demand repayment, but in practice they usually agree a **waiver** in exchange for a fee or better terms.',
    example: {
      intro: 'A loan has a maximum net leverage covenant of 3.5x. The company has $30m of net debt and $10m of EBITDA.',
      steps: [
        'Leverage = $30m ÷ $10m = **3.0x**: compliant.',
        'EBITDA could fall to $30m ÷ 3.5 = $8.57m before breaching: **14% headroom**.',
        'If EBITDA drops to $8m, leverage is 3.75x: a breach. The company asks lenders for a waiver.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'nd', label: 'Net debt', min: 5, max: 60, step: 1, value: 30, unit: 'm' },
        { id: 'e', label: 'EBITDA (last 12 months)', min: 3, max: 20, step: 0.25, value: 10, unit: 'm', dp: 2 },
        { id: 'cov', label: 'Covenant: maximum leverage', min: 2, max: 6, step: 0.25, value: 3.5, unit: 'x', dp: 2 },
      ],
      draw(v, F) {
        const lev = v.nd / v.e, minE = v.nd / v.cov, head = 1 - minE / v.e;
        return {
          stats: [{ label: 'Leverage', value: lev.toFixed(2) + 'x' }, { label: 'EBITDA can fall by', value: head > 0 ? F.pct(head) : '0%', key: true, note: 'before a breach' }],
          note: lev <= v.cov ? 'Compliant.' : 'Breach: an event of default unless the lenders agree a waiver.',
        };
      },
    },
    hear: ['"Covenant headroom is tight: under 15%."', '"They\'re asking for a covenant holiday for two quarters."'],
    mixup: {
      title: 'Maintenance vs incurrence',
      text: 'A maintenance covenant must be passed every test date, so a bad quarter alone can trigger a breach. An incurrence covenant is only checked when the borrower takes an action, like raising new debt, so a falling EBITDA by itself is not a breach.',
    },
    deeper: 'Definitions matter as much as the numbers: what counts as EBITDA (which add-backs are allowed), what counts as debt, and whether the company can fix a breach by injecting equity (an "equity cure"). Lenders also rely on a **negative pledge**: a promise not to give other lenders security over the company\'s assets.\n\nThe full toolkit, one page each: [[covenant-headroom|headroom and step-downs]], [[interest-cover-covenant|interest cover]], [[ltv-covenant|value maintenance]], [[minimum-liquidity-covenant|minimum liquidity]], [[negative-pledge|negative pledge]], [[debt-baskets|debt baskets]], [[restricted-payments|restricted payments]], [[cash-sweep|cash sweeps]], [[change-of-control|change of control]], [[event-of-default|events of default]], [[equity-cure|equity cures]] and [[covenant-lite|covenant-lite]].',
    related: ['covenant-headroom', 'interest-cover-covenant', 'ltv-covenant', 'negative-pledge', 'debt-baskets', 'restricted-payments', 'equity-cure', 'event-of-default', 'covenant-lite', 'leverage-ratio'],
  },

  {
    id: 'security-collateral',
    term: 'Security (collateral)',
    aliases: ['security', 'collateral', 'secured', 'unsecured', 'secured loan', 'pledge', 'lien', 'mortgage', 'guarantor'],
    chapter: 'loans-and-lending',
    level: 'Beginner',
    short: 'Assets a borrower pledges to a lender, which the lender can take and sell if the borrower doesn\'t repay.',
    body: 'Security gives a lender a claim on specific assets ahead of other creditors. Common forms: a **mortgage** over property, an aircraft or a ship; a **pledge** of shares or bank accounts; an **assignment** of the borrower\'s receivables or contracts; a **floating charge** over everything a company owns. **Guarantees** from other group companies add more assets to the pool.\n\nSecurity lowers the lender\'s [[loss-given-default|loss given default]], so secured loans are cheaper. It must be properly set up and registered ("perfected") to work in a bankruptcy, which is why lawyers spend much of a deal on it.',
    example: {
      intro: 'A $40m loan is secured on an aircraft worth $50m. The borrower defaults and the aircraft is sold for $44m, with $2m of costs.',
      steps: [
        'Net proceeds: $44m − $2m = **$42m**.',
        'The secured lender takes what it\'s owed first: **$40m**, a full recovery.',
        'The remaining $2m goes to other creditors. An unsecured lender would have had to share in whatever was left.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'loan', label: 'Loan', min: 10, max: 80, step: 1, value: 40, unit: 'm' },
        { id: 'val', label: 'Collateral sold for', min: 0, max: 100, step: 1, value: 44, unit: 'm' },
        { id: 'cost', label: 'Costs of enforcement and sale', min: 0, max: 10, step: 0.5, value: 2, unit: 'm', dp: 1 },
      ],
      draw(v, F) {
        const net = Math.max(0, v.val - v.cost), rec = Math.min(v.loan, net);
        return {
          stats: [{ label: 'Secured lender recovers', value: '$' + rec.toFixed(1) + 'm' }, { label: 'Recovery rate', value: F.pct(rec / v.loan, 0), key: true }, { label: 'Left over for others', value: '$' + Math.max(0, net - v.loan).toFixed(1) + 'm' }],
          split: { parts: [{ label: 'Recovered', value: rec, tone: 'ink' }, { label: 'Lost', value: v.loan - rec, tone: 'red' }], format: (x) => '$' + x.toFixed(1) + 'm' },
        };
      },
    },
    hear: ['"It\'s senior secured with a first-ranking pledge over the shares."', '"Security is held by the security agent for all lenders."'],
    mixup: {
      title: 'Security (collateral) vs securities',
      text: '"Security" in lending means collateral. "Securities" means tradable financial instruments like shares and bonds. And "securitisation" is something else again: turning loans into bonds ([[securitisation]]).',
    },
    deeper: 'How much a lender will advance against collateral is set by [[ltv|LTV]] limits, [[advance-rate|advance rates]] or [[haircut|haircuts]]. In some countries, security over certain assets (such as aircraft engines) is governed by international treaties that make it easier to enforce across borders.',
    related: ['ltv', 'loss-given-default', 'seniority', 'haircut'],
  }
);
