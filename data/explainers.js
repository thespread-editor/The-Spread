/* Explainers: one big concept per page, built from the widget kit.
   Each explainer has the page's words and a render(el, Kit, H) function that draws its sections.
   H gives helpers: H.rich(text) for paragraphs with [[term]] links, H.inline(text) for one line. */
window.LIB = window.LIB || {};

LIB.explainers = [
  {
    id: 'time-machine',
    chapter: 'money-and-time',
    title: 'The time machine: moving money through time',
    short: 'Push money forward and it grows by compounding; pull it back and it shrinks by discounting.',
    lede: 'Money changes value with time. Push it forward and it grows, because interest earns interest. Pull it back and it shrinks, because waiting means giving up the interest you could have earned. One formula does both. Move the dials to see it.',
    note: 'Teaching model with invented numbers: interest is paid once a year and rates stay the same throughout.',
    terms: ['interest', 'compounding', 'present-value', 'discount-rate'],

    render(el, K, H) {
      const F = K.fmt;
      let amount = 1000, rate = 0.05, years = 20;

      el.innerHTML = `
        <div class="section" style="margin-top:28px">
          <div id="tm-controls"></div>
          <div id="tm-stats"></div>
        </div>
        <section class="section"><h2>Forwards: how money grows</h2>
          <div class="two"><div class="prose" id="tm-fwd-text"></div><div id="tm-fwd"></div></div></section>
        <section class="section"><h2>Backwards: what future money is worth today</h2>
          <div class="two"><div class="prose" id="tm-back-text"></div><div id="tm-back"></div></div></section>
        <section class="section"><h2>Year by year</h2>
          <div class="two"><div class="prose" id="tm-table-text"></div><div id="tm-table"></div></div></section>
        <section class="section"><h2>Simple vs compound interest</h2><div id="tm-compare"></div></section>
        <section class="section"><h2>Where you'll meet this</h2><div class="prose" id="tm-where"></div></section>`;
      const $ = (id) => el.querySelector('#' + id);

      /* Controls shared by every section */
      const c = K.controls($('tm-controls'));
      K.slider(c, { label: 'Amount', min: 100, max: 10000, step: 100, value: amount, format: (v) => F.money(v), onInput: (v) => { amount = v; draw(); } });
      K.slider(c, { label: 'Interest rate (per year)', min: 0, max: 15, step: 0.5, value: 5, format: (v) => v.toFixed(1) + '%', onInput: (v) => { rate = v / 100; draw(); } });
      K.slider(c, { label: 'Years', min: 1, max: 40, step: 1, value: years, format: (v) => v + (v === 1 ? ' year' : ' years'), onInput: (v) => { years = v; draw(); } });
      const stats = K.stats($('tm-stats'));

      const fwd = K.line($('tm-fwd'), {
        height: 300, series: [],
        x: { min: 0, format: (v) => v + 'y', tipFormat: (v) => 'After ' + v + (v === 1 ? ' year' : ' years'), label: 'Years' },
        y: { min: 0, format: (v) => F.short(v) }, tipFormat: (v) => F.money(v, 2),
        aria: 'Growth of the amount with compound and with simple interest',
      });
      const back = K.line($('tm-back'), {
        height: 300, series: [], directLabels: false,
        x: { min: 0, format: (v) => v + 'y', tipFormat: (v) => 'Paid in ' + v + (v === 1 ? ' year' : ' years'), label: 'Years until you are paid' },
        y: { min: 0, format: (v) => F.short(v) }, tipFormat: (v) => F.money(v, 2),
        aria: 'Value today of the amount paid in the future',
      });
      const table = K.table($('tm-table'), {
        caption: 'Year-by-year growth',
        columns: [{ label: 'Year' }, { label: 'Start', align: 'right' }, { label: 'Interest', align: 'right' }, { label: 'End', align: 'right' }],
        rows: [],
      });

      K.compare($('tm-compare'), {
        columns: ['', 'Simple interest', 'Compound interest'],
        rows: [
          ['How it is calculated', 'On the original amount only', 'On the growing balance, interest included'],
          ['Interest each year ($1,000 at 5%)', 'The same every year: $50', 'Grows every year: $50, then $52.50, then $55.13'],
          ['After 20 years ($1,000 at 5%)', '$2,000.00', '$2,653.30'],
          ['Where you see it', 'Bond coupons: a fixed amount paid out each year instead of added to the balance', 'Savings left to grow, pension pots, unpaid credit card balances'],
        ],
        rich: H.inline,
      });

      $('tm-where').innerHTML = '<ul>' + [
        '**Loans and mortgages.** The lender charges [[interest]] on what you still owe, period after period.',
        '**Bond prices.** A [[bond]] is worth the [[present-value|present value]] of its future payments. When rates rise, that value falls.',
        '**Valuing companies.** A [[dcf|discounted cash flow (DCF)]] valuation brings a company\'s future cash back to today at a [[discount-rate|discount rate]].',
        '**Saving for retirement.** Small differences in yearly return [[compounding|compound]] into large differences over 40 years.',
      ].map((t) => `<li>${H.inline(t)}</li>`).join('') + '</ul>';

      function draw() {
        const g = 1 + rate;
        const future = amount * Math.pow(g, years);
        const simple = amount * (1 + rate * years);
        const today = amount / Math.pow(g, years);
        const exactDouble = rate > 0 ? Math.log(2) / Math.log(g) : null;
        const y = (n) => n + (n === 1 ? ' year' : ' years');

        stats.update([
          { label: `${F.money(amount)} after ${y(years)}`, value: F.money(future, 2), key: true },
          { label: 'Of which interest on interest', value: F.money(future - simple, 2) },
          { label: `${F.money(amount)} paid in ${y(years)}, worth today`, value: F.money(today, 2) },
          { label: 'Years to double', value: exactDouble ? exactDouble.toFixed(1) : 'Never', note: exactDouble ? `rule of 72: ${(72 / (rate * 100)).toFixed(1)}` : 'at 0% nothing grows' },
        ]);

        const growth = [], line = [], pv = [];
        for (let t = 0; t <= years; t++) {
          growth.push([t, amount * Math.pow(g, t)]);
          line.push([t, amount * (1 + rate * t)]);
          pv.push([t, amount / Math.pow(g, t)]);
        }
        fwd.update({
          x: { min: 0, max: years, format: (v) => v + 'y', tipFormat: (v) => 'After ' + y(v), label: 'Years' },
          series: [
            { name: 'Compound interest', label: 'Compound', points: growth, tone: 'red' },
            { name: 'Simple interest', label: 'Simple', points: line, tone: 'grey', dash: true },
          ],
        });
        back.update({
          x: { min: 0, max: years, format: (v) => v + 'y', tipFormat: (v) => 'Paid in ' + y(v), label: 'Years until you are paid' },
          series: [{ name: `Value today of ${F.money(amount)}`, points: pv, tone: 'ink' }],
          hLines: [{ y: amount, label: `Amount promised: ${F.money(amount)}` }],
          markers: [{ x: years, y: today, label: F.money(today, 2) + ' today', below: true }],
        });

        $('tm-fwd-text').innerHTML = H.rich(
          `With **simple interest**, ${F.money(amount)} at ${F.pct(rate)} earns the same ${F.money(amount * rate, 2)} every year, so after ${y(years)} you have ${F.money(simple, 2)}.\n\n` +
          `With **[[compounding|compound interest]]**, each year's interest is added to the balance and earns interest itself. After ${y(years)} you have **${F.money(future, 2)}**. ` +
          `The gap, ${F.money(future - simple, 2)}, is interest earned on interest. It is small in the early years and grows faster and faster.\n\n` +
          `The formula: ${F.money(amount)} × ${g.toFixed(3).replace(/0+$/, '').replace(/\.$/, '')}^${years} = ${F.money(future, 2)}.`
        );
        $('tm-back-text').innerHTML = H.rich(
          `Now turn the question around. What is ${F.money(amount)}, paid to you in ${y(years)}, worth **today**? ` +
          `Divide by ${g.toFixed(3).replace(/0+$/, '').replace(/\.$/, '')} once for each year: ${F.money(amount)} ÷ ${g.toFixed(3).replace(/0+$/, '').replace(/\.$/, '')}^${years} = **${F.money(today, 2)}**.\n\n` +
          `That is its [[present-value|present value]]. Invest ${F.money(today, 2)} today at ${F.pct(rate)} and it grows to exactly ${F.money(amount)} in ${y(years)}. ` +
          `The rate used to shrink future money like this is called the [[discount-rate|discount rate]].`
        );

        /* Table: balances rounded to the cent, interest shown as the difference so every row adds up */
        const cents = (v) => Math.round(v * 100) / 100;
        const rowFor = (t) => {
          const s = cents(amount * Math.pow(g, t - 1)), e = cents(amount * Math.pow(g, t));
          return { cells: [String(t), F.money(s, 2), F.money(e - s, 2), F.money(e, 2)], hl: t === years };
        };
        const rows = [];
        if (years <= 12) for (let t = 1; t <= years; t++) rows.push(rowFor(t));
        else { for (let t = 1; t <= 8; t++) rows.push(rowFor(t)); rows.push({ gap: true }); for (let t = years - 2; t <= years; t++) rows.push(rowFor(t)); }
        table.update({ rows });
        $('tm-table-text').innerHTML = H.rich(
          `Each row starts with the previous year's ending balance. Interest for the year is ${F.pct(rate)} of that starting balance, so it is a little bigger every year.\n\n` +
          `In year 1 the interest is ${F.money(amount * rate, 2)}. In year ${years} it is ${F.money(cents(amount * Math.pow(g, years)) - cents(amount * Math.pow(g, years - 1)), 2)}.`
        );
      }
      draw();
    },
  },
  {
    id: 'run-a-securitisation',
    chapter: 'structured-and-asset-finance',
    title: 'Run a securitisation',
    short: 'A $500m pool, three classes of notes and an equity piece: move defaults, prepayments and tranche sizes, and watch who gets paid.',
    lede: 'A teaching model of a car-loan securitisation, month by month for six years. The pool earns interest, repays, prepays and defaults; the notes are paid through a sequential waterfall; excess spread covers losses before anyone else. Move the dials and see what each class receives.',
    note: 'Teaching model of a simplified car-loan securitisation, with invented numbers.',
    terms: ['securitisation', 'tranche', 'waterfall', 'excess-spread', 'wal', 'default-rate-cdr', 'trigger', 'overcollateralisation', 'credit-enhancement', 'cash-flow-model'],

    render(el, K, H) {
      const F = K.fmt;
      const v = { cdr: 3, rec: 40, cpr: 10, y: 9, a: 80, b: 10, c: 5 };
      el.innerHTML = `
        <div class="section" style="margin-top:28px"><div id="sx-c1"></div><div id="sx-c2" class="gap-top"></div><div id="sx-s"></div></div>
        <section class="section"><h2>The notes pay down</h2><div class="two"><div class="prose" id="sx-t1"></div><div id="sx-chart"></div></div></section>
        <section class="section"><h2>Outcome by class</h2><div id="sx-table"></div><p class="note" id="sx-note"></p></section>
        <section class="section"><h2>What to try</h2><div class="prose" id="sx-try"></div></section>
        <section class="section"><h2>How the model works</h2><div class="prose" id="sx-how"></div></section>
        <section class="section"><h2>What investors would ask</h2><div class="prose" id="sx-ask"></div></section>`;
      const $ = (id) => el.querySelector('#' + id);

      const pool = K.controls($('sx-c1'));
      K.slider(pool, { label: 'Default rate (CDR)', min: 0, max: 20, step: 0.5, value: v.cdr, format: (x) => x.toFixed(1) + '% a year', onInput: (x) => { v.cdr = x; draw(); } });
      K.slider(pool, { label: 'Recovery on defaults', min: 0, max: 80, step: 5, value: v.rec, format: (x) => x + '%', onInput: (x) => { v.rec = x; draw(); } });
      K.slider(pool, { label: 'Prepayments (CPR)', min: 0, max: 40, step: 1, value: v.cpr, format: (x) => x + '% a year', onInput: (x) => { v.cpr = x; draw(); } });
      K.slider(pool, { label: 'Pool yield', min: 5, max: 15, step: 0.25, value: v.y, format: (x) => x.toFixed(2) + '%', onInput: (x) => { v.y = x; draw(); } });
      const notes = K.controls($('sx-c2'));
      K.slider(notes, { label: 'Class A (5.0% coupon)', min: 50, max: 90, step: 1, value: v.a, format: (x) => x + '% of the pool', onInput: (x) => { v.a = x; draw(); } });
      K.slider(notes, { label: 'Class B (6.0% coupon)', min: 0, max: 20, step: 1, value: v.b, format: (x) => x + '% of the pool', onInput: (x) => { v.b = x; draw(); } });
      K.slider(notes, { label: 'Class C (7.5% coupon)', min: 0, max: 15, step: 1, value: v.c, format: (x) => x + '% of the pool', onInput: (x) => { v.c = x; draw(); } });
      const stats = K.stats($('sx-s'));
      const chart = K.line($('sx-chart'), { height: 280, series: [], x: { min: 0, max: 6, format: (x) => 'Y' + x, tipFormat: (x) => 'Month ' + Math.round(x * 12), label: 'Years' }, y: { min: 0, format: (x) => '$' + x.toFixed(0) + 'm' }, tipFormat: (x) => '$' + x.toFixed(1) + 'm', aria: 'Balance of each class over time' });
      const table = K.table($('sx-table'), { caption: 'Outcome by class', columns: [{ label: 'Class', nowrap: true }, { label: 'Original', align: 'right' }, { label: 'WAL', align: 'right' }, { label: 'Interest received', align: 'right' }, { label: 'Principal repaid', align: 'right' }, { label: 'Loss', align: 'right' }], rows: [] });

      function run() {
        const P0 = 500, sizes = { A: P0 * v.a / 100, B: P0 * v.b / 100, C: P0 * v.c / 100 };
        const totalNotes = Math.min(P0, sizes.A + sizes.B + sizes.C);
        if (sizes.A + sizes.B + sizes.C > P0) { const k = P0 / (sizes.A + sizes.B + sizes.C); sizes.A *= k; sizes.B *= k; sizes.C *= k; }
        const eq0 = P0 - totalNotes, eqShare = eq0 / P0, coupon = { A: 0.05, B: 0.06, C: 0.075 };
        const mdr = 1 - Math.pow(1 - v.cdr / 100, 1 / 12), smm = 1 - Math.pow(1 - v.cpr / 100, 1 / 12);
        const bal = { A: sizes.A, B: sizes.B, C: sizes.C }, out = { A: { int: 0, prin: 0, w: 0, short: 0 }, B: { int: 0, prin: 0, w: 0, short: 0 }, C: { int: 0, prin: 0, w: 0, short: 0 } };
        let p = P0, cumLoss = 0, eqCash = 0, trigMonth = null;
        const path = { A: [[0, bal.A]], B: [[0, bal.B]], C: [[0, bal.C]] };
        for (let m = 1; m <= 72; m++) {
          const start = p;
          const def = p * mdr, loss = def * (1 - v.rec / 100), rec = def * v.rec / 100;
          cumLoss += loss; p -= def;
          const sched = Math.min(p, P0 / 60); p -= sched;
          const pre = m < 60 ? p * smm : p; p -= pre;
          let cash = (start - def) * v.y / 100 / 12 - start * 0.01 / 12;
          ['A', 'B', 'C'].forEach((k) => { const due = bal[k] * coupon[k] / 12, paid = Math.max(0, Math.min(Math.max(cash, 0), due)); cash -= paid; out[k].int += paid; out[k].short += due - paid; });
          if (trigMonth == null && cumLoss / P0 > 0.06) trigMonth = m;
          let funds = sched + pre + rec + Math.max(0, cash);
          const target = trigMonth != null ? 0 : p * (1 - eqShare);
          let due = Math.max(0, bal.A + bal.B + bal.C - target), pay = Math.min(funds, due);
          funds -= pay;
          ['A', 'B', 'C'].forEach((k) => { const x = Math.min(bal[k], pay); pay -= x; bal[k] -= x; out[k].prin += x; out[k].w += x * m / 12; });
          eqCash += funds;
          ['A', 'B', 'C'].forEach((k) => path[k].push([m / 12, bal[k]]));
        }
        return { sizes, eq0, out, bal, cumLoss, eqCash, trigMonth, path };
      }

      $('sx-try').innerHTML = '<ul>' + [
        'Raise the **default rate** to 8%: the 6% cumulative loss **trigger** trips, cash stops flowing to the equity and goes to Class A instead. At what default rate does Class C start losing money?',
        'Raise **prepayments** to 30%: every class pays down faster (shorter [[wal|WAL]]), and there is less [[excess-spread|excess spread]] over the life, so the equity earns less.',
        'Cut **Class A** to 70%: more subordination protects it; Classes B and C get bigger, so more of the deal sits in riskier layers.',
        'Set **recovery** to 0%: every default becomes a full loss. Notice how much excess spread absorbs before principal protection is touched.',
        'Lower the **pool yield** to 6%: excess spread almost disappears, and losses reach the notes much sooner.',
      ].map((t) => `<li>${H.inline(t)}</li>`).join('') + '</ul>';
      $('sx-how').innerHTML = '<ul>' + [
        'Pool: $500m of car loans, repaid straight-line over 5 years, plus prepayments (CPR, converted to a monthly rate) and defaults (CDR, converted to a monthly rate). Recoveries arrive immediately (a simplification).',
        'Interest collected each month: the pool yield on the performing balance. A 1% servicing fee is paid first, then interest on Class A, B and C in that order.',
        'Principal: scheduled repayments, prepayments, recoveries and any interest left over (excess spread) pay down the notes **sequentially** (A, then B, then C), enough to keep the notes at their original share of the shrinking pool. Anything beyond that goes to the equity.',
        'Trigger: if cumulative net losses exceed 6% of the original pool, nothing more goes to the equity; all spare cash repays the notes, starting with Class A.',
        'At the end, any note balance the pool couldn\'t repay is a loss. Teaching model: no reserve account, no hedging, no loss lag.',
      ].map((t) => `<li>${H.inline(t)}</li>`).join('') + '</ul>';
      $('sx-ask').innerHTML = '<ul>' + [
        'What are the base-case losses, and on what vintage data? ([[default-rate-cdr|loss curves]])',
        'What is my tranche\'s break-even, as a multiple of the base case? ([[rating-stress|rating stresses]])',
        'How does my WAL move if prepayments are faster or slower? ([[wal|WAL]])',
        'When would a trigger trip, and what happens to my cash then? ([[trigger|triggers]])',
        'Who services the loans, and who would replace them? ([[servicer]])',
        'Who keeps the risk retention, and in what form? ([[risk-retention|risk retention]])',
      ].map((t) => `<li>${H.inline(t)}</li>`).join('') + '</ul>';

      function draw() {
        const r = run(), m = (x) => '$' + x.toFixed(1) + 'm';
        const noteLoss = r.bal.A + r.bal.B + r.bal.C;
        stats.update([
          { label: 'Cumulative net loss on the pool', value: F.pct(r.cumLoss / 500, 1), note: m(r.cumLoss) },
          { label: 'Class A WAL', value: r.out.A.prin > 0 ? (r.out.A.w / r.out.A.prin).toFixed(2) + ' years' : 'n/a' },
          { label: 'Losses reaching the notes', value: m(noteLoss), key: true },
          { label: 'Cash to the equity', value: m(r.eqCash), note: r.eq0 > 0 ? (r.eqCash / r.eq0).toFixed(2) + 'x its $' + r.eq0.toFixed(0) + 'm' : 'no equity piece' },
        ]);
        chart.update({ series: [
          { name: 'Class C', label: 'C', points: r.path.C, tone: 'red' },
          { name: 'Class B', label: 'B', points: r.path.B, tone: 'grey', dash: true },
          { name: 'Class A', label: 'A', points: r.path.A, tone: 'ink' },
        ] });
        table.update({ rows: ['A', 'B', 'C'].map((k) => ({ cells: ['Class ' + k, m(r.sizes[k]), r.out[k].prin > 0 ? (r.out[k].w / r.out[k].prin).toFixed(2) + 'y' : '–', m(r.out[k].int), m(r.out[k].prin), r.sizes[k] > 0 ? F.pct(r.bal[k] / r.sizes[k], 1) : '–'] })).concat([{ cells: ['Equity', m(r.eq0), '–', '–', m(r.eqCash), r.eq0 > 0 && r.eqCash < r.eq0 ? 'got back ' + F.pct(r.eqCash / r.eq0, 0) : '–'], hl: false }]) });
        $('sx-note').textContent = r.trigMonth ? `Cumulative loss trigger (6%) tripped in month ${r.trigMonth}: from then on, no cash went to the equity.` : 'The 6% cumulative loss trigger was not hit.';
        $('sx-t1').innerHTML = H.rich(
          `The pool loses ${F.pct(r.cumLoss / 500, 1)} of its original balance over its life. **Class A** is paid first: its average life ([[wal|WAL]]) is about ${r.out.A.prin > 0 ? (r.out.A.w / r.out.A.prin).toFixed(1) : '–'} years. **Class B** and **Class C** wait their turn, so their lines stay flat longer.\n\n` +
          (noteLoss > 0.05 ? `Losses were too large for the protection below some classes: **${m(noteLoss)}** of notes were never repaid. Check the table to see which classes took the hit.` : `Excess spread and the equity absorbed every loss: no note lost principal. The equity received ${m(r.eqCash)}.`)
        );
      }
      draw();
    },
  },
];
