/* Chapter 12: Advisory and capital markets. */
(function () {
  const demand = (p) => { const pts = [[18, 40], [20, 25], [22, 6]]; if (p <= 18) return 40; if (p >= 22) return 6; for (let i = 0; i < 2; i++) { const [a, da] = pts[i], [b, db] = pts[i + 1]; if (p <= b) return da + (db - da) * (p - a) / (b - a); } return 6; };

  LIB.terms.push(
    {
      id: 'm-and-a-sale-process',
      term: 'M&A sale process (auction)',
      aliases: ['M&A', 'mergers and acquisitions', 'M&A sale process', 'sale process', 'auction', 'sell-side', 'buy-side', 'teaser', 'CIM', 'information memorandum', 'data room', 'LOI', 'SPA', 'fairness opinion'],
      chapter: 'advisory-and-capital-markets',
      level: 'Beginner',
      short: 'The structured way a company or business is sold: the seller\'s bank approaches buyers, runs rounds of bids, and negotiates the sale agreement.',
      body: 'Selling a company is rarely a single negotiation. The seller\'s adviser runs a controlled **auction** to create competition: a wide first round with indicative bids, then a narrower second round where a few buyers get full access to information and submit binding offers.\n\nThe bank on the seller\'s side ("sell-side") prepares the marketing documents, manages the buyers and negotiates price and terms. Buyers have their own advisers ("buy-side"), who value the target (see [[dcf|DCF]], [[comparable-companies|comps]], [[precedent-transactions|precedents]]) and help arrange the financing.',
      example: {
        intro: 'The owners of the furniture maker hire a bank to sell it.',
        steps: [
          '40 potential buyers receive a two-page anonymous **teaser**; 15 sign NDAs and get the full information memorandum.',
          'Six send first-round bids valuing the business at $15m–$18m; three are invited to the second round.',
          'The best binding offer values the business at $17.5m. With $3m of net debt, the owners receive **$14.5m** for their shares.',
          'The process takes about five months from start to signing.',
        ],
      },
      visual: {
        kind: 'flow',
        steps: [
          { title: 'Preparation', text: 'The seller hires advisers. They prepare the information memorandum and often a vendor due diligence report on the finances.', who: 'Seller, sell-side bank, accountants, lawyers', docs: 'Information memorandum, vendor due diligence', time: '4–8 weeks' },
          { title: 'Teaser and NDAs', text: 'A short anonymous teaser goes to a list of potential buyers. Interested parties sign an [[nda|NDA]] to receive the full memorandum.', who: 'Sell-side bank, potential buyers', docs: 'Teaser, NDA' },
          { title: 'First round', text: 'Buyers send non-binding indicative offers: a price range and their key assumptions.', who: 'Potential buyers and their advisers', docs: 'Indicative offers', time: '3–4 weeks' },
          { title: 'Second round', text: 'A shortlist gets access to the data room, management presentations and site visits, then submits binding offers with their comments on the draft sale agreement.', who: 'Shortlisted buyers, management', docs: 'Data room, draft SPA', time: '4–8 weeks' },
          { title: 'Negotiation and signing', text: 'The seller picks a buyer, negotiates the final terms and signs the share purchase agreement (SPA).', who: 'Seller, buyer, lawyers', docs: 'SPA' },
          { title: 'Approvals and closing', text: 'Competition and other regulatory approvals are obtained if needed; then the buyer pays and takes ownership. See [[signing-and-closing|signing and closing]].', who: 'Regulators, both sides', time: 'Weeks to months' },
        ],
      },
      hear: ['"We\'re running a two-stage auction."', '"The data room opens on Monday for the three second-round bidders."'],
      mixup: {
        title: 'Merger vs acquisition',
        text: 'In an acquisition, one company buys another, which ceases to be independent. In a merger, two companies combine into one, often with shareholders of both owning the new group. In practice the terms are used loosely together ("M&A").',
      },
      deeper: 'Listed-company deals add layers: takeover rules, shareholder votes, and often a **fairness opinion** in which an adviser confirms the price is fair from a financial point of view. Advisory fees are usually mostly a "success fee" paid only if the deal completes.',
      related: ['precedent-transactions', 'nda', 'signing-and-closing', 'lbo'],
    },

    {
      id: 'underwriting',
      term: 'Underwriting',
      aliases: ['underwriting', 'underwrite', 'underwritten', 'underwriter', 'firm commitment', 'best efforts', 'gross spread', 'hung deal', 'underwriting fee'],
      chapter: 'advisory-and-capital-markets',
      level: 'Beginner',
      short: 'When a bank guarantees that a company will receive a set amount from a share, bond or loan deal, and takes the risk of selling it to investors itself.',
      body: 'The issuer gets certainty: the money is guaranteed even if investors turn out to be less keen than hoped. In exchange, the bank charges an **underwriting fee** and takes the risk: if it can\'t sell everything at the agreed price, it must keep the rest or sell at a loss.\n\nThe alternative is **best efforts**: the bank only promises to try. Underwriting is common in [[ipo|IPOs]], bond deals and acquisition financing, where a buyer needs certain funds before it can sign.',
      example: {
        intro: 'A bank underwrites a $500m, 5-year bond at a 6.00% yield for a 1% fee ($5m). Before it can sell, the market moves and investors want 6.25%.',
        steps: [
          'To sell, the bank must cut the price until the bond yields 6.25%.',
          'With a [[duration]] of about 5, a 0.25-point rise in yield means a price fall of about 1.25%: on $500m, roughly **$6.25m**.',
          'Net result: $5m fee − $6.25m loss = **−$1.25m**. The underwriting risk outweighed the fee.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'size', label: 'Deal size', min: 100, max: 2000, step: 50, value: 500, unit: 'm' },
          { id: 'fee', label: 'Underwriting fee', min: 0.25, max: 3, step: 0.25, value: 1, unit: 'pct', dp: 2 },
          { id: 'mv', label: 'Market move before selling', min: -50, max: 100, step: 5, value: 25, fmt: (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x) + ' bp' },
          { id: 'd', label: 'Duration of the bond', min: 1, max: 10, step: 0.5, value: 5, unit: 'num', dp: 1 },
        ],
        draw(v, F) {
          const fee = v.size * 1e6 * v.fee / 100, pnl = -v.size * 1e6 * v.d * v.mv / 1e4;
          return { stats: [{ label: 'Fee earned', value: F.money(fee) }, { label: 'Gain or loss selling the bonds', value: F.money(pnl) }, { label: 'Net result', value: F.money(fee + pnl), key: true }] };
        },
      },
      hear: ['"We\'re fully underwritten on the acquisition financing."', '"The deal is hung: the banks are stuck with $2 billion of paper."'],
      mixup: {
        title: 'Underwriting (capital markets) vs underwriting (credit)',
        text: 'In capital markets, underwriting means guaranteeing a deal\'s proceeds. In lending and insurance, "underwriting" also means assessing a risk before accepting it: "we underwrote the loan to 4x leverage".',
      },
      deeper: 'Underwriting agreements include **flex** terms, letting banks change pricing or structure within limits if markets move, and **market MAC** clauses in some cases. When banks can\'t sell an underwritten deal without large losses, the deal is "hung" and they may hold it on their balance sheet for months.',
      related: ['bookbuilding', 'ipo', 'syndication', 'bond-issue'],
    },

    {
      id: 'bookbuilding',
      term: 'Bookbuilding',
      aliases: ['bookbuilding', 'book building', 'order book', 'oversubscribed', 'coverage', 'allocation', 'books open'],
      chapter: 'advisory-and-capital-markets',
      level: 'Beginner',
      short: 'Collecting investors\' orders for a new share or bond issue, to see how much demand there is at each price before the final price is set.',
      body: 'The banks announce a deal with an indicative price range, then gather orders from investors: how much each wants, and sometimes at what maximum price. That list is the **book**. Comparing total orders with the size of the deal gives the **coverage**: "three times covered" means $3 of orders for every $1 on offer.\n\nStrong demand lets the issuer raise the price (or tighten the yield on a bond). Then the banks **allocate**: deciding who gets how much, favouring investors expected to hold for the long term.',
      example: {
        intro: 'An IPO of 10 million shares with a price range of $18–$22. Orders: 40m shares at up to $18, 25m at up to $20, 6m at up to $22.',
        steps: [
          'At $22, only 6m shares are wanted: not enough to sell 10m.',
          'At $20, 25m are wanted: **2.5 times covered**.',
          'The company prices at $20 and raises **$200m**; investors who asked for 25m shares share 10m, so most receive about 40% of what they ordered.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'Demand from the order book in the example. The company sells 10 million shares.',
        inputs: [{ id: 'p', label: 'Price per share', min: 18, max: 22, step: 0.25, value: 20, fmt: (x) => '$' + x.toFixed(2) }],
        draw(v, F) {
          const d = demand(v.p), pts = [];
          for (let p = 18; p <= 22.001; p += 0.25) pts.push([p, demand(p)]);
          return {
            stats: [{ label: 'Shares wanted', value: d.toFixed(1) + 'm' }, { label: 'Coverage', value: (d / 10).toFixed(1) + 'x', key: true }, { label: 'Money raised', value: d >= 10 ? F.money(10 * v.p, 0) + 'm' : 'Not fully sold' }],
            line: {
              height: 210, directLabels: false, series: [{ name: 'Shares wanted', points: pts, tone: 'ink' }],
              x: { min: 18, max: 22, format: (x) => '$' + x, tipFormat: (x) => 'At $' + x.toFixed(2), label: 'Price' },
              y: { min: 0, max: 40, format: (x) => x + 'm' }, tipFormat: (x) => x.toFixed(1) + 'm shares',
              hLines: [{ y: 10, label: 'Shares on offer: 10m', tone: 'red' }], markers: [{ x: v.p, y: d, label: (d / 10).toFixed(1) + 'x' }], aria: 'Demand at each price',
            },
          };
        },
      },
      hear: ['"Books are covered at the bottom of the range."', '"Final book was $6 billion, over five times covered."'],
      mixup: {
        title: 'Coverage vs quality of demand',
        text: 'A big book can be inflated by investors over-ordering because they expect to be scaled back. Banks look at who is ordering, not only how much, before pricing aggressively.',
      },
      deeper: 'In bond deals the process is faster, often a single day: initial price thoughts (IPTs) are announced, orders come in, guidance is tightened, and the deal is priced that afternoon. See [[bond-issue|bond issue]].',
      related: ['ipo', 'bond-issue', 'underwriting', 'syndication'],
    },

    {
      id: 'bond-issue',
      term: 'Bond issue (debt capital markets)',
      aliases: ['bond issue', 'bond issuance', 'new issue', 'DCM', 'debt capital markets', 'IPTs', 'initial price thoughts', 'guidance', 'new issue premium', 'launch', 'pricing'],
      chapter: 'advisory-and-capital-markets',
      level: 'Beginner',
      short: 'How a company or government sells new bonds to investors, with banks marketing the deal and building a book of orders, often in a single day.',
      body: 'Banks in the **debt capital markets** (DCM) team advise on timing, size, maturity and price, then run the sale. For a regular issuer, the marketing can be a few calls; for a first-time issuer, a roadshow of investor meetings comes first.\n\nOn the day, the banks announce **initial price thoughts** (IPTs), for example "Treasuries + 200 bp area", gather orders, and tighten the price as demand builds. New bonds usually pay slightly more than the issuer\'s existing ones (a **new issue premium**) to attract buyers.',
      example: {
        intro: 'A company issues $500m of 7-year bonds. The 7-year Treasury yields 4.10%.',
        steps: [
          'Morning: IPTs at Treasuries + 200 bp area.',
          'By lunch the book reaches $2bn (four times covered); guidance is revised to + 175–180 bp.',
          'The deal prices at **+175 bp**: a yield of 4.10% + 1.75% = **5.85%**.',
          'The 25 bp tightening from IPTs saves the company 0.25% × $500m = $1.25m a year, $8.75m over seven years.',
        ],
      },
      visual: {
        kind: 'flow',
        steps: [
          { title: 'Mandate', text: 'The issuer picks its banks (bookrunners) and agrees fees.', who: 'Issuer, DCM bankers' },
          { title: 'Documents and rating', text: 'Lawyers prepare the offering document; the issuer confirms or obtains [[credit-rating|credit ratings]].', who: 'Lawyers, rating agencies', docs: 'Offering memorandum or prospectus', time: 'Weeks (less for regular issuers)' },
          { title: 'Announcement and investor calls', text: 'The deal is announced; management meets or calls investors.', who: 'Issuer, banks\' syndicate desks, investors', time: '1–3 days' },
          { title: 'IPTs and books open', text: 'Initial price thoughts go out, e.g. Treasuries + 200 bp area. Investors put in orders.', who: 'Syndicate desks, investors', time: 'Morning of pricing day' },
          { title: 'Guidance', text: 'With a strong book, the banks tighten: "+175–180 bp, will price in range".', who: 'Syndicate desks, issuer' },
          { title: 'Launch and pricing', text: 'The final spread, size and coupon are set; orders are confirmed and allocated.', who: 'Issuer, bookrunners', docs: 'Pricing term sheet' },
          { title: 'Settlement', text: 'Investors pay and receive the bonds a few business days later; the bonds start trading.', who: 'Settlement agents, investors', time: 'Typically 3–5 business days after pricing' },
        ],
      },
      hear: ['"IPTs went out at T+200 area."', '"We priced inside guidance with a 4x book."'],
      mixup: {
        title: 'Primary vs secondary market',
        text: 'The bond issue is the **primary** market: the issuer sells new bonds and receives the money. Afterwards, investors trade the bonds among themselves in the **secondary** market; the issuer receives nothing from those trades.',
      },
      deeper: 'Bond deals come in different legal formats depending on who may buy: fully registered public offerings, or deals sold only to large institutional investors under exemptions (in the US, "144A" offerings). Asset-backed deals follow the same steps, with extra structuring and rating work beforehand (see [[abs|ABS]]).',
      related: ['bond', 'bookbuilding', 'spread', 'underwriting'],
    },

    {
      id: 'leveraged-finance',
      term: 'Leveraged finance',
      aliases: ['leveraged finance', 'levfin', 'LevFin', 'leveraged loans', 'sponsor', 'financial sponsor', 'unitranche', 'acquisition financing'],
      chapter: 'advisory-and-capital-markets',
      level: 'Beginner',
      short: 'Lending to companies with a lot of debt relative to their earnings, usually to fund leveraged buyouts, through leveraged loans and high-yield bonds.',
      body: 'Borrowers are typically rated below [[investment-grade|investment grade]], often owned by [[private-equity|private equity]] funds ("financial sponsors") that use debt to boost their returns ([[lbo|LBO]]). The main products are [[term-loan|term loan B]], [[high-yield|high-yield bonds]] and, increasingly, [[private-credit|private credit]] (for example a single "unitranche" loan from one fund).\n\nBanks underwrite the debt so the buyer has certain funding, then sell it on to investors. The fees are attractive, but so is the risk: if markets turn before the debt is sold, banks can be left holding it.',
      example: {
        intro: 'A private equity fund buys a company with $50m of EBITDA for 10 times EBITDA ($500m).',
        steps: [
          'Debt at 5.5x EBITDA = **$275m**: a $200m term loan B and $75m of high-yield bonds.',
          'Equity from the fund = $500m − $275m = **$225m** (45% of the price).',
          'At about 9% average interest, debt costs ~$24.75m a year: interest cover of only **2.0x**.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'e', label: 'EBITDA', min: 10, max: 200, step: 5, value: 50, unit: 'm' },
          { id: 'pm', label: 'Purchase price (× EBITDA)', min: 6, max: 15, step: 0.5, value: 10, unit: 'x' },
          { id: 'lm', label: 'Debt (× EBITDA)', min: 2, max: 8, step: 0.25, value: 5.5, unit: 'x', dp: 2 },
          { id: 'r', label: 'Average interest rate', min: 4, max: 14, step: 0.25, value: 9, unit: 'pct', dp: 2 },
        ],
        draw(v, F) {
          const price = v.e * v.pm, debt = Math.min(price, v.e * v.lm), eq = price - debt, cover = v.e / (debt * v.r / 100);
          return {
            stats: [{ label: 'Debt', value: '$' + debt.toFixed(0) + 'm' }, { label: 'Equity from the fund', value: '$' + eq.toFixed(0) + 'm', note: F.pct(eq / price, 0) + ' of the price' }, { label: 'Interest cover', value: cover.toFixed(1) + 'x', key: true }],
            split: { parts: [{ label: 'Debt', value: debt, tone: 'ink' }, { label: 'Equity', value: eq, tone: 'red' }], format: (x) => '$' + x.toFixed(0) + 'm' },
          };
        },
      },
      hear: ['"Levfin underwrote the buyout at 5.5 turns."', '"Private credit took the deal with a unitranche."'],
      mixup: {
        title: 'Leveraged finance vs high yield',
        text: 'High yield usually means the bond market for sub-investment-grade companies. Leveraged finance is the wider business, covering high-yield bonds, leveraged loans and private credit, and the bank teams that structure and sell them.',
      },
      deeper: 'Regulators have at times warned banks against underwriting deals above about 6x leverage, and track how much leveraged-loan risk banks keep. Bankers describe leverage in "turns": 5.5 turns means 5.5x EBITDA.',
      related: ['lbo', 'high-yield', 'term-loan', 'private-credit'],
    },

    {
      id: 'restructuring',
      term: 'Restructuring',
      aliases: ['restructuring', 'debt restructuring', 'Chapter 11', 'distressed', 'amend and extend', 'debt-for-equity swap', 'creditor committee', 'insolvency', 'sauvegarde'],
      chapter: 'advisory-and-capital-markets',
      level: 'Intermediate',
      short: 'Reorganising a struggling company\'s debts, and sometimes its operations, so it can survive: extending maturities, cutting debt, or swapping debt for shares.',
      body: 'When a company can\'t carry its debt, it\'s often worth more alive than broken up. Lenders and owners negotiate a new deal. Options range from mild to severe: **amend and extend** (push out maturities, reset [[covenant|covenants]]), injecting new money, or a **debt-for-equity swap** where lenders cancel part of their debt and become the owners.\n\nIf creditors can\'t agree privately, a court process can impose a plan: Chapter 11 in the US, procedures such as *sauvegarde* in France. The order of who gets what follows [[seniority]], though negotiation often bends it.',
      example: {
        intro: 'A company\'s EBITDA has fallen from $40m to $20m. It owes $200m: 10x leverage, far too much.',
        steps: [
          'Lenders agree to swap $120m of debt for 90% of the shares, keeping $80m of debt (4x EBITDA).',
          'The business is valued at 6x EBITDA = $120m, so the shares are worth $120m − $80m = $40m.',
          'Lenders end up with $80m of debt + 90% × $40m = $116m of value: a recovery of **58%** on $200m.',
          'Old shareholders keep 10%, worth $4m.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'Lenders swap the rest of their debt for 90% of the shares; old owners keep 10%.',
        inputs: [
          { id: 'e', label: 'EBITDA after the downturn', min: 10, max: 40, step: 1, value: 20, unit: 'm' },
          { id: 'm', label: 'Valuation (× EBITDA)', min: 3, max: 10, step: 0.5, value: 6, unit: 'x' },
          { id: 'keep', label: 'Debt kept after the deal', min: 20, max: 200, step: 10, value: 80, unit: 'm' },
        ],
        draw(v, F) {
          const ev = v.e * v.m, debt = Math.min(v.keep, ev), eq = Math.max(0, ev - debt), rec = debt + 0.9 * eq;
          return { stats: [{ label: 'Value of the business', value: '$' + ev.toFixed(0) + 'm' }, { label: 'Leverage after', value: (v.keep / v.e).toFixed(1) + 'x' }, { label: 'Lenders\' recovery', value: F.pct(rec / 200, 0), key: true, note: '$' + rec.toFixed(0) + 'm of $200m' }] };
        },
      },
      hear: ['"It\'s heading for a debt-for-equity swap."', '"The ad hoc group of lenders has hired advisers."'],
      mixup: {
        title: 'Restructuring vs liquidation',
        text: 'A restructuring keeps the business running under a new capital structure. A liquidation shuts it down and sells the assets piece by piece. Creditors usually recover more from a restructuring, when the business is worth more as a going concern.',
      },
      deeper: 'Restructuring advisers work for the company or for groups of creditors, often for months. Key tactics include "cramdown" (a court imposing a plan on a class of creditors that voted against it) and arguments about valuation, since a lower valuation gives more of the new company to senior creditors.',
      related: ['seniority', 'recovery-rate', 'covenant', 'high-yield'],
    }
  );
})();
