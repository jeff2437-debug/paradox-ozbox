import { $, svgEl, bars, num, COLORS } from '../lab.js';

const root = $('[data-sim="survivorship"]');
const svg = $('[data-plot]', root);

// Bomber seen from above, nose up. Each zone has a test, a chance that one hit there downs the plane, and a shape to draw.
const CX = 200;
const engineXs = [95, 145, 255, 305];
const inFuselage = (x, y) => ((x - CX) / 22) ** 2 + ((y - 205) / 180) ** 2 <= 1;
const wingSpan = (x, y) => { const d = Math.abs(x - CX); return d <= 175 && y >= 168 + d * 0.06 && y <= 232 - d * 0.12; };
const inEngine = (x, y) => engineXs.some(ex => ((x - ex) / 13) ** 2 + ((y - 168) / 24) ** 2 <= 1);
const inTailplane = (x, y) => { const d = Math.abs(x - CX); return d <= 82 && y >= 350 + d * 0.15 && y <= 378; };
const ZONES = [
  { key: 'cockpit', name: 'Cockpit', kill: 0.75, test: (x, y) => inFuselage(x, y) && y < 80 },
  { key: 'engines', name: 'Engines', kill: 0.75, test: inEngine },
  { key: 'tail', name: 'Tail', kill: 0.15, test: (x, y) => inTailplane(x, y) || (inFuselage(x, y) && y > 345) },
  { key: 'body', name: 'Body', kill: 0.04, test: inFuselage },
  { key: 'wings', name: 'Wings', kill: 0.04, test: wingSpan },
];
const zoneOf = (x, y) => ZONES.findIndex(z => z.test(x, y));
const BOX = [25, 25, 375, 385];

// area share of each zone, from a fine grid
const area = ZONES.map(() => 0);
for (let x = BOX[0]; x < BOX[2]; x += 1.5) for (let y = BOX[1]; y < BOX[3]; y += 1.5) { const z = zoneOf(x, y); if (z >= 0) area[z]++; }
const areaTotal = area.reduce((a, b) => a + b, 0);

function drawPlane() {
  svg.innerHTML = '';
  const body = { fill: '#e6e2f0', stroke: '#8a84a3', 'stroke-width': 1.5 };
  const wingPts = [[CX - 175, 168 + 175 * 0.06], [CX, 168], [CX + 175, 168 + 175 * 0.06], [CX + 175, 232 - 175 * 0.12], [CX, 232], [CX - 175, 232 - 175 * 0.12]];
  const tailPts = [[CX - 82, 350 + 82 * 0.15], [CX, 350], [CX + 82, 350 + 82 * 0.15], [CX + 82, 378], [CX - 82, 378]];
  svg.append(svgEl('polygon', { points: wingPts.join(' '), ...body }), svgEl('polygon', { points: tailPts.join(' '), ...body }));
  for (const ex of engineXs) svg.append(svgEl('ellipse', { cx: ex, cy: 168, rx: 13, ry: 24, ...body, fill: '#d3cfe0' }));
  svg.append(svgEl('ellipse', { cx: CX, cy: 205, rx: 22, ry: 180, ...body }));
  svg.append(svgEl('path', { d: `M${CX - 17} 80 Q${CX} 72 ${CX + 17} 80`, fill: 'none', stroke: '#8a84a3', 'stroke-width': 1.5 }));
  const g = svgEl('g'); svg.append(g); return g;
}

let dots, planes = [], picked = null;
const rnd = Math.random;
function poisson(mean) { let k = 0, p = Math.exp(-mean), s = p; const u = rnd(); while (u > s) { k++; p *= mean / k; s += p; } return k; }
function fly(n) {
  for (let i = 0; i < n; i++) {
    const hits = [], k = Math.max(1, poisson(4));
    let lost = false;
    while (hits.length < k) {
      const x = BOX[0] + rnd() * (BOX[2] - BOX[0]), y = BOX[1] + rnd() * (BOX[3] - BOX[1]), z = zoneOf(x, y);
      if (z < 0) continue;
      hits.push([x, y, z]);
      if (rnd() < ZONES[z].kill) lost = true;
    }
    planes.push({ hits, lost });
  }
}

const MAXDOTS = 2500;
function draw() {
  dots.innerHTML = '';
  const showLost = picked !== null && $('[name=showlost]', root).checked;
  const back = planes.filter(p => !p.lost), lost = planes.filter(p => p.lost);
  const list = [...back.flatMap(p => p.hits.map(h => [h, COLORS.s1])), ...(showLost ? lost.flatMap(p => p.hits.map(h => [h, COLORS.s2])) : [])];
  const step = Math.max(1, Math.ceil(list.length / MAXDOTS));
  for (let i = 0; i < list.length; i += step) { const [[x, y], c] = list[i]; dots.append(svgEl('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 2.6, fill: c, 'fill-opacity': 0.75 })); }
  $('[data-lostkey]', root).hidden = !showLost;
  $('[data-out]', root).innerHTML = planes.length ?
    `<div class="stat"><small>Bombers sent out</small><b>${num(planes.length)}</b></div>` +
    `<div class="stat s1"><small>Came home</small><b>${num(back.length)}</b></div>` +
    `<div class="stat s2"><small>Lost</small><b>${picked === null ? '?' : num(lost.length)}</b></div>` : '';
  // holes per zone compared with the zone's share of the plane's area: 1× means "as many as its size suggests"
  const ratio = group => { const c = ZONES.map(() => 0); let t = 0; for (const p of group) for (const h of p.hits) { c[h[2]]++; t++; } return c.map((v, z) => t ? (v / t) / (area[z] / areaTotal) : 0); };
  const rb = ratio(back), ra = ratio(planes), top = Math.max(2, ...rb, ...ra);
  const items = [];
  ZONES.forEach((z, i) => {
    items.push({ label: `${z.name}${showLost ? ', came home' : ''}`, value: rb[i] / top, ref: 1 / top, color: COLORS.s1, text: `${rb[i].toFixed(1)}×` });
    if (showLost) items.push({ label: `${z.name}, all planes`, value: ra[i] / top, ref: 1 / top, color: COLORS.s4, text: `${ra[i].toFixed(1)}×` });
  });
  const box = $('[data-bars]', root);
  if (planes.length) { box.innerHTML = '<h3>Holes per part, compared with its size</h3><div></div><p class="hint">1.0× means a part has as many holes as its size would suggest. Under 1× means fewer holes than its fair share.</p>'; bars(box.lastElementChild.previousElementSibling, items); }
  else box.innerHTML = '';
}

function verdict() {
  const z = ZONES[picked];
  const lost = planes.filter(p => p.lost), hitVital = lost.filter(p => p.hits.some(h => h[2] <= 1)).length;
  const share = lost.length ? Math.round(hitVital / lost.length * 100) : 0;
  const good = picked <= 1;
  $('[data-result]', root).innerHTML = (good
    ? `<b>Good call.</b> The ${z.name.toLowerCase()} look clean on the planes that came home because the planes hit there mostly didn't come home.`
    : `<b>That's where the holes are, but it's the wrong place.</b> Planes hit in the ${z.name.toLowerCase()} usually survive, which is exactly why you can see those holes.`) +
    ` The orange dots are the lost planes: ${share}% of them were hit in the engines or cockpit. The armour belongs where the returning planes have the fewest holes.`;
}

function reset() {
  planes = []; picked = null; dots = drawPlane();
  $('[data-pick]', root).hidden = true; $('[data-showwrap]', root).hidden = true; $('[data-result]', root).textContent = '';
  $('[data-msg]', root).textContent = 'Send out a squadron and look at where the returning planes were hit.';
  $('[data-zones]', root).querySelectorAll('button').forEach(b => { b.disabled = false; b.classList.add('alt'); });
  draw();
}

$('[data-zones]', root).innerHTML = ZONES.map((z, i) => `<button type="button" class="btn alt" data-z="${i}">${z.name}</button>`).join('');
$('[data-zones]', root).addEventListener('click', e => {
  const b = e.target.closest('[data-z]'); if (!b || picked !== null) return;
  picked = +b.dataset.z;
  $('[data-zones]', root).querySelectorAll('button').forEach(x => { x.disabled = x !== b; if (x === b) x.classList.remove('alt'); });
  $('[data-showwrap]', root).hidden = false; $('[name=showlost]', root).checked = true;
  verdict(); draw();
});
$('[data-fly]', root).addEventListener('click', () => {
  fly(100);
  const back = planes.filter(p => !p.lost).length;
  $('[data-msg]', root).textContent = picked === null
    ? `${num(back)} of ${num(planes.length)} bombers came home. Only their holes can be counted. Fly more missions, or decide where the armour goes.`
    : `${num(planes.length)} bombers flown so far.`;
  $('[data-pick]', root).hidden = false;
  if (picked !== null) verdict();
  draw();
});
$('[name=showlost]', root).addEventListener('change', draw);
$('[data-reset]', root).addEventListener('click', reset);
reset();
