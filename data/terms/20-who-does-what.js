/* Chapter 20: Who does what. Roles described plainly; no careers advice, pay or rankings. */
LIB.terms.push(
  {
    id: 'front-office',
    term: 'Front office',
    aliases: ['front office', 'coverage', 'relationship manager', 'investment banking', 'IBD', 'origination', 'deal team', 'private side', 'public side'],
    chapter: 'who-does-what',
    level: 'Beginner',
    short: 'The parts of a bank that deal directly with clients and generate revenue: advising, lending, structuring and selling deals, and trading.',
    body: 'The front office includes **coverage** bankers (who own the relationship with a set of clients), **product** teams (M&A, capital markets, leveraged finance, structured and asset finance, corporate lending), and **markets** teams ([[sales-and-trading|sales and trading]], structuring, research).\n\nIt is split by information: **private side** teams (advisers, lenders, deal teams) hold confidential client information; **public side** teams (traders, sales, research) must not, and information barriers keep them apart (see [[mnpi|MNPI]]).',
    example: {
      intro: 'Who in the front office works on a leasing company\'s aircraft ABS.',
      steps: [
        'Coverage: the banker who knows the leasing company brings in the opportunity.',
        'Structured finance: designs the deal, builds the cash-flow model, works with rating agencies and lawyers.',
        'Debt capital markets and syndicate: market the notes to investors and run the [[bond-issue|order book]].',
        'Sales and trading: support the notes in the secondary market after the deal.',
      ],
    },
    visual: {
      kind: 'compare',
      columns: ['Team', 'What it does', 'In a deal'],
      rows: [
        ['Coverage', 'Owns relationships with a group of clients', 'Spots needs, brings in product teams'],
        ['M&A', 'Advises on buying and selling companies', 'Runs the sale process'],
        ['Capital markets (ECM, DCM)', 'Raises equity and debt from investors', 'Prices and places the issue'],
        ['Leveraged and acquisition finance', 'Lends to and underwrites debt for indebted companies', 'Commits the financing'],
        ['Structured and asset finance', 'Builds financings around assets and cash flows', 'Designs tranches, models, works with rating agencies'],
        ['Sales and trading', 'Buys and sells securities with investors', 'Distributes and makes markets'],
        ['Research', 'Publishes analysis of companies and markets (public side)', 'Kept separate from deal teams'],
      ],
    },
    hear: ['"Coverage wants us on the pitch next week."', '"I\'m private side on that name, so don\'t send me research."'],
    mixup: {
      title: 'Front office vs "the business"',
      text: 'People often say "the business" to mean the front office: the revenue-generating teams that own the risks they take (the first line of defence). Middle and back office support and control them.',
    },
    deeper: 'Deal teams in investment banking are usually small and layered by experience: junior bankers build models and documents, mid-level bankers run the workstreams, and senior bankers manage the client and the key decisions. See [[middle-office|middle office]] and [[back-office|back office]].',
    related: ['middle-office', 'back-office', 'sales-and-trading', 'three-lines-of-defence'],
  },

  {
    id: 'middle-office',
    term: 'Middle office',
    aliases: ['middle office', 'product control', 'risk management function', 'treasury', 'valuation control', 'P&L'],
    chapter: 'who-does-what',
    level: 'Beginner',
    short: 'The teams that sit between the front office and operations: measuring and controlling risk, checking profits and valuations, and managing the bank\'s own funding.',
    body: 'Typical middle-office functions: **risk management** (credit, market, liquidity), **product control** (producing and explaining each desk\'s daily profit and loss, and independently checking the prices used), **treasury** (the bank\'s own funding, liquidity and interest rate risk), and, depending on the bank, compliance and finance.\n\nTheir job is independent oversight: the front office takes the risk; the middle office makes sure it is measured, valued and kept within [[risk-limits|limits]].',
    example: {
      intro: 'A trading desk reports a $2m profit for the day.',
      steps: [
        'Product control explains it: $1.5m from client trades, $0.5m from market moves on existing positions.',
        'It checks the closing prices against independent sources and finds one bond marked too high, cutting the profit to $1.8m.',
        'Market risk confirms the desk stayed within its [[var|VaR]] limit.',
      ],
    },
    visual: {
      kind: 'compare',
      columns: ['Team', 'What it does'],
      rows: [
        ['Credit risk', 'Approves and monitors lending and counterparty limits'],
        ['Market risk', 'Measures trading risk (sensitivities, VaR, stress) against limits'],
        ['Product control', 'Produces and explains daily P&L; independently verifies prices'],
        ['Treasury / ALM', 'Manages the bank\'s funding, liquidity and balance-sheet interest rate risk'],
        ['Valuation control', 'Sets valuation adjustments and checks models'],
      ],
    },
    hear: ['"Product control is querying yesterday\'s P&L."', '"Treasury charges the desk for the funding it uses."'],
    mixup: {
      title: 'Middle office vs back office',
      text: 'The middle office controls and measures (risk, P&L, valuation). The [[back-office|back office]] processes (settlement, payments, confirmations, records). Both are independent of the front office, but do different jobs.',
    },
    deeper: 'Treasury sets internal **funds transfer pricing**: it charges business lines for the money they use and credits them for the deposits they bring, so that each business\'s profit reflects the true cost of funding. That pricing shapes which deals look profitable.',
    related: ['front-office', 'back-office', 'risk-limits', 'three-lines-of-defence'],
  },

  {
    id: 'back-office',
    term: 'Back office (operations)',
    aliases: ['back office', 'operations', 'ops', 'loan operations', 'settlements team', 'reconciliation', 'confirmations', 'loan servicing'],
    chapter: 'who-does-what',
    level: 'Beginner',
    short: 'The operations teams that process and record everything the bank does: confirming and settling trades, moving payments, servicing loans, managing collateral and keeping the books straight.',
    body: 'Every deal the front office agrees has to actually happen: money moves, documents are filed, interest is calculated and paid, collateral is called, records are reconciled. That is the back office. **Loan operations** run drawdowns, interest payments and [[facility-agent|agency]] work; **settlements** complete trades ([[settlement]]); **collateral** teams run margin calls under [[csa|CSAs]]; **reconciliations** check that the bank\'s records match those of custodians and counterparties.\n\nMistakes here are [[operational-risk|operational risk]]: a missed payment or a wrong booking can cost real money, so controls are tight.',
    example: {
      intro: 'A $50m loan drawdown, from the operations side.',
      steps: [
        'Loan operations receive the borrower\'s drawdown request and check it against the agreement.',
        'They confirm all [[conditions-precedent|conditions precedent]] are signed off, then release the funds through the payment system.',
        'They set up the interest schedule; every period, they calculate the interest due using the rate fixing and the [[day-count|day count]].',
      ],
    },
    visual: {
      kind: 'flow',
      steps: [
        { title: 'Trade or loan agreed', text: 'The front office books the deal in the bank\'s systems.', who: 'Front office' },
        { title: 'Check and validate', text: 'Booking details are checked; P&L and risk pick it up.', who: 'Middle office' },
        { title: 'Confirm', text: 'Terms are confirmed with the counterparty.', who: 'Operations', docs: 'Confirmation' },
        { title: 'Settle or fund', text: 'Cash and securities move, or the loan is paid out.', who: 'Operations, payments' },
        { title: 'Service', text: 'Interest, fees, collateral and corporate actions are processed for the life of the deal.', who: 'Operations', time: 'Life of the deal' },
        { title: 'Reconcile', text: 'Records are checked against custodians, agents and counterparties.', who: 'Operations' },
      ],
    },
    hear: ['"Ops flagged a break on the reconciliation."', '"Loan ops need the rate-setting notice by 11am."'],
    mixup: {
      title: 'Back office vs IT',
      text: 'Operations runs the processes; technology builds and maintains the systems they use. Both are essential and work closely, but they are different teams.',
    },
    deeper: 'Much of operations is now automated, with people handling exceptions. In loan markets, settlement of loans traded between lenders still takes much longer than for bonds, because transfers need documents and consents.',
    related: ['middle-office', 'settlement', 'facility-agent', 'operational-risk'],
  },

  {
    id: 'deal-lawyers',
    term: 'Lawyers in a deal',
    aliases: ['lawyers', 'deal lawyers', 'counsel', 'company counsel', 'lenders\' counsel', 'issuer\'s counsel', 'underwriters\' counsel', 'legal due diligence', 'law firm'],
    chapter: 'who-does-what',
    level: 'Beginner',
    short: 'The outside law firms that negotiate and draft the documents, check the legal risks and give legal opinions. Usually each side has its own.',
    body: 'In a loan, the **borrower\'s counsel** acts for the company and the **lenders\' counsel** acts for the banks (and usually drafts the loan agreement). In a bond or securitisation, there are **issuer\'s counsel** and **underwriters\' counsel**, plus lawyers for the trustee and sometimes local counsel in each country where assets or companies sit.\n\nLawyers run **legal due diligence**, draft and negotiate documents, manage signing and the [[conditions-precedent|CP]] process, and give **legal opinions** that the documents are valid and enforceable (and, in securitisation, a [[true-sale|true sale]] opinion). The borrower or issuer usually pays the reasonable costs of the lenders\' or underwriters\' counsel.',
    example: {
      intro: 'Lawyers on an aircraft ABS.',
      steps: [
        'Issuer\'s counsel: drafts the main documents and the offering memorandum, and gives the key legal opinions.',
        'Underwriters\' counsel: reviews everything for the banks and manages disclosure risk in the offering memorandum.',
        'Local counsel in several countries: confirm the aircraft mortgages and lease transfers work under local law.',
      ],
    },
    visual: {
      kind: 'compare',
      columns: ['Deal', 'Lawyers on one side', 'Lawyers on the other side'],
      rows: [
        ['Bank loan', 'Borrower\'s counsel', 'Lenders\' counsel (drafts the agreement)'],
        ['Bond issue', 'Issuer\'s counsel', 'Underwriters\' counsel'],
        ['Securitisation', 'Issuer\'s / originator\'s counsel', 'Arrangers\' counsel; trustee\'s counsel'],
        ['M&A', 'Seller\'s counsel', 'Buyer\'s counsel'],
      ],
    },
    hear: ['"Lenders\' counsel will turn the draft by Monday."', '"We need a local law opinion on the share pledge."'],
    mixup: {
      title: 'Lawyers vs the bank\'s legal team',
      text: 'Outside counsel work deal by deal. The bank\'s in-house legal team advises the bank itself, approves positions on its standard terms, and supervises outside counsel.',
    },
    deeper: 'Juniors often run the "documents list" with the lawyers: who drafts what, which comments are outstanding, what is needed for signing. Understanding which issues are commercial (for the bankers to decide) and which are legal (for the lawyers) saves a lot of time.',
    related: ['conditions-precedent', 'true-sale', 'term-sheet', 'trustee'],
  },

  {
    id: 'trustee',
    term: 'Trustee',
    aliases: ['trustee', 'bond trustee', 'note trustee', 'security trustee', 'indenture trustee', 'paying agent', 'cash manager'],
    chapter: 'who-does-what',
    level: 'Beginner',
    short: 'An independent firm that holds rights on behalf of many investors in a bond or securitisation, and acts for them, especially if something goes wrong.',
    body: 'Thousands of bondholders can\'t each negotiate with an issuer or enforce on collateral. The **trustee** does it for them, under the bond documents (an "indenture" in the US, a trust deed elsewhere). A **security trustee** holds the [[security-collateral|collateral]] for all secured creditors.\n\nIn a [[securitisation]], the trustee receives reports, oversees that payments follow the [[waterfall]], and, after an event of default, acts on the instructions of a required share of noteholders. It doesn\'t make credit decisions or monitor the issuer\'s business: its role is set and limited by the documents. Related roles include the **paying agent** (distributing payments) and **cash manager** (running the deal\'s accounts).',
    example: {
      intro: 'An ABS defaults after its servicer fails.',
      steps: [
        'The trustee notifies noteholders that an event of default has occurred.',
        'Holders of the required share of the senior notes instruct it to accelerate the notes and enforce on the assets.',
        'The trustee acts on those instructions (usually only once indemnified for its costs), and distributes recoveries down the post-enforcement waterfall.',
      ],
    },
    visual: {
      kind: 'flow',
      steps: [
        { title: 'Appointed at closing', text: 'The trustee signs the trust documents and holds the investors\' rights (and often the security) for them.', who: 'Trustee, issuer', docs: 'Trust deed or indenture' },
        { title: 'Monitors reports', text: 'It receives monthly investor reports and certificates, and checks key items set out in the documents.', who: 'Trustee', time: 'Life of the deal' },
        { title: 'Handles consents', text: 'If the issuer wants to change terms, the trustee organises noteholder votes.', who: 'Trustee, noteholders' },
        { title: 'Default', text: 'After an event of default, it acts on instructions from the required noteholders: accelerating, enforcing, distributing recoveries.', who: 'Trustee, noteholders' },
      ],
    },
    hear: ['"We\'ll need trustee consent for that amendment."', '"The trustee won\'t act until it\'s indemnified."'],
    mixup: {
      title: 'Trustee vs agent',
      text: 'A [[facility-agent|facility agent]] administers a syndicated loan for a small group of lenders. A trustee represents a large, changing group of bondholders, holds rights on trust for them and is the one entity able to enforce on their behalf.',
    },
    deeper: 'Because trustees act only on instructions and are rarely paid much, they insist on indemnities before taking action. Documents specify how many noteholders (often 25% for some actions, a majority or more for others) must agree to direct the trustee.',
    related: ['securitisation', 'waterfall', 'facility-agent', 'deal-lawyers'],
  },

  {
    id: 'rating-agency',
    term: 'Rating agency',
    aliases: ['rating agency', 'rating agencies', 'credit rating agency', 'CRA', 'S&P', 'Moody\'s', 'Fitch', 'DBRS Morningstar', 'KBRA', 'rating committee', 'surveillance', 'methodology'],
    chapter: 'who-does-what',
    level: 'Beginner',
    short: 'A firm that publishes opinions on how likely companies, governments and debt securities are to be repaid, in the form of letter-grade credit ratings.',
    body: 'The largest agencies are S&P Global Ratings, Moody\'s and Fitch; in structured finance, others such as DBRS Morningstar and KBRA are also widely used. Most are paid by the issuer ("issuer pays"), a known conflict of interest that regulators supervise.\n\nEach agency publishes **methodologies** explaining how it rates each type of debt. For a structured deal, analysts study the pool, run it through stress scenarios, and test whether each [[tranche]] survives the stress for its target rating. A **rating committee** decides; after that, the agency keeps monitoring the rating (**surveillance**) for the life of the deal.',
    example: {
      intro: 'Rating an auto ABS.',
      steps: [
        'The arranger sends the agency years of loan performance data and the proposed structure.',
        'The agency estimates expected losses, then applies a multiple of them for each rating level: a AAA tranche must survive a much harsher scenario than a BBB one.',
        'Its cash-flow model checks each class against those stresses; the committee assigns the ratings, and a report is published.',
      ],
    },
    visual: {
      kind: 'flow',
      steps: [
        { title: 'Engagement', text: 'The issuer or arranger asks the agency to rate the deal and shares information.', who: 'Arranger, agency' },
        { title: 'Analysis', text: 'Analysts review the data, the originator, the servicer and the legal structure, applying the published methodology.', who: 'Agency analysts', docs: 'Data tape, legal documents' },
        { title: 'Stress and model', text: 'The pool is stressed for each rating level and the [[waterfall]] is modelled to see which tranches survive.', who: 'Agency analysts', docs: 'Cash-flow model' },
        { title: 'Rating committee', text: 'A committee reviews the analysis and votes on the ratings.', who: 'Agency committee' },
        { title: 'Publication', text: 'Ratings and a report are published when the deal is issued.', who: 'Agency' },
        { title: 'Surveillance', text: 'Performance is monitored; ratings can be upgraded, downgraded or placed on watch.', who: 'Agency', time: 'Life of the deal' },
      ],
    },
    hear: ['"We need two ratings for the senior notes."', '"The agency\'s new methodology could cost us a notch."'],
    mixup: {
      title: 'Solicited vs unsolicited rating',
      text: 'A solicited rating is requested (and usually paid for) by the issuer. An unsolicited rating is published by the agency on its own initiative. Investors usually rely on solicited ratings, where the agency has had full access to information.',
    },
    deeper: 'Agencies were heavily criticised after 2008 for rating complex mortgage securities too generously ([[gfc-2008|2008 crisis]]). Reforms in the US and EU registered and supervised agencies, required more disclosure, and in the EU encouraged issuers to use smaller agencies too. In structured finance, arrangers often compare how different agencies treat the same deal.',
    related: ['credit-rating', 'tranche', 'credit-enhancement', 'securitisation'],
  },

  {
    id: 'auditor',
    term: 'Auditor',
    aliases: ['auditor', 'auditors', 'external audit', 'audit opinion', 'clean opinion', 'qualified opinion', 'agreed-upon procedures', 'AUP', 'data tape'],
    chapter: 'who-does-what',
    level: 'Beginner',
    short: 'An independent accounting firm that checks a company\'s financial statements and gives an opinion on whether they present a true and fair view.',
    body: 'Companies of any size that borrow from banks or issue securities must usually have their accounts audited. The auditor tests the numbers, controls and estimates, and issues an **opinion**: "clean" (unqualified) if the statements are fairly presented; qualified, adverse or a disclaimer if not. Lenders often require audited accounts within a set time after year end as a [[covenant]].\n\nIn structured finance, accountants also perform **agreed-upon procedures** (AUP): checking a sample of the loans or leases in a pool against the original files, to confirm that the data the deal relies on (the "data tape") is accurate.',
    example: {
      intro: 'Before an auto ABS, accountants test the data tape of 10,000 loans.',
      steps: [
        'They pick a random sample of 100 loans.',
        'For each, they check about 20 fields (balance, interest rate, term, borrower location, car value) against the original documents.',
        'They report every difference found. The arranger investigates, fixes the tape and discloses the results.',
      ],
    },
    visual: {
      kind: 'compare',
      columns: ['Audit opinion', 'What it means', 'How lenders react'],
      rows: [
        ['Unqualified ("clean")', 'The statements are fairly presented', 'Normal'],
        ['Qualified', 'Fair except for a specific issue', 'Questions; possibly a covenant issue'],
        ['Adverse', 'The statements are materially misstated', 'Serious concern; often a default under the loan'],
        ['Disclaimer', 'The auditor couldn\'t gather enough evidence to give an opinion', 'Serious concern'],
        ['"Material uncertainty" about going concern', 'Doubt about whether the company can keep operating', 'Close review of liquidity and covenants'],
      ],
    },
    hear: ['"The audited accounts are due 120 days after year end."', '"AUP found three tape errors in the sample."'],
    mixup: {
      title: 'External vs internal audit',
      text: 'External auditors are independent firms checking a company\'s published accounts for shareholders and lenders. Internal audit is a team inside the company (the third line of defence) that checks its own controls for the board.',
    },
    deeper: 'An audit gives "reasonable", not absolute, assurance: it is based on samples and judgement. Lenders also ask for **comfort letters** from auditors on numbers used in bond offering documents.',
    related: ['income-statement', 'three-lines-of-defence', 'covenant', 'securitisation'],
  },

  {
    id: 'appraiser',
    term: 'Appraiser (valuer)',
    aliases: ['appraiser', 'appraisers', 'appraisal', 'appraisals', 'valuer', 'valuation report', 'desktop appraisal', 'lower of mean and median'],
    chapter: 'who-does-what',
    level: 'Beginner',
    short: 'An independent specialist who values assets, such as aircraft, ships or buildings, so lenders and investors know what their collateral is worth.',
    body: 'In asset finance, the value of the collateral drives everything: [[ltv|LTV]], [[advance-rate|advance rates]], [[covenant|covenants]], and ratings. Lenders therefore rely on independent appraisers rather than the borrower\'s own view. For aircraft, appraisers give several figures, such as **market value** (today, in current conditions) and **base value** (in a balanced market over time). A **desktop** appraisal uses data only; a **full** appraisal includes an inspection of the asset and its records.\n\nBecause appraisers disagree, deals often use **several appraisals** and a rule to combine them, for example the lower of their average (mean) and their middle value (median).',
    example: {
      intro: 'Three appraisers value the same aircraft at $48m, $50m and $55m.',
      steps: [
        'Mean = ($48m + $50m + $55m) ÷ 3 = **$51.0m**. Median = **$50.0m**.',
        'The documents use the lower of mean and median: **$50.0m**.',
        'With a $40m loan, LTV = $40m ÷ $50m = 80%. Using the highest appraisal alone would have shown 73%.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'a', label: 'Appraiser 1', min: 30, max: 70, step: 0.5, value: 48, unit: 'm', dp: 1 },
        { id: 'b', label: 'Appraiser 2', min: 30, max: 70, step: 0.5, value: 50, unit: 'm', dp: 1 },
        { id: 'c', label: 'Appraiser 3', min: 30, max: 70, step: 0.5, value: 55, unit: 'm', dp: 1 },
      ],
      draw(v, F) {
        const s = [v.a, v.b, v.c].sort((x, y) => x - y), mean = (v.a + v.b + v.c) / 3, med = s[1], used = Math.min(mean, med);
        return { stats: [{ label: 'Mean', value: '$' + mean.toFixed(2) + 'm' }, { label: 'Median', value: '$' + med.toFixed(1) + 'm' }, { label: 'Value used', value: '$' + used.toFixed(2) + 'm', key: true, note: 'LTV of a $40m loan: ' + F.pct(40 / used, 0) }] };
      },
    },
    hear: ['"We\'ll use the lower of mean and median of three appraisals."', '"Half-life base values came in below the purchase price."'],
    mixup: {
      title: 'Appraised value vs book value',
      text: 'Book value is the accounting figure after [[depreciation]]. Appraised value is an independent estimate of what the asset is worth in the market. They can differ a lot, and lenders care about the appraised value.',
    },
    deeper: 'Aircraft values are often quoted "half-life" (assuming the aircraft is midway between major maintenance events) or "maintenance-adjusted" (reflecting its actual maintenance condition). In shipping, valuations come from shipbrokers; in real estate, from chartered surveyors.',
    related: ['ltv', 'aviation-finance', 'shipping-finance', 'security-collateral'],
  }
);
