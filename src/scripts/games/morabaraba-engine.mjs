// Morabaraba rules engine. Pure functions, no browser code, so it can be tested with `node --test`.
// Rules and where they come from: docs/games-facts.md, section 2.
//
// The board has 24 points on three nested squares. A point is numbered ring * 8 + k:
//   ring 0 is the outer square, 1 the middle one, 2 the inner one;
//   k goes round the square from the top left corner: 0 corner, 1 top middle, 2 corner, 3 right middle,
//   4 corner, 5 bottom middle, 6 corner, 7 left middle.
// Players are 1 (Navy, moves first) and 2 (Red). 0 means an empty point.

export const N = 24;
export const COWS = 12;

/** The 20 lines of three: 12 along the squares, 4 across the middles, 4 along the diagonals. */
export const MILLS = (() => {
  const m = [];
  for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) m.push([r * 8 + q * 2, r * 8 + q * 2 + 1, r * 8 + ((q * 2 + 2) % 8)]);
  for (let k = 0; k < 8; k++) m.push([k, 8 + k, 16 + k]);
  return m;
})();

/** For each point, the mills it belongs to. */
export const MILLS_OF = Array.from({ length: N }, (_, p) => MILLS.filter((l) => l.includes(p)));

/** For each point, the points a cow can step to. */
export const ADJ = (() => {
  const a = Array.from({ length: N }, () => []);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) {
    const p = r * 8 + k;
    a[p].push(r * 8 + ((k + 1) % 8), r * 8 + ((k + 7) % 8));
    if (r > 0) a[p].push((r - 1) * 8 + k);
    if (r < 2) a[p].push((r + 1) * 8 + k);
  }
  return a;
})();

/** Column and row (0 to 6) of each point, for drawing. */
export const XY = (() => {
  const d = [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]];
  return Array.from({ length: N }, (_, p) => {
    const r = Math.floor(p / 8), [dx, dy] = d[p % 8], s = 3 - r;
    return [3 + dx * s, 3 + dy * s];
  });
})();

const other = (p) => (p === 1 ? 2 : 1);
export { other };

export function newState() {
  return {
    board: new Array(N).fill(0),
    turn: 1,
    hand: [0, COWS, COWS], // cows still to place, index 1 and 2
    removing: false, // true while the player to act must take a cow, after making a mill
    noReturn: [null, null, null], // per player: a move they may not make this turn (see the repeat rule)
    idle: 0, // plies since the last mill, counted only while someone is down to three cows
    over: null, // null, or { winner: 1 | 2 | 0, reason }
    last: null, // the last action, for highlighting
  };
}

export function clone(s) {
  return { ...s, board: s.board.slice(), hand: s.hand.slice(), noReturn: s.noReturn.slice() };
}

export function count(s, p) { return s.hand[p] + s.board.reduce((n, v) => n + (v === p ? 1 : 0), 0); }
export function onBoard(s, p) { let n = 0; for (let i = 0; i < N; i++) if (s.board[i] === p) n++; return n; }
export function phase(s) { return s.hand[1] > 0 || s.hand[2] > 0 ? 'place' : 'move'; }

/** A player flies when the placing is finished and they have exactly three cows left. */
export function flies(s, p) { return phase(s) === 'move' && count(s, p) === 3; }

/** Is the cow at point i part of a complete mill? */
export function inMill(board, i) {
  const p = board[i];
  if (!p) return false;
  for (const l of MILLS_OF[i]) if (board[l[0]] === p && board[l[1]] === p && board[l[2]] === p) return true;
  return false;
}

/** Does a cow of player p standing at i complete a mill (the board already has it there)? */
export function makesMill(board, i, p) {
  for (const l of MILLS_OF[i]) if (board[l[0]] === p && board[l[1]] === p && board[l[2]] === p) return true;
  return false;
}

/** The opposing cows that may be taken: those not in a mill, or all of them if every one is in a mill. */
export function removable(s, by) {
  const foe = other(by), all = [], free = [];
  for (let i = 0; i < N; i++) if (s.board[i] === foe) { all.push(i); if (!inMill(s.board, i)) free.push(i); }
  return free.length ? free : all;
}

/** Every legal action for the player to act. */
export function legalActions(s) {
  if (s.over) return [];
  const p = s.turn, acts = [];
  if (s.removing) {
    for (const at of removable(s, p)) acts.push({ type: 'remove', at });
    return acts;
  }
  if (phase(s) === 'place') {
    for (let i = 0; i < N; i++) if (!s.board[i]) acts.push({ type: 'place', to: i });
    return acts;
  }
  const fly = flies(s, p), ban = s.noReturn[p];
  for (let i = 0; i < N; i++) {
    if (s.board[i] !== p) continue;
    const dests = fly ? null : ADJ[i];
    for (let j = 0; j < N; j++) {
      if (s.board[j]) continue;
      if (!fly && !dests.includes(j)) continue;
      if (ban && ban.from === i && ban.to === j) {
        // The repeat rule: the cow that opened a mill to make another may not go straight back if that remakes a mill.
        s.board[i] = 0; s.board[j] = p;
        const again = makesMill(s.board, j, p);
        s.board[j] = 0; s.board[i] = p;
        if (again) continue;
      }
      acts.push({ type: 'move', from: i, to: j });
    }
  }
  return acts;
}

/** The squares a cow at `from` could go to (used to highlight legal moves). */
export function destinations(s, from) {
  return legalActions(s).filter((a) => a.type === 'move' && a.from === from).map((a) => a.to);
}

function finish(s, winner, reason) { s.over = { winner, reason }; }

/** After a turn is complete (no removal waiting): hand over to the other player and test the end of the game. */
function endTurn(s) {
  const mover = s.turn, next = other(mover);
  s.turn = next;
  s.removing = false;
  // end of game tests
  if (count(s, next) <= 2) return finish(s, mover, 'fewer than three cows');
  if (phase(s) === 'place') {
    if (s.board.every((v) => v)) return finish(s, 0, 'the board filled up');
    return;
  }
  if (s.board.every((v) => v)) return finish(s, 0, 'the board filled up');
  if (!legalActions(s).length) return finish(s, mover, 'no legal move');
  // draw when someone has three cows and nobody makes a mill for ten turns each
  if (count(s, 1) === 3 || count(s, 2) === 3) {
    s.idle += 1;
    if (s.idle >= 20) finish(s, 0, 'nobody made a mill for ten turns each');
  } else s.idle = 0;
}

/** Apply one action and return a new state. The action must be legal. */
export function apply(s0, a) {
  const s = clone(s0);
  const p = s.turn;
  s.last = a;
  if (a.type === 'remove') {
    s.board[a.at] = 0;
    s.idle = 0;
    endTurn(s);
    return s;
  }
  if (a.type === 'place') {
    s.board[a.to] = p;
    s.hand[p] -= 1;
    s.noReturn[p] = null;
    if (makesMill(s.board, a.to, p) && removable(s, p).length) { s.removing = true; return s; }
    endTurn(s);
    return s;
  }
  // move or fly
  const wasInMill = inMill(s.board, a.from);
  s.board[a.from] = 0;
  s.board[a.to] = p;
  s.noReturn[p] = null;
  if (makesMill(s.board, a.to, p)) {
    if (wasInMill) {
      // this cow opened a mill to make another: on the player's NEXT turn it may not go straight back if that remakes a mill
      s.noReturn[p] = { from: a.to, to: a.from };
    }
    if (removable(s, p).length) { s.removing = true; return s; }
  }
  endTurn(s);
  return s;
}

/** A string that stands for the position, to spot repeats. */
export function key(s) { return s.board.join('') + s.turn + (s.removing ? 'r' : ''); }

/** A small game wrapper: keeps the state, counts repeated positions (the one rule IYP adds), and supports undo. */
export class Game {
  constructor() { this.state = newState(); this.seen = new Map(); this.stack = []; }
  play(a) {
    const legal = legalActions(this.state).some((b) => b.type === a.type && b.at === a.at && b.to === a.to && b.from === a.from);
    if (!legal) return false;
    this.stack.push({ state: this.state, seen: new Map(this.seen) });
    this.state = apply(this.state, a);
    if (!this.state.over && !this.state.removing && phase(this.state) === 'move') {
      const k = key(this.state);
      const n = (this.seen.get(k) || 0) + 1;
      this.seen.set(k, n);
      if (n >= 3) { this.state = clone(this.state); this.state.over = { winner: 0, reason: 'the same position came up three times' }; }
    }
    return true;
  }
  /** Go back to the state before the last n actions. */
  back(n = 1) {
    let snap = null;
    while (n-- > 0 && this.stack.length) snap = this.stack.pop();
    if (snap) { this.state = snap.state; this.seen = snap.seen; }
  }
}
