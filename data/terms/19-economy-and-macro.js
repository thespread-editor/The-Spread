/* Chapter 19: Economy and macro. */
LIB.terms.push(
  {
    id: 'gdp',
    term: 'GDP (gross domestic product)',
    aliases: ['GDP', 'gross domestic product', 'economic growth', 'real GDP', 'nominal GDP', 'output gap'],
    chapter: 'economy-and-macro',
    level: 'Beginner',
    short: 'The total value of all goods and services produced in a country in a period, usually a year or a quarter. Its growth rate is the headline measure of how the economy is doing.',
    body: 'One way to add it up is by who spends: **GDP = consumption (C) + investment (I) + government spending (G) + exports (X) − imports (M)**. Imports are subtracted because they were produced elsewhere.\n\n**Nominal** GDP uses today\'s prices; **real** GDP strips out [[inflation]], so it shows whether the economy is actually producing more. Bankers watch GDP because company revenues, defaults and loan demand all follow the economy. A sustained fall marks a recession ([[business-cycle|business cycle]]).',
    example: {
      intro: 'A small economy in one year, in billions.',
      steps: [
        'Consumption $70bn + investment $20bn + government $20bn + exports $15bn − imports $25bn = **GDP $100bn**.',
        'Next year nominal GDP is $105bn: 5% nominal growth.',
        'With 3% inflation, real growth is about **2%** (exactly 1.05 ÷ 1.03 − 1 = 1.9%).',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'c', label: 'Consumption', min: 40, max: 90, step: 1, value: 70, fmt: (x) => '$' + x + 'bn' },
        { id: 'i', label: 'Investment', min: 5, max: 40, step: 1, value: 20, fmt: (x) => '$' + x + 'bn' },
        { id: 'g', label: 'Government spending', min: 5, max: 40, step: 1, value: 20, fmt: (x) => '$' + x + 'bn' },
        { id: 'nx', label: 'Exports minus imports', min: -20, max: 20, step: 1, value: -10, fmt: (x) => (x < 0 ? '−$' : '$') + Math.abs(x) + 'bn' },
      ],
      draw(v) {
        const gdp = v.c + v.i + v.g + v.nx;
        return {
          stats: [{ label: 'GDP', value: '$' + gdp + 'bn', key: true }, { label: 'Consumption share', value: Math.round(v.c / gdp * 100) + '%' }],
          split: { parts: [{ label: 'Consumption', value: v.c, tone: 'ink' }, { label: 'Investment', value: v.i, tone: 'grey' }, { label: 'Government', value: v.g, tone: 'fill' }], format: (x) => '$' + x + 'bn' },
          note: v.nx < 0 ? 'Imports exceed exports: net trade subtracts $' + (-v.nx) + 'bn from the bar above.' : 'Exports exceed imports: net trade adds $' + v.nx + 'bn.',
        };
      },
    },
    hear: ['"GDP grew 0.6% in the quarter, 2.4% annualised."', '"Consensus has real growth slowing to 1% next year."'],
    mixup: {
      title: 'Quarterly growth vs annualised growth',
      text: 'US figures are usually quoted "annualised": a 0.6% rise in one quarter becomes about 2.4% a year (1.006⁴ − 1). European figures are often quoted as the plain quarter-on-quarter change. Always check which.',
    },
    deeper: 'The **output gap** is the difference between actual GDP and what the economy could produce at full capacity without pushing up inflation. A positive gap (running hot) tends to push inflation up and invites rate rises; a negative one, the reverse. GDP is revised several times after first release, sometimes substantially.',
    related: ['inflation', 'business-cycle', 'unemployment', 'monetary-policy'],
  },

  {
    id: 'inflation',
    term: 'Inflation',
    aliases: ['inflation', 'CPI', 'consumer price index', 'core inflation', 'deflation', 'disinflation', 'purchasing power', 'inflation target'],
    chapter: 'economy-and-macro',
    level: 'Beginner',
    short: 'The rate at which prices in general rise over time, so that each unit of money buys less.',
    body: 'Inflation is usually measured with a **consumer price index** (CPI): the cost of a typical basket of goods and services. "**Core**" inflation removes food and energy, whose prices jump around, to show the underlying trend. Falling prices are **deflation**; inflation slowing down (but still positive) is **disinflation**.\n\nThe Federal Reserve and the European Central Bank both aim for about **2%** a year. Inflation matters to bankers because it drives [[policy-rate|interest rates]], erodes the value of fixed payments, and changes the [[real-interest-rate|real]] return on every loan and bond.',
    example: {
      intro: 'Prices rise 3% a year for 10 years.',
      steps: [
        'Price level after 10 years: 1.03¹⁰ = 1.344, so prices are **34% higher**.',
        '$100 kept in cash buys what $100 ÷ 1.344 = **$74.41** buys today.',
        'At 2% inflation, the same $100 would still buy $82.03 of today\'s goods.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'i', label: 'Inflation per year', min: 0, max: 12, step: 0.5, value: 3, unit: 'pct' },
        { id: 'n', label: 'Years', min: 1, max: 30, step: 1, value: 10, unit: 'years' },
      ],
      draw(v, F) {
        const pts = [];
        for (let t = 0; t <= v.n; t++) pts.push([t, 100 / Math.pow(1 + v.i / 100, t)]);
        const end = pts[v.n][1];
        return {
          stats: [{ label: 'Prices higher by', value: F.pct(Math.pow(1 + v.i / 100, v.n) - 1, 0) }, { label: '$100 buys', value: F.money(end, 2), key: true, note: 'in today\'s prices' }],
          line: {
            height: 210, directLabels: false, series: [{ name: 'What $100 buys', points: pts, tone: 'ink' }],
            x: { min: 0, max: v.n, format: (x) => x + 'y', tipFormat: (x) => 'After ' + x + ' years', label: 'Years' },
            y: { min: 0, max: 100, format: (x) => '$' + x }, tipFormat: (x) => F.money(x, 2), aria: 'Purchasing power of $100 over time',
          },
        };
      },
    },
    hear: ['"Core inflation is still running at 3.5%."', '"The market is pricing inflation back to target by next year."'],
    mixup: {
      title: 'Inflation vs high prices',
      text: 'Inflation measures how fast prices are **rising**, not how high they are. If inflation falls from 8% to 3%, prices are still going up, just more slowly: they don\'t come back down.',
    },
    deeper: 'Central banks watch **inflation expectations** closely: if people expect high inflation, they demand higher wages and prices, which can make it self-fulfilling. Market-implied expectations can be read from the gap between normal and inflation-linked government bond yields ("breakevens").',
    related: ['real-interest-rate', 'monetary-policy', 'policy-rate', 'gdp'],
  },

  {
    id: 'unemployment',
    term: 'Unemployment rate',
    aliases: ['unemployment', 'unemployment rate', 'labour market', 'labor market', 'payrolls', 'jobless rate'],
    chapter: 'economy-and-macro',
    level: 'Beginner',
    short: 'The share of people who want to work and are looking for a job but don\'t have one.',
    body: '**Unemployment rate = unemployed ÷ labour force**, where the labour force is everyone working or actively looking for work. People who have given up looking are not counted, so the rate can fall for bad reasons too; analysts also watch the **participation rate**.\n\nFor lenders, unemployment is one of the most important numbers in the economy: when people lose jobs, missed payments on mortgages, cards and car loans rise. Securitisation investors and rating agencies stress consumer ABS and RMBS with higher unemployment scenarios.',
    example: {
      intro: 'A country has a labour force of 160 million people; 6.4 million are looking for work.',
      steps: [
        'Unemployment rate = 6.4m ÷ 160m = **4.0%**.',
        'In a recession, 3.2 million more lose their jobs: 9.6m ÷ 160m = **6.0%**.',
        'Banks\' models would then expect missed payments on consumer loans to rise noticeably.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'lf', label: 'Labour force', min: 50, max: 200, step: 5, value: 160, fmt: (x) => x + 'm people' },
        { id: 'u', label: 'Unemployed', min: 1, max: 20, step: 0.1, value: 6.4, fmt: (x) => x.toFixed(1) + 'm' },
      ],
      draw(v, F) {
        return { stats: [{ label: 'Unemployment rate', value: F.pct(v.u / v.lf, 1), key: true }] };
      },
    },
    hear: ['"Payrolls beat expectations again."', '"Rising unemployment is starting to show up in card delinquencies."'],
    mixup: {
      title: 'Unemployment vs employment growth',
      text: 'The unemployment rate is a share of the labour force. Employment growth (in the US, monthly "payrolls") counts jobs added. Both can rise together if more people start looking for work.',
    },
    deeper: 'The Federal Reserve has a **dual mandate**: stable prices and maximum employment. The ECB\'s primary mandate is price stability. Very low unemployment can push wages and [[inflation]] up, which is why central banks react to labour market data.',
    related: ['gdp', 'business-cycle', 'monetary-policy', 'probability-of-default'],
  },

  {
    id: 'business-cycle',
    term: 'Business cycle',
    aliases: ['business cycle', 'economic cycle', 'recession', 'expansion', 'credit cycle', 'downturn', 'soft landing', 'hard landing'],
    chapter: 'economy-and-macro',
    level: 'Beginner',
    short: 'The recurring rise and fall of economic activity: expansion, peak, contraction (recession) and recovery.',
    body: 'Economies don\'t grow smoothly. In an **expansion**, output and jobs grow, lending rises and defaults stay low. Eventually growth peaks, often as interest rates rise or excesses build up, and a **contraction** follows. A common rule of thumb calls two quarters of falling GDP in a row a recession; in the US, an official committee dates recessions using a broader set of indicators.\n\nThe **credit cycle** moves with it: lenders loosen terms in good times (higher [[leverage-ratio|leverage]], weaker [[covenant|covenants]]) and tighten in bad times, which can deepen the swing. Good credit analysis asks how a borrower would fare at the bottom of the cycle, not the top.',
    example: {
      intro: 'What a lender sees through one cycle.',
      steps: [
        'Expansion: strong demand for loans, competition pushes [[margin|margins]] down and terms looser.',
        'Peak and contraction: profits fall, [[covenant]] breaches and defaults rise; lenders tighten.',
        'Recovery: survivors refinance; lenders start competing again.',
      ],
    },
    visual: {
      kind: 'timeline',
      events: [
        { when: 'Expansion', title: 'Growth and easy credit', text: 'GDP and jobs rise; defaults low; lenders compete on price and terms.' },
        { when: 'Peak', title: 'Overheating', text: 'Inflation picks up; central banks raise rates; the most indebted borrowers start to struggle.' },
        { when: 'Contraction', title: 'Recession', text: 'Output falls, unemployment rises, defaults and losses climb; lenders tighten terms.', hl: true },
        { when: 'Trough', title: 'Bottom', text: 'Rates are cut; weak companies restructure; asset prices are low.' },
        { when: 'Recovery', title: 'Growth returns', text: 'Confidence and lending pick up; the cycle starts again.' },
      ],
    },
    hear: ['"We\'re late in the cycle: be careful with leverage."', '"The market is betting on a soft landing."'],
    mixup: {
      title: 'Soft landing vs hard landing',
      text: 'A soft landing is when a central bank slows the economy enough to bring inflation down without causing a recession. A hard landing is when the slowdown turns into a recession.',
    },
    deeper: 'Asset-backed deals are designed to survive a downturn: rating agencies apply recession-level stresses to defaults, recoveries and asset values. In aviation and shipping, asset values also have their own cycles, which may or may not line up with the wider economy.',
    related: ['gdp', 'unemployment', 'monetary-policy', 'stress-test'],
  },

  {
    id: 'monetary-policy',
    term: 'Monetary policy',
    aliases: ['monetary policy', 'Taylor rule', 'transmission', 'forward guidance', 'tightening', 'easing', 'dual mandate', 'neutral rate'],
    chapter: 'economy-and-macro',
    level: 'Intermediate',
    short: 'How a central bank manages interest rates and the supply of money to keep inflation low and stable (and, in the US, employment high).',
    body: 'The main tool is the [[policy-rate|policy rate]]. Others include buying or selling bonds ([[qe|QE]] and [[qt|QT]]) and **forward guidance** (signalling future moves). Raising rates is "tightening"; cutting is "easing".\n\nA rate rise works through the economy in stages, often over a year or two: market rates rise; loans and mortgages get more expensive; borrowing, spending and investment slow; hiring slows; and inflation comes down. It also tends to strengthen the currency and lower asset prices. A simple guide used to judge whether rates are about right is the **Taylor rule**.',
    example: {
      intro: 'The Taylor rule: policy rate = neutral real rate + inflation + ½ × (inflation − target) + ½ × output gap.',
      steps: [
        'Suppose the neutral real rate is 1%, inflation is 4%, the target is 2%, and the economy is 1% above its capacity.',
        'Rate = 1% + 4% + ½ × (4% − 2%) + ½ × 1% = 1 + 4 + 1 + 0.5 = **6.5%**.',
        'If the actual policy rate is 5%, the rule suggests policy is still loose relative to the inflation problem.',
      ],
    },
    visual: {
      kind: 'calc',
      caption: 'A teaching version of the Taylor rule, with a 2% inflation target.',
      inputs: [
        { id: 'r', label: 'Neutral real rate', min: 0, max: 3, step: 0.25, value: 1, unit: 'pct', dp: 2 },
        { id: 'pi', label: 'Inflation', min: -1, max: 10, step: 0.25, value: 4, fmt: (x) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2) + '%' },
        { id: 'gap', label: 'Output gap', min: -5, max: 5, step: 0.25, value: 1, fmt: (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(2) + '%' },
      ],
      draw(v) {
        const rate = v.r + v.pi + 0.5 * (v.pi - 2) + 0.5 * v.gap;
        return { stats: [{ label: 'Rate suggested by the rule', value: (rate < 0 ? '−' : '') + Math.abs(rate).toFixed(2) + '%', key: true }], note: rate < 0 ? 'Below zero: central banks would turn to other tools, such as QE.' : '' };
      },
    },
    hear: ['"Policy is restrictive: real rates are well above neutral."', '"The Fed\'s forward guidance points to one more hike."'],
    mixup: {
      title: 'Monetary vs fiscal policy',
      text: 'Monetary policy is run by an independent central bank through interest rates and money. [[fiscal-policy|Fiscal policy]] is run by the government through taxes and spending.',
    },
    deeper: 'The **neutral rate** (or r-star) is the real rate that neither stimulates nor slows the economy; it can\'t be observed directly and estimates vary. Policy works with "long and variable lags", which is why central banks act on forecasts rather than today\'s data alone.',
    related: ['policy-rate', 'central-bank', 'inflation', 'qe'],
  },

  {
    id: 'fiscal-policy',
    term: 'Fiscal policy',
    aliases: ['fiscal policy', 'government budget', 'budget deficit', 'deficit', 'public debt', 'debt-to-GDP', 'primary deficit', 'sovereign debt'],
    chapter: 'economy-and-macro',
    level: 'Intermediate',
    short: 'How a government uses spending and taxes to influence the economy, and how it finances any gap by borrowing.',
    body: 'When a government spends more than it collects in taxes, it runs a **deficit** and borrows by issuing bonds; the total of past borrowing is **public debt**, usually compared with [[gdp|GDP]]. Spending more or taxing less can support a weak economy; the reverse cools it.\n\nWhether a debt level is sustainable depends on three things: the **primary deficit** (the gap before interest), the **interest rate** on the debt, and the **growth rate** of the economy. If rates are above growth, debt tends to rise as a share of GDP unless the government runs a surplus before interest.',
    example: {
      intro: 'Debt is 100% of GDP. The government runs a 2% primary deficit, pays 4% interest, and nominal GDP grows 3% a year.',
      steps: [
        'Each year: debt ratio × (1 + interest) ÷ (1 + growth) + primary deficit.',
        'Year 1: 100% × 1.04 ÷ 1.03 + 2% = 102.97%.',
        'After 10 years: about **131%** of GDP. With growth above the interest rate, the rise would be much slower.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'd0', label: 'Debt today (% of GDP)', min: 20, max: 200, step: 5, value: 100, fmt: (x) => x + '%' },
        { id: 'pd', label: 'Primary deficit (% of GDP)', min: -3, max: 8, step: 0.5, value: 2, fmt: (x) => (x < 0 ? 'surplus ' + Math.abs(x).toFixed(1) : x.toFixed(1)) + '%' },
        { id: 'r', label: 'Interest rate on the debt', min: 0, max: 10, step: 0.25, value: 4, unit: 'pct', dp: 2 },
        { id: 'g', label: 'Nominal GDP growth', min: -2, max: 10, step: 0.25, value: 3, fmt: (x) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2) + '%' },
      ],
      draw(v) {
        let d = v.d0;
        const pts = [[0, d]];
        for (let t = 1; t <= 10; t++) { d = d * (1 + v.r / 100) / (1 + v.g / 100) + v.pd; pts.push([t, d]); }
        return {
          stats: [{ label: 'Debt after 10 years', value: d.toFixed(0) + '% of GDP', key: true }],
          line: {
            height: 210, directLabels: false, series: [{ name: 'Debt to GDP', points: pts, tone: 'ink' }],
            x: { min: 0, max: 10, format: (x) => 'Y' + x, tipFormat: (x) => 'Year ' + x, label: 'Years' },
            y: { min: 0, format: (x) => x + '%' }, tipFormat: (x) => x.toFixed(1) + '%', aria: 'Debt to GDP over ten years',
          },
        };
      },
    },
    hear: ['"The budget deficit is running at 6% of GDP."', '"Markets are questioning fiscal sustainability."'],
    mixup: {
      title: 'Deficit vs debt',
      text: 'The deficit is how much the government borrows this year. The debt is the total stock of borrowing built up over all years. Cutting the deficit slows the growth of the debt; it doesn\'t reduce the debt unless the budget moves into surplus.',
    },
    deeper: 'Government bond yields are the base for all other borrowing costs in a country, so fiscal worries can raise costs for companies and banks too. Banks often hold large amounts of their own government\'s bonds, which links the health of banks and governments, as in the [[euro-debt-crisis|euro debt crisis]].',
    related: ['monetary-policy', 'gdp', 'yield-curve', 'euro-debt-crisis'],
  },

  {
    id: 'qe',
    term: 'QE (quantitative easing)',
    aliases: ['QE', 'quantitative easing', 'asset purchases', 'balance sheet expansion', 'reserves'],
    chapter: 'economy-and-macro',
    level: 'Intermediate',
    short: 'When a central bank creates new money to buy large amounts of bonds, to push down long-term interest rates and support the economy, usually once its policy rate is already near zero.',
    body: 'The central bank buys government bonds (and sometimes mortgage bonds or corporate bonds) from the market, paying with newly created **central bank reserves**. Demand for bonds pushes their prices up and their yields down, which lowers long-term borrowing costs for governments, households and companies, and pushes investors towards riskier assets.\n\nQE was used on a large scale after 2008 and again in 2020. It works alongside the policy rate, and its reverse is [[qt|QT]].',
    example: {
      intro: 'A central bank announces it will buy $1 trillion of government and mortgage bonds over a year.',
      steps: [
        'It pays by crediting banks\' reserve accounts: reserves in the banking system rise by $1 trillion.',
        'Long-term yields fall (estimates of the effect vary widely), so mortgage rates and corporate bond yields fall too.',
        'Cheaper borrowing and higher asset prices support spending, which is the aim.',
      ],
    },
    visual: {
      kind: 'flow',
      steps: [
        { title: 'The central bank buys bonds', text: 'It buys government (and sometimes other) bonds from banks and investors.', who: 'Central bank' },
        { title: 'Paid with new reserves', text: 'It pays by creating central bank reserves, credited to banks\' accounts.', who: 'Central bank, banks' },
        { title: 'Bond yields fall', text: 'Big, steady demand pushes bond prices up and [[yield-to-maturity|yields]] down, especially at longer maturities.', who: 'Bond markets' },
        { title: 'Borrowing gets cheaper', text: 'Mortgage rates and company borrowing costs follow government yields down.', who: 'Banks, borrowers' },
        { title: 'Investors take more risk', text: 'With safe yields low, investors buy riskier assets, raising their prices.', who: 'Investors' },
        { title: 'Spending and inflation', text: 'Cheaper credit and higher wealth support spending, jobs and, eventually, inflation.', who: 'The economy', time: 'Months to years' },
      ],
    },
    hear: ['"The Fed restarted QE in March 2020."', '"QE compressed term premia across the curve."'],
    mixup: {
      title: 'QE vs printing money for the government',
      text: 'In QE, the central bank buys bonds in the market from investors, and can later sell them or let them mature. Directly financing government spending (buying bonds straight from the government with no intention of reversing it) is something central banks in the US and the euro area are not allowed to do.',
    },
    deeper: 'QE creates reserves, which pay the policy rate; when rates rise, the central bank pays a lot of interest on them, and can make losses on the bonds it bought. Critics argue QE inflated asset prices and widened inequality; supporters that it prevented deeper recessions.',
    related: ['qt', 'monetary-policy', 'central-bank', 'yield-curve'],
  },

  {
    id: 'qt',
    term: 'QT (quantitative tightening)',
    aliases: ['QT', 'quantitative tightening', 'balance sheet run-off', 'balance sheet reduction'],
    chapter: 'economy-and-macro',
    level: 'Intermediate',
    short: 'The reverse of QE: a central bank shrinks its holdings of bonds, by letting them mature without reinvesting or by selling them, which drains reserves and tends to push long-term rates up.',
    body: 'After years of [[qe|QE]], central banks hold huge bond portfolios. QT reduces them, usually gradually and predictably: as bonds mature, the central bank doesn\'t replace them ("run-off"), sometimes up to a monthly cap. The market has to absorb more bonds, and the reserves in the banking system fall.\n\nThe risk is draining too many reserves: in 2019, a shortage of reserves caused a spike in [[repo]] rates. Central banks now aim to stop QT while reserves are still "ample".',
    example: {
      intro: 'A central bank has an $8 trillion balance sheet and lets up to $95 billion a month of bonds mature without reinvesting.',
      steps: [
        'Over a year: 12 × $95bn = $1.14 trillion.',
        'After two years: $8tn − $2.28tn = **$5.72 trillion**.',
        'Reserves fall by a similar amount, and markets must absorb the bonds the central bank no longer holds.',
      ],
    },
    visual: {
      kind: 'calc',
      inputs: [
        { id: 'b', label: 'Balance sheet today', min: 2, max: 10, step: 0.5, value: 8, fmt: (x) => '$' + x.toFixed(1) + 'tn' },
        { id: 'm', label: 'Run-off per month', min: 0, max: 150, step: 5, value: 95, fmt: (x) => '$' + x + 'bn' },
        { id: 'n', label: 'Months of QT', min: 1, max: 48, step: 1, value: 24, unit: 'months' },
      ],
      draw(v, F) {
        const end = Math.max(0, v.b - v.m * v.n / 1000);
        return { stats: [{ label: 'Reduced by', value: '$' + (v.b - end).toFixed(2) + 'tn' }, { label: 'Balance sheet after', value: '$' + end.toFixed(2) + 'tn', key: true }] };
      },
    },
    hear: ['"QT is running in the background."', '"They slowed the pace of run-off to avoid draining reserves too far."'],
    mixup: {
      title: 'QT vs rate hikes',
      text: 'Rate hikes act on short-term rates directly. QT acts mainly on longer-term rates and on the amount of reserves in the system. Central banks usually treat the policy rate as the main tool and run QT steadily in the background.',
    },
    deeper: 'Run-off is passive (bonds simply mature); active sales are a stronger form of QT that some central banks have used. The size of the balance sheet a central bank needs long-term depends on how much demand banks have for reserves under liquidity rules such as the [[liquidity-coverage-ratio|LCR]].',
    related: ['qe', 'monetary-policy', 'repo', 'central-bank'],
  }
);
