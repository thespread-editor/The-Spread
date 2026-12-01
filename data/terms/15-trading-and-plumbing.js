/* Chapter 15: Trading and market plumbing. */
(function () {
  const book = [[10.02, 500], [10.03, 1000], [10.05, 2000]];

  LIB.terms.push(
    {
      id: 'sales-and-trading',
      term: 'Sales and trading (S&T)',
      aliases: ['sales and trading', 'S&T', 'markets', 'markets division', 'trader', 'traders', 'salesperson', 'FICC', 'flow trading', 'structuring', 'principal trading', 'Volcker Rule'],
      chapter: 'trading-and-plumbing',
      level: 'Beginner',
      short: 'The part of an investment bank that buys and sells securities and derivatives with clients. Salespeople look after clients; traders quote prices and manage the positions that result.',
      body: 'Markets divisions are usually split into **FICC** (fixed income, currencies and commodities) and **equities**. A client, such as a pension fund or a company, calls its salesperson; the salesperson asks a trader for a price; if the client agrees, the bank buys or sells, often taking the position onto its own balance sheet until it can offset it (see [[market-making|market making]]).\n\nThe bank earns mainly from the [[bid-ask-spread|bid–ask spread]] and fees, not from betting its own money: since 2008, rules (in the US, the Volcker Rule) restrict banks from trading purely for their own profit. **Structurers** design tailor-made products, such as [[interest-rate-swap|swaps]] matched to a client\'s loan.',
      example: {
        intro: 'A pension fund wants to sell $50m of a company\'s bonds.',
        steps: [
          'Its salesperson asks the bond trader, who bids **98.50** (98.50% of face value).',
          'The fund sells; the bank now owns $50m of bonds and hedges the interest rate risk.',
          'Over the next few days the trader sells the bonds to other clients at about 98.75: a 0.25-point gain, **$125,000**, if prices hold, or a loss if they fall first.',
        ],
      },
      visual: {
        kind: 'flow',
        steps: [
          { title: 'Client calls', text: 'A client asks its salesperson for a price, for example to sell $50m of bonds.', who: 'Client, salesperson' },
          { title: 'Trader quotes', text: 'The trader prices the trade from market levels, the bank\'s current positions and how hard the bonds will be to resell.', who: 'Trader' },
          { title: 'Trade agreed', text: 'The client accepts; the trade is binding at once, and is recorded (booked) in the bank\'s systems.', who: 'Salesperson, trader, client', docs: 'Trade ticket, confirmation' },
          { title: 'Hedge', text: 'The trader reduces the risk of the new position, for example with government bond futures to offset interest rate moves.', who: 'Trader', time: 'Minutes' },
          { title: 'Resell', text: 'The bank finds other buyers for the bonds over hours or days.', who: 'Sales team, trader' },
          { title: 'Settle', text: 'Cash and bonds change hands through the settlement system, usually one or two days after the trade. See [[settlement]].', who: 'Operations (back office)' },
        ],
      },
      hear: ['"Let me check with the desk and come back with a level."', '"FICC revenues were up on rates volatility."'],
      mixup: {
        title: 'Acting as principal vs as agent',
        text: 'As **principal**, the bank buys or sells using its own balance sheet and takes the risk. As **agent**, it only finds a counterparty and earns a commission, like a broker. Bond and FX markets are mostly principal; much of equity trading is agency.',
      },
      deeper: 'Electronic trading has transformed the business: many small trades in liquid markets are now priced automatically by algorithms, while humans focus on large, complex or illiquid trades. Banks also run research teams, separated from trading by information barriers.',
      related: ['market-making', 'bid-ask-spread', 'otc', 'front-office'],
    },

    {
      id: 'market-making',
      term: 'Market making',
      aliases: ['market making', 'market maker', 'market makers', 'dealer', 'inventory', 'liquidity provider'],
      chapter: 'trading-and-plumbing',
      level: 'Beginner',
      short: 'Continuously quoting prices to buy and sell a security, so that others can trade whenever they want. The market maker earns the gap between its buying and selling prices.',
      body: 'Without market makers, a seller would have to wait for a buyer to turn up at exactly the same moment. A market maker fills the gap: it stands ready to buy (at its **bid**) and to sell (at its **offer**), holding an **inventory** in between.\n\nIts profit is the [[bid-ask-spread|spread]], earned again and again. Its risk is the inventory: if prices move against it before it can offset a position, it can lose far more than it earns from the spread. Wider spreads compensate for riskier, less liquid securities.',
      example: {
        intro: 'A dealer quotes a bond at 99.90 bid / 100.10 offer.',
        steps: [
          'It buys $10m from one client at 99.90 and sells $10m to another at 100.10.',
          'Profit: 0.20 points on $10m = **$20,000**, with no position left.',
          'But if it buys $10m and the price drops 1 point before it finds a buyer, it loses **$100,000**: five days\' worth of spread income.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'w', label: 'Gap between bid and offer', min: 5, max: 100, step: 5, value: 20, fmt: (x) => (x / 100).toFixed(2) + ' points' },
          { id: 'v', label: 'Bought and resold today', min: 0, max: 100, step: 5, value: 10, unit: 'm' },
          { id: 'inv', label: 'Inventory left overnight', min: 0, max: 50, step: 5, value: 10, unit: 'm' },
          { id: 'mv', label: 'Price move overnight', min: -2, max: 2, step: 0.1, value: -1, fmt: (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(1) + ' points' },
        ],
        draw(v, F) {
          const spread = v.v * 1e6 * v.w / 1e4, inv = v.inv * 1e6 * v.mv / 100;
          return { stats: [{ label: 'Earned from the spread', value: F.money(spread) }, { label: 'Gain or loss on inventory', value: F.money(inv) }, { label: 'Net', value: F.money(spread + inv), key: true }] };
        },
      },
      hear: ['"We make markets in about 2,000 bonds."', '"Dealers pulled back and spreads widened."'],
      mixup: {
        title: 'Market maker vs broker',
        text: 'A market maker trades with you from its own inventory and takes the risk. A broker finds someone else to trade with you and charges a commission, without holding the position.',
      },
      deeper: 'Exchanges often pay or reward designated market makers for keeping quotes tight and always available. Capital rules since 2008 make holding inventory more expensive for banks, which has reduced how much they hold, especially in corporate bonds.',
      related: ['bid-ask-spread', 'sales-and-trading', 'order-book', 'market-risk'],
    },

    {
      id: 'bid-ask-spread',
      term: 'Bid–ask spread',
      aliases: ['bid-ask spread', 'bid–ask spread', 'bid/offer', 'bid-offer spread', 'bid', 'ask', 'offer', 'liquidity', 'quote'],
      chapter: 'trading-and-plumbing',
      level: 'Beginner',
      short: 'The gap between the price a dealer will pay (the bid) and the price it will sell at (the ask, or offer). It is the cost of trading immediately, and a sign of how liquid a market is.',
      body: 'If you buy and immediately sell, you lose the spread. In very liquid markets (major currencies, large shares, government bonds) the spread is tiny. In less liquid ones (small company shares, older corporate bonds, distressed debt) it can be several percent, and it widens sharply when markets are stressed.\n\nThe **mid** price is halfway between bid and ask, and is often used to value positions. Traders say a market is "tight" (small spread) or "wide".',
      example: {
        intro: 'Two shares, and a $100,000 purchase in each.',
        steps: [
          'A large, heavily traded share quotes $50.00 / $50.01: buying and selling straight back costs about **$20**.',
          'A small company\'s share quotes $10.00 / $10.20: buying $100,000 at $10.20 and selling straight back at $10.00 costs **$1,961**.',
          'Same amount invested, nearly 100 times the trading cost.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [
          { id: 'mid', label: 'Mid price', min: 1, max: 100, step: 0.1, value: 10.1, fmt: (x) => '$' + x.toFixed(2) },
          { id: 's', label: 'Spread as a share of the price', min: 0.01, max: 5, step: 0.01, value: 1.98, unit: 'pct', dp: 2 },
          { id: 'amt', label: 'Amount bought', min: 10000, max: 1000000, step: 10000, value: 100000, unit: 'money' },
        ],
        draw(v, F) {
          const bid = v.mid * (1 - v.s / 200), ask = v.mid * (1 + v.s / 200), cost = v.amt / ask * (ask - bid);
          return { stats: [{ label: 'Bid / ask', value: F.money(bid, 2) + ' / ' + F.money(ask, 2) }, { label: 'Cost to buy and sell straight back', value: F.money(cost), key: true }] };
        },
      },
      hear: ['"The bond is quoted 98 bid, 99 offered."', '"Spreads blew out in the sell-off: there was no liquidity."'],
      mixup: {
        title: 'Bid–ask spread vs credit spread',
        text: 'The bid–ask spread is a trading cost between buying and selling prices. A [[spread|credit spread]] is the extra yield a risky borrower pays over a government bond. Both are called "the spread", which is part of why this library carries that name.',
      },
      deeper: 'For large orders, the quoted spread understates the cost: buying more than is offered at the best price means moving up through the [[order-book|order book]] to worse prices ("market impact").',
      related: ['market-making', 'order-book', 'spread', 'sales-and-trading'],
    },

    {
      id: 'order-book',
      term: 'Order book',
      aliases: ['order book', 'limit order', 'market order', 'depth', 'slippage', 'matching engine', 'price-time priority'],
      chapter: 'trading-and-plumbing',
      level: 'Beginner',
      short: 'The live list of all buy and sell orders waiting on an exchange, ranked by price. It shows how much could be traded at each price right now.',
      body: 'A **limit order** waits in the book at a chosen price ("buy 800 shares at $10.00 or less"). A **market order** trades immediately against the best orders waiting. The best bid and best ask are the top of the book; the quantities below them are its **depth**.\n\nThe exchange\'s matching engine fills orders by best price first, then by time of arrival. A large market order "walks the book", filling at worse and worse prices: the difference from the best price is **slippage**.',
      example: {
        intro: 'Sell orders in the book: 500 shares at $10.02, 1,000 at $10.03, 2,000 at $10.05. You send a market order to buy 1,200 shares.',
        steps: [
          '500 shares fill at $10.02 = $5,010.',
          'The next 700 fill at $10.03 = $7,021.',
          'Total **$12,031**: an average of **$10.0258**, a little above the $10.02 best price you saw.',
        ],
      },
      visual: {
        kind: 'calc',
        caption: 'Buying with a market order against the sell orders in the example.',
        inputs: [{ id: 'q', label: 'Shares to buy', min: 100, max: 3500, step: 100, value: 1200, unit: 'num' }],
        draw(v, F) {
          let left = v.q, cost = 0;
          const bars = book.map(([p, n]) => { const f = Math.min(left, n); left -= f; cost += f * p; return { label: '$' + p.toFixed(2), tip: n + ' shares offered at $' + p.toFixed(2), parts: [{ name: 'Bought', value: f, tone: 'red' }, { name: 'Still offered', value: n - f, tone: 'ink' }] }; });
          const done = v.q - left, avg = done ? cost / done : 0;
          return {
            stats: [{ label: 'Average price paid', value: F.money(avg, 4) }, { label: 'Slippage vs $10.02', value: F.money((avg - 10.02) * done, 2), key: true }, { label: 'Not filled', value: F.num(left) }],
            bars: { height: 190, bars, y: { format: (x) => x.toFixed(0) }, tipFormat: (x) => F.num(x) + ' shares', aria: 'Sell orders at each price, and how many you bought' },
          };
        },
      },
      hear: ['"The book is thin above $10.05."', '"Use a limit order or you\'ll get slipped."'],
      mixup: {
        title: 'Limit order vs market order',
        text: 'A limit order controls the price but may not fill. A market order is certain to fill (if there is any liquidity) but not at a known price.',
      },
      deeper: 'Large investors avoid moving the price by splitting big orders into many small ones with algorithms, or by trading in "dark pools" where orders are not displayed. Most bond and derivative markets have no central order book at all: they trade [[otc|over the counter]] with dealers.',
      related: ['bid-ask-spread', 'market-making', 'otc', 'clearing'],
    },

    {
      id: 'otc',
      term: 'OTC (over the counter)',
      aliases: ['OTC', 'over the counter', 'over-the-counter', 'off-exchange', 'bilateral', 'dealer market'],
      chapter: 'trading-and-plumbing',
      level: 'Beginner',
      short: 'Trading directly between two parties, usually a dealer and a client, rather than on an exchange.',
      body: 'Most bonds, currencies, loans and derivatives such as [[interest-rate-swap|swaps]] trade over the counter. Two parties agree terms by phone, chat or an electronic platform, and the contract can be tailored exactly to what the client needs.\n\nThe trade-offs: prices are less visible than on an exchange, and each side faces the other\'s [[counterparty-risk|counterparty risk]]. After 2008, reforms required many standard OTC derivatives to be reported to regulators and centrally [[clearing|cleared]].',
      example: {
        intro: 'A company has a loan that resets on the 15th of each quarter and amortises unevenly.',
        steps: [
          'Exchange-traded futures come in fixed sizes and dates, so they can\'t match the loan exactly.',
          'The company agrees a swap OTC with its bank, with the same dates, amounts and rate index as the loan.',
          'Perfect fit, but the bank must approve a credit line for the client, and the price isn\'t published anywhere.',
        ],
      },
      visual: {
        kind: 'compare',
        columns: ['', 'Exchange', 'Over the counter'],
        rows: [
          ['Contracts', 'Standardised sizes and dates', 'Tailored to each trade'],
          ['Who you trade with', 'Anonymous, through the exchange', 'A known dealer or client'],
          ['Prices', 'Public, in real time', 'Quoted privately; some reported after the trade'],
          ['Counterparty risk', 'Taken by the clearing house', 'Between the two parties, unless cleared'],
          ['Examples', 'Shares, futures, listed options', 'Bonds, FX, swaps, loans'],
        ],
      },
      hear: ['"It\'s an OTC trade, so we\'ll need an ISDA in place."', '"Most of the bond market is still OTC."'],
      mixup: {
        title: 'OTC vs unregulated',
        text: 'OTC doesn\'t mean unregulated: dealers are regulated firms, and trades are subject to conduct, reporting and capital rules. It means the trade is agreed between the parties rather than matched on an exchange.',
      },
      deeper: 'Many OTC markets now trade electronically on multi-dealer platforms, where a client asks several dealers for quotes at once ("request for quote"), bringing some exchange-like competition and transparency.',
      related: ['clearing', 'isda', 'counterparty-risk', 'sales-and-trading'],
    },

    {
      id: 'clearing',
      term: 'Clearing (central counterparty)',
      aliases: ['clearing', 'CCP', 'central counterparty', 'clearing house', 'cleared', 'central clearing', 'novation', 'default fund'],
      chapter: 'trading-and-plumbing',
      level: 'Intermediate',
      short: 'The step between agreeing a trade and settling it. In many markets, a central counterparty (CCP) steps in to become the buyer to every seller and the seller to every buyer, guaranteeing the trade.',
      body: 'Without a CCP, every firm is exposed to every firm it trades with. With one, each trade is replaced ("novated") by two trades with the CCP. Each firm then faces only the CCP, and its trades can be **netted** into one position.\n\nThe CCP protects itself with layers: margin from every member (initial and variation, see [[futures-contract|futures]]), a default fund all members contribute to, and its own capital. After 2008, the G20 countries agreed that standard OTC derivatives should be centrally cleared. CCPs are now so important that they are tightly supervised.',
      example: {
        intro: 'Ten banks all trade swaps with each other.',
        steps: [
          'Without a CCP: 10 × 9 ÷ 2 = **45** separate relationships, each with its own exposure.',
          'With a CCP: **10**, one per bank, and each bank\'s trades net down to a single position.',
          'If one bank fails, the CCP uses that bank\'s margin and default fund contribution first; other members are affected only after that.',
        ],
      },
      visual: {
        kind: 'calc',
        inputs: [{ id: 'n', label: 'Number of firms trading with each other', min: 2, max: 40, step: 1, value: 10 }],
        draw(v) {
          const bi = v.n * (v.n - 1) / 2;
          return { stats: [{ label: 'Relationships without a CCP', value: String(bi) }, { label: 'With a CCP', value: String(v.n), key: true }], split: { parts: [{ label: 'With a CCP', value: v.n, tone: 'red' }, { label: 'Saved by central clearing', value: bi - v.n, tone: 'fill' }], format: (x) => String(x) } };
        },
      },
      hear: ['"That swap has to be cleared."', '"The CCP raised initial margin after the volatility spike."'],
      mixup: {
        title: 'Clearing vs settlement',
        text: 'Clearing is everything between the trade and its completion: confirming it, calculating who owes what, netting, managing margin. [[settlement|Settlement]] is the final exchange of cash and securities.',
      },
      deeper: 'Central clearing concentrates risk in a few CCPs: a CCP failure would be very serious, so they hold large resources and have detailed recovery plans. Firms that are not members of a CCP clear through a member bank ("client clearing").',
      related: ['settlement', 'futures-contract', 'counterparty-risk', 'otc'],
    },

    {
      id: 'settlement',
      term: 'Settlement',
      aliases: ['settlement', 'settle', 'T+1', 'T+2', 'trade date', 'settlement date', 'delivery versus payment', 'DvP', 'failed trade', 'settlement risk', 'CSD'],
      chapter: 'trading-and-plumbing',
      level: 'Beginner',
      short: 'The final step of a trade, when the securities and the cash actually change hands.',
      body: 'A trade is agreed on the **trade date (T)** and settles a set number of business days later. US shares and corporate bonds moved to **T+1** in May 2024; much of Europe settles at **T+2**, with a planned move to T+1 in 2027. FX spot trades usually settle at T+2.\n\nSecurities settlement happens through central securities depositories (CSDs) using **delivery versus payment** (DvP): the securities move only if the cash moves, so neither side can be left empty-handed. If one side fails to deliver, the trade is a **failed trade** and can attract penalties.',
      example: {
        intro: 'An investor buys 1,000 shares on a Monday.',
        steps: [
          'Monday: trade date. The trade is confirmed and allocated the same day.',
          'Tuesday (T+1): in the US, the shares arrive in the buyer\'s account and the cash leaves it.',
          'In a T+2 market, that would happen on Wednesday. If a holiday falls in between, settlement moves to the next business day.',
        ],
      },
      visual: {
        kind: 'timeline',
        events: [
          { when: 'Monday (T)', title: 'Trade agreed', text: 'Price and quantity are fixed. Confirmations are matched and the trade is allocated to the right accounts.' },
          { when: 'Monday evening', title: 'Clearing', text: 'Obligations are calculated and, where there is a CCP, netted. See [[clearing]].' },
          { when: 'Tuesday (T+1)', title: 'US settlement', text: 'Shares and cash swap simultaneously at the depository (delivery versus payment).', hl: true },
          { when: 'Wednesday (T+2)', title: 'Settlement in T+2 markets', text: 'The same exchange happens one day later.' },
        ],
      },
      hear: ['"The trade settles T+1."', '"We had a fail: the bonds didn\'t arrive."'],
      mixup: {
        title: 'Trade date vs settlement date',
        text: 'On the trade date you are committed: the price is fixed. On the settlement date you actually own the securities and have paid. Most accounting and risk reports count a trade from the trade date.',
      },
      deeper: 'FX trades carry a special settlement risk, as the two currencies are paid in different time zones: if one side pays and the other fails, the payer can lose the whole amount. A bank failure in 1974 made this famous; today most large FX trades settle through a system that pays both legs simultaneously.',
      related: ['clearing', 'custody', 'payment-systems', 'spot-rate'],
    },

    {
      id: 'custody',
      term: 'Custody (custodian)',
      aliases: ['custody', 'custodian', 'custodian bank', 'safekeeping', 'asset servicing', 'global custodian', 'sub-custodian', 'depositary', 'corporate actions'],
      chapter: 'trading-and-plumbing',
      level: 'Beginner',
      short: 'Holding securities safely on behalf of their owners, and handling everything that comes with them: settling trades, collecting dividends and coupons, and processing corporate actions.',
      body: 'Large investors don\'t keep share certificates in a drawer. A **custodian**, usually a specialised bank, holds their securities in accounts at central securities depositories around the world, often through a network of local sub-custodians. Client assets are **segregated**: legally separate from the custodian\'s own, so they are protected if the custodian fails.\n\nCustodians also provide **asset servicing**: collecting income, reclaiming withholding tax, processing corporate actions (splits, mergers, rights issues), handling shareholder votes, and reporting. Fees are small percentages of the assets held, on very large sums.',
      example: {
        intro: 'A pension fund holds $10bn of shares and bonds in 30 countries through one global custodian.',
        steps: [
          'The custodian settles every trade the fund\'s managers make, in each local market.',
          'It collects about $300m a year of dividends and coupons and reclaims foreign taxes where treaties allow.',
          'At a fee of 0.02% of assets a year, it earns about **$2m** from this client.',
        ],
      },
      visual: {
        kind: 'flow',
        steps: [
          { title: 'Trade', text: 'The investor\'s fund manager buys shares through a broker.', who: 'Fund manager, broker' },
          { title: 'Settlement', text: 'The shares are delivered into the custodian\'s account at the local depository, against payment.', who: 'Custodian, depository', docs: 'Settlement instructions' },
          { title: 'Safekeeping', text: 'The shares are held in a segregated account in the investor\'s name or for its benefit.', who: 'Custodian' },
          { title: 'Income', text: 'Dividends and coupons are collected and credited, and withheld taxes reclaimed.', who: 'Custodian, tax authorities' },
          { title: 'Corporate actions', text: 'The custodian tells the investor about votes, splits, takeovers and rights issues, and carries out its instructions.', who: 'Custodian, investor' },
          { title: 'Reporting', text: 'Daily positions and valuations go to the investor and its fund administrator.', who: 'Custodian' },
        ],
      },
      hear: ['"Assets are held with a global custodian."', '"The depositary has oversight duties for the fund."'],
      mixup: {
        title: 'Custodian vs fund manager',
        text: 'The fund manager decides what to buy and sell. The custodian holds the assets and processes the trades, but makes no investment decisions. Keeping the two separate protects investors against fraud by the manager.',
      },
      deeper: 'European regulated funds must appoint a **depositary**, which goes further than custody: it oversees the fund\'s cash flows and checks that the manager follows the fund\'s rules. Custody is one of the steadiest, fee-based businesses in banking.',
      related: ['settlement', 'investment-fund', 'back-office', 'clearing'],
    },

    {
      id: 'payment-systems',
      term: 'Payment systems',
      aliases: ['payment systems', 'payment rails', 'payments', 'Fedwire', 'SWIFT', 'SEPA', 'ACH', 'RTGS', 'TARGET', 'correspondent banking', 'nostro', 'vostro', 'instant payments'],
      chapter: 'trading-and-plumbing',
      level: 'Beginner',
      short: 'The networks that move money between banks: large-value systems for big payments, and retail systems for everyday transfers and cards.',
      body: 'Large payments between banks settle in **real-time gross settlement** (RTGS) systems run by central banks, such as Fedwire in the US and T2 in the euro area: each payment is final as soon as it is made, in central bank money. Everyday transfers often go through batch systems (ACH in the US, SEPA transfers in Europe) and, increasingly, instant payment schemes.\n\nCross-border payments usually travel through **correspondent banks**: a bank holds an account in each foreign currency with a bank in that country (its "nostro" account). **SWIFT** is the messaging network banks use to send the instructions; it doesn\'t move money itself.',
      example: {
        intro: 'An American customer pays a French exporter $5m.',
        steps: [
          'The customer\'s US bank sends a SWIFT message and pays the dollars through Fedwire to the US correspondent of the exporter\'s French bank.',
          'The correspondent credits the French bank\'s dollar (nostro) account.',
          'The French bank credits the exporter, in dollars or converted to euros at that day\'s [[spot-rate|exchange rate]].',
        ],
      },
      visual: {
        kind: 'flow',
        steps: [
          { title: 'Instruction', text: 'The payer asks its bank to send $5m to the exporter\'s account in France.', who: 'Payer, its bank' },
          { title: 'Message', text: 'The US bank sends a payment instruction over SWIFT.', who: 'US bank', docs: 'SWIFT message' },
          { title: 'Dollar settlement', text: 'The dollars move in real time through the US central bank\'s system to the French bank\'s US correspondent.', who: 'US bank, Federal Reserve, correspondent bank' },
          { title: 'Nostro credit', text: 'The correspondent credits the French bank\'s dollar account (its nostro).', who: 'Correspondent bank' },
          { title: 'Customer credit', text: 'The French bank credits the exporter, converting to euros if asked.', who: 'French bank, exporter' },
        ],
      },
      hear: ['"Payment went out on Fedwire this morning."', '"Funds are sitting in our nostro until compliance clears them."'],
      mixup: {
        title: 'SWIFT vs a payment system',
        text: 'SWIFT carries messages ("pay X to Y"); the money itself moves through payment systems and accounts held between banks. Being cut off from SWIFT makes cross-border payments very hard, which is why it features in [[sanctions]].',
      },
      deeper: 'Every payment is screened for [[aml|money laundering]] and [[sanctions]] risk before it goes out, which is why cross-border payments can be delayed. Payment businesses earn from fees and from the cash balances clients keep in their accounts.',
      related: ['settlement', 'sanctions', 'aml', 'central-bank'],
    }
  );
})();
