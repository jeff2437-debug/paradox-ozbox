import { $, $$, num, svgEl } from '../lab.js';

const F = [
  ['R', 'New stars formed per year in our galaxy', -1, 1.5, 1.5, 'Measured: about 1 to 3'],
  ['fp', 'Fraction of stars with planets', -2, 0, 1, 'Measured: most stars'],
  ['ne', 'Planets per system that could support life', -2, 0.7, 0.2, ''],
  ['fl', 'Fraction of those where life starts', -9, 0, 0.1, 'Unknown'],
  ['fi', 'Fraction of those where intelligence evolves', -9, 0, 0.01, 'Unknown'],
  ['fc', 'Fraction that send detectable signals', -4, 0, 0.1, 'Unknown'],
  ['L', 'Years a civilisation keeps signalling', 1, 9, 10000, 'Unknown'],
];
const PRE = {
  opt: { R: 3, fp: 1, ne: 1, fl: 1, fi: 0.5, fc: 0.2, L: 1e6 },
  mid: { R: 1.5, fp: 1, ne: 0.2, fl: 0.1, fi: 0.01, fc: 0.1, L: 1e4 },
  pes: { R: 1, fp: 1, ne: 0.05, fl: 1e-4, fi: 1e-3, fc: 0.05, L: 1000 },
};
const lab = $('[data-factors]').closest('.lab');
const val = {};
const fmt = v => v >= 1000 ? num(v) : v >= 1 ? +v.toPrecision(3) + '' : v >= 0.001 ? +v.toPrecision(2) + '' : v.toExponential(0).replace('e', '×10^').replace('^-', '^−');
$('[data-factors]', lab).innerHTML = F.map(([k, t, lo, hi, d, note]) =>
  `<label class="factor"><span>${t} <small>${note}</small></span>
  <span class="ns"><input type="range" name="${k}" min="${lo}" max="${hi}" step="0.01" value="${Math.log10(d)}"><input type="text" inputmode="decimal" name="${k}-t" value="${fmt(d)}" aria-label="${t}"></span></label>`).join('');
F.forEach(([k, , , , d]) => val[k] = d);

function setVal(k, v, fromText) {
  const f = F.find(x => x[0] === k), lo = 10 ** f[2], hi = 10 ** f[3];
  if (!(v > 0)) return;
  v = Math.min(hi, Math.max(lo, v));
  if (k.startsWith('f') && v > 1) v = 1;
  val[k] = v;
  $(`input[name=${k}]`, lab).value = Math.log10(v);
  if (!fromText) $(`input[name="${k}-t"]`, lab).value = fmt(v);
}
function update() {
  const N = F.reduce((p, [k]) => p * val[k], 1);
  let html;
  if (N >= 1) {
    const area = Math.PI * 50000 ** 2, d = Math.sqrt(area / N);
    html = `<p class="big"><b>${num(N)}</b> civilisation${N >= 1.5 ? 's' : ''} signalling right now</p>` +
      (N >= 1.5 ? `<p>Nearest one: roughly <b>${num(d)} light years</b> away. A message there and back would take about <b>${num(2 * d)} years</b>.</p>` : `<p>That's probably just us.</p>`);
  } else {
    html = `<p class="big"><b>Fewer than 1</b> other civilisation</p><p>About a <b>1 in ${num(1 / N)}</b> chance that anyone else in the galaxy is signalling right now. We're probably alone.</p>`;
  }
  $('[data-out]', lab).innerHTML = html;
  drawGalaxy(Math.min(2000, Math.max(0, Math.round(N))));
}
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function drawGalaxy(n) {
  const g = $('[data-galaxy]', lab); g.innerHTML = '';
  g.append(svgEl('circle', { cx: 160, cy: 160, r: 150, fill: '#0d1b33' }));
  seed = 7;
  for (let i = 0; i < 900; i++) { // spiral-arm stars
    const arm = i % 2, t = rnd() * 3.2, r = 12 + t * 42, a = t * 1.9 + arm * Math.PI + (rnd() - 0.5) * 0.6;
    g.append(svgEl('circle', { cx: 160 + r * Math.cos(a), cy: 160 + r * Math.sin(a), r: 0.8, fill: '#8aa4d6', opacity: 0.5 }));
  }
  g.append(svgEl('circle', { cx: 160, cy: 160, r: 14, fill: '#c9d6f2', opacity: 0.35 }));
  for (let i = 0; i < n; i++) {
    const r = 145 * Math.sqrt(rnd()), a = rnd() * 2 * Math.PI;
    g.append(svgEl('circle', { cx: 160 + r * Math.cos(a), cy: 160 + r * Math.sin(a), r: n > 300 ? 1.4 : 2.4, fill: '#4cc3ff' }));
  }
  g.append(svgEl('circle', { cx: 160 + 85, cy: 160 - 40, r: 3.2, fill: '#ffd23c' }));
}
$$('input[type=range]', lab).forEach(el => el.addEventListener('input', () => { setVal(el.name, 10 ** +el.value); update(); }));
$$('input[type=text]', lab).forEach(el => el.addEventListener('change', () => { setVal(el.name.slice(0, -2), parseFloat(el.value.replace(/,/g, ''))); update(); }));
$$('[data-p]', lab).forEach(b => b.addEventListener('click', () => { const p = PRE[b.dataset.p]; for (const k in p) setVal(k, p[k]); update(); }));
update();

/* ---------- colonisation wave ---------- */
const sp = $('[data-spread]').closest('.lab');
function spread() {
  const v = 10 ** (+$('input[name=v]', sp).value - 3), w = Math.round(10 ** +$('input[name=w]', sp).value); // v as fraction of c
  $('[data-vv]', sp).textContent = `${+(v * 100).toPrecision(2)}% of light speed`;
  $('[data-wv]', sp).textContent = `${num(w)} years`;
  const hop = 10 / v + w, eff = 10 / hop, T = 100000 / eff;
  const frac = T / 13e9;
  $('[data-spread]', sp).innerHTML = `<div><b>${T >= 1e9 ? (T / 1e9).toFixed(1) + ' billion' : T >= 1e6 ? (T / 1e6).toFixed(1) + ' million' : num(T)}</b> years to cross the galaxy</div>
<div><b>${frac < 0.001 ? (frac * 100).toFixed(3) : (frac * 100).toFixed(1)}%</b> of the galaxy's age</div>
<div><b>${num(13e9 / T)}</b> times over, it could have happened since the galaxy formed</div>`;
}
$$('input', sp).forEach(el => el.addEventListener('input', spread));
spread();
