import { $, rand, pct, num, bars, COLORS } from '../lab.js';

/* ---------- flip a coin ---------- */
const play = $('[data-flip]').closest('.lab');
let flips = '';
const after = { n: 0, tails: 0 }; // flips that came right after 3+ heads
function show() {
  const shown = flips.slice(-60);
  $('[data-flips]', play).innerHTML = [...shown].map(c => `<span class="coin ${c}">${c}</span>`).join('');
  const m = flips.match(/(H+|T+)$/);
  const run = m ? m[0].length : 0, side = m && m[0][0] === 'H' ? 'heads' : 'tails';
  $('[data-streak]', play).innerHTML = !flips ? 'Flip a few times and watch for streaks.'
    : run >= 3 ? `<b>${run} ${side} in a row!</b> The next flip is still 50/50.` : `${num(flips.length)} flips so far.`;
  $('[data-after]', play).innerHTML = after.n ? `After a run of 3 or more heads, the next flip was tails <b>${after.tails} of ${after.n}</b> times (${pct(after.tails / after.n, 0)}).` : '';
}
function flipOnce() {
  const c = Math.random() < 0.5 ? 'H' : 'T';
  if (/HHH$/.test(flips)) { after.n++; if (c === 'T') after.tails++; }
  flips += c;
}
$('[data-flip]', play).addEventListener('click', () => { flipOnce(); show(); });
$('[data-flip10]', play).addEventListener('click', () => { for (let i = 0; i < 10; i++) flipOnce(); show(); });
$('[data-reset]', play).addEventListener('click', () => { flips = ''; after.n = after.tails = 0; show(); });

/* ---------- a million flips: what follows a streak? ---------- */
const big = $('[data-run]').closest('.lab');
function runBig() {
  const n = +$('select[name=n]', big).value, K = 8;
  const seen = Array(K + 1).fill(0), tails = Array(K + 1).fill(0);
  let run = 0;
  for (let i = 0; i < n; i++) {
    const h = Math.random() < 0.5;
    for (let k = 1; k <= Math.min(run, K); k++) { seen[k]++; if (!h) tails[k]++; }
    run = h ? run + 1 : 0;
  }
  bars($('[data-bars]', big), Array.from({ length: K }, (_, j) => {
    const k = j + 1, f = seen[k] ? tails[k] / seen[k] : 0;
    return { label: `After ${k} head${k > 1 ? 's' : ''}`, value: f, ref: 0.5, color: COLORS.s1, text: `${pct(f)} tails <small>(${num(seen[k])} times)</small>` };
  }));
}
$('[data-run]', big).addEventListener('click', runBig);
$('select[name=n]', big).addEventListener('change', runBig);
runBig();

/* ---------- hot and cold lotto numbers ---------- */
const lot = $('[data-lotto]').closest('.lab');
function draw6() { const s = new Set(); while (s.size < 6) s.add(rand(45)); return [...s]; }
function runLotto() {
  const draws = +$('select[name=draws]', lot).value, W = 50;
  const hist = [], count = Array(45).fill(0);
  const score = { cold: 0, hot: 0, random: 0 }, six = { cold: 0, hot: 0, random: 0 };
  for (let i = 0; i < W; i++) { const d = draw6(); hist.push(d); d.forEach(x => count[x]++); }
  for (let i = 0; i < draws; i++) {
    const order = [...count.keys()].sort((a, b) => count[a] - count[b] || Math.random() - 0.5);
    const picks = { cold: order.slice(0, 6), hot: order.slice(-6), random: draw6() };
    const d = new Set(draw6());
    for (const k in picks) { const m = picks[k].filter(x => d.has(x)).length; score[k] += m; if (m >= 3) six[k]++; }
    hist.push([...d]); d.forEach(x => count[x]++); hist.shift().forEach(x => count[x]--);
  }
  const row = (k, t) => `<div class="stat"><small>${t}</small><b>${(score[k] / draws).toFixed(3)}</b><small>average matches · 3+ matches ${pct(six[k] / draws, 2)}</small></div>`;
  $('[data-lotto-out]', lot).innerHTML = row('cold', '❄️ Cold numbers') + row('hot', '🔥 Hot numbers') + row('random', '🎲 Random picks');
}
$('[data-lotto]', lot).addEventListener('click', runLotto);
runLotto();
