/* Site: page templates, routing, search and term tooltips.
   Content lives in data/*.js; the building blocks live in assets/js/kit.js.
   Pages are addressed by the part of the URL after "#", e.g. #/term/ltv. */
(function () {
  'use strict';

  const L = window.LIB, K = window.Kit, esc = K.esc;
  const app = document.getElementById('app');
  const SITE = 'The Spread';

  const TERM = {}, CH = {}, EX = {}, PART = {};
  L.terms.forEach((t) => (TERM[t.id] = t));
  L.chapters.forEach((c) => (CH[c.id] = c));
  L.explainers.forEach((e) => (EX[e.id] = e));
  L.parts.forEach((p) => (PART[p.id] = p));
  const B = L.builder || { needs: [], blueprints: [], risks: [] }, BP = {};
  B.blueprints.forEach((b) => (BP[b.id] = b));

  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9%$€ ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const pad = (n) => String(n).padStart(2, '0');
  const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many || one + 's');

  /* Every name and alias of every written term, so planned topics can link to them */
  const KEY = {};
  L.terms.forEach((t) => [t.term].concat(t.aliases || []).forEach((a) => (KEY[norm(a)] = t.id)));

  /* ---------- Rich text: [[id]] and [[id|label]] links, **bold**, blank line = new paragraph ---------- */
  /* In a sentence a bare [[id]] shows the term's first alias (e.g. "compounding"); lists pass full = true for the title. */
  function termLink(id, labelHtml, full) {
    const t = TERM[id];
    const text = labelHtml || (t ? esc(full ? t.term : (t.aliases && t.aliases[0]) || t.term) : esc(id.replace(/-/g, ' ')));
    if (t) return `<a class="tl" href="#/term/${id}" data-term="${id}">${text}</a>`;
    return `<span class="tl planned" tabindex="0" data-planned="1">${text}</span>`;
  }
  const inline = (s) => esc(s)
    .replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (m, id, label) => termLink(id, label))
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  const rich = (s) => String(s).split(/\n\s*\n/).map((p) => `<p>${inline(p.trim())}</p>`).join('');
  const H = { rich, inline, termLink, esc };

  /* ---------- What is written so far ---------- */
  const termsIn = (chId) => L.terms.filter((t) => t.chapter === chId).sort((a, b) => a.term.localeCompare(b.term));
  const explainersIn = (chId) => L.explainers.filter((e) => e.chapter === chId);
  const readyCount = (chId) => termsIn(chId).length + explainersIn(chId).length;

  function termCard(t) {
    return `<a class="card" href="#/term/${t.id}"><span class="k">Term · ${esc(CH[t.chapter].title)}</span><b>${esc(t.term)}</b><p>${esc(t.short)}</p></a>`;
  }
  function explainerCard(e) {
    return `<a class="card" href="#/explainer/${e.id}"><span class="k">Explainer · ${esc(CH[e.chapter].title)}</span><b>${esc(e.title)}</b><p>${esc(e.short)}</p><span class="foot ready">Open →</span></a>`;
  }

  function mapHtml() {
    return L.parts.map((p) => `<div class="part"><div class="part-head"><span class="k">Part ${p.id}</span><h3>${esc(p.title)}</h3><p>${esc(p.blurb)}</p></div><div class="cards">` +
      L.chapters.filter((c) => c.part === p.id).map((c) => {
        const n = readyCount(c.id);
        const status = n ? 'written' : 'planned';
        return `<a class="card" href="#/chapter/${c.id}"><span class="k">${pad(c.n)} · ${status}</span><b>${esc(c.title)}</b><p>${esc(c.intro)}</p>` +
          `<span class="foot${n ? ' ready' : ''}">${n ? plural(n, 'entry', 'entries') + ' ready' : 'Nothing written yet'}</span></a>`;
      }).join('') + `</div></div>`).join('');
  }

  /* ---------- Pages ---------- */
  const pages = {};

  pages.home = () => {
    const start = ['time-machine', 'run-a-securitisation'].filter((id) => EX[id]).map((id) => explainerCard(EX[id]))
      .concat(['present-value', 'aircraft-abs'].filter((id) => TERM[id]).map((id) => termCard(TERM[id]))).join('') +
      `<a class="card" href="#/builder"><span class="k">Tool · Deal builder</span><b>Build a financing</b><p>Pick what needs financing or an instrument: see the process, the sizing, the risks and the protections to propose.</p><span class="foot ready">Open →</span></a>`;
    const types = [
      ['Term card', 'One term: definition, worked example, small interactive picture.'],
      ['Explainer', 'One big concept, with a model you can move.'],
      ['Journey', 'A process step by step: who does what, which documents.'],
      ['Tool', 'A calculator or simulator on its own page, like the deal builder.'],
      ['Compare', '"X vs Y", side by side.'],
      ['Map', 'One clickable picture of a whole area.'],
    ];
    return {
      title: SITE, nav: 'home',
      html: `<section class="hero">
          <p class="eyebrow">Free · visual · for learners</p>
          <h1>Banking and finance, explained with pictures you can move.</h1>
          <p class="lede">A dictionary of the words, numbers and processes used in banking. Every entry has a plain definition, a worked example with real numbers, and a small interactive picture.</p>
          <div class="meta"><span class="chip">${plural(L.terms.length, 'term')}</span><span class="chip">${plural(L.explainers.length, 'explainer')}</span><span class="chip">${L.chapters.length} chapters</span></div>
        </section>
        <section class="section"><h2>Start here</h2><div class="cards">${start}</div></section>
        <section class="section"><h2>The library</h2>${mapHtml()}</section>
        <section class="section"><h2>Six kinds of pages</h2><div class="types">${types.map((t) => `<div><b>${t[0]}</b><span>${t[1]}</span></div>`).join('')}</div></section>`,
    };
  };

  pages.chapters = () => ({
    title: 'Chapters', nav: 'chapters',
    html: `<h1>Chapters</h1><p class="lede">${L.chapters.length} chapters in five parts, from the basics of money and time to the history of financial crises.</p>
      <div class="section">${mapHtml()}</div>`,
  });

  pages.chapter = (id) => {
    const c = CH[id];
    if (!c) return null;
    const ts = termsIn(id), es = explainersIn(id);
    const idx = L.chapters.indexOf(c), prev = L.chapters[idx - 1], next = L.chapters[idx + 1];
    const covers = c.covers.map((topic) => {
      const tid = KEY[norm(topic)];
      return tid ? `<a class="chip ink" href="#/term/${tid}">${esc(topic)}</a>` : `<span class="chip" title="Planned">${esc(topic)}</span>`;
    }).join('');
    const content = ts.length || es.length
      ? `<div class="cards">${es.map(explainerCard).join('')}${ts.map(termCard).join('')}</div>`
      : `<div class="panel"><p style="margin:0">Nothing is written here yet. This chapter is planned for a later stage.</p></div>`;
    return {
      title: c.title, nav: 'chapters',
      html: `<div class="crumbs"><a href="#/chapters">Chapters</a> / Part ${c.part}: ${esc(PART[c.part].title)}</div>
        <h1>${esc(c.title)}</h1>
        <p class="lede">${esc(c.intro)}</p>
        <div class="meta"><span class="chip">Chapter ${c.n}</span><span class="chip${ts.length + es.length ? ' ink' : ''}">${ts.length + es.length ? 'Written' : 'Planned'}</span><span class="chip">${plural(ts.length + es.length, 'entry', 'entries')} ready</span></div>
        <section class="section"><h2>In this chapter</h2>${content}</section>
        <section class="section"><h2>What it will cover</h2><p class="note" style="margin:0 0 12px">Dark chips are written; click one to open it. Light chips are planned.</p><div class="meta" style="margin:0">${covers}</div></section>
        <section class="section"><h2>Flagship interactive</h2><div class="callout"><span class="k">${es.length ? 'Ready' : 'Planned'}</span>${esc(c.flagship)}${es.length ? `<p><a href="#/explainer/${es[0].id}">Open ${esc(es[0].title)} →</a></p>` : ''}</div></section>
        <nav class="section meta" aria-label="Other chapters">${prev ? `<a class="chip" href="#/chapter/${prev.id}">← ${esc(prev.title)}</a>` : ''}${next ? `<a class="chip" href="#/chapter/${next.id}">${esc(next.title)} →</a>` : ''}</nav>`,
    };
  };

  pages.term = (id) => {
    const t = TERM[id];
    if (!t) return null;
    const c = CH[t.chapter];
    const usedIn = L.explainers.filter((e) => (e.terms || []).includes(id));
    const also = (t.aliases || []).filter((a) => norm(a) !== norm(t.term) && !norm(t.term).includes(norm(a)));
    const ex = t.example || {};
    const D = Object.assign({}, L.depth && L.depth[id], ...['uses', 'lender', 'covenants', 'protections', 'propose', 'investors', 'daily', 'works'].filter((k) => t[k]).map((k) => ({ [k]: t[k] })));
    const spec = t.visual && typeof t.visual === 'object' ? t.visual : null;
    const hasVisual = !!spec || !!L.visuals[t.visual || t.id];
    const vizLabel = spec ? ({ flow: 'Step by step', compare: 'Side by side', timeline: 'Timeline', waterfall: 'Try it: who gets paid' }[spec.kind] || 'Try it') : 'Try it';
    return {
      title: t.term, nav: 'dictionary',
      html: `<div class="crumbs"><a href="#/chapter/${c.id}">${esc(c.title)}</a> / Term</div>
        <div class="layout"><article>
          <h1>${esc(t.term)}</h1>
          <div class="meta"><span class="chip">Term</span><span class="chip">${esc(t.level || 'Beginner')}</span><a class="chip" href="#/chapter/${c.id}">${esc(c.title)}</a></div>
          <p class="def">${inline(t.short)}</p>
          <div class="prose">${rich(t.body || '')}</div>
          ${usesHtml(D)}
          <section class="section"><h2>Worked example</h2>
            ${ex.intro ? `<p class="prose">${inline(ex.intro)}</p>` : ''}
            ${ex.steps ? `<ol class="steps">${ex.steps.map((s) => `<li>${inline(s)}</li>`).join('')}</ol>` : ''}
            ${hasVisual ? `<div class="panel" id="viz"><p class="eyebrow" style="margin-bottom:12px">${vizLabel}</p>${spec && spec.caption ? `<p class="prose" style="margin:-4px 0 12px">${inline(spec.caption)}</p>` : ''}</div>` : ''}
            <p class="note">Teaching example with invented numbers.</p>
          </section>
          ${mathsHtml(t)}
          ${lenderHtml(D)}
          ${proposeHtml(D)}
          ${investorHtml(D)}
          ${dailyHtml(D)}
          ${t.hear && t.hear.length ? `<section class="section"><h2>How you'll hear it</h2>${t.hear.map((q) => `<p class="quote">${inline(q)}</p>`).join('')}</section>` : ''}
          ${t.mixup ? `<section class="section"><h2>Common mix-up</h2><div class="callout"><span class="k">Not to be confused with</span><b>${esc(t.mixup.title)}</b><p>${inline(t.mixup.text)}</p></div></section>` : ''}
          ${t.deeper ? `<section class="section"><h2>Go deeper</h2><details class="deeper"><summary>Show more detail</summary><div class="prose">${rich(t.deeper)}</div></details></section>` : ''}
        </article>
        <aside class="aside">
          <div class="block"><h3>Chapter</h3><p><a href="#/chapter/${c.id}">${pad(c.n)} · ${esc(c.title)}</a></p></div>
          ${also.length ? `<div class="block"><h3>Also written</h3><p>${also.map(esc).join(', ')}</p></div>` : ''}
          ${t.related && t.related.length ? `<div class="block"><h3>Related terms</h3><ul>${t.related.map((r) => `<li>${termLink(r, null, true)}</li>`).join('')}</ul></div>` : ''}
          ${usedIn.length ? `<div class="block"><h3>Explained in</h3><ul>${usedIn.map((e) => `<li><a href="#/explainer/${e.id}">${esc(e.title)}</a></li>`).join('')}</ul></div>` : ''}
          <div class="block"><p class="note" style="margin:0">Educational, not investment advice.</p></div>
        </aside></div>`,
      after() {
        const box = document.getElementById('viz');
        if (spec) renderSpec(box, spec);
        else if (hasVisual) L.visuals[t.visual || t.id](box, K, H);
      },
    };
  };

  /* ---------- Depth sections from LIB.depth[id] (or the term itself) ----------
     uses: [text]; lender: [text]; covenants: [[name, what it tests, typical level]]; protections: [[name, how it works]];
     investors: { who, lookFor: [text], show: [text] }; daily: [text]; works: [text] */
  const list = (items) => `<ul>${items.map((x) => `<li>${inline(x)}</li>`).join('')}</ul>`;
  /* A table that turns into labelled cards on phones: heads = column titles, rows = arrays of cell HTML (first cell shown bold) */
  const stackTable = (heads, rows) => `<div class="tbl-wrap"><table class="tbl stack"><thead><tr>${heads.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>` +
    rows.map((r) => `<tr>${r.map((c, i) => `<td data-label="${esc(heads[i])}">${i ? c : `<b>${c}</b>`}</td>`).join('')}</tr>`).join('') + `</tbody></table></div>`;
  function usesHtml(D) {
    return D.uses && D.uses.length ? `<section class="section"><h2>Why it's used</h2><div class="prose">${list(D.uses)}</div></section>` : '';
  }
  function lenderHtml(D) {
    if (!D.lender && !D.covenants && !D.protections) return '';
    let h = `<section class="section lens"><h2>The lender's view</h2>`;
    if (D.lender) h += `<h3>What lenders look for</h3><div class="prose">${list(D.lender)}</div>`;
    if (D.covenants) h += `<h3>Typical covenants</h3>` + stackTable(['Covenant', 'What it tests', 'Typical level'], D.covenants.map((r) => [esc(r[0]), inline(r[1]), inline(r[2] || '')])) + `<p class="note">Typical levels are illustrative; every deal is negotiated.</p>`;
    if (D.protections) h += `<h3>Typical protections</h3>` + stackTable(['Protection', 'How it works'], D.protections.map((r) => [esc(r[0]), inline(r[1])]));
    return h + `</section>`;
  }
  /* propose: { when: text, pushback: [[what the borrower asks for, a typical answer]] } */
  function proposeHtml(D) {
    const P = D.propose;
    if (!P) return '';
    return `<section class="section lens"><h2>Proposing it</h2>` +
      (P.when ? `<h3>When a banker proposes it</h3><div class="prose"><p>${inline(P.when)}</p></div>` : '') +
      (P.pushback ? `<h3>What the borrower will push back on</h3>` + stackTable(['The borrower asks for', 'A typical answer'], P.pushback.map((r) => [inline(r[0]), inline(r[1])])) + `<p class="note">Typical market positions, simplified; every deal is negotiated.</p>` : '') +
      `</section>`;
  }
  function investorHtml(D) {
    const I = D.investors;
    if (!I) return '';
    return `<section class="section lens"><h2>The investor's view</h2>` +
      (I.who ? `<h3>Who buys it</h3><div class="prose"><p>${inline(I.who)}</p></div>` : '') +
      (I.lookFor ? `<h3>What they look for</h3><div class="prose">${list(I.lookFor)}</div>` : '') +
      (I.show ? `<h3>What to model and show them</h3><div class="prose">${list(I.show)}</div>` : '') + `</section>`;
  }
  function dailyHtml(D) {
    if (!D.daily && !D.works) return '';
    return `<section class="section lens"><h2>Day to day</h2>` +
      (D.daily ? `<h3>What fills the day</h3><div class="prose">${list(D.daily)}</div>` : '') +
      (D.works ? `<h3>Works most closely with</h3><div class="prose">${list(D.works)}</div>` : '') + `</section>`;
  }

  /* ---------- "The maths" boxes: t.maths or LIB.maths[id] = [{ title, expr, where: [[symbol, meaning]], note }] ---------- */
  function mathsHtml(t) {
    const list = t.maths || (L.maths && L.maths[t.id]);
    if (!list || !list.length) return '';
    return `<section class="section"><h2>The maths</h2><div class="maths">` + list.map((f) =>
      `<div class="formula">${f.title ? `<div class="t">${esc(f.title)}</div>` : ''}<div class="expr">${esc(f.expr)}</div>` +
      (f.where && f.where.length ? `<dl>${f.where.map(([k, d]) => `<dt>${esc(k)}</dt><dd>${inline(d)}</dd>`).join('')}</dl>` : '') +
      (f.note ? `<p class="fn">${inline(f.note)}</p>` : '') + `</div>`).join('') + `</div></section>`;
  }

  /* ---------- Pictures described as data inside a term (visual: { kind, ... }) ----------
     kind 'calc':     inputs (sliders) + draw(v, F) returning { stats, split, line, bars, note }
     kind 'flow':     steps [{ title, text, who, docs, time }]
     kind 'compare':  columns, rows
     kind 'timeline': events [{ when, title, text, hl }] */
  function unitFormat(i) {
    if (i.fmt) return i.fmt;
    const F = K.fmt, dp = i.dp;
    return {
      money: (x) => F.money(x), short: (x) => F.short(x), pct: (x) => x.toFixed(dp ?? 1) + '%', bp: (x) => x + ' bp',
      years: (x) => x + (x === 1 ? ' year' : ' years'), x: (x) => x.toFixed(dp ?? 1) + 'x', num: (x) => F.num(x, dp ?? 0),
      m: (x) => '$' + F.num(x, dp ?? 0) + 'm', months: (x) => x + (x === 1 ? ' month' : ' months'), days: (x) => x + (x === 1 ? ' day' : ' days'),
    }[i.unit || 'num'];
  }
  function renderSpec(el, s) {
    if (s.kind === 'flow') return K.flow(el, { steps: s.steps, rich: rich });
    if (s.kind === 'compare') return K.compare(el, { columns: s.columns, rows: s.rows, rich: inline });
    if (s.kind === 'timeline') return K.timeline(el, { events: s.events, rich: inline });
    if (s.kind === 'waterfall') {
      const c = K.controls(el);
      const wf = K.waterfall(el, { cash: s.input.value, tranches: s.tranches, leftLabel: s.leftLabel, format: s.format });
      K.slider(c, { label: s.input.label, min: s.input.min, max: s.input.max, step: s.input.step || 1, value: s.input.value, format: unitFormat(s.input), onInput: (x) => wf.update(x) });
      return wf;
    }
    if (s.kind !== 'calc') return;
    const v = {};
    s.inputs.forEach((i) => (v[i.id] = i.value));
    const c = K.controls(el);
    s.inputs.forEach((i) => K.slider(c, { label: i.label, min: i.min, max: i.max, step: i.step || 1, value: i.value, format: unitFormat(i), onInput: (x) => { v[i.id] = x; draw(); } }));
    const first = s.draw(v, K.fmt);
    const stats = K.stats(el, first.stats || []);
    const split = first.split ? K.split(el, first.split) : null;
    const splits = (first.splits || []).map((sp) => {
      const title = K.block(el, 'note mono');
      title.textContent = sp.title || '';
      const w = K.split(el, sp);
      return { update: (x) => { title.textContent = x.title || ''; w.update(x); } };
    });
    const line = first.line ? K.line(K.block(el), first.line) : null;
    const bars = first.bars ? K.bars(K.block(el), first.bars) : null;
    const note = first.note !== undefined ? K.block(el, 'note mono') : null;
    function draw() {
      const o = s.draw(v, K.fmt);
      stats.update(o.stats || []);
      if (split) split.update(o.split);
      splits.forEach((w, i) => w.update(o.splits[i]));
      if (line) line.update(o.line);
      if (bars) bars.update(o.bars);
      if (note) note.textContent = o.note || '';
    }
    if (note) note.textContent = first.note || '';
  }

  pages.explainer = (id) => {
    const e = EX[id];
    if (!e) return null;
    const c = CH[e.chapter];
    const terms = (e.terms || []).filter((x) => TERM[x]);
    return {
      title: e.title, nav: 'chapters',
      html: `<div class="crumbs"><a href="#/chapter/${c.id}">${esc(c.title)}</a> / Explainer</div>
        <h1 style="max-width:22ch">${esc(e.title)}</h1>
        <p class="lede">${inline(e.lede)}</p>
        <div class="meta"><span class="chip">Explainer</span><a class="chip" href="#/chapter/${c.id}">${esc(c.title)}</a><span class="chip">Teaching model</span></div>
        <div id="ex-body"></div>
        ${terms.length ? `<section class="section"><h2>Terms on this page</h2><div class="cards">${terms.map((x) => termCard(TERM[x])).join('')}</div></section>` : ''}
        <p class="note section">${esc(e.note || 'Teaching model with invented numbers.')} Educational, not investment advice.</p>`,
      after() { e.render(document.getElementById('ex-body'), K, H); },
    };
  };

  pages.dictionary = () => {
    const sorted = L.terms.slice().sort((a, b) => norm(a.term).localeCompare(norm(b.term)));
    const chs = L.chapters.filter((c) => termsIn(c.id).length);
    const planned = L.chapters.reduce((n, c) => n + c.covers.filter((x) => !KEY[norm(x)]).length, 0);
    return {
      title: 'Dictionary', nav: 'dictionary',
      html: `<h1>Dictionary</h1>
        <p class="lede">Every term written so far, from A to Z. Anywhere in the library, hover over an underlined term to see its definition.</p>
        <div class="dict-tools"><label class="sr" for="dict-q">Filter terms</label><input id="dict-q" type="search" placeholder="Filter terms" autocomplete="off">
          <button class="btn" data-ch="" aria-pressed="true">All</button>${chs.map((c) => `<button class="btn" data-ch="${c.id}" aria-pressed="false">${esc(c.title)}</button>`).join('')}</div>
        <div id="dict-list"></div>
        <p class="note section">${plural(L.terms.length, 'term')} written. About ${planned} more topics are planned across the ${L.chapters.length} chapters.</p>`,
      after() {
        let q = '', ch = '';
        const list = document.getElementById('dict-list');
        const draw = () => {
          const nq = norm(q);
          const hits = sorted.filter((t) => (!ch || t.chapter === ch) &&
            (!nq || [t.term].concat(t.aliases || []).some((a) => norm(a).includes(nq)) || norm(t.short).includes(nq)));
          if (!hits.length) { list.innerHTML = `<p class="note">No term matches "${esc(q)}" yet.</p>`; return; }
          const groups = {};
          hits.forEach((t) => { const l = (norm(t.term).match(/[a-z0-9]/) || ['#'])[0].toUpperCase(); (groups[l] = groups[l] || []).push(t); });
          list.innerHTML = Object.keys(groups).sort().map((l) => `<h2 class="letter">${l}</h2><ul class="dict-list">` +
            groups[l].map((t) => `<li><a href="#/term/${t.id}">${esc(t.term)}</a><span>${esc(t.short)}</span></li>`).join('') + `</ul>`).join('');
        };
        document.getElementById('dict-q').addEventListener('input', (e) => { q = e.target.value; draw(); });
        app.querySelectorAll('.dict-tools .btn').forEach((b) => b.addEventListener('click', () => {
          ch = b.dataset.ch;
          app.querySelectorAll('.dict-tools .btn').forEach((x) => x.setAttribute('aria-pressed', x === b));
          draw();
        }));
        draw();
      },
    };
  };

  pages.about = () => ({
    title: 'About', nav: 'about',
    html: `<h1>About this library</h1>
      <p class="lede">A free, visual dictionary of banking and finance for learners: students first, and anyone curious.</p>
      <div class="prose section">
        <h2>What it is</h2>
        <p>Every entry explains one word, number or process the way a patient colleague would: a plain definition, a worked example with real numbers, and a small picture you can move to see what changes.</p>
        <h2 style="margin-top:32px">What it isn't</h2>
        <p>It is a reference, not a forum. There is no talk of pay, bank rankings, interview tips or gossip. It does not give investment advice.</p>
        <h2 style="margin-top:32px">How a page works</h2>
        <ul>
          <li><b>Term cards</b> explain one term: definition, worked example, how you'll hear it, the common mix-up, and a "go deeper" section.</li>
          <li><b>Explainers</b> take one big idea and build a small model around it, with dials you can move.</li>
          <li><b>Underlined terms</b> link to their own card. Hover over one to see its definition. Dotted ones aren't written yet.</li>
        </ul>
        <h2 style="margin-top:32px">House rules</h2>
        <ul>
          <li>All companies, deals and numbers are invented for teaching. Any resemblance to a real deal is accidental.</li>
          <li>Models are simplified on purpose and say so. Real transactions have more moving parts.</li>
          <li>Everything is written from scratch, in plain English. Public data is cited.</li>
          <li>Nothing here is investment, legal or tax advice.</li>
        </ul>
        <h2 style="margin-top:32px">Status</h2>
        <p>The Spread is new and still growing: entries and tools are added and re-checked regularly.</p>
      </div>`,
  });

  pages.kit = () => ({
    title: 'Widget kit', nav: '',
    html: `<h1>Widget kit</h1>
      <p class="lede">The building blocks every page is made from, shown with sample content. This page is for building the library; readers won't need it.</p>
      ${[
        ['k-slider', 'Sliders and stat boxes', 'Controls sit in a grey panel. The key number on a page is red; everything else is ink.'],
        ['k-split', 'Split bar', 'One amount cut into parts, with values in the legend.'],
        ['k-line', 'Line chart', 'Hover or tap for exact values. Red is the line to watch; grey dashed lines are context. "Show the numbers" opens the data as a table.'],
        ['k-bars', 'Bar chart', 'Bars can be stacked from parts. Hover or tap a bar for its values.'],
        ['k-flow', 'Journey', 'A process step by step. Click a step, or use the arrow keys.'],
        ['k-wf', 'Payment waterfall', 'Cash pays the classes in order, top first. Move the slider to see who runs short.'],
        ['k-tl', 'Timeline', 'Dated events. The red dot marks the key moment.'],
        ['k-cmp', 'Comparison table', '"X vs Y" side by side.'],
        ['k-callouts', 'Callouts', 'The fixed parts of a term card.'],
      ].map(([id, h, n]) => `<section class="kit-item"><h2>${h}</h2><p class="note">${n}</p><div id="${id}"></div></section>`).join('')}`,
    after() {
      const F = K.fmt, $ = (id) => document.getElementById(id);

      const c = K.controls($('k-slider'));
      const st = K.stats($('k-slider'));
      let a = 50, b = 3;
      const drawStats = () => st.update([{ label: 'Key number', value: F.pct(a / 100, 0), key: true }, { label: 'Supporting number', value: F.money(a * b * 1000) }, { label: 'Negative number', value: F.money(-a * 100), note: 'minus sign, never red' }]);
      K.slider(c, { label: 'First slider', min: 0, max: 100, value: a, format: (v) => v + '%', onInput: (v) => { a = v; drawStats(); } });
      K.slider(c, { label: 'Second slider', min: 1, max: 10, value: b, format: (v) => v + ' years', onInput: (v) => { b = v; drawStats(); } });
      drawStats();

      K.split($('k-split'), { parts: [{ label: 'Senior notes', value: 65, tone: 'ink' }, { label: 'Junior notes', value: 15, tone: 'grey' }, { label: 'Equity', value: 20, tone: 'fill' }], format: (v) => v + '%' });

      const pts = (f) => Array.from({ length: 11 }, (_, i) => [i, f(i)]);
      K.line($('k-line'), {
        height: 280,
        x: { format: (v) => 'Y' + v, tipFormat: (v) => 'Year ' + v, label: 'Year' },
        y: { format: (v) => v + '%' }, tipFormat: (v) => v.toFixed(1) + '%',
        series: [
          { name: 'Series to watch', label: 'To watch', points: pts((i) => 40 + i * 3.2), tone: 'red' },
          { name: 'Main series', label: 'Main', points: pts((i) => 30 + i * 2), tone: 'ink' },
          { name: 'Context', points: pts((i) => 25 + i * 1.2), tone: 'grey', dash: true },
        ],
        hLines: [{ y: 60, label: 'A limit or target' }],
      });

      K.bars($('k-bars'), {
        height: 240, y: { format: (v) => F.short(v) }, tipFormat: (v) => F.money(v),
        bars: ['2022', '2023', '2024', '2025', '2026'].map((yr, i) => ({ label: yr, parts: [{ name: 'Base', value: 1000 + i * 150, tone: 'ink' }, { name: 'Highlighted part', value: 200 + i * 120, tone: 'red' }] })),
      });

      K.flow($('k-flow'), {
        rich: H.rich,
        steps: [
          { title: 'Request', text: 'A company asks the Bank for a five-year [[term-loan|term loan]].', who: 'The company; the Bank\'s relationship banker', docs: 'Financial statements, business plan' },
          { title: 'Analysis and approval', text: 'The Bank studies whether the company can repay, and decides whether to lend, how much, and on what terms.', who: 'Credit analyst, credit committee', docs: 'Credit memo' },
          { title: 'Term sheet', text: 'The main terms (amount, [[margin]], fees, [[covenant|covenants]]) are agreed in a few pages.', who: 'The Bank and the company', docs: 'Term sheet' },
          { title: 'Documentation', text: 'Lawyers turn the term sheet into the full loan agreement.', who: 'Lawyers for both sides', docs: 'Facility agreement, security documents' },
          { title: 'Signing', text: 'The agreement is signed. The company delivers the documents and confirmations the lenders asked for.', who: 'Both sides', docs: '[[conditions-precedent|Conditions precedent]] checklist' },
          { title: 'Drawdown', text: 'The money is paid to the company.', who: 'The Bank, the company', docs: 'Drawdown request' },
          { title: 'Life of the loan', text: '[[interest|Interest]] is paid each period, covenants are tested, and the loan is repaid on schedule.', who: 'The Bank, the company', docs: 'Compliance certificates', time: 'Five years' },
        ],
      });

      const wfBox = $('k-wf');
      const wc = K.controls(wfBox);
      const wf = K.waterfall(wfBox, { cash: 8.5e6, leftLabel: 'left over for the equity holder', tranches: [{ name: 'Class A notes', due: 6e6 }, { name: 'Class B notes', due: 2e6 }, { name: 'Class C notes', due: 1.5e6 }] });
      K.slider(wc, { label: 'Cash collected this period', min: 0, max: 12e6, step: 0.25e6, value: 8.5e6, format: (v) => F.short(v, 2), onInput: (v) => wf.update(v) });

      K.timeline($('k-tl'), {
        rich: H.inline,
        events: [
          { when: 'Week 0', title: 'Kick-off', text: 'The company hires the banks and everyone agrees the timetable.' },
          { when: 'Weeks 1–4', title: 'Documents and rating', text: 'Lawyers draft the documents; a rating agency reviews the deal.' },
          { when: 'Week 5', title: 'Investor meetings', text: 'The company presents to investors.' },
          { when: 'Week 6', title: 'Pricing', text: 'Orders are collected and the price is set.', hl: true },
          { when: 'Week 7', title: 'Closing', text: 'Investors pay, and the company receives the money.' },
        ],
      });

      K.compare($('k-cmp'), {
        rich: H.inline,
        columns: ['', 'Loan', 'Bond'],
        rows: [
          ['Who lends', 'One bank, or a small group of banks', 'Many investors who buy pieces of it'],
          ['Main document', 'Loan (facility) agreement', 'Bond terms, usually with a prospectus'],
          ['Interest', 'Usually floating: a benchmark plus a [[margin]]', 'Often fixed'],
          ['Can it change hands?', 'Possible, but less common', 'Bought and sold between investors'],
          ['Information made public', 'Usually private', 'Often public'],
        ],
      });

      $('k-callouts').innerHTML = `<p class="quote">"How you'll hear it": a phrase as people actually say it.</p>
        <div class="callout"><span class="k">Not to be confused with</span><b>Common mix-up</b><p>Two terms people often confuse, and the one-line difference.</p></div>
        <details class="deeper gap-top"><summary>Go deeper</summary><div class="prose"><p>The extra detail, for readers who want the maths or the market practice.</p></div></details>
        <p class="note">Planned terms show like this: ${termLink('example-term', 'a term not written yet')}. Written terms show like this: ${termLink('ltv')}.</p>`;
    },
  });

  /* ---------- Deal builder: needs, blueprints and the protection finder (data/builder.js) ---------- */
  function blueprintCard(b, why) {
    return `<a class="card" href="#/builder/${b.id}"><span class="k">Blueprint · ${esc(b.family)}</span><b>${esc(b.name)}</b><p>${inline(why || b.short)}</p><span class="foot ready">Open the blueprint →</span></a>`;
  }
  function optionCard(id, why) {
    if (BP[id]) return blueprintCard(BP[id], why);
    const t = TERM[id];
    return t ? `<a class="card" href="#/term/${t.id}"><span class="k">Term · ${esc(CH[t.chapter].title)}</span><b>${esc(t.term)}</b><p>${inline(why || t.short)}</p><span class="foot ready">Read the term →</span></a>` : '';
  }
  const pick = (attr, x) => `<button type="button" class="pick" data-${attr}="${x.id}" aria-pressed="false"><b>${esc(x.title)}</b><span>${esc(x.text)}</span></button>`;

  pages.builder = () => ({
    title: 'Deal builder', nav: 'builder',
    html: `<h1>Deal builder</h1>
      <p class="lede">Start from what needs financing, or from an instrument. Each blueprint shows the steps of the process, how big the financing can be, the key risks, and the covenants and protections a banker can propose.</p>
      <div class="meta"><span class="chip">${plural(B.blueprints.length, 'blueprint')}</span><span class="chip">${plural(B.needs.length, 'financing need')}</span><span class="chip">${plural(B.risks.length, 'risk')}</span><span class="chip">Teaching models</span></div>
      <section class="section"><h2>1. What needs financing?</h2><div class="picks" id="needs">${B.needs.map((n) => pick('need', n)).join('')}</div><div id="need-out" aria-live="polite"></div></section>
      <section class="section"><h2>2. Or start from an instrument</h2><div class="cards">${B.blueprints.map((b) => blueprintCard(b)).join('')}</div></section>
      <section class="section"><h2>3. What are you worried about?</h2><p class="prose" style="margin-top:0">Pick a risk to see the protections a banker can propose against it.</p><div class="picks" id="risks">${B.risks.map((r) => pick('risk', r)).join('')}</div><div id="risk-out" aria-live="polite"></div></section>
      <p class="note section">Teaching models with invented numbers; levels describe general market practice and every deal is negotiated. Educational, not investment advice.</p>`,
    after() {
      const wire = (boxId, attr, list, outId, render) => {
        const box = document.getElementById(boxId), out = document.getElementById(outId);
        const show = (id) => {
          box.querySelectorAll('.pick').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[attr] === id)));
          out.innerHTML = render(list.find((x) => x.id === id));
        };
        box.addEventListener('click', (e) => { const b = e.target.closest('.pick'); if (b) show(b.dataset[attr]); });
        show(list[0].id);
      };
      wire('needs', 'need', B.needs, 'need-out', (n) => `<h3 class="pick-h">Options for “${esc(n.title.toLowerCase())}”</h3><div class="cards">${n.options.map(([id, why]) => optionCard(id, why)).join('')}</div>`);
      wire('risks', 'risk', B.risks, 'risk-out', (r) => `<h3 class="pick-h">Protections against “${esc(r.title.toLowerCase())}”</h3>` + stackTable(['Protection', 'How it helps'], r.protections.map(([id, how]) => [termLink(id, null, true), inline(how)])));
    },
  });

  pages.blueprint = (id) => {
    const b = BP[id];
    if (!b) return null;
    const main = TERM[b.term];
    const others = B.blueprints.filter((x) => x.id !== id).sort((x, y) => (y.family === b.family) - (x.family === b.family)).slice(0, 3);
    return {
      title: b.name, nav: 'builder',
      html: `<div class="crumbs"><a href="#/builder">Deal builder</a> / Blueprint</div>
        <h1 style="max-width:24ch">${esc(b.name)}</h1>
        <div class="meta"><span class="chip">Blueprint</span><span class="chip">${esc(b.family)}</span>${main ? `<a class="chip ink" href="#/term/${main.id}">Term card: ${esc(main.term)}</a>` : ''}<span class="chip">Teaching model</span></div>
        <p class="def">${inline(b.short)}</p>
        <p class="prose" style="margin-top:-8px"><b>Who borrows:</b> ${inline(b.borrower)}</p>
        <div class="glance">${b.glance.map(([k, v]) => `<div><span class="k">${esc(k)}</span><span>${inline(v)}</span></div>`).join('')}</div>
        <section class="section"><h2>1. The process, step by step</h2><div class="panel" id="bp-steps"></div></section>
        <section class="section"><h2>2. How big can it be?</h2><div class="prose"><p>${inline(b.sizing.intro)}</p></div><div class="panel" id="bp-size">${b.sizing.caption ? `<p class="note mono" style="margin:0 0 12px">${inline(b.sizing.caption)}</p>` : ''}</div><p class="note">Teaching example with invented numbers.</p></section>
        <section class="section"><h2>3. Key risks and the protections to propose</h2>${stackTable(['Risk', 'What can go wrong', 'Protections to propose'], b.risks.map((r) => [esc(r[0]), inline(r[1]), inline(r[2])]))}</section>
        <section class="section"><h2>4. The covenant and protection package</h2>${stackTable(['Covenant or protection', 'Typical level'], b.package.map((r) => [inline(r[0]), inline(r[1])]))}<p class="note">Typical levels are illustrative; every deal is negotiated. Each linked item has its own page with a "Proposing it" section.</p></section>
        <section class="section lens"><h2>5. What lenders and investors look for</h2><div class="prose">${list(b.lookFor)}</div><h3>What to model and show them</h3><div class="prose">${list(b.show)}</div></section>
        <section class="section"><h2>Key words</h2><div class="meta">${b.keywords.filter((k) => TERM[k]).map((k) => `<a class="chip ink" href="#/term/${k}">${esc(TERM[k].term)}</a>`).join('')}</div></section>
        <section class="section"><h2>Other blueprints</h2><div class="cards">${others.map((x) => blueprintCard(x)).join('')}</div></section>
        <p class="note section">Teaching model with invented numbers; it simplifies real transactions. Educational, not investment advice.</p>`,
      after() {
        K.flow(document.getElementById('bp-steps'), { steps: b.steps, rich: rich });
        renderSpec(document.getElementById('bp-size'), Object.assign({ kind: 'calc' }, b.sizing));
      },
    };
  };

  pages.notFound = () => ({
    title: 'Not found', nav: '',
    html: `<h1>Page not found</h1><p class="lede">That page doesn't exist (yet). Try the <a href="#/dictionary">dictionary</a> or the <a href="#/chapters">chapters</a>.</p>`,
  });

  /* ---------- Router ---------- */
  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    const [kind, id] = parts;
    let page;
    if (!kind) page = pages.home();
    else if (kind === 'chapters') page = pages.chapters();
    else if (kind === 'chapter') page = pages.chapter(id);
    else if (kind === 'term') page = pages.term(id);
    else if (kind === 'explainer') page = pages.explainer(id);
    else if (kind === 'dictionary') page = pages.dictionary();
    else if (kind === 'about') page = pages.about();
    else if (kind === 'builder') page = id ? pages.blueprint(id) : pages.builder();
    else if (kind === 'kit') page = pages.kit();
    if (!page) page = pages.notFound();

    hideTip();
    app.innerHTML = page.html;
    document.title = page.title === SITE ? SITE : page.title + ' · ' + SITE;
    document.querySelectorAll('.nav a').forEach((a) => {
      if (a.dataset.nav === page.nav) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (page.after) page.after();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  /* ---------- Search ---------- */
  const q = document.getElementById('q');
  const results = document.getElementById('q-results');
  const INDEX = [];
  L.terms.forEach((t) => INDEX.push({ type: 'Term', rank: 0, title: t.term, sub: t.short, href: '#/term/' + t.id, keys: [t.term].concat(t.aliases || []).map(norm), text: norm(t.short) }));
  L.explainers.forEach((e) => INDEX.push({ type: 'Explainer', rank: 1, title: e.title, sub: e.short, href: '#/explainer/' + e.id, keys: [norm(e.title)], text: norm([e.short, e.lede].concat(e.terms || []).join(' ')) }));
  B.blueprints.forEach((b) => INDEX.push({ type: 'Blueprint', rank: 1, title: b.name, sub: b.short, href: '#/builder/' + b.id, keys: [norm(b.name)], text: norm(b.short + ' ' + b.family) }));
  L.chapters.forEach((c) => INDEX.push({ type: 'Chapter', rank: 2, title: c.title, sub: c.intro, href: '#/chapter/' + c.id, keys: [norm(c.title)], text: norm(c.covers.join(' ') + ' ' + c.intro) }));
  const seen = new Set(INDEX.flatMap((i) => i.keys));
  L.chapters.forEach((c) => c.covers.forEach((topic) => {
    const k = norm(topic);
    if (seen.has(k)) return;
    seen.add(k);
    INDEX.push({ type: 'Planned', rank: 3, title: cap(topic), sub: 'Coming in ' + c.title, href: '#/chapter/' + c.id, keys: [k], text: '' });
  }));

  function score(item, nq) {
    let s = 0;
    item.keys.forEach((k) => {
      if (k === nq) s = Math.max(s, 100);
      else if (k.startsWith(nq)) s = Math.max(s, 80);
      else if (k.split(' ').some((w) => w.startsWith(nq))) s = Math.max(s, 65);
      else if (k.includes(nq)) s = Math.max(s, 50);
    });
    if (!s && nq.length > 2 && item.text.includes(nq)) s = 20;
    if (s >= 50 && item.keys[0].startsWith(nq)) s += 5; // break ties in favour of a matching title
    if (s && item.type === 'Planned') s -= 15;
    return s;
  }

  let hits = [], sel = 0;
  function openResults(open) {
    results.hidden = !open;
    q.setAttribute('aria-expanded', String(open));
  }
  function search() {
    const nq = norm(q.value);
    if (!nq) { openResults(false); return; }
    hits = INDEX.map((it) => ({ it, s: score(it, nq) })).filter((h) => h.s > 0)
      .sort((a, b) => b.s - a.s || a.it.rank - b.it.rank || a.it.title.localeCompare(b.it.title)).slice(0, 8).map((h) => h.it);
    sel = 0;
    results.innerHTML = hits.length
      ? hits.map((h, i) => `<a class="sr-item" id="sr-${i}" role="option" href="${h.href}" aria-selected="${i === sel}"><span class="sr-type">${h.type}</span><b>${esc(h.title)}</b><span>${esc(h.sub.length > 96 ? h.sub.slice(0, 93) + '…' : h.sub)}</span></a>`).join('')
      : `<div class="sr-empty">Nothing found for "${esc(q.value)}" yet.</div>`;
    q.setAttribute('aria-activedescendant', hits.length ? 'sr-0' : '');
    openResults(true);
  }
  function select(i) {
    if (!hits.length) return;
    sel = (i + hits.length) % hits.length;
    results.querySelectorAll('.sr-item').forEach((a, j) => a.setAttribute('aria-selected', String(j === sel)));
    q.setAttribute('aria-activedescendant', 'sr-' + sel);
    const el = document.getElementById('sr-' + sel);
    if (el) el.scrollIntoView({ block: 'nearest' });
  }
  function closeSearch() { openResults(false); q.value = ''; q.blur(); }
  q.addEventListener('input', search);
  q.addEventListener('focus', () => { if (q.value) search(); });
  q.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); select(sel + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); select(sel - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); if (hits[sel]) { location.hash = hits[sel].href; closeSearch(); } }
    else if (e.key === 'Escape') { closeSearch(); }
  });
  results.addEventListener('click', (e) => { if (e.target.closest('.sr-item')) closeSearch(); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.search')) openResults(false); });
  document.addEventListener('keydown', (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) { e.preventDefault(); q.focus(); }
  });

  /* ---------- Term tooltips ---------- */
  const tip = document.getElementById('tip');
  function hideTip() { tip.hidden = true; }
  function showTip(el) {
    const t = TERM[el.dataset.term];
    if (t) tip.innerHTML = `<b>${esc(t.term)}</b>${esc(t.short)}<span class="k">Click to open</span>`;
    else if (el.dataset.planned) tip.innerHTML = `<b>${el.innerHTML}</b>Not written yet. This term is planned for a later stage.`;
    else return;
    tip.hidden = false;
    const r = el.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
    const vw = document.documentElement.clientWidth;
    const left = Math.max(12, Math.min(r.left, vw - tw - 12)) + window.scrollX;
    const below = r.bottom + th + 16 <= window.innerHeight;
    tip.style.left = left + 'px';
    tip.style.top = (below ? r.bottom + 8 : r.top - th - 8) + window.scrollY + 'px';
  }
  document.addEventListener('mouseover', (e) => { const el = e.target.closest && e.target.closest('.tl'); if (el) showTip(el); });
  document.addEventListener('mouseout', (e) => { const el = e.target.closest && e.target.closest('.tl'); if (el && !el.contains(e.relatedTarget)) hideTip(); });
  document.addEventListener('focusin', (e) => { const el = e.target.closest && e.target.closest('.tl'); if (el) showTip(el); });
  document.addEventListener('focusout', (e) => { if (e.target.closest && e.target.closest('.tl')) hideTip(); });
  window.addEventListener('scroll', hideTip, { passive: true });

  /* ---------- Maintenance check (run LIB_CHECK() in the browser console) ----------
     Opens every term page (or only those in the given chapter ids), and reports errors,
     duplicate ids, unknown chapters and what each picture drew. */
  window.LIB_CHECK = async function (chapters) {
    const errs = [], onErr = (e) => errs.push(e.message);
    window.addEventListener('error', onErr);
    const out = {};
    for (const t of L.terms.filter((x) => !chapters || chapters.includes(x.chapter))) {
      location.hash = '#/term/' + t.id;
      await new Promise((r) => setTimeout(r, 150));
      const v = document.getElementById('viz');
      out[t.id] = v ? [v.querySelectorAll('svg path, svg rect').length + ' marks', [...v.querySelectorAll('.stat b')].map((b) => b.textContent).join(', '),
        v.querySelectorAll('.split, .wf-row, .flow button, .tbl, .tline li').length + ' parts', (v.querySelector('.note.mono') || {}).textContent || ''].join(' | ') : 'NO PICTURE';
    }
    window.removeEventListener('error', onErr);
    const ids = L.terms.map((x) => x.id);
    return {
      count: ids.length, errs,
      duplicates: ids.filter((x, i) => ids.indexOf(x) !== i),
      unknownChapter: L.terms.filter((x) => !CH[x.chapter]).map((x) => x.id),
      out,
    };
  };

  route();
})();
