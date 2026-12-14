import { $, rand } from '../lab.js';

const near = (x, y) => Math.abs(x - y) < 1e-9;
const isEven = x => Number.isInteger(x) && x % 2 === 0;
// Every rule fits 2, 4, 6
const RULES = {
  up2: ['Each number is 2 more than the one before', (a, b, c) => near(b - a, 2) && near(c - b, 2)],
  even2: ['Even numbers going up by 2', (a, b, c) => [a, b, c].every(isEven) && near(b - a, 2) && near(c - b, 2)],
  inc: ['Each number is bigger than the one before', (a, b, c) => a < b && b < c],
  avg: ['The middle number is halfway between the other two', (a, b, c) => near(2 * b, a + c)],
  even: ['All three are even', (a, b, c) => [a, b, c].every(isEven)],
  diff: ['All three are different', (a, b, c) => !near(a, b) && !near(b, c) && !near(a, c)],
  last: ['The last number is the biggest', (a, b, c) => c > a && c > b],
  ends: ['The first number is smaller than the last', (a, b, c) => a < c],
};
const HIDDEN = ['avg', 'even', 'diff', 'last', 'ends'];
const fits = (id, t) => RULES[id][1](...t);
const show = t => t.map(x => x.toLocaleString('en-AU')).join(', ');

const lab = $('[data-form]').closest('.lab');
const form = $('[data-form]', lab), log = $('[data-log]', lab);
let truth, tests, guessed;

function stats() {
  const yes = tests.filter(t => t.ok).length;
  $('[data-stats]', lab).innerHTML =
    `<div class="stat s1"><small>Tests you've tried</small><b>${tests.length}</b></div>` +
    `<div class="stat"><small>Answered ✔ yes</small><b>${yes}</b></div>` +
    `<div class="stat s2"><small>Answered ✘ no</small><b>${tests.length - yes}</b></div>`;
}

function reset(first) {
  truth = first ? 'inc' : HIDDEN.filter(id => id !== truth)[rand(HIDDEN.length - (HIDDEN.includes(truth) ? 1 : 0))];
  tests = []; guessed = null;
  log.innerHTML = `<tr><td>2, 4, 6</td><td class="yes">✔ Yes</td><td data-tell hidden></td></tr>`;
  $('[data-tellhead]', lab).hidden = true;
  $('[data-msg]', lab).textContent = '';
  $('[data-verdict]', lab).textContent = '';
  $('[data-verdict]', lab).className = 'msg';
  $('[data-guesses]', lab).innerHTML = Object.entries(RULES).map(([id, [t]]) => `<button type="button" class="chip" data-g="${id}">${t}</button>`).join('');
  form.reset();
  stats();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const t = ['a', 'b', 'c'].map(n => parseFloat(form[n].value.replace(',', '.')));
  const msg = $('[data-msg]', lab);
  if (t.some(x => !isFinite(x))) { msg.textContent = 'Enter three numbers first.'; return; }
  const ok = fits(truth, t);
  tests.push({ t, ok });
  log.insertAdjacentHTML('beforeend', `<tr><td>${show(t)}</td><td class="${ok ? 'yes' : 'no'}">${ok ? '✔ Yes' : '✘ No'}</td><td data-tell hidden></td></tr>`);
  const yes = tests.filter(x => x.ok).length;
  msg.innerHTML = tests.length >= 3 && yes === tests.length
    ? `<b>${show(t)}: ${ok ? 'yes' : 'no'}.</b> Every test so far has said yes. Have you tried numbers you expect to <em>fail</em>?`
    : `<b>${show(t)}: ${ok ? 'yes, it fits' : 'no, it doesn\'t fit'}.</b> Try another, or pick a rule below when you're sure.`;
  if (guessed) tell();
  stats();
  form.a.focus();
});

// After a guess, mark which tests could have separated the guess from the real rule
function tell() {
  $('[data-tellhead]', lab).hidden = false;
  const rows = [...log.rows], all = [{ t: [2, 4, 6] }, ...tests];
  rows.forEach((r, i) => {
    const d = fits(guessed, all[i].t) !== fits(truth, all[i].t);
    const td = r.querySelector('[data-tell]');
    td.hidden = false; td.textContent = guessed === truth ? '–' : d ? '✔ Yes' : 'No';
  });
}

function example(g) {
  const v = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 20, 0, -1, -2];
  let best = null;
  for (const a of v) for (const b of v) for (const c of v) {
    const t = [a, b, c], tr = fits(truth, t), gu = fits(g, t);
    if (tr !== gu) { if (tr) return t; best = best || t; }
  }
  return best;
}

$('[data-guesses]', lab).addEventListener('click', e => {
  const btn = e.target.closest('[data-g]');
  if (!btn || guessed) return;
  guessed = btn.dataset.g;
  btn.setAttribute('aria-pressed', 'true');
  const v = $('[data-verdict]', lab), no = tests.filter(t => !t.ok).length;
  const rule = `<b>${RULES[truth][0].toLowerCase()}</b>`;
  if (guessed === truth) {
    v.className = 'msg verdict ok';
    v.innerHTML = `✔ Right! The rule was ${rule}. ${no ? `Your ${no} "no" answer${no > 1 ? 's' : ''} did a lot of the work: each one ruled out other ideas.` : 'Lucky, or very sure? You never got a "no", so your tests couldn\'t have shown you were wrong.'}`;
  } else {
    const t = example(guessed), tr = fits(truth, t);
    const useful = tests.filter(x => fits(guessed, x.t) !== x.ok).length;
    v.className = 'msg verdict warn';
    v.innerHTML = `✘ Not quite. The rule was ${rule}. For example, <b>${show(t)}</b> ${tr ? 'fits the real rule but not your guess' : 'fits your guess but not the real rule'}. ` +
      (useful ? `${useful} of your tests could have told them apart.` : `None of your ${tests.length} test${tests.length === 1 ? '' : 's'} could have told them apart, because your guess and the real rule gave the same answer every time.`);
  }
  tell();
});

$('[data-new]', lab).addEventListener('click', () => reset(false));
reset(true);
