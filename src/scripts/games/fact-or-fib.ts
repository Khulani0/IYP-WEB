// Fact or Fib: ten statements about South Africa, tap True or False, then see a one-line explanation and two sources.
// Daily round: the same ten for everyone, switching at midnight South African time. Practice: random rounds, no streak.
// Results are kept only in this device's localStorage ("iyp-games-v1:fib"). Nothing is sent anywhere.
import BANK from '../../data/fib-bank.json';
import { load, save, dayKey, dayNumber, liveStreak, recordWin, type Streak } from './store';
import { shareRow, prettyDay, GAMES_URL } from './share';

interface Fact { id: string; topic: string; t: string; f: string; yes: string; no: string; p: [string, string]; s: [string, string] }
/** One statement in a round: which fact, and whether we show its true wording or its false twin. */
interface Item { id: string; v: 't' | 'f' }
interface Saved {
  today: { day: string; items: Item[]; answers: boolean[]; done: boolean };
  stats: { played: number; points: number; best: number; perfect: number; streak: Streak };
}
const FRESH: Saved = {
  today: { day: '', items: [], answers: [], done: false },
  stats: { played: 0, points: 0, best: 0, perfect: 0, streak: { current: 0, best: 0, last: '' } },
};
const NAME = 'fib';
const ROUND = 10;
const facts = BANK as unknown as Fact[];
const byId = new Map(facts.map((f) => [f.id, f]));

/** A small seeded random generator, so every phone builds the same daily round. */
function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffle<T>(list: T[], rnd: () => number): T[] {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
/** Ten facts, five shown true and five shown as their false twin, in a mixed order. */
function build(order: string[], rnd: () => number): Item[] {
  const vs = shuffle<'t' | 'f'>(['t', 't', 't', 't', 't', 'f', 'f', 'f', 'f', 'f'], rnd);
  return order.slice(0, ROUND).map((id, i) => ({ id, v: vs[i] }));
}
/** The daily ten: facts are shuffled once a week and dealt out ten a day, so nothing repeats within a week. */
export function dailyItems(day: string): Item[] {
  const n = dayNumber(day);
  const week = Math.floor(n / 7), slot = ((n % 7) + 7) % 7;
  const ids = shuffle(facts.map((f) => f.id), seeded(week * 7919 + 11));
  const per = Math.min(ROUND, Math.floor(ids.length / 7));
  const start = slot * per;
  let pick = ids.slice(start, start + per);
  if (pick.length < ROUND) pick = pick.concat(ids.filter((x) => !pick.includes(x))).slice(0, ROUND);
  return build(pick, seeded(n * 104729 + 5));
}
function practiceItems(): Item[] {
  const rnd = Math.random;
  return build(shuffle(facts.map((f) => f.id), rnd), rnd);
}

const TICK = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m4 12.5 5 5L20 6.5"/></svg>';
const CROSS = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="m6 6 12 12M18 6 6 18"/></svg>';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cheerFor = (n: number) => (n === 10 ? 'A perfect round!' : n >= 8 ? 'Very well done.' : n >= 6 ? 'Good going.' : n >= 4 ? 'Not bad. Every round teaches something.' : 'Now you know more than you did. Try Practice.');

const root = document.getElementById('game-root');
if (root) start(root);

function start(root: HTMLElement) {
  const saved = load<Saved>(NAME, FRESH);
  let mode: 'daily' | 'practice' = 'daily';
  let day = dayKey();
  let items: Item[] = [];
  let answers: boolean[] = [];
  let answered = false; // the current statement has been answered and its explanation is showing
  let done = false;

  root.innerHTML = `
    <div class="fb">
      <div class="g-seg fb-modes" role="group" aria-label="Which round">
        <button type="button" data-mode="daily" aria-pressed="true">Today’s round</button>
        <button type="button" data-mode="practice" aria-pressed="false">Practice</button>
      </div>
      <p class="fb-note cap" id="fb-note"></p>
      <ol class="fb-dots" id="fb-dots" aria-label="Your progress"></ol>
      <section class="fb-card" id="fb-card" aria-labelledby="fb-q"></section>
      <p class="fb-sr" id="fb-live" role="status" aria-live="polite"></p>
      <div class="fb-result" id="fb-result" tabindex="-1" hidden></div>
      <details class="g-how fb-stats" id="fb-stats"><summary>Your stats</summary><div class="g-how-body" id="fb-stats-body"></div></details>
    </div>`;
  const $ = <T extends HTMLElement>(id: string) => root.querySelector<T>('#' + id)!;
  const card = $('fb-card'), dots = $('fb-dots'), live = $('fb-live'), result = $('fb-result'), note = $('fb-note');
  const say = (m: string) => { live.textContent = ''; setTimeout(() => (live.textContent = m), 30); };

  const factOf = (it: Item) => byId.get(it.id)!;
  const textOf = (it: Item) => (it.v === 't' ? factOf(it).t : factOf(it).f);
  const truthOf = (it: Item) => it.v === 't';
  const score = () => answers.filter((a, i) => a === truthOf(items[i])).length;

  function paintDots() {
    dots.innerHTML = items.map((it, i) => {
      const a = answers[i];
      const state = a === undefined ? (i === answers.length && !done ? 'now' : 'todo') : a === truthOf(it) ? 'right' : 'wrong';
      const label = `Statement ${i + 1}: ${state === 'right' ? 'correct' : state === 'wrong' ? 'not correct' : state === 'now' ? 'current' : 'to come'}`;
      return `<li class="fb-dot ${state}" aria-label="${label}">${state === 'right' ? TICK : state === 'wrong' ? CROSS : ''}</li>`;
    }).join('');
  }

  function showQuestion() {
    result.hidden = true; result.innerHTML = '';
    card.hidden = false;
    answered = false;
    const i = answers.length, it = items[i];
    card.innerHTML = `
      <p class="fb-kicker cap">${esc(factOf(it).topic)} · ${i + 1} of ${items.length}</p>
      <h2 class="fb-q" id="fb-q">${esc(textOf(it))}</h2>
      <div class="fb-btns" role="group" aria-label="Is this true or false?">
        <button type="button" class="fb-btn fb-true" data-ans="true">${TICK}<span>True</span></button>
        <button type="button" class="fb-btn fb-false" data-ans="false">${CROSS}<span>False</span></button>
      </div>
      <p class="fb-keys cap">Keyboard: press T for True or F for False.</p>
      <div class="fb-after" id="fb-after" hidden></div>`;
    paintDots();
  }

  function answer(val: boolean) {
    if (answered || done) return;
    answered = true;
    const i = answers.length, it = items[i], truth = truthOf(it), right = val === truth;
    answers.push(val);
    const f = factOf(it);
    card.querySelectorAll<HTMLButtonElement>('.fb-btn').forEach((b) => {
      const isTrue = b.dataset.ans === 'true';
      b.disabled = true;
      b.classList.toggle('picked', isTrue === val);
      b.classList.toggle('is-answer', isTrue === truth);
    });
    const why = truth ? f.yes : f.no;
    const after = card.querySelector<HTMLElement>('#fb-after')!;
    const last = answers.length >= items.length;
    after.hidden = false;
    after.innerHTML = `
      <p class="fb-verdict ${right ? 'right' : 'wrong'}">${right ? TICK : CROSS}<b>${right ? 'Correct.' : 'Not quite.'}</b> It is ${truth ? 'true' : 'false'}.</p>
      <p class="fb-why">${esc(why)}</p>
      <p><button type="button" class="btn-red cap" id="fb-next">${last ? 'See my score' : 'Next statement'}</button></p>
      <p class="fb-src cap">Checked against: <a href="${esc(f.p[1])}" target="_blank" rel="noopener">${esc(f.p[0])}</a> and <a href="${esc(f.s[1])}" target="_blank" rel="noopener">${esc(f.s[0])}</a></p>`;
    paintDots();
    if (mode === 'daily') { saved.today = { day, items, answers: [...answers], done: false }; save(NAME, saved); }
    say(`${right ? 'Correct.' : 'Not quite.'} It is ${truth ? 'true' : 'false'}. ${why}`);
    const next = after.querySelector<HTMLButtonElement>('#fb-next')!;
    next.addEventListener('click', () => (last ? finish() : showQuestion()));
    next.focus();
  }

  function shareTextFor(): string {
    const squares = items.map((it, i) => (answers[i] === truthOf(it) ? '\u{1F7E9}' : '\u{1F7E5}')).join('');
    return `Fact or Fib ${prettyDay(day)} ${score()}/${items.length}\n${squares}\nPlay: ${GAMES_URL}`;
  }

  function statsHtml(): string {
    const s = saved.stats;
    const avg = s.played ? (s.points / s.played).toFixed(1) : '0';
    const liveS = liveStreak(s.streak, dayKey());
    return `
      <ul class="ff-nums fb-nums">
        <li><b>${s.played}</b><span>Daily rounds</span></li>
        <li><b>${avg}</b><span>Average score</span></li>
        <li><b>${s.best}</b><span>Best score</span></li>
        <li><b>${s.perfect}</b><span>Perfect rounds</span></li>
        <li><b>${liveS}</b><span>Current streak</span></li>
        <li><b>${s.streak.best}</b><span>Best streak</span></li>
      </ul>
      <p class="ff-fine">A streak counts days in a row that you finish the daily round, whatever your score. Missing a day just starts a new streak. Practice rounds never change these numbers.</p>`;
  }
  const refreshStats = () => { $('fb-stats-body').innerHTML = statsHtml(); };

  function finish(fromSaved = false) {
    done = true;
    const n = score();
    if (mode === 'daily' && !fromSaved) {
      const s = saved.stats;
      s.played++; s.points += n; s.best = Math.max(s.best, n); if (n === items.length) s.perfect++;
      s.streak = recordWin(s.streak, day);
      saved.today = { day, items, answers: [...answers], done: true };
      save(NAME, saved);
    }
    card.hidden = true;
    paintDots();
    result.hidden = false;
    result.innerHTML = `<h2 class="fb-rh">${n} out of ${items.length}</h2><p>${cheerFor(n)}</p>`;
    if (mode === 'daily') {
      const grid = document.createElement('pre');
      grid.className = 'ff-share-grid';
      grid.setAttribute('aria-label', 'Your result as squares');
      grid.textContent = shareTextFor();
      result.appendChild(grid);
      result.appendChild(shareRow(shareTextFor, say));
      const p = document.createElement('p');
      p.className = 'ff-fine';
      p.textContent = 'A new round arrives at midnight, South African time. You can keep going in Practice until then.';
      result.appendChild(p);
    } else {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn-red cap'; b.textContent = 'Another round';
      b.addEventListener('click', () => begin('practice'));
      result.appendChild(b);
    }
    // the answers, so a learner can go back over what they missed
    const review = document.createElement('details');
    review.className = 'g-how fb-review';
    review.innerHTML = `<summary>Go back over the statements</summary><div class="g-how-body"><ul class="fb-rev">${items.map((it, i) => {
      const ok = answers[i] === truthOf(it), f = factOf(it);
      return `<li class="${ok ? 'right' : 'wrong'}"><span class="fb-mark">${ok ? TICK : CROSS}</span><span><b>${esc(textOf(it))}</b> <span class="fb-yn">${truthOf(it) ? 'True' : 'False'}. ${ok ? 'You got it.' : 'You said ' + (answers[i] ? 'true' : 'false') + '.'}</span><br>${esc(truthOf(it) ? f.yes : f.no)}</span></li>`;
    }).join('')}</ul></div>`;
    result.appendChild(review);
    refreshStats();
    if (mode === 'daily') ($('fb-stats') as HTMLDetailsElement).open = true;
    say(`You scored ${n} out of ${items.length}. ${cheerFor(n)}`);
    result.focus();
  }

  function begin(m: 'daily' | 'practice') {
    mode = m; done = false; answered = false;
    root.querySelectorAll<HTMLElement>('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
    if (m === 'daily') {
      day = dayKey();
      items = dailyItems(day);
      const t = saved.today;
      answers = t.day === day && JSON.stringify(t.items) === JSON.stringify(items) ? [...t.answers] : [];
      note.textContent = `${prettyDay(day)}. The same ten statements for everyone today. They change at midnight.`;
    } else {
      items = practiceItems(); answers = [];
      note.textContent = 'Practice: a fresh random round each time. It does not change your streak or stats.';
    }
    refreshStats();
    if (answers.length >= items.length) { finish(true); return; }
    showQuestion();
  }

  card.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.fb-btn');
    if (b && !b.disabled) answer(b.dataset.ans === 'true');
  });
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || done || answered) return;
    const t = e.target as HTMLElement;
    if (t.closest('input, textarea, select') || document.body.classList.contains('menu-open')) return;
    if (e.key === 't' || e.key === 'T') answer(true);
    else if (e.key === 'f' || e.key === 'F') answer(false);
  });
  root.querySelectorAll<HTMLElement>('[data-mode]').forEach((b) => b.addEventListener('click', () => begin(b.dataset.mode as 'daily' | 'practice')));
  // a phone left open overnight: when the page is shown again after midnight, deal the new daily round
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && mode === 'daily' && dayKey() !== day) begin('daily');
  });

  begin('daily');
}
