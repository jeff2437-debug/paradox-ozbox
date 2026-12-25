import { $, $$, lineChart, seeded, COLORS } from '../lab.js';

// Social force model of a crowd leaving a room (after Helbing, Farkas & Vicsek, Nature 2000).
// Each person steers for the door at the speed they'd like to go, keeps a little distance from others,
// and, once bodies touch, is pushed apart and rubbed by friction. The friction is what jams the door.
const root = $('[data-sim="faster-is-slower"]');
const N = 100, DOOR = 0.9, GOAL = 90, LIMIT = 240, STEADY = 2, PLAY = 8;
const PILLARS = { none: null, slim: { d: 1, off: 0, r: 0.25 }, wide: { d: 1.5, off: 0, r: 0.4 } };
const M = 80, A = 2000, B = 0.08, KN = 1.2e5, KT = 2.4e5, TAU = 0.5, DT = 0.002, ROOM = 10;
function makeRoom(n, v0, pillar, seed, door = 1) {
  const r = seeded(seed), x = new Float64Array(n), y = new Float64Array(n), vx = new Float64Array(n), vy = new Float64Array(n);
  const R = new Float64Array(n), fx = new Float64Array(n), fy = new Float64Array(n), gone = new Uint8Array(n), press = new Float64Array(n), jig = new Float64Array(n);
  let k = 0;
  const cy = ROOM / 2, y1 = cy - door / 2, y2 = cy + door / 2;
  const P = pillar && { x: ROOM - pillar.d, y: cy + pillar.off, r: pillar.r };
  for (let i = 0; i < n; i++) {
    R[i] = 0.25 + 0.1 * r();
    for (let t = 0; t < 4000; t++) {
      x[i] = 0.4 + r() * (ROOM - 2.6); y[i] = 0.4 + r() * (ROOM - 0.8);
      let ok = true;
      for (let j = 0; j < i && ok; j++) ok = Math.hypot(x[i] - x[j], y[i] - y[j]) > R[i] + R[j];
      if (ok) break;
    }
  }
  const st = { x, y, vx, vy, R, gone, press, out: 0, t: 0, times: [], P };
  const push = (i, dx, dy, d, rad, ox, oy) => { // force on i from a fixed surface point/disc
    const nx = dx / d, ny = dy / d, g = rad - d;
    let f = A * Math.exp(g / B);
    if (g > 0) { f += KN * g; const vt = -vx[i] * -ny + -vy[i] * nx; fx[i] += KT * g * vt * -ny; fy[i] += KT * g * vt * nx; }
    fx[i] += f * nx; fy[i] += f * ny; if (g > 0) press[i] += KN * g;
  };
  st.step = () => {
    fx.fill(0); fy.fill(0); press.fill(0);
    if (k++ % 250 === 0) for (let i = 0; i < n; i++) jig[i] = (r() - 0.5) * 0.9; // people shuffle and wriggle a little
    for (let i = 0; i < n; i++) {
      if (gone[i]) continue;
      // aim: straight at the door opening, clear of the frame
      const m = R[i] + 0.02; const ty = Math.min(y2 - m, Math.max(y1 + m, y[i]));
      let ex = (x[i] < ROOM ? ROOM + 0.3 : x[i] + 1) - x[i], ey = ty - y[i];
      if (P && x[i] < P.x + P.r * 0.5) { // steer round the pillar
        const px = P.x - x[i], py = P.y - y[i], L = Math.hypot(ex, ey), along = (px * ex + py * ey) / L, side = (ex * py - ey * px) / L;
        const need = P.r + R[i] + 0.05;
        if (along > 0 && Math.abs(side) < need) { const s = y[i] > P.y ? 1 : -1; const gx = P.x - ey / L * s * need, gy = P.y + ex / L * s * need; ex = gx - x[i]; ey = gy - y[i]; }
      }
      { const c = Math.cos(jig[i]), s = Math.sin(jig[i]), t = ex * c - ey * s; ey = ex * s + ey * c; ex = t; }
      const e = Math.hypot(ex, ey) || 1;
      fx[i] += M * (v0 * ex / e - vx[i]) / TAU; fy[i] += M * (v0 * ey / e - vy[i]) / TAU;
      for (let j = i + 1; j < n; j++) {
        if (gone[j]) continue;
        const dx = x[i] - x[j]; if (dx > 1.3 || dx < -1.3) continue;
        const dy = y[i] - y[j]; if (dy > 1.3 || dy < -1.3) continue;
        const d = Math.sqrt(dx * dx + dy * dy) || 1e-6, nx = dx / d, ny = dy / d, g = R[i] + R[j] - d;
        let f = A * Math.exp(g / B), ax, ay;
        if (g > 0) { f += KN * g; press[i] += KN * g; press[j] += KN * g; const vt = (vx[j] - vx[i]) * -ny + (vy[j] - vy[i]) * nx, s = KT * g * vt; ax = f * nx - s * ny; ay = f * ny + s * nx; }
        else { ax = f * nx; ay = f * ny; }
        fx[i] += ax; fy[i] += ay; fx[j] -= ax; fy[j] -= ay;
      }
      if (x[i] < 1) push(i, x[i], 0, x[i], R[i]);
      if (y[i] < 1) push(i, 0, y[i], y[i], R[i]);
      if (y[i] > ROOM - 1) push(i, 0, y[i] - ROOM, ROOM - y[i], R[i]);
      if (x[i] > ROOM - 1 && x[i] < ROOM + 1) {
        if (x[i] < ROOM && (y[i] < y1 || y[i] > y2)) push(i, x[i] - ROOM, 0, ROOM - x[i], R[i]);
        else for (const c of [y1, y2]) { const dx = x[i] - ROOM, dy = y[i] - c, d = Math.hypot(dx, dy); push(i, dx, dy, d, R[i]); }
      }
      if (P) { const dx = x[i] - P.x, dy = y[i] - P.y, d = Math.hypot(dx, dy); if (d < P.r + 1) push(i, dx, dy, d, R[i] + P.r); }
    }
    for (let i = 0; i < n; i++) {
      if (gone[i]) continue;
      vx[i] += fx[i] / M * DT; vy[i] += fy[i] / M * DT;
      const s = Math.hypot(vx[i], vy[i]), cap = Math.max(1.3 * v0, 1); if (s > cap) { vx[i] *= cap / s; vy[i] *= cap / s; }
      x[i] += vx[i] * DT; y[i] += vy[i] * DT;
      if (x[i] > ROOM + 0.4) { gone[i] = 1; st.out++; st.times.push(st.t); }
    }
    st.t += DT;
  };
  return st;
}

const word = v => v < 1.5 ? 'an unhurried walk' : v < 2.5 ? 'a very brisk walk' : v < 3.5 ? 'in a hurry' : v < 5 ? 'pushing' : v < 6.5 ? 'pushing hard' : 'shoving';
const secs = t => t >= LIMIT ? `over ${LIMIT} s` : Math.round(t) + ' s';

/* ---------- drawing ---------- */
const views = $$('canvas', root);
function draw(cv, st) {
  const w = cv.clientWidth || 300, dpr = Math.min(2, window.devicePixelRatio || 1);
  if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(w * dpr * 10 / 11.2); }
  const c = cv.getContext('2d'), k = cv.width / 11.2;
  c.setTransform(k, 0, 0, k, 0.1 * k, 0); c.clearRect(-1, 0, 13, 11);
  c.lineWidth = 0.14; c.strokeStyle = '#3b3557'; c.beginPath();
  c.moveTo(ROOM, ROOM / 2 - DOOR / 2); c.lineTo(ROOM, 0.07); c.lineTo(0, 0.07); c.lineTo(0, ROOM - 0.07); c.lineTo(ROOM, ROOM - 0.07); c.lineTo(ROOM, ROOM / 2 + DOOR / 2); c.stroke();
  if (st.P) { c.fillStyle = '#3b3557'; c.beginPath(); c.arc(st.P.x, st.P.y, st.P.r, 0, 7); c.fill(); }
  for (let i = 0; i < N; i++) {
    if (st.gone[i]) continue;
    const s = Math.min(1, st.show[i] / 4000); // 0 = free, 1 = tightly packed
    c.fillStyle = s < 0.08 ? '#2a78d6' : s < 0.35 ? '#eda100' : '#eb6834';
    c.beginPath(); c.arc(st.x[i], st.y[i], st.R[i] * 0.95, 0, 7); c.fill();
  }
}

/* ---------- charts ---------- */
const SERIES = [{ name: 'Steady crowd', short: 'Steady', color: COLORS.s1 }, { name: 'Your crowd', short: 'Yours', color: COLORS.s2 }];
const outChart = lineChart($('[data-chart]', root), {
  series: SERIES, xLabel: 'Seconds', label: 'People out of the room over time', yMax: N, yFmt: v => Math.round(v) + '', xFmt: x => Math.round(x / 2) + '', xTip: x => `After ${x / 2} s`,
});
// Typical (median) time for 90 of 100 people to get out, over 20 runs of this same model at each speed: 1, 1.5, 2 ... 8 m/s.
const TYPICAL = {
  none: [135,89,73,69,75,79,83,86,94,101,109,106,116,108,114],
  slim: [138,87,71,66,63,67,66,70,73,77,79,82,85,88,93],
  wide: [202,96,82,83,90,99,109,113,123,124,125,127,132,133,126],
};
const curve = lineChart($('[data-curve]', root), {
  series: [{ name: 'No pillar', short: 'None', color: COLORS.s2 }, { name: 'Slim pillar, close to the door', short: 'Slim', color: COLORS.s3 }, { name: 'Wide pillar, further back', short: 'Wide', color: '#7a5fd6' }],
  xLabel: 'Speed each person tries to go (m/s)', label: 'Typical time to get 90 people out, by how hard they push', yMax: 240,
  yFmt: v => Math.round(v) + ' s', xFmt: x => (x + 1) / 2 + '', xTip: x => `Trying for ${(x + 1) / 2} m/s`,
});
curve.update([TYPICAL.none, TYPICAL.slim, TYPICAL.wide], 15);

/* ---------- running ---------- */
let token = 0;
function run() {
  const me = ++token, v = +$('[name=speed]', root).value, p = $('[name=pillar]', root).value;
  label(v);
  const seed = Math.floor(Math.random() * 1e9);
  const rooms = [makeRoom(N, STEADY, null, seed, DOOR), makeRoom(N, v, PILLARS[p], seed, DOOR)];
  rooms.forEach(st => { st.log = []; st.end = 0; st.show = new Float64Array(N); });
  const msg = $('[data-msg]', root); msg.className = 'verdict'; msg.textContent = 'Everyone is heading for the door…';
  $('[data-out]', root).innerHTML = stats(rooms);
  let clock = 0, last = 0, frames = 0;
  const tick = now => {
    if (me !== token) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now;
    const target = clock + dt * PLAY, t0 = performance.now();
    while (clock < target && performance.now() - t0 < 14) { // slower devices just play back more slowly
      for (let k = 0; k < 10; k++) for (const st of rooms) if (!st.end) advance(st);
      clock += 10 * DT;
    }
    rooms.forEach((st, i) => { for (let j = 0; j < N; j++) st.show[j] += (st.press[j] - st.show[j]) * 0.2; draw(views[i], st); });
    const done = rooms.every(st => st.end);
    if (frames++ % 6 === 0 || done) {
      const len = Math.max(...rooms.map(st => st.log.length));
      outChart.update(rooms.map(st => st.log), Math.max(120, len));
      $('[data-out]', root).innerHTML = stats(rooms);
    }
    if (done) report(rooms, v, p); else requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
function advance(st) {
  st.step();
  if (st.t >= (st.log.length + 1) * 0.5) st.log.push(st.out);
  if (st.out >= GOAL || st.t >= LIMIT) { st.end = st.t; st.log.push(st.out); }
}
const stats = rooms => rooms.map((st, i) => `<div class="stat s${i + 1}"><small>${SERIES[i].name}: ${st.end ? 'time for 90 to get out' : 'clock'}</small><b>${st.end ? secs(st.end) : Math.round(st.t) + ' s'}</b><small>${st.out} out, ${(st.t > 1 ? st.out / st.t : 0).toFixed(1)} people a second</small></div>`).join('');
function report([a, b], v, p) {
  const msg = $('[data-msg]', root), gap = Math.round(b.end - a.end), typical = TYPICAL[p][Math.round(v * 2 - 2)];
  const usual = ` In 20 test runs at this setting, the typical time was ${typical} s, against ${TYPICAL.none[2]} s for the steady crowd.`;
  if (v <= STEADY) {
    msg.className = 'verdict ok';
    msg.innerHTML = (v < STEADY ? 'Going this gently, the door is never overloaded, but people simply take longer to reach it and pass through.' : 'Both crowds are moving at the same speed, so the difference is down to chance and any pillar.') + usual;
  } else if (gap > 3) {
    msg.className = 'verdict warn';
    msg.innerHTML = `<b>Faster is slower:</b> your crowd tried to go ${(v / STEADY).toFixed(1).replace('.0', '')} times as fast and took <b>${gap} seconds longer</b>.` + usual;
  } else {
    msg.className = 'verdict ok';
    msg.innerHTML = (gap < -3 ? `Your crowd got out ${-gap} seconds sooner this time.` : 'Too close to call this time: trying harder gained almost nothing.') + usual;
  }
}
function label(v) { $('[data-speedv]', root).textContent = `${v} m/s, ${word(v)}`; curve.setMarker(Math.round(v * 2 - 1)); }
root.addEventListener('input', e => { if (e.target.name === 'speed') label(+e.target.value); });
root.addEventListener('change', e => { if (e.target.name) run(); });
$('[data-run]', root).addEventListener('click', run);
run();
