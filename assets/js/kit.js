/* Widget kit: the reusable interactive pieces every page is built from.
   Each widget takes a container element and an options object, draws itself into it,
   and (where it can change) returns { update(newOptions) } so pages can redraw on slider input.
   Colour rule: ink for the main series, red for the one to watch, grey (dashed) for context,
   light grey for fills only. Negative numbers get a minus sign, never a colour. */
(function () {
  'use strict';

  const K = {};
  const TONES = { ink: '#1a1a1a', red: '#c4302b', grey: '#8a8a8a', fill: '#d4d4d4' };
  const tone = (t) => TONES[t] || t || TONES.ink;
  K.TONES = TONES;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  K.esc = esc;

  /* ---------- Number formats ---------- */
  const MINUS = '−';
  const formatters = {};
  const group = (v, dp) => (formatters[dp] || (formatters[dp] = new Intl.NumberFormat('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp }))).format(v);
  const trim = (s) => (s.indexOf('.') >= 0 ? s.replace(/\.?0+$/, '') : s);
  const sign = (v) => (v < 0 && Math.abs(v) >= 1e-9 ? MINUS : '');

  K.fmt = {
    /** 1,234.5 */
    num: (v, dp = 0) => sign(v) + group(Math.abs(v), dp),
    /** $1,234 or $1,234.56 */
    money: (v, dp = 0) => sign(v) + '$' + group(Math.abs(v), dp),
    /** Whole dollars when the amount is whole, cents otherwise */
    cash: (v) => K.fmt.money(v, Math.abs(Math.round(v * 100) - Math.round(v) * 100) < 0.5 ? 0 : 2),
    /** $1.5bn, $40m, $250k, $1.2k */
    short: (v, dp) => {
      const a = Math.abs(v), s = sign(v);
      if (a >= 1e9) return s + '$' + trim((a / 1e9).toFixed(dp ?? 1)) + 'bn';
      if (a >= 1e6) return s + '$' + trim((a / 1e6).toFixed(dp ?? 1)) + 'm';
      if (a >= 1e3) return s + '$' + trim((a / 1e3).toFixed(dp ?? (a < 1e4 ? 1 : 0))) + 'k';
      return s + '$' + trim(a.toFixed(dp ?? 0));
    },
    /** Takes a fraction: 0.05 -> 5.0% */
    pct: (f, dp = 1) => sign(f) + (Math.abs(f) * 100).toFixed(dp) + '%',
    /** Takes a fraction: 0.0025 -> 25 bp */
    bp: (f) => { const b = Math.round(f * 1e4); return (b < 0 ? MINUS : '') + Math.abs(b) + ' bp'; },
  };

  /* ---------- Small helpers ---------- */
  K.block = function (el, cls) {
    const d = document.createElement('div');
    d.className = cls || 'gap-top';
    el.appendChild(d);
    return d;
  };

  K.controls = (el) => K.block(el, 'controls');

  function niceStep(range, count) {
    const raw = range / Math.max(1, count);
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const n = raw / mag;
    return (n >= 7.07 ? 10 : n >= 3.16 ? 5 : n >= 1.41 ? 2 : 1) * mag;
  }
  /** Round, evenly spaced axis values covering [min, max] */
  K.ticks = function (min, max, count) {
    if (!(max > min)) return [min];
    const st = niceStep(max - min, count);
    const out = [];
    for (let v = Math.ceil(min / st - 1e-9) * st; v <= max + st * 1e-6; v += st) out.push(+v.toFixed(10));
    return out;
  };
  /** Axis values starting at min whose last value is at or above max */
  function axis(min, max, count) {
    const t = K.ticks(min, max, count);
    const st = t.length > 1 ? t[1] - t[0] : niceStep(max - min || 1, count);
    while (t[t.length - 1] < max - 1e-9) t.push(+(t[t.length - 1] + st).toFixed(10));
    return t;
  }

  /** A responsive SVG drawing area that redraws when its width changes */
  function frame(el, height, draw) {
    const box = document.createElement('div');
    box.className = 'chart';
    el.appendChild(box);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    box.appendChild(svg);
    const tip = document.createElement('div');
    tip.className = 'ctip';
    tip.hidden = true;
    box.appendChild(tip);
    let width = 0;
    const redraw = () => {
      width = box.clientWidth;
      if (!width) return;
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      svg.setAttribute('height', height);
      draw(svg, width, height, tip, box);
    };
    if ('ResizeObserver' in window) new ResizeObserver(() => { if (box.clientWidth !== width) redraw(); }).observe(box);
    /* Draw at once when the box is already on the page (works even in background tabs), and again on the next frame */
    if (box.isConnected) redraw();
    requestAnimationFrame(redraw);
    return { redraw };
  }

  function placeTip(tip, box, x, y) {
    tip.hidden = false;
    const bw = box.clientWidth, tw = tip.offsetWidth;
    let left = x + 14;
    if (left + tw > bw) left = x - tw - 14;
    tip.style.left = Math.max(0, left) + 'px';
    tip.style.top = y + 'px';
  }

  /* ---------- Slider ---------- */
  let uid = 0;
  /** K.slider(el, { label, min, max, step, value, format(v), onInput(v) }) */
  K.slider = function (el, o) {
    const id = 'kit-s' + (++uid);
    const wrap = document.createElement('div');
    wrap.className = 'ctl';
    wrap.innerHTML = `<label for="${id}"><span>${esc(o.label)}</span><output for="${id}"></output></label>` +
      `<input id="${id}" type="range" min="${o.min}" max="${o.max}" step="${o.step || 1}" value="${o.value}">`;
    el.appendChild(wrap);
    const input = wrap.querySelector('input');
    const out = wrap.querySelector('output');
    const show = () => {
      out.textContent = o.format ? o.format(+input.value) : input.value;
      input.setAttribute('aria-valuetext', out.textContent);
    };
    input.addEventListener('input', () => { show(); if (o.onInput) o.onInput(+input.value); });
    show();
    return { get value() { return +input.value; }, set(v) { input.value = v; show(); }, input };
  };

  /* ---------- Stat boxes ---------- */
  /** K.stats(el, [{ label, value, key, note }]) -> { update(items) }. key: true shows the value in red. */
  K.stats = function (el, items) {
    const box = K.block(el, 'stats gap-top');
    const draw = (list) => {
      box.innerHTML = list.map((s) => `<div class="stat${s.key ? ' key' : ''}"><span>${esc(s.label)}</span><b>${esc(s.value)}</b>` +
        (s.note ? `<small>${esc(s.note)}</small>` : '') + `</div>`).join('');
    };
    draw(items || []);
    return { update: draw };
  };

  /* ---------- Split bar (one bar cut into parts) ---------- */
  /** K.split(el, { parts: [{ label, value, tone }], format }) -> { update({ parts }) } */
  K.split = function (el, opts) {
    let o = opts;
    const box = K.block(el, 'gap-top');
    const draw = (next) => {
      o = Object.assign({}, o, next);
      const f = o.format || K.fmt.num;
      const parts = o.parts || [];
      const total = parts.reduce((s, p) => s + Math.max(0, p.value), 0) || 1;
      box.innerHTML = `<div class="split" role="img" aria-label="${esc(parts.map((p) => p.label + ' ' + f(p.value)).join(', '))}">` +
        parts.filter((p) => p.value > 0).map((p) => `<div style="flex:${p.value / total} 1 0;background:${tone(p.tone)}"></div>`).join('') +
        `</div><div class="legend">` +
        parts.map((p) => `<span><i style="background:${tone(p.tone)}"></i>${esc(p.label)} <b>${esc(f(p.value))}</b></span>`).join('') +
        `</div>`;
    };
    draw();
    return { update: draw };
  };

  /* ---------- 100-square grid (1% = 100 basis points) ---------- */
  K.grid100 = function (el, on) {
    const box = K.block(el, 'grid100 gap-top');
    box.setAttribute('role', 'img');
    box.innerHTML = Array.from({ length: 100 }, () => '<span></span>').join('');
    const cells = box.children;
    const draw = (n) => {
      for (let i = 0; i < 100; i++) cells[i].className = i < n ? 'on' : '';
      box.setAttribute('aria-label', `${n} of 100 squares filled`);
    };
    draw(on || 0);
    return { update: draw };
  };

  /* ---------- Data table under a chart ---------- */
  function dataTable(el, getRows) {
    const det = document.createElement('details');
    det.className = 'data';
    det.innerHTML = '<summary>Show the numbers</summary><div></div>';
    el.appendChild(det);
    const fill = () => {
      if (!det.open) return;
      const { head, rows } = getRows();
      det.lastElementChild.innerHTML = `<div class="tbl-wrap"><table class="tbl"><thead><tr>${head.map((h, i) => `<th class="${i ? 'r' : ''}">${esc(h)}</th>`).join('')}</tr></thead><tbody>` +
        rows.map((r) => `<tr>${r.map((c, i) => `<td class="${i ? 'r' : ''}">${esc(c)}</td>`).join('')}</tr>`).join('') + `</tbody></table></div>`;
    };
    det.addEventListener('toggle', fill);
    return fill;
  }

  /* ---------- Line chart ---------- */
  /** K.line(el, {
   *    height, aria,
   *    x: { min, max, ticks, format, tipFormat, label },
   *    y: { min, max, format, label, room },
   *    series: [{ name, label, points: [[x, y], ...], tone, dash, area }],   // all series share the same x values
   *    markers: [{ x, y, label, tone, align }],
   *    hLines: [{ y, label, tone }],
   *    tipFormat(y) }) -> { update(partialOptions) } */
  K.line = function (el, opts) {
    let o = opts;
    const H = o.height || 300;
    const legend = K.block(el, 'legend');
    const f = frame(el, H, draw);
    const fillTable = dataTable(el, () => {
      const pts = o.series[0].points;
      const step = Math.max(1, Math.ceil(pts.length / 41));
      const rows = [];
      for (let i = 0; i < pts.length; i += step) rows.push(i);
      if (rows[rows.length - 1] !== pts.length - 1) rows.push(pts.length - 1);
      const fx = o.x.tipFormat || o.x.format || String, fy = o.tipFormat || o.y.format || String;
      return { head: [o.x.label || 'x'].concat(o.series.map((s) => s.name)), rows: rows.map((i) => [fx(pts[i][0])].concat(o.series.map((s) => (s.points[i] ? fy(s.points[i][1]) : '')))) };
    });

    function drawLegend() {
      legend.innerHTML = o.series.length < 2 ? '' : o.series.map((s) => {
        const c = tone(s.tone);
        const bg = s.dash ? `repeating-linear-gradient(90deg,${c} 0 5px,transparent 5px 8px)` : c;
        return `<span><i class="line" style="background:${bg}"></i>${esc(s.name)}</span>`;
      }).join('');
    }

    function draw(svg, W, Ht, tip, box) {
      if (!o.series.length || !o.series[0].points.length) { svg.innerHTML = ''; return; }
      const xs = o.series[0].points.map((p) => p[0]);
      const xMin = o.x.min ?? Math.min(...xs), xMax = o.x.max ?? Math.max(...xs);
      const yMin = o.y.min ?? 0;
      let yMax = o.y.max;
      if (yMax == null) yMax = Math.max(...o.series.flatMap((s) => s.points.map((p) => p[1])), ...(o.hLines || []).map((h) => h.y), yMin + 1e-9);
      const yt = axis(yMin, yMax, 5);
      yMax = yt[yt.length - 1];
      const narrow = W < 520;
      const direct = !narrow && o.directLabels !== false;
      const M = { l: o.y.room || 64, r: direct ? 124 : 14, t: o.y.label ? 30 : 14, b: o.x.label ? 48 : 30 };
      const X = (v) => M.l + ((v - xMin) / (xMax - xMin || 1)) * (W - M.l - M.r);
      const Y = (v) => Ht - M.b - ((v - yMin) / (yMax - yMin || 1)) * (Ht - M.t - M.b);
      const fy = o.y.format || String, fx = o.x.format || String;
      let g = '';
      yt.forEach((v) => {
        g += `<line x1="${M.l}" x2="${W - M.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v === 0 ? '#cfcfcf' : '#efefef'}"/>` +
          `<text x="${M.l - 8}" y="${Y(v) + 4}" text-anchor="end">${esc(fy(v))}</text>`;
      });
      (o.x.ticks || K.ticks(xMin, xMax, narrow ? 4 : 8)).forEach((v) => {
        g += `<text x="${X(v)}" y="${Ht - M.b + 18}" text-anchor="middle">${esc(fx(v))}</text>`;
      });
      if (o.x.label) g += `<text x="${(M.l + W - M.r) / 2}" y="${Ht - 6}" text-anchor="middle">${esc(o.x.label)}</text>`;
      if (o.y.label) g += `<text x="0" y="12">${esc(o.y.label)}</text>`;
      (o.hLines || []).forEach((h) => {
        g += `<line x1="${M.l}" x2="${W - M.r}" y1="${Y(h.y)}" y2="${Y(h.y)}" stroke="${tone(h.tone || 'grey')}" stroke-width="1.5" stroke-dasharray="6 4"/>`;
        if (h.label) g += `<text x="${M.l + 6}" y="${Y(h.y) - 7}" class="lbl">${esc(h.label)}</text>`;
      });
      o.series.forEach((s) => {
        const c = tone(s.tone);
        const d = s.points.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join('');
        if (s.area) {
          const last = s.points[s.points.length - 1], first = s.points[0];
          g += `<path d="${d}L${X(last[0]).toFixed(1)},${Y(yMin)}L${X(first[0]).toFixed(1)},${Y(yMin)}Z" fill="${c}" opacity="0.07"/>`;
        }
        g += `<path d="${d}" fill="none" stroke="${c}" stroke-width="${s.width || 2}" stroke-linejoin="round" stroke-linecap="round"${s.dash ? ' stroke-dasharray="6 4"' : ''}/>`;
      });
      if (direct) {
        const ends = o.series.map((s) => ({ s, y: Y(s.points[s.points.length - 1][1]) })).sort((a, b) => a.y - b.y);
        for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 16) ends[i].y = ends[i - 1].y + 16;
        ends.forEach((e) => { g += `<text x="${W - M.r + 10}" y="${e.y + 4}" class="lbl">${esc(e.s.label || e.s.name)}</text>`; });
      }
      (o.markers || []).forEach((m) => {
        const end = m.align === 'end' || X(m.x) > (W - M.r) - 160;
        g += `<circle cx="${X(m.x)}" cy="${Y(m.y)}" r="5" fill="${tone(m.tone || 'red')}" stroke="#fff" stroke-width="2"/>`;
        if (m.label) g += `<text x="${X(m.x) + (end ? -10 : 10)}" y="${Y(m.y) + (m.below && Y(m.y) < Ht - M.b - 34 ? 22 : -10)}" text-anchor="${end ? 'end' : 'start'}" class="lbl">${esc(m.label)}</text>`;
      });
      g += `<line class="xh" x1="0" x2="0" y1="${M.t}" y2="${Ht - M.b}" stroke="#bdbdbd" visibility="hidden"/>`;
      g += o.series.map((s) => `<circle class="hd" r="4" fill="${tone(s.tone)}" stroke="#fff" stroke-width="2" visibility="hidden"/>`).join('');
      g += `<rect class="hit" x="${M.l}" y="${M.t}" width="${Math.max(0, W - M.l - M.r)}" height="${Math.max(0, Ht - M.t - M.b)}" fill="transparent"/>`;
      svg.innerHTML = g;
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', o.aria || o.series.map((s) => s.name).join(', '));

      const hit = svg.querySelector('.hit'), xh = svg.querySelector('.xh'), dots = svg.querySelectorAll('.hd');
      const fxt = o.x.tipFormat || fx, fyt = o.tipFormat || fy;
      const move = (ev) => {
        const r = svg.getBoundingClientRect();
        const px = (ev.clientX - r.left) * (W / r.width);
        const xv = xMin + ((px - M.l) / (W - M.l - M.r)) * (xMax - xMin);
        const pts = o.series[0].points;
        let k = 0, best = Infinity;
        pts.forEach((p, i) => { const dd = Math.abs(p[0] - xv); if (dd < best) { best = dd; k = i; } });
        const cx = X(pts[k][0]);
        xh.setAttribute('x1', cx); xh.setAttribute('x2', cx); xh.setAttribute('visibility', 'visible');
        let rows = '';
        o.series.forEach((s, i) => {
          const p = s.points[k];
          if (!p) return;
          dots[i].setAttribute('cx', cx); dots[i].setAttribute('cy', Y(p[1])); dots[i].setAttribute('visibility', 'visible');
          rows += `<div><i style="background:${tone(s.tone)}"></i>${esc(s.name)}<b>${esc(fyt(p[1]))}</b></div>`;
        });
        tip.innerHTML = `<b>${esc(fxt(pts[k][0]))}</b>${rows}`;
        placeTip(tip, box, cx * (r.width / W), M.t);
      };
      const leave = () => { tip.hidden = true; xh.setAttribute('visibility', 'hidden'); dots.forEach((d) => d.setAttribute('visibility', 'hidden')); };
      hit.addEventListener('pointermove', move);
      hit.addEventListener('pointerdown', move);
      hit.addEventListener('pointerleave', leave);
    }

    drawLegend();
    return { update(next) { o = Object.assign({}, o, next); drawLegend(); f.redraw(); fillTable(); } };
  };

  /* ---------- Bar chart (each bar can be stacked from parts) ---------- */
  /** K.bars(el, { height, aria, bars: [{ label, tip, parts: [{ name, value, tone }] }], y: { format, label }, x: { label }, tipFormat })
   *  -> { update(partialOptions) } */
  K.bars = function (el, opts) {
    let o = opts;
    const H = o.height || 260;
    const legend = K.block(el, 'legend');
    const f = frame(el, H, draw);

    function drawLegend() {
      const parts = (o.bars[0] && o.bars[0].parts) || [];
      legend.innerHTML = parts.length < 2 ? '' : parts.map((p) => `<span><i style="background:${tone(p.tone)}"></i>${esc(p.name)}</span>`).join('');
    }

    function topRounded(x, y, w, h, r) {
      r = Math.max(0, Math.min(r, w / 2, h));
      return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`;
    }

    function draw(svg, W, Ht, tip, box) {
      if (!o.bars.length) { svg.innerHTML = ''; return; }
      const n = o.bars.length;
      const totals = o.bars.map((b) => b.parts.reduce((s, p) => s + Math.max(0, p.value), 0));
      const yt = axis(0, (o.y && o.y.max) || Math.max(...totals, 1e-9), 5);
      const yMax = yt[yt.length - 1];
      const M = { l: (o.y && o.y.room) || 64, r: 12, t: o.y && o.y.label ? 30 : 12, b: o.x && o.x.label ? 48 : 30 };
      const iw = W - M.l - M.r, bw = iw / n, gap = Math.min(bw * 0.25, 10), w = Math.max(1, bw - gap);
      const Y = (v) => Ht - M.b - (v / yMax) * (Ht - M.t - M.b);
      const fy = (o.y && o.y.format) || String;
      let g = '';
      yt.forEach((v) => {
        g += `<line x1="${M.l}" x2="${W - M.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v === 0 ? '#cfcfcf' : '#efefef'}"/>` +
          `<text x="${M.l - 8}" y="${Y(v) + 4}" text-anchor="end">${esc(fy(v))}</text>`;
      });
      const every = Math.max(1, Math.ceil(n / Math.max(1, Math.floor(iw / 46))));
      o.bars.forEach((b, i) => {
        const x = M.l + i * bw + gap / 2;
        let base = 0;
        const visible = b.parts.filter((p) => p.value > 0);
        visible.forEach((p, j) => {
          const y0 = Y(base), y1 = Y(base + p.value);
          const h = Math.max(0, y0 - y1 - (j > 0 ? 2 : 0));
          const top = j === visible.length - 1;
          g += top ? `<path d="${topRounded(x, y1, w, h, 4)}" fill="${tone(p.tone)}"/>`
                   : `<rect x="${x}" y="${y1}" width="${w}" height="${h}" fill="${tone(p.tone)}"/>`;
          base += p.value;
        });
        if (i === n - 1 || (i % every === 0 && n - 1 - i >= Math.ceil(every / 2))) g += `<text x="${x + w / 2}" y="${Ht - M.b + 18}" text-anchor="middle">${esc(b.label)}</text>`;
        g += `<rect class="hit" data-i="${i}" x="${M.l + i * bw}" y="${M.t}" width="${bw}" height="${Ht - M.t - M.b}" fill="transparent"/>`;
      });
      if (o.x && o.x.label) g += `<text x="${(M.l + W - M.r) / 2}" y="${Ht - 6}" text-anchor="middle">${esc(o.x.label)}</text>`;
      if (o.y && o.y.label) g += `<text x="0" y="12">${esc(o.y.label)}</text>`;
      svg.innerHTML = g;
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', o.aria || 'Bar chart');

      const ft = o.tipFormat || fy;
      svg.querySelectorAll('.hit').forEach((r) => {
        const show = () => {
          const b = o.bars[+r.dataset.i];
          const rows = b.parts.map((p) => `<div><i style="background:${tone(p.tone)}"></i>${esc(p.name)}<b>${esc(ft(p.value))}</b></div>`).join('');
          const total = b.parts.length > 1 ? `<div>Total<b>${esc(ft(b.parts.reduce((s, p) => s + p.value, 0)))}</b></div>` : '';
          tip.innerHTML = `<b>${esc(b.tip || b.label)}</b>${rows}${total}`;
          const sr = svg.getBoundingClientRect();
          placeTip(tip, box, (+r.getAttribute('x') + bw) * (sr.width / W), M.t);
          r.setAttribute('fill', 'rgba(0,0,0,0.04)');
        };
        r.addEventListener('pointerenter', show);
        r.addEventListener('pointerdown', show);
        r.addEventListener('pointerleave', () => { tip.hidden = true; r.setAttribute('fill', 'transparent'); });
      });
    }

    drawLegend();
    return { update(next) { o = Object.assign({}, o, next); drawLegend(); f.redraw(); } };
  };

  /* ---------- Flow / journey (numbered steps you can click through) ---------- */
  /** K.flow(el, { steps: [{ title, text, who, docs, time }], start, rich }) */
  K.flow = function (el, o) {
    const n = o.steps.length;
    const fmtText = o.rich || ((s) => `<p>${esc(s)}</p>`);
    let cur = o.start || 0;
    const box = K.block(el, '');
    box.innerHTML = `<div class="flow" role="tablist" aria-label="Steps" style="--n:${n}">` +
      o.steps.map((s, i) => `<button type="button" role="tab" data-i="${i}"><span class="k">${String(i + 1).padStart(2, '0')}</span><b>${esc(s.title)}</b></button>`).join('') +
      `</div><div class="flow-detail panel" role="tabpanel" aria-live="polite"></div>`;
    const tabs = Array.from(box.querySelectorAll('[role=tab]'));
    const detail = box.querySelector('.flow-detail');
    function show(i) {
      cur = Math.max(0, Math.min(n - 1, i));
      tabs.forEach((b, j) => { b.setAttribute('aria-selected', j === cur); b.tabIndex = j === cur ? 0 : -1; });
      const s = o.steps[cur];
      const rows = [['Who', s.who], ['Documents', s.docs], ['How long', s.time]].filter((r) => r[1]);
      detail.innerHTML = `<p class="eyebrow">Step ${cur + 1} of ${n}</p><h3>${esc(s.title)}</h3><div class="prose" style="margin-top:6px">${fmtText(s.text)}</div>` +
        (rows.length ? `<dl>${rows.map((r) => `<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>` : '') +
        `<div class="flow-nav"><button type="button" class="btn" data-d="-1"${cur === 0 ? ' disabled' : ''}>← Previous</button>` +
        `<button type="button" class="btn" data-d="1"${cur === n - 1 ? ' disabled' : ''}>Next →</button></div>`;
    }
    box.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.i != null) show(+b.dataset.i);
      else if (b.dataset.d) show(cur + +b.dataset.d);
    });
    box.querySelector('.flow').addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      show(cur + d);
      tabs[cur].focus();
    });
    show(cur);
    return { show };
  };

  /* ---------- Payment waterfall ---------- */
  /** K.waterfall(el, { cash, tranches: [{ name, due }], format, leftLabel }) -> { update(cash) } */
  K.waterfall = function (el, o) {
    const box = K.block(el, 'wf gap-top');
    const f = o.format || K.fmt.short;
    const maxDue = Math.max(...o.tranches.map((t) => t.due));
    function draw(cash) {
      let left = cash;
      let h = `<div class="wf-cash">Cash available to pay out: <b>${esc(f(cash))}</b></div>`;
      o.tranches.forEach((t, i) => {
        const paid = Math.min(left, t.due), short = t.due - paid;
        left -= paid;
        const last = i === o.tranches.length - 1;
        h += `<div class="wf-row"><div class="wf-name"><b>${esc(t.name)}</b><span>due ${esc(f(t.due))}</span></div>` +
          `<div class="wf-bar" style="width:${(t.due / maxDue) * 100}%" role="img" aria-label="${esc(`${t.name}: paid ${f(paid)} of ${f(t.due)}`)}">` +
          (paid > 0 ? `<div class="paid" style="flex-grow:${paid}"></div>` : '') +
          (short > 0 ? `<div class="short" style="flex-grow:${short}"></div>` : '') +
          `</div><div class="wf-val">paid ${esc(f(paid))}${short > 0 ? ` · <span class="s">short ${esc(f(short))}</span>` : ''}</div></div>` +
          `<div class="wf-cash">↓ ${last ? esc(o.leftLabel || 'left over') : 'cash left'}: <b>${esc(f(left))}</b></div>`;
      });
      box.innerHTML = h;
    }
    draw(o.cash);
    return { update: draw };
  };

  /* ---------- Timeline ---------- */
  /** K.timeline(el, { events: [{ when, title, text, hl }], rich }) */
  K.timeline = function (el, o) {
    const fmtText = o.rich || esc;
    K.block(el, '').innerHTML = `<ol class="tline">` + o.events.map((e) => `<li class="${e.hl ? 'hl' : ''}"><span class="when">${esc(e.when)}</span><b>${esc(e.title)}</b>` +
      (e.text ? `<p>${fmtText(e.text)}</p>` : '') + `</li>`).join('') + `</ol>`;
  };

  /* ---------- Comparison table ---------- */
  /** K.compare(el, { columns: ['', 'A', 'B'], rows: [['Row label', 'A text', 'B text']], rich }) */
  K.compare = function (el, o) {
    const fmtText = o.rich || esc;
    K.block(el, 'tbl-wrap').innerHTML = `<table class="tbl compare"><thead><tr>${o.columns.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>` +
      o.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${fmtText(c)}</td>`)).join('')}</tr>`).join('') + `</tbody></table>`;
  };

  /* ---------- Numeric table ---------- */
  /** K.table(el, { caption, columns: [{ label, align, nowrap }], rows: [{ cells: [...], hl } | { gap: true }] }) -> { update({ rows }) } */
  K.table = function (el, opts) {
    let o = opts;
    const box = K.block(el, 'tbl-wrap');
    const draw = (next) => {
      o = Object.assign({}, o, next);
      const cls = (i) => (o.columns[i].align === 'right' ? 'r' : '') + (o.columns[i].nowrap ? ' nw' : '');
      box.innerHTML = `<table class="tbl">${o.caption ? `<caption class="sr">${esc(o.caption)}</caption>` : ''}<thead><tr>` +
        o.columns.map((c, i) => `<th scope="col" class="${cls(i)}">${esc(c.label)}</th>`).join('') + `</tr></thead><tbody>` +
        o.rows.map((r) => (r.gap ? `<tr class="gap"><td colspan="${o.columns.length}">⋮</td></tr>`
          : `<tr class="${r.hl ? 'hl' : ''}">${r.cells.map((c, i) => `<td class="${cls(i)}">${esc(c)}</td>`).join('')}</tr>`)).join('') +
        `</tbody></table>`;
    };
    draw();
    return { update: draw };
  };

  window.Kit = K;
})();
