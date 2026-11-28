// How Indonesia Stacks Up — the site's own code.
// Loads the figures defensively: the full set from data.js, and if that
// file cannot be loaded, a small built-in set from fallback.js, with a
// notice on screen. No network requests: everything is a local file.
// Routes (hash): #/ scoreboard, #/indicator/<id> one indicator,
// #/head-to-head the comparison tool, #/table the data table,
// #/sources sources & method.

let DATA = null;
let usedFallback = false;
try {
  DATA = await import('./data.js');
} catch (e) {
  try {
    DATA = await import('./fallback.js');
    usedFallback = true;
  } catch (e2) {
    document.getElementById('fallback-note').hidden = false;
    document.getElementById('fallback-note').textContent =
      'The figures could not be loaded. Please reload the page.';
    throw e2;
  }
}

const { YEARS, COUNTRY, PEERS, INDICATORS, PEER_VALUES, BENCHMARK_META, SOURCES_NOTE } = DATA;
const byId = Object.fromEntries(INDICATORS.map((d) => [d.id, d]));
const BENCHMARKS = INDICATORS.filter((d) => d.benchmark);
const OTHERS = INDICATORS.filter((d) => !d.benchmark);

if (usedFallback) {
  document.getElementById('fallback-note').hidden = false;
}

// ---------- formatting ----------
function fmt(ind, v) {
  if (v === null || v === undefined || Number.isNaN(v)) return '—';
  if (ind.format === 'int') return Math.round(v).toLocaleString('en-US');
  if (ind.format === 'one') return v.toFixed(1);
  return v.toFixed(2);
}
function fmtNum(v, decimals) {
  return Number(v).toLocaleString('en-US', {
    minimumFractionDigits: decimals, maximumFractionDigits: decimals,
  });
}
function signed(v, decimals) {
  const s = v > 0 ? '+' : v < 0 ? '−' : '';
  return s + fmtNum(Math.abs(v), decimals);
}
function ordinal(n) {
  return n === 1 ? '1st' : n === 2 ? '2nd' : n === 3 ? '3rd' : n + 'th';
}
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ---------- benchmarking ----------
function valueOf(ind, countryId) {
  if (countryId === 'idn') return ind.values[ind.values.length - 1];
  const pv = PEER_VALUES && PEER_VALUES[ind.id];
  if (!pv) return null;
  const v = pv[countryId];
  return v === undefined || v === null ? null : v;
}
function metaOf(ind) {
  return (BENCHMARK_META && BENCHMARK_META[ind.id]) || { direction: 'high', peerSource: ind.source, note: '' };
}
// Returns { rank, of, leader, leaderValue, second, gap } for Indonesia.
function rankInfo(ind) {
  const dir = metaOf(ind).direction;
  const rows = PEERS.map((p) => ({ p, v: valueOf(ind, p.id) }))
    .filter((r) => r.v !== null);
  const betterFirst = (a, b) => (dir === 'low' ? a.v - b.v : b.v - a.v);
  rows.sort(betterFirst);
  const idx = rows.findIndex((r) => r.p.id === 'idn');
  const leader = rows[0];
  const idn = rows[idx];
  const second = rows[1] || null;
  const gap = idx === 0
    ? (second ? Math.abs(idn.v - second.v) : 0)
    : Math.abs(idn.v - leader.v);
  return { rank: idx + 1, of: rows.length, leader, leaderValue: leader.v, second, gap, idnValue: idn.v };
}
function rankBadge(ind) {
  const r = rankInfo(ind);
  const dir = metaOf(ind).direction;
  const cls = r.rank === 1 ? 'rank-first' : r.rank <= 3 ? 'rank-top3' : r.rank === r.of ? 'rank-last' : 'rank-mid';
  const verb = r.rank === 1
    ? (dir === 'neutral' ? 'Largest of the six' : 'Leads the six')
    : r.rank <= 3 ? 'In the top three'
    : r.rank === r.of ? 'Last of the six' : 'Outside the top three';
  return `<span class="rank-badge ${cls}">${ordinal(r.rank)} of ${r.of}</span><span class="rank-verb">${verb}</span>`;
}
function gapLine(ind) {
  const r = rankInfo(ind);
  const dir = metaOf(ind).direction;
  const unit = ind.unit;
  if (r.rank === 1) {
    if (!r.second) return 'Indonesia leads — the only country measured.';
    const d = fmt(ind, r.gap);
    return dir === 'neutral'
      ? `Ahead of ${r.second.p.name} by ${d} ${unit}.`
      : `Ahead of ${r.second.p.name} by ${d} ${unit}.`;
  }
  const d = fmt(ind, r.gap);
  if (dir === 'low') return `${d} ${unit} above ${r.leader.p.name}, the lowest.`;
  if (dir === 'neutral') return `${d} ${unit} below ${r.leader.p.name}, the ${ind.id === 'median-age' ? 'oldest' : 'largest'}.`;
  return `${d} ${unit} behind ${r.leader.p.name}, the leader.`;
}

// ---------- canvas charts ----------
const RED = '#b3122e';
const INK = '#1d1a16';
const FAINT = '#8a8172';
const GRID = '#e4dcc8';
const SLATE = '#7d8aa0';
const GOLD = '#a67c00';

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

// Horizontal bars: one per country with a value, best first.
function drawBenchmarkBars(canvas, ind) {
  const { ctx, w, h } = setupCanvas(canvas);
  const dir = metaOf(ind).direction;
  const rows = PEERS.map((p) => ({ p, v: valueOf(ind, p.id) }))
    .filter((r) => r.v !== null);
  rows.sort((a, b) => (dir === 'low' ? a.v - b.v : b.v - a.v));
  const max = Math.max(...rows.map((r) => r.v));
  const labelW = 108, valueW = 92, gap = 10;
  const barArea = w - labelW - valueW - gap * 2;
  const slot = h / rows.length;
  const barH = Math.min(30, slot * 0.55);
  ctx.font = '14px sans-serif';
  rows.forEach((r, i) => {
    const y = slot * i + (slot - barH) / 2;
    const bw = Math.max(2, (r.v / max) * barArea);
    // Country label, right-aligned.
    ctx.fillStyle = INK; ctx.textAlign = 'right';
    ctx.font = r.p.home ? 'bold 14px sans-serif' : '14px sans-serif';
    ctx.fillText(r.p.name, labelW - 10, y + barH / 2 + 5);
    // Bar.
    ctx.fillStyle = r.p.home ? RED : (i === 0 ? GOLD : SLATE);
    ctx.fillRect(labelW, y, bw, barH);
    // Value label, clamped inside the canvas.
    const label = fmt(ind, r.v) + (i === 0 && !r.p.home ? ' ★' : '');
    ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.font = 'bold 13px sans-serif';
    const tw = ctx.measureText(label).width;
    const lx = Math.min(labelW + bw + 8, w - tw - 2);
    ctx.fillText(label, lx, y + barH / 2 + 5);
  });
  // "—" note for any country with no value on this indicator.
  const missing = PEERS.filter((p) => valueOf(ind, p.id) === null);
  if (missing.length) {
    ctx.fillStyle = FAINT; ctx.font = '13px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Not shown (no comparable figure): ' + missing.map((p) => p.name).join(', ') + '.',
      labelW, h - 6);
  }
}

// Indonesia's own 2020–2024 trend line.
function drawTrendLine(canvas, ind) {
  const { ctx, w, h } = setupCanvas(canvas);
  const vals = ind.values;
  let lo = Math.min(...vals), hi = Math.max(...vals);
  const span = hi - lo || 1;
  lo -= span * 0.15; hi += span * 0.15;
  const padL = 46, padR = 10, padT = 12, padB = 26;
  const plotW = w - padL - padR, plotH = h - padT - padB;
  ctx.strokeStyle = GRID; ctx.lineWidth = 1;
  ctx.fillStyle = FAINT; ctx.font = '12px sans-serif'; ctx.textAlign = 'right';
  for (let i = 0; i <= 3; i++) {
    const y = padT + (plotH * i) / 3;
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
    const v = lo + ((hi - lo) * i) / 3;
    ctx.fillText(fmtNum(v, Math.abs(hi - lo) < 10 ? 1 : 0), padL - 8, y + 4);
  }
  YEARS.forEach((y, i) => {
    const x = padL + (plotW * i) / (YEARS.length - 1);
    ctx.textAlign = i === 0 ? 'left' : i === YEARS.length - 1 ? 'right' : 'center';
    ctx.fillText(String(y), i === 0 ? padL : i === YEARS.length - 1 ? w - padR : x, h - 8);
  });
  const x = (i) => padL + (plotW * i) / (vals.length - 1);
  const y = (v) => padT + plotH * (1 - (v - lo) / (hi - lo));
  ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
  ctx.beginPath();
  vals.forEach((v, i) => (i === 0 ? ctx.moveTo(x(i), y(v)) : ctx.lineTo(x(i), y(v))));
  ctx.stroke();
  vals.forEach((v, i) => {
    ctx.fillStyle = '#fff'; ctx.strokeStyle = RED; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x(i), y(v), 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  });
  ctx.fillStyle = INK; ctx.font = 'bold 13px sans-serif';
  // Right-align the final label so it never clips off the canvas edge.
  ctx.textAlign = 'right';
  ctx.fillText(fmt(ind, vals[vals.length - 1]) + ' ' + ind.unit, w - padR, y(vals[vals.length - 1]) - 12);
}

// ---------- views ----------
const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-nav]')];

function scoreboardView() {
  const firsts = BENCHMARKS.filter((ind) => rankInfo(ind).rank === 1).length;
  const top3 = BENCHMARKS.filter((ind) => rankInfo(ind).rank <= 3).length;
  const lasts = BENCHMARKS.filter((ind) => rankInfo(ind).rank === rankInfo(ind).of).length;
  const cards = BENCHMARKS.map((ind) => {
    const r = rankInfo(ind);
    const max = Math.max(...PEERS.map((p) => valueOf(ind, p.id)).filter((v) => v !== null));
    const pct = Math.max(2, (r.idnValue / max) * 100);
    return `<a class="score-card" href="#/indicator/${ind.id}" data-ind="${ind.id}">
      <div class="score-card-top">
        <h3>${ind.name}</h3>
        ${rankBadge(ind)}
      </div>
      <p class="score-value">${fmt(ind, r.idnValue)} <small>${ind.unit}</small></p>
      <div class="score-bar"><span style="width:${pct.toFixed(1)}%"></span></div>
      <p class="score-gap">${gapLine(ind)}</p>
      <p class="score-src">Indonesia: ${ind.source} · Peers: ${metaOf(ind).peerSource}</p>
    </a>`;
  }).join('');
  return `
    <section class="scoreboard">
      <h2 class="section-title">The scoreboard</h2>
      <p class="section-intro">Eleven indicators, six countries, one question each:
      where does Indonesia stand? Ranks are computed live from the figures
      below — red is Indonesia, gold is the leader on that indicator.</p>
      <div class="summary-strip" id="summary-strip">
        <div class="summary-stat"><div class="summary-num">${firsts}</div><div class="summary-label">of ${BENCHMARKS.length} indicators led by Indonesia</div></div>
        <div class="summary-stat"><div class="summary-num">${top3}</div><div class="summary-label">of ${BENCHMARKS.length} in Indonesia’s top three</div></div>
        <div class="summary-stat"><div class="summary-num">${lasts}</div><div class="summary-label">of ${BENCHMARKS.length} where Indonesia is last</div></div>
        <div class="summary-stat"><div class="summary-num">${PEERS.length}</div><div class="summary-label">countries compared on every indicator</div></div>
      </div>
      <div class="score-grid">${cards}</div>
      <p class="method">How to read it: on each card the bar shows Indonesia’s value
      against the best in the group. “Leads” means first of the six; for
      inflation, unemployment and infant mortality the lowest value leads.
      Population size and median age are orderings, not contests. Every figure
      names its source on its own page and in the data table.</p>
      <p class="next-links"><a href="#/head-to-head">Pick any two countries head-to-head →</a>
      <a href="#/table">See the full data table →</a></p>
    </section>`;
}

function indicatorView(id) {
  const ind = byId[id];
  if (!ind || !ind.benchmark) {
    return `<section><h2 class="section-title">No such indicator</h2>
      <p class="section-intro">That indicator is not on the scoreboard.
      <a href="#/">Back to the scoreboard</a>.</p></section>`;
  }
  const r = rankInfo(ind);
  const idx = BENCHMARKS.findIndex((b) => b.id === id);
  const prev = BENCHMARKS[(idx - 1 + BENCHMARKS.length) % BENCHMARKS.length];
  const next = BENCHMARKS[(idx + 1) % BENCHMARKS.length];
  const rows = PEERS.map((p) => ({ p, v: valueOf(ind, p.id) }))
    .filter((x) => x.v !== null)
    .sort((a, b) => (metaOf(ind).direction === 'low' ? a.v - b.v : b.v - a.v));
  const listRows = rows.map((x, i) => `<tr class="${x.p.home ? 'row-home' : ''}">
      <td>${i + 1}</td><td>${x.p.name}${x.p.home ? ' (home)' : ''}</td>
      <td><b>${fmt(ind, x.v)}</b></td><td>${ind.unit}</td></tr>`).join('');
  const missing = PEERS.filter((p) => valueOf(ind, p.id) === null);
  return `
    <section class="indicator-page">
      <p class="crumb"><a href="#/">← Scoreboard</a> · Indicator ${idx + 1} of ${BENCHMARKS.length}</p>
      <h2 class="section-title">${ind.name}</h2>
      <p class="section-intro">${ind.blurb}</p>
      <div class="rank-strip">
        <div class="rank-strip-main">${rankBadge(ind)}</div>
        <p class="rank-strip-gap">${gapLine(ind)}</p>
        <p class="rank-strip-value">Indonesia, 2024: <b>${fmt(ind, r.idnValue)} ${ind.unit}</b></p>
      </div>
      <div class="chart-box">
        <h3>All six countries, 2024</h3>
        <canvas id="bench-chart" role="img" aria-label="Bar chart of ${ind.name} for the six countries"></canvas>
        <p class="chart-caption">${ind.name}, 2024 (${ind.unit}). Red is Indonesia, gold is the leader.
        ${missing.length ? '“—” means no comparable figure: ' + missing.map((p) => p.name).join(', ') + '.' : ''}</p>
      </div>
      <div class="chart-box">
        <h3>Indonesia’s own trend, 2020–2024</h3>
        <canvas id="trend-chart" role="img" aria-label="Line chart of ${ind.name} in Indonesia, 2020 to 2024"></canvas>
        <p class="chart-caption">${ind.name} in Indonesia, 2020–2024 (${ind.unit}).
        From ${fmt(ind, ind.values[0])} in 2020 to ${fmt(ind, ind.values[ind.values.length - 1])} in 2024.</p>
      </div>
      <div class="table-wrap">
        <table class="rank-table" id="rank-table">
          <thead><tr><th>Rank</th><th>Country</th><th>2024 value</th><th>Unit</th></tr></thead>
          <tbody>${listRows}</tbody>
        </table>
      </div>
      <p class="source-line">Indonesia: ${ind.source}. Peers: ${metaOf(ind).peerSource}. ${metaOf(ind).note}</p>
      <nav class="prev-next">
        <a href="#/indicator/${prev.id}">← ${prev.name}</a>
        <a href="#/indicator/${next.id}">${next.name} →</a>
      </nav>
    </section>`;
}

function headToHeadView(aId, bId) {
  const a = PEERS.find((p) => p.id === aId) || PEERS[0];
  const b = PEERS.find((p) => p.id === bId) || PEERS[4];
  const opt = (sel) => PEERS.map((p) =>
    `<option value="${p.id}" ${p.id === sel ? 'selected' : ''}>${p.name}</option>`).join('');
  let aWins = 0, bWins = 0, ties = 0, counted = 0;
  const rows = BENCHMARKS.map((ind) => {
    const va = valueOf(ind, a.id), vb = valueOf(ind, b.id);
    const dir = metaOf(ind).direction;
    let winner = null, diffText = '—';
    if (va !== null && vb !== null) {
      counted += 1;
      const diff = va - vb;
      diffText = (diff === 0 ? 'Even' : signed(diff, ind.format === 'int' ? 0 : ind.format === 'one' ? 1 : 2) + ' ' + ind.unit);
      if (diff === 0) { ties += 1; }
      else {
        const aBetter = dir === 'low' ? diff < 0 : diff > 0;
        if (aBetter) { aWins += 1; winner = 'a'; } else { bWins += 1; winner = 'b'; }
      }
    }
    const leadLabel = dir === 'neutral' ? 'larger' : dir === 'low' ? 'lower is better' : 'higher is better';
    return `<tr>
      <td class="ind-name"><a href="#/indicator/${ind.id}">${ind.name}</a><small>${leadLabel} · ${ind.unit}</small></td>
      <td class="${winner === 'a' ? 'cell-win' : ''}">${fmt(ind, va)}</td>
      <td class="${winner === 'b' ? 'cell-win' : ''}">${fmt(ind, vb)}</td>
      <td>${diffText}</td>
    </tr>`;
  }).join('');
  const verdict = aWins === bWins
    ? `Dead even: ${a.name} and ${b.name} lead on ${aWins} indicator${aWins === 1 ? '' : 's'} each${ties ? `, with ${ties} tied` : ''}.`
    : (aWins > bWins ? a.name : b.name) + ` leads ${Math.max(aWins, bWins)}–${Math.min(aWins, bWins)} across the ${counted} indicators both countries are measured on${ties ? ` (${ties} tied)` : ''}.`;
  return `
    <section class="h2h">
      <h2 class="section-title">Head-to-head</h2>
      <p class="section-intro">Pick any two countries and compare them on all
      ${BENCHMARKS.length} benchmark indicators. The better value on each row
      is highlighted — for inflation, unemployment and infant mortality,
      lower is better. “—” means no comparable figure for that country.</p>
      <div class="h2h-pickers">
        <label>Country A
          <select id="h2h-a" aria-label="First country">${opt(a.id)}</select>
        </label>
        <span class="h2h-vs" aria-hidden="true">vs</span>
        <label>Country B
          <select id="h2h-b" aria-label="Second country">${opt(b.id)}</select>
        </label>
      </div>
      <p class="h2h-verdict" id="h2h-verdict">${verdict}</p>
      <div class="table-wrap">
        <table id="h2h-table">
          <thead><tr><th>Indicator</th><th>${esc(a.name)}</th><th>${esc(b.name)}</th><th>Difference (A − B)</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p class="method">Differences are A minus B, in the indicator’s own unit.
      Population and median age are orderings, not contests — “leads” there
      just means larger or older.</p>
    </section>`;
}

function tableView() {
  const benchRows = BENCHMARKS.map((ind) => {
    const r = rankInfo(ind);
    const cells = PEERS.map((p) => {
      const v = valueOf(ind, p.id);
      return `<td class="${p.home ? 'cell-home' : ''}">${v === null ? '—' : '<b>' + fmt(ind, v) + '</b>'}</td>`;
    }).join('');
    return `<tr data-name="${esc(ind.name.toLowerCase())}" data-value="${r.idnValue}" data-rank="${r.rank}">
      <td class="ind-name"><a href="#/indicator/${ind.id}">${ind.name}</a><small>${ind.source}</small></td>
      ${cells}
      <td><b>${ordinal(r.rank)}</b> of ${r.of}</td>
      <td class="src-cell">${metaOf(ind).peerSource}</td>
    </tr>`;
  }).join('');
  const otherRows = OTHERS.map((ind) => {
    const a = ind.values[0], b = ind.values[ind.values.length - 1];
    const d = b - a;
    const dec = ind.format === 'int' ? 0 : ind.format === 'one' ? 1 : 2;
    const pct = a <= 0 ? '—' : signed(((b - a) / a) * 100, 1) + '%';
    return `<tr>
      <td class="ind-name">${ind.name}<small>${ind.source}</small></td>
      <td>${fmt(ind, a)}</td><td><b>${fmt(ind, b)}</b></td>
      <td>${signed(d, dec)}</td><td>${pct}</td><td>${ind.unit}</td>
    </tr>`;
  }).join('');
  return `
    <section class="data-table-page">
      <h2 class="section-title">The data table</h2>
      <p class="section-intro">Every benchmark indicator, all six countries, with
      Indonesia’s rank and the peer source on each row. Sort it, or search it.
      “—” means no comparable figure was available for that country.</p>
      <div class="table-tools">
        <label>Search <input id="table-search" type="search" placeholder="e.g. growth" aria-label="Search indicators"></label>
        <label>Sort by
          <select id="table-sort" aria-label="Sort indicators">
            <option value="name">Name (A–Z)</option>
            <option value="rank">Indonesia’s rank, best first</option>
            <option value="value-desc">Indonesia’s value, high to low</option>
            <option value="value-asc">Indonesia’s value, low to high</option>
          </select>
        </label>
      </div>
      <div class="table-wrap">
        <table id="bench-table">
          <thead><tr>
            <th>Indicator</th>
            ${PEERS.map((p) => `<th>${p.name}</th>`).join('')}
            <th>Indonesia’s rank</th><th>Peer source</th>
          </tr></thead>
          <tbody id="bench-tbody">${benchRows}</tbody>
        </table>
      </div>
      <p class="table-note" id="bench-note">${BENCHMARKS.length} benchmark indicators.</p>
      <h3 class="sub-title">Indonesia’s other ${OTHERS.length} indicators</h3>
      <p class="section-intro">No peer figure is tracked for these, so they are shown
      as Indonesia 2020 against 2024 — the same verified figures as the rest
      of the site.</p>
      <div class="table-wrap">
        <table id="other-table">
          <thead><tr><th>Indicator</th><th>2020</th><th>2024</th><th>Change</th><th>% change</th><th>Unit</th></tr></thead>
          <tbody>${otherRows}</tbody>
        </table>
      </div>
      <p class="table-note">“—” for % change means the 2020 value was negative
      (real GDP growth was −2.07% in 2020), so no % change is printed off it.</p>
    </section>`;
}

function sourcesView() {
  const seen = new Map();
  INDICATORS.forEach((ind) => {
    if (!seen.has(ind.source)) seen.set(ind.source, []);
    seen.get(ind.source).push(ind.name);
  });
  const peerSeen = new Map();
  BENCHMARKS.forEach((ind) => {
    const src = metaOf(ind).peerSource;
    if (!peerSeen.has(src)) peerSeen.set(src, []);
    peerSeen.get(src).push(ind.name);
  });
  return `
    <section class="sources-page">
      <h2 class="section-title">Sources &amp; method</h2>
      <p id="sources-note">${SOURCES_NOTE}</p>
      <h3 class="sub-title">Indonesia figures</h3>
      <ul class="source-list">${[...seen.entries()].map(([src, names]) =>
        `<li><b>${esc(src)}</b> — ${esc(names.join('; '))}.</li>`).join('')}</ul>
      <h3 class="sub-title">Peer figures</h3>
      <ul class="source-list">${[...peerSeen.entries()].map(([src, names]) =>
        `<li><b>${esc(src)}</b> — ${esc(names.join('; '))}.</li>`).join('')}</ul>
      <p class="method">Ranks are computed from the stored values: on each
      indicator the six countries are ordered best-first — highest first,
      except inflation, unemployment and infant mortality, where the lowest
      leads. Population and median age are orderings, not contests. A country
      with no comparable figure is left out of that indicator’s ranking and
      shown as “—”. % change, where shown, is (2024 − 2020) ÷ 2020 × 100;
      where the 2020 value is negative no % change is printed. Values are
      shown rounded; the charts plot the exact stored values.</p>
    </section>`;
}

// ---------- router ----------
function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  let html = '';
  const m = hash.match(/^#\/indicator\/([\w-]+)/);
  if (m) {
    html = indicatorView(m[1]);
    navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === 'scoreboard'));
  } else if (hash.startsWith('#/head-to-head')) {
    const params = new URLSearchParams(hash.split('?')[1] || '');
    html = headToHeadView(params.get('a') || 'idn', params.get('b') || 'vnm');
    navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === 'head-to-head'));
  } else if (hash.startsWith('#/table')) {
    html = tableView();
    navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === 'table'));
  } else if (hash.startsWith('#/sources')) {
    html = sourcesView();
    navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === 'sources'));
  } else {
    html = scoreboardView();
    navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === 'scoreboard'));
  }
  app.innerHTML = html;
  window.scrollTo(0, 0);

  // Draw charts for the current view.
  const bench = document.getElementById('bench-chart');
  if (bench && m) drawBenchmarkBars(bench, byId[m[1]]);
  const trend = document.getElementById('trend-chart');
  if (trend && m) drawTrendLine(trend, byId[m[1]]);

  // Head-to-head pickers re-render the view through the hash.
  const selA = document.getElementById('h2h-a');
  const selB = document.getElementById('h2h-b');
  if (selA && selB) {
    const go = () => {
      if (selA.value === selB.value) {
        // Same country twice is not a comparison: step B to the next country.
        const i = PEERS.findIndex((p) => p.id === selB.value);
        selB.value = PEERS[(i + 1) % PEERS.length].id;
      }
      location.hash = `#/head-to-head?a=${selA.value}&b=${selB.value}`;
    };
    selA.addEventListener('change', go);
    selB.addEventListener('change', go);
  }

  // Data table tools.
  const searchEl = document.getElementById('table-search');
  const sortEl = document.getElementById('table-sort');
  const tbody = document.getElementById('bench-tbody');
  const noteEl = document.getElementById('bench-note');
  if (searchEl && sortEl && tbody) {
    const apply = () => {
      const q = searchEl.value.trim().toLowerCase();
      const rows = [...tbody.querySelectorAll('tr')];
      const mode = sortEl.value;
      rows.sort((a, b) => {
        if (mode === 'name') return a.dataset.name.localeCompare(b.dataset.name);
        if (mode === 'rank') return Number(a.dataset.rank) - Number(b.dataset.rank);
        if (mode === 'value-desc') return Number(b.dataset.value) - Number(a.dataset.value);
        if (mode === 'value-asc') return Number(a.dataset.value) - Number(b.dataset.value);
        return 0;
      });
      rows.forEach((r) => tbody.appendChild(r));
      let shown = 0;
      rows.forEach((r) => {
        const hit = !q || r.dataset.name.includes(q);
        r.style.display = hit ? '' : 'none';
        if (hit) shown += 1;
      });
      noteEl.textContent = shown === rows.length
        ? `${rows.length} benchmark indicators.`
        : `${shown} of ${rows.length} benchmark indicators match “${searchEl.value.trim()}”.`;
    };
    searchEl.addEventListener('input', apply);
    sortEl.addEventListener('change', apply);
  }

  let resizeTimer = null;
  window.onresize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const b2 = document.getElementById('bench-chart');
      if (b2 && m) drawBenchmarkBars(b2, byId[m[1]]);
      const t2 = document.getElementById('trend-chart');
      if (t2 && m) drawTrendLine(t2, byId[m[1]]);
    }, 150);
  };

  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
