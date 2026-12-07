/* Deal builder: start from a financing need or an instrument, and see the process, the sizing,
   the risks and the protections a banker can propose.
   LIB.builder = { needs, blueprints, risks }.
   - needs: [{ id, title, text, options: [[blueprint id or term id, why]] }]
   - blueprints: [{ id, name, family, term, short, borrower, glance: [[label, value]], steps (flow), sizing: { intro, caption, inputs, draw },
                    risks: [[risk, what goes wrong, protections (rich text)]], package: [[item (rich), typical level]],
                    lookFor: [text], show: [text], keywords: [term ids] }]
   - risks: [{ id, title, text, protections: [[term id, how it helps]] }]
   All sizing tools are teaching models with invented numbers; levels describe general market practice. */
(function () {
  const irrMonthly = (cfs) => { let lo = -0.5, hi = 0.5; const f = (r) => cfs.reduce((s, c, t) => s + c / Math.pow(1 + r, t), 0); for (let k = 0; k < 120; k++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; } return (lo + hi) / 2; };
  const m1 = (x) => '$' + x.toFixed(1) + 'm';
  const m2 = (x) => '$' + x.toFixed(2) + 'm';
  const m0 = (x) => '$' + x.toFixed(0) + 'm';
  const yr = (x) => 'Y' + x;

  LIB.builder = {
    needs: [
      { id: 'working-capital', title: 'Fund day-to-day operations', text: 'Seasonal swings, stock and receivables, and a backstop for surprises.',
        options: [['rcf', 'The standard committed line for companies with steady earnings.'], ['abl', 'When receivables and stock are stronger than the earnings.']] },
      { id: 'acquisition', title: 'Buy a company', text: 'A private equity buyer, or a company making an acquisition.',
        options: [['acquisition-loan', 'Senior debt sized on the target\'s EBITDA.'], ['bridge-loan', 'Short-term money until bonds or shares can be issued.'], ['high-yield', 'Longer, fixed-rate debt with fewer covenants.'], ['private-credit', 'One lender or a small group: faster and more flexible, at a higher price.']] },
      { id: 'aircraft', title: 'Buy or refinance an aircraft', text: 'An airline or lessor financing one aircraft or engine.',
        options: [['aircraft-loan', 'A mortgage loan against the aircraft and its lease.'], ['sale-leaseback', 'Sell it to a lessor and lease it back.'], ['eca-financing', 'A loan guaranteed by an export credit agency.'], ['jolco', 'A Japanese operating lease with a call option.'], ['pdp-financing', 'Before delivery: funding the payments to the manufacturer.']] },
      { id: 'fleet', title: 'Refinance a fleet of leased aircraft', text: 'A lessor moving many aircraft to long-term funding.',
        options: [['aircraft-abs', 'Sell notes in tranches backed by the portfolio.'], ['warehouse', 'Fund aircraft as they are bought, until the ABS.']] },
      { id: 'ships', title: 'Buy or refinance ships', text: 'A shipowner financing one vessel or a fleet.',
        options: [['ship-loan', 'A bank loan against the ship.'], ['sale-leaseback', 'Sell to a lessor and charter it back.'], ['ship-lease-finance', 'Leasing company finance, often with higher leverage.']] },
      { id: 'originator', title: 'Fund a growing book of loans or leases', text: 'A lender or lessor whose assets grow every month.',
        options: [['warehouse', 'Revolving funding while the book builds up.'], ['abs-term', 'Refinance the book in the bond market.']] },
      { id: 'infrastructure', title: 'Build an infrastructure or energy asset', text: 'A wind farm, toll road, power plant or data centre.',
        options: [['project-finance', 'Long-term debt repaid only from the asset\'s cash flows.']] },
      { id: 'unlock', title: 'Raise cash from assets you own', text: 'Turn owned assets into cash without selling the business.',
        options: [['sale-leaseback', 'Sell and lease back.'], ['abl', 'Borrow against receivables and stock.'], ['nav-facility', 'For funds: borrow against the portfolio\'s value.']] },
      { id: 'fund', title: 'Give a fund short-term liquidity', text: 'A private equity or credit fund that needs cash before its investors pay in.',
        options: [['subscription-line', 'Borrow against investors\' uncalled commitments.'], ['nav-facility', 'Borrow against the value of the investments.']] },
    ],

    risks: [
      { id: 'earnings', title: 'Earnings fall', text: 'The business makes less than planned.', protections: [
        ['covenant-headroom', 'A leverage covenant set at a cushion to the plan gives lenders a say early.'],
        ['interest-cover-covenant', 'Checks that earnings still cover interest.'],
        ['equity-cure', 'Lets owners inject money to fix a breach, within limits.'],
        ['cash-trap', 'Stops cash going to shareholders while ratios are weak.']] },
      { id: 'value', title: 'The asset loses value', text: 'Ships, aircraft or property are worth less than the loan.', protections: [
        ['ltv-covenant', 'Tests the loan against fresh valuations, with a cure.'],
        ['amortisation', 'Repayments that keep the loan falling faster than the asset\'s value.'],
        ['cash-sweep', 'Uses spare cash to cut the balloon at maturity.'],
        ['tranche-ltv', 'In ABS: each tranche\'s share of the asset value.']] },
      { id: 'rates', title: 'Interest rates rise', text: 'Floating-rate interest jumps.', protections: [
        ['hedging-requirement', 'Fixes or caps the rate on most of the debt.'],
        ['interest-cover-covenant', 'Catches the squeeze that leverage tests miss.'],
        ['interest-rate-cap', 'A cap limits the rate paid, for an upfront premium.']] },
      { id: 'leakage', title: 'Cash leaks to the owners', text: 'Dividends or fees taken out before lenders are safe.', protections: [
        ['restricted-payments', 'Limits dividends to a basket built from actual earnings.'],
        ['cash-trap', 'Blocks distributions when ratios weaken.'],
        ['controlled-accounts', 'Income goes into accounts the lenders control.']] },
      { id: 'more-debt', title: 'The borrower takes on more debt', text: 'New creditors rank alongside or ahead.', protections: [
        ['debt-baskets', 'Allows new debt only within set baskets and ratio tests.'],
        ['negative-pledge', 'Stops security being given to other lenders.'],
        ['intercreditor-agreement', 'Fixes ranking and control if there is junior debt.']] },
      { id: 'liquidity', title: 'Cash runs short for a while', text: 'A late payment, a lessee default, a seasonal low.', protections: [
        ['reserve-account', 'Months of debt service set aside in advance.'],
        ['liquidity-facility', 'A bank promises to lend to cover interest for a period.'],
        ['minimum-liquidity-covenant', 'The borrower must always hold a cash buffer.']] },
      { id: 'owner', title: 'The owner changes', text: 'The company is sold to a weaker or unknown buyer.', protections: [
        ['change-of-control', 'Lenders can be repaid (or bondholders sell back at 101%).']] },
      { id: 'late', title: 'Lenders find out too late', text: 'Problems surface only when payments are missed.', protections: [
        ['information-covenants', 'Regular accounts, compliance certificates and asset reports.'],
        ['covenant-headroom', 'Maintenance tests with sensible headroom flag trouble early.'],
        ['covenant-lite', 'The contrast: what lenders give up without maintenance tests.']] },
      { id: 'enforce', title: 'You need to take control after a default', text: 'Repossess, sell or run the assets.', protections: [
        ['event-of-default', 'Defines when lenders can accelerate and enforce.'],
        ['security-collateral', 'Mortgages, pledges and assignments over what matters.'],
        ['controlled-accounts', 'Control of the cash from day one.'],
        ['cape-town-convention', 'For aircraft: fast, recognised repossession rights.']] },
      { id: 'elsewhere', title: 'The value sits in another company', text: 'The borrower is a holding company or a weak subsidiary.', protections: [
        ['guarantee', 'Guarantees from the companies that hold the assets and earn the cash.'],
        ['seniority', 'Where your claim ranks against other creditors.'],
        ['intercreditor-agreement', 'Contractual ranking between lender groups.']] },
      { id: 'shock', title: 'Something big and unexpected happens', text: 'A fire, a lost licence, a collapse in demand.', protections: [
        ['material-adverse-change', 'Lets lenders refuse new drawings, or sometimes call a default.'],
        ['event-of-default', 'Insolvency and other events let lenders act.'],
        ['waiver-and-amendment', 'How lenders agree a fix together.']] },
    ],

    blueprints: [
      /* ---------------- 1. Revolving credit facility ---------------- */
      {
        id: 'rcf', name: 'Revolving credit facility', family: 'Corporate loan', term: 'revolving-credit-facility',
        short: 'A committed line the company can draw, repay and draw again: the backstop for working capital and surprises.',
        borrower: 'Most companies with steady earnings, from mid-sized firms to large groups.',
        glance: [['Typical tenor', '3–5 years'], ['Pricing', 'Margin over SOFR on drawn amounts, plus a commitment fee on undrawn amounts'], ['Sized by', 'The peak cash need, within a leverage limit'], ['Security', 'Unsecured for strong companies; secured alongside term loans in leveraged deals']],
        steps: [
          { title: 'Mandate and size', text: 'The company and its relationship banks agree size, tenor and a pricing range.', who: 'Company treasury, coverage banker, lead bank', docs: 'Mandate letter, term sheet', time: 'Weeks 1–2' },
          { title: 'Credit approval', text: 'Each bank analyses the company and approves its share, looking at leverage, cash flow and the wider relationship.', who: 'Credit officers', docs: 'Credit paper', time: 'Weeks 2–4' },
          { title: 'Documentation', text: 'Lawyers draft the facility agreement, usually from a standard market template; covenants and fees are negotiated.', who: 'Lawyers, agent', docs: 'Facility agreement, fee letters', time: 'Weeks 3–6' },
          { title: 'Signing and conditions', text: 'Signing; the company delivers board approvals, legal opinions and KYC documents.', who: 'Company, agent', docs: 'Conditions precedent checklist', time: 'Week 6' },
          { title: 'Drawing and repaying', text: 'The company draws with a few days\' notice and repays and redraws as it needs.', who: 'Company, agent', docs: 'Drawing requests' },
          { title: 'Monitoring', text: 'Quarterly compliance certificates, annual reviews, extension requests near maturity.', who: 'Agent, lenders', docs: 'Compliance certificates' },
        ],
        sizing: {
          intro: 'The facility should cover the company\'s peak cash need with a buffer. Lenders then check that total debt, with the revolver fully drawn, stays inside their leverage limit.',
          caption: 'Teaching model: a 25% buffer on top of the peak need.',
          inputs: [
            { id: 'e', label: 'EBITDA', min: 10, max: 100, step: 1, value: 40, unit: 'm' },
            { id: 'd', label: 'Existing term debt', min: 0, max: 250, step: 5, value: 100, unit: 'm' },
            { id: 'p', label: 'Peak cash need in the year', min: 5, max: 60, step: 1, value: 25, unit: 'm' },
            { id: 'l', label: 'Lenders\' leverage limit (revolver fully drawn)', min: 2, max: 5, step: 0.25, value: 3.5, unit: 'x', dp: 2 },
          ],
          draw(v) {
            const need = v.p * 1.25, room = Math.max(0, v.l * v.e - v.d), size = Math.min(need, room);
            return {
              stats: [{ label: 'Peak need plus 25% buffer', value: m1(need) }, { label: 'Room under the leverage limit', value: m1(room) }, { label: 'Suggested size', value: m1(size), key: true }],
              bars: { height: 180, bars: [
                { label: 'Need + buffer', parts: [{ name: 'Amount', value: need, tone: 'grey' }] },
                { label: 'Leverage room', parts: [{ name: 'Amount', value: room, tone: 'grey' }] },
                { label: 'Facility', parts: [{ name: 'Amount', value: size, tone: 'red' }] },
              ], y: { format: (x) => '$' + x + 'm' }, tipFormat: m1, aria: 'Revolver size against need and leverage room' },
              note: (need <= room ? 'Limited by the cash need.' : 'Limited by the leverage limit: the company needs more than lenders will give.') + ' Leverage with the facility fully drawn: ' + ((v.d + size) / v.e).toFixed(2) + 'x.',
            };
          },
        },
        risks: [
          ['Earnings fall', 'Leverage rises, and the company draws the revolver when it is weakest.', '[[covenant-headroom|Leverage covenant]] with a 25–35% cushion; a [[material-adverse-change|MAC]] condition on new drawings.'],
          ['The revolver becomes long-term debt', 'Fully drawn for years, it funds losses or acquisitions rather than working capital.', 'A yearly clean-down in smaller deals; [[information-covenants|regular reporting]].'],
          ['Other creditors jump ahead', 'New secured debt takes the best assets.', '[[negative-pledge|Negative pledge]] and [[debt-baskets|debt limits]].'],
          ['The company is sold', 'A weaker owner loads it with debt.', '[[change-of-control|Change of control]] prepayment.'],
          ['Rates rise', 'Interest on drawn amounts eats into cash flow.', '[[interest-cover-covenant|Interest cover]] test.'],
        ],
        package: [['[[covenant-headroom|Maximum leverage]]', '3.0x–3.5x for mid-sized companies; none for strong investment-grade names'], ['[[interest-cover-covenant|Minimum interest cover]]', '3.0x–4.0x'], ['[[negative-pledge|Negative pledge]]', 'With a small general basket'], ['[[change-of-control|Change of control]]', 'Each lender may be repaid'], ['[[event-of-default|Cross-default]]', 'Threshold sized to the company'], ['[[information-covenants|Reporting]]', 'Annual and quarterly accounts, compliance certificates']],
        lookFor: ['Stable cash flow and moderate leverage', 'How much of the line will be used, and when (seasonality)', 'The rest of the relationship: cash management, hedging and bond business that make a low-margin revolver worthwhile', 'Credit rating or equivalent quality'],
        show: ['A monthly cash forecast showing the peak need', 'Leverage with the revolver fully drawn', 'Headroom on each covenant in a downside case', 'The bank\'s return on capital including other business with the client'],
        keywords: ['revolving-credit-facility', 'margin', 'loan-fees', 'syndication', 'facility-agent', 'covenant', 'working-capital', 'leverage-ratio'],
      },

      /* ---------------- 2. Acquisition (LBO) loan ---------------- */
      {
        id: 'acquisition-loan', name: 'Acquisition (LBO) term loan', family: 'Leveraged finance', term: 'leveraged-finance',
        short: 'Debt that helps a private equity fund buy a company, repaid from the company\'s own cash flow.',
        borrower: 'A new holding company set up by the private equity buyer (the sponsor).',
        glance: [['Typical tenor', 'Term loan A: 5–6 years, amortising. Term loan B: about 7 years, repaid at maturity'], ['Pricing', 'SOFR plus a margin set by risk, plus upfront fees'], ['Sized by', 'Leverage (debt ÷ EBITDA) and interest cover'], ['Security', 'Shares and assets of the group; guarantees from material subsidiaries']],
        steps: [
          { title: 'Sponsor bids', text: 'The private equity fund bids for the company and asks banks for financing to back its bid.', who: 'Sponsor, M&A advisers, leveraged finance bankers', docs: 'Information memorandum, model', time: 'Weeks 1–4' },
          { title: 'Underwriting', text: 'Banks commit to provide all the debt on "certain funds" terms, with the right to adjust pricing later if markets demand it (flex).', who: 'Leveraged finance, credit committee', docs: 'Commitment letter, term sheet, fee and flex letters', time: 'Weeks 3–6' },
          { title: 'Acquisition signed', text: 'The sponsor signs the purchase; the financing is committed.', who: 'Sponsor, seller', docs: 'Sale and purchase agreement' },
          { title: 'Syndication', text: 'Banks sell most of the loan to CLOs, funds and other banks through a roadshow and bookbuilding.', who: 'Syndicate desk, sales', docs: 'Lender presentation, ratings', time: 'Weeks 6–10' },
          { title: 'Closing', text: 'Approvals arrive, the loan is funded and the purchase completes.', who: 'Agent, lawyers', docs: 'Facility agreement, intercreditor agreement, security documents' },
          { title: 'Life of the loan', text: 'Quarterly reporting, cash sweeps, add-on acquisitions within the baskets, then refinancing or a sale.', who: 'Agent, lenders', docs: 'Compliance certificates' },
        ],
        sizing: {
          intro: 'Lenders size the debt at the lower of two limits: a multiple of EBITDA (leverage) and the amount whose interest the EBITDA covers comfortably (interest cover). The sponsor pays the rest of the price in equity.',
          caption: 'Teaching model: fees and cash ignored.',
          inputs: [
            { id: 'e', label: 'EBITDA', min: 20, max: 100, step: 1, value: 50, unit: 'm' },
            { id: 'mult', label: 'Purchase price (× EBITDA)', min: 6, max: 15, step: 0.5, value: 10, unit: 'x', dp: 1 },
            { id: 'l', label: 'Maximum leverage', min: 3, max: 7, step: 0.25, value: 5, unit: 'x', dp: 2 },
            { id: 'r', label: 'Interest rate', min: 5, max: 12, step: 0.25, value: 8, unit: 'pct', dp: 2 },
            { id: 'icr', label: 'Minimum interest cover', min: 1.5, max: 3.5, step: 0.25, value: 2, unit: 'x', dp: 2 },
          ],
          draw(v, F) {
            const byL = v.l * v.e, byI = v.e / (v.icr * v.r / 100), debt = Math.min(byL, byI), price = v.mult * v.e, eq = Math.max(0, price - debt);
            return {
              stats: [{ label: 'Debt capacity', value: m0(debt), key: true }, { label: 'Limited by', value: byL <= byI ? 'Leverage' : 'Interest cover' }, { label: 'Sponsor equity', value: m0(eq) + ' (' + F.pct(eq / price, 0) + ')' }],
              bars: { height: 200, bars: [{ label: 'Purchase price ' + m0(price), parts: [{ name: 'Debt', value: Math.min(debt, price), tone: 'ink' }, { name: 'Equity', value: eq, tone: 'fill' }] }], y: { format: (x) => '$' + x + 'm' }, tipFormat: m0, aria: 'Purchase price split between debt and equity' },
              note: 'Debt allowed by leverage: ' + m0(byL) + '. By interest cover: ' + m0(byI) + '.',
            };
          },
        },
        risks: [
          ['Earnings fall after the deal', 'High leverage leaves little room; cash flow may not cover interest.', '[[covenant-headroom|Leverage covenant]] (or a springing test if [[covenant-lite|covenant-lite]]), limits on [[equity-cure|equity cures]], a [[cash-sweep|cash sweep]].'],
          ['Rates rise', 'Floating-rate interest jumps.', '[[hedging-requirement|Hedging requirement]] and [[interest-cover-covenant|interest cover]].'],
          ['Cash leaks to the sponsor', 'Dividends or fees are taken out before debt is repaid.', '[[restricted-payments|Restricted payments]] limits.'],
          ['More debt is added later', 'Add-on acquisitions funded with debt ranking alongside.', '[[debt-baskets|Debt baskets]] with an incurrence test; [[intercreditor-agreement|intercreditor]] terms for any junior debt.'],
          ['EBITDA is flattered', 'Generous add-backs make leverage look lower than it is.', 'Caps on add-backs; an independent quality-of-earnings report.'],
          ['Value sits in subsidiaries', 'The borrower is a holding company.', '[[guarantee|Upstream guarantees]] with a coverage test, share pledges.'],
        ],
        package: [['[[covenant-headroom|Maximum net leverage]]', '25–35% cushion, stepping down (springing only, if covenant-lite)'], ['[[cash-sweep|Excess cash flow sweep]]', '50%, stepping down to 25% and 0%'], ['[[debt-baskets|Ratio debt]]', 'Pro forma leverage at or below the closing level'], ['[[restricted-payments|Restricted payments]]', 'Builder basket of 50% of net income'], ['[[hedging-requirement|Hedging]]', '50–75% of the term loan for 2–3 years'], ['[[guarantee|Guarantor coverage]]', 'Often 80% of EBITDA and assets']],
        lookFor: ['Sponsor quality and the size of its equity cheque', 'Free cash flow conversion and how fast leverage falls', 'Quality of EBITDA and add-backs', 'Documentation: baskets, covenants, flexibility', 'Pricing and fees against comparable deals'],
        show: ['The model with base, downside and upside cases', 'Leverage and interest cover each year, with covenant headroom', 'Sources and uses of funds at closing', 'A quality-of-earnings report and comparable deals'],
        keywords: ['lbo', 'leveraged-finance', 'private-equity', 'term-loan', 'underwriting', 'syndication', 'ebitda', 'enterprise-value'],
      },

      /* ---------------- 3. Asset-based loan ---------------- */
      {
        id: 'abl', name: 'Asset-based loan (ABL)', family: 'Corporate loan', term: 'asset-based-lending',
        short: 'A revolving loan sized every month by the value of receivables and stock, for companies whose assets are stronger than their earnings.',
        borrower: 'Distributors, retailers, manufacturers, and companies in a turnaround.',
        glance: [['Typical tenor', '3–5 years'], ['Pricing', 'Usually lower than a cash-flow loan to the same company, since the assets limit losses'], ['Sized by', 'A borrowing base: eligible assets × advance rates − reserves'], ['Security', 'First-ranking security over receivables, stock and collection accounts']],
        steps: [
          { title: 'Field exam and appraisal', text: 'Specialists audit the receivables and stock; an appraiser values the stock on a liquidation basis.', who: 'ABL lender, field examiners, appraiser', docs: 'Field exam report, stock appraisal', time: 'Weeks 1–4' },
          { title: 'Set the borrowing base', text: 'Agree what is eligible (for example invoices under 90 days old, no related-party invoices), the advance rates and reserves.', who: 'Lender, borrower', docs: 'Term sheet' },
          { title: 'Documents and account control', text: 'Security over receivables, stock and bank accounts; customers are told to pay into controlled accounts.', who: 'Lawyers', docs: 'Credit agreement, account control agreements', time: 'Weeks 4–6' },
          { title: 'Monthly certificate', text: 'The borrower reports its eligible assets; the amount it can borrow updates.', who: 'Borrower, agent', docs: 'Borrowing base certificate' },
          { title: 'Monitoring', text: 'Field exams once or twice a year; covenants and cash dominion spring if availability falls.', who: 'Lender' },
        ],
        sizing: {
          intro: 'The loan can never be larger than the borrowing base: 85% of eligible receivables, plus 85% of what the stock would fetch in an orderly liquidation, minus reserves. Here 90% of receivables are eligible.',
          caption: 'Teaching model: 90% of receivables eligible; 85% advance rates.',
          inputs: [
            { id: 'r', label: 'Receivables', min: 10, max: 120, step: 5, value: 50, unit: 'm' },
            { id: 'i', label: 'Stock at cost', min: 0, max: 80, step: 5, value: 30, unit: 'm' },
            { id: 'n', label: 'Liquidation value of stock (% of cost)', min: 30, max: 90, step: 5, value: 60, fmt: (x) => x + '%' },
            { id: 'res', label: 'Reserves (rent, taxes, disputes)', min: 0, max: 10, step: 0.5, value: 2, unit: 'm', dp: 1 },
            { id: 'line', label: 'Facility size', min: 20, max: 150, step: 5, value: 60, unit: 'm' },
          ],
          draw(v) {
            const rec = v.r * 0.9 * 0.85, inv = v.i * v.n / 100 * 0.85, bb = Math.max(0, rec + inv - v.res), avail = Math.min(bb, v.line);
            return {
              stats: [{ label: 'Borrowing base', value: m2(bb) }, { label: 'Facility size', value: m0(v.line) }, { label: 'Can borrow (the lower)', value: m2(avail), key: true }],
              bars: { height: 180, bars: [
                { label: 'Borrowing base', parts: [{ name: 'Receivables', value: rec, tone: 'ink' }, { name: 'Stock', value: inv, tone: 'grey' }, { name: 'Facility size', value: 0, tone: 'fill' }] },
                { label: 'Facility', parts: [{ name: 'Receivables', value: 0, tone: 'ink' }, { name: 'Stock', value: 0, tone: 'grey' }, { name: 'Facility size', value: v.line, tone: 'fill' }] },
              ], y: { format: (x) => '$' + x + 'm' }, tipFormat: m2, aria: 'Borrowing base against facility size' },
              note: 'Receivables give ' + m2(rec) + ', stock ' + m2(inv) + ', minus ' + m2(v.res) + ' of reserves. ' + (bb < v.line ? 'The borrowing base limits the loan.' : 'The facility size limits the loan.'),
            };
          },
        },
        risks: [
          ['Customers don\'t pay', 'Invoices go unpaid or are disputed.', '[[eligibility-criteria|Eligibility criteria]] (age, concentration, no disputed or related-party invoices) and a reserve for credit notes.'],
          ['Stock is worth less than thought', 'In a liquidation it sells at a discount.', 'Advance on liquidation value, not cost; regular appraisals.'],
          ['Cash is diverted', 'Collections never reach the lender.', '[[controlled-accounts|Controlled accounts and springing cash dominion]].'],
          ['Reporting errors or fraud', 'The borrowing base is overstated.', '[[information-covenants|Borrowing base certificates]] and field exams.'],
          ['Losses drain liquidity', 'The company borrows to fund losses.', 'Springing [[interest-cover-covenant|fixed charge cover]] and a minimum availability.'],
        ],
        package: [['Borrowing base', 'Receivables 80–90%, stock up to 85% of liquidation value, minus reserves'], ['[[interest-cover-covenant|Springing fixed charge cover]]', '≥ 1.0x when availability is below 10–12.5% of the line'], ['[[controlled-accounts|Cash dominion]]', 'Springs at the same trigger'], ['[[information-covenants|Reporting]]', 'Monthly borrowing base certificate; weekly when availability is low'], ['Field exams', 'Once or twice a year']],
        lookFor: ['Quality and spread of customers', 'History of credit notes and returns', 'Type of stock and how easily it sells', 'Controls and reporting systems', 'The turnaround or growth story behind the need'],
        show: ['Aged receivables and stock reports', 'Borrowing base forecast through the year', 'Availability in a downside case', 'Field exam and appraisal results'],
        keywords: ['asset-based-lending', 'advance-rate', 'haircut', 'eligibility-criteria', 'working-capital', 'revolving-credit-facility', 'controlled-accounts'],
      },

      /* ---------------- 4. Warehouse ---------------- */
      {
        id: 'warehouse', name: 'Warehouse facility', family: 'Structured finance', term: 'warehouse-facility',
        short: 'A revolving loan to a special company that holds new loans or leases while they build up, until they are refinanced in a term securitisation.',
        borrower: 'An SPV owned by a lender, lessor or originator: consumer and auto lenders, aircraft or equipment lessors.',
        glance: [['Typical tenor', '2–3 years to draw, then repayment'], ['Pricing', 'SOFR plus a margin, plus fees on undrawn amounts'], ['Sized by', 'An advance rate on eligible assets, after concentration limits'], ['Security', 'The assets, the SPV\'s shares and its accounts']],
        steps: [
          { title: 'Data and due diligence', text: 'The bank studies the originator\'s history (defaults, recoveries, prepayments) and visits its operations.', who: 'Structurer, credit', docs: 'Loan-level data, static pools, operational review', time: 'Weeks 1–6' },
          { title: 'Structure', text: 'Agree eligibility criteria, concentration limits, advance rates and triggers.', who: 'Structurer, originator', docs: 'Term sheet' },
          { title: 'SPV and transfer', text: 'Assets are sold to an SPV (a true sale), which borrows under the warehouse.', who: 'Lawyers', docs: 'Sale agreement, servicing agreement, credit agreement, legal opinions' },
          { title: 'Funding new assets', text: 'Each time new assets are added, the originator submits a borrowing base report and draws.', who: 'Originator, agent', docs: 'Borrowing base report' },
          { title: 'Monthly reporting', text: 'The servicer reports performance; triggers are tested.', who: 'Servicer, agent', docs: 'Servicer report' },
          { title: 'Takeout', text: 'The assets are refinanced in a term ABS; the warehouse is repaid and starts filling again.', who: 'DCM, structurer' },
        ],
        sizing: {
          intro: 'Lenders advance a percentage of the eligible assets. Assets above a concentration limit (for example, too much exposure to one borrower or lessee) get no advance at all. The originator funds the rest: its first-loss money.',
          caption: 'Teaching model.',
          inputs: [
            { id: 'p', label: 'Assets in the warehouse', min: 100, max: 1500, step: 50, value: 500, unit: 'm' },
            { id: 's', label: 'Largest single borrower or lessee', min: 5, max: 40, step: 1, value: 22, fmt: (x) => x + '% of assets' },
            { id: 'lim', label: 'Concentration limit', min: 5, max: 30, step: 1, value: 15, fmt: (x) => x + '%' },
            { id: 'a', label: 'Advance rate', min: 50, max: 95, step: 5, value: 70, fmt: (x) => x + '%' },
          ],
          draw(v) {
            const ex = Math.max(0, (v.s - v.lim) / 100 * v.p), el = v.p - ex, loan = el * v.a / 100, own = el - loan;
            return {
              stats: [{ label: 'Excess concentration', value: m1(ex) }, { label: 'Warehouse loan', value: m1(loan), key: true }, { label: 'Originator\'s own money', value: m1(own + ex) }],
              split: { format: m1, parts: [{ label: 'Warehouse loan', value: loan, tone: 'ink' }, { label: 'Originator first loss', value: own, tone: 'fill' }, { label: 'Excess concentration (no advance)', value: ex, tone: 'red' }] },
              note: 'Effective advance on all assets: ' + (loan / v.p * 100).toFixed(1) + '%.',
            };
          },
        },
        risks: [
          ['Assets perform badly', 'Defaults rise and the pool shrinks.', 'Performance [[trigger|triggers]] that stop new drawings and send all cash to the lender.'],
          ['Concentration', 'One borrower, lessee or region dominates.', '[[eligibility-criteria|Concentration limits]]: the excess gets no advance.'],
          ['The ABS market closes', 'No takeout, so the warehouse becomes long-term funding.', 'Repayment and a higher margin after the drawing period; a [[cash-sweep|cash sweep]].'],
          ['The originator fails', 'Who collects the payments?', 'A backup [[servicer]], [[controlled-accounts|controlled collection accounts]], a [[true-sale|true sale]] to the SPV.'],
          ['Asset values fall', 'For leases and aircraft, the collateral is worth less.', 'Regular appraisals and an [[ltv-covenant|LTV test]].'],
        ],
        package: [['[[advance-rate|Advance rate]]', 'Higher for granular, proven assets (e.g. 85–90% for prime auto loans), lower for lumpy ones (e.g. 65–75% for aircraft)'], ['[[eligibility-criteria|Concentration limits]]', 'Single obligor, lessee, country, asset type'], ['Performance [[trigger|triggers]]', 'Delinquency, default and excess spread levels'], ['[[controlled-accounts|Collection accounts]]', 'Controlled by the agent'], ['First loss', 'The originator funds what the advance rate leaves']],
        lookFor: ['The originator\'s record and underwriting standards', 'Historical losses and prepayments by vintage', 'Servicing quality and backup arrangements', 'A credible path to the term market'],
        show: ['Static pool data (losses by vintage)', 'Borrowing base and concentration analysis', 'Stress cases on the pool', 'The plan for term deals and their timing'],
        keywords: ['warehouse-facility', 'spv', 'true-sale', 'advance-rate', 'eligibility-criteria', 'servicer', 'trigger', 'securitisation'],
      },

      /* ---------------- 5. Term ABS ---------------- */
      {
        id: 'abs-term', name: 'Term securitisation (ABS)', family: 'Structured finance', term: 'securitisation',
        short: 'Bonds sold to investors, backed by a pool of loans or leases and paid from their cash flows, split into tranches of different risk.',
        borrower: 'An SPV that buys the pool from the originator.',
        glance: [['Typical life', 'Weighted average life of 1–5 years depending on the assets'], ['Pricing', 'A spread over the benchmark for each tranche, tighter for senior ones'], ['Sized by', 'Rating stresses: how much loss each tranche must survive'], ['Security', 'The pool, the SPV\'s accounts, and the structure itself']],
        steps: [
          { title: 'Pool and data', text: 'Select the assets; prepare loan-level data and historical performance.', who: 'Originator, structurer', docs: 'Data tape, static pools', time: 'Weeks 1–4' },
          { title: 'Rating analysis', text: 'Agencies set base-case losses and stresses; the structurer sizes the tranches.', who: 'Structurer, rating agencies', docs: 'Cash-flow model, rating presentations', time: 'Weeks 3–8' },
          { title: 'Documentation', text: 'Offering circular, sale and servicing agreements, trust deed; accountants check the data.', who: 'Lawyers, auditors, trustee', docs: 'Offering circular, transaction documents' },
          { title: 'Marketing', text: 'Investor presentation and roadshow; investors run their own models.', who: 'Syndicate, sales', docs: 'Investor presentation, model' },
          { title: 'Pricing and closing', text: 'Bookbuilding and pricing of each tranche; at closing the SPV buys the pool with the proceeds.', who: 'Syndicate, originator', docs: 'Final offering circular' },
          { title: 'Life of the deal', text: 'Monthly investor reports, payments through the waterfall, trigger tests until the notes are repaid.', who: 'Servicer, trustee', docs: 'Investor reports' },
        ],
        sizing: {
          intro: 'Each tranche must survive a multiple of the base-case loss: higher ratings need bigger multiples. The protection a tranche needs (its credit enhancement) sets how big the layers below it must be. Credit for excess spread reduces what\'s needed.',
          caption: 'Teaching model: A, BBB and BB multiples set at 60%, 40% and 30% of the AAA multiple.',
          inputs: [
            { id: 'loss', label: 'Base-case cumulative loss', min: 1, max: 10, step: 0.5, value: 4, unit: 'pct', dp: 1 },
            { id: 'm', label: 'AAA stress multiple', min: 3, max: 7, step: 0.5, value: 5, unit: 'x', dp: 1 },
            { id: 'xs', label: 'Credit for excess spread', min: 0, max: 3, step: 0.5, value: 0, unit: 'pct', dp: 1 },
          ],
          draw(v, F) {
            const ce = [1, 0.6, 0.4, 0.3].map((k) => Math.min(100, Math.max(0, k * v.m * v.loss - v.xs)));
            const aaa = 100 - ce[0], a = ce[0] - ce[1], bbb = ce[1] - ce[2], bb = ce[2] - ce[3], eq = ce[3];
            const p = (x) => x.toFixed(1) + '%';
            return {
              stats: [{ label: 'AAA', value: p(aaa), key: true }, { label: 'A', value: p(a) }, { label: 'BBB', value: p(bbb) }, { label: 'BB', value: p(bb) }, { label: 'Equity', value: p(eq) }],
              split: { format: (x) => '$' + (x * 5).toFixed(0) + 'm', parts: [{ label: 'Senior (AAA)', value: aaa, tone: 'ink' }, { label: 'Mezzanine (A and BBB)', value: a + bbb, tone: 'grey' }, { label: 'Junior (BB)', value: bb, tone: 'fill' }, { label: 'Equity', value: eq, tone: 'red' }] },
              note: 'On a $500m pool. AAA credit enhancement: ' + p(ce[0]) + ' (survives ' + (ce[0] / v.loss).toFixed(1) + '× base-case losses after excess spread credit).',
            };
          },
        },
        risks: [
          ['Losses exceed expectations', 'Junior tranches absorb them; seniors are at risk only in severe stress.', 'Subordination sized to [[rating-stress|rating stresses]], [[excess-spread|excess spread]], [[overcollateralisation|overcollateralisation]].'],
          ['Collections arrive late', 'Delinquencies cut cash temporarily.', 'A [[reserve-account|liquidity reserve]] or [[liquidity-facility|liquidity facility]].'],
          ['Performance worsens over time', 'Cash keeps going to junior tranches while the pool deteriorates.', 'Loss and delinquency [[trigger|triggers]] that switch to sequential payment.'],
          ['The servicer fails', 'Collections stop.', 'A backup [[servicer]], [[controlled-accounts|controlled accounts]], replacement triggers.'],
          ['The originator goes bankrupt', 'Its creditors claim the pool.', '[[true-sale|True sale]] to a bankruptcy-remote [[spv|SPV]], with legal opinions.'],
          ['Interest rate mismatch', 'Fixed-rate loans fund floating-rate notes.', 'An interest rate swap or cap inside the SPV.'],
        ],
        package: [['[[credit-enhancement|Credit enhancement]]', 'Sized per rating: AAA tranches typically survive several times the base-case loss'], ['[[trigger|Performance triggers]]', 'Cumulative loss, delinquency, reserve levels'], ['[[reserve-account|Reserve account]]', 'Often around 0.5–1.5% of the pool'], ['[[risk-retention|Risk retention]]', '5% kept by the originator under EU, UK and US rules'], ['[[servicer|Servicer]] replacement', 'On default or loss of rating']],
        lookFor: ['The originator\'s record and loss data', 'Break-even multiples for their tranche', 'How stable the WAL and principal window are', 'Structure: triggers, reserves, sequential or pro rata payment', 'Spread against comparable deals'],
        show: ['Static pool loss curves', 'Tranche cash flows and WAL under a grid of default and prepayment speeds', 'Break-even loss multiples', 'Pool stratification tables'],
        keywords: ['securitisation', 'abs', 'tranche', 'spv', 'true-sale', 'credit-enhancement', 'rating-stress', 'wal', 'excess-spread', 'servicer'],
      },

      /* ---------------- 6. Secured aircraft loan ---------------- */
      {
        id: 'aircraft-loan', name: 'Secured aircraft loan', family: 'Transportation finance', term: 'aviation-finance',
        short: 'A loan to buy or refinance one aircraft on lease to an airline, secured by a mortgage on the aircraft and an assignment of the lease.',
        borrower: 'A special company owned by a lessor (or an airline) that owns the one aircraft.',
        glance: [['Typical tenor', 'Up to 10–12 years, often with a balloon'], ['Pricing', 'Margin set by the lessee, the aircraft and the lessor'], ['Sized by', 'LTV, and the rent covering debt service'], ['Security', 'Aircraft mortgage, lease assignment, SPV shares, insurances']],
        steps: [
          { title: 'Credit analysis', text: 'Analyse the airline, the aircraft (type, age, how easily it re-leases) and the lessor.', who: 'Aviation finance banker, credit', docs: 'Independent appraisals, airline accounts', time: 'Weeks 1–3' },
          { title: 'Term sheet and approval', text: 'Agree LTV, tenor, balloon, pricing and covenants; credit committee approves.', who: 'Banker, credit committee', docs: 'Term sheet, credit paper', time: 'Weeks 2–4' },
          { title: 'Documentation', text: 'Loan agreement, aircraft mortgage, lease assignment, share pledge, notices to the airline, insurance endorsements.', who: 'Lawyers in each country involved', docs: 'Loan and security documents, legal opinions', time: 'Weeks 4–8' },
          { title: 'Registration', text: 'Register the mortgage on the aircraft register and the international interests under the Cape Town Convention.', who: 'Lawyers', docs: 'Registrations' },
          { title: 'Drawdown', text: 'Conditions met; funds go to the seller or repay the old loan.', who: 'Agent' },
          { title: 'Monitoring', text: 'Rent paid into a controlled account; annual appraisals; insurance renewals; airline reporting.', who: 'Agent, lender', docs: 'Appraisals, insurance certificates' },
        ],
        sizing: {
          intro: 'Lenders start from the aircraft\'s appraised value (the LTV limit) and check that the lease rent covers the loan\'s yearly payments. A balloon left at maturity keeps payments down but leaves value risk at the end.',
          caption: 'Teaching model: 12-year loan, yearly payments, aircraft value falling 4% of its original value each year.',
          inputs: [
            { id: 'v', label: 'Aircraft value', min: 20, max: 120, step: 1, value: 50, unit: 'm' },
            { id: 'ltv', label: 'Loan-to-value', min: 50, max: 90, step: 5, value: 80, fmt: (x) => x + '%' },
            { id: 'b', label: 'Balloon at maturity', min: 0, max: 50, step: 5, value: 30, fmt: (x) => x + '% of the loan' },
            { id: 'r', label: 'Interest rate', min: 3, max: 9, step: 0.25, value: 6, unit: 'pct', dp: 2 },
            { id: 'lrf', label: 'Lease rate factor (monthly rent ÷ value)', min: 0.5, max: 1.2, step: 0.05, value: 0.7, unit: 'pct', dp: 2 },
          ],
          draw(v, F) {
            const n = 12, r = v.r / 100, L = v.v * v.ltv / 100, B = L * v.b / 100;
            const pay = (L - B / Math.pow(1 + r, n)) * r / (1 - Math.pow(1 + r, -n));
            const rent = v.v * v.lrf / 100 * 12, bal = [], val = [];
            for (let t = 0; t <= n; t++) {
              bal.push([t, L * Math.pow(1 + r, t) - pay * (Math.pow(1 + r, t) - 1) / r]);
              val.push([t, v.v * (1 - 0.04 * t)]);
            }
            const cover = rent / pay;
            return {
              stats: [{ label: 'Loan', value: m1(L) }, { label: 'Yearly debt service', value: m1(pay) }, { label: 'Rent ÷ debt service', value: cover.toFixed(2) + 'x', key: true }, { label: 'Balloon ÷ value at maturity', value: F.pct(B / val[n][1], 0) }],
              line: { height: 220, series: [{ name: 'Aircraft value', label: 'Value', points: val, tone: 'grey', dash: true }, { name: 'Loan balance', label: 'Loan', points: bal, tone: 'ink' }],
                x: { min: 0, max: n, format: yr, tipFormat: (x) => 'Year ' + x, label: 'Years' }, y: { min: 0, max: Math.ceil(v.v / 10) * 10, format: (x) => '$' + x + 'm' }, tipFormat: m1, aria: 'Loan balance against aircraft value' },
              note: cover >= 1 ? 'The rent covers the loan payments.' : 'The rent doesn\'t cover the loan payments: lower the LTV, raise the balloon, or the lessor must top up.',
            };
          },
        },
        risks: [
          ['The airline stops paying', 'Rent stops; repossession takes time and money.', '[[cape-town-convention|Cape Town]] rights, a [[reserve-account|reserve]], a [[controlled-accounts|controlled rent account]], sometimes a [[guarantee|lessor guarantee]].'],
          ['The aircraft loses value', 'At default or at the balloon, it is worth less than the loan.', '[[ltv-covenant|LTV test]] with cure, repayments that track depreciation, a [[cash-sweep|sweep]] near lease end.'],
          ['The lease ends before the loan', 'Re-leasing risk and downtime.', 'A conservative balloon, a [[cash-trap|cash trap]] before lease expiry, a [[remarketing-risk|remarketing]] plan.'],
          ['Poor maintenance condition', 'A worn aircraft is worth much less.', 'Assignment of [[maintenance-reserves|maintenance reserves]] and return conditions.'],
          ['Uninsured loss', 'The aircraft is destroyed.', 'Hull insurance (often at least 110% of the loan) with the lender as loss payee.'],
          ['Rates rise', 'Floating-rate loan, fixed rent.', '[[hedging-requirement|Hedging]] for the full term.'],
        ],
        package: [['[[ltv-covenant|Maximum LTV]]', 'Often 75–85% at closing, tested against appraisals'], ['Rent cover', 'Rent at least equal to debt service'], ['[[cash-trap|Cash trap]]', 'Before lease expiry, or if the airline defaults'], ['Insurance', 'Hull at least 110% of the loan; lender as loss payee'], ['[[hedging-requirement|Hedging]]', 'Swap for the full term']],
        lookFor: ['Aircraft type: number of operators, age, demand', 'Airline credit and country', 'Lease term against loan term', 'The lessor\'s record and support'],
        show: ['Appraisals (base and current market values)', 'Loan balance against projected value each year', 'Rent against debt service', 'Downside: airline default, downtime, re-lease rent and value'],
        keywords: ['aviation-finance', 'aircraft-values', 'lease-rate-factor', 'cape-town-convention', 'lessee-credit', 'maintenance-reserves', 'remarketing-risk', 'ltv'],
      },

      /* ---------------- 7. Aircraft ABS ---------------- */
      {
        id: 'aircraft-abs', name: 'Aircraft portfolio ABS', family: 'Transportation finance', term: 'aircraft-abs',
        short: 'Notes backed by a portfolio of leased aircraft, sold to investors in tranches, to refinance a lessor\'s fleet at a fixed long-term cost.',
        borrower: 'An issuer (with one SPV per aircraft) part-owned by the lessor, which also services the aircraft.',
        glance: [['Typical portfolio', '10–30 aircraft'], ['Tranches', 'Series A, B and C notes, plus equity (E-notes)'], ['Sized by', 'LTV per tranche, and debt service cover from lease rents'], ['Security', 'The aircraft-owning SPVs, leases, rents and reserves']],
        steps: [
          { title: 'Select the portfolio', text: 'Pick aircraft from a warehouse or the lessor\'s balance sheet; spread lessees and countries.', who: 'Lessor, structurer', time: 'Weeks 1–4' },
          { title: 'Appraisals and data', text: 'Three appraisers value each aircraft; collect lease, maintenance and lessee data.', who: 'Appraisers, lessor', docs: 'Appraisal reports, lease summaries' },
          { title: 'Model and ratings', text: 'A cash-flow model of rents, re-leasing, downtime and sales; agencies stress lessee defaults and values.', who: 'Structurer, rating agencies', docs: 'Cash-flow model' },
          { title: 'Documents', text: 'Indenture, servicing agreement, transfer of the aircraft SPVs, liquidity facility.', who: 'Lawyers, trustee, liquidity provider', docs: 'Transaction documents' },
          { title: 'Marketing and pricing', text: 'Roadshow to insurers and asset managers; each series is priced.', who: 'Syndicate, sales', docs: 'Offering memorandum, investor presentation' },
          { title: 'Servicing', text: 'The lessor collects rent, re-leases and sells aircraft; monthly reports; DSCR and LTV triggers tested.', who: 'Servicer, trustee', docs: 'Monthly reports' },
        ],
        sizing: {
          intro: 'Total notes are the lower of an LTV cap (here 85% of appraised value) and what the net lease rents can service at the required DSCR. Notes are then filled in order: Series A up to 65% LTV, Series B up to 77%, Series C up to 85%.',
          caption: 'Teaching model: 10% of rent goes to costs; 6% average coupon; notes repaid straight-line over the profile.',
          inputs: [
            { id: 'v', label: 'Portfolio appraised value', min: 300, max: 2000, step: 50, value: 1000, unit: 'm' },
            { id: 'lrf', label: 'Average lease rate factor (monthly)', min: 0.6, max: 1.4, step: 0.05, value: 1, unit: 'pct', dp: 2 },
            { id: 'd', label: 'Required DSCR', min: 1, max: 1.6, step: 0.05, value: 1.2, unit: 'x', dp: 2 },
            { id: 'n', label: 'Repayment profile', min: 10, max: 25, step: 1, value: 20, unit: 'years' },
          ],
          draw(v, F) {
            const net = v.v * v.lrf / 100 * 12 * 0.9, byD = net / (v.d * (1 / v.n + 0.06)), cap = 0.85 * v.v, D = Math.min(byD, cap);
            const A = Math.min(D, 0.65 * v.v), B = Math.min(D - A, 0.12 * v.v), C = D - A - B;
            return {
              stats: [{ label: 'Total notes', value: m0(D), key: true }, { label: 'Total LTV', value: F.pct(D / v.v, 0) }, { label: 'Limited by', value: byD <= cap ? 'Rent cover (DSCR)' : 'LTV cap' }],
              split: { format: m0, parts: [{ label: 'Series A', value: A, tone: 'ink' }, { label: 'Series B', value: B, tone: 'grey' }, { label: 'Series C', value: C, tone: 'red' }, { label: 'Equity', value: v.v - D, tone: 'fill' }] },
              note: 'Net rent ' + m0(net) + ' a year. Notes the rent can support at ' + v.d.toFixed(2) + 'x: ' + m0(byD) + '.',
            };
          },
        },
        risks: [
          ['Lessees default', 'Rent stops on several aircraft at once in a downturn.', '[[liquidity-facility|Liquidity facility]] (often about 9 months of interest), lessee concentration limits, DSCR [[trigger|triggers]].'],
          ['Values fall', 'Notes exceed aircraft values; sales recover less.', '[[tranche-ltv|LTV by tranche]] with repayments faster than depreciation; LTV triggers.'],
          ['Leases expire in a weak market', 'Downtime and lower rents.', 'Spread-out lease expiries; [[cash-trap|cash trap]] and [[cash-sweep|turbo sweep]] after triggers; the servicer\'s [[remarketing-risk|remarketing]] record.'],
          ['Servicer conflicts', 'The lessor also manages its own fleet: who gets the best lessees?', 'Non-discrimination clauses; the lessor keeps part of the equity ([[risk-retention|risk retention]]).'],
          ['Maintenance costs', 'Heavy checks drain cash.', '[[maintenance-reserves|Maintenance reserves]] collected and held in the structure.'],
        ],
        package: [['[[tranche-ltv|LTV ladder]]', 'Series A often 60–70%; all notes 80–90% of appraised value'], ['DSCR [[trigger|triggers]]', 'Around 1.15x–1.25x: cash diverted to Series A'], ['[[liquidity-facility|Liquidity facility]]', 'About 9 months of interest on the senior notes'], ['[[cash-sweep|Turbo sweep]]', 'After a set date or a trigger'], ['Concentration limits', 'Lessee, country and aircraft type, also on re-leasing']],
        lookFor: ['LTV by tranche and how fast it falls', 'Portfolio mix and lessee spread', 'The servicer\'s record through downturns', 'Break-even analysis for each series'],
        show: ['Aircraft list with appraisals, lessees and lease expiries', 'Cash flows and LTVs in base and stress cases', 'Break-even lessee defaults and value falls', 'Comparison with recent deals'],
        keywords: ['aircraft-abs', 'tranche-ltv', 'aircraft-values', 'lease-rate-factor', 'lessee-credit', 'remarketing-risk', 'liquidity-facility', 'servicer'],
      },

      /* ---------------- 8. Ship loan ---------------- */
      {
        id: 'ship-loan', name: 'Ship mortgage loan', family: 'Transportation finance', term: 'shipping-finance',
        short: 'A loan secured by a mortgage on one or more ships, repaid from their earnings, with a balloon at maturity.',
        borrower: 'A shipowner, through one company per vessel, guaranteed by the parent.',
        glance: [['Typical tenor', '5–7 years, repaid on a 12–18 year profile'], ['Pricing', 'Margin set by the owner, vessel age and charter cover'], ['Sized by', 'LTV, and the vessel\'s cash break-even against market rates'], ['Security', 'Ship mortgage, assignments of earnings, insurances and charters, guarantees']],
        steps: [
          { title: 'Credit analysis', text: 'Owner\'s record and liquidity, vessel type and age, charters, market outlook.', who: 'Shipping banker, credit', docs: 'Valuations, fleet list, accounts', time: 'Weeks 1–3' },
          { title: 'Term sheet and approval', text: 'LTV, repayment profile, balloon, covenants and pricing.', who: 'Banker, credit committee', docs: 'Term sheet, credit paper' },
          { title: 'Documentation', text: 'Loan agreement, ship mortgage, assignments of earnings, insurances and charters, guarantees, account pledges.', who: 'Lawyers', docs: 'Loan and security documents' },
          { title: 'Delivery and drawdown', text: 'The mortgage is registered under the ship\'s flag; funds are paid at delivery.', who: 'Lawyers, agent', docs: 'Mortgage registration' },
          { title: 'Monitoring', text: 'Quarterly repayments, value tests, minimum liquidity, insurance and class certificates.', who: 'Agent, lender', docs: 'Valuations, compliance certificates' },
        ],
        sizing: {
          intro: 'The loan is a percentage of the vessel\'s value, repaid as if over 15 years but due after 6, leaving a balloon. The key number is the **cash break-even**: the daily charter rate the ship must earn to pay its running costs and the loan.',
          caption: 'Teaching model: 355 earning days a year; value falls 4% of the original value each year.',
          inputs: [
            { id: 'v', label: 'Vessel value', min: 10, max: 100, step: 1, value: 50, unit: 'm' },
            { id: 'ltv', label: 'Loan-to-value', min: 40, max: 80, step: 5, value: 60, fmt: (x) => x + '%' },
            { id: 'r', label: 'Interest rate', min: 3, max: 10, step: 0.25, value: 7, unit: 'pct', dp: 2 },
            { id: 'c', label: 'Charter rate per day', min: 8000, max: 40000, step: 1000, value: 20000, fmt: (x) => '$' + x.toLocaleString('en-US') },
            { id: 'o', label: 'Running costs per day', min: 4000, max: 12000, step: 500, value: 7000, fmt: (x) => '$' + x.toLocaleString('en-US') },
          ],
          draw(v, F) {
            const L = v.v * v.ltv / 100, prin = L / 15, ds = prin + L * v.r / 100, cash = (v.c - v.o) * 355 / 1e6;
            const be = v.o + ds * 1e6 / 355, bal = [], val = [];
            for (let t = 0; t <= 6; t++) { bal.push([t, L - prin * t]); val.push([t, v.v * (1 - 0.04 * t)]); }
            return {
              stats: [{ label: 'Loan', value: m1(L) }, { label: 'Cash break-even per day', value: '$' + Math.round(be).toLocaleString('en-US'), key: true }, { label: 'DSCR in year 1', value: (cash / ds).toFixed(2) + 'x' }, { label: 'Balloon ÷ value in year 6', value: F.pct(bal[6][1] / val[6][1], 0) }],
              line: { height: 210, series: [{ name: 'Vessel value', label: 'Value', points: val, tone: 'grey', dash: true }, { name: 'Loan balance', label: 'Loan', points: bal, tone: 'ink' }],
                x: { min: 0, max: 6, format: yr, tipFormat: (x) => 'Year ' + x, label: 'Years' }, y: { min: 0, max: Math.ceil(v.v / 10) * 10, format: (x) => '$' + x + 'm' }, tipFormat: m1, aria: 'Loan balance against vessel value' },
              note: v.c >= be ? 'The charter covers the break-even with $' + Math.round(v.c - be).toLocaleString('en-US') + ' a day to spare.' : 'The charter rate is below the break-even: the owner must fund the gap from its own cash.',
            };
          },
        },
        risks: [
          ['Freight rates fall', 'Earnings drop below the cash break-even.', 'Charter cover with strong charterers; [[minimum-liquidity-covenant|minimum liquidity]]; a [[cash-trap|cash trap]].'],
          ['Vessel values fall', 'The ship is worth less than the loan.', '[[ltv-covenant|Value maintenance clause]] with cure; repayments; a [[cash-sweep|sweep]].'],
          ['Refinancing the balloon', 'The market may be weak at maturity.', 'A conservative balloon; a repayment profile shorter than the ship\'s useful life.'],
          ['Earnings diverted', 'Charter hire is paid elsewhere.', 'Assignments of earnings and charters; a pledged [[controlled-accounts|earnings account]].'],
          ['Loss of the ship', 'Casualty or pollution liability.', 'Hull and liability insurance assigned to the lender.'],
          ['Environmental rules', 'Older, less efficient ships lose value and charters.', 'Age limits at maturity; emissions reporting.'],
        ],
        package: [['[[ltv-covenant|Value maintenance]]', 'Vessel value at least 125–140% of the loan'], ['[[minimum-liquidity-covenant|Minimum liquidity]]', 'For example $0.5–1m per vessel, or a % of debt'], ['Repayment profile', '12–18 years to zero, balloon at year 5–7'], ['Earnings and insurance assignments', 'Lender as loss payee'], ['[[guarantee|Parent guarantee]]', 'From the owning group']],
        lookFor: ['The owner\'s history and liquidity through cycles', 'Charter cover and charterer quality', 'Vessel age, design and fuel efficiency', 'Cash break-even against long-term average rates'],
        show: ['Fleet list with values, charters and debt', 'Cash break-even per vessel per day', 'Downside at cycle-low rates and values', 'LTV profile to maturity'],
        keywords: ['shipping-finance', 'ship-lease-finance', 'ltv', 'ltv-covenant', 'minimum-liquidity-covenant', 'dscr', 'amortisation', 'security-collateral'],
      },

      /* ---------------- 9. Project finance ---------------- */
      {
        id: 'project-finance', name: 'Project finance loan', family: 'Project finance', term: 'project-finance',
        short: 'Long-term debt to build and run one asset (a wind farm, a toll road, a power plant), repaid only from that asset\'s cash flows.',
        borrower: 'A project company owned by sponsors, with no claim on the sponsors once the project is complete.',
        glance: [['Typical tenor', '15–25 years, usually ending before the main contracts'], ['Pricing', 'Margin rising over time; commitment fees during construction'], ['Sized by', 'DSCR on forecast cash flows, capped by gearing (debt ÷ project cost)'], ['Security', 'All project assets, contracts, accounts and shares']],
        steps: [
          { title: 'Contracts and permits', text: 'Sponsors secure the site, permits and key contracts: construction, operation, and offtake (who buys the output).', who: 'Sponsors, advisers', docs: 'Construction, operation and offtake contracts', time: 'Months' },
          { title: 'Due diligence', text: 'Independent technical, market, legal and insurance advisers review the project for the lenders.', who: 'Lenders\' advisers', docs: 'Due diligence reports' },
          { title: 'Model and sizing', text: 'Debt is sized so the DSCR stays above the target in every period; the model is audited.', who: 'Banks, model auditor', docs: 'Financial model, model audit' },
          { title: 'Financial close', text: 'Credit approvals, documents signed, equity committed, conditions met.', who: 'Sponsors, lenders, lawyers', docs: 'Facility agreements, direct agreements, intercreditor agreement' },
          { title: 'Construction', text: 'Drawings against certified costs; equity goes in first or alongside; completion tests.', who: 'Technical adviser, agent', docs: 'Drawdown certificates' },
          { title: 'Operations', text: 'Revenues flow through the account waterfall; reserve, lock-up and sweep tested every six months.', who: 'Agent, operator', docs: 'Compliance certificates' },
        ],
        sizing: {
          intro: 'Each period\'s debt payment is set at the cash flow divided by the target DSCR ("sculpting"), and the debt is whatever those payments can repay. It is also capped at a share of the project cost (gearing). The lower of the two wins; sponsors fund the rest.',
          caption: 'Teaching model: flat yearly cash flow; 80% maximum gearing.',
          inputs: [
            { id: 'cf', label: 'Cash available for debt service (per year)', min: 10, max: 50, step: 1, value: 28, unit: 'm' },
            { id: 'n', label: 'Debt tenor', min: 10, max: 25, step: 1, value: 18, unit: 'years' },
            { id: 'r', label: 'Interest rate', min: 3, max: 9, step: 0.25, value: 6, unit: 'pct', dp: 2 },
            { id: 'd', label: 'Target DSCR', min: 1.1, max: 1.6, step: 0.05, value: 1.3, unit: 'x', dp: 2 },
            { id: 'cost', label: 'Project cost', min: 150, max: 500, step: 10, value: 300, unit: 'm' },
          ],
          draw(v, F) {
            const r = v.r / 100, af = (1 - Math.pow(1 + r, -v.n)) / r, byD = v.cf / v.d * af, cap = 0.8 * v.cost, D = Math.min(byD, cap);
            const pay = D / af, bal = [];
            for (let t = 0; t <= v.n; t++) bal.push([t, Math.max(0, D * Math.pow(1 + r, t) - pay * (Math.pow(1 + r, t) - 1) / r)]);
            return {
              stats: [{ label: 'Debt', value: m0(D), key: true }, { label: 'Gearing', value: F.pct(D / v.cost, 0) }, { label: 'Sponsor equity', value: m0(v.cost - D) }, { label: 'Limited by', value: byD <= cap ? 'DSCR' : 'Gearing cap' }],
              line: { height: 200, directLabels: false, series: [{ name: 'Debt outstanding', points: bal, tone: 'ink', area: true }], x: { min: 0, max: v.n, format: yr, tipFormat: (x) => 'Year ' + x, label: 'Years after completion' }, y: { min: 0, max: Math.ceil(v.cost * 0.85 / 50) * 50, format: (x) => '$' + x + 'm' }, tipFormat: m1, aria: 'Debt outstanding over time' },
              note: 'Yearly debt service ' + m1(pay) + '; DSCR ' + (v.cf / pay).toFixed(2) + 'x.',
            };
          },
        },
        risks: [
          ['Construction delay or overrun', 'Costs rise and revenue starts late.', 'A fixed-price, fixed-date construction contract with delay penalties; a contingency budget; [[guarantee|completion support]] from sponsors.'],
          ['Lower output or prices', 'Cash flow comes in below forecast.', 'DSCR sizing with a margin; [[cash-trap|lock-up]]; [[reserve-account|DSRA]]; long-term offtake contracts.'],
          ['Operating problems', 'Breakdowns, higher costs.', 'An experienced operator; a [[reserve-account|maintenance reserve]]; insurance.'],
          ['Rates rise', 'Floating-rate debt over 15–25 years.', '[[hedging-requirement|Hedging]] close to 100% for the life of the debt.'],
          ['Sponsors take cash too early', 'Distributions before the project proves itself.', '[[restricted-payments|Distribution tests]], a [[cash-trap|lock-up]], and a completion test before any distribution.'],
          ['Counterparty or political risk', 'The buyer of the output or the government fails to pay or changes the rules.', 'Strong offtakers; political risk insurance; [[eca-financing|export credit]] or development bank participation.'],
        ],
        package: [['Sizing DSCR', '1.20x–1.40x depending on how strong the contracts are'], ['[[cash-trap|Lock-up DSCR]]', '1.10x–1.20x'], ['Default DSCR', '1.05x–1.10x'], ['[[reserve-account|DSRA]]', '6 months of debt service'], ['[[hedging-requirement|Hedging]]', 'Most of the debt, for most of its life'], ['[[controlled-accounts|Account waterfall]]', 'All revenue through controlled accounts']],
        lookFor: ['Strength of the contracts and counterparties', 'Technology and construction risk', 'DSCR in downside cases', 'Sponsor quality and equity commitment'],
        show: ['An audited financial model with sculpted debt', 'DSCR profile in base and downside cases (lower output, higher costs, delay)', 'Due diligence reports', 'Sources and uses of funds during construction'],
        keywords: ['project-finance', 'dscr', 'cash-trap', 'reserve-account', 'hedging-requirement', 'guarantee', 'controlled-accounts', 'npv'],
      },

      /* ---------------- 10. Sale and leaseback ---------------- */
      {
        id: 'sale-leaseback', name: 'Sale and leaseback', family: 'Transportation finance', term: 'sale-and-leaseback',
        short: 'The owner sells an asset (often a new aircraft) to a lessor and leases it back, raising its full value without taking a loan.',
        borrower: 'An airline or shipowner sells and leases back; the lessor buys.',
        glance: [['Typical term', '8–12 years for new aircraft; 5–10 years for ships'], ['Cost', 'Set by the lease rate factor: monthly rent ÷ price'], ['Sized by', 'The asset\'s market value'], ['Security', 'The lessor owns the asset; deposits and the lease protect it']],
        steps: [
          { title: 'Request for proposals', text: 'The airline asks lessors to bid for aircraft delivering in a given period.', who: 'Airline treasury, lessors', docs: 'Request for proposals' },
          { title: 'Bids and selection', text: 'Lessors bid a price and a lease rate factor; the airline picks the best mix of cost and terms.', who: 'Airline, lessors', docs: 'Letter of intent' },
          { title: 'Documents', text: 'Assignment of the purchase rights, lease agreement, delivery and return conditions.', who: 'Lawyers', docs: 'Lease, purchase agreement assignment' },
          { title: 'Delivery', text: 'The manufacturer delivers to the lessor, which pays the price; the airline takes the aircraft on lease.', who: 'Manufacturer, lessor, airline', docs: 'Bill of sale, acceptance certificate' },
          { title: 'During the lease', text: 'Monthly rent, maintenance reserves or return conditions, insurance.', who: 'Lessor, airline' },
          { title: 'Lease end', text: 'Return in agreed condition, an extension, or a sale.', who: 'Lessor, airline', docs: 'Return conditions' },
        ],
        sizing: {
          intro: 'The seller raises the full price, against perhaps 80% from a secured loan. In exchange it pays rent and gives up the asset\'s value at the end. The lessor\'s return depends on the rent and on what the asset is worth when the lease ends.',
          caption: 'Teaching model: unlevered lessor return, monthly rents.',
          inputs: [
            { id: 'p', label: 'Price', min: 20, max: 150, step: 1, value: 50, unit: 'm' },
            { id: 'lrf', label: 'Lease rate factor (monthly rent ÷ price)', min: 0.5, max: 1.2, step: 0.05, value: 0.7, unit: 'pct', dp: 2 },
            { id: 'n', label: 'Lease term', min: 5, max: 15, step: 1, value: 12, unit: 'years' },
            { id: 'res', label: 'Value at lease end', min: 0, max: 80, step: 5, value: 50, fmt: (x) => x + '% of price' },
          ],
          draw(v, F) {
            const rent = v.p * v.lrf / 100, cfs = [-v.p];
            for (let m = 1; m <= v.n * 12; m++) cfs.push(rent + (m === v.n * 12 ? v.p * v.res / 100 : 0));
            const irr = Math.pow(1 + irrMonthly(cfs), 12) - 1;
            return {
              stats: [{ label: 'Cash raised by the seller', value: m1(v.p), key: true }, { label: 'Monthly rent', value: '$' + (rent * 1000).toFixed(0) + 'k' }, { label: 'Lessor\'s return', value: F.pct(irr, 1) }],
              bars: { height: 170, bars: [{ label: 'Sale and leaseback', parts: [{ name: 'Cash raised', value: v.p, tone: 'ink' }] }, { label: 'Secured loan at 80%', parts: [{ name: 'Cash raised', value: v.p * 0.8, tone: 'grey' }] }], y: { format: (x) => '$' + x + 'm' }, tipFormat: m1, aria: 'Cash raised: sale and leaseback against a secured loan' },
              note: 'The sale and leaseback raises ' + m1(v.p * 0.2) + ' more cash than an 80% loan, at the cost of the rent and the residual value.',
            };
          },
        },
        risks: [
          ['The lessee defaults', 'The lessor must repossess and re-lease.', 'A security deposit or [[letter-of-credit|letter of credit]], [[maintenance-reserves|maintenance reserves]], [[cape-town-convention|Cape Town]] rights, [[lessee-credit|lessee credit]] analysis.'],
          ['Residual value', 'The asset is worth less at lease end.', 'A conservative price; popular aircraft types; return conditions.'],
          ['Paying too much', 'A price above market value raises the lessor\'s risk.', 'Independent appraisals; compare the price with base value.'],
          ['For the seller: less flexibility', 'Fixed rent for years; no share in any rise in value.', 'Extension and purchase options; a mix of owned and leased fleet.'],
        ],
        package: [['Security deposit', 'Often 1–3 months of rent, or a letter of credit'], ['[[maintenance-reserves|Maintenance reserves]]', 'For weaker lessees; strong ones may pay none'], ['Return conditions', 'Minimum maintenance status at return'], ['Insurance', 'Hull and liability, with the lessor as loss payee'], ['Cross-default between leases', 'Across the lessee\'s other leases with the same lessor']],
        lookFor: ['Lessee credit and fleet plans', 'Demand for the aircraft type', 'Price against appraised value', 'Rent against the lessor\'s funding cost'],
        show: ['The lessor\'s return under different residual values', 'For the airline: all-in cost against a loan or ECA financing', 'Lease rate factors in recent comparable deals'],
        keywords: ['sale-and-leaseback', 'lease-rate-factor', 'aircraft-values', 'lessee-credit', 'maintenance-reserves', 'remarketing-risk', 'eca-financing', 'jolco'],
      },
    ],
  };
})();
