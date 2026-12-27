import { $, $$, rand, pct, bars, COLORS } from '../lab.js';

// Moves: 1 = cooperate, 0 = defect. PAY[mine][theirs] = my points.
const PAY = [[1, 5], [0, 3]];
const S = [
  { id: 'tft', name: 'Tit for Tat', how: 'It starts by cooperating, then copies your last move.', f: (m, o) => o.length ? o[o.length - 1] : 1 },
  { id: 'tf2t', name: 'Tit for Two Tats', how: 'It only hits back after you defect twice in a row.', f: (m, o) => o.length > 1 && !o[o.length - 1] && !o[o.length - 2] ? 0 : 1 },
  { id: 'grim', name: 'Grudger', how: 'It cooperates until you defect once, then never forgives you.', f: (m, o) => o.includes(0) ? 0 : 1 },
  { id: 'coop', name: 'Always Cooperate', how: 'It cooperates whatever you do.', f: () => 1 },
  { id: 'def', name: 'Always Defect', how: 'It defects whatever you do.', f: () => 0 },
  { id: 'rand', name: 'Random', how: 'It tosses a coin every round.', f: () => rand(2) },
];

/* ---------- play it yourself ---------- */
const play = $('[data-play]'), LEN = 10;
let opp, me, them, pts;
const word = m => m ? 'Cooperate' : 'Defect';
function reset() {
  const v = $('[name=opp]', play).value;
  opp = v === 'mystery' ? S[rand(S.length)] : S.find(s => s.id === v);
  me = []; them = []; pts = [0, 0]; show();
}
function move(m) {
  if (me.length >= LEN) return;
  const t = opp.f(them, me);
  me.push(m); them.push(t); pts[0] += PAY[m][t]; pts[1] += PAY[t][m]; show();
}
function show() {
  const n = me.length, over = n >= LEN;
  $('[data-you]', play).textContent = pts[0]; $('[data-them]', play).textContent = pts[1];
  $('[data-log]', play).innerHTML = [['You', me], ['Them', them]].map(([who, a]) => `<div><b>${who}</b>${Array.from({ length: LEN }, (_, i) =>
    i < n ? `<i class="${a[i] ? 'c' : 'd'}" title="Round ${i + 1}: ${word(a[i])}">${a[i] ? 'C' : 'D'}</i>` : '<i></i>').join('')}</div>`).join('');
  $$('[data-move]', play).forEach(b => b.disabled = over);
  $('[data-msg]', play).innerHTML = over
    ? `<b>Game over.</b> You were playing <b>${opp.name}</b>. ${opp.how} You scored ${pts[0]}; cooperating all the way with a cooperative partner scores ${LEN * 3} each.`
    : n ? `Round ${n}: you chose <b>${word(me[n - 1]).toLowerCase()}</b>, they chose <b>${word(them[n - 1]).toLowerCase()}</b>. You get ${PAY[me[n - 1]][them[n - 1]]}, they get ${PAY[them[n - 1]][me[n - 1]]}.`
      : `Round 1 of ${LEN}. You both choose at the same time.`;
}
$$('[data-move]', play).forEach(b => b.addEventListener('click', () => move(+b.dataset.move)));
$('[name=opp]', play).addEventListener('change', reset);
$('[data-new]', play).addEventListener('click', reset);
reset();

/* ---------- round-robin tournament ---------- */
const root = $('[data-sim="prisoners-dilemma"]');
const ROUNDS = [1, 2, 5, 10, 20, 50, 100, 200];
const COL = { tft: COLORS.s1, tf2t: COLORS.s3, grim: COLORS.s4, coop: '#7a5fd6', def: COLORS.s2, rand: '#8a84a3' };
function match(a, b, n, noise) {
  const A = [], B = []; let x = 0, y = 0;
  for (let i = 0; i < n; i++) {
    let p = a.f(A, B), q = b.f(B, A);
    if (Math.random() < noise) p = 1 - p;
    if (Math.random() < noise) q = 1 - q;
    x += PAY[p][q]; y += PAY[q][p]; A.push(p); B.push(q);
  }
  return [x / n, y / n];
}
function run() {
  const n = ROUNDS[+$('[name=rounds]', root).value], noise = +$('[name=noise]', root).value / 100;
  $('[data-roundsv]', root).textContent = n; $('[data-noisev]', root).textContent = noise ? pct(noise, 0) : 'never';
  const reps = Math.max(60, Math.min(3000, Math.round(12000 / n))), k = S.length;
  const M = S.map(() => new Array(k).fill(0));
  for (let r = 0; r < reps; r++) for (let i = 0; i < k; i++) for (let j = i; j < k; j++) {
    const [x, y] = match(S[i], S[j], n, noise);
    if (i === j) M[i][j] += (x + y) / 2 / reps; else { M[i][j] += x / reps; M[j][i] += y / reps; }
  }
  const avg = M.map(r => r.reduce((a, b) => a + b) / k);
  const order = S.map((_, i) => i).sort((a, b) => avg[b] - avg[a]);
  bars($('[data-out]', root), order.map(i => ({ label: S[i].name, value: avg[i] / 5, color: COL[S[i].id], text: avg[i].toFixed(2) })));
  $('[data-table]', root).innerHTML = `<table class="pdm"><thead><tr><th>Average points for…</th>${order.map(j => `<th class="n">vs ${S[j].name}</th>`).join('')}</tr></thead><tbody>${order.map(i =>
    `<tr><th>${S[i].name}</th>${order.map(j => `<td class="n" style="background:rgba(42,120,214,${(M[i][j] / 5 * 0.45).toFixed(2)})">${M[i][j].toFixed(2)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const [w, second] = order, close = avg[w] - avg[second] < 0.03, meanWins = S[w].id === 'def';
  const msg = $('[data-msg]', root);
  msg.className = 'verdict ' + (meanWins ? 'warn' : 'ok');
  msg.innerHTML = (close ? `Too close to call: <b>${S[w].name}</b> and <b>${S[second].name}</b> are almost level.` : `<b>${S[w].name}</b> comes out on top.`) + ' ' +
    (n <= 2 ? 'With so few rounds there is little or no future to protect, so defecting pays.'
      : noise >= 0.04 ? 'With this many mistakes it\'s hard to tell a slip from an attack, and trust is hard to keep going.'
      : noise ? 'Mistakes set off revenge between Tit for Tat players, and one slip ends a Grudger\'s goodwill for good. Forgiving players lose less.'
      : n >= 10 ? 'Partners who cooperate earn 3 points a round from each other, while Always Defect soon runs out of people to exploit.'
      : 'The game is just long enough for hitting back to matter.');
}
$$('input', root).forEach(i => i.addEventListener('input', run));
$('[data-run]', root).addEventListener('click', run);
run();
