/* Depth sections for existing terms: why it's used, the lender's view, the investor's view, day-to-day work.
   LIB.depth[id] = { uses, lender, covenants: [[name, what it tests, typical level]], protections: [[name, how it works]],
                     investors: { who, lookFor, show }, daily, works }
   Levels are illustrative market ranges, not rules: every deal is negotiated. Standard market practice only. */
window.LIB = window.LIB || {};

LIB.depth = {
  /* ================= Lending facilities ================= */
  'revolving-credit-facility': {
    uses: [
      '**Working capital swings**: a retailer building stock before the holidays, a manufacturer waiting to be paid by customers.',
      '**Liquidity backstop**: rating agencies and investors want to see undrawn committed lines that a company could use in a crisis. Commercial paper programmes are usually backed by a revolver.',
      '**Bridging timing gaps**: paying for a small acquisition before a bond issue refinances it.',
      '**Letters of credit and guarantees**: many revolvers include a sub-limit that can be used for these instead of cash.',
    ],
    lender: [
      'How much will really be drawn, and when: a seasonal pattern is fine; constant full use suggests the company needs longer-term money.',
      'Cash flow and leverage: the revolver ranks alongside the term debt, so the same credit analysis applies.',
      'Liquidity under stress: companies draw revolvers in full when trouble starts, so lenders size their [[exposure-at-default|EAD]] as if that happens.',
      'Return on the relationship: revolver margins rarely pay for the capital banks hold against them, so banks provide them alongside other business (bonds, hedging, M&A).',
      'Maturity alignment: the revolver usually matures a little before or together with the term loans, so it isn\'t left behind.',
    ],
    covenants: [
      ['Net leverage', 'Net debt ÷ EBITDA', 'Investment grade: often none. Mid-market: ≤ 3.0x–3.5x, stepping down'],
      ['Interest cover', 'EBITDA ÷ net interest', '≥ 3.0x–4.0x'],
      ['Springing leverage test', 'A leverage test that only applies when the revolver is drawn above a threshold', 'Tested when more than about 35–40% is drawn; common in leveraged loans'],
      ['Clean-down', 'The revolver must be repaid to zero (or near zero) for a few days each year', 'Common for seasonal working capital lines'],
    ],
    protections: [
      ['Pari passu ranking', 'Shares security and guarantees equally with the term loans.'],
      ['Super senior revolver', 'In some leveraged structures, revolver lenders are repaid first from enforcement proceeds, ahead of bonds and term loans.'],
      ['Drawdown conditions', 'Each drawing requires that no default is continuing and the key representations are still true.'],
      ['Change of control', 'Lenders can cancel and demand repayment if the company is taken over.'],
      ['Borrowing base', 'For asset-based revolvers, what can be drawn moves with eligible receivables and inventory ([[asset-based-lending|ABL]]).'],
    ],
  },

  'term-loan': {
    uses: [
      '**Acquisitions**: the most common use in leveraged finance, often alongside high-yield bonds.',
      '**Refinancing** existing debt at better terms or longer maturity.',
      '**Capital expenditure**: building a plant, buying equipment.',
      '**Dividend recapitalisation**: a private equity owner borrows more to pay itself a dividend (lenders watch these closely).',
    ],
    lender: [
      'Can the cash flow service and repay it? Banks model interest, amortisation and a downside case.',
      'Deleveraging path: leverage should fall over the life of the loan, from EBITDA growth and repayments.',
      'Refinancing risk: a large balloon or bullet must be refinanced at maturity, so lenders consider how markets would view the company then.',
      'Equity cushion: in a buyout, how much the owner has put in (often 40–50% of the price) and how committed it is.',
      'Security and guarantees: which group companies guarantee, what assets are pledged, and what leaks outside the lenders\' reach.',
    ],
    covenants: [
      ['Maximum net leverage', 'Net debt ÷ EBITDA, tested quarterly (term loan A) or only on incurrence (covenant-lite term loan B)', 'Set with roughly 25–35% EBITDA headroom to the base case, stepping down'],
      ['Minimum interest cover', 'EBITDA ÷ interest', '≥ 2.0x–3.0x in leveraged loans'],
      ['Capex limit', 'Maximum spending on capital expenditure per year', 'Base case plus a cushion, with carry-forward of unused amounts'],
      ['Excess cash flow sweep', 'Share of spare cash each year that must prepay the loan', 'Often 50%, stepping down to 25% and 0% as leverage falls'],
      ['Restricted payments', 'Limits on dividends, buybacks and payments to shareholders', 'Allowed only below a leverage level or from a defined "builder basket"'],
      ['Permitted debt', 'Limits on borrowing more', 'Fixed baskets plus a ratio-based basket (incurrence test)'],
    ],
    protections: [
      ['Amortisation schedule', 'Term loan A repays steadily, reducing exposure over time.'],
      ['Mandatory prepayments', 'Asset sale proceeds, new debt and insurance proceeds must repay the loan.'],
      ['Guarantor coverage test', 'Guarantors must represent a minimum share of group EBITDA and assets (often around 80% in European deals).'],
      ['Negative pledge', 'The company can\'t give security to other lenders.'],
      ['Security package', 'Pledges over shares, bank accounts, receivables and material assets.'],
      ['Change of control', 'Lenders can demand repayment if the owner changes.'],
    ],
    investors: {
      who: 'Term loan A: banks. Term loan B: institutional investors, largely [[clo|CLOs]], plus loan funds and some banks.',
      lookFor: [
        'Credit rating (CLOs are limited in how much CCC-rated debt they can hold, so ratings matter a lot).',
        'All-in yield: margin plus OID and fees, compared with similar loans.',
        'Leverage, interest cover and free cash flow conversion.',
        'The sponsor\'s track record and how much equity it is putting in.',
        'Documentation: EBITDA add-backs, permitted debt and payment baskets, protections against assets being moved away from lenders.',
        'Secondary market liquidity: larger, well-known loans trade more easily.',
      ],
      show: [
        'Sources and uses, and the pro forma capital structure.',
        'Base and downside cases with leverage, interest cover and free cash flow by year.',
        'Comparable deals\' pricing and terms.',
        'A summary of the key documentation terms.',
      ],
    },
  },

  syndication: {
    investors: {
      who: 'Other banks and institutional lenders taking "tickets" in the loan.',
      lookFor: [
        'How much the arranger keeps itself: a meaningful final hold signals confidence.',
        'All-in return on their ticket: margin, upfront fees (often tiered by ticket size) and ancillary business.',
        'Credit quality and fit with their own limits (sector, country, single-name).',
        'Documentation terms and who controls decisions (majority lender thresholds).',
      ],
      show: [
        'An information memorandum: business, financials, structure, terms.',
        'A model with base and downside cases.',
        'A fee and allocation proposal by ticket size.',
      ],
    },
  },

  covenant: {
    lender: [
      '**Early warning, not a trap**: covenants are set so that a breach signals trouble early enough to renegotiate, while the business still has value.',
      '**Headroom**: typically 25–35% between the base-case EBITDA and the EBITDA that would breach. Too tight and a normal bad quarter triggers it; too loose and it warns too late.',
      '**Tight definitions**: what counts as EBITDA (which add-backs, capped how much), what counts as debt, and how acquisitions are treated.',
      '**Step-downs**: leverage limits that tighten over time, matching the expected deleveraging.',
      '**Limits on equity cures**: how often owners can inject money to fix a breach, and whether it counts towards EBITDA or debt.',
      '**Information covenants**: quarterly accounts and compliance certificates on time, because without information the financial tests are useless.',
    ],
    protections: [
      ['Maintenance covenants', 'Tested every quarter whatever happens; give lenders a seat at the table early.'],
      ['Incurrence covenants', 'Tested only when the borrower acts (borrows more, pays a dividend); protect against deliberate weakening.'],
      ['Negative covenants', 'Block extra debt, asset sales, security for others, changes of business.'],
      ['Cross-default', 'A default on other debt counts as a default here too.'],
      ['Waiver fees and repricing', 'Lenders usually waive a breach in exchange for a fee, a higher margin or tighter terms.'],
    ],
  },

  'security-collateral': {
    lender: [
      'Is the security valid and enforceable in each relevant country? (Legal opinions.)',
      'What is it worth in a forced sale, after costs and time? Collateral values fall in downturns, just when they\'re needed.',
      'Can the lender actually take control: cash accounts, shares, mobile assets such as aircraft and ships?',
      'Does it cover the assets that generate the cash, or are key assets outside the security net?',
    ],
    protections: [
      ['Share pledge', 'Control of the company owning the assets: often the quickest way to enforce.'],
      ['Account pledge and control', 'Cash flows into accounts the lender can block on default.'],
      ['Mortgage over assets', 'Aircraft, ships, property: registered security on the asset itself.'],
      ['Assignment of contracts', 'Leases, charters, insurance and offtake contracts pay the lender after default.'],
      ['Guarantees', 'Other group companies stand behind the debt.'],
    ],
  },

  'warehouse-facility': {
    uses: [
      'Funding new loans, leases or aircraft as an originator creates them, until there\'s enough for a term deal.',
      'Locking in funding before a portfolio acquisition closes.',
      'Cheaper, more flexible funding than the originator\'s own corporate debt, because the lender relies on the assets.',
    ],
    lender: [
      'The originator and servicer: track record, underwriting standards, systems, financial strength.',
      'Asset quality and data: historical performance by vintage, appraisals for hard assets, loan-level data quality.',
      'Take-out risk: how likely and how soon the pool can be refinanced in the ABS market; what happens if it can\'t.',
      'Concentrations: single obligors, countries, asset types, ages.',
      'Hedging: fixed-rate assets funded with a floating-rate warehouse need interest rate hedges.',
    ],
    covenants: [
      ['Borrowing base', 'Drawn amount ≤ eligible assets × advance rate', 'Cured within a few business days if breached'],
      ['Concentration limits', 'Caps by obligor, lessee, country, asset type or age', 'e.g. single lessee ≤ 10–15% of the pool'],
      ['Performance triggers', 'Delinquency, default and loss rates; DSCR for leases', 'Breach stops new advances and traps cash'],
      ['Originator tests', 'Minimum net worth, liquidity and leverage of the originator', 'Set from its business plan with headroom'],
      ['Valuation tests', 'Fresh appraisals periodically; LTV or advance-rate retest', 'Annually or semi-annually for aircraft'],
    ],
    protections: [
      ['Advance rate', 'Lends less than the assets\' value: the haircut absorbs early losses.'],
      ['Eligibility criteria', 'Only assets meeting strict criteria count in the borrowing base ([[eligibility-criteria|eligibility criteria]]).'],
      ['Cash trap and amortisation', 'After a trigger, all cash repays the warehouse instead of going back to the originator.'],
      ['Backup servicer', 'A standby servicer can take over if the originator fails.'],
      ['Account control and security', 'Collections go to accounts controlled by the lender; security over the SPV and its assets.'],
      ['Availability period', 'If no take-out happens by the end, the facility starts repaying.'],
    ],
  },

  'project-finance': {
    uses: [
      'Building large infrastructure and energy assets that would be too big for the sponsor\'s own balance sheet.',
      'Sharing risk with lenders: the sponsor\'s exposure is largely limited to its equity.',
      'Matching long-term debt to long-term contracted cash flows (15–25 years).',
    ],
    lender: [
      'Contracts: is the revenue contracted (offtake, availability payments) or exposed to market prices?',
      'Counterparties: the credit of the offtaker, the construction contractor and the operator.',
      'Construction risk: fixed-price, date-certain construction contracts with liquidated damages for delay.',
      'Resource and technology: independent reports on wind, solar or traffic; proven technology.',
      'Country, regulatory and permitting risk.',
      'Sponsor commitment: equity contributed, completion support, experience.',
    ],
    covenants: [
      ['Minimum DSCR (default)', 'CFADS ÷ debt service', 'e.g. 1.05x–1.10x'],
      ['Lock-up DSCR', 'Below this, no dividends to sponsors', 'e.g. 1.10x–1.20x'],
      ['Sizing DSCR', 'Used to size the debt at the start', 'e.g. 1.20x–1.40x depending on contract strength'],
      ['LLCR', 'Present value of future CFADS ÷ debt outstanding', 'Often tested alongside DSCR'],
    ],
    protections: [
      ['Debt service reserve account', 'Cash covering typically six months of debt service, used if cash runs short.'],
      ['Cash waterfall', 'Operating costs, then debt service, then reserves, and only then distributions.'],
      ['Step-in rights', 'Direct agreements let lenders replace a failing party and keep the project running.'],
      ['Completion support', 'Sponsors guarantee the debt or cost overruns until construction is finished.'],
      ['Insurance', 'Construction, operating and delay-in-start-up insurance assigned to lenders.'],
    ],
    investors: {
      who: 'Banks during construction; infrastructure debt funds, insurers and pension funds (who like long, stable cash flows) for operating projects, often through private placements or project bonds.',
      lookFor: [
        'Predictable, contracted cash flows and a creditworthy offtaker.',
        'DSCR under conservative cases (P90 production, cost overruns).',
        'Completed construction, or strong construction protections.',
        'Inflation linkage of revenues versus costs.',
      ],
      show: [
        'A banking case model, audited by an independent model auditor.',
        'Sensitivities: P90 output, operating costs +10%, delays, lower prices, higher rates.',
        'Independent engineer, insurance and legal reports.',
        'Minimum and average DSCR and LLCR over the life.',
      ],
    },
  },

  'leveraged-finance': {
    lender: [
      'Business resilience: can EBITDA hold up in a recession?',
      'Free cash flow after interest and capex, and the deleveraging path.',
      'Sponsor quality, equity contribution and the investment thesis.',
      'Quality of earnings: how much EBITDA is "adjusted" (synergies, one-offs).',
      'Underwriting risk: can the debt be sold to investors at the agreed terms if markets move? ([[underwriting]], flex).',
    ],
    covenants: [
      ['Leverage (incurrence)', 'Debt can be added only if pro forma leverage stays below a level', 'Often around the opening leverage'],
      ['Restricted payments', 'Dividends and investments outside the group allowed only from baskets or below a leverage level', 'Builder basket based on cumulative profits'],
      ['Springing revolver covenant', 'Leverage test only when the revolver is significantly drawn', 'e.g. > 40% drawn'],
      ['EBITDA add-back caps', 'Limits on synergies and cost savings counted in EBITDA', 'e.g. capped at 20–25% of EBITDA'],
    ],
    protections: [
      ['Security and guarantees', 'First-ranking security over the group; guarantees from material subsidiaries.'],
      ['Call protection', 'Term loan B: a 1% premium if repriced within about six months ("soft call"). Bonds: non-call periods and call premiums.'],
      ['MFN protection', 'If new debt is added at a higher margin, existing lenders\' margin rises too (often within 50 bp).'],
      ['Anti-asset-stripping protections', 'Limits on moving valuable assets or intellectual property out of the lenders\' reach.'],
    ],
  },

  'private-credit': {
    lender: [
      'As the only (or main) lender, it does full due diligence itself and holds to maturity: there\'s no market to sell into.',
      'Strong information rights (monthly reporting) and maintenance covenants.',
      'Sponsor relationships: many direct lenders work repeatedly with the same private equity firms.',
    ],
    covenants: [
      ['Maximum leverage (maintenance)', 'Tested quarterly', 'Usually present, unlike in covenant-lite syndicated loans'],
      ['Minimum liquidity or interest cover', 'For growth or software companies with low EBITDA, sometimes recurring revenue tests instead', 'Set case by case'],
    ],
    protections: [
      ['First-lien security', 'Unitranche lenders take security over the whole group.'],
      ['Call protection', 'Prepayment premiums in the first years (e.g. 2% in year 1, 1% in year 2).'],
      ['Tight definitions', 'Less room for EBITDA add-backs and baskets than in syndicated deals.'],
    ],
    investors: {
      who: 'Investors in private credit funds: pension funds, insurers, sovereign wealth funds, wealthy individuals.',
      lookFor: ['Yield premium over syndicated loans', 'Default and loss history of the manager', 'Fund leverage and liquidity terms', 'Sector diversification'],
      show: ['Track record by vintage', 'Portfolio covenants and leverage', 'Loss and recovery data'],
    },
  },

  'advance-rate': {
    lender: [
      'How quickly and reliably can each asset be turned into cash, and at what discount?',
      'How volatile is its value (inventory can become obsolete; receivables can be disputed)?',
      'Field exams and audits of the borrower\'s reporting: the borrowing base is only as good as the data.',
    ],
  },

  /* ================= Products: the investor's view ================= */
  bond: {
    investors: {
      who: 'Insurers and pension funds (matching long-term liabilities), asset managers and bond funds, bank treasuries, central banks and official institutions.',
      lookFor: [
        'Credit quality: [[credit-rating|ratings]], leverage, cash flow, business position.',
        'Relative value: the [[spread]] compared with the issuer\'s other bonds and with similarly rated peers.',
        'New issue premium: new bonds usually need a little extra spread.',
        'Liquidity: larger issues (often $500m / €500m or more) trade more easily and enter indices.',
        'Structure: maturity and [[duration]] fit, call features, covenants, ranking.',
      ],
      show: [
        'The credit story: business, strategy, financial policy, rating agency views.',
        'Credit metrics and their trajectory (leverage, interest cover).',
        'Use of proceeds.',
        'A spread comparison with outstanding bonds and peers (relative value).',
      ],
    },
  },
  'high-yield': {
    investors: {
      who: 'High-yield bond funds, multi-asset and credit funds, insurers (mostly BB), hedge funds; leveraged loans go largely to CLOs.',
      lookFor: [
        'Business resilience and free cash flow in a downturn.',
        'Leverage, interest cover and liquidity runway.',
        'Covenant package: debt and payment baskets, asset-transfer protections.',
        'Call protection and the yield-to-worst.',
        'Recovery prospects: security, ranking, asset coverage.',
      ],
      show: [
        'Base and downside cases with liquidity.',
        'Sources and uses and the pro forma capital structure.',
        'Covenant summary and comparison with recent deals.',
        'A recovery waterfall under an enterprise-value stress.',
      ],
    },
  },
  'investment-grade': {
    investors: {
      who: 'Insurers, pension funds, bank treasuries, investment-grade bond funds, central banks in some programmes.',
      lookFor: ['Ratings and the issuer\'s commitment to them (financial policy)', 'Spread vs peers and the issuer\'s curve', 'Size and liquidity', 'Duration fit'],
      show: ['Financial policy (leverage targets, dividend policy)', 'Rating agency thresholds and headroom', 'Relative value analysis'],
    },
  },
  securitisation: {
    uses: [
      '**Funding**: often cheaper than the originator\'s own unsecured borrowing, because AAA notes are backed by assets.',
      '**Risk transfer and capital relief**: selling junior tranches moves credit risk off the balance sheet.',
      '**Match funding**: notes pay down as the assets do, so funding matches the asset life.',
      '**Diversifying funding** away from bank loans and corporate bonds.',
    ],
  },
  abs: {
    investors: {
      who: 'Bank treasuries (senior AAA, often for liquidity portfolios), asset managers and pension funds, insurers (often mezzanine), money market funds (very short senior tranches), hedge funds and specialist credit funds (junior and equity).',
      lookFor: [
        'Collateral performance history: static pool losses and delinquencies by origination vintage.',
        'Originator and servicer quality: underwriting standards, collections, systems, backup servicing.',
        'Structure: [[credit-enhancement|credit enhancement]], [[trigger|triggers]], [[excess-spread|excess spread]], [[liquidity-facility|liquidity support]].',
        'Cash-flow behaviour: [[wal|WAL]] and its sensitivity to prepayments and defaults.',
        'Data quality ([[auditor|agreed-upon procedures]]) and disclosure.',
        'Legal structure ([[true-sale|true sale]], [[spv|SPV]]) and [[risk-retention|risk retention]].',
        'Regulatory treatment: capital charges, liquidity-ratio eligibility, STS status in Europe.',
      ],
      show: [
        'Static pool and dynamic performance data, by vintage.',
        'Pool stratification tables: balance, rate, term, credit score, geography, concentrations.',
        'Cash-flow model outputs per tranche under base and stress cases (defaults, prepayments, recoveries): WAL, yield, principal window, losses.',
        'Break-even analysis: how many times base-case losses each tranche can survive ([[rating-stress|rating stresses]]).',
        'Transaction structure diagram and the [[waterfall]].',
      ],
    },
  },
  rmbs: {
    investors: {
      who: 'Agency MBS: banks, money managers, central banks, mortgage REITs. Non-agency and European RMBS: banks (senior), asset managers, insurers, hedge funds (junior).',
      lookFor: ['Prepayment behaviour and its sensitivity to rates', 'Borrower credit scores, LTV and debt-to-income distributions', 'Geographic concentration', 'Arrears and loss history', 'House price stress assumptions'],
      show: ['Cash flows and WAL under several prepayment speeds (CPR)', 'Loss scenarios with house price falls', 'Loan-level data and stratifications'],
    },
  },
  clo: {
    investors: {
      who: 'Senior AAA: banks, insurers, asset managers. Mezzanine: insurers, credit funds. Equity: specialist funds, hedge funds, sometimes the manager itself.',
      lookFor: [
        'The manager: track record across cycles, team, default and loss history, trading style.',
        'Portfolio quality: average rating (WARF), spread (WAS), diversity, CCC bucket.',
        'Cushions in the OC and IC tests.',
        'Documentation flexibility: what the manager may buy and how reinvestment works.',
        'For equity: expected cash-on-cash and IRR under default scenarios.',
      ],
      show: ['Manager statistics and past deals\' performance', 'Target portfolio and test cushions', 'Tranche break-even default rates', 'Equity IRR under CDR and recovery scenarios'],
    },
  },
  'covered-bond': {
    investors: {
      who: 'Bank treasuries (they count towards liquidity buffers), central banks, insurers, pension funds.',
      lookFor: ['Legal framework and investor protections in the country', 'Cover pool quality and OC', 'Issuer credit', 'Maturity extension features', 'Liquidity buffer and capital treatment'],
      show: ['Cover pool reports (LTVs, arrears, geography)', 'OC levels vs requirements', 'Issuer financials'],
    },
  },
  cds: {
    investors: {
      who: 'Banks hedging loan or derivative exposures, credit funds and hedge funds, insurers (as sellers in some structures).',
      lookFor: ['The spread vs the issuer\'s bonds (the "basis")', 'Contract terms: which debt is covered, which events trigger payment', 'Counterparty and clearing arrangements'],
      show: ['Spread history and relative value vs bonds', 'Scenario P&L for credit events'],
    },
  },
  'interest-rate-swap': {
    investors: {
      who: 'Corporate and project borrowers hedging floating-rate debt (as clients, not investors).',
      lookFor: ['The all-in fixed rate, including credit and capital charges', 'Fit with the loan (dates, amortisation, floors)', 'Hedge accounting treatment', 'Break costs if the loan is repaid early', 'Credit line and collateral requirements'],
      show: ['A comparison of hedging options (swap, cap, collar) and their costs', 'Scenario analysis of all-in cost under rate paths', 'Indicative break costs'],
    },
  },
  'interest-rate-cap': {
    investors: {
      who: 'Borrowers on floating-rate loans, often because their lender requires it (real estate, asset finance, securitisations).',
      lookFor: ['Premium at different strikes and tenors', 'Whether the cap satisfies the lender\'s requirements (strike, counterparty rating)', 'Possibility to finance the premium'],
      show: ['A strike ladder of premiums', 'All-in cost scenarios vs a swap'],
    },
  },
  share: {
    investors: {
      who: 'Long-only funds, hedge funds, pension and sovereign funds, retail investors.',
      lookFor: ['Growth and margins', 'Valuation vs peers (multiples)', 'Management quality and governance', 'Use of proceeds and dilution', 'Free float and liquidity'],
      show: ['Equity story and financial forecasts', 'Peer valuation comparison', 'Capital allocation policy (dividends, buybacks)'],
    },
  },
  ipo: {
    investors: {
      who: 'Anchor and cornerstone institutional investors, long-only funds, hedge funds, retail (in some markets).',
      lookFor: ['Equity story and growth', 'Valuation discount vs listed peers', 'Lock-up of existing owners', 'Free float size and index eligibility', 'Governance and use of proceeds'],
      show: ['Analyst research from the syndicate (published before the deal)', 'Peer valuation comparison', 'Management roadshow presentation'],
    },
  },
  'aviation-finance': {
    lender: [
      'The aircraft: type, age, liquidity (how many operators fly it), and values from independent appraisers.',
      'The airline (lessee): credit, fleet plan, how essential this aircraft is to its network.',
      'The lessor or owner: experience at placing, repossessing and re-leasing aircraft.',
      'Jurisdiction: can the aircraft be repossessed and exported quickly? (See [[cape-town-convention|Cape Town Convention]].)',
      'Maintenance condition and reserves: an aircraft returned in poor condition is worth much less.',
    ],
    covenants: [
      ['LTV / value maintenance', 'Loan ÷ appraised value, retested periodically', 'e.g. ≤ 75–85% for secured aircraft loans, depending on type and age'],
      ['Lease requirements', 'Minimum remaining lease term, lessee eligibility, return conditions', 'Agreed per deal'],
      ['Insurance', 'Hull and liability cover with the lender as loss payee', 'Hull at least ~110% of the loan is common'],
      ['Registration and location', 'Where the aircraft can be registered and operated', 'Sanctions and repossession-friendly jurisdictions'],
    ],
    protections: [
      ['Aircraft mortgage', 'Security on the aircraft (and engines), registered internationally.'],
      ['Assignment of lease and rent', 'Rent is paid to accounts controlled by the lender.'],
      ['Maintenance reserves', 'Cash collected from the airline covers future maintenance ([[maintenance-reserves|maintenance reserves]]).'],
      ['Security deposits and letters of credit', 'Held against lessee default.'],
      ['Share pledge over the owning SPV', 'Lets the lender take control of the aircraft-owning company.'],
    ],
  },
  'shipping-finance': {
    lender: [
      'The vessel: type, age, yard, fuel efficiency and emissions profile, and its value from shipbrokers.',
      'Employment: charter cover (who pays, for how long, at what rate) versus spot exposure.',
      'The owner: experience, fleet, liquidity, other debt, corporate governance.',
      'Market cycle: today\'s earnings and values versus long-term averages.',
    ],
    covenants: [
      ['Value maintenance clause', 'Vessel value ÷ loan', 'e.g. vessel value ≥ 125–140% of the loan (often called minimum security cover)'],
      ['Minimum liquidity', 'Cash held by the owner', 'e.g. $0.5–1m per vessel or a % of debt'],
      ['Corporate covenants', 'Owner\'s leverage, net worth, equity ratio', 'Set from its financials'],
      ['Emissions reporting', 'Data for climate alignment reporting', 'Increasingly standard'],
    ],
    protections: [
      ['Ship mortgage', 'Registered on the vessel; ships can be arrested in many ports.'],
      ['Assignment of earnings and charters', 'Charter hire is paid into lender-controlled accounts.'],
      ['Insurance assignment', 'Hull and machinery, protection and indemnity, mortgagee\'s interest insurance.'],
      ['Corporate guarantee', 'The parent stands behind the vessel-owning SPV.'],
      ['Cash sweep', 'Excess earnings repay the loan when markets are strong or covenants are close.'],
    ],
  },
  'term-sheet': {},
};
