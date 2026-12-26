import { $, $$, bars, num, COLORS } from '../lab.js';

const root = $('[data-sim="mandelbrot"]');
const canvas = $('[data-canvas]', root);
const ctx = canvas.getContext('2d');
const W = canvas.width, H = canvas.height;
const HOME = { cx: -0.65, cy: 0, w: 3.4 };
const SPOTS = {
  seahorse: { cx: -0.7453, cy: 0.1127, w: 0.012 },
  elephant: { cx: 0.2848, cy: 0.0124, w: 0.018 },
  spiral: { cx: 0.0850517, cy: 0.6111290, w: 0.0009 },
  mini: { cx: -1.7549, cy: 0, w: 0.045 },
};
// Colour stops, cycled smoothly. The first stop is also used (darkened) for the set itself, except Classic and Rainbow, which use black.
const PALETTES = {
  classic: [[0, 7, 100], [32, 107, 203], [237, 255, 255], [255, 170, 0], [0, 2, 0], [0, 7, 100]],
  kookaburra: [[28, 18, 12], [150, 74, 30], [214, 140, 70], [240, 232, 215], [140, 150, 55], [40, 52, 18], [28, 18, 12]],
  greengold: [[4, 50, 28], [20, 110, 50], [255, 196, 20], [255, 244, 200], [255, 196, 20], [20, 110, 50], [4, 50, 28]],
  outback: [[40, 10, 6], [120, 35, 15], [205, 110, 45], [240, 205, 150], [70, 95, 140], [25, 35, 70], [40, 10, 6]],
  christmas: [[10, 40, 22], [180, 20, 30], [255, 210, 90], [255, 250, 235], [30, 110, 60], [10, 40, 22]],
  rainbow: [[110, 0, 160], [30, 60, 230], [0, 190, 220], [40, 200, 60], [250, 230, 30], [255, 130, 0], [230, 20, 40], [110, 0, 160]],
};
let view = { ...HOME }, zooms = 0, values = new Float64Array(W * H), job = 0;

const maxIter = () => Math.min(4000, Math.round(250 + 90 * Math.max(0, Math.log2(HOME.w / view.w))));

/** Escape-time with smooth colouring. Returns -1 for points that never escape. */
function escape(x0, y0, max) {
  // skip the main cardioid and period-2 bulb, which are always inside
  const q = (x0 - 0.25) ** 2 + y0 * y0;
  if (q * (q + x0 - 0.25) <= 0.25 * y0 * y0 || (x0 + 1) ** 2 + y0 * y0 <= 0.0625) return -1;
  let x = 0, y = 0, x2 = 0, y2 = 0, n = 0;
  while (n < max && x2 + y2 <= 65536) { y = 2 * x * y + y0; x = x2 - y2 + x0; x2 = x * x; y2 = y * y; n++; }
  return n === max ? -1 : n + 1 - Math.log2(Math.log(Math.sqrt(x2 + y2)));
}

function paint(rows = [0, H]) {
  const pal = PALETTES[$('[name=palette]', root).value];
  const inside = ['classic', 'rainbow'].includes($('[name=palette]', root).value) ? [0, 0, 0] : pal[0].map(v => v * 0.55);
  // stretch the colour cycle so the visible range shows about three cycles
  const esc = []; for (let i = 0; i < values.length; i += 37) if (values[i] >= 0) esc.push(Math.sqrt(values[i]));
  esc.sort((a, b) => a - b);
  const lo = esc.length ? esc[Math.floor(esc.length * 0.02)] : 0, hi = esc.length ? esc[Math.floor(esc.length * 0.98)] : 1;
  const per = Math.max(1e-9, (hi - lo) / 3), segs = pal.length - 1;
  const img = ctx.createImageData(W, rows[1] - rows[0]), d = img.data;
  for (let j = rows[0], k = 0; j < rows[1]; j++) for (let i = 0; i < W; i++, k += 4) {
    const v = values[j * W + i];
    let c;
    if (v < 0) c = inside;
    else {
      let t = ((Math.sqrt(v) - lo) / per) % 1; if (t < 0) t += 1;
      const s = t * segs, a = Math.floor(s), f = s - a, p = pal[a], r = pal[Math.min(a + 1, segs)];
      c = [p[0] + (r[0] - p[0]) * f, p[1] + (r[1] - p[1]) * f, p[2] + (r[2] - p[2]) * f];
    }
    d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255;
  }
  ctx.putImageData(img, 0, rows[0]);
}

/** Draw in two passes (blocky preview, then full detail), a few rows per frame so the page stays responsive. */
function render() {
  const me = ++job, max = maxIter(), h = view.w * H / W, x0 = view.cx - view.w / 2, y0 = view.cy + h / 2, px = view.w / W;
  $('[data-busy]', root).hidden = false;
  // quick preview at 1/4 resolution
  for (let j = 0; j < H; j += 4) for (let i = 0; i < W; i += 4) {
    const v = escape(x0 + (i + 2) * px, y0 - (j + 2) * px, Math.min(max, 400));
    for (let b = 0; b < 4; b++) for (let a = 0; a < 4; a++) values[(j + b) * W + i + a] = v;
  }
  paint();
  let row = 0;
  const step = () => {
    if (me !== job) return;
    const t0 = performance.now(), start = row;
    while (row < H && performance.now() - t0 < 24) {
      for (let i = 0; i < W; i++) values[row * W + i] = escape(x0 + (i + 0.5) * px, y0 - (row + 0.5) * px, max);
      row++;
    }
    paint([start, row]);
    if (row < H) requestAnimationFrame(step);
    else { paint(); $('[data-busy]', root).hidden = true; }
  };
  requestAnimationFrame(step);
  const mag = HOME.w / view.w;
  $('[data-msg]', root).innerHTML = zooms
    ? `Magnified <b>${mag >= 1e6 ? mag.toExponential(1).replace('e+', ' × 10^') : num(mag)}×</b>, checking each point up to <b>${num(max)}</b> times. ${mag > 3e12 ? 'You\'ve reached the limit of your browser\'s decimal places.' : 'Keep going: there\'s no bottom.'}`
    : 'The whole Mandelbrot set. Tap anywhere near the edge to zoom in.';
}

canvas.addEventListener('click', e => {
  const r = canvas.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
  if (HOME.w / view.w > 3e12) return;
  view.cx += (fx - 0.5) * view.w; view.cy -= (fy - 0.5) * view.w * H / W; view.w /= 4; zooms++;
  render();
});
$('[data-out]', root).addEventListener('click', () => { if (!zooms) return; view.w = Math.min(HOME.w, view.w * 4); zooms = Math.max(0, zooms - 1); if (!zooms) view = { ...HOME }; render(); });
$('[data-reset]', root).addEventListener('click', () => { view = { ...HOME }; zooms = 0; render(); });
$$('[data-spot]', root).forEach(b => b.addEventListener('click', () => {
  view = { ...SPOTS[b.dataset.spot] }; zooms = Math.max(1, Math.round(Math.log(HOME.w / view.w) / Math.log(4))); render();
}));
$('[name=palette]', root).addEventListener('change', () => paint());

/* ---------- measuring the area and the edge ---------- */
const BOX = { x: -2.1, y: -1.4, s: 2.8 }, GRIDS = [32, 64, 128, 256, 512];
function measureGrid(n) {
  const cell = BOX.s / n, inside = new Uint8Array(n * n);
  let count = 0;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++)
    if (escape(BOX.x + (i + 0.5) * cell, BOX.y + (j + 0.5) * cell, 600) < 0) { inside[j * n + i] = 1; count++; }
  let edge = 0;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    if (!inside[j * n + i]) continue;
    if (i === 0 || j === 0 || i === n - 1 || j === n - 1 || !inside[j * n + i - 1] || !inside[j * n + i + 1] || !inside[(j - 1) * n + i] || !inside[(j + 1) * n + i]) edge++;
  }
  return { area: count * cell * cell, edge: edge * cell };
}
function showMeasure(res) {
  const maxA = 3, maxE = Math.max(...res.map(r => r.edge), 1);
  bars($('[data-area]', root), res.map((r, k) => ({ label: `${GRIDS[k]} × ${GRIDS[k]} grid`, value: r.area / maxA, color: COLORS.s1, ref: 1.506 / maxA, text: r.area.toFixed(2) })));
  bars($('[data-edge]', root), res.map((r, k) => ({ label: `${GRIDS[k]} × ${GRIDS[k]} grid`, value: r.edge / maxE, color: COLORS.s2, text: r.edge.toFixed(1) })));
}
$('[data-measure]', root).addEventListener('click', e => {
  const btn = e.currentTarget, res = [];
  btn.disabled = true; $('[data-mmsg]', root).textContent = 'Measuring…';
  const next = k => {
    res.push(measureGrid(GRIDS[k])); showMeasure(res);
    if (k + 1 < GRIDS.length) setTimeout(() => next(k + 1), 30);
    else {
      btn.disabled = false;
      const a = res.at(-1), b = res.at(-2);
      $('[data-mmsg]', root).innerHTML = `With the finest grid the area is about <b>${a.area.toFixed(2)}</b>, barely changed from <b>${b.area.toFixed(2)}</b>. The edge went from <b>${b.edge.toFixed(1)}</b> to <b>${a.edge.toFixed(1)}</b>, and it would keep growing with every finer grid.`;
    }
  };
  setTimeout(() => next(0), 30);
});

render();
