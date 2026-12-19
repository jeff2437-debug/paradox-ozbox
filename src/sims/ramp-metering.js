import { $, $$, svgEl, num, lineChart, niceRange, animate, seeded, normal, COLORS } from '../lab.js';

// Cell transmission model of a 3-lane motorway with one on-ramp, run twice side by side:
// once with free merging, once with a ramp signal. Each step is 10 seconds; the run covers 2 hours,
// with the morning peak in the first hour. When a cell goes past the critical density its outflow
// drops by 10% (the "capacity drop"), which is what makes metering pay off.
const root = $('[data-sim="ramp-metering"]');
const V = 100, W = 20, LANES = 3, QMAX = 2000 * LANES, RC = QMAX / V, RJ = RC + QMAX / W, DROP = 0.1;
const DT = 1 / 360, L = V * DT, N = 30, K = 21, STEPS = 720, PEAK = 360, RAMPMAX = 1800;
const S = r => r <= RC + 1e-9 ? Math.min(V * r, QMAX) : QMAX * (1 - DROP);
const R = r => Math.min(QMAX, W * (RJ - r));

// Traffic doesn't arrive smoothly: slow wobbles on the motorway, and ramp cars in bunches (from the lights upstream).
function noise(seed) {
  const r = seeded(seed), nm = new Float64Array(STEPS), nr = new Float64Array(STEPS);
  let a = 0, b = 0;
  for (let t = 0; t < STEPS; t++) { a = 0.9 * a + 0.44 * normal(r) * 0.02; b = 0.6 * b + 0.8 * normal(r) * 0.35; nm[t] = Math.max(0.7, 1 + a); nr[t] = Math.max(0, 1 + b); }
  return { nm, nr };
}
function makeRun(main, ramp, meter, { nm, nr }) {
  const rho = new Float64Array(N), f = new Float64Array(N + 1);
  const st = { rho, f, upQ: 0, rq: 0, out: 0, peakOut: 0, vh: 0, rampVh: 0, rampCars: 0, cars: 0, maxRq: 0, speed: [], flow: [], dens: [] };
  st.step = t => {
    const peak = t < PEAK, dm = (peak ? main : main * 0.6) * nm[t], dr = (peak ? ramp : ramp * 0.3) * nr[t];
    st.upQ += dm * DT; st.rq += dr * DT; st.rampCars += dr * DT; st.cars += (dm + dr) * DT;
    f[0] = Math.min(st.upQ / DT, R(rho[0]));
    for (let i = 1; i < N; i++) f[i] = Math.min(S(rho[i - 1]), R(rho[i]));
    f[N] = S(rho[N - 1]);
    // Ramp cars squeeze in whether or not there's room; the signal only limits how many arrive at the merge.
    const rIn = Math.min(st.rq / DT, meter || RAMPMAX);
    st.upQ -= f[0] * DT; st.rq -= rIn * DT;
    for (let i = 0; i < N; i++) rho[i] += (f[i] - f[i + 1] + (i === K ? rIn : 0)) * DT / L;
    st.out += f[N] * DT; if (peak) st.peakOut += f[K + 1] * DT;
    let veh = 0, moved = 0;
    for (let i = 0; i < N; i++) { veh += rho[i] * L; moved += f[i + 1] * L; }
    st.vh += (veh - moved / V + st.upQ + st.rq) * DT; st.rampVh += st.rq * DT; st.maxRq = Math.max(st.maxRq, st.rq);
    st.speed.push(veh > 0.01 ? Math.min(V, moved / veh) : V);
    st.flow.push(f[K + 1]);
    st.dens.push(rho[K] / LANES);
  };
  return st;
}

const SERIES = [
  { name: 'Free merging', short: 'Free', color: COLORS.s2 },
  { name: 'Ramp signal', short: 'Signal', color: COLORS.s1 },
];
const VIEWS = {
  speed: { label: 'Average speed on the motorway', yFmt: v => Math.round(v) + ' km/h', autoY: () => [0, 100], refs: [] },
  flow: { label: 'Cars per hour getting past the merge', yFmt: v => num(v), autoY: (lo, hi) => niceRange(Math.min(lo, 3000), Math.max(hi, 6000)), refs: [{ y: QMAX, color: '#1b7a43' }] },
  dens: { label: 'Cars per km in each lane at the merge', yFmt: v => Math.round(v) + '', autoY: (lo, hi) => niceRange(0, Math.max(hi, 30)), refs: [{ y: RC / LANES, color: '#b3261e' }] },
};
let chart, view = 'speed';
function makeChart() {
  const v = VIEWS[view];
  chart = lineChart($('[data-chart]', root), {
    series: SERIES, xLabel: 'Minutes', label: v.label, yFmt: v.yFmt, tipFmt: v.yFmt, autoY: v.autoY, refs: v.refs,
    xFmt: x => Math.round(x / 6) + '', xTip: x => `After ${Math.floor(x / 6)} min ${(x % 6) * 10} s`,
  });
}

const svg = $('[data-road]', root);
const speedColour = s => s > 85 ? '#1baf7a' : s > 60 ? '#eda100' : s > 35 ? '#eb6834' : '#b3261e';
function drawRoad(runs) {
  svg.innerHTML = '';
  const cw = 600 / N;
  runs.forEach((st, ri) => {
    const y = 20 + ri * 70;
    const t = svgEl('text', { x: 20, y: y - 6, class: 'roadlabel', 'text-anchor': 'start' }); t.textContent = SERIES[ri].name; svg.append(t);
    for (let i = 0; i < N; i++) {
      const sp = st.rho[i] > 0.5 ? Math.min(V, st.f[i + 1] / st.rho[i]) : V;
      svg.append(svgEl('rect', { x: 20 + i * cw, y, width: cw - 1, height: 22, rx: 2, fill: speedColour(sp), opacity: 0.25 + 0.75 * Math.min(1, st.rho[i] / RC) }));
    }
    const rx = 20 + K * cw;
    svg.append(svgEl('line', { x1: rx - 40, y1: y + 46, x2: rx + cw / 2, y2: y + 24, stroke: '#8a84a3', 'stroke-width': 6, 'stroke-linecap': 'round' }));
    const qw = Math.min(140, st.rq / 4);
    svg.append(svgEl('line', { x1: rx - 40, y1: y + 46, x2: rx - 40 - qw, y2: y + 46, stroke: '#b3261e', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: qw > 0.5 ? 1 : 0 }));
    const q = svgEl('text', { x: rx - 46 - qw, y: y + 50, 'text-anchor': 'end', class: 'roadlabel' }); q.textContent = `${num(st.rq)} waiting on ramp`; svg.append(q);
    if (ri === 1) svg.append(svgEl('circle', { cx: rx - 30, cy: y + 41, r: 5, fill: '#b3261e' }));
  });
  const a = svgEl('text', { x: 620, y: 14, 'text-anchor': 'end', class: 'roadlabel' }); a.textContent = 'Traffic flows → '; svg.append(a);
}

let stop;
function run() {
  stop && stop();
  const main = +$('[name=main]', root).value, ramp = +$('[name=ramp]', root).value, meter = +$('[name=meter]', root).value;
  $('[data-mainv]', root).textContent = num(main) + ' cars an hour';
  $('[data-rampv]', root).textContent = num(ramp) + ' cars an hour';
  $('[data-meterv]', root).textContent = num(meter) + ' cars an hour';
  const nz = noise(Math.floor(Math.random() * 1e9));
  const runs = [makeRun(main, ramp, 0, nz), makeRun(main, ramp, meter, nz)];
  const fast = root.dataset.ran;
  root.dataset.ran = 1;
  stop = animate(STEPS, t => runs.forEach(st => st.step(t)), i => {
    drawRoad(runs);
    chart.update(runs.map(st => st[view]), STEPS);
    $('[data-clock]', root).textContent = `${Math.floor(i / 6)} min`;
  }, () => report(runs), fast ? 2500 : 6000);
  root._runs = runs;
}
function report(runs) {
  const lost = runs.map(st => st.vh);
  const [a, b] = lost, wait = runs[1].rampCars ? runs[1].rampVh / runs[1].rampCars * 60 : 0;
  $('[data-out]', root).innerHTML =
    `<div class="stat" style="border-top:4px solid ${COLORS.s2}"><small>Time lost in traffic, free merging</small><b>${num(a)} hours</b></div>` +
    `<div class="stat" style="border-top:4px solid ${COLORS.s1}"><small>Time lost in traffic, with ramp signal</small><b>${num(b)} hours</b></div>` +
    `<div class="stat"><small>Cars past the merge in the peak hour</small><b>${num(runs[0].peakOut)} vs ${num(runs[1].peakOut)}</b><small>free vs signal</small></div>` +
    `<div class="stat"><small>Average wait at the ramp signal</small><b>${wait.toFixed(1)} min</b><small>longest queue ${num(runs[1].maxRq)} cars</small></div>`;
  const broke = runs.map(st => st.speed.some(s => s < 60));
  const msg = $('[data-msg]', root);
  msg.className = 'verdict ' + (b < a - 1 ? 'warn' : 'ok');
  msg.innerHTML = b < a - 1
    ? `<b>Paradox:</b> holding cars back at the ramp saves <b>${num(a - b)} hours</b> of everyone's time (${Math.round((1 - b / a) * 100)}% less), even counting the wait at the signal.`
    : broke[1] ? 'The signal lets too many cars in, so the merge still breaks down. Try a lower rate.'
      : !broke[0] ? 'With this little traffic the merge never breaks down, so the signal only adds a wait. That\'s why real signals switch off outside peak times.'
        : 'The signal is too strict: the queue on the ramp costs more time than it saves. Try a higher rate.';
}
$$('[data-view] button', root).forEach(btn => btn.addEventListener('click', () => {
  view = btn.dataset.v;
  $$('[data-view] button', root).forEach(b => b.setAttribute('aria-pressed', b === btn));
  makeChart();
  if (root._runs) chart.update(root._runs.map(st => st[view]), STEPS);
}));
root.addEventListener('change', e => { if (e.target.name) run(); });
root.addEventListener('input', e => {
  const n = e.target.name; if (!n) return;
  const el = $(`[data-${n}v]`, root); if (el) el.textContent = num(+e.target.value) + ' cars an hour';
});
$('[data-run]', root).addEventListener('click', run);
makeChart();
run();
