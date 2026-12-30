// Morabaraba: the board, the controls and the computer opponent. The rules live in morabaraba-engine.mjs
// and the computer in morabaraba-ai.mjs. Wins and losses against the computer are kept only in this
// device's localStorage ("iyp-games-v1:morabaraba"). Nothing is sent anywhere.
// @ts-ignore: plain JavaScript modules
import { Game, destinations, removable, inMill, phase, flies, count, onBoard, XY, MILLS, N } from './morabaraba-engine.mjs';
// @ts-ignore: plain JavaScript module
import { chooseTurn } from './morabaraba-ai.mjs';
import { load, save } from './store';

type Level = 'easy' | 'medium' | 'hard';
type Mode = 'cpu' | 'two';
interface Tally { w: number; l: number; d: number }
interface Saved { mode: Mode; level: Level; side: 1 | 2; stats: Record<Level, Tally> }
const FRESH: Saved = {
  mode: 'cpu', level: 'medium', side: 1,
  stats: { easy: { w: 0, l: 0, d: 0 }, medium: { w: 0, l: 0, d: 0 }, hard: { w: 0, l: 0, d: 0 } },
};
const NAME = 'morabaraba';
const COLOUR = ['', 'Navy', 'Red'];
const RING = ['outer square', 'middle square', 'inner square'];
const POS = ['top left corner', 'top middle', 'top right corner', 'right middle', 'bottom right corner', 'bottom middle', 'bottom left corner', 'left middle'];
const pname = (p: number) => `${RING[Math.floor(p / 8)]}, ${POS[p % 8]}`;
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const LEVEL_TEXT: Record<Level, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
const pct = (v: number) => 8 + v * 14;

const root = document.getElementById('game-root');
if (root) start(root);

function start(root: HTMLElement) {
  const saved = load<Saved>(NAME, FRESH);
  saved.stats = { ...FRESH.stats, ...saved.stats };
  let game = new Game();
  let mode: Mode = saved.mode === 'two' ? 'two' : 'cpu';
  let level: Level = saved.level in LEVEL_TEXT ? saved.level : 'medium';
  let human: 1 | 2 = saved.side === 2 ? 2 : 1;
  let selected: number | null = null;
  let busy = false;
  let marks: number[] = [];
  let lastTo: number | null = null;
  let popAt: number | null = null;
  let timer = 0;
  let finished = false;

  // ---------- the setup screen ----------
  function setup() {
    clearTimeout(timer);
    root!.innerHTML = `
      <div class="mb-setup">
        <fieldset class="mb-field"><legend>Who do you want to play?</legend>
          <div class="g-seg" role="group" aria-label="Opponent">
            <button type="button" data-mode="cpu" aria-pressed="${mode === 'cpu'}">The computer</button>
            <button type="button" data-mode="two" aria-pressed="${mode === 'two'}">Two players, one phone</button>
          </div>
        </fieldset>
        <fieldset class="mb-field" id="mb-opts"${mode === 'two' ? ' hidden' : ''}><legend>Computer level</legend>
          <div class="g-seg" role="group" aria-label="Computer level">
            ${(['easy', 'medium', 'hard'] as Level[]).map((l) => `<button type="button" data-level="${l}" aria-pressed="${level === l}">${LEVEL_TEXT[l]}</button>`).join('')}
          </div>
          <p class="mb-hint" id="mb-level-hint"></p>
          <div class="mb-sub"><span class="mb-sublabel" id="mb-side-label">You play</span>
            <div class="g-seg" role="group" aria-labelledby="mb-side-label">
              <button type="button" data-side="1" aria-pressed="${human === 1}">First (Navy)</button>
              <button type="button" data-side="2" aria-pressed="${human === 2}">Second (Red)</button>
            </div>
          </div>
        </fieldset>
        <p><button type="button" class="btn-red" id="mb-start">Start the game</button></p>
        <div class="mb-tally" id="mb-tally"></div>
      </div>`;
    const q = (s: string) => root!.querySelector(s) as HTMLElement;
    const hints: Record<Level, string> = {
      easy: 'Looks one move ahead and sometimes slips. A good place to learn.',
      medium: 'Thinks a few moves ahead and rarely slips.',
      hard: 'Thinks as far ahead as it can in about a second and does not slip.',
    };
    const paint = () => {
      root!.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.mode === mode)));
      root!.querySelectorAll('[data-level]').forEach((b) => b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.level === level)));
      root!.querySelectorAll('[data-side]').forEach((b) => b.setAttribute('aria-pressed', String(Number((b as HTMLElement).dataset.side) === human)));
      (q('#mb-opts') as HTMLElement).hidden = mode === 'two';
      q('#mb-level-hint').textContent = hints[level];
    };
    paint();
    root!.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { mode = (b as HTMLElement).dataset.mode as Mode; paint(); }));
    root!.querySelectorAll('[data-level]').forEach((b) => b.addEventListener('click', () => { level = (b as HTMLElement).dataset.level as Level; paint(); }));
    root!.querySelectorAll('[data-side]').forEach((b) => b.addEventListener('click', () => { human = Number((b as HTMLElement).dataset.side) as 1 | 2; paint(); }));
    q('#mb-start').addEventListener('click', () => { persist(); begin(); });
    const t = saved.stats;
    const total = (['easy', 'medium', 'hard'] as Level[]).reduce((n, l) => n + t[l].w + t[l].l + t[l].d, 0);
    q('#mb-tally').innerHTML = total
      ? `<h3>Your games against the computer</h3><table><thead><tr><th scope="col">Level</th><th scope="col">Won</th><th scope="col">Drawn</th><th scope="col">Lost</th></tr></thead><tbody>${(['easy', 'medium', 'hard'] as Level[]).map((l) => `<tr><th scope="row">${LEVEL_TEXT[l]}</th><td>${t[l].w}</td><td>${t[l].d}</td><td>${t[l].l}</td></tr>`).join('')}</tbody></table>`
      : '';
  }

  function persist() { saved.mode = mode; saved.level = level; saved.side = human; save(NAME, saved); }

  // ---------- the game screen ----------
  let pts: HTMLButtonElement[] = [];
  let svgMills: SVGGElement;
  let msg: HTMLElement, result: HTMLElement, undoBtn: HTMLButtonElement, hud: HTMLElement, boardEl: HTMLElement;
  let focusAt = 0;

  function begin() {
    clearTimeout(timer);
    game = new Game(); selected = null; busy = false; marks = []; lastTo = null; popAt = null; finished = false;
    const who = (p: number) => (mode === 'cpu' ? (p === human ? 'You' : 'Computer') : COLOUR[p]);
    root!.innerHTML = `
      <div class="mb-game">
        <div class="mb-hud" id="mb-hud">
          ${[1, 2].map((p) => `<div class="mb-card" id="mb-card-${p}" data-p="${p}"><span class="mb-swatch mb-c${p}" aria-hidden="true"></span><span class="mb-who"><b>${COLOUR[p]}</b>${mode === 'cpu' ? ` <span class="mb-sm">(${who(p)})</span>` : ''}</span><span class="mb-count" id="mb-count-${p}"></span><span class="mb-turn" id="mb-turn-${p}"></span></div>`).join('')}
        </div>
        <p class="mb-msg" id="mb-msg" role="status" aria-live="polite"></p>
        <div class="mb-board" id="mb-board" role="group" aria-label="Morabaraba board. Use the arrow keys to move between points.">
          <svg viewBox="0 0 100 100" class="mb-lines" aria-hidden="true" focusable="false">
            <g class="mb-grid">
              <rect x="8" y="8" width="84" height="84"/><rect x="22" y="22" width="56" height="56"/><rect x="36" y="36" width="28" height="28"/>
              <path d="M50 8V36M50 64V92M8 50H36M64 50H92M8 8L36 36M92 8L64 36M8 92L36 64M92 92L64 64"/>
            </g>
            <g class="mb-mills" id="mb-mills"></g>
          </svg>
        </div>
        <div class="mb-actions">
          ${mode === 'cpu' ? '<button type="button" class="btn-line" id="mb-undo">Undo my last move</button>' : ''}
          <button type="button" class="btn-line" id="mb-new">New game</button>
        </div>
        <div class="mb-result" id="mb-result" tabindex="-1" hidden></div>
      </div>`;
    boardEl = root!.querySelector('#mb-board') as HTMLElement;
    msg = root!.querySelector('#mb-msg') as HTMLElement;
    result = root!.querySelector('#mb-result') as HTMLElement;
    hud = root!.querySelector('#mb-hud') as HTMLElement;
    svgMills = root!.querySelector('#mb-mills') as SVGGElement;
    undoBtn = root!.querySelector('#mb-undo') as HTMLButtonElement;
    pts = [];
    for (let p = 0; p < N; p++) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'mb-pt'; b.dataset.p = String(p);
      b.style.left = pct(XY[p][0]) + '%'; b.style.top = pct(XY[p][1]) + '%';
      b.tabIndex = p === focusAt ? 0 : -1;
      b.innerHTML = '<span class="mb-flag" aria-hidden="true"></span>';
      b.addEventListener('click', () => { focusAt = p; press(p); });
      b.addEventListener('focus', () => { pts.forEach((x, i) => (x.tabIndex = i === p ? 0 : -1)); focusAt = p; });
      b.addEventListener('keydown', (e) => arrows(e, p));
      boardEl.appendChild(b); pts.push(b);
    }
    root!.querySelector('#mb-new')!.addEventListener('click', () => { clearTimeout(timer); busy = false; setup(); });
    undoBtn?.addEventListener('click', undo);
    refresh();
    if (mode === 'cpu' && game.state.turn !== human) computer();
  }

  function canAct() {
    const s = game.state;
    return !s.over && !busy && (mode === 'two' || s.turn === human);
  }

  /** Move focus to the nearest point in the direction of an arrow key. */
  function arrows(e: KeyboardEvent, p: number) {
    const d: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const dir = d[e.key];
    if (!dir) return;
    e.preventDefault();
    let best = -1, bestScore = Infinity;
    for (let q = 0; q < N; q++) {
      if (q === p) continue;
      const dx = XY[q][0] - XY[p][0], dy = XY[q][1] - XY[p][1];
      const along = dx * dir[0] + dy * dir[1];
      const across = Math.abs(dx * dir[1]) + Math.abs(dy * dir[0]);
      if (along <= 0) continue;
      const score = along + across * 2.2;
      if (score < bestScore) { bestScore = score; best = q; }
    }
    if (best >= 0) pts[best].focus();
  }

  function say(t: string) { msg.textContent = t; }

  function prompt(): string {
    const s = game.state;
    if (s.over) return '';
    const me = COLOUR[s.turn];
    const who = mode === 'cpu' ? 'Your turn' : `${me} to play`;
    if (s.removing) return `Mill! ${mode === 'cpu' ? 'Choose' : me + ', choose'} a ${COLOUR[3 - s.turn].toLowerCase()} cow to remove. The cows marked with a cross can be taken.`;
    if (phase(s) === 'place') return `${who}: place a cow on any empty point. ${s.hand[s.turn]} left to place.`;
    if (flies(s, s.turn)) return selected === null ? `${who}: you have three cows, so you can fly. Choose one of your cows.` : 'Now choose any empty point to fly to.';
    return selected === null ? `${who}: choose one of your cows to move.` : 'Now choose a marked point to move to.';
  }

  /** Redraw the board from the game state. */
  function refresh() {
    const s = game.state, acting = canAct();
    const rem = acting && s.removing ? new Set<number>(removable(s, s.turn)) : new Set<number>();
    const dests = acting && !s.removing && phase(s) === 'move' && selected !== null ? new Set<number>(destinations(s, selected)) : new Set<number>();
    const placing = acting && !s.removing && phase(s) === 'place';
    for (let p = 0; p < N; p++) {
      const b = pts[p], v = s.board[p];
      const cls = ['mb-pt'];
      if (v === 1) cls.push('n'); else if (v === 2) cls.push('r');
      if (v && inMill(s.board, p)) cls.push('mill');
      if (rem.has(p)) cls.push('rem');
      if (placing && !v) cls.push('legal');
      if (dests.has(p)) cls.push('legal');
      if (selected === p) cls.push('sel');
      if (acting && !s.removing && phase(s) === 'move' && selected === null && v === s.turn && destinations(s, p).length) cls.push('can');
      if (lastTo === p) cls.push('last');
      if (popAt === p) cls.push('pop');
      b.className = cls.join(' ');
      let label = `${pname(p)}, ${v ? COLOUR[v] + ' cow' : 'empty'}`;
      if (cls.includes('mill')) label += ', in a mill';
      if (cls.includes('rem')) label += ', can be removed';
      else if (cls.includes('legal')) label += ', legal move';
      else if (cls.includes('sel')) label += ', selected';
      else if (cls.includes('can')) label += ', can move';
      b.setAttribute('aria-label', label);
      b.setAttribute('aria-disabled', String(!acting));
    }
    popAt = null;
    // lines for completed mills
    const parts: string[] = [];
    for (const l of MILLS) {
      const v = s.board[l[0]];
      if (v && s.board[l[1]] === v && s.board[l[2]] === v) {
        parts.push(`<line x1="${pct(XY[l[0]][0])}" y1="${pct(XY[l[0]][1])}" x2="${pct(XY[l[2]][0])}" y2="${pct(XY[l[2]][1])}"/>`);
      }
    }
    svgMills.innerHTML = parts.join('');
    // the two player cards
    for (const p of [1, 2]) {
      const c = root!.querySelector(`#mb-count-${p}`) as HTMLElement;
      const parts2 = [];
      if (s.hand[p] > 0) parts2.push(`${s.hand[p]} to place`);
      parts2.push(`${onBoard(s, p)} on the board`);
      if (flies(s, p)) parts2.push('flying');
      c.textContent = parts2.join(', ');
      const card = root!.querySelector(`#mb-card-${p}`) as HTMLElement;
      const turn = !s.over && s.turn === p;
      card.classList.toggle('on', turn);
      (root!.querySelector(`#mb-turn-${p}`) as HTMLElement).textContent = turn ? 'To play' : '';
      card.setAttribute('aria-label', `${COLOUR[p]}: ${c.textContent}${turn ? ', to play' : ''}`);
    }
    boardEl.dataset.turn = String(s.turn);
    boardEl.dataset.phase = s.over ? 'over' : s.removing ? 'remove' : phase(s);
    boardEl.dataset.busy = String(busy);
    if (undoBtn) undoBtn.disabled = !(mode === 'cpu' && !busy && !s.over && marks.length > 0);
    if (!busy && !s.over) say(prompt());
  }

  function press(p: number) {
    if (!canAct()) return;
    const s = game.state;
    if (s.removing) {
      if (removable(s, s.turn).includes(p)) act({ type: 'remove', at: p });
      else say('That cow cannot be taken. Choose one of the cows marked with a cross.');
      return;
    }
    if (phase(s) === 'place') {
      if (!s.board[p]) act({ type: 'place', to: p });
      else say('That point is taken. Choose an empty point.');
      return;
    }
    if (s.board[p] === s.turn) {
      if (selected === p) selected = null;
      else if (destinations(s, p).length) selected = p;
      else { say('That cow cannot move. Choose another.'); return; }
      refresh();
      return;
    }
    if (selected !== null && !s.board[p]) {
      if (destinations(s, selected).includes(p)) { const from = selected; selected = null; act({ type: 'move', from, to: p }); }
      else say('That cow cannot go there. Choose a marked point.');
      return;
    }
    say(selected === null ? 'Choose one of your own cows first.' : 'Choose a marked empty point, or another cow of yours.');
  }

  function act(a: any) {
    const s = game.state;
    if (mode === 'cpu' && s.turn === human && a.type !== 'remove') marks.push(game.stack.length);
    game.play(a);
    if (a.type === 'place') { lastTo = a.to; popAt = a.to; }
    else if (a.type === 'move') { lastTo = a.to; popAt = a.to; }
    selected = null;
    refresh();
    after();
  }

  function after() {
    const s = game.state;
    if (s.over) return finish();
    if (mode === 'cpu' && s.turn !== human) computer();
  }

  /** Describe what the computer did, for people who cannot see the board. */
  function describe(acts: any[]): string {
    const me = COLOUR[3 - human];
    let t = `${me} `;
    for (const a of acts) {
      if (a.type === 'place') t += `placed a cow on the ${pname(a.to)}`;
      else if (a.type === 'move') t += `moved a cow from the ${pname(a.from)} to the ${pname(a.to)}`;
      else t += ` and took your cow on the ${pname(a.at)}`;
    }
    return t + '.';
  }

  function computer() {
    busy = true;
    refresh();
    say(`${COLOUR[3 - human]} is thinking…`);
    timer = window.setTimeout(() => {
      const acts: any[] = chooseTurn(game.state, level);
      let i = 0;
      const step = () => {
        const a = acts[i++];
        game.play(a);
        lastTo = a.type === 'remove' ? lastTo : a.to;
        popAt = a.type === 'remove' ? null : a.to;
        if (i < acts.length && !game.state.over) { busy = true; refresh(); timer = window.setTimeout(step, reduce() ? 150 : 520); return; }
        busy = false;
        const text = describe(acts);
        refresh();
        if (game.state.over) { finish(text); return; }
        say(`${text} ${prompt()}`);
      };
      step();
    }, reduce() ? 80 : 380);
  }

  function undo() {
    if (!marks.length || busy || game.state.over) return;
    const n = game.stack.length - (marks.pop() as number);
    game.back(n);
    selected = null; lastTo = null;
    refresh();
    say('Move undone. ' + prompt());
  }

  function finish(extra = '') {
    const s = game.state, o = s.over;
    if (!o || finished) return;
    finished = true;
    busy = false;
    let head = '', why = '';
    const loser = o.winner ? 3 - o.winner : 0;
    if (o.winner === 0) { head = 'It is a draw'; }
    else if (mode === 'cpu') head = o.winner === human ? 'You win!' : 'The computer wins';
    else head = `${COLOUR[o.winner]} wins!`;
    if (o.reason === 'fewer than three cows') why = `${COLOUR[loser]} is down to two cows.`;
    else if (o.reason === 'no legal move') why = `${COLOUR[loser]} has no legal move.`;
    else if (o.reason === 'the board filled up') why = 'The board filled up and nobody could move.';
    else if (o.reason.startsWith('nobody made a mill')) why = 'With three cows left, nobody made a mill for ten turns each.';
    else why = 'The same position came up three times.';
    if (mode === 'cpu') {
      const t = saved.stats[level];
      if (o.winner === 0) t.d++; else if (o.winner === human) t.w++; else t.l++;
      save(NAME, saved);
    }
    refresh();
    result.hidden = false;
    result.innerHTML = `<h2>${head}</h2><p>${why}</p><p class="mb-btns"><button type="button" class="btn-red" id="mb-again">Play again</button> <button type="button" class="btn-line" id="mb-change">Change settings</button></p>`;
    say(`${extra} ${head} ${why}`.trim());
    result.querySelector('#mb-again')!.addEventListener('click', begin);
    result.querySelector('#mb-change')!.addEventListener('click', setup);
    result.focus();
  }

  setup();
}
