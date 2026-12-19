import { $, $$, rand, pct, num, lineChart, COLORS } from '../lab.js';

const root = $('[data-sim="secretary-problem"]');
const [game, sim] = $$('.lab', root);

/* ---------- play ---------- */
const N = 20;
let order, i, done, wins = 0, rounds = 0;
function newRound() {
  order = Array.from({ length: N }, () => 1 + rand(99)); // scores 1-99 (ties allowed)
  // make scores distinct
  const used = new Set(); order = order.map(v => { while (used.has(v)) v = 1 + rand(99); used.add(v); return v; });
  i = 0; done = false;
  $('[data-hire]', game).hidden = $('[data-next]', game).hidden = false; $('[data-new]', game).hidden = true;
  show();
}
function show(msg) {
  const best = Math.max(...order.slice(0, i));
  $('[data-now]', game).innerHTML = msg || `<p class="big">Candidate <b>${i + 1}</b> of ${N}: score <b>${order[i]}</b></p>` +
    (i ? `<p>${order[i] > best ? '⭐ Best so far!' : `Not the best so far (best seen: ${best}).`}</p>` : '<p>The first candidate. Nothing to compare yet.</p>');
  $('[data-seen]', game).innerHTML = order.map((v, j) => `<span class="${j < i ? 'gone' : j === i && !done ? 'cur' : done ? 'rev' : 'hid'}${done && v === Math.max(...order) ? ' top' : ''}">${j < i || j === i || done ? v : '?'}</span>`).join('');
  $('[data-score]', game).textContent = rounds ? `You've found the best in ${wins} of ${rounds} round${rounds > 1 ? 's' : ''}.` : '';
}
function finish(pick) {
  done = true; rounds++;
  const top = Math.max(...order), rank = order.filter(v => v > order[pick]).length + 1;
  if (rank === 1) wins++;
  $('[data-hire]', game).hidden = $('[data-next]', game).hidden = true; $('[data-new]', game).hidden = false;
  show(`<p class="big">${rank === 1 ? '🎉 You hired the best candidate!' : `You hired candidate ${pick + 1}, score ${order[pick]}, ranked ${rank} out of ${N}.`}</p><p>The best was candidate ${order.indexOf(top) + 1}, with a score of ${top}.</p>`);
}
$('[data-hire]', game).onclick = () => finish(i);
$('[data-next]', game).onclick = () => { if (i === N - 1) return finish(i); i++; show(); if (i === N - 1) $('[data-now]', game).insertAdjacentHTML('beforeend', '<p><b>Last candidate:</b> you must hire them.</p>'); };
$('[data-new]', game).onclick = newRound;
newRound();

/* ---------- simulate ---------- */
const exact = (n, k) => { if (k === 0) return 1 / n; let s = 0; for (let j = k; j < n; j++) s += 1 / j; return k / n * s; };
const nIn = $('[name=n]', sim), kIn = $('[name=k]', sim);
const chart = lineChart($('[data-chart]', sim), {
  series: [{ name: 'Chance of hiring the best', color: COLORS.s1 }],
  xLabel: 'Candidates skipped', label: 'Chance of hiring the best candidate by number skipped',
  xTip: x => `Skip ${x}`, tipFmt: v => pct(v), refs: [{ y: 1 / Math.E }],
});
const bestK = n => { let b = 0, bv = 0; for (let k = 0; k < n; k++) { const v = exact(n, k); if (v > bv) { bv = v; b = k; } } return b; };
let simRate = null;
function run() {
  const n = +nIn.value, k = +kIn.value, T = 10000; let win = 0;
  const a = new Float64Array(n);
  for (let t = 0; t < T; t++) {
    for (let j = 0; j < n; j++) a[j] = Math.random();
    let bar = -1; for (let j = 0; j < k; j++) if (a[j] > bar) bar = a[j];
    let pick = n - 1; for (let j = k; j < n; j++) if (a[j] > bar) { pick = j; break; }
    let top = 0; for (let j = 1; j < n; j++) if (a[j] > a[top]) top = j;
    if (pick === top) win++;
  }
  simRate = win / T; stats();
}
function stats() {
  const n = +nIn.value, k = +kIn.value, b = bestK(n);
  $('[data-out]', sim).innerHTML =
    `<div class="stat s1"><small>Success in 10,000 searches</small><b>${simRate == null ? '–' : pct(simRate)}</b></div>` +
    `<div class="stat"><small>Exact chance, skipping ${k}</small><b>${pct(exact(n, k))}</b></div>` +
    `<div class="stat"><small>Best: skip ${b} (${pct(b / n, 0)} of them)</small><b>${pct(exact(n, b))}</b></div>` +
    `<div class="stat"><small>Picking at random</small><b>${pct(1 / n)}</b></div>`;
  chart.setMarker(k);
}
function setN() {
  const n = +nIn.value; kIn.max = n - 1; if (+kIn.value > n - 1) kIn.value = n - 1;
  $('[data-nv]', sim).textContent = n; $('[data-kv]', sim).textContent = kIn.value;
  chart.update([Array.from({ length: n - 1 }, (_, k) => exact(n, k + 1))], n - 1);
}
nIn.addEventListener('input', () => { setN(); simRate = null; stats(); });
nIn.addEventListener('change', run);
kIn.addEventListener('input', () => { $('[data-kv]', sim).textContent = kIn.value; simRate = null; stats(); });
kIn.addEventListener('change', run);
$('[data-run]', sim).onclick = run;
$('[data-best]', sim).onclick = () => { kIn.value = bestK(+nIn.value); $('[data-kv]', sim).textContent = kIn.value; run(); };
setN(); run();
