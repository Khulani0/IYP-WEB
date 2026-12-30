// Fivefold: guess the five-letter word in six tries. Colour AND a shape on every tile and key.
// Daily puzzle: the same word for everyone, switching at midnight South African time. Practice: random words, no streak.
// Everything is saved only in this device's localStorage ("iyp-games-v1:fivefold").
import { VALID, ANSWERS, ANSWER_COUNT } from '../../data/fivefold-words';
import { load, save, dayKey, dayNumber, liveStreak, recordWin, recordLoss, type Streak } from './store';
import { shareRow, prettyDay, GAMES_URL } from './share';

type Mark = 'ok' | 'in' | 'no';
interface Saved {
  today: { day: string; guesses: string[]; done: boolean; won: boolean };
  stats: { played: number; wins: number; dist: number[]; streak: Streak };
}
const FRESH: Saved = {
  today: { day: '', guesses: [], done: false, won: false },
  stats: { played: 0, wins: 0, dist: [0, 0, 0, 0, 0, 0], streak: { current: 0, best: 0, last: '' } },
};
const NAME = 'fivefold';
const ROWS = 6, COLS = 5;
const KEY = [13, 7, 29, 3, 19, 11, 23];

function decodeAnswers(): string[] {
  const bin = atob(ANSWERS);
  const out: string[] = [];
  for (let w = 0; w < ANSWER_COUNT; w++) {
    let s = '';
    for (let k = 0; k < COLS; k++) { const i = w * COLS + k; s += String.fromCharCode(bin.charCodeAt(i) - KEY[i % KEY.length] + 97); }
    out.push(s);
  }
  return out;
}
const answers = decodeAnswers();
const valid = new Set(VALID.split(' '));
answers.forEach((a) => valid.add(a));

/** The word for a day: the shuffled list in order, one a day, starting on 2026-01-01. */
export const answerFor = (day: string) => answers[((dayNumber(day) % answers.length) + answers.length) % answers.length];

/** Standard scoring: greens first, then yellows from the letters still unmatched, so repeated letters are fair. */
export function score(guess: string, answer: string): Mark[] {
  const res: Mark[] = Array(COLS).fill('no');
  const left: Record<string, number> = {};
  for (let i = 0; i < COLS; i++) { if (guess[i] === answer[i]) res[i] = 'ok'; else left[answer[i]] = (left[answer[i]] || 0) + 1; }
  for (let i = 0; i < COLS; i++) { if (res[i] === 'no' && left[guess[i]] > 0) { res[i] = 'in'; left[guess[i]]--; } }
  return res;
}

const SQUARE: Record<Mark, string> = { ok: '\u{1F7E6}', in: '\u{1F7E7}', no: '\u2B1B' };
const WORDS: Record<Mark, string> = { ok: 'right place', in: 'wrong place', no: 'not in the word' };
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

const root = document.getElementById('game-root');
if (root) start(root);

function start(root: HTMLElement) {
  let saved = load<Saved>(NAME, FRESH);
  let mode: 'daily' | 'practice' = 'daily';
  let day = dayKey();
  let answer = '';
  let guesses: string[] = [];
  let current = '';
  let over = false, won = false, busy = false;
  let lastPractice = '';

  root.innerHTML = `
    <div class="ff">
      <div class="ff-modes" role="group" aria-label="Which puzzle">
        <button type="button" data-mode="daily" aria-pressed="true">Today’s puzzle</button>
        <button type="button" data-mode="practice" aria-pressed="false">Practice</button>
      </div>
      <p class="ff-note cap" id="ff-note"></p>
      <p class="ff-msg" id="ff-msg" role="status" aria-live="polite"></p>
      <ol class="ff-board" id="ff-board" aria-label="Your guesses"></ol>
      <div class="ff-keys" id="ff-keys"></div>
      <div class="ff-result" id="ff-result" tabindex="-1" hidden></div>
      <details class="g-how ff-stats" id="ff-stats"><summary>Your stats</summary><div class="g-how-body" id="ff-stats-body"></div></details>
    </div>`;
  const $ = <T extends HTMLElement>(id: string) => root.querySelector<T>('#' + id)!;
  const board = $('ff-board'), keys = $('ff-keys'), msg = $('ff-msg'), note = $('ff-note'), result = $('ff-result');
  const say = (m: string) => { msg.textContent = ''; setTimeout(() => (msg.textContent = m), 30); };

  for (let r = 0; r < ROWS; r++) {
    const li = document.createElement('li');
    li.className = 'ff-row';
    li.innerHTML = '<span class="ff-tile"></span>'.repeat(COLS);
    board.appendChild(li);
  }
  const LAYOUT = ['qwertyuiop', 'asdfghjkl', '+zxcvbnm-'];
  LAYOUT.forEach((row) => {
    const d = document.createElement('div');
    d.className = 'ff-keyrow';
    for (const c of row) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ff-key' + (c === '+' || c === '-' ? ' wide' : '');
      if (c === '+') { b.dataset.key = 'Enter'; b.textContent = 'Enter'; b.setAttribute('aria-label', 'Enter, submit your guess'); }
      else if (c === '-') { b.dataset.key = 'Backspace'; b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 5H9l-6 7 6 7h12z"/><path d="m13 9 5 6m0-6-5 6"/></svg>'; b.setAttribute('aria-label', 'Delete the last letter'); }
      else { b.dataset.key = c; b.textContent = c; b.setAttribute('aria-label', c.toUpperCase()); }
      d.appendChild(b);
    }
    keys.appendChild(d);
  });

  const rowEl = (i: number) => board.children[i] as HTMLElement;
  const tileEl = (r: number, c: number) => rowEl(r).children[c] as HTMLElement;
  const keyEl = (k: string) => keys.querySelector<HTMLElement>(`[data-key="${k}"]`);

  function paintRowNow(r: number, g: string, marks: Mark[]) {
    for (let c = 0; c < COLS; c++) { const t = tileEl(r, c); t.textContent = g[c]; t.className = 'ff-tile has ' + marks[c]; }
    rowEl(r).setAttribute('aria-label', `Guess ${r + 1}, ${g.toUpperCase()}: ` + marks.map((m, i) => `${g[i].toUpperCase()} ${WORDS[m]}`).join(', '));
  }
  function paintKeys() {
    const best: Record<string, Mark> = {};
    const rank: Record<Mark, number> = { no: 0, in: 1, ok: 2 };
    guesses.forEach((g) => score(g, answer).forEach((m, i) => { if (best[g[i]] === undefined || rank[m] > rank[best[g[i]]]) best[g[i]] = m; }));
    keys.querySelectorAll<HTMLElement>('.ff-key').forEach((k) => {
      const c = k.dataset.key!;
      if (c.length !== 1) return;
      k.classList.remove('ok', 'in', 'no');
      if (best[c]) k.classList.add(best[c]);
      k.setAttribute('aria-label', c.toUpperCase() + (best[c] ? ', ' + WORDS[best[c]] : ''));
    });
  }
  function paintCurrent() {
    if (over) return;
    const r = guesses.length;
    if (r >= ROWS) return;
    for (let c = 0; c < COLS; c++) { const t = tileEl(r, c); t.textContent = current[c] || ''; t.className = 'ff-tile' + (current[c] ? ' has' : ''); }
  }
  function resetBoard() {
    for (let r = 0; r < ROWS; r++) { rowEl(r).removeAttribute('aria-label'); for (let c = 0; c < COLS; c++) { const t = tileEl(r, c); t.textContent = ''; t.className = 'ff-tile'; } }
    keys.querySelectorAll<HTMLElement>('.ff-key').forEach((k) => { k.classList.remove('ok', 'in', 'no'); const c = k.dataset.key!; if (c.length === 1) k.setAttribute('aria-label', c.toUpperCase()); });
    result.hidden = true; result.innerHTML = '';
  }

  function shareTextFor(): string {
    const lines = guesses.map((g) => score(g, answer).map((m) => SQUARE[m]).join(''));
    return `Fivefold ${prettyDay(day)} ${won ? guesses.length : 'X'}/${ROWS}\n${lines.join('\n')}\nPlay: ${GAMES_URL}`;
  }

  function statsHtml(): string {
    const s = saved.stats;
    const pct = s.played ? Math.round((s.wins / s.played) * 100) : 0;
    const live = liveStreak(s.streak, dayKey());
    const max = Math.max(1, ...s.dist);
    const lastRow = mode === 'daily' && over && won ? guesses.length - 1 : -1;
    return `
      <ul class="ff-nums">
        <li><b>${s.played}</b><span>Played</span></li>
        <li><b>${pct}%</b><span>Win rate</span></li>
        <li><b>${live}</b><span>Current streak</span></li>
        <li><b>${s.streak.best}</b><span>Best streak</span></li>
      </ul>
      <h3>How many guesses you needed</h3>
      <ul class="ff-dist">${s.dist.map((n, i) => `<li><span class="ff-dl">${i + 1}</span><span class="ff-bar${i === lastRow ? ' now' : ''}" style="width:${Math.max(8, Math.round((n / max) * 100))}%">${n}</span></li>`).join('')}</ul>
      <p class="ff-fine">Streaks count days in a row that you solve the daily puzzle. Missing a day just starts a new streak. Practice games never change these numbers.</p>`;
  }
  const refreshStats = () => { $('ff-stats-body').innerHTML = statsHtml(); };

  function showResult() {
    const n = guesses.length;
    const cheer = ['', 'First try! Lucky and sharp.', 'Brilliant.', 'Very well played.', 'Well done.', 'Nicely done.', 'Phew, just in time!'][n] || 'Well done.';
    result.hidden = false;
    result.innerHTML = `<h2 class="ff-rh">${won ? cheer : 'Not this time.'}</h2><p>${won ? `You found <b>${answer.toUpperCase()}</b> in ${n} ${n === 1 ? 'guess' : 'guesses'}.` : `The word was <b>${answer.toUpperCase()}</b>. Nobody solves them all.`}</p>`;
    if (mode === 'daily') {
      const grid = document.createElement('pre');
      grid.className = 'ff-share-grid';
      grid.setAttribute('aria-label', 'Your result as squares');
      grid.textContent = shareTextFor();
      result.appendChild(grid);
      result.appendChild(shareRow(shareTextFor, say));
      const p = document.createElement('p');
      p.className = 'ff-fine';
      p.textContent = 'A new word arrives at midnight, South African time. You can keep playing in Practice until then.';
      result.appendChild(p);
    } else {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn-red cap'; b.textContent = 'Another word';
      b.addEventListener('click', () => begin('practice'));
      result.appendChild(b);
    }
    refreshStats();
    if (mode === 'daily') ($('ff-stats') as HTMLDetailsElement).open = true;
  }

  async function reveal(r: number, g: string, marks: Mark[]) {
    busy = true;
    const animate = !reduce();
    for (let c = 0; c < COLS; c++) {
      const t = tileEl(r, c);
      if (animate) { t.classList.add('flip'); await wait(150); }
      t.className = 'ff-tile has ' + marks[c] + (animate ? ' flip' : '');
      if (animate) await wait(150);
    }
    paintRowNow(r, g, marks);
    busy = false;
  }

  function finishDaily() {
    const s = saved.stats;
    s.played++;
    if (won) { s.wins++; s.dist[guesses.length - 1]++; s.streak = recordWin(s.streak, day); }
    else s.streak = recordLoss(s.streak, day);
    saved.today = { day, guesses: [...guesses], done: true, won };
    save(NAME, saved);
  }

  async function submit() {
    if (over || busy) return;
    if (current.length < COLS) { rowEl(guesses.length).classList.remove('shake'); void rowEl(guesses.length).offsetWidth; rowEl(guesses.length).classList.add('shake'); say('Not enough letters. A word has five.'); return; }
    if (!valid.has(current)) { rowEl(guesses.length).classList.remove('shake'); void rowEl(guesses.length).offsetWidth; rowEl(guesses.length).classList.add('shake'); say(`${current.toUpperCase()} is not in the word list.`); return; }
    const g = current, r = guesses.length, marks = score(g, answer);
    guesses.push(g); current = '';
    if (mode === 'daily') { saved.today = { day, guesses: [...guesses], done: false, won: false }; save(NAME, saved); }
    await reveal(r, g, marks);
    paintKeys();
    if (g === answer) { over = true; won = true; }
    else if (guesses.length >= ROWS) { over = true; won = false; }
    if (over) {
      if (mode === 'daily') finishDaily();
      showResult();
      say(won ? `You found ${answer.toUpperCase()} in ${guesses.length}.` : `The word was ${answer.toUpperCase()}.`);
      result.focus({ preventScroll: false });
    } else say(`Guess ${guesses.length} of ${ROWS}: ${marks.filter((m) => m === 'ok').length} in the right place.`);
  }

  function press(k: string) {
    if (over || busy) return;
    if (k === 'Enter') { submit(); return; }
    if (k === 'Backspace') { current = current.slice(0, -1); paintCurrent(); return; }
    if (/^[a-z]$/.test(k) && current.length < COLS) {
      current += k; paintCurrent();
      const t = tileEl(guesses.length, current.length - 1);
      t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop');
    }
  }

  keys.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('.ff-key');
    if (!b) return;
    press(b.dataset.key!);
    if ((e as MouseEvent).detail > 0) b.blur(); // after a tap, a physical Enter should submit, not press this key again
  });
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target as HTMLElement;
    if (t.closest('input, textarea, select') || document.body.classList.contains('menu-open')) return;
    if (e.key === 'Enter') { if (t.closest('button, a, summary')) return; e.preventDefault(); press('Enter'); return; }
    if (e.key === 'Backspace') { e.preventDefault(); press('Backspace'); return; }
    if (/^[a-zA-Z]$/.test(e.key)) press(e.key.toLowerCase());
  });

  function begin(m: 'daily' | 'practice') {
    mode = m; busy = false; current = '';
    root.querySelectorAll<HTMLElement>('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
    resetBoard();
    if (m === 'daily') {
      day = dayKey(); answer = answerFor(day);
      const t = saved.today;
      guesses = t.day === day ? [...t.guesses] : [];
      over = t.day === day && t.done; won = over && t.won;
      note.textContent = `Puzzle for ${prettyDay(day)}. The same word for everyone in South Africa.`;
    } else {
      let a = answers[Math.floor(Math.random() * answers.length)];
      if (a === lastPractice) a = answers[(answers.indexOf(a) + 1) % answers.length];
      lastPractice = a; answer = a; guesses = []; over = false; won = false;
      note.textContent = 'Practice: a random word. It does not change your streak or your stats.';
    }
    guesses.forEach((g, r) => paintRowNow(r, g, score(g, answer)));
    paintKeys(); paintCurrent(); refreshStats();
    ($('ff-stats') as HTMLDetailsElement).open = false;
    msg.textContent = '';
    if (over) showResult();
  }

  root.querySelectorAll<HTMLElement>('[data-mode]').forEach((b) => b.addEventListener('click', () => begin(b.dataset.mode as 'daily' | 'practice')));
  // If the page was left open past midnight, the daily puzzle moves on when the reader comes back.
  document.addEventListener('visibilitychange', () => { if (!document.hidden && mode === 'daily' && dayKey() !== day) begin('daily'); });

  begin('daily');
}
