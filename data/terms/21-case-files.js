/* Chapter 21: Case files. Real public events, told through the concepts in the library.
   Only institutions whose names define the event are named; figures are rounded public figures. */
LIB.terms.push(
  {
    id: 'gfc-2008',
    term: 'The 2008 financial crisis',
    aliases: ['2008 financial crisis', 'global financial crisis', 'GFC', 'financial crisis', 'credit crunch', 'Lehman Brothers', 'TARP', 'CDO'],
    chapter: 'case-files',
    level: 'Intermediate',
    short: 'The worst financial crisis since the 1930s: losses on US mortgages spread through securities, short-term funding markets and derivatives until major institutions failed or were rescued, and the world economy fell into recession.',
    body: 'It began with US home loans made to borrowers who couldn\'t afford them ([[subprime]]), packaged into [[rmbs|mortgage securities]] and then into more complex securities (CDOs) with generous [[credit-rating|ratings]]. When house prices fell, losses landed in unexpected places: banks and funds that had bought the securities, often with heavy [[leverage-ratio|leverage]] and very short-term funding ([[repo]]).\n\nFunding markets froze, firms couldn\'t roll over their borrowing ([[liquidity-risk|liquidity risk]]), and nobody knew who was exposed to whom through derivatives ([[counterparty-risk|counterparty risk]]). Lehman Brothers\' bankruptcy in September 2008 turned stress into panic. Governments and central banks responded with rescues, guarantees, rate cuts and [[qe|QE]]; the reforms that followed ([[basel-iii|Basel III]], [[dodd-frank|Dodd-Frank]], central [[clearing]], risk retention) shaped banking as it is today.',
    example: {
      intro: 'How a "AAA" security built from mortgage bonds could lose everything (simplified).',
      steps: [
        'A pool of subprime mortgages loses 20% of its value. Its BBB tranche sat between 4% and 6% of losses, so it is **wiped out**.',
        'A CDO was built from 100 such BBB tranches, from many different pools. Its "AAA" tranche was protected by the first 30% of losses on those tranches.',
        'The assumption was that the pools would not all go bad together. But they all suffered the same housing crash: most of the BBB tranches were wiped out, and so was the CDO\'s AAA tranche.',
        'The lesson: [[correlation]] had been badly underestimated.',
      ],
    },
    visual: {
      kind: 'timeline',
      events: [
        { when: '2006', title: 'US house prices peak', text: 'After years of easy lending, prices start to fall; [[subprime]] borrowers begin to default.' },
        { when: 'August 2007', title: 'Funding markets seize', text: 'A large bank freezes funds exposed to US subprime; banks stop lending to each other; interbank rates jump. See [[liquidity-risk|liquidity risk]].' },
        { when: 'March 2008', title: 'An investment bank is rescued', text: 'A large US investment bank, unable to fund itself, is taken over in a deal backed by the Federal Reserve.' },
        { when: '7 September 2008', title: 'Mortgage giants taken over', text: 'Fannie Mae and Freddie Mac are placed under government control.' },
        { when: '15 September 2008', title: 'Lehman Brothers fails', text: 'The bankruptcy of a major dealer spreads panic through [[repo]], derivatives and money markets.', hl: true },
        { when: '16 September 2008', title: 'A giant insurer is rescued', text: 'The US government rescues an insurer that had sold huge amounts of [[cds|CDS]] protection.' },
        { when: 'October 2008', title: 'Rescues and rate cuts', text: 'The US approves a $700bn rescue fund; central banks cut rates together; governments guarantee bank debts.' },
        { when: 'November 2008', title: 'QE begins', text: 'The Federal Reserve announces large-scale bond purchases. See [[qe|QE]].' },
        { when: '2009–2010', title: 'Stress tests and reform', text: 'US bank [[stress-test|stress tests]] restore confidence; [[dodd-frank|Dodd-Frank]] and [[basel-iii|Basel III]] follow.' },
      ],
    },
    hear: ['"It\'s not 2008: banks have far more capital and liquidity now."', '"Post-crisis, every securitisation needs risk retention."'],
    mixup: {
      title: 'Securitisation caused the crisis?',
      text: 'Securitisation itself wasn\'t the cause: poor lending, misaligned incentives (originators selling all the risk), over-generous ratings, excessive leverage and fragile short-term funding were. Many types of securitised loans (credit cards, auto loans) performed reasonably through the crisis.',
    },
    deeper: 'Concepts that broke: [[correlation]] (pools assumed independent), [[credit-rating|ratings]], [[leverage-ratio|leverage]], [[repo]] and other short-term funding, [[counterparty-risk|counterparty risk]] in OTC derivatives, and [[liquidity-risk|liquidity]]. Each became the target of a reform.',
    related: ['subprime', 'rmbs', 'securitisation', 'dodd-frank', 'basel-iii'],
  },

  {
    id: 'subprime',
    term: 'Subprime mortgages',
    aliases: ['subprime', 'subprime mortgage', 'subprime crisis', 'teaser rate', 'adjustable-rate mortgage', 'ARM', 'negative equity', '2/28'],
    chapter: 'case-files',
    level: 'Beginner',
    short: 'Home loans made to borrowers with weak credit histories. A wave of them in the US in the mid-2000s, often with low starting rates that later jumped, triggered the 2008 crisis.',
    body: 'Many subprime loans had a low **teaser rate** for the first two years, then reset to a much higher floating rate ("2/28" loans). Lenders and borrowers often assumed that rising house prices would let borrowers refinance before the reset. Some loans had little or no check of the borrower\'s income, and high [[ltv|loan-to-value]] ratios.\n\nWhen house prices stopped rising, refinancing became impossible: payments jumped, homes were worth less than the loans (**negative equity**), and defaults soared. Because the loans had been [[securitisation|securitised]] and spread around the world, so were the losses ([[gfc-2008|2008 crisis]]).',
    example: {
      intro: 'A $200,000, 30-year subprime loan at a 7% teaser rate for two years, then resetting to 11%.',
      steps: [
        'Monthly payment at 7%: **$1,330.60**.',
        'After two years, about $195,790 is still owed. At 11% over the remaining 28 years: **$1,882.48** a month, a 41% jump.',
        'If the home was bought with a 95% loan and prices then fall 20%, the loan is about 119% of the home\'s value: the borrower can\'t refinance or sell without a loss.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'p', label: 'Loan amount', min: 100000, max: 500000, step: 10000, value: 200000, unit: 'money' },
        { id: 't', label: 'Teaser rate (first 2 years)', min: 2, max: 10, step: 0.25, value: 7, unit: 'pct', dp: 2 },
        { id: 'r', label: 'Rate after the reset', min: 4, max: 15, step: 0.25, value: 11, unit: 'pct', dp: 2 },
      ],
      draw(v, F) {
        const pmt = (P, r, n) => (r === 0 ? P / n : P * (r / 12) / (1 - Math.pow(1 + r / 12, -n)));
        const p1 = pmt(v.p, v.t / 100, 360);
        let bal = v.p;
        for (let m = 0; m < 24; m++) bal = bal * (1 + v.t / 1200) - p1;
        const p2 = pmt(bal, v.r / 100, 336);
        return { stats: [{ label: 'Payment during the teaser', value: F.money(p1, 2) }, { label: 'Payment after the reset', value: F.money(p2, 2) }, { label: 'Jump in the payment', value: F.pct(p2 / p1 - 1, 0), key: true }] };
      },
    },
    hear: ['"Underwriting standards in the run-up were extremely loose."', '"Payment shock at reset drove the first wave of defaults."'],
    mixup: {
      title: 'Subprime vs non-agency',
      text: 'Subprime refers to the borrower\'s credit quality. "Non-agency" (or private-label) refers to mortgage securities without a government-sponsored guarantee. Most subprime loans were securitised in non-agency deals, but not all non-agency loans were subprime.',
    },
    deeper: 'After the crisis, US rules required lenders to verify a borrower\'s ability to repay, and created a category of safer "qualified mortgages". Subprime lending still exists, but on far stricter terms.',
    related: ['gfc-2008', 'rmbs', 'ltv', 'securitisation'],
  },

  {
    id: 'libor-to-sofr',
    term: 'LIBOR to SOFR',
    aliases: ['LIBOR transition', 'LIBOR to SOFR', 'LIBOR scandal', 'IBOR transition', 'benchmark reform', 'fallback'],
    chapter: 'case-files',
    level: 'Beginner',
    short: 'The decade-long move away from LIBOR, the benchmark rate behind trillions of dollars of contracts, to new rates built from real transactions, such as SOFR.',
    body: '[[libor|LIBOR]] was based on banks\' estimates of their borrowing costs. After 2008, the market it described had largely dried up, and investigations revealed that submissions had been manipulated. Regulators decided it had to end.\n\nReplacing it was a huge task: in the US alone, about $200 trillion of contracts referenced dollar LIBOR. Each market chose a new benchmark ([[sofr|SOFR]] for dollars, [[estr|€STR]] for euros, SONIA for sterling), and old contracts needed "fallback" language to switch over, with a spread adjustment so neither side gained.',
    example: {
      intro: 'A loan priced at 3-month dollar LIBOR + 2.00% switches to SOFR.',
      steps: [
        'LIBOR included bank credit risk; SOFR doesn\'t, so it\'s usually lower.',
        'The standard fallback: Term SOFR + 0.26% (the adjustment for 3-month loans) + 2.00%.',
        'With Term SOFR at 4.30%, the new rate is 4.30% + 0.26% + 2.00% = **6.56%**.',
      ],
    },
    visual: {
      kind: 'timeline',
      events: [
        { when: '1986', title: 'LIBOR is born', text: 'An official daily benchmark for interbank lending rates starts publication in London.' },
        { when: '2008', title: 'The market behind it shrinks', text: 'Banks almost stop lending to each other unsecured; submissions rely more on judgement.' },
        { when: '2012', title: 'Manipulation revealed', text: 'Regulators find that submissions were manipulated; large fines follow.' },
        { when: 'June 2017', title: 'SOFR chosen', text: 'A US working group picks [[sofr|SOFR]] as its preferred replacement for dollar LIBOR.' },
        { when: 'July 2017', title: 'End date signalled', text: 'The UK regulator says it will stop compelling banks to submit to LIBOR after 2021.' },
        { when: 'April 2018', title: 'SOFR published', text: 'The Federal Reserve Bank of New York starts publishing SOFR daily.' },
        { when: '31 December 2021', title: 'Most LIBOR rates end', text: 'Sterling, euro, Swiss franc and yen LIBOR, and two dollar tenors, stop.' },
        { when: '30 June 2023', title: 'Dollar LIBOR ends', text: 'The remaining dollar panel stops; contracts move to SOFR-based fallbacks.', hl: true },
        { when: '30 September 2024', title: 'Last synthetic rates end', text: 'Temporary "synthetic" dollar LIBOR settings for legacy contracts are retired.' },
      ],
    },
    hear: ['"Is that a tough legacy contract?"', '"The fallback spread for 3-month is 26 bps."'],
    mixup: {
      title: 'Fallback vs amendment',
      text: 'A fallback is language already in the contract saying what happens if LIBOR stops. An amendment changes the contract by agreement. Many loans used amendments; most derivatives used a market-wide fallback protocol that parties signed up to.',
    },
    deeper: 'For contracts with no workable fallback, the US passed a law in 2022 that replaced LIBOR with a SOFR-based rate automatically. The lesson for benchmarks: build them on deep, real transactions, and make sure every contract says what happens if they disappear.',
    related: ['libor', 'sofr', 'estr', 'margin'],
  },

  {
    id: 'svb-2023',
    term: 'SVB 2023',
    aliases: ['SVB', 'Silicon Valley Bank', 'SVB collapse', '2023 banking turmoil', 'BTFP'],
    chapter: 'case-files',
    level: 'Intermediate',
    short: 'The collapse of Silicon Valley Bank in March 2023, the fastest bank run in history, caused by interest rate risk on its bond holdings and flighty, mostly uninsured deposits.',
    body: 'SVB served tech start-ups and their investors. In 2020–21, as start-ups raised record amounts, its [[deposits]] roughly tripled. It invested much of the money in long-dated government and mortgage bonds at very low yields. When rates rose sharply in 2022, those bonds lost value ([[duration]]): by the end of 2022, unrealised losses were close to the bank\'s entire equity, though accounting rules didn\'t show most of them in its capital.\n\nMeanwhile, start-ups were burning cash and withdrawing deposits. On 8 March 2023, SVB sold bonds at a loss and announced a plan to raise capital. Depositors, over 90% of them uninsured and closely connected through the same investor networks, rushed to withdraw: $42bn in a single day. Regulators closed the bank on 10 March.',
    example: {
      intro: 'A teaching approximation of the problem.',
      steps: [
        'Bonds held: about $120bn. Average [[duration]]: about 6.',
        'Rates rise about 2 percentage points: loss ≈ 6 × 2% × $120bn = **$14.4bn**.',
        'Shareholders\' equity: about $16bn. Most of the loss was "unrealised", but selling bonds to meet withdrawals would make it real, and a [[bank-run|run]] forces exactly that.',
      ],
    },
    visual: {
      kind: 'calc',
      caption: 'Teaching approximation: loss ≈ duration × rate rise × bonds held.',
      inputs: [
        { id: 'b', label: 'Bonds held', min: 20, max: 200, step: 5, value: 120, fmt: (x) => '$' + x + 'bn' },
        { id: 'd', label: 'Duration', min: 1, max: 10, step: 0.5, value: 6, unit: 'num', dp: 1 },
        { id: 'r', label: 'Rise in interest rates', min: 0, max: 5, step: 0.25, value: 2, unit: 'pct', dp: 2 },
        { id: 'e', label: 'Shareholders\' equity', min: 5, max: 40, step: 1, value: 16, fmt: (x) => '$' + x + 'bn' },
      ],
      draw(v, F) {
        const loss = v.b * v.d * v.r / 100;
        return { stats: [{ label: 'Loss on the bonds', value: '$' + loss.toFixed(1) + 'bn' }, { label: 'Share of equity wiped out', value: F.pct(loss / v.e, 0), key: true }], note: loss >= v.e ? 'If realised, the loss would exceed all the equity: the bank would be insolvent.' : '' };
      },
    },
    hear: ['"It was a classic duration mismatch, accelerated by social media."', '"Uninsured deposit concentration is now a key supervisory metric."'],
    mixup: {
      title: 'Credit losses vs interest rate losses',
      text: 'SVB didn\'t fail because borrowers defaulted. Its bonds were safe government and agency securities. It failed because of [[market-risk|interest rate risk]] combined with [[liquidity-risk|liquidity risk]]: safe assets, bought at the wrong price, funded by money that could leave in a day.',
    },
    deeper: 'Concepts that broke: [[duration]] management, [[deposits]] concentration and [[deposit-insurance|deposit insurance]] limits, and hold-to-maturity accounting that hid losses. On 12 March 2023, US authorities protected all SVB depositors and the Federal Reserve opened a new facility lending against bonds at face value, to stop the run spreading to other banks.',
    related: ['bank-run', 'duration', 'deposit-insurance', 'liquidity-risk'],
  },

  {
    id: 'archegos-2021',
    term: 'Archegos 2021',
    aliases: ['Archegos', 'Archegos Capital', 'family office', 'total return swap', 'TRS'],
    chapter: 'case-files',
    level: 'Intermediate',
    short: 'The collapse of a private investment firm in March 2021 that had built huge, hidden, leveraged positions through several banks, costing those banks more than $10bn in total.',
    body: 'Archegos was a family office (a firm managing one family\'s wealth). Instead of buying shares directly, it used **total return swaps** with several banks\' prime brokerage desks: the banks held the shares, and Archegos received their gains and paid their losses. That let it borrow heavily, concentrate on a few stocks, and avoid public disclosure of its stakes.\n\nEach bank saw only its own slice and didn\'t know how large the total was. In March 2021, when one of the stocks fell sharply after a share sale, Archegos couldn\'t meet the margin calls. The banks raced to sell the shares; those that sold first lost least, and the others lost billions.',
    example: {
      intro: 'A simplified version of the leverage.',
      steps: [
        'Own money: $10bn. With swaps at 5 times leverage, it controls $50bn of shares.',
        'The concentrated stocks fall **20%**: a $10bn loss, all of its own money gone.',
        'Any further fall is a loss for the banks holding the shares: the [[counterparty-risk|counterparty risk]] had become theirs.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'lev', label: 'Leverage (positions ÷ own money)', min: 1, max: 10, step: 0.5, value: 5, unit: 'x' },
        { id: 'f', label: 'Fall in the stocks', min: 0, max: 60, step: 5, value: 30, fmt: (x) => x + '%' },
      ],
      draw(v, F) {
        const pos = 10 * v.lev, loss = pos * v.f / 100;
        return { stats: [{ label: 'Positions', value: '$' + pos + 'bn' }, { label: 'Loss', value: '$' + loss.toFixed(1) + 'bn' }, { label: 'Left for the banks to absorb', value: '$' + Math.max(0, loss - 10).toFixed(1) + 'bn', key: true }], note: 'Own money: $10bn. Any loss above it falls on the banks (before what they recover through margin and selling).' };
      },
    },
    hear: ['"Nobody had the full picture of the exposure."', '"Prime brokers tightened margin terms on concentrated swap books after Archegos."'],
    mixup: {
      title: 'Family office vs hedge fund',
      text: 'A hedge fund manages money for outside investors and is subject to more disclosure. A family office manages one family\'s money and, at the time, faced lighter reporting requirements, which helped keep Archegos\'s positions out of sight.',
    },
    deeper: 'Concepts that broke: [[counterparty-risk|counterparty risk]] management, concentration [[risk-limits|limits]], margin terms that didn\'t reflect concentration, and the lack of a view across banks. Regulators have since pushed for more reporting of large swap positions.',
    related: ['counterparty-risk', 'hedge-fund', 'risk-limits', 'csa'],
  },

  {
    id: 'euro-debt-crisis',
    term: 'The euro debt crisis',
    aliases: ['euro debt crisis', 'eurozone crisis', 'sovereign debt crisis', 'Greek debt crisis', 'doom loop', 'whatever it takes', 'OMT', 'ESM', 'PSI'],
    chapter: 'case-files',
    level: 'Intermediate',
    short: 'The 2010–2012 crisis in which several euro-area governments lost access to markets, Greece restructured its debt, and doubts grew about the survival of the euro, until the ECB pledged to do whatever it takes.',
    body: 'In late 2009, Greece revealed that its budget deficit was far larger than reported. Investors began to question the [[fiscal-policy|sustainability]] of several countries\' debts, and borrowing costs ([[spread|spreads]] over German bonds) soared. Greece, Ireland and Portugal (and later Cyprus) needed rescue loans, with strict conditions.\n\nThe crisis showed a **doom loop**: banks held lots of their own government\'s bonds, so government trouble hurt banks; and governments stood behind their banks, so bank trouble hurt governments. It eased after the ECB\'s President said in July 2012 that the ECB would do "whatever it takes" to preserve the euro, backed by a new bond-buying programme. Euro-area leaders also created a common bank supervisor ([[bank-supervisor|SSM]]).',
    example: {
      intro: 'A simplified doom loop.',
      steps: [
        'A bank holds government bonds worth 2 times its capital.',
        'Fears about the government push those bonds\' prices down 25%: the bank loses 2 × 25% = **50% of its capital**.',
        'The government may have to rescue the bank, adding to its own debt, which pushes its bond prices down further.',
      ],
    },
    visual: {
      kind: 'timeline',
      events: [
        { when: 'October 2009', title: 'Greece revises its deficit', text: 'A new government reveals a deficit far larger than previously reported.' },
        { when: 'May 2010', title: 'First rescue for Greece', text: 'Euro-area countries and the IMF lend €110bn; a temporary rescue fund is created.' },
        { when: 'November 2010', title: 'Ireland rescued', text: 'After its banking system collapses, Ireland needs a rescue package.' },
        { when: 'May 2011', title: 'Portugal rescued', text: 'Portugal becomes the third euro country to need help.' },
        { when: 'March 2012', title: 'Greece restructures', text: 'Private holders of Greek government bonds accept a cut of about half the face value: the largest government [[restructuring]] to that date.', hl: true },
        { when: '26 July 2012', title: '"Whatever it takes"', text: 'The ECB\'s President pledges to preserve the euro; a bond-buying programme (OMT) follows in September.', hl: true },
        { when: 'October 2012', title: 'A permanent rescue fund', text: 'The European Stability Mechanism (ESM) begins operations.' },
        { when: 'November 2014', title: 'Banking union', text: 'The ECB takes over direct supervision of the largest euro-area banks. See [[bank-supervisor|bank supervisor]].' },
      ],
    },
    hear: ['"Peripheral spreads are tightening."', '"We need to break the doom loop between banks and sovereigns."'],
    mixup: {
      title: 'Sovereign default vs leaving the euro',
      text: 'A government can restructure its debt (as Greece did) and stay in the euro. Leaving the euro would mean introducing a new currency, which no country has done; much of the 2012 panic was about that possibility ("redenomination risk").',
    },
    deeper: 'Concepts that broke: [[fiscal-policy|debt sustainability]], [[spread|sovereign spreads]] and contagion between countries, banks\' concentration in their own government\'s bonds, and the lack of a common banking framework. The crisis shaped today\'s European bank regulation and the ECB\'s crisis tools.',
    related: ['fiscal-policy', 'spread', 'restructuring', 'bank-supervisor'],
  }
);
