import { $, num } from '../lab.js';

const root = $('[data-sim="falsifiability"]');

/* ---------- Swans ---------- */
const sw = $('[data-swans]', root), lake = $('[data-lake]', sw), place = $('select[name=place]', sw);
// chance each swan is black: none in Europe, a rare few somewhere new, all of them on the Swan River
const BLACK = { eu: 0, new: 0.001, wa: 1 };
const SHOW = 240;
let white, black, firstBlackAt;

function reset() { white = 0; black = 0; firstBlackAt = 0; lake.innerHTML = ''; draw(); }
function draw() {
  $('[data-stats]', sw).innerHTML =
    `<div class="stat s1"><small>White swans seen</small><b>${num(white)}</b></div>` +
    `<div class="stat s2"><small>Black swans seen</small><b>${num(black)}</b></div>`;
  const c = $('[data-claim]', sw);
  if (black) {
    c.className = 'msg verdict warn';
    c.innerHTML = `✘ <b>"All swans are white" is disproved.</b> ${firstBlackAt > 1 ? `It took ${num(firstBlackAt - 1)} white swans to get here, and one black swan to undo them all.` : 'The very first swan was enough.'}`;
  } else if (white) {
    c.className = 'msg verdict ok';
    c.innerHTML = `Still standing after ${num(white)} white swan${white > 1 ? 's' : ''}, but <b>not proven</b>. The next swan could still be black.`;
  } else { c.className = 'msg verdict'; c.textContent = 'Spot some swans to test the claim.'; }
}
function spot(n) {
  const p = BLACK[place.value];
  let html = '';
  for (let i = 0; i < n; i++) {
    const isBlack = Math.random() < p;
    if (isBlack) { black++; if (!firstBlackAt) firstBlackAt = white + black; } else white++;
    html += `<i${isBlack ? ' class="b"' : ''}></i>`;
  }
  lake.insertAdjacentHTML('beforeend', html);
  while (lake.children.length > SHOW) lake.firstChild.remove();
  draw();
}
sw.addEventListener('click', e => {
  const b = e.target.closest('[data-spot]');
  if (b) spot(+b.dataset.spot);
  if (e.target.closest('[data-clear]')) reset();
});
place.addEventListener('change', reset);
reset();

/* ---------- Testable or not? ---------- */
const CLAIMS = [
  ['All swans are white.', true, 'One black swan would prove it wrong, and in 1697 one did.'],
  ['Water boils at a lower temperature at the top of a mountain.', true, 'Take a thermometer and a pot up a mountain. If it boiled at 100 °C, the claim would be sunk. (It boils at about 90 °C at 3,000 m.)'],
  ['A hammer and a feather dropped together with no air will land at the same moment.', true, 'If the hammer landed first, the claim would be wrong. Astronaut David Scott tried it on the Moon in 1971, and they landed together.'],
  ['This coin is fair.', true, 'One flip can\'t disprove it, but 1,000 flips with 700 heads would count heavily against it. It\'s testable, just in bulk.'],
  ['There\'s a dragon in my garage, but it\'s invisible, silent, floats and breathes cold fire.', false, 'Every test (looking, listening, flour for footprints, a heat camera) is ruled out in advance, so no observation could ever count against it.'],
  ['My lucky socks help my team win, unless the other side has more luck.', false, 'A win "proves" the socks work and a loss "proves" the other side was luckier. No result could count against it.'],
  ['Something important will happen to you soon.', false, 'With no "what" or "when", anything at all counts as a hit, so it can never miss.'],
  ['Everything happens for a reason.', false, 'Whatever happens, a reason can be found afterwards. It may be comforting, but no observation could test it.'],
];
const sorter = $('[data-sorter]', root), list = $('[data-claims]', sorter);
let answers;

function deal() {
  answers = {};
  const order = CLAIMS.map((_, i) => i).sort(() => Math.random() - 0.5);
  list.innerHTML = order.map(i => `<li data-i="${i}"><p>${CLAIMS[i][0]}</p>
<div class="row"><button type="button" class="chip" data-a="1">Could be proven wrong</button><button type="button" class="chip" data-a="0">Nothing could prove it wrong</button></div>
<p class="msg" data-res></p></li>`).join('');
  score();
}
function score() {
  const done = Object.keys(answers).length, right = Object.values(answers).filter(Boolean).length;
  $('[data-score]', sorter).innerHTML =
    `<div class="stat s1"><small>Answered</small><b>${done} of ${CLAIMS.length}</b></div>` +
    `<div class="stat"><small>Right</small><b>${right}</b></div>`;
}
list.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'), li = b && b.closest('li');
  if (!li || li.dataset.i in answers) return;
  const i = +li.dataset.i, [, testable, why] = CLAIMS[i], ok = (b.dataset.a === '1') === testable;
  answers[i] = ok;
  b.setAttribute('aria-pressed', 'true');
  const r = $('[data-res]', li);
  r.className = `msg verdict ${ok ? 'ok' : 'warn'}`;
  r.innerHTML = `${ok ? '✔ Right.' : '✘ Not quite.'} <b>${testable ? 'Testable.' : 'Can\'t be tested.'}</b> ${why}`;
  score();
});
$('[data-again]', sorter).addEventListener('click', deal);
deal();
