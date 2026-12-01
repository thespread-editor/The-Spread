/* More depth: the investor's (or client's) view on further products. Merged into LIB.depth. */
Object.assign(LIB.depth, {
  tranche: {
    investors: {
      who: 'Each layer has its own buyers. Senior (AAA/AA): bank treasuries, money market funds for short tranches, insurers, asset managers. Mezzanine (A–BB): insurers, credit funds, specialist ABS funds. Equity: hedge funds, specialist funds, and the originator or servicer (often for [[risk-retention|risk retention]]).',
      lookFor: [
        'Seniors: stability of WAL, liquidity, capital and liquidity-ratio treatment, very high break-evens.',
        'Mezzanine: spread for the rating, break-even multiples, trigger behaviour that could cut off their cash.',
        'Equity: expected cash-on-cash and IRR, timing of cash releases, sensitivity to defaults and prepayments, call options.',
      ],
      show: ['Tranche-by-tranche outputs under the same scenario grid', 'Spread vs comparable tranches in recent deals', 'For equity: IRR under default and prepayment scenarios'],
    },
  },
  'leveraged-finance': Object.assign({}, LIB.depth['leveraged-finance'], {
    investors: {
      who: 'CLOs and loan funds (leveraged loans), high-yield funds (bonds), private credit funds (unitranche).',
      lookFor: ['Sponsor and equity cushion', 'Leverage and free cash flow conversion', 'EBITDA quality and add-backs', 'Documentation and covenant flexibility', 'All-in yield vs comparable deals'],
      show: ['Lender presentation and model', 'Quality of earnings report from accountants', 'Comparable deals pricing and terms'],
    },
  }),
  'shipping-finance': Object.assign({}, LIB.depth['shipping-finance'], {
    investors: {
      who: 'Banks, leasing companies, shipping bond investors (notably in Nordic markets), private credit funds.',
      lookFor: ['Charter cover and counterparty quality', 'Fleet age, efficiency and emissions', 'Owner\'s liquidity through cycles', 'Vessel values vs long-term averages'],
      show: ['Fleet list with charters and values', 'Cash break-even per vessel per day vs market rates', 'Downside cases at cycle-low freight rates'],
    },
  }),
  'fx-forward': {
    investors: {
      who: 'Corporate clients hedging foreign-currency income or costs (as clients, not investors).',
      lookFor: ['The forward rate vs their budget rate', 'Credit line or collateral needed', 'Flexibility if timing of cash flows changes (window forwards, options)', 'Hedge accounting'],
      show: ['Hedging policy options (share hedged, tenors)', 'Scenario analysis of outcomes with and without hedges', 'Comparison of forwards and options'],
    },
  },
  'cross-currency-swap': {
    investors: {
      who: 'Companies and banks that borrow in one currency but need another; investors hedging foreign bonds.',
      lookFor: ['All-in cost in the target currency, including the cross-currency basis', 'Credit line and collateral needs (large exposure from principal exchange)', 'Matching the bond\'s cash flows exactly'],
      show: ['All-in cost comparison: issue in home currency vs issue abroad and swap back', 'Exposure profile (PFE) and collateral terms'],
    },
  },
  'hedge-fund': {
    investors: {
      who: 'Pension funds, endowments, family offices, funds of funds, wealthy individuals.',
      lookFor: ['Returns after fees and their correlation with markets', 'Strategy capacity and risk management', 'Liquidity terms (redemption notice, lock-ups)', 'Operational due diligence: valuation, custody, controls'],
      show: ['Track record and drawdowns', 'Risk reports (leverage, exposures)', 'Fund terms'],
    },
  },
  'private-equity': {
    investors: {
      who: 'Limited partners: pension funds, insurers, sovereign wealth funds, endowments, family offices.',
      lookFor: ['Net returns (IRR, MOIC, DPI) by past fund, compared with peers of the same vintage', 'Consistency and the team behind past results', 'Strategy and deal sourcing', 'Fees, carry terms and alignment'],
      show: ['Track record by fund and by deal', 'Value creation analysis (growth, multiple, deleveraging)', 'Terms of the new fund'],
    },
  },
  'venture-capital': {
    investors: {
      who: 'Limited partners in VC funds: endowments, foundations, fund of funds, family offices, corporates.',
      lookFor: ['Access to the best deals', 'Track record of top-performing investments', 'Team and sector focus', 'Reserves for follow-on investments'],
      show: ['Portfolio with markups and realised exits', 'DPI and TVPI by fund', 'Investment thesis'],
    },
  },
  etf: {
    investors: {
      who: 'Retail investors, financial advisers, asset managers, institutions.',
      lookFor: ['Total cost (fee plus trading costs)', 'Tracking difference', 'Liquidity and bid–ask spread', 'Index methodology'],
      show: ['Fee, tracking difference history, holdings, trading volumes'],
    },
  },
  'investment-fund': {
    investors: {
      who: 'Individuals, pension funds, insurers and other institutions.',
      lookFor: ['Net returns vs benchmark', 'Fees', 'Risk and volatility', 'Liquidity and redemption terms', 'Manager and process'],
      show: ['Performance vs benchmark', 'Portfolio and risk reports', 'Fee breakdown'],
    },
  },
  'bond-issue': {
    investors: {
      who: 'The same investors as for [[bond|bonds]]: insurers, pension funds, asset managers, bank treasuries.',
      lookFor: ['New issue premium over the issuer\'s existing bonds', 'Size, maturity and ranking', 'Order book quality (who else is buying)'],
      show: ['Pricing vs secondary curve', 'Investor presentation', 'Book update messages during the day'],
    },
  },
  'futures-contract': {
    investors: {
      who: 'Hedgers (producers, consumers, banks) and speculators.',
      lookFor: ['Liquidity of the contract and its months', 'Margin requirements', 'Basis risk vs the actual exposure'],
      show: ['Hedge effectiveness vs the underlying exposure', 'Margin and liquidity needs under stress moves'],
    },
  },
  option: {
    investors: {
      who: 'Investors hedging portfolios, companies hedging prices or rates, traders.',
      lookFor: ['Premium vs protection gained', 'Implied volatility vs history', 'Strike and expiry choice'],
      show: ['Payoff diagrams', 'Premium for a ladder of strikes', 'Scenario outcomes vs other hedges'],
    },
  },
});
