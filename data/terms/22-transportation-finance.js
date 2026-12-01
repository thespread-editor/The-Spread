/* Chapter 14: Transportation finance (file 22 because it was added later).
   Aircraft, engines, ships, railcars and containers; leases, export credit, capital markets and ABS.
   All companies are invented; structures and levels describe general market practice and are illustrative. */
(function () {
  const irrMonthly = (cfs) => { let lo = -0.5, hi = 0.5; const f = (r) => cfs.reduce((s, c, t) => s + c / Math.pow(1 + r, t), 0); for (let k = 0; k < 120; k++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; } return (lo + hi) / 2; };

  LIB.terms.push(
    {
      id: 'aircraft-abs',
      term: 'Aircraft ABS',
      aliases: ['aircraft ABS', 'aircraft lease ABS', 'aircraft securitisation', 'aviation ABS', 'E-notes', 'anticipated repayment date', 'ARD'],
      chapter: 'transportation-finance',
      level: 'Advanced',
      short: 'Bonds backed by a portfolio of aircraft on lease to airlines, paid from the rent, maintenance cash and sale proceeds of those aircraft.',
      body: 'A leasing company sells a portfolio of typically 10–30 aircraft, each in its own [[spv|SPV]], to an issuer that sells notes in [[tranche|tranches]]: usually a Series A (often rated in the A category), a Series B (BBB) and a Series C (BB), with equity ("E-notes") at the bottom, part of which the lessor keeps. The lessor stays on as **servicer**: it collects rent, manages maintenance, and re-leases or sells aircraft when leases end.\n\nUnlike a consumer ABS with thousands of small loans, an aircraft ABS has few, large, mobile assets leased to airlines around the world. So investors focus on aircraft values ([[tranche-ltv|LTV by tranche]]), the airlines paying rent ([[lessee-credit|lessee credit]]), the servicer\'s ability to re-lease ([[remarketing-risk|remarketing risk]]) and how cash is redirected when things go wrong ([[trigger|DSCR triggers]]).',
      example: {
        intro: 'A $1bn portfolio by appraised value. Series A $650m, Series B $120m, Series C $80m; the lessor keeps much of the equity.',
        steps: [
          'Initial LTVs: A 65%, A+B 77%, A+B+C 85%.',
          'The notes amortise on a schedule designed to stay ahead of aircraft depreciation: say values fall 4% of the original value a year and the notes repay 7% of their original balance a year.',
          'After 7 years: portfolio $720m; Series A $332m: an LTV of about **46%**, much safer than at the start, if the schedule is met.',
          'If rents fall short, a DSCR trigger diverts cash from the junior notes to pay down Series A faster.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'LTV by tranche over time. Values fall straight-line; notes amortise straight-line. Teaching model.',
        inputs: [
          { id: 'd', label: 'Depreciation (% of original value per year)', min: 2, max: 8, step: 0.5, value: 4, unit: 'pct' },
          { id: 'a', label: 'Note amortisation (% of original per year)', min: 2, max: 12, step: 0.5, value: 7, unit: 'pct' },
          { id: 'ltv', label: 'Series A LTV at closing', min: 50, max: 80, step: 1, value: 65, fmt: (x) => x + '%' },
        ],
        draw(v, F) {
          const A = [], AB = [], ABC = [];
          for (let t = 0; t <= 10; t++) {
            const val = Math.max(1, 1000 * (1 - v.d / 100 * t)), f = Math.max(0, 1 - v.a / 100 * t);
            A.push([t, v.ltv * 10 * f / val * 100]); AB.push([t, (v.ltv + 12) * 10 * f / val * 100]); ABC.push([t, (v.ltv + 20) * 10 * f / val * 100]);
          }
          return {
            stats: [{ label: 'Series A LTV in year 7', value: A[7][1].toFixed(0) + '%', key: true }, { label: 'Series C (cumulative) in year 7', value: ABC[7][1].toFixed(0) + '%' }],
            line: {
              height: 230, series: [{ name: 'A + B + C', label: 'A+B+C', points: ABC, tone: 'grey', dash: true }, { name: 'A + B', label: 'A+B', points: AB, tone: 'ink' }, { name: 'Series A', label: 'A', points: A, tone: 'red' }],
              x: { min: 0, max: 10, format: (x) => 'Y' + x, tipFormat: (x) => 'Year ' + x, label: 'Years after closing' },
              y: { min: 0, max: 120, format: (x) => x + '%' }, tipFormat: (x) => x.toFixed(1) + '%', hLines: [{ y: 100, label: '100%: debt equals value' }], aria: 'Loan-to-value by tranche over time',
            },
          };
        },
      },
      uses: [
        'Lessors use it to refinance aircraft held in [[warehouse-facility|warehouses]] or on their balance sheet, at a fixed spread for a long period.',
        'Selling the equity (E-notes) moves risk off the lessor\'s balance sheet while it keeps the servicing fees.',
        'Investors get exposure to aircraft leasing with structural protections, without owning aircraft.',
      ],
      lender: [
        'Portfolio: aircraft types (narrowbodies are easiest to re-lease), age, remaining lease terms, and concentration by lessee, country and type.',
        'Values: appraisals from several independent appraisers, often combined as the lower of mean and median ([[appraiser|appraisers]]).',
        'Servicer: track record of repossessions, re-leasing and sales; alignment through retained equity.',
        'Cash flows: rent, maintenance reserves, end-of-lease compensation, sale proceeds, and the costs and downtime between leases.',
      ],
      covenants: [
        ['DSCR trigger', 'Cash available ÷ scheduled senior debt service, often averaged over several months', 'Below about 1.15x–1.25x: cash diverted to repay senior notes'],
        ['LTV-based amortisation', 'Notes paid down to target LTVs based on assumed depreciation', 'Schedules set at closing'],
        ['Anticipated repayment date', 'If notes are not refinanced by a set date (often around year 7), all excess cash repays them', 'Full cash sweep after the date'],
        ['Portfolio concentration limits', 'Apply to aircraft sales and replacements during the deal', 'e.g. largest lessee, country, aircraft type'],
      ],
      protections: [
        ['Liquidity facility', 'A bank facility covering typically around 9 months of senior interest, so a temporary rent shortfall doesn\'t cause a missed payment ([[liquidity-facility|liquidity facility]]).'],
        ['Maintenance reserves', 'Cash held to fund maintenance so aircraft keep their value and can be re-leased.'],
        ['Subordination and E-notes', 'Junior classes and retained equity absorb losses first; the servicer\'s retained stake aligns interests.'],
        ['Rapid amortisation', 'After a trigger, junior notes and the equity stop receiving principal or interest until seniors are repaid or the ratio recovers.'],
        ['Servicer replacement', 'Noteholders can replace a servicer that fails its duties.'],
        ['Interest rate hedging', 'Fixed-rate notes and floating rents (or the reverse) are hedged.'],
      ],
      investors: {
        who: 'Series A: insurance companies (often a large share), asset managers and bank treasuries. Series B and C: insurers, credit funds, hedge funds. E-notes: the lessor, specialist funds and hedge funds.',
        lookFor: [
          'LTV by tranche at closing and over time, against depreciation assumptions.',
          'Portfolio mix: narrowbody share, weighted average age, remaining lease term, top lessee and country concentrations.',
          'Lessee credit quality and exposure to weaker airlines or higher-risk countries.',
          'Servicer track record, especially through stress periods (when airlines failed or aircraft had to be repossessed).',
          'Structure: liquidity facility size, DSCR trigger levels, cash sweep timing, how maintenance reserves are used.',
          'Spread versus other ABS and versus the lessor\'s unsecured bonds.',
        ],
        show: [
          'Aircraft-by-aircraft data: type, age, lessee, lease expiry, rent, appraised values (all appraisers).',
          'LTV ladder by tranche over the expected life.',
          'Cash-flow model outputs: base case and stresses (lessee defaults, longer downtime, lower re-lease rates, recession timing), with each tranche\'s WAL, yield and loss.',
          'Break-even analysis: how severe a stress each tranche survives.',
          'DSCR path and headroom to triggers; concentration tables.',
          'Servicer overview: platform, history, past deal performance.',
        ],
      },
      hear: ['"Series A priced at 165 over swaps with a 65% LTV."', '"The DSCR trigger is set at 1.20x on a three-month average."'],
      mixup: { title: 'Aircraft ABS vs EETC', text: 'Aircraft ABS are backed by many aircraft leased to many airlines, serviced by a lessor. An [[eetc|EETC]] is issued by a single airline and secured on its own aircraft: its strength is that airline\'s need to keep those aircraft flying.' },
      deeper: 'Stress events shaped the market: in 2020 airlines worldwide asked for rent deferrals, and in 2022 sanctions left aircraft stranded in Russia, hitting several deals. Structures since then have paid closer attention to rent deferral mechanics, sanctions-related events and insurance recoveries.',
      related: ['abs', 'tranche-ltv', 'lessee-credit', 'remarketing-risk', 'liquidity-facility', 'aircraft-values'],
      maths: [
        { title: 'LTV by tranche', expr: 'LTV(class X) = (Notes of class X and all classes above) ÷ Portfolio value' },
        { title: 'DSCR trigger', expr: 'DSCR = Available collections ÷ Scheduled interest and principal on senior notes (often a 3-month average)' },
      ],
    },

    {
      id: 'eetc',
      term: 'EETC (enhanced equipment trust certificate)',
      aliases: ['EETC', 'EETCs', 'enhanced equipment trust certificate', 'equipment trust certificate', 'Section 1110', 'pass-through certificates'],
      chapter: 'transportation-finance',
      level: 'Advanced',
      short: 'Bonds issued for an airline and secured on a pool of its own aircraft, split into tranches and backed by a liquidity facility, so the senior tranche can be rated above the airline itself.',
      body: 'EETCs were developed in the US. Investors buy certificates in pass-through trusts, which fund loans secured on the airline\'s aircraft. Tranches (A, B, sometimes C) have different LTVs, and a **liquidity facility** covering about 18 months of interest keeps payments going while the aircraft are repossessed or the airline restructures.\n\nThe structure works because airlines in bankruptcy need their core aircraft to keep flying. US bankruptcy law (Section 1110) gives aircraft creditors the right to repossess unless the airline agrees, within 60 days, to keep paying. The collateral is usually **cross-collateralised** (every aircraft secures every loan) and cross-defaulted.',
      example: {
        intro: 'An airline finances 20 new aircraft worth $1bn with an EETC.',
        steps: [
          'Class A certificates: $450m (45% LTV). Class B: $200m (65% cumulative LTV).',
          'The airline is rated BB, but Class A might be rated around A, because a lender at 45% LTV with a liquidity facility can survive a bankruptcy and repossession.',
          'If the airline goes bankrupt, it chooses within 60 days to keep the aircraft and keep paying (likely, if they are core to its fleet), or to give them back.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'EETC', 'Aircraft ABS', 'Secured bank loan'],
        rows: [
          ['Borrower', 'One airline', 'A portfolio SPV serviced by a lessor', 'An airline or lessor'],
          ['Collateral', 'The airline\'s own aircraft', 'Aircraft leased to many airlines', 'One or a few aircraft'],
          ['Main credit driver', 'The airline\'s need for the aircraft, plus collateral', 'Portfolio values, lessee spread, servicer', 'Borrower credit plus aircraft'],
          ['Liquidity support', 'About 18 months of interest', 'About 9 months of senior interest', 'Usually none'],
          ['Investors', 'Insurers, investment-grade funds', 'Insurers, asset managers, credit funds', 'Banks'],
        ],
      },
      uses: ['Financing new or existing aircraft at a lower cost than unsecured airline debt.', 'Diversifying airline funding beyond banks, leases and export credit.'],
      investors: {
        who: 'Insurance companies and investment-grade bond investors for Class A; high-yield and credit funds for junior classes.',
        lookFor: [
          'The airline\'s credit and how essential the aircraft are to its network ("core" collateral).',
          'LTV by class, using appraised values and depreciation curves.',
          'Aircraft types and ages: young, popular types hold value best.',
          'Legal protections: repossession rights, cross-collateralisation and cross-default.',
          'Liquidity facility size and provider rating.',
        ],
        show: ['LTV by class over time', 'Aircraft-by-aircraft appraisals', 'Collateral coverage under depreciation and value stresses', 'Recovery analysis in a bankruptcy scenario'],
      },
      hear: ['"The A tranche came at a 40% LTV."', '"These are core aircraft: they\'ll be affirmed in any Chapter 11."'],
      mixup: { title: 'Rating of the bond vs rating of the airline', text: 'An EETC\'s senior class can be rated several notches above the airline because of collateral, low LTV, liquidity support and legal protections. The junior classes sit closer to the airline\'s own rating.' },
      deeper: 'Similar protections exist outside the US where countries apply the [[cape-town-convention|Cape Town Convention]]\'s strongest insolvency rules, which is why EETCs from non-US airlines often reference it.',
      related: ['aircraft-abs', 'aviation-finance', 'cape-town-convention', 'tranche-ltv'],
      maths: [{ title: 'Liquidity facility sizing', expr: 'Facility ≈ 18 months × monthly interest on the certificates it covers' }],
    },

    {
      id: 'jolco',
      term: 'JOLCO (Japanese operating lease with call option)',
      aliases: ['JOLCO', 'JOL', 'Japanese operating lease', 'Japanese operating lease with call option', 'TK investors', 'tax lease'],
      chapter: 'transportation-finance',
      level: 'Advanced',
      short: 'An aircraft (or ship) lease structured so that Japanese investors provide part of the purchase price and receive tax depreciation benefits, while the airline gets cheaper financing and an option to buy the asset back.',
      body: 'A Japanese leasing arranger sets up an owner company that buys the aircraft, funded by equity from Japanese investors (often around 20–30%) and a non-recourse bank loan for the rest. The owner leases the aircraft to the airline. Investors use the depreciation of the aircraft to reduce their taxes, so they accept a low cash return, which lowers the airline\'s cost.\n\nThe airline usually has an **early purchase option**, often around year 10, which it is expected to exercise. Lenders rely on the airline\'s rent and, behind it, the aircraft.',
      example: {
        intro: 'A $100m aircraft financed with a JOLCO.',
        steps: [
          'Japanese equity investors provide $25m; banks lend $75m, secured on the aircraft and lease.',
          'The airline pays rent covering the bank loan and a modest return for investors, who also get tax benefits from depreciation.',
          'At year 10, the airline buys the aircraft for a pre-agreed price, repaying the remaining loan and returning investors\' equity.',
        ],
      },
      visual: {
        kind: 'flow',
        steps: [
          { title: 'Owner company set up', text: 'A Japanese leasing company arranges an owner company and raises equity from Japanese investors.', who: 'Arranger, equity investors' },
          { title: 'Debt raised', text: 'Banks lend the rest of the price, without recourse to the investors, secured on the aircraft and the lease.', who: 'Lenders', docs: 'Loan agreement, aircraft mortgage, lease assignment' },
          { title: 'Aircraft bought and leased', text: 'The owner buys the aircraft and leases it to the airline for 10–12 years.', who: 'Owner, airline', docs: 'Lease agreement' },
          { title: 'Life of the lease', text: 'Rent services the loan and pays investors; investors claim depreciation for tax.', who: 'Airline, owner, lenders', time: '10–12 years' },
          { title: 'Purchase option', text: 'The airline buys the aircraft at the agreed price, usually exercising its option.', who: 'Airline', docs: 'Purchase option notice' },
        ],
      },
      uses: ['Cheaper aircraft financing for strong airlines than a standard loan or finance lease.', 'Diversifying funding sources.'],
      lender: ['The airline\'s credit (it pays the rent that services the debt).', 'Aircraft value at the option date, in case the airline doesn\'t buy it.', 'Tax and legal structure, so the equity stays committed.'],
      protections: [['Aircraft mortgage and lease assignment', 'Security over the aircraft and the rent.'], ['Non-recourse to investors', 'Lenders rely on the airline and aircraft, not the equity investors.'], ['Investor subordination', 'Investors\' equity takes the first loss in a sale.']],
      hear: ['"The airline did a JOLCO on four new widebodies."', '"Equity pricing in Japan made JOLCOs very competitive this year."'],
      mixup: { title: 'JOLCO vs operating lease', text: 'In a normal operating lease, the lessor owns the aircraft and takes it back at the end. In a JOLCO, the airline is expected to buy it at the option date, so economically it is closer to financing.' },
      deeper: 'Similar Japanese structures are used in shipping. The attractiveness of JOLCOs depends on Japanese tax rules and investor demand, so pricing and availability vary over time.',
      related: ['aviation-finance', 'sale-and-leaseback', 'eca-financing', 'lease-rate-factor'],
    },

    {
      id: 'eca-financing',
      term: 'Export credit (ECA) financing',
      aliases: ['ECA', 'ECA financing', 'export credit agency', 'export credit', 'export credit financing', 'ASU', 'Aircraft Sector Understanding', 'ECA-guaranteed'],
      chapter: 'transportation-finance',
      level: 'Intermediate',
      short: 'Loans to buy exported goods such as aircraft, ships or equipment, guaranteed by a government export credit agency, which makes them cheaper and easier to obtain.',
      body: 'Governments support their exporters through export credit agencies: for example the Export-Import Bank of the United States, UK Export Finance, and Bpifrance Assurance Export in France. The agency guarantees most of a bank loan to the foreign buyer, so the lender\'s risk is largely on the government, and the buyer pays a **premium** to the agency.\n\nFor aircraft, terms are governed by an OECD agreement, the Aircraft Sector Understanding: financing of up to 85% of the price, typically repaid over up to 12 years for large aircraft, with premiums based on the airline\'s risk. ECA support is especially important when commercial markets are tight.',
      example: {
        intro: 'An airline buys a $100m aircraft with ECA-guaranteed financing.',
        steps: [
          'Maximum financed: 85% = **$85m**; the airline pays $15m from its own resources (or other financing).',
          'An upfront ECA premium of, say, 5% of the loan: **$4.25m** (often financed into the loan).',
          'The bank lends at a low margin, because the guarantee transfers most of the risk to the government agency.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'p', label: 'Aircraft price', min: 20, max: 300, step: 5, value: 100, unit: 'm' },
          { id: 'sh', label: 'Share financed', min: 50, max: 85, step: 5, value: 85, fmt: (x) => x + '%' },
          { id: 'prem', label: 'ECA premium (% of the loan, upfront)', min: 1, max: 12, step: 0.5, value: 5, unit: 'pct' },
        ],
        draw(v) {
          const loan = v.p * v.sh / 100;
          return { stats: [{ label: 'ECA-backed loan', value: '$' + loan.toFixed(1) + 'm', key: true }, { label: 'Premium', value: '$' + (loan * v.prem / 100).toFixed(2) + 'm' }, { label: 'Paid by the airline', value: '$' + (v.p - loan).toFixed(1) + 'm' }] };
        },
      },
      uses: ['Financing aircraft, ships and equipment for buyers with limited access to commercial debt.', 'A backstop when bank and capital markets are closed.', 'Long tenors at low margins thanks to the government guarantee.'],
      lender: ['Eligibility (export content, buyer, transaction structure) under the agency\'s rules.', 'Documentation the agency requires and conditions of its guarantee.', 'The uncovered portion, if the guarantee is less than 100%.'],
      protections: [['Government guarantee', 'Covers most of the loan; the lender\'s risk is mostly on the agency.'], ['Aircraft mortgage', 'Security on the asset, which the agency also relies on.'], ['Cape Town discounts', 'Lower premiums for buyers in countries with strong creditor protection ([[cape-town-convention|Cape Town Convention]]).']],
      investors: { who: 'Banks, and investors in ECA-guaranteed bonds (which trade close to government-backed debt).', lookFor: ['The guarantor\'s rating and the guarantee terms', 'Spread over government bonds'], show: ['Guarantee documentation summary', 'Amortisation profile'] },
      hear: ['"The deal is 85% ECA-covered."', '"ECA financing came back when the bond market shut."'],
      mixup: { title: 'ECA vs development bank', text: 'An export credit agency supports its own country\'s exports. A development bank lends to support economic development, wherever the goods come from.' },
      deeper: 'ECA-guaranteed loans can be refinanced through bonds carrying the agency\'s guarantee, which investors treat almost like government bonds. Rules change over time as agencies and manufacturers renegotiate the sector agreements.',
      related: ['aviation-finance', 'cape-town-convention', 'jolco', 'pdp-financing'],
      maths: [{ title: 'Financing amount', expr: 'Loan = min(85%, chosen share) × Price\nPremium = Premium rate × Loan' }],
    },

    {
      id: 'pdp-financing',
      term: 'PDP financing (pre-delivery payments)',
      aliases: ['PDP', 'PDP financing', 'pre-delivery payments', 'pre-delivery payment financing', 'purchase agreement assignment'],
      chapter: 'transportation-finance',
      level: 'Advanced',
      short: 'Loans that fund the instalments an airline (or lessor) must pay the manufacturer before an aircraft is delivered, repaid when the aircraft arrives and its long-term financing starts.',
      body: 'Airlines pay manufacturers in stages: a deposit at order, then a series of pre-delivery payments in the years before delivery, often adding up to about 25–35% of the price. PDP lenders fund most of those payments. Their security is the airline\'s **rights under the purchase agreement** for those aircraft, assigned to them with the manufacturer\'s consent.\n\nIf the airline defaults before delivery, the lender can step into the purchase contract: it pays the rest of the price and takes the aircraft, which it can then sell or lease. The loan is repaid at delivery from the aircraft\'s permanent financing (a loan, a lease, [[sale-and-leaseback|sale and leaseback]] or [[eca-financing|ECA]] financing).',
      example: {
        intro: 'A $50m aircraft. The airline must pay 30% in instalments before delivery, and a lender funds 85% of them.',
        steps: [
          'Pre-delivery payments: 30% × $50m = **$15m**.',
          'PDP loan at its peak: 85% × $15m = **$12.75m**; the airline funds $2.25m itself.',
          'At delivery, the permanent financing pays the remaining 70% to the manufacturer and repays the $12.75m PDP loan.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'p', label: 'Aircraft price', min: 20, max: 300, step: 5, value: 50, unit: 'm' },
          { id: 'pdp', label: 'Pre-delivery payments (% of price)', min: 10, max: 40, step: 1, value: 30, fmt: (x) => x + '%' },
          { id: 'adv', label: 'Share funded by the lender', min: 50, max: 100, step: 5, value: 85, fmt: (x) => x + '%' },
        ],
        draw(v) {
          const pd = v.p * v.pdp / 100, loan = pd * v.adv / 100;
          return { stats: [{ label: 'Pre-delivery payments', value: '$' + pd.toFixed(2) + 'm' }, { label: 'PDP loan at its peak', value: '$' + loan.toFixed(2) + 'm', key: true }, { label: 'Airline\'s own cash', value: '$' + (pd - loan).toFixed(2) + 'm' }] };
        },
      },
      uses: ['Reducing the cash an airline ties up in aircraft years before they fly.', 'Lessors use PDP facilities for their order books too.'],
      lender: ['The airline\'s credit until delivery.', 'The value of the delivery position: what the aircraft would be worth to someone else, versus the remaining price to pay.', 'Manufacturer consent and step-in mechanics.', 'Delivery timing risk: production delays extend the loan.'],
      covenants: [['Advance rate', 'Loan ÷ pre-delivery payments made', 'Often 80–100%'], ['Delivery and permanent financing', 'Permanent financing in place ahead of delivery', 'Deal-specific milestones']],
      protections: [['Assignment of purchase agreement rights', 'Lets the lender take over the aircraft order if the airline defaults.'], ['Manufacturer consent', 'The manufacturer agrees in advance to recognise the lender\'s rights.'], ['Repayment at delivery', 'The loan is repaid from the aircraft\'s long-term financing.']],
      hear: ['"PDPs are financed at 85% with step-in rights."', '"Delivery delays are stretching PDP facilities."'],
      mixup: { title: 'PDP financing vs aircraft financing', text: 'PDP financing covers the years before delivery, secured on contract rights. Aircraft financing starts at delivery, secured on the aircraft itself.' },
      deeper: 'In a default, the lender only recovers well if the aircraft position is valuable (a popular type, a price at or below market). When market values fall below contract prices, PDP lenders\' security weakens.',
      related: ['aviation-finance', 'delayed-draw-term-loan', 'eca-financing', 'sale-and-leaseback'],
      maths: [{ title: 'PDP loan', expr: 'PDP loan = Σ pre-delivery payments × advance rate' }],
    },

    {
      id: 'sale-and-leaseback',
      term: 'Sale and leaseback',
      aliases: ['sale and leaseback', 'sale-leaseback', 'SLB', 'sale/leaseback'],
      chapter: 'transportation-finance',
      level: 'Beginner',
      short: 'An owner sells an asset (an aircraft, a ship, a building) to an investor or lessor and immediately leases it back, keeping its use while freeing up cash.',
      body: 'Airlines often order aircraft from manufacturers, then at delivery sell them to a lessor and lease them back. The airline gets the aircraft it wants without tying up capital; the lessor gets an aircraft with a lease already attached. A large share of new aircraft deliveries are financed this way. Shipowners do the same with leasing companies.\n\nFor the seller, the price paid and the rent are linked: a higher price means a higher rent. The [[lease-rate-factor|lease rate factor]] summarises the trade-off.',
      example: {
        intro: 'An airline takes delivery of an aircraft that cost it $48m and sells it to a lessor for $50m, leasing it back for 12 years.',
        steps: [
          'Cash raised: $50m, and a $2m gain if the purchase price is below the sale price.',
          'At a 0.70% lease rate factor, rent = 0.70% × $50m = **$350,000 a month**.',
          'The lessor owns the aircraft and its residual value at the end of the lease.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'sale', label: 'Sale price', min: 20, max: 150, step: 1, value: 50, unit: 'm' },
          { id: 'lrf', label: 'Lease rate factor (monthly)', min: 0.5, max: 1.2, step: 0.01, value: 0.7, unit: 'pct', dp: 2 },
        ],
        draw(v, F) {
          const rent = v.sale * 1e6 * v.lrf / 100;
          return { stats: [{ label: 'Monthly rent', value: F.money(rent), key: true }, { label: 'Rent per year', value: F.money(rent * 12) }] };
        },
      },
      uses: ['Freeing capital tied up in owned assets.', 'Financing new deliveries without the airline arranging a loan.', 'Shifting residual value risk to the lessor.'],
      lender: ['For a lender to the lessor: the lessee\'s credit, the aircraft\'s value and the lease terms.', 'For the seller: the effective cost of financing compared with a loan.'],
      hear: ['"Two-thirds of their deliveries are on sale-leaseback this year."', '"SLB pricing got very aggressive as lessors chased new aircraft."'],
      mixup: { title: 'Sale and leaseback vs secured loan', text: 'In a secured loan, the owner keeps the asset and pledges it. In a sale and leaseback, ownership passes to the lessor; the former owner keeps only the right to use it.' },
      deeper: 'Accounting rules (IFRS 16 for lessees) put most leases on the balance sheet as a liability, which reduced the accounting appeal of leasing but not its funding and residual-risk benefits.',
      related: ['lease-rate-factor', 'aviation-finance', 'jolco', 'ship-lease-finance'],
      maths: [{ title: 'Rent', expr: 'Monthly rent = Lease rate factor × Sale price' }],
    },

    {
      id: 'engine-financing',
      term: 'Engine financing',
      aliases: ['engine financing', 'engine leasing', 'spare engines', 'LLP', 'life-limited parts', 'shop visit', 'green time'],
      chapter: 'transportation-finance',
      level: 'Advanced',
      short: 'Financing and leasing of aircraft engines on their own, valued largely on how much "life" they have left before the next major maintenance.',
      body: 'Engines are among the most valuable parts of an aircraft, often worth over $10m each for modern narrowbody engines, and they can move between aircraft. Airlines and lessors finance spare engines through loans, leases and engine ABS.\n\nAn engine\'s value depends on its maintenance status: how much time remains before its next **shop visit** (overhaul) and how many cycles its **life-limited parts** (LLPs, which must be replaced after a fixed number of flights) have left. Lenders and appraisers adjust values for that remaining life, often called **green time**.',
      example: {
        intro: 'An engine has a half-life value of $8m. Its LLPs cost $4m and last 20,000 cycles; 15,000 cycles remain. Its next shop visit costs $3m, with 70% of the interval left.',
        steps: [
          'LLP adjustment: 5,000 cycles above half-life × ($4m ÷ 20,000 = $200 per cycle) = **+$1.0m**.',
          'Shop visit adjustment: (70% − 50%) × $3m = **+$0.6m**.',
          'Maintenance-adjusted value: $8m + $1.0m + $0.6m = **$9.6m**.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'hl', label: 'Half-life value', min: 3, max: 20, step: 0.5, value: 8, unit: 'm', dp: 1 },
          { id: 'llp', label: 'LLP cycles remaining (of 20,000)', min: 0, max: 20000, step: 500, value: 15000, unit: 'num' },
          { id: 'sv', label: 'Interval left before the next shop visit', min: 0, max: 100, step: 5, value: 70, fmt: (x) => x + '%' },
        ],
        draw(v) {
          const a = (v.llp - 10000) * 200 / 1e6, b = (v.sv - 50) / 100 * 3;
          return { stats: [{ label: 'LLP adjustment', value: (a < 0 ? '−$' : '+$') + Math.abs(a).toFixed(2) + 'm' }, { label: 'Shop visit adjustment', value: (b < 0 ? '−$' : '+$') + Math.abs(b).toFixed(2) + 'm' }, { label: 'Adjusted value', value: '$' + (v.hl + a + b).toFixed(2) + 'm', key: true }], note: 'LLP stack $4m over 20,000 cycles; shop visit $3m. Illustrative.' };
        },
      },
      lender: ['Engine type and how widely it is used.', 'Maintenance status and records (back-to-birth traceability of LLPs).', 'Lessee or operator credit and utilisation.', 'Maintenance reserves collected.'],
      protections: [['Engine mortgage', 'Engines can be registered and secured separately from aircraft under international rules.'], ['Maintenance reserves', 'Collected per flight hour and cycle to pay for shop visits and LLP replacement.'], ['Return conditions', 'Minimum green time required when the engine comes back from lease.']],
      hear: ['"The engine has 8,000 cycles of LLP life remaining."', '"Spare engine lease rates spiked with the shop visit backlog."'],
      mixup: { title: 'Half-life vs maintenance-adjusted value', text: 'Half-life value assumes every component is halfway through its life. Maintenance-adjusted value adds or subtracts for actual condition, which can move an engine\'s value by millions.' },
      deeper: 'Engine values can behave differently from aircraft values: when engines need long shop visits and spares are scarce, engine lease rates and values rise even if aircraft values don\'t.',
      related: ['aircraft-values', 'maintenance-reserves', 'aviation-finance', 'appraiser'],
      maths: [{ title: 'Maintenance adjustment', expr: 'Adjustment = (life remaining % − 50%) × cost of the maintenance event\nLLP adjustment = (cycles remaining − half of life) × LLP cost per cycle' }],
    },

    {
      id: 'rail-and-container-leasing',
      term: 'Railcar and container leasing',
      aliases: ['railcar leasing', 'container leasing', 'railcar ABS', 'container ABS', 'rolling stock', 'utilisation'],
      chapter: 'transportation-finance',
      level: 'Intermediate',
      short: 'Leasing of railway wagons and shipping containers to railways, industrial shippers and shipping lines; both are long-lived assets often financed through ABS.',
      body: '**Railcars** (wagons for grain, chemicals, oil, cars) can last 40–50 years and are leased to shippers and railways on multi-year leases. **Marine containers** last roughly 13–15 years and are leased to shipping lines, either long-term or short-term from depots. Specialist lessors own large fleets and fund them with bank debt and ABS.\n\nInvestors and lenders focus on **utilisation** (the share of the fleet on lease), lease rates, lessee credit (for containers, mostly large shipping lines), asset life and residual values. Unlike aircraft, each asset is small, so pools are highly granular.',
      example: {
        intro: 'A container lessor\'s fleet of 100,000 containers in an ABS.',
        steps: [
          'At 95% utilisation, 95,000 containers earn rent; 5,000 sit idle in depots, costing storage.',
          'If a trade slowdown cuts utilisation to 85%, revenue falls about 10% while costs barely change, squeezing the cash available for the notes.',
          'Triggers based on utilisation or DSCR divert cash to repay senior notes.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'Aircraft', 'Railcars', 'Containers'],
        rows: [
          ['Typical asset value', 'Tens of millions of dollars', 'About $100,000 or more', 'A few thousand dollars'],
          ['Useful life', '25+ years', '40–50 years', '13–15 years'],
          ['Pool size in a deal', '10–30 assets', 'Thousands', 'Hundreds of thousands'],
          ['Key risk', 'Values, lessee credit, remarketing', 'Utilisation, commodity demand, regulation', 'Utilisation, shipping line credit'],
          ['Lessees', 'Airlines worldwide', 'Shippers and railways', 'Shipping lines'],
        ],
      },
      investors: {
        who: 'Insurers and asset managers (senior notes), credit funds (junior).',
        lookFor: ['Utilisation history through cycles', 'Lessee concentration (largest shipping lines or shippers)', 'Asset age and remaining life', 'Lease terms and renewal history', 'Residual and scrap values'],
        show: ['Utilisation and lease rate history', 'Fleet age profile', 'Cash flows under utilisation and lease-rate stresses'],
      },
      hear: ['"Container utilisation is above 95%."', '"Tank car demand follows the chemicals cycle."'],
      mixup: { title: 'Operating lessor vs finance lessor', text: 'An operating lessor keeps the asset and its residual value risk and re-leases it many times. A finance lessor is repaid over one lease and transfers the asset at the end.' },
      deeper: 'Railcar values are supported by long lives and regulation of what wagons may carry; container values move with new-build container prices, which follow steel prices and trade volumes.',
      related: ['abs', 'aircraft-abs', 'remarketing-risk', 'lease-rate-factor'],
      maths: [{ title: 'Revenue sensitivity', expr: 'Revenue = Fleet size × Utilisation × Daily lease rate × Days' }],
    },

    {
      id: 'ship-lease-finance',
      term: 'Ship lease finance',
      aliases: ['ship lease finance', 'ship leasing', 'vessel leasing', 'bareboat charter with purchase obligation', 'BBCP', 'purchase obligation', 'Chinese leasing'],
      chapter: 'transportation-finance',
      level: 'Intermediate',
      short: 'Financing a ship through a lease rather than a loan: a leasing company buys the vessel and bareboat-charters it back to the shipowner, usually with options or obligations to buy it back.',
      body: 'Leasing companies, including large Asian lessors (many owned by banks), have become major providers of ship finance. In a typical sale and leaseback, the lessor buys the vessel and bareboat-charters it to the owner for 5–10 years. The charter hire repays the lessor\'s investment with a return, and the owner has **purchase options** during the term and often a **purchase obligation** at the end.\n\nFor owners, leases can offer higher leverage (sometimes 80% or more of value) and fewer covenants than bank loans, at a higher cost. For the lessor, the protection is ownership of the vessel.',
      example: {
        intro: 'An owner sells a $40m vessel to a lessor and bareboat-charters it back for 7 years, with a purchase obligation at $16m at the end.',
        steps: [
          'The owner receives $40m (maybe more than a bank would lend: 100% of value, before any equity it keeps in the deal).',
          'It pays charter hire covering the lessor\'s funding and return, falling from $40m to the $16m purchase price.',
          'At year 7 it buys the vessel back for $16m, usually refinancing with a bank loan or new lease.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'Bank loan', 'Sale and leaseback'],
        rows: [
          ['Who owns the ship', 'The shipowner (pledged to the bank)', 'The lessor'],
          ['Typical leverage', 'Around 50–65% of value', 'Often higher, sometimes 80% or more'],
          ['Covenants', 'Value maintenance, liquidity, corporate tests', 'Usually fewer'],
          ['Cost', 'Lower', 'Higher'],
          ['End of term', 'Balloon refinanced or repaid', 'Purchase option or obligation'],
        ],
      },
      lender: ['Vessel quality and value; charter cover.', 'The owner\'s ability to meet the purchase obligation at the end.', 'Lessor\'s legal position as owner in different jurisdictions.'],
      protections: [['Ownership', 'The lessor owns the vessel; repossession is simpler than enforcing a mortgage.'], ['Assignment of sub-charters', 'Income from the owner\'s charters can be assigned to the lessor.'], ['Purchase obligation', 'The owner must buy the vessel at the end, giving the lessor a defined exit.']],
      hear: ['"They refinanced the fleet with a Chinese lessor at 80% LTV."', '"The lease has a purchase obligation at year 7."'],
      mixup: { title: 'Bareboat charter vs time charter', text: 'In a bareboat charter, the charterer takes over the vessel completely (crew, operations, costs). In a time charter, the owner keeps running the vessel and the charterer pays a daily rate to use it. Ship leases use bareboat charters.' },
      deeper: 'Accounting often treats a lease with a purchase obligation as a financing, not a true lease, so it appears as debt on the shipowner\'s balance sheet.',
      related: ['shipping-finance', 'sale-and-leaseback', 'jolco', 'ltv'],
    },

    {
      id: 'aircraft-values',
      term: 'Aircraft values (base, market, half-life)',
      aliases: ['aircraft values', 'base value', 'market value', 'current market value', 'CMV', 'half-life value', 'full-life value', 'maintenance-adjusted value', 'distressed value', 'depreciation curve'],
      chapter: 'transportation-finance',
      level: 'Intermediate',
      short: 'The different ways independent appraisers value aircraft, the basis for loan-to-value tests, ABS structures and investor analysis.',
      body: 'Appraisers publish several values. **Base value**: the value in a balanced market, a long-term reference. **Current market value** (CMV): the value in today\'s actual market, which can be above or below base value. **Distressed value**: what a forced, quick sale might fetch. Values are usually quoted **half-life** (assuming major maintenance is halfway through its interval); **maintenance-adjusted** values correct for the aircraft\'s actual condition.\n\nValues decline with age, faster for less popular types and when a new generation arrives. Deals use these values in different places: base values often set amortisation schedules; market values drive LTV tests; several appraisals are combined by a rule (see [[appraiser]]).',
      example: {
        intro: 'A mid-life narrowbody has a half-life market value of $30m. Its two engines each have 80% of their overhaul interval left (each overhaul costs $6m); its airframe check (cost $2m) has 20% left; its landing gear is at half-life.',
        steps: [
          'Engines: (80% − 50%) × $6m = +$1.8m each, **+$3.6m**.',
          'Airframe: (20% − 50%) × $2m = **−$0.6m**. Landing gear: $0.',
          'Maintenance-adjusted value: $30m + $3.6m − $0.6m = **$33.0m**.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'hl', label: 'Half-life value', min: 10, max: 80, step: 1, value: 30, unit: 'm' },
          { id: 'e', label: 'Engines: interval left', min: 0, max: 100, step: 5, value: 80, fmt: (x) => x + '%' },
          { id: 'a', label: 'Airframe check: interval left', min: 0, max: 100, step: 5, value: 20, fmt: (x) => x + '%' },
        ],
        draw(v) {
          const eng = 2 * (v.e - 50) / 100 * 6, af = (v.a - 50) / 100 * 2, adj = v.hl + eng + af;
          return { stats: [{ label: 'Engine adjustment', value: (eng < 0 ? '−$' : '+$') + Math.abs(eng).toFixed(1) + 'm' }, { label: 'Airframe adjustment', value: (af < 0 ? '−$' : '+$') + Math.abs(af).toFixed(1) + 'm' }, { label: 'Maintenance-adjusted value', value: '$' + adj.toFixed(1) + 'm', key: true }], note: 'Engine overhaul $6m each, airframe check $2m. Illustrative.' };
        },
      },
      investors: {
        who: 'Lenders, ABS investors, lessors and rating agencies all rely on appraised values.',
        lookFor: ['Which value is used where (base vs market, half-life vs adjusted)', 'Dispersion between appraisers', 'Depreciation assumptions versus history', 'Values of the specific types in the deal through past downturns'],
        show: ['Appraisals by aircraft and appraiser', 'Depreciation curves assumed in the structure', 'Market value versus base value history for the types'],
      },
      hear: ['"Market values are now above base values for current-generation narrowbodies."', '"We use the lower of mean and median of three half-life base values."'],
      mixup: { title: 'Base value vs market value', text: 'Base value is a long-run "normal" value; market value is today\'s. In a downturn, market values can fall well below base values; in a shortage, they can exceed them.' },
      deeper: 'Many appraisers follow standards from industry bodies that define these value terms consistently. Rating agencies also apply their own value stresses on top of appraisals.',
      related: ['appraiser', 'aircraft-abs', 'ltv', 'maintenance-reserves'],
      maths: [{ title: 'Maintenance adjustment', expr: 'Adjusted value = Half-life value + Σ (life remaining % − 50%) × cost of each major maintenance event' }],
    },

    {
      id: 'maintenance-reserves',
      term: 'Maintenance reserves',
      aliases: ['maintenance reserves', 'supplemental rent', 'maintenance reserve', 'end-of-lease compensation', 'EOLC', 'return conditions'],
      chapter: 'transportation-finance',
      level: 'Intermediate',
      short: 'Extra payments an airline makes to its lessor, usually monthly and based on how much the aircraft is used, to cover future heavy maintenance.',
      body: 'Heavy maintenance (engine overhauls, airframe checks, landing gear overhauls, replacing life-limited parts) costs millions and happens every several years. Rather than risk an airline returning a worn-out aircraft, lessors collect **reserves** as the aircraft is used: per flight hour, per cycle (takeoff and landing) or per month. When the airline performs the maintenance, the lessor reimburses it from the reserves.\n\nSome leases instead use **end-of-lease compensation**: the airline pays (or is paid) for the difference between the condition at return and agreed return conditions. In ABS, reserves are an important part of available cash, and documents specify how much must be kept to fund future maintenance.',
      example: {
        intro: 'An aircraft flies 300 hours and 150 cycles a month. Illustrative reserve rates: engine overhaul $200 per engine flight hour (two engines), engine LLPs $150 per engine cycle, airframe $40,000 a month, landing gear $8,000 a month.',
        steps: [
          'Engines: $200 × 2 × 300 = $120,000. LLPs: $150 × 2 × 150 = $45,000.',
          'Airframe and landing gear: $48,000.',
          'Total reserves: **$213,000 a month**, on top of the base rent.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'fh', label: 'Flight hours per month', min: 100, max: 450, step: 10, value: 300, unit: 'num' },
          { id: 'cy', label: 'Cycles per month', min: 30, max: 300, step: 10, value: 150, unit: 'num' },
          { id: 'eng', label: 'Engine overhaul rate (per engine hour)', min: 100, max: 400, step: 10, value: 200, fmt: (x) => '$' + x },
        ],
        draw(v, F) {
          const e = v.eng * 2 * v.fh, l = 150 * 2 * v.cy, af = 48000;
          return { stats: [{ label: 'Engine overhaul', value: F.money(e) }, { label: 'Engine LLPs', value: F.money(l) }, { label: 'Total per month', value: F.money(e + l + af), key: true }], split: { parts: [{ label: 'Engines', value: e, tone: 'ink' }, { label: 'LLPs', value: l, tone: 'grey' }, { label: 'Airframe and gear', value: af, tone: 'fill' }], format: (x) => F.money(x) } };
        },
      },
      lender: ['How reserves are held (cash in lender-controlled accounts) and whether they can be used for debt service.', 'Whether reserves collected will cover the actual cost of the next event.', 'Return conditions and end-of-lease payments.'],
      investors: { who: 'ABS investors and lenders to lessors.', lookFor: ['Reserve balances versus projected maintenance costs', 'How reserves are treated in the waterfall', 'Leases without reserves (stronger airlines often pay none)'], show: ['Projected maintenance events and costs', 'Reserve balance forecast', 'Cash flows with and without reserve contributions'] },
      hear: ['"The lease has full maintenance reserves on engines and LLPs."', '"Strong airlines negotiate reserve-free leases."'],
      mixup: { title: 'Maintenance reserves vs rent', text: 'Rent pays for the use of the aircraft. Reserves are set aside for its maintenance and are largely paid back to the airline when the work is done; any excess may be kept by the lessor at lease end.' },
      deeper: 'Rating agencies and investors watch the gap between reserves collected and maintenance actually needed, especially near lease end, when an aircraft may need heavy maintenance before it can be re-leased.',
      related: ['aircraft-values', 'engine-financing', 'aircraft-abs', 'remarketing-risk'],
      maths: [{ title: 'Monthly reserves', expr: 'Reserves = Σ rate per hour × hours + Σ rate per cycle × cycles + fixed monthly rates' }],
    },

    {
      id: 'lease-rate-factor',
      term: 'Lease rate factor (LRF)',
      aliases: ['lease rate factor', 'LRF', 'lease rate', 'lessor yield'],
      chapter: 'transportation-finance',
      level: 'Intermediate',
      short: 'Monthly rent as a percentage of the asset\'s value: the quick measure of how much an aircraft or other leased asset earns.',
      body: '**LRF = monthly rent ÷ asset value.** A $50m aircraft renting for $350,000 a month has an LRF of 0.70%. New, popular aircraft lease at lower LRFs (their value is high and holds up); older aircraft at higher LRFs, because the lessor must earn its money back over less remaining life.\n\nLRFs move with interest rates (lessors\' funding costs) and with supply and demand for aircraft. The lessor\'s real return depends also on what the aircraft will be worth at the end of the lease (its **residual value**).',
      example: {
        intro: 'A lessor buys an aircraft for $50m and leases it for 12 years at $350,000 a month (0.70% LRF).',
        steps: [
          'Rent over 12 years: $50.4m in total.',
          'If the aircraft is worth $25m at the end, the lessor\'s unlevered return is about **5.6%** a year.',
          'If it is worth only $20m, the return falls to about **4.8%**: residual value matters a lot.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'p', label: 'Purchase price', min: 20, max: 150, step: 1, value: 50, unit: 'm' },
          { id: 'lrf', label: 'Lease rate factor', min: 0.5, max: 1.5, step: 0.01, value: 0.7, unit: 'pct', dp: 2 },
          { id: 'n', label: 'Lease term', min: 4, max: 15, step: 1, value: 12, unit: 'years' },
          { id: 'res', label: 'Value at lease end', min: 0, max: 80, step: 5, value: 50, fmt: (x) => x + '% of price' },
        ],
        draw(v, F) {
          const rent = v.p * v.lrf / 100, cfs = [-v.p];
          for (let m = 1; m <= v.n * 12; m++) cfs.push(rent + (m === v.n * 12 ? v.p * v.res / 100 : 0));
          const r = irrMonthly(cfs);
          return { stats: [{ label: 'Monthly rent', value: '$' + (rent * 1000).toFixed(0) + 'k' }, { label: 'Lessor\'s unlevered return', value: F.pct(Math.pow(1 + r, 12) - 1, 1), key: true }] };
        },
      },
      lender: ['The LRF compared with market levels for that type and age.', 'Rent coverage of debt service at the lessor\'s leverage.', 'Residual value assumptions.'],
      hear: ['"New narrowbodies are leasing at LRFs around 0.7%."', '"LRFs rose with interest rates."'],
      mixup: { title: 'Lease rate factor vs yield', text: 'The LRF is just rent ÷ value for one month. The lessor\'s yield (or IRR) also counts how long the rent lasts and what the aircraft is worth at the end.' },
      deeper: 'Lessors also look at their levered return (after borrowing) and at the spread between their yield and their cost of funds, which is why rising rates push LRFs up.',
      related: ['sale-and-leaseback', 'aviation-finance', 'aircraft-values', 'irr'],
      maths: [{ title: 'LRF and lessor return', expr: 'LRF = Monthly rent ÷ Asset value\n0 = −Price + Σ Rent ÷ (1 + r)^m + Residual ÷ (1 + r)^N   (r monthly; yearly = (1 + r)^12 − 1)' }],
    },

    {
      id: 'cape-town-convention',
      term: 'Cape Town Convention',
      aliases: ['Cape Town Convention', 'Cape Town', 'CTC', 'International Registry', 'IDERA', 'Alternative A'],
      chapter: 'transportation-finance',
      level: 'Intermediate',
      short: 'An international treaty that protects lenders and lessors of aircraft, engines and helicopters, by creating a global registry of their rights and faster remedies if the operator defaults.',
      body: 'Aircraft move between countries, so a creditor\'s rights must be recognised wherever the aircraft lands. The Cape Town Convention (2001) and its Aircraft Protocol create "international interests" registered on a single electronic **International Registry**, and give creditors standard remedies: repossession, export and deregistration.\n\nCountries choose which insolvency rules to apply. Under the strongest option ("Alternative A"), an insolvent airline must cure its defaults or give the aircraft back within a fixed waiting period (often 60 days). An **IDERA** (irrevocable deregistration and export request authorisation), filed with the local aviation authority, lets the creditor deregister and export the aircraft without the airline\'s cooperation.',
      example: {
        intro: 'An airline in a country applying Alternative A goes into insolvency, owing rent on a leased aircraft.',
        steps: [
          'The waiting period starts (say 60 days): the airline must cure all defaults and keep paying, or return the aircraft.',
          'If it doesn\'t, the lessor uses the IDERA to deregister and export the aircraft.',
          'In a country without these protections, the same process could take months or years in local courts.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'Strong Cape Town rules (Alternative A)', 'No effective protection'],
        rows: [
          ['Registering the creditor\'s rights', 'One international online registry', 'Local registers, varying by country'],
          ['If the airline becomes insolvent', 'Cure or return within a fixed waiting period', 'Depends on local courts'],
          ['Deregistration and export', 'IDERA lets the creditor act', 'May need the airline\'s cooperation or court orders'],
          ['Effect on financing', 'Lower risk, lower pricing (including export credit discounts)', 'Higher risk premium'],
        ],
      },
      lender: ['Whether the country has ratified the Convention and which insolvency option it applies.', 'How courts and aviation authorities have applied it in practice.', 'IDERA filed and registrations completed.'],
      hear: ['"The jurisdiction is Cape Town Alternative A with a 60-day waiting period."', '"Make sure the IDERA is filed before delivery."'],
      mixup: { title: 'Ratified vs applied in practice', text: 'Some countries ratified the Convention but have been slow or inconsistent in applying it during airline insolvencies. Investors and rating agencies look at actual track records, not just ratification.' },
      deeper: 'Industry groups monitor how countries comply in practice. Countries with good compliance help their airlines get cheaper financing, including discounts on export credit premiums.',
      related: ['aviation-finance', 'security-collateral', 'eca-financing', 'eetc'],
    },

    {
      id: 'lessee-credit',
      term: 'Lessee credit (airline credit analysis)',
      aliases: ['lessee credit', 'airline credit', 'airline credit analysis', 'EBITDAR', 'lease-adjusted leverage', 'CASK', 'RASK'],
      chapter: 'transportation-finance',
      level: 'Intermediate',
      short: 'Analysing how likely an airline (or other lessee) is to keep paying its rent, the first line of protection in any lease, loan or ABS.',
      body: 'Airlines are cyclical and capital-hungry: fuel, demand shocks and labour costs swing their profits. Analysts look at **liquidity** (cash and undrawn lines, often measured in months of costs), **lease-adjusted leverage** (debt plus lease obligations, compared with EBITDAR: EBITDA before rent), **unit economics** (revenue and cost per available seat-kilometre), market position, fleet plan and government support.\n\nIn a portfolio such as an [[aircraft-abs|aircraft ABS]], lessee credit is analysed one by one and as a whole: how many lessees, how concentrated, in which regions and of what credit quality.',
      example: {
        intro: 'An airline has $2bn of debt, $5bn of lease liabilities, $1.5bn of cash and $1.5bn of EBITDAR.',
        steps: [
          'Lease-adjusted net debt = $2bn + $5bn − $1.5bn = $5.5bn.',
          'Lease-adjusted net leverage = $5.5bn ÷ $1.5bn = **3.7x**.',
          'If cash covers, say, 3 months of operating costs, that buffer is the key question in a downturn.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'd', label: 'Debt', min: 0, max: 10, step: 0.5, value: 2, fmt: (x) => '$' + x.toFixed(1) + 'bn' },
          { id: 'l', label: 'Lease liabilities', min: 0, max: 15, step: 0.5, value: 5, fmt: (x) => '$' + x.toFixed(1) + 'bn' },
          { id: 'c', label: 'Cash', min: 0, max: 5, step: 0.25, value: 1.5, fmt: (x) => '$' + x.toFixed(2) + 'bn' },
          { id: 'e', label: 'EBITDAR', min: 0.25, max: 5, step: 0.25, value: 1.5, fmt: (x) => '$' + x.toFixed(2) + 'bn' },
        ],
        draw(v) {
          return { stats: [{ label: 'Lease-adjusted net debt', value: '$' + (v.d + v.l - v.c).toFixed(2) + 'bn' }, { label: 'Lease-adjusted net leverage', value: ((v.d + v.l - v.c) / v.e).toFixed(1) + 'x', key: true }] };
        },
      },
      lender: ['Liquidity runway in a demand shock.', 'Leverage including leases.', 'Cost position versus competitors.', 'Fleet age and fuel efficiency.', 'State support, ownership and strategic importance.'],
      hear: ['"They have about four months of liquidity."', '"Lease-adjusted leverage is 4x and rising."'],
      mixup: { title: 'EBITDA vs EBITDAR', text: 'EBITDAR adds back aircraft rent. Because airlines lease very different shares of their fleets, comparing leverage on an EBITDAR basis (with leases counted as debt) makes airlines comparable.' },
      deeper: 'Since IFRS 16, most leases appear on airlines\' balance sheets as lease liabilities, which simplifies the adjustment. Investors in aircraft portfolios also look at how lessees behaved in past crises: who paid, who deferred, who failed.',
      related: ['aircraft-abs', 'leverage-ratio', 'probability-of-default', 'remarketing-risk'],
      maths: [{ title: 'Lease-adjusted leverage', expr: 'Lease-adjusted net leverage = (Debt + Lease liabilities − Cash) ÷ EBITDAR' }],
    },

    {
      id: 'remarketing-risk',
      term: 'Remarketing risk',
      aliases: ['remarketing risk', 're-leasing risk', 'downtime', 'transition costs', 'repossession', 'lease end'],
      chapter: 'transportation-finance',
      level: 'Intermediate',
      short: 'The risk and cost of finding a new lessee when a lease ends or a lessee defaults: time off lease, transition costs and possibly a lower rent.',
      body: 'Every time an aircraft (or ship, railcar, container) changes lessee, money is lost: weeks or months with no rent (**downtime**), costs to repossess, ferry, repaint, reconfigure and maintain it (**transition costs**), and often a lower rent from the next lessee. Popular, younger assets re-lease quickly; older or niche types can sit idle or end up being sold for parts.\n\nIn an [[aircraft-abs|aircraft ABS]], the servicer\'s remarketing skill is central, and rating agencies model downtime and costs at each lease end and default.',
      example: {
        intro: 'An aircraft renting for $300,000 a month comes off lease.',
        steps: [
          '6 months of downtime: **$1.8m** of lost rent.',
          'Transition costs (maintenance, reconfiguration, ferry): **$1.5m**.',
          'New lease 10% lower ($270,000) for 8 years: **$2.88m** less rent (undiscounted). Total cost of the event: about **$6.2m**.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'r', label: 'Current monthly rent', min: 50, max: 800, step: 10, value: 300, fmt: (x) => '$' + x + 'k' },
          { id: 'd', label: 'Downtime', min: 0, max: 24, step: 1, value: 6, unit: 'months' },
          { id: 'tc', label: 'Transition costs', min: 0, max: 5, step: 0.1, value: 1.5, unit: 'm', dp: 1 },
          { id: 'cut', label: 'Lower rent on the next lease', min: 0, max: 40, step: 5, value: 10, fmt: (x) => x + '% for 8 years' },
        ],
        draw(v) {
          const lost = v.r * v.d / 1000, low = v.r * v.cut / 100 * 96 / 1000, tot = lost + v.tc + low;
          return { stats: [{ label: 'Lost rent while idle', value: '$' + lost.toFixed(2) + 'm' }, { label: 'Lower future rent', value: '$' + low.toFixed(2) + 'm' }, { label: 'Total cost of the event', value: '$' + tot.toFixed(2) + 'm', key: true }], note: 'Undiscounted. Rating agencies apply similar assumptions at every lease end and default.' };
        },
      },
      lender: ['Asset liquidity: number of operators, age, configuration.', 'The servicer\'s placement record and network.', 'Maintenance condition at return and reserves available.', 'Jurisdiction and repossession risk.'],
      hear: ['"Assume six months of downtime at each lease expiry."', '"The servicer placed all of its repossessed aircraft within a year."'],
      mixup: { title: 'Remarketing vs residual value', text: 'Remarketing risk is about the cost and income lost between leases. Residual value risk is about what the asset is worth when it is finally sold. Both are borne by the owner (or ABS investors), not the lessee.' },
      deeper: 'Lease expiry concentration matters: if many leases end in the same year (especially during a downturn), downtime and lower rents can hit together. Investors check the lease expiry profile of a portfolio.',
      related: ['aircraft-abs', 'aircraft-values', 'lessee-credit', 'maintenance-reserves'],
      maths: [{ title: 'Cost of a remarketing event', expr: 'Cost ≈ Rent × Downtime months + Transition costs + (Old rent − New rent) × Months of new lease', note: 'Discount each piece for a present value.' }],
    }
  );
})();
