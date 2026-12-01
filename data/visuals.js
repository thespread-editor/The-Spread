/* The small interactive picture inside each term's worked example.
   One function per term id: (el, Kit, H) => void, where el is the empty box to draw into.
   Keep the numbers consistent with the worked example in data/terms.js. */
window.LIB = window.LIB || {};

LIB.visuals = {
  interest(el, K) {
    const F = K.fmt;
    let amount = 10000, rate = 0.05;
    const c = K.controls(el);
    K.slider(c, { label: 'Amount borrowed', min: 1000, max: 100000, step: 1000, value: amount, format: (v) => F.money(v), onInput: (v) => { amount = v; draw(); } });
    K.slider(c, { label: 'Interest rate (per year)', min: 0, max: 15, step: 0.25, value: 5, format: (v) => v.toFixed(2) + '%', onInput: (v) => { rate = v / 100; draw(); } });
    const stats = K.stats(el);
    const bar = K.split(el, { parts: [], format: F.cash });
    function draw() {
      const i = amount * rate;
      stats.update([
        { label: 'Interest for one year', value: F.cash(i), key: true },
        { label: 'Total to repay', value: F.cash(amount + i) },
      ]);
      bar.update({ parts: [{ label: 'Principal', value: amount, tone: 'ink' }, { label: 'Interest', value: i, tone: 'red' }] });
    }
    draw();
  },

  compounding(el, K) {
    const F = K.fmt;
    const start = 1000;
    let rate = 0.05, years = 10;
    const c = K.controls(el);
    K.slider(c, { label: 'Interest rate (per year)', min: 0, max: 15, step: 0.5, value: 5, format: (v) => v.toFixed(1) + '%', onInput: (v) => { rate = v / 100; draw(); } });
    K.slider(c, { label: 'Years', min: 1, max: 40, step: 1, value: years, format: (v) => v + (v === 1 ? ' year' : ' years'), onInput: (v) => { years = v; draw(); } });
    const stats = K.stats(el);
    const chart = K.bars(K.block(el), { bars: [], height: 240, y: { format: (v) => F.short(v) }, tipFormat: (v) => F.money(v, 2), aria: 'Growth of $1,000 year by year' });
    function draw() {
      const bars = [];
      for (let y = 0; y <= years; y++) {
        const simple = start * rate * y;
        const total = start * Math.pow(1 + rate, y);
        bars.push({
          label: y === 0 ? 'Now' : String(y), tip: y === 0 ? 'Today' : 'After ' + y + (y === 1 ? ' year' : ' years'),
          parts: [
            { name: 'Original $1,000', value: start, tone: 'fill' },
            { name: 'Simple interest', value: simple, tone: 'ink' },
            { name: 'Interest on interest', value: Math.max(0, total - start - simple), tone: 'red' },
          ],
        });
      }
      const end = start * Math.pow(1 + rate, years);
      stats.update([
        { label: `Value after ${years} ${years === 1 ? 'year' : 'years'}`, value: F.money(end, 2) },
        { label: 'Of which interest on interest', value: F.money(end - start - start * rate * years, 2), key: true },
      ]);
      chart.update({ bars });
    }
    draw();
  },

  'present-value'(el, K) {
    const F = K.fmt;
    const promised = 1000;
    let rate = 0.05, years = 3;
    const c = K.controls(el);
    K.slider(c, { label: 'Years until you are paid', min: 1, max: 30, step: 1, value: years, format: (v) => v + (v === 1 ? ' year' : ' years'), onInput: (v) => { years = v; draw(); } });
    K.slider(c, { label: 'Rate you could earn elsewhere', min: 0, max: 15, step: 0.5, value: 5, format: (v) => v.toFixed(1) + '%', onInput: (v) => { rate = v / 100; draw(); } });
    const stats = K.stats(el);
    const chart = K.line(K.block(el), {
      height: 250, series: [], directLabels: false,
      x: { min: 0, max: 30, format: (v) => v + 'y', tipFormat: (v) => 'Paid in ' + v + (v === 1 ? ' year' : ' years'), label: 'Years until you are paid' },
      y: { min: 0, max: 1000, format: (v) => F.short(v) }, tipFormat: (v) => F.money(v, 2),
      aria: 'Value today of $1,000 paid in the future',
    });
    function draw() {
      const pv = promised / Math.pow(1 + rate, years);
      const pts = [];
      for (let t = 0; t <= 30; t++) pts.push([t, promised / Math.pow(1 + rate, t)]);
      stats.update([
        { label: 'Value today', value: F.money(pv, 2), key: true },
        { label: 'Lost to waiting', value: F.money(promised - pv, 2), note: 'the interest you give up' },
      ]);
      chart.update({
        series: [{ name: 'Value today of $1,000', points: pts, tone: 'ink' }],
        hLines: [{ y: promised, label: 'Amount promised: $1,000' }],
        markers: [{ x: years, y: pv, label: F.money(pv, 2) + ' today', below: true }],
      });
    }
    draw();
  },

  'discount-rate'(el, K) {
    const F = K.fmt;
    const promised = 1000, years = 3;
    const pvAt = (r) => promised / Math.pow(1 + r, years);
    let rate = 0.05;
    const c = K.controls(el);
    K.slider(c, { label: 'Discount rate', min: 0, max: 20, step: 0.5, value: 5, format: (v) => v.toFixed(1) + '%', onInput: (v) => { rate = v / 100; draw(); } });
    const stats = K.stats(el);
    const pts = [];
    for (let r = 0; r <= 20.0001; r += 0.5) pts.push([+r.toFixed(1), pvAt(r / 100)]);
    const chart = K.line(K.block(el), {
      height: 250, directLabels: false,
      series: [{ name: 'Value today', points: pts, tone: 'ink' }],
      x: { min: 0, max: 20, format: (v) => v + '%', tipFormat: (v) => 'Discount rate ' + v.toFixed(1) + '%', label: 'Discount rate' },
      y: { min: 0, max: 1000, format: (v) => F.short(v) }, tipFormat: (v) => F.money(v, 2),
      aria: 'Value today of $1,000 received in 3 years, at different discount rates',
    });
    function draw() {
      const pv = pvAt(rate);
      stats.update([
        { label: 'Value today of $1,000 in 3 years', value: F.money(pv, 2), key: true },
        { label: 'Difference from the 5% value', value: F.money(Math.round(pv * 100) / 100 - Math.round(pvAt(0.05) * 100) / 100, 2) },
      ]);
      chart.update({ markers: [{ x: rate * 100, y: pv, label: F.money(pv, 2), below: true }] });
    }
    draw();
  },

  'basis-point'(el, K) {
    const F = K.fmt;
    const base = 0.0425;
    let bp = 25, loan = 10e6;
    const c = K.controls(el);
    K.slider(c, { label: 'Rate rise', min: 0, max: 100, step: 1, value: bp, format: (v) => v + ' bp', onInput: (v) => { bp = v; draw(); } });
    K.slider(c, { label: 'Loan size', min: 1e6, max: 100e6, step: 1e6, value: loan, format: (v) => F.short(v), onInput: (v) => { loan = v; draw(); } });
    const grid = K.grid100(el, bp);
    const cap = K.block(el, 'note mono');
    const stats = K.stats(el);
    function draw() {
      grid.update(bp);
      cap.textContent = `100 squares = 1%. Each square is 1 basis point. ${bp} bp = ${(bp / 100).toFixed(2)}%.`;
      stats.update([
        { label: 'New rate', value: F.pct(base + bp / 1e4, 2), note: 'starting from 4.25%' },
        { label: 'Extra interest per year', value: F.money(loan * bp / 1e4), key: true },
      ]);
    }
    draw();
  },

  ltv(el, K) {
    const F = K.fmt;
    const loan = 40, limit = 0.85;
    let value = 50;
    const c = K.controls(el);
    K.slider(c, { label: 'Aircraft value', min: 42, max: 70, step: 1, value, format: (v) => '$' + v + 'm', onInput: (v) => { value = v; draw(); } });
    const stats = K.stats(el);
    const bar = K.split(el, { parts: [], format: (v) => '$' + v + 'm' });
    const status = K.block(el, 'note mono');
    function draw() {
      const ltv = Math.round((loan / value) * 100);
      stats.update([
        { label: 'LTV', value: ltv + '%', key: true, note: `$${loan}m ÷ $${value}m` },
        { label: 'Cushion', value: (100 - ltv) + '%', note: `$${value - loan}m of value above the loan` },
      ]);
      bar.update({ parts: [{ label: 'Loan', value: loan, tone: 'ink' }, { label: 'Cushion', value: value - loan, tone: 'fill' }] });
      status.textContent = loan / value <= limit
        ? `Within the lender's 85% maximum LTV.`
        : `Above the lender's 85% maximum: under a typical loan agreement the borrower must repay part of the loan or add collateral.`;
    }
    draw();
  },
};
