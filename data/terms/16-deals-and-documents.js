/* Chapter 16: Deals and documents. Describes standard market practice only; no bank's internal procedures. */
LIB.terms.push(
  {
    id: 'nda',
    term: 'NDA (non-disclosure agreement)',
    aliases: ['NDA', 'non-disclosure agreement', 'confidentiality agreement', 'CA'],
    chapter: 'deals-and-documents',
    level: 'Beginner',
    short: 'A contract in which one party promises to keep the other\'s confidential information secret and use it only for an agreed purpose.',
    body: 'Almost every deal starts with an NDA. Before a company shares its accounts, contracts or fleet data with a bank, a buyer or an investor, it wants a legal promise that the information won\'t leak or be used for anything else.\n\nA typical NDA defines what counts as confidential, the **permitted purpose** (for example, evaluating a possible financing), who else may see it (advisers, financiers), how long the duty lasts, and what happens to the information at the end. It also lists standard exceptions, such as information that is already public.',
    example: {
      intro: 'A leasing company wants a bank to look at refinancing its aircraft portfolio.',
      steps: [
        'Both sign an NDA: the bank may use the fleet and lease data only to evaluate the refinancing.',
        'The bank may share it with its lawyers and potential co-lenders, provided they keep it confidential too.',
        'If the deal doesn\'t happen, the bank must return or destroy the data, except copies it must keep for regulatory reasons.',
      ],
    },
    visual: {
      kind: 'compare',
      columns: ['', 'What the NDA says', 'Typical example'],
      rows: [
        ['Confidential information', 'What is covered', 'All non-public information shared about the company and the deal'],
        ['Permitted purpose', 'What it may be used for', 'Evaluating, negotiating and carrying out the proposed financing'],
        ['Who may see it', 'Who else is allowed access', 'Employees, advisers and financing sources who need to know'],
        ['Duration', 'How long the duty lasts', 'Often 1–3 years'],
        ['At the end', 'Return or destroy', 'Except copies kept to meet legal or regulatory duties'],
        ['Exceptions', 'What is not confidential', 'Information already public, already known, or required to be disclosed by law or a regulator'],
      ],
    },
    hear: ['"Can you send over your NDA?"', '"We\'re under NDA, so I can\'t share the name yet."'],
    mixup: {
      title: 'NDA vs exclusivity',
      text: 'An NDA only protects information. It doesn\'t stop the company from talking to other banks or buyers. Exclusivity is a separate promise, usually agreed later, once terms are close.',
    },
    deeper: 'Buyers in an [[m-and-a-sale-process|M&A process]] often sign NDAs with extra clauses: no approaching the target\'s employees ("non-solicit") and, for listed targets, no buying its shares for a period ("standstill"). Confidential information about a listed company may also be [[mnpi|MNPI]], which brings legal restrictions on trading.',
    related: ['mnpi', 'm-and-a-sale-process', 'term-sheet', 'mandate'],
  },

  {
    id: 'kyc',
    term: 'KYC (know your customer)',
    aliases: ['KYC', 'know your customer', 'customer due diligence', 'CDD', 'EDD', 'enhanced due diligence', 'UBO', 'beneficial owner', 'ultimate beneficial owner', 'PEP', 'onboarding'],
    chapter: 'deals-and-documents',
    level: 'Beginner',
    short: 'The checks a bank must do to confirm who its clients really are, who owns and controls them, and whether doing business with them is too risky.',
    body: 'Before taking on a client, a bank must verify its identity, understand its business and its source of funds, and identify its **beneficial owners**: the real people who ultimately own or control it, usually anyone with more than 25%. It screens names against [[sanctions]] lists, lists of politically exposed persons (**PEPs**), and negative news.\n\nEach client gets a risk rating. Higher-risk clients (complex ownership, high-risk countries, PEPs) need **enhanced due diligence** and senior approval. KYC is never finished: it is refreshed periodically and whenever something changes. It is the front line of [[aml|anti-money laundering]].',
    example: {
      intro: 'A company wants to borrow. It is 50% owned by a holding company, which is 60% owned by one individual.',
      steps: [
        'That individual\'s indirect stake = 60% × 50% = **30%**.',
        '30% is above the 25% threshold, so they are a beneficial owner: the bank must identify and verify them and screen their name.',
        'If they turn out to be a politically exposed person, enhanced due diligence and senior sign-off are needed.',
      ],
    },
    visual: {
      kind: 'calc',
      caption: 'Finding a beneficial owner through a chain of companies.',
      inputs: [
        { id: 'a', label: 'Person\'s stake in the holding company', min: 0, max: 100, step: 5, value: 60, fmt: (x) => x + '%' },
        { id: 'b', label: 'Holding company\'s stake in the client', min: 0, max: 100, step: 5, value: 50, fmt: (x) => x + '%' },
      ],
      draw(v, F) {
        const s = v.a * v.b / 100;
        return { stats: [{ label: 'Indirect stake in the client', value: s.toFixed(1) + '%', key: true }], note: s > 25 ? 'Above 25%: a beneficial owner who must be identified, verified and screened.' : 'Not above 25% through ownership alone; still check whether this person controls the company in other ways.' };
      },
    },
    hear: ['"We can\'t move until KYC is complete."', '"The UBO structure goes through three jurisdictions; it\'ll need EDD."'],
    mixup: {
      title: 'KYC vs credit analysis',
      text: 'Credit analysis asks "will they pay us back?". KYC asks "who are they, and is it legal and acceptable to deal with them at all?". A perfectly creditworthy client can still fail KYC.',
    },
    deeper: 'The 25% ownership threshold is common in US and EU rules, but control by other means (voting agreements, the power to appoint directors) also counts. Delays in KYC are one of the most common reasons deals slip, which is why bankers start it as early as possible.',
    related: ['aml', 'sanctions', 'conflicts-check', 'credit-committee'],
  },

  {
    id: 'aml',
    term: 'AML (anti-money laundering)',
    aliases: ['AML', 'anti-money laundering', 'money laundering', 'SAR', 'suspicious activity report', 'transaction monitoring', 'structuring'],
    chapter: 'deals-and-documents',
    level: 'Beginner',
    short: 'The rules and controls banks use to stop criminals from passing dirty money through the financial system to make it look legitimate.',
    body: 'Money laundering usually happens in three stages: **placement** (getting cash into the system), **layering** (moving it around through many transactions to hide where it came from) and **integration** (bringing it back as apparently clean money, for example through a business or property).\n\nBanks fight it with [[kyc|KYC]], **transaction monitoring** (systems that flag unusual patterns), and by reporting suspicions to the authorities (a suspicious activity report). Staff must not tip off the customer. Failures can bring very large fines and criminal liability.',
    example: {
      intro: 'In the US, banks must report cash transactions above $10,000.',
      steps: [
        'A customer deposits $9,500 in cash on Monday, $9,800 on Tuesday and $9,600 on Wednesday.',
        'Each deposit is just below the reporting threshold: a classic pattern called **structuring**.',
        'Transaction monitoring flags it; the bank investigates and, if suspicious, files a report. Structuring to avoid reporting is itself a crime.',
      ],
    },
    visual: {
      kind: 'flow',
      steps: [
        { title: 'Placement', text: 'Criminal cash enters the financial system, for example through deposits or cash-heavy businesses.', who: 'What banks watch: unusual cash deposits, structuring' },
        { title: 'Layering', text: 'The money is moved through many accounts, companies and countries to hide its trail.', who: 'What banks watch: rapid transfers with no business reason, complex ownership, high-risk countries' },
        { title: 'Integration', text: 'The money comes back as apparently legitimate funds: property, investments, business income.', who: 'What banks watch: source of funds that doesn\'t fit the client\'s profile' },
        { title: 'Detection and reporting', text: 'Monitoring systems and staff raise alerts; investigators review them; suspicions are reported to the authorities without telling the customer.', who: 'Bank compliance and financial crime teams', docs: 'Suspicious activity report' },
      ],
    },
    hear: ['"The payment is held pending an AML review."', '"Transaction monitoring flagged a pattern of round-sum transfers."'],
    mixup: {
      title: 'AML vs sanctions',
      text: 'AML is about where money comes from and whether it is criminal. [[sanctions|Sanctions]] are about who you may deal with at all, whatever the money\'s source. Both rely on screening, and both sit with compliance teams.',
    },
    deeper: 'Trade finance and correspondent banking are seen as higher-risk channels, because goods prices can be faked and banks rely on other banks\' controls. Regulators expect a "risk-based approach": more scrutiny where the risk is higher, rather than identical checks for everyone.',
    related: ['kyc', 'sanctions', 'payment-systems', 'operational-risk'],
  },

  {
    id: 'conflicts-check',
    term: 'Conflicts check',
    aliases: ['conflicts check', 'conflict of interest', 'conflicts clearance', 'conflicts', 'information barrier', 'Chinese wall'],
    chapter: 'deals-and-documents',
    level: 'Beginner',
    short: 'The check a bank runs before taking on a deal, to make sure it doesn\'t clash with its duties to other clients or its own interests.',
    body: 'A large bank may lend to a company, advise its competitor, trade its bonds and invest for clients in its shares, all at once. Before accepting a new mandate, the deal team submits it to a central conflicts team, which checks it against everything else the bank is doing.\n\nOutcomes: cleared; cleared with conditions (such as separate teams behind an **information barrier**); or declined. Information barriers (once called "Chinese walls") stop confidential information passing between teams that shouldn\'t share it, for example between advisers and traders.',
    example: {
      intro: 'A bank is asked to advise Company A on buying Company B.',
      steps: [
        'The conflicts check shows the bank is already lender to Company B and is pitching to advise B on its own sale.',
        'Advising both sides of the same deal is a clear conflict: the bank can\'t do both.',
        'It may take the buy-side role and stop pitching to B, keeping its lending team behind an information barrier, or decline.',
      ],
    },
    visual: {
      kind: 'flow',
      steps: [
        { title: 'New business request', text: 'The deal team logs the client, the deal and the role (adviser, lender, underwriter) before work starts.', who: 'Deal team', docs: 'Conflicts request' },
        { title: 'Search', text: 'The conflicts team checks the request against all current deals, mandates and relationships.', who: 'Conflicts team' },
        { title: 'Assessment', text: 'Potential conflicts are discussed with the businesses involved and, if needed, senior management and legal.', who: 'Conflicts team, senior bankers, legal' },
        { title: 'Decision', text: 'Cleared, cleared with conditions (information barriers, separate teams, disclosure to clients), or declined.', who: 'Conflicts team' },
        { title: 'Ongoing', text: 'If the deal changes (new parties, new role), it is re-checked.', who: 'Deal team, conflicts team' },
      ],
    },
    hear: ['"We\'re conflicted on that one: we\'re advising the other side."', '"Conflicts cleared it with an information barrier."'],
    mixup: {
      title: 'Conflict of interest vs competition',
      text: 'Banks routinely work for competing companies; that alone is not a conflict. The problem arises when duties to one client could harm another in the same deal, or when the bank\'s own interest pulls against a client\'s.',
    },
    deeper: 'Regulators require banks to identify and manage conflicts, and to disclose those they can\'t manage. In M&A, the bank providing financing to a buyer while advising the seller ("stapled financing") needs especially careful handling.',
    related: ['mnpi', 'mandate', 'kyc', 'nda'],
  },

  {
    id: 'mnpi',
    term: 'MNPI (material non-public information)',
    aliases: ['MNPI', 'material non-public information', 'inside information', 'insider trading', 'insider dealing', 'restricted list', 'watch list', 'MAR'],
    chapter: 'deals-and-documents',
    level: 'Beginner',
    short: 'Information about a listed company (or its securities) that isn\'t public and would probably move the price if it were. Trading on it, or passing it on, is illegal.',
    body: 'Bankers handle MNPI constantly: an unannounced takeover, results before release, a planned bond issue, a company\'s financial trouble. Anyone holding MNPI must not trade in the related securities, and must share it only with people who need it for the deal.\n\nBanks enforce this with information barriers, **watch lists** and **restricted lists** (which stop the bank and its staff trading in certain names), and monitoring of employee trading. In the EU, the Market Abuse Regulation (MAR) calls it "inside information"; the US speaks of MNPI.',
    example: {
      intro: 'Which of these would usually be MNPI?',
      steps: [
        'The company\'s results, already published this morning: **public**.',
        'Draft results, two weeks before release: **MNPI**.',
        'An unannounced takeover approach for the company: **MNPI**.',
        'A plan to issue new bonds next week, not yet announced: usually **MNPI** for a listed issuer.',
      ],
    },
    visual: {
      kind: 'compare',
      columns: ['', 'Public', 'Material non-public'],
      rows: [
        ['Results', 'Published annual report', 'Draft numbers before release'],
        ['Deals', 'Announced acquisition', 'Takeover talks not yet announced'],
        ['Financing', 'Bond already priced and announced', 'A planned bond issue or refinancing not yet public'],
        ['Credit', 'A published credit rating', 'An upcoming downgrade, or the company\'s plan to restructure'],
        ['What you may do', 'Trade and discuss freely', 'Don\'t trade, don\'t pass on except on a need-to-know basis'],
      ],
    },
    hear: ['"I\'m wall-crossed on that name, so I can\'t comment."', '"Put the company on the watch list."'],
    mixup: {
      title: 'Confidential vs MNPI',
      text: 'All MNPI is confidential, but not all confidential information is MNPI. A private company\'s numbers are confidential, but if it has no listed shares or bonds, insider trading rules usually don\'t bite. Information becomes MNPI when it relates to a listed security and would be likely to move its price.',
    },
    deeper: 'Private-side bankers (advisers, lenders) routinely receive MNPI; public-side staff (traders, research) must not. Moving someone from public to private side is called [[wall-crossing|wall-crossing]], and it is recorded.',
    related: ['wall-crossing', 'conflicts-check', 'nda', 'bond-issue'],
  },

  {
    id: 'wall-crossing',
    term: 'Wall-crossing (market sounding)',
    aliases: ['wall-crossing', 'wall crossing', 'wall-crossed', 'market sounding', 'over the wall', 'cleansing', 'cleansed'],
    chapter: 'deals-and-documents',
    level: 'Intermediate',
    short: 'Bringing an investor or a colleague "over the wall": giving them inside information before a deal is public, with their consent, so they can say whether they\'d take part.',
    body: 'Before launching a deal, banks often want to test demand with a few key investors. Doing so means sharing [[mnpi|MNPI]]. So the bank first asks permission ("can we wall-cross you on a confidential deal?"), follows a script, records the call, and tells the investor they are now restricted from trading.\n\nThe restriction lasts until the information is **cleansed**: made public (the deal is announced) or no longer relevant (the deal is dropped, and that is disclosed or the information goes stale). In the EU, the Market Abuse Regulation sets detailed rules for these "market soundings".',
    example: {
      intro: 'A bank is preparing a bond issue for a listed company and wants to sound out three large investors.',
      steps: [
        'It calls each one using a script, asks for consent before giving any details, and records the conversation.',
        'Each investor who agrees is now restricted from trading the company\'s shares and bonds.',
        'Two days later the deal is announced: the information is public, and the investors are cleansed.',
      ],
    },
    visual: {
      kind: 'timeline',
      events: [
        { when: 'Day 0', title: 'Request to wall-cross', text: 'The bank asks whether the investor is willing to receive inside information, without naming the company.' },
        { when: 'Day 0', title: 'Consent and sounding', text: 'If the investor agrees, the bank shares the details. The call is recorded and logged.', hl: true },
        { when: 'Days 0–2', title: 'Restricted', text: 'The investor must not trade the company\'s securities or share the information.' },
        { when: 'Day 2', title: 'Announcement', text: 'The deal is launched publicly: the information is no longer inside information.' },
        { when: 'Day 2', title: 'Cleansed', text: 'The investor is free to trade again.' },
      ],
    },
    hear: ['"Are you OK to be wall-crossed?"', '"We\'ll cleanse at launch."'],
    mixup: {
      title: 'Wall-crossing vs a confidential call',
      text: 'Any deal call may be confidential. Wall-crossing specifically means passing inside information that restricts the recipient from trading, which is why consent and records are required.',
    },
    deeper: 'If a deal is pulled, investors who were wall-crossed may remain restricted until the information is cleansed some other way, which can frustrate them. Banks track every wall-crossing in a central log, also used to monitor for suspicious trading.',
    related: ['mnpi', 'bond-issue', 'bookbuilding', 'syndication'],
  },

  {
    id: 'term-sheet',
    term: 'Term sheet',
    aliases: ['term sheet', 'indicative terms', 'heads of terms', 'summary of terms'],
    chapter: 'deals-and-documents',
    level: 'Beginner',
    short: 'A short document setting out the main terms of a deal (amount, price, structure, key conditions) before the full legal documents are drafted.',
    body: 'The term sheet lets both sides agree what matters before lawyers spend weeks drafting. For a loan it covers the borrower, the amount, tenor, repayment, [[margin]], [[loan-fees|fees]], [[covenant|covenants]], [[security-collateral|security]] and [[conditions-precedent|conditions precedent]].\n\nMost of it is **not legally binding**: it records intentions, subject to approvals and documentation. A few clauses usually are binding: confidentiality, costs, governing law and sometimes exclusivity. Early versions are "indicative"; once the lender has credit approval, it may offer a "committed" term sheet.',
    example: {
      intro: 'Extract from an indicative term sheet for a corporate loan (invented borrower).',
      steps: [
        'Facility: $50m term loan, 5 years, repaying 10% a year with the balance at maturity.',
        'Pricing: SOFR + 2.25%, stepping down to 2.00% below 2.0x leverage; 1.00% upfront fee.',
        'Covenant: net leverage no more than 3.5x, tested quarterly. Security: share pledges and guarantees from main subsidiaries.',
        'Subject to credit approval, satisfactory due diligence and documentation.',
      ],
    },
    visual: {
      kind: 'compare',
      columns: ['Term', 'Example'],
      rows: [
        ['Borrower', 'An invented manufacturing company'],
        ['Facility', '$50m term loan'],
        ['Tenor', '5 years from signing'],
        ['Repayment', '10% of the original amount a year, balance at maturity'],
        ['Margin', 'SOFR + 2.25% a year, ratcheting with leverage'],
        ['Fees', 'Upfront fee 1.00%; agency fee $50,000 a year'],
        ['Financial covenant', 'Net leverage ≤ 3.5x, tested quarterly'],
        ['Security', 'Share pledges; guarantees from material subsidiaries'],
        ['Conditions precedent', 'Signed documents, legal opinions, KYC, fees paid'],
        ['Status', 'Indicative and non-binding, subject to credit approval'],
      ],
    },
    hear: ['"Send them indicative terms by Friday."', '"The term sheet is agreed; lawyers are drafting."'],
    mixup: {
      title: 'Term sheet vs commitment',
      text: 'An indicative term sheet is a proposal; the bank can still walk away. A commitment letter (with a committed term sheet) is a binding promise to lend on those terms if the conditions are met. Companies buying other companies often need commitments before they can sign.',
    },
    deeper: 'In venture capital, a "term sheet" is the summary of a funding round: valuation, investor rights, board seats and liquidation preferences. Same name, different content.',
    related: ['mandate', 'credit-committee', 'conditions-precedent', 'covenant'],
  },

  {
    id: 'mandate',
    term: 'Mandate (engagement letter)',
    aliases: ['mandate', 'mandate letter', 'engagement letter', 'mandated', 'retainer', 'success fee', 'indemnity'],
    chapter: 'deals-and-documents',
    level: 'Beginner',
    short: 'The formal appointment of a bank to do a job for a client (arrange a loan, advise on a sale, run a bond issue), with the scope, fees and responsibilities agreed in writing.',
    body: 'Winning a mandate is the point of a pitch. For financings it\'s often a **mandate letter**; for advisory work, an **engagement letter**. It sets out the role (for example sole arranger or one of several bookrunners), any exclusivity, the fees, what happens if the deal doesn\'t complete, and an **indemnity** protecting the bank from claims arising from the work.\n\nAdvisory fees typically combine a monthly **retainer** with a **success fee** paid only if the deal completes, often with a minimum and with retainers credited against it.',
    example: {
      intro: 'A sell-side M&A engagement: $50,000 a month retainer, credited against a success fee of 1.5% of the deal value, with a $500,000 minimum.',
      steps: [
        'The business sells for $40m after a four-month process.',
        'Success fee: 1.5% × $40m = **$600,000** (above the minimum).',
        'Retainers already paid: 4 × $50,000 = $200,000, credited. Due at closing: **$400,000**.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'v', label: 'Deal value', min: 5, max: 200, step: 5, value: 40, unit: 'm' },
        { id: 'f', label: 'Success fee', min: 0.5, max: 3, step: 0.25, value: 1.5, unit: 'pct', dp: 2 },
        { id: 'm', label: 'Months of retainer paid', min: 0, max: 12, step: 1, value: 4, unit: 'months' },
      ],
      draw(v, F) {
        const fee = Math.max(500000, v.v * 1e6 * v.f / 100), paid = v.m * 50000;
        return { stats: [{ label: 'Success fee', value: F.money(fee), note: fee === 500000 ? 'the $500,000 minimum applies' : '' }, { label: 'Retainers already paid', value: F.money(paid) }, { label: 'Due at closing', value: F.money(Math.max(0, fee - paid)), key: true }] };
      },
    },
    hear: ['"We won the mandate as sole bookrunner."', '"The engagement letter has a two-year tail."'],
    mixup: {
      title: 'Mandate vs term sheet',
      text: 'The mandate appoints the bank and agrees what it\'s paid. The [[term-sheet|term sheet]] describes the deal itself. A bank can be mandated before the term sheet is final.',
    },
    deeper: 'A **tail** clause keeps the bank entitled to its fee if the client completes the same deal with someone else within a set period after ending the mandate. Before signing any mandate, the bank runs [[kyc|KYC]] and a [[conflicts-check|conflicts check]].',
    related: ['term-sheet', 'conflicts-check', 'm-and-a-sale-process', 'loan-fees'],
  },

  {
    id: 'credit-committee',
    term: 'Credit committee',
    aliases: ['credit committee', 'credit approval', 'credit memo', 'credit paper', 'delegated authority', 'annual review'],
    chapter: 'deals-and-documents',
    level: 'Beginner',
    short: 'The group of senior risk managers and bankers who approve (or reject) a bank\'s decision to take on credit risk, such as making a loan or underwriting a deal.',
    body: 'A bank\'s business teams can propose deals, but they can\'t approve their own credit risk. The deal team writes a **credit memo** (or credit paper): the client, the deal, the risks, how they are mitigated, the financial analysis and the proposed terms. Credit officers review it and decide, or present it to a committee.\n\nWho can approve depends on size and risk: small, low-risk deals under **delegated authority** to individual credit officers; large or risky ones to senior committees. Approval often comes with conditions, which must be reflected in the documents. Approved exposures are reviewed again at least yearly.',
    example: {
      intro: 'A $100m underwritten acquisition loan for a sub-investment-grade borrower.',
      steps: [
        'The deal team\'s memo covers the business, leverage of 4.5x, cash flow forecasts, downside cases, the security package and the plan to sell down to a $25m hold.',
        'The committee approves, with conditions: maximum final hold $25m, and the leverage covenant no looser than 5.0x.',
        'The terms negotiated with the client must stay within those conditions; anything outside goes back to credit.',
      ],
    },
    visual: {
      kind: 'flow',
      steps: [
        { title: 'Origination', text: 'The deal team identifies the opportunity and gathers information from the client.', who: 'Deal team (front office)' },
        { title: 'Analysis', text: 'Financial analysis, cash flow model, downside scenarios, internal rating, [[probability-of-default|PD]] and [[loss-given-default|LGD]].', who: 'Deal team, credit analysts', docs: 'Model, rating' },
        { title: 'Credit memo', text: 'A written case for the deal: risks, mitigants, returns, recommendation.', who: 'Deal team', docs: 'Credit memo' },
        { title: 'Committee', text: 'Credit officers question the team and decide: approve, approve with conditions, or decline.', who: 'Credit committee (second line)' },
        { title: 'Documentation', text: 'Legal documents must reflect the approved terms and conditions.', who: 'Deal team, lawyers, credit' },
        { title: 'Monitoring', text: 'Covenants and performance are tracked; the exposure is reviewed at least yearly.', who: 'Deal team, credit', time: 'Life of the loan' },
      ],
    },
    hear: ['"It goes to committee on Thursday."', '"Credit approved it subject to a lower hold."'],
    mixup: {
      title: 'Credit committee vs investment committee',
      text: 'A bank\'s credit committee approves lending risk. An investment committee, at a fund, approves investments. Both scrutinise a written memo, but the questions differ: "will we be repaid?" versus "will this return enough?".',
    },
    deeper: 'Credit sits in the "second line" of defence, independent from the business ([[three-lines-of-defence|three lines of defence]]). A good memo answers the obvious questions before they are asked: what could go wrong, how bad could it get, and why the bank would still be repaid.',
    related: ['term-sheet', 'three-lines-of-defence', 'probability-of-default', 'covenant'],
  },

  {
    id: 'conditions-precedent',
    term: 'Conditions precedent (CPs)',
    aliases: ['conditions precedent', 'CPs', 'CP checklist', 'condition precedent', 'legal opinion', 'legal opinions'],
    chapter: 'deals-and-documents',
    level: 'Beginner',
    short: 'The documents and confirmations a borrower must deliver before the lenders are obliged to release any money.',
    body: 'Signing a loan agreement doesn\'t mean money moves straight away. The agreement lists **conditions precedent**: things that must be in place first, such as corporate approvals, legal opinions, security documents, [[kyc|KYC]] and payment of fees. The [[facility-agent|agent]] tracks them on a **CP checklist** and confirms to all lenders when everything has been satisfied.\n\nCPs protect lenders: if something important is missing, they don\'t have to lend. A missing item can be waived or deferred ("condition subsequent") if lenders agree.',
    example: {
      intro: 'A $50m loan signs on 1 June. The borrower wants to draw on 15 June.',
      steps: [
        'By 12 June, all items are in except a legal opinion from local counsel in one guarantor\'s country.',
        'Lenders agree to let it be delivered within 10 days after drawdown, as a condition subsequent.',
        'The agent confirms CPs are satisfied (with that deferral) and the money is released on 15 June.',
      ],
    },
    visual: {
      kind: 'compare',
      columns: ['Typical condition precedent', 'Why lenders want it'],
      rows: [
        ['Constitutional documents and board approvals', 'Proof the borrower is properly set up and has authorised the deal'],
        ['Signed finance documents', 'The loan agreement, fee letters and security documents are binding'],
        ['Legal opinions', 'Lawyers confirm the documents are valid and enforceable'],
        ['Security perfected', 'Collateral is registered so it holds up in a bankruptcy'],
        ['KYC complete', 'Lenders know who they are dealing with'],
        ['Fees and costs paid', 'Arrangers and agent are paid'],
        ['No default certificate', 'The borrower confirms nothing has gone wrong since signing'],
      ],
    },
    hear: ['"We\'re chasing the last two CPs."', '"Can we move that opinion to a condition subsequent?"'],
    mixup: {
      title: 'Conditions precedent vs covenants',
      text: 'Conditions precedent must be met before money is lent. [[covenant|Covenants]] are promises that apply for the life of the loan, after the money is lent.',
    },
    deeper: 'Each later drawing, under a revolver for example, has its own lighter conditions: no default continuing and the representations still true. Juniors often manage the CP checklist, chasing every document and signature until the deal can close.',
    related: ['signing-and-closing', 'facility-agent', 'term-sheet', 'kyc'],
  },

  {
    id: 'signing-and-closing',
    term: 'Signing and closing',
    aliases: ['signing', 'closing', 'signing and closing', 'completion', 'closing date', 'financial close', 'MAC', 'material adverse change', 'locked box', 'completion accounts'],
    chapter: 'deals-and-documents',
    level: 'Beginner',
    short: 'Signing is when the parties sign the binding agreement; closing (or completion) is when the deal actually happens: money is paid and ownership or funds change hands.',
    body: 'In many deals the two happen on different days. Between signing and closing, conditions must be satisfied: regulatory and competition approvals, shareholder votes, financing, [[conditions-precedent|conditions precedent]]. That gap can last days or many months.\n\nThe gap creates risk: what if something bad happens in between? Agreements address it with **material adverse change** (MAC) clauses and rules on how the price adjusts. In M&A, a **locked box** fixes the price at a past balance sheet date, while **completion accounts** adjust it to the actual balance sheet at closing.',
    example: {
      intro: 'A company signs an agreement to buy a competitor.',
      steps: [
        'Signing, 1 March: the deal is binding, but needs competition approval.',
        'The financing is committed but not drawn; the banks wait for closing.',
        'Approval arrives on 20 June. Closing, 30 June: the buyer draws the loan, pays the price and takes ownership.',
      ],
    },
    visual: {
      kind: 'timeline',
      events: [
        { when: '1 March', title: 'Signing', text: 'The sale agreement and financing documents are signed. Both sides are committed, subject to conditions.', hl: true },
        { when: 'March–June', title: 'Between signing and closing', text: 'Approvals are sought; the seller runs the business normally and can\'t make major changes without consent.' },
        { when: '20 June', title: 'Conditions satisfied', text: 'Competition approval received; financing conditions precedent are met.' },
        { when: '30 June', title: 'Closing', text: 'The loan is drawn, the price is paid, shares are transferred. The deal is done.', hl: true },
      ],
    },
    hear: ['"We\'re targeting a simultaneous sign and close."', '"Closing is conditional on regulatory approval."'],
    mixup: {
      title: 'Closing (M&A) vs financial close (project finance)',
      text: 'In M&A, closing means ownership passes. In [[project-finance|project finance]], "financial close" is when all financing documents are signed and conditions met, so the project can start drawing money for construction.',
    },
    deeper: 'Banks committing financing for an acquisition often agree "certain funds" terms: they can refuse to fund at closing only for a very narrow set of reasons, so the buyer can sign with confidence.',
    related: ['conditions-precedent', 'm-and-a-sale-process', 'term-sheet', 'underwriting'],
  }
);
