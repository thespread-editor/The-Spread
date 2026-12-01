/* Chapter 18: Regulation. Public authorities and laws are named; rules are summarised, not quoted. */
LIB.terms.push(
  {
    id: 'basel-iii',
    term: 'Basel III',
    aliases: ['Basel III', 'Basel', 'Basel Committee', 'BCBS', 'Basel IV', 'Basel III endgame', 'output floor', 'capital conservation buffer', 'countercyclical buffer', 'G-SIB surcharge', 'Pillar 2', 'CRR', 'CRD'],
    chapter: 'regulation',
    level: 'Intermediate',
    short: 'The international standards for how much capital and liquidity banks must hold, agreed by the Basel Committee after the 2008 crisis and written into national law by each country.',
    body: 'The Basel Committee on Banking Supervision brings together regulators from major economies. Its standards aren\'t law by themselves: each jurisdiction implements them (in the EU through the CRR and CRD, in the US through rules by the federal banking agencies). Basel III, agreed from 2010, raised the quality and quantity of capital and added liquidity rules.\n\nThe main pieces: minimum ratios of [[cet1|CET1]] (4.5%), Tier 1 (6%) and total capital (8%) to [[risk-weighted-assets|RWA]]; buffers on top (a 2.5% conservation buffer, a countercyclical buffer of up to 2.5%, surcharges for systemically important banks); a 3% leverage ratio; and the [[liquidity-coverage-ratio|LCR]] and [[nsfr|NSFR]]. A final package agreed in 2017 (sometimes called "Basel IV") limits how far banks\' own models can reduce RWA, through a 72.5% **output floor**.',
    example: {
      intro: 'A large bank\'s CET1 requirement, built up layer by layer.',
      steps: [
        'Minimum: **4.5%**. Capital conservation buffer: **2.5%**.',
        'Countercyclical buffer in its markets: 1.0%. Surcharge as a systemically important bank: 1.5%.',
        'Supervisor\'s bank-specific add-on (Pillar 2): 1.5%.',
        'Total CET1 requirement: 4.5 + 2.5 + 1.0 + 1.5 + 1.5 = **11.0%** of RWA. Most banks then keep a management buffer above that.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'ccyb', label: 'Countercyclical buffer', min: 0, max: 2.5, step: 0.25, value: 1, unit: 'pct', dp: 2 },
        { id: 'gsib', label: 'Systemic importance surcharge', min: 0, max: 3.5, step: 0.5, value: 1.5, unit: 'pct' },
        { id: 'p2', label: 'Bank-specific add-on (Pillar 2)', min: 0, max: 3, step: 0.25, value: 1.5, unit: 'pct', dp: 2 },
      ],
      draw(v) {
        const tot = 4.5 + 2.5 + v.ccyb + v.gsib + v.p2;
        return {
          stats: [{ label: 'Total CET1 requirement', value: tot.toFixed(2) + '%', key: true }, { label: 'On $60bn of RWA', value: '$' + (60 * tot / 100).toFixed(2) + 'bn' }],
          split: { parts: [{ label: 'Minimum 4.5%', value: 4.5, tone: 'ink' }, { label: 'Conservation 2.5%', value: 2.5, tone: 'grey' }, { label: 'Countercyclical', value: v.ccyb, tone: 'fill' }, { label: 'Systemic', value: v.gsib, tone: 'grey' }, { label: 'Pillar 2', value: v.p2, tone: 'red' }], format: (x) => x.toFixed(2) + '%' },
        };
      },
    },
    hear: ['"The output floor will bite for banks with low-risk mortgage books."', '"We run 150 bps above our MDA threshold."'],
    mixup: {
      title: 'Basel rules vs national law',
      text: 'The Basel Committee writes standards; countries choose how and when to implement them, sometimes with differences. That\'s why a bank\'s actual requirements depend on where it is regulated.',
    },
    deeper: 'If a bank\'s CET1 falls into its buffers, the **maximum distributable amount** (MDA) rules automatically restrict dividends, bonuses and payments on AT1 bonds. Capital requirements are also split into **Pillar 1** (the formula minimums), **Pillar 2** (bank-specific add-ons from the supervisor) and **Pillar 3** (public disclosure).',
    related: ['cet1', 'risk-weighted-assets', 'liquidity-coverage-ratio', 'bank-supervisor'],
  },

  {
    id: 'bank-supervisor',
    term: 'Bank supervisor',
    aliases: ['bank supervisor', 'supervisor', 'regulator', 'regulators', 'OCC', 'FDIC', 'SEC', 'ACPR', 'AMF', 'SSM', 'Single Supervisory Mechanism', 'PRA', 'FCA', 'EBA'],
    chapter: 'regulation',
    level: 'Beginner',
    short: 'The public authority that licenses banks, checks they follow the rules on capital, liquidity and conduct, and can intervene when they don\'t.',
    body: '"Regulators" write the rules; "supervisors" check day to day that each bank follows them, though often the same authority does both. Supervisors review risk, capital and controls, run [[stress-test|stress tests]], set bank-specific requirements, and can impose fines or restrictions.\n\nIn the **US**, banks are supervised by the Federal Reserve, the OCC (national banks), the FDIC and state regulators; markets by the SEC and CFTC. In the **euro area**, the ECB supervises significant banks directly through the Single Supervisory Mechanism; national authorities (in France, the ACPR) handle smaller banks and other tasks, and the AMF oversees French markets. The **UK** splits it between the PRA (safety) and the FCA (conduct).',
    example: {
      intro: 'A large euro-area bank with a French headquarters.',
      steps: [
        'Its prudential supervisor (capital, liquidity, governance) is the ECB, working with a joint team that includes the ACPR.',
        'Its conduct on French markets is overseen by the AMF.',
        'Its US branch is supervised by US authorities as well: one bank, several supervisors.',
      ],
    },
    visual: {
      kind: 'compare',
      columns: ['', 'United States', 'Euro area (France)', 'United Kingdom'],
      rows: [
        ['Bank safety and soundness', 'Federal Reserve, OCC, FDIC, state regulators', 'ECB (largest banks), ACPR', 'Prudential Regulation Authority (PRA)'],
        ['Markets and conduct', 'SEC, CFTC', 'AMF (and the EU\'s ESMA)', 'Financial Conduct Authority (FCA)'],
        ['Deposit insurance', 'FDIC', 'FGDR (France)', 'FSCS'],
        ['Central bank', 'Federal Reserve', 'ECB and Banque de France', 'Bank of England'],
      ],
    },
    hear: ['"The JST wants more detail on the leveraged loan book."', '"That\'s a matter for the AMF, not the ACPR."'],
    mixup: {
      title: 'Supervisor vs central bank',
      text: 'Many central banks also supervise banks (the Fed, the ECB, the Bank of England through the PRA), but the jobs are different: monetary policy sets interest rates for the economy; supervision checks individual banks. Some countries keep them in separate bodies.',
    },
    deeper: 'Cross-border banks are supervised through "colleges" of supervisors from each country where they operate. The European Banking Authority (EBA) writes detailed technical rules for the EU and coordinates EU-wide stress tests.',
    related: ['basel-iii', 'central-bank', 'deposit-insurance', 'stress-test'],
  },

  {
    id: 'deposit-insurance',
    term: 'Deposit insurance',
    aliases: ['deposit insurance', 'deposit guarantee', 'FDIC insurance', 'FGDR', 'insured deposits', 'uninsured deposits'],
    chapter: 'regulation',
    level: 'Beginner',
    short: 'A public guarantee that repays depositors, up to a limit, if their bank fails. It is the main reason ordinary savers don\'t rush to withdraw at the first sign of trouble.',
    body: 'In the US, the FDIC insures deposits up to **$250,000** per depositor, per insured bank, per ownership category. In the EU, the limit is **€100,000** per depositor per bank (in France, guaranteed by the FGDR), with repayment due within seven working days. The schemes are funded by fees from banks.\n\nBecause insured depositors know they\'ll be repaid, they have little reason to run. Deposits above the limit are **uninsured**, and these are the ones that leave fastest in a scare: see [[bank-run|bank run]] and [[svb-2023|SVB 2023]].',
    example: {
      intro: 'A small business keeps $1.2m in one US bank, all in one account under the company\'s name.',
      steps: [
        'Insured: **$250,000**.',
        'Uninsured: **$950,000**: at risk if the bank fails (though recoveries are often partial or full in practice).',
        'Splitting the money across several banks, or using arrangements that spread deposits, would bring more of it under insurance.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'd', label: 'Deposits at one bank', min: 0, max: 2000000, step: 25000, value: 1200000, unit: 'money' },
        { id: 'reg', label: 'Scheme', min: 1, max: 2, step: 1, value: 1, fmt: (x) => (x === 1 ? 'US: $250,000' : 'EU: €100,000 (shown in the same units)') },
      ],
      draw(v, F) {
        const lim = v.reg === 1 ? 250000 : 100000, ins = Math.min(v.d, lim);
        return {
          stats: [{ label: 'Insured', value: F.num(ins) }, { label: 'Uninsured', value: F.num(v.d - ins), key: true }],
          split: { parts: [{ label: 'Insured', value: ins, tone: 'ink' }, { label: 'Uninsured', value: v.d - ins, tone: 'red' }], format: (x) => F.num(x) },
        };
      },
    },
    hear: ['"Over 90% of their deposits were uninsured."', '"Retail deposits are sticky because they\'re insured."'],
    mixup: {
      title: 'Deposit insurance vs a bailout',
      text: 'Deposit insurance repays insured depositors from a fund paid for by banks, as a planned part of the system. A bailout uses public money to rescue a bank or its creditors beyond what the rules require.',
    },
    deeper: 'In some failures, authorities have chosen to protect uninsured depositors too, to stop panic spreading, which revives the debate about where the limit should be. Resolution rules (to wind down failing banks in an orderly way) aim to make shareholders and bondholders, not taxpayers, bear losses.',
    related: ['bank-run', 'deposits', 'bank-supervisor', 'svb-2023'],
  },

  {
    id: 'sanctions',
    term: 'Sanctions',
    aliases: ['sanctions', 'sanctions screening', 'OFAC', 'SDN list', '50% rule', 'blocked person', 'asset freeze', 'embargo'],
    chapter: 'regulation',
    level: 'Beginner',
    short: 'Legal restrictions, set by governments, on dealing with certain countries, companies, people, ships or aircraft. Banks must screen every client and payment against them.',
    body: 'Sanctions range from full embargoes on a country to targeted asset freezes on named people and companies, and to bans on particular activities (financing certain sectors, exporting certain goods). The main lists are kept by the US (OFAC, including the SDN list), the EU and the UK (OFSI), and banks usually apply all that are relevant to them.\n\nScreening isn\'t just about names on a list. Companies **owned** by sanctioned persons can be caught too: under the US "50% rule", a company owned 50% or more in total by blocked persons is itself blocked, even if it isn\'t named. Breaches can bring heavy penalties, even when unintentional.',
    example: {
      intro: 'A company applies for a loan. Two of its shareholders are on the US sanctions list: one owns 30%, the other 25%.',
      steps: [
        'Together they own 30% + 25% = **55%**.',
        'Under the US 50% rule, the company is treated as blocked, although it is not named on any list.',
        'The bank must not deal with it, and must report and freeze any of its property it holds, as the rules require.',
      ],
    },
    visual: {
      kind: 'calc',
      caption: 'The US 50% rule adds up stakes held by all blocked persons. EU and UK rules use a "more than 50%" or control test, with some differences.',
      inputs: [
        { id: 'a', label: 'Stake of sanctioned person A', min: 0, max: 100, step: 5, value: 30, fmt: (x) => x + '%' },
        { id: 'b', label: 'Stake of sanctioned person B', min: 0, max: 100, step: 5, value: 25, fmt: (x) => x + '%' },
      ],
      draw(v) {
        const t = Math.min(100, v.a + v.b);
        return { stats: [{ label: 'Total held by blocked persons', value: t + '%', key: true }], note: t >= 50 ? 'Blocked under the US 50% rule: do not deal.' : 'Not blocked by ownership alone; check control and other connections.' };
      },
    },
    hear: ['"The payment is stuck in sanctions screening."', '"We ran the vessel\'s IMO number and its ownership through screening."'],
    mixup: {
      title: 'Sanctions vs export controls',
      text: 'Sanctions restrict who you can deal with (and sometimes what). Export controls restrict what goods and technology can be sent where, such as advanced chips or aircraft parts. Aviation and shipping finance must comply with both.',
    },
    deeper: 'Sanctions matter especially in asset finance: aircraft and ships move between countries and can be leased to sanctioned parties. Lease and loan documents include sanctions representations and termination rights, and lenders screen vessels\' and aircraft\'s movements and owners, not just borrowers.',
    related: ['kyc', 'aml', 'payment-systems', 'aviation-finance'],
  },

  {
    id: 'mifid-ii',
    term: 'MiFID II',
    aliases: ['MiFID II', 'MiFID', 'MiFIR', 'best execution', 'client categorisation', 'retail client', 'professional client', 'eligible counterparty', 'research unbundling'],
    chapter: 'regulation',
    level: 'Intermediate',
    short: 'The EU\'s main set of rules for investment services and markets, in force since January 2018: how firms must treat clients, execute orders, report trades and publish prices.',
    body: 'MiFID II (a directive) and MiFIR (a regulation) cover banks and investment firms that deal with investors in the EU. Key ideas: **client categorisation** (retail clients get the most protection, professionals less, "eligible counterparties" such as other banks the least); **best execution** (getting the best overall result for client orders); **product governance** (designing products for a defined target market); **transparency** (publishing prices and trades); and detailed **transaction reporting** to regulators.\n\nIt also changed how investment research is paid for, requiring it to be separated ("unbundled") from trading commissions, a rule later relaxed.',
    example: {
      intro: 'A bank\'s sales team wants to offer a complex structured note.',
      steps: [
        'Product governance defines the target market: professional investors who understand the risks.',
        'A retail client asks to buy it: the bank must assess whether it is appropriate for them, and warn them if not.',
        'When the trade is done, it is reported to the regulator with full details, typically by the next working day.',
      ],
    },
    visual: {
      kind: 'compare',
      columns: ['', 'Retail client', 'Professional client', 'Eligible counterparty'],
      rows: [
        ['Who', 'Individuals, small businesses', 'Large companies, funds, experienced investors', 'Banks, insurers, other regulated financial firms'],
        ['Protection', 'Highest', 'Medium', 'Lowest'],
        ['Suitability checks', 'Full', 'Lighter', 'Mostly not required'],
        ['Information and disclosures', 'Most detailed', 'Reduced', 'Minimal'],
      ],
    },
    hear: ['"Is this client categorised as professional under MiFID?"', '"The trade needs to be reported under MiFIR."'],
    mixup: {
      title: 'MiFID vs MAR',
      text: 'MiFID II governs how firms provide investment services and how markets are organised. The Market Abuse Regulation (MAR) bans insider dealing and market manipulation, and governs [[mnpi|inside information]] and [[wall-crossing|market soundings]].',
    },
    deeper: 'The UK kept MiFID rules after leaving the EU and has been adjusting them since. In the US, broadly similar goals are pursued through different rules (for example best execution duties under FINRA and SEC rules).',
    related: ['bank-supervisor', 'mnpi', 'sales-and-trading', 'otc'],
  },

  {
    id: 'dodd-frank',
    term: 'Dodd-Frank Act',
    aliases: ['Dodd-Frank', 'Dodd-Frank Act', 'Volcker Rule', 'FSOC', 'CFPB', 'Title VII', 'orderly liquidation'],
    chapter: 'regulation',
    level: 'Intermediate',
    short: 'The sweeping US financial reform law passed in 2010 in response to the 2008 crisis.',
    body: 'Dodd-Frank (the Dodd-Frank Wall Street Reform and Consumer Protection Act) touched almost every part of US finance. It created the **Financial Stability Oversight Council** (FSOC) to watch for system-wide risks and the **Consumer Financial Protection Bureau** (CFPB); brought most [[otc|OTC]] derivatives under regulation, with central [[clearing]] and reporting; introduced the **Volcker Rule** limiting banks\' trading for their own profit; required annual [[stress-test|stress tests]] for large banks; created a process to wind down failing financial firms; and required securitisers to keep 5% of the risk they sell ([[securitisation|risk retention]]).',
    example: {
      intro: 'How the law changed a bank\'s swap with a corporate client and its securitisation business.',
      steps: [
        'The bank registers as a swap dealer and reports every swap to a trade repository.',
        'Standard swaps with other banks must be centrally cleared; many corporate clients are exempt if they are hedging business risks.',
        'In securitisations, the sponsor must retain 5% of the credit risk.',
      ],
    },
    visual: {
      kind: 'compare',
      columns: ['Problem seen in 2008', 'Dodd-Frank response'],
      rows: [
        ['Nobody watched risks across the whole system', 'FSOC, which can designate firms for tighter oversight'],
        ['Huge, opaque OTC derivatives markets', 'Swap dealer registration, central clearing, trade reporting'],
        ['Banks taking big trading bets with insured deposits behind them', 'The Volcker Rule'],
        ['Failing giants could only be bailed out or collapse chaotically', 'Orderly liquidation authority and "living wills"'],
        ['Originators sold risky loans without keeping any risk', '5% risk retention in securitisation'],
        ['Weak consumer protection in mortgages', 'The CFPB and new mortgage rules'],
      ],
    },
    hear: ['"That desk was closed after the Volcker Rule."', '"Post-Dodd-Frank, the swap goes to a clearing house."'],
    mixup: {
      title: 'Dodd-Frank vs Basel III',
      text: 'Dodd-Frank is a US law covering many areas of finance. [[basel-iii|Basel III]] is an international standard on bank capital and liquidity. US regulators implemented Basel III separately, and Dodd-Frank sits alongside it.',
    },
    deeper: 'Parts of Dodd-Frank have been adjusted since, notably in 2018, when thresholds for the strictest rules were raised for mid-sized banks: a change that was debated again after several such banks failed in 2023 ([[svb-2023|SVB 2023]]).',
    related: ['basel-iii', 'clearing', 'securitisation', 'gfc-2008'],
  }
);
