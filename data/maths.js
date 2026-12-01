/* "The maths" boxes, by term id. Shown on each term page after the worked example.
   Each entry: { title, expr, where: [[symbol, meaning]], note }. Text in "where" and "note" can use [[links]] and **bold**.
   Notation: × multiply, ÷ divide, ^ power, √ square root, Σ add up over all periods, max(a, b) the larger of a and b. */
window.LIB = window.LIB || {};

LIB.maths = {
  /* ---------- 1. Money and time ---------- */
  interest: [
    { title: 'Simple interest', expr: 'I = P × r × t', where: [['I', 'interest owed'], ['P', 'principal (amount borrowed)'], ['r', 'yearly interest rate, as a decimal (5% = 0.05)'], ['t', 'time in years (a quarter = 0.25)']], note: 'Example: $10,000 × 0.05 × 1 = $500.' },
  ],
  compounding: [
    { title: 'Compound growth', expr: 'FV = PV × (1 + r)^n', where: [['FV', 'value at the end'], ['PV', 'amount today'], ['r', 'rate per period'], ['n', 'number of periods']] },
    { title: 'Compounding m times a year', expr: 'FV = PV × (1 + r ÷ m)^(m × years)', where: [['m', 'compounding periods per year (12 = monthly)']], note: 'As m grows, this tends to continuous compounding: FV = PV × e^(r × years). At 5%: yearly 1.0500, monthly 1.0512, continuous 1.0513.' },
    { title: 'Rule of 72', expr: 'years to double ≈ 72 ÷ (rate in %)', note: 'Exact: ln(2) ÷ ln(1 + r). At 6%: 72 ÷ 6 = 12; exact 11.9.' },
  ],
  'present-value': [
    { title: 'One payment', expr: 'PV = FV ÷ (1 + r)^n', where: [['PV', 'value today'], ['FV', 'amount received in n periods'], ['r', 'discount rate per period']] },
    { title: 'Several payments', expr: 'PV = Σ CFₜ ÷ (1 + r)^t', where: [['CFₜ', 'cash received at the end of period t']] },
  ],
  'discount-rate': [
    { title: 'Solving for the rate', expr: 'r = (FV ÷ PV)^(1 ÷ n) − 1', where: [['FV', 'future amount'], ['PV', 'price paid today'], ['n', 'years']], note: 'Pay $863.84 today for $1,000 in 3 years: (1,000 ÷ 863.84)^(1/3) − 1 = 5.0%.' },
  ],
  'basis-point': [
    { title: 'Conversions', expr: '1 bp = 0.01% = 0.0001\n100 bp = 1%', where: [] },
    { title: 'Cost of a change in rate', expr: 'Δ interest per year = N × Δbp ÷ 10,000', where: [['N', 'amount (notional or principal)'], ['Δbp', 'change in basis points']], note: '$10m × 25 ÷ 10,000 = $25,000.' },
  ],
  principal: [
    { title: 'Interest follows the outstanding principal', expr: 'Iₜ = Bₜ₋₁ × r × τ', where: [['Iₜ', 'interest for period t'], ['Bₜ₋₁', 'principal outstanding at the start of the period'], ['τ', 'length of the period in years']] },
  ],
  'time-value-of-money': [
    { title: 'The two directions of one equation', expr: 'FV = PV × (1 + r)^n   ⇔   PV = FV ÷ (1 + r)^n', where: [['r', 'return available elsewhere'], ['n', 'number of years']] },
  ],
  'future-value': [
    { title: 'Future value', expr: 'FV = PV × (1 + r)^n', where: [['PV', 'amount today'], ['r', 'rate per period'], ['n', 'number of periods']] },
    { title: 'Future value of regular savings', expr: 'FV = PMT × [(1 + r)^n − 1] ÷ r', where: [['PMT', 'amount saved at the end of each period']], note: '$100 a month at 0.5% a month for 120 months: $100 × (1.005^120 − 1) ÷ 0.005 = $16,387.93.' },
  ],
  npv: [
    { title: 'Net present value', expr: 'NPV = −C₀ + Σ CFₜ ÷ (1 + r)^t', where: [['C₀', 'cost paid today'], ['CFₜ', 'cash received at the end of year t'], ['r', 'required return (discount rate)']], note: 'Decision rule: invest if NPV > 0.' },
  ],
  irr: [
    { title: 'Definition', expr: '0 = −C₀ + Σ CFₜ ÷ (1 + IRR)^t', where: [['IRR', 'the rate that makes NPV exactly zero']], note: 'There is no general formula; it is found by trial and error (or a spreadsheet\'s IRR function). For a single payment in and out: IRR = (out ÷ in)^(1 ÷ years) − 1.' },
  ],
  annuity: [
    { title: 'Present value of an annuity', expr: 'PV = PMT × [1 − (1 + r)^−n] ÷ r', where: [['PMT', 'level payment each period'], ['r', 'rate per period'], ['n', 'number of payments']] },
    { title: 'Payment needed to repay a loan', expr: 'PMT = PV × r ÷ [1 − (1 + r)^−n]', note: '$10,000 at 6% over 3 years: 10,000 × 0.06 ÷ (1 − 1.06^−3) = $3,741.10 a year.' },
    { title: 'Perpetuity and growing perpetuity', expr: 'PV = PMT ÷ r        PV = PMT₁ ÷ (r − g)', where: [['g', 'growth rate of the payments (must be below r)']] },
  ],
  amortisation: [
    { title: 'Each period of a level-payment loan', expr: 'Iₜ = r × Bₜ₋₁\nPrincipalₜ = PMT − Iₜ\nBₜ = Bₜ₋₁ − Principalₜ', where: [['Bₜ', 'balance after payment t'], ['PMT', 'level payment, from the [[annuity]] formula']] },
    { title: 'Balance still owed after k payments', expr: 'Bₖ = PV × (1 + r)^k − PMT × [(1 + r)^k − 1] ÷ r' },
  ],
  'day-count': [
    { title: 'Interest for a period', expr: 'I = N × r × (days ÷ year basis)', where: [['N', 'principal or notional'], ['days', 'days counted under the convention'], ['year basis', '360 (Actual/360, 30/360) or 365 (Actual/365)']] },
    { title: '30/360 day count', expr: 'days = 360 × (Y₂ − Y₁) + 30 × (M₂ − M₁) + (D₂ − D₁)', note: 'With day 31 treated as 30 (exact rules vary slightly between versions).' },
    { title: 'Actual/360 over a full year', expr: 'effective yearly rate = r × 365 ÷ 360', note: '5% × 365 ÷ 360 = 5.07%.' },
  ],

  /* ---------- 2. Reading a company ---------- */
  'income-statement': [
    { title: 'From revenue to net income', expr: 'Gross profit = Revenue − COGS\nEBITDA = Gross profit − Operating costs\nEBIT = EBITDA − D&A\nPBT = EBIT − Interest\nNet income = PBT × (1 − tax rate)', where: [['COGS', 'cost of goods sold'], ['D&A', 'depreciation and amortisation'], ['PBT', 'profit before tax']] },
  ],
  'balance-sheet': [
    { title: 'The accounting equation', expr: 'Assets = Liabilities + Equity', note: 'Every transaction changes both sides by the same amount (or moves value within one side).' },
  ],
  'cash-flow-statement': [
    { title: 'Indirect method', expr: 'CFO = Net income + D&A − ΔNWC (± other non-cash items)\nΔCash = CFO + CFI + CFF', where: [['CFO', 'cash flow from operations'], ['ΔNWC', 'increase in [[working-capital|working capital]]'], ['CFI', 'cash flow from investing (negative when buying assets)'], ['CFF', 'cash flow from financing']] },
  ],
  ebitda: [
    { title: 'Two ways to the same number', expr: 'EBITDA = Revenue − COGS − Operating costs\nEBITDA = EBIT + D&A', where: [] },
    { title: 'Margin', expr: 'EBITDA margin = EBITDA ÷ Revenue' },
  ],
  'free-cash-flow': [
    { title: 'Simple version', expr: 'FCF = CFO − Capex' },
    { title: 'Unlevered free cash flow (used in a DCF)', expr: 'UFCF = EBIT × (1 − t) + D&A − Capex − ΔNWC', where: [['t', 'tax rate'], ['ΔNWC', 'increase in working capital']], note: 'Measured before interest, so it belongs to lenders and shareholders together.' },
  ],
  'working-capital': [
    { title: 'Definition', expr: 'NWC = Receivables + Inventory − Payables' },
    { title: 'Working capital in days', expr: 'DSO = Receivables ÷ Revenue × 365\nDIO = Inventory ÷ COGS × 365\nDPO = Payables ÷ COGS × 365\nCash conversion cycle = DSO + DIO − DPO' },
  ],
  depreciation: [
    { title: 'Straight-line', expr: 'Yearly charge = (Cost − Residual value) ÷ Useful life' },
    { title: 'Declining balance', expr: 'Chargeₜ = rate × Book valueₜ₋₁', note: 'Front-loads the charge: higher in early years, lower later.' },
  ],
  'leverage-ratio': [
    { title: 'Leverage and coverage', expr: 'Gross leverage = Debt ÷ EBITDA\nNet leverage = (Debt − Cash) ÷ EBITDA\nInterest cover = EBITDA ÷ Interest', where: [] },
  ],

  /* ---------- 3. Valuing a company ---------- */
  'enterprise-value': [
    { title: 'The equity bridge', expr: 'EV = Equity value + Debt − Cash + Preferred shares + Minority interests (+ leases, pension deficits…)', note: 'Exactly which items to include is defined deal by deal.' },
  ],
  'equity-value': [
    { title: 'Equity value and per share', expr: 'Equity value = EV − Net debt\nValue per share = Equity value ÷ Fully diluted shares' },
    { title: 'Why debt amplifies', expr: '% change in equity = % change in EV × (EV ÷ Equity)', note: 'With EV $14m and equity $11m, a 10% rise in EV is a 10% × 14 ÷ 11 = 12.7% rise in equity.' },
  ],
  'valuation-multiple': [
    { title: 'Common multiples', expr: 'EV ÷ EBITDA     EV ÷ Revenue     P/E = Share price ÷ EPS' },
    { title: 'Where a multiple comes from (steady growth forever)', expr: 'EV ÷ EBITDA = c × (1 + g) ÷ (r − g)', where: [['c', 'share of EBITDA that becomes free cash flow'], ['g', 'long-term growth'], ['r', 'required return (WACC)']] },
  ],
  dcf: [
    { title: 'Enterprise value from a DCF', expr: 'EV = Σ FCFₜ ÷ (1 + WACC)^t  +  TV ÷ (1 + WACC)^N', where: [['FCFₜ', 'unlevered free cash flow in year t'], ['N', 'last forecast year'], ['TV', '[[terminal-value|terminal value]] at the end of year N']] },
    { title: 'Mid-year convention', expr: 'discount factor = 1 ÷ (1 + WACC)^(t − 0.5)', note: 'Treats each year\'s cash as arriving mid-year, which raises the value slightly.' },
  ],
  wacc: [
    { title: 'WACC', expr: 'WACC = E ÷ (D + E) × Rₑ + D ÷ (D + E) × R_d × (1 − t)', where: [['E, D', 'market values of equity and debt'], ['Rₑ', 'cost of equity'], ['R_d', 'cost of debt (pre-tax)'], ['t', 'tax rate']] },
    { title: 'CAPM (cost of equity)', expr: 'Rₑ = R_f + β × ERP', where: [['R_f', 'risk-free rate (government bond yield)'], ['β', 'beta: how much the share moves with the market'], ['ERP', 'equity risk premium']] },
  ],
  'terminal-value': [
    { title: 'Perpetuity growth (Gordon)', expr: 'TV = FCF_N × (1 + g) ÷ (WACC − g)', where: [['g', 'growth forever after year N (must be below WACC)']] },
    { title: 'Exit multiple', expr: 'TV = EBITDA_N × exit multiple' },
    { title: 'Implied exit multiple of a perpetuity TV', expr: 'implied EV/EBITDA = TV ÷ EBITDA_N' },
  ],
  'comparable-companies': [
    { title: 'Applying comps', expr: 'Target EV = median peer multiple × target EBITDA' },
  ],
  'precedent-transactions': [
    { title: 'Control premium', expr: 'Premium = Offer price per share ÷ Undisturbed share price − 1', where: [['Undisturbed price', 'the share price before any rumours or announcement']] },
  ],

  /* ---------- 4. Risk and numbers ---------- */
  average: [
    { title: 'Mean and median', expr: 'Mean = (x₁ + x₂ + … + xₙ) ÷ n\nMedian = middle value when sorted (average of the two middle ones if n is even)' },
    { title: 'Compound (geometric) average return', expr: 'CAGR = [(1 + r₁) × (1 + r₂) × … × (1 + rₙ)]^(1 ÷ n) − 1', note: 'Equivalently (end value ÷ start value)^(1 ÷ years) − 1.' },
  ],
  volatility: [
    { title: 'Standard deviation', expr: 'σ = √[ Σ (xᵢ − mean)² ÷ n ]', note: 'Use n − 1 instead of n when estimating from a sample.' },
    { title: 'Scaling with time', expr: 'σ_year = σ_day × √252        σ_month = σ_year ÷ √12', where: [['252', 'trading days in a year']] },
  ],
  correlation: [
    { title: 'Correlation', expr: 'ρ = Cov(X, Y) ÷ (σ_X × σ_Y)', where: [['Cov', 'covariance: average of (X − mean X) × (Y − mean Y)']] },
    { title: 'Risk of a two-asset mix', expr: 'σₚ² = w₁²σ₁² + w₂²σ₂² + 2 w₁ w₂ ρ σ₁ σ₂', where: [['w', 'weights (adding up to 1)'], ['σ', 'volatilities'], ['ρ', 'correlation']] },
  ],
  diversification: [
    { title: 'Number of defaults among n independent loans', expr: 'P(k defaults) = C(n, k) × p^k × (1 − p)^(n − k)', where: [['C(n, k)', 'number of ways to choose k loans out of n'], ['p', 'probability each loan defaults']] },
    { title: 'Risk falls with the square root of n', expr: 'σ(average of n independent bets) = σ ÷ √n' },
  ],
  'probability-of-default': [
    { title: 'Over several years', expr: 'Cumulative PD over n years = 1 − (1 − PD)^n' },
    { title: 'From a cumulative PD back to a yearly one', expr: 'PD = 1 − (1 − cumulative PD)^(1 ÷ n)' },
  ],
  'loss-given-default': [
    { title: 'LGD', expr: 'LGD = 1 − Recovery rate\nRecovery rate = (Recovered − Costs) ÷ EAD', note: 'Economic LGD discounts recoveries back to the default date: Recovered ÷ (1 + r)^(years to recover).' },
  ],
  'exposure-at-default': [
    { title: 'EAD of a credit line', expr: 'EAD = Drawn + CCF × Undrawn', where: [['CCF', 'credit conversion factor: share of the unused line expected to be drawn before default']] },
  ],
  'expected-loss': [
    { title: 'Expected loss', expr: 'EL = PD × LGD × EAD', note: 'For a portfolio, add up EL loan by loan.' },
  ],
  var: [
    { title: 'Parametric (bell-curve) VaR', expr: 'VaR = z × σ_daily × V × √t', where: [['z', '1.645 for 95%, 2.326 for 99%'], ['σ_daily', 'daily volatility'], ['V', 'portfolio value'], ['t', 'horizon in days']] },
    { title: 'Expected shortfall (bell curve)', expr: 'ES = σ × V × φ(z) ÷ (1 − c)', where: [['φ', 'height of the standard bell curve at z'], ['c', 'confidence level']], note: 'At 97.5%, ES ≈ 2.34 σV, close to the 99% VaR of 2.33 σV.' },
  ],

  /* ---------- 5. Interest rates ---------- */
  'policy-rate': [
    { title: 'Effect on a floating-rate borrower', expr: 'Δ yearly interest = Floating debt × Δ policy rate' },
  ],
  sofr: [
    { title: 'Term SOFR loan interest', expr: 'I = N × (Term SOFR + margin) × days ÷ 360' },
    { title: 'Compounded SOFR in arrears', expr: 'rate = [ Π (1 + SOFRᵢ × dᵢ ÷ 360) − 1 ] × 360 ÷ D', where: [['SOFRᵢ', 'SOFR for business day i'], ['dᵢ', 'calendar days that rate applies (3 over a weekend)'], ['D', 'days in the period'], ['Π', 'multiply all the terms together']] },
  ],
  estr: [
    { title: 'Overnight interest and compounding', expr: 'I (one night) = N × €STR ÷ 360\nCompounded over the period = N × [ Π (1 + rᵢ × dᵢ ÷ 360) − 1 ]' },
  ],
  libor: [
    { title: 'Fallback from LIBOR to SOFR', expr: 'New rate = Term SOFR (or compounded SOFR) + spread adjustment + original margin', note: 'The spread adjustment was fixed for each LIBOR tenor (about 0.26% for 3 months).' },
  ],
  'yield-curve': [
    { title: 'Implied forward rate', expr: '(1 + y₂)² = (1 + y₁) × (1 + f₁,₂)   ⇒   f₁,₂ = (1 + y₂)² ÷ (1 + y₁) − 1', where: [['y₁, y₂', 'yields for 1 and 2 years'], ['f₁,₂', 'one-year rate starting in one year implied by the curve']] },
    { title: 'Curve slope', expr: '2s10s = y₁₀ − y₂ (in bp)' },
  ],
  'real-interest-rate': [
    { title: 'Fisher equation', expr: '(1 + i) = (1 + r) × (1 + π)   ⇒   r = (1 + i) ÷ (1 + π) − 1 ≈ i − π', where: [['i', 'nominal rate'], ['r', 'real rate'], ['π', 'inflation']] },
  ],
  repo: [
    { title: 'Repo cash and repurchase price', expr: 'Cash = Market value × (1 − haircut)\nRepurchase price = Cash × (1 + repo rate × days ÷ 360)' },
  ],

  /* ---------- 6. Bonds and credit ---------- */
  bond: [
    { title: 'Bond price', expr: 'P = Σ C ÷ (1 + y)^t  +  F ÷ (1 + y)^n', where: [['C', 'coupon per period'], ['F', 'face value'], ['y', 'yield per period'], ['n', 'number of periods']] },
    { title: 'Clean and dirty price', expr: 'Dirty price = Clean price + Accrued interest', note: 'Quotes are usually clean; the buyer pays the dirty price.' },
  ],
  coupon: [
    { title: 'Coupon and current yield', expr: 'Coupon per year = coupon rate × face value\nCurrent yield = Coupon per year ÷ Price' },
  ],
  'yield-to-maturity': [
    { title: 'Definition', expr: 'Price = Σ C ÷ (1 + y)^t + F ÷ (1 + y)^n,  solved for y', note: 'Found numerically. For semi-annual bonds, y is per half-year and is quoted × 2.' },
  ],
  duration: [
    { title: 'Macaulay and modified duration', expr: 'D_Mac = Σ t × PV(CFₜ) ÷ Price\nD_Mod = D_Mac ÷ (1 + y ÷ k)', where: [['k', 'coupon payments per year']] },
    { title: 'Price change estimate', expr: 'ΔP ÷ P ≈ −D_Mod × Δy + ½ × Convexity × (Δy)²' },
    { title: 'DV01', expr: 'DV01 = D_Mod × Price × 0.0001', note: 'The money change for a 1 bp move in yield.' },
  ],
  spread: [
    { title: 'Credit spread', expr: 'Spread = Corporate yield − Government yield (same maturity)' },
    { title: 'What the spread pays for (rough)', expr: 'Spread ≈ PD × LGD + risk premium + liquidity premium' },
  ],
  'recovery-rate': [
    { title: 'Recovery', expr: 'Recovery rate = Value received ÷ Amount owed\nEffective recovery = Value ÷ (1 + r)^(years) ÷ Amount owed' },
  ],
  'investment-grade': [
    { title: 'Cost of the rating gap', expr: 'Extra interest per year = Δ spread (bp) ÷ 10,000 × Amount borrowed' },
  ],
  'high-yield': [
    { title: 'Return after defaults', expr: 'Net return ≈ Yield − Default rate × (1 − Recovery rate)' },
  ],

  /* ---------- 7. Equities ---------- */
  share: [
    { title: 'Per-share measures', expr: 'EPS = Net income ÷ Shares outstanding\nOwnership = Your shares ÷ Shares outstanding' },
  ],
  dilution: [
    { title: 'A funding round', expr: 'Price per share = Pre-money ÷ Shares before\nNew shares = Money raised ÷ Price per share\nPost-money = Pre-money + Money raised\nOwnership after = Shares held ÷ (Shares before + New shares)' },
  ],
  ipo: [
    { title: 'Proceeds and first-day gain', expr: 'Gross proceeds = Shares sold × Offer price\nNet proceeds = Gross × (1 − fee)\nFirst-day pop = Opening price ÷ Offer price − 1\nMoney left on the table = Shares sold × (Opening price − Offer price)' },
  ],
  dividend: [
    { title: 'Dividend measures', expr: 'DPS = Payout ratio × Net income ÷ Shares\nDividend yield = DPS ÷ Share price' },
    { title: 'Dividend discount (Gordon) model', expr: 'Share price = DPS next year ÷ (Rₑ − g)', where: [['Rₑ', 'return shareholders require'], ['g', 'long-term dividend growth']] },
  ],
  buyback: [
    { title: 'Buyback arithmetic', expr: 'Shares bought = Cash spent ÷ Share price\nNew EPS = Net income ÷ (Shares − Shares bought)', note: 'Strictly, net income also falls slightly because the cash no longer earns interest.' },
  ],
  'stock-index': [
    { title: 'Market-cap-weighted index', expr: 'Weightᵢ = Market capᵢ ÷ Σ Market caps\nIndex return = Σ Weightᵢ × Returnᵢ' },
  ],
  'market-cap': [
    { title: 'Market cap', expr: 'Market cap = Share price × Shares outstanding\nEV = Market cap + Net debt (+ other claims)' },
  ],
  'cap-table': [
    { title: 'After a round', expr: 'Ownershipᵢ = Sharesᵢ ÷ Total fully diluted shares\nExisting holders\' share is multiplied by Pre-money ÷ Post-money' },
  ],

  /* ---------- 8. Derivatives ---------- */
  forward: [
    { title: 'Forward price (cost of carry)', expr: 'F = S × e^((r + u − y) × T)', where: [['S', 'spot price'], ['r', 'financing rate'], ['u', 'storage cost (as a yearly rate)'], ['y', 'income or convenience yield'], ['T', 'years to delivery']] },
    { title: 'Value of a forward at delivery', expr: 'To the buyer = (Price at delivery − F) × Quantity' },
  ],
  'futures-contract': [
    { title: 'Daily settlement', expr: 'Variation marginₜ = (Pₜ − Pₜ₋₁) × Contract size × Number of contracts' },
  ],
  option: [
    { title: 'Payoffs at expiry', expr: 'Call = max(S − K, 0)        Put = max(K − S, 0)\nProfit = Payoff − Premium', where: [['S', 'price at expiry'], ['K', 'strike']] },
    { title: 'Black–Scholes (European call)', expr: 'C = S × N(d₁) − K × e^(−rT) × N(d₂)\nd₁ = [ln(S ÷ K) + (r + σ² ÷ 2) × T] ÷ (σ√T)\nd₂ = d₁ − σ√T', where: [['N', 'cumulative normal distribution'], ['σ', 'volatility'], ['T', 'years to expiry'], ['r', 'risk-free rate']] },
    { title: 'Put–call parity', expr: 'Call − Put = S − K × e^(−rT)' },
  ],
  'interest-rate-swap': [
    { title: 'Swap rate', expr: 'K × Σ τᵢ × DFᵢ = Σ τᵢ × Fᵢ × DFᵢ', where: [['K', 'fixed rate that makes the swap worth zero'], ['τᵢ', 'length of period i in years'], ['DFᵢ', 'discount factor for payment date i'], ['Fᵢ', 'forward floating rate for period i']] },
    { title: 'Value to the fixed payer later on (approximation)', expr: 'MTM ≈ N × (Market swap rate − K) × Annuity', where: [['Annuity', 'Σ τᵢ × DFᵢ over the remaining payments']] },
  ],
  'interest-rate-cap': [
    { title: 'Caplet payoff', expr: 'Payout = N × τ × max(L − K, 0)', where: [['L', 'floating rate fixed for the period'], ['K', 'strike'], ['τ', 'period length in years']] },
    { title: 'Caplet price (normal / Bachelier model)', expr: 'Price = N × τ × DF × [ (F − K) × N(d) + σ√T × φ(d) ],   d = (F − K) ÷ (σ√T)', where: [['F', 'forward rate'], ['σ', 'normal volatility (in rate points per year)'], ['φ', 'bell-curve height']], note: 'A cap is the sum of its caplets.' },
  ],
  'interest-rate-floor': [
    { title: 'Floorlet payoff', expr: 'Payout = N × τ × max(K − L, 0)' },
    { title: 'Cap–floor parity', expr: 'Cap − Floor (same strike) = Pay-fixed swap at that rate' },
  ],
  cds: [
    { title: 'Premium and payout', expr: 'Premium per year = Spread × Notional\nPayout on default = Notional × (1 − Recovery)' },
    { title: 'Credit triangle (rule of thumb)', expr: 'Spread ≈ PD × (1 − Recovery)   ⇒   PD ≈ Spread ÷ (1 − Recovery)' },
  ],
  'counterparty-risk': [
    { title: 'Exposure with and without netting', expr: 'Without netting = Σ max(Vᵢ, 0)\nWith netting = max(Σ Vᵢ, 0)\nAfter collateral = max(Σ Vᵢ − C, 0)', where: [['Vᵢ', 'value of trade i to the Bank'], ['C', 'collateral held']] },
  ],
  pfe: [
    { title: 'Definitions', expr: 'EE(t) = average of max(V(t), 0) over scenarios\nPFE_α(t) = α-percentile of max(V(t), 0)', where: [['V(t)', 'value of the trade to the Bank at time t'], ['α', 'confidence level, e.g. 95%']] },
    { title: 'Teaching approximation for a swap', expr: 'PFE(t) ≈ z_α × σ × √t × N × A(t)\nEE(t) ≈ 0.399 × σ × √t × N × A(t)', where: [['σ', 'yearly volatility of the swap rate (normal)'], ['A(t)', 'value of 1 per year paid over the remaining life']] },
  ],
  cva: [
    { title: 'CVA', expr: 'CVA = LGD × Σ EE(tᵢ) × PD(tᵢ₋₁, tᵢ) × DF(tᵢ)', where: [['PD(tᵢ₋₁, tᵢ)', 'chance of default in that time slice'], ['DF', 'discount factor']] },
    { title: 'Quick estimate', expr: 'CVA ≈ Average EE × Credit spread × Maturity', note: 'Uses spread ≈ PD × LGD.' },
  ],
  isda: [
    { title: 'Close-out netting', expr: 'Close-out amount = Σ (value of every terminated trade) ± unpaid amounts', note: 'One net sum, owed one way.' },
  ],
  csa: [
    { title: 'Collateral call', expr: 'Required = max(Exposure − Threshold, 0)\nTransfer = Required − Held  (only if |Transfer| ≥ Minimum transfer amount)' },
  ],

  /* ---------- 9. FX and commodities ---------- */
  'spot-rate': [
    { title: 'Converting', expr: 'Euros = Dollars ÷ EUR/USD        Dollars = Euros × EUR/USD', note: 'EUR/USD = dollars per euro.' },
  ],
  'fx-forward': [
    { title: 'Forward rate (simple interest, up to a year)', expr: 'F = S × (1 + r_quote × t) ÷ (1 + r_base × t)\nForward points = (F − S) × 10,000', where: [['S', 'spot rate'], ['r_quote', 'interest rate of the second currency (USD in EUR/USD)'], ['r_base', 'interest rate of the first currency (EUR)'], ['t', 'time in years']] },
  ],
  'interest-rate-parity': [
    { title: 'Covered interest parity', expr: 'F ÷ S = (1 + r_quote) ÷ (1 + r_base)', note: 'Continuous version: F = S × e^((r_quote − r_base) × t).' },
  ],
  hedging: [
    { title: 'Proceeds with a partial hedge', expr: 'Home currency received = h × N ÷ F + (1 − h) × N ÷ S_T', where: [['h', 'hedge ratio'], ['N', 'foreign amount'], ['F', 'forward rate locked in'], ['S_T', 'spot rate when paid']] },
  ],
  'cross-currency-swap': [
    { title: 'Principal and interest legs', expr: 'Euro principal = Dollar principal ÷ S₀\nEuro interest = Euro principal × euro rate × τ\nDollar interest = Dollar principal × dollar rate × τ', note: 'Principals are exchanged back at maturity at the same S₀.' },
  ],
  contango: [
    { title: 'Futures curve', expr: 'F(T) = S × e^((r + u − y) × T)', where: [['u', 'storage cost'], ['y', 'convenience yield']], note: 'Contango when r + u > y.' },
  ],
  backwardation: [
    { title: 'Futures curve', expr: 'F(T) = S × e^((r + u − y) × T)', note: 'Backwardation when the convenience yield y exceeds r + u.' },
  ],

  /* ---------- 10. How a bank works ---------- */
  deposits: [
    { title: 'Deposit beta', expr: 'Δ deposit rate = β × Δ policy rate\nΔ yearly cost = Deposits × β × Δ policy rate', where: [['β', 'share of the rate change passed on to depositors']] },
  ],
  'net-interest-margin': [
    { title: 'NII and NIM', expr: 'NII = Σ rate on each asset × asset − Σ rate on each liability × liability\nNIM = NII ÷ Interest-earning assets' },
  ],
  cet1: [
    { title: 'Ratios and headroom', expr: 'CET1 ratio = CET1 capital ÷ RWA\nHeadroom = CET1 − Requirement × RWA\nLoss the bank can absorb before the requirement = Headroom' },
  ],
  'risk-weighted-assets': [
    { title: 'Building RWA', expr: 'Credit RWA = Σ EAD × Risk weight\nTotal RWA = Credit RWA + 12.5 × (Market risk capital + Operational risk capital)', note: '12.5 = 1 ÷ 8%, converting a capital charge back into risk-weighted assets.' },
  ],
  'liquidity-coverage-ratio': [
    { title: 'LCR', expr: 'LCR = HQLA ÷ [ Outflows − min(Inflows, 75% × Outflows) ] ≥ 100%', where: [['Outflows', 'Σ balance × assumed run-off rate'], ['HQLA', 'high-quality liquid assets, after haircuts']] },
  ],
  nsfr: [
    { title: 'NSFR', expr: 'NSFR = Σ Funding × ASF factor ÷ Σ Assets × RSF factor ≥ 100%' },
  ],
  'bank-run': [
    { title: 'Loss from selling bonds below their cost', expr: 'Book value sold = Cash raised ÷ (1 − price fall)\nLoss realised = Book value sold × price fall' },
  ],

  /* ---------- 11. Loans and lending ---------- */
  'revolving-credit-facility': [
    { title: 'Cost of a revolver for a period', expr: 'Cost = Drawn × (Benchmark + Margin) × d ÷ 360 + Undrawn × Commitment fee × d ÷ 360' },
  ],
  'term-loan': [
    { title: 'Final payment with yearly amortisation', expr: 'Final payment = Original amount × (1 − a × (n − 1))', where: [['a', 'share of the original amount repaid each year'], ['n', 'years to maturity']], note: '$50m, 10% a year, 5 years: $50m × (1 − 0.1 × 4) = $30m, of which $25m is the balloon.' },
  ],
  syndication: [
    { title: 'Allocation', expr: 'Available to sell = Loan size − Arranger target hold\nScale-back = Available ÷ Total orders (if orders exceed it)\nFinal hold = Loan size − min(Orders, Available)' },
  ],
  'facility-agent': [
    { title: 'Pro rata sharing', expr: 'Lender\'s share of any payment = Lender\'s commitment ÷ Total commitments × Payment' },
  ],
  margin: [
    { title: 'All-in rate', expr: 'All-in rate = Benchmark + Margin (from the grid at the current leverage)' },
  ],
  'loan-fees': [
    { title: 'All-in margin (simple)', expr: 'All-in margin ≈ Margin + Upfront fee ÷ Expected life', note: 'A more precise version discounts the fee: Upfront fee ÷ annuity factor.' },
  ],
  covenant: [
    { title: 'Headroom on a leverage covenant', expr: 'EBITDA at breach = Net debt ÷ Covenant level\nHeadroom = 1 − EBITDA at breach ÷ Current EBITDA' },
  ],
  'security-collateral': [
    { title: 'Secured recovery', expr: 'Recovery = min(Claim, Sale proceeds − Costs)\nSurplus for others = max(0, Sale proceeds − Costs − Claim)' },
  ],

  /* ---------- 12. Advisory and capital markets ---------- */
  underwriting: [
    { title: 'Underwriting result', expr: 'P&L ≈ Fee − D_Mod × Δy × Deal size', where: [['Δy', 'rise in yield needed to sell the bonds']] },
  ],
  bookbuilding: [
    { title: 'Coverage', expr: 'Coverage = Total demand at the chosen price ÷ Amount on offer\nAllocation rate = Amount on offer ÷ Total demand' },
  ],
  'bond-issue': [
    { title: 'Pricing', expr: 'New-issue yield = Benchmark yield + Spread\nNew issue premium = New-issue spread − Spread on the issuer\'s existing bonds' },
  ],
  'leveraged-finance': [
    { title: 'Buyout funding', expr: 'Price = EBITDA × Purchase multiple\nDebt = EBITDA × Debt multiple\nEquity = Price − Debt\nInterest cover = EBITDA ÷ (Debt × Rate)' },
  ],
  restructuring: [
    { title: 'Debt-for-equity recovery', expr: 'Equity value = EV − New debt\nRecovery = (New debt + Lenders\' share × Equity value) ÷ Old debt' },
  ],

  /* ---------- 13. Structured and asset finance ---------- */
  ltv: [
    { title: 'LTV and cushion', expr: 'LTV = Loan ÷ Asset value\nCushion = 1 − LTV\nValue fall before the loan is uncovered = 1 − LTV' },
    { title: 'Tranche LTV', expr: 'LTV of class X = (Balance of class X + all classes senior to it) ÷ Asset value', note: 'See [[tranche-ltv|tranche LTV]].' },
  ],
  tranche: [
    { title: 'Loss allocated to a tranche', expr: 'Tranche loss = min( max(L − A, 0), D − A )', where: [['L', 'pool loss (as % of pool)'], ['A', 'attachment point'], ['D', 'detachment point']] },
  ],
  waterfall: [
    { title: 'Sequential payment', expr: 'Paidᵢ = min(Dueᵢ, Cash remaining after items 1 … i−1)' },
  ],
  trigger: [
    { title: 'Typical tests', expr: 'DSCR = Collections ÷ Senior debt service\nCumulative loss % = Σ losses to date ÷ Original pool\nDelinquency % = 60+ days past due balance ÷ Pool balance' },
  ],
  'warehouse-facility': [
    { title: 'Borrowing base', expr: 'Borrowing base = Σ Eligible asset value × Advance rate (− concentration excess)\nHeadroom = Borrowing base − Drawn' },
  ],
  abs: [
    { title: 'Excess spread', expr: 'Excess spread = Pool yield − Weighted note coupon × (Notes ÷ Pool) − Servicing fee − Losses', note: 'All as yearly percentages of the pool.' },
    { title: 'Weighted average life', expr: 'WAL = Σ t × Principalₜ ÷ Σ Principalₜ', note: 'See [[wal|WAL]].' },
  ],
  rmbs: [
    { title: 'Prepayment speeds', expr: 'SMM = 1 − (1 − CPR)^(1 ÷ 12)\nPrepaymentₜ = SMM × (Balance after scheduled principal)', where: [['CPR', 'constant prepayment rate (yearly)'], ['SMM', 'single monthly mortality (monthly)']] },
  ],
  clo: [
    { title: 'Coverage tests', expr: 'OC ratio (class X) = Collateral par ÷ Notes of class X and above\nIC ratio (class X) = Interest collected ÷ Interest due on class X and above' },
  ],
  'covered-bond': [
    { title: 'Overcollateralisation', expr: 'OC = Cover pool ÷ Covered bonds outstanding − 1' },
  ],
  'aviation-finance': [
    { title: 'Lease rate factor', expr: 'LRF = Monthly rent ÷ Aircraft value', note: 'See [[lease-rate-factor|lease rate factor]].' },
  ],
  'shipping-finance': [
    { title: 'Value maintenance clause', expr: 'Maximum loan = Ship value × Maximum LTV\nPrepayment needed = max(0, Loan − Maximum loan)' },
  ],
  'project-finance': [
    { title: 'Debt sizing from DSCR', expr: 'Maximum debt service = CFADS ÷ Minimum DSCR\nDebt capacity = Maximum debt service × [1 − (1 + r)^−n] ÷ r\nDebt = min(Debt capacity, Gearing cap × Project cost)' },
    { title: 'Sculpted repayment', expr: 'Debt serviceₜ = CFADSₜ ÷ Target DSCR\nPrincipalₜ = Debt serviceₜ − Interestₜ' },
  ],
  dscr: [
    { title: 'DSCR and LLCR', expr: 'DSCR = CFADS ÷ (Interest + Scheduled principal)\nLLCR = PV of CFADS over the loan life ÷ Debt outstanding' },
  ],
  haircut: [
    { title: 'Haircut', expr: 'Cash lent = Collateral value × (1 − haircut)\nCushion after a fall = Collateral value × (1 − fall) − Cash lent' },
  ],
  'advance-rate': [
    { title: 'Advance rate', expr: 'Advance rate = 1 − haircut\nBorrowing base = Σ Eligible assets × Advance rate' },
  ],
  overcollateralisation: [
    { title: 'OC', expr: 'OC ratio = Assets ÷ Notes\nClass OC = Assets ÷ (Class and all classes above it)' },
  ],
  'credit-enhancement': [
    { title: 'Credit enhancement for a class', expr: 'CE(class X) = (Classes junior to X + Equity/OC + Reserve) ÷ Pool', note: 'Excess spread adds protection on top, but varies over time.' },
  ],

  /* ---------- 14. Private markets ---------- */
  'investment-fund': [
    { title: 'NAV and fees', expr: 'NAV per unit = (Assets − Liabilities) ÷ Units\nValue after n years ≈ Amount × (1 + gross return − fee)^n' },
  ],
  etf: [
    { title: 'Tracking difference', expr: 'Tracking difference = ETF return − Index return  (≈ −fee)' },
  ],
  'hedge-fund': [
    { title: 'Long/short P&L', expr: 'P&L = (Long − Short) × Market move + (Long + Short) × Stock-picking alpha' },
  ],
  'private-equity': [
    { title: 'Return', expr: 'MOIC = Equity out ÷ Equity in\nIRR = MOIC^(1 ÷ years) − 1  (single investment, single exit)' },
  ],
  lbo: [
    { title: 'LBO returns', expr: 'Equity in = Purchase price − Debt\nEquity out = EBITDA_exit × Exit multiple − Net debt_exit\nMOIC = Equity out ÷ Equity in\nIRR = MOIC^(1 ÷ years) − 1' },
  ],
  'venture-capital': [
    { title: 'Fund multiple', expr: 'Fund multiple = Σ (amount investedᵢ × multipleᵢ) ÷ Total invested' },
  ],
  'private-credit': [
    { title: 'Cost of certainty', expr: 'Extra yearly cost = (Unitranche margin − Syndicated margin) × Amount' },
  ],
  'carried-interest': [
    { title: 'Whole-fund waterfall with full catch-up', expr: '1. Investors: capital back (C)\n2. Investors: hurdle H = C × [(1 + h)^years − 1]\n3. Manager catch-up = H × carry ÷ (1 − carry)\n4. Remainder split (1 − carry) / carry', where: [['h', 'hurdle rate'], ['carry', 'carried interest share, e.g. 20%']], note: 'With full catch-up, the manager ends with exactly carry × total profit, once profits are big enough.' },
  ],
  moic: [
    { title: 'MOIC and IRR', expr: 'MOIC = Total value ÷ Invested\nIRR = MOIC^(1 ÷ years) − 1  (one investment, one exit)\nTVPI = (Distributions + Remaining value) ÷ Paid-in\nDPI = Distributions ÷ Paid-in' },
  ],
  'j-curve': [
    { title: 'Cumulative net cash flow', expr: 'Cumulativeₜ = Σ (Distributions − Capital calls − Fees) up to year t' },
  ],

  /* ---------- 15. Trading and plumbing ---------- */
  'market-making': [
    { title: 'Market maker P&L', expr: 'P&L = Volume turned over × (Offer − Bid) + Inventory × Δ Price' },
  ],
  'bid-ask-spread': [
    { title: 'Measures', expr: 'Mid = (Bid + Ask) ÷ 2\nSpread % = (Ask − Bid) ÷ Mid\nRound-trip cost = Amount ÷ Ask × (Ask − Bid)' },
  ],
  'order-book': [
    { title: 'Average price paid', expr: 'VWAP = Σ priceᵢ × quantityᵢ ÷ Σ quantityᵢ\nSlippage = (VWAP − Best ask) × Quantity' },
  ],
  clearing: [
    { title: 'Relationships', expr: 'Bilateral links = n × (n − 1) ÷ 2\nWith a central counterparty = n' },
  ],

  /* ---------- 16. Deals and documents ---------- */
  kyc: [
    { title: 'Indirect ownership', expr: 'Indirect stake = Stake in company A × A\'s stake in company B × …', note: 'Add up stakes held through different routes.' },
  ],
  mandate: [
    { title: 'Fee due at closing', expr: 'Success fee = max(Minimum, Fee rate × Deal value)\nDue = Success fee − Retainers credited' },
  ],

  /* ---------- 17. Risk management ---------- */
  'credit-risk': [
    { title: 'Worst-case default rate (Vasicek, used in bank capital rules)', expr: 'WCDR = N[ (N⁻¹(PD) + √ρ × N⁻¹(0.999)) ÷ √(1 − ρ) ]\nCapital ≈ LGD × (WCDR − PD) × maturity adjustment', where: [['N', 'cumulative normal distribution'], ['N⁻¹', 'its inverse'], ['ρ', 'asset correlation set by the rules']] },
  ],
  'market-risk': [
    { title: 'First-order sensitivities', expr: 'Bond P&L ≈ −D_Mod × Δy × Value\nFX P&L ≈ Foreign position × % move\nEquity P&L ≈ Delta × Δ Price' },
  ],
  'liquidity-risk': [
    { title: 'Survival horizon', expr: 'Days = Liquid assets ÷ Stressed net outflows per day' },
  ],
  'risk-limits': [
    { title: 'Utilisation', expr: 'Utilisation = (Current exposure + New exposure) ÷ Limit' },
  ],
  'stress-test': [
    { title: 'Simple capital projection', expr: 'Credit losses = Loans × Stressed PD × Stressed LGD\nCET1 after = CET1 − max(0, Losses − Pre-provision profit)\nRatio after = CET1 after ÷ RWA after' },
  ],
  'ifrs-9': [
    { title: 'Expected credit loss by stage', expr: 'Stage 1: ECL = PD(12 months) × LGD × EAD\nStage 2: ECL = Σ marginal PD(t) × LGD × EAD(t) × DF(t) over the life\nStage 3: ECL = LGD × EAD (default has happened)' },
  ],
  cecl: [
    { title: 'Lifetime expected loss from day one', expr: 'Allowance = Σ marginal PD(t) × LGD × EAD(t) × DF(t) over the life' },
  ],

  /* ---------- 18. Regulation ---------- */
  'basel-iii': [
    { title: 'CET1 requirement stack', expr: 'CET1 requirement = 4.5% + 2.5% (conservation) + countercyclical + systemic + Pillar 2\nLeverage ratio = Tier 1 ÷ Total exposure ≥ 3%' },
  ],
  'deposit-insurance': [
    { title: 'Insured amount', expr: 'Insured = min(Deposits per depositor per bank per category, Limit)' },
  ],
  sanctions: [
    { title: 'US 50% rule', expr: 'Blocked if Σ stakes of blocked persons ≥ 50%' },
  ],

  /* ---------- 19. Economy and macro ---------- */
  gdp: [
    { title: 'Expenditure approach', expr: 'GDP = C + I + G + (X − M)\nReal growth ≈ (1 + nominal growth) ÷ (1 + inflation) − 1' },
  ],
  inflation: [
    { title: 'Purchasing power', expr: 'Price level after n years = (1 + π)^n\nWhat 1 buys = 1 ÷ (1 + π)^n' },
  ],
  unemployment: [
    { title: 'Rates', expr: 'Unemployment rate = Unemployed ÷ Labour force\nParticipation rate = Labour force ÷ Working-age population' },
  ],
  'monetary-policy': [
    { title: 'Taylor rule', expr: 'i = r* + π + 0.5 × (π − π*) + 0.5 × output gap', where: [['i', 'suggested policy rate'], ['r*', 'neutral real rate'], ['π', 'inflation'], ['π*', 'inflation target']] },
  ],
  'fiscal-policy': [
    { title: 'Debt dynamics', expr: 'dₜ₊₁ = dₜ × (1 + r) ÷ (1 + g) + primary deficitₜ₊₁', where: [['d', 'debt ÷ GDP'], ['r', 'average interest rate on the debt'], ['g', 'nominal GDP growth']], note: 'Debt is stable when the primary surplus = d × (r − g) ÷ (1 + g).' },
  ],
  qt: [
    { title: 'Run-off', expr: 'Balance sheet after = Starting size − Monthly cap × Months' },
  ],

  /* ---------- 20–21 ---------- */
  appraiser: [
    { title: 'Combining appraisals', expr: 'Value used = min(Mean, Median) of the appraisals', note: 'A common rule in aircraft deals; documents may use other rules (lowest, average).' },
  ],
  subprime: [
    { title: 'Mortgage payment', expr: 'PMT = P × (r ÷ 12) ÷ [1 − (1 + r ÷ 12)^−n]', where: [['P', 'loan or remaining balance'], ['r', 'yearly rate'], ['n', 'months remaining']] },
  ],
  'svb-2023': [
    { title: 'Interest rate loss on bonds', expr: 'Loss ≈ D_Mod × Δy × Bond holdings' },
  ],
  'archegos-2021': [
    { title: 'Leverage', expr: 'Positions = Leverage × Own money\nLoss = Positions × Price fall\nLoss to lenders = max(0, Loss − Own money − Margin held)' },
  ],
  'euro-debt-crisis': [
    { title: 'Doom loop arithmetic', expr: 'Capital lost (%) = (Government bonds ÷ Capital) × Price fall' },
  ],
};
