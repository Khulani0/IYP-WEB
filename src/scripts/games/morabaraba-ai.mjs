// The computer player for Morabaraba: negamax search with alpha-beta pruning and iterative deepening.
// A "turn" for the search is a whole turn: one placing or moving action, plus the removal that goes with it if it makes a mill.
// Levels: Easy looks one turn ahead and sometimes plays a plain mistake, Medium looks three turns ahead,
// Hard keeps looking deeper until a time limit (about a second) runs out.
import { N, ADJ, MILLS, apply, legalActions, count, phase, flies, other, inMill } from './morabaraba-engine.mjs';

const WIN = 100000;

/** Every complete turn for the player to move: { acts: [action] or [action, removal], state: position afterwards }. */
export function turnsOf(s) {
  const out = [];
  for (const a of legalActions(s)) {
    const c = apply(s, a);
    if (c.removing) {
      const rs = legalActions(c);
      // try the cows with the most links first: they are usually the most useful ones to take
      rs.sort((x, y) => ADJ[y.at].length - ADJ[x.at].length);
      for (const r of rs) out.push({ acts: [a, r], state: apply(c, r), mill: true });
    } else out.push({ acts: [a], state: c, mill: false });
  }
  return out;
}

function mobility(s, p) {
  const fly = flies(s, p);
  let empties = 0;
  if (fly) { for (let i = 0; i < N; i++) if (!s.board[i]) empties++; }
  let m = 0;
  for (let i = 0; i < N; i++) {
    if (s.board[i] !== p) continue;
    if (fly) m += empties;
    else for (const j of ADJ[i]) if (!s.board[j]) m++;
  }
  return m;
}

function lines(s, p) {
  let closed = 0, open2 = 0;
  const foe = other(p);
  for (const l of MILLS) {
    let mine = 0, theirs = 0;
    for (const i of l) { const v = s.board[i]; if (v === p) mine++; else if (v === foe) theirs++; }
    if (mine === 3) closed++;
    else if (mine === 2 && theirs === 0) open2++;
  }
  return [closed, open2];
}

/** How good is this position for player p? Positive is good for p. */
export function evaluate(s, p) {
  const q = other(p);
  let v = (count(s, p) - count(s, q)) * 130;
  const [cp, op] = lines(s, p), [cq, oq] = lines(s, q);
  v += (cp - cq) * 14 + (op - oq) * 11;
  if (phase(s) === 'move') {
    v += (mobility(s, p) - mobility(s, q)) * 4;
    if (flies(s, p) && !flies(s, q)) v += 25;
    if (flies(s, q) && !flies(s, p)) v -= 25;
  } else {
    let a = 0;
    for (let i = 0; i < N; i++) if (s.board[i] === p) a += ADJ[i].length; else if (s.board[i] === q) a -= ADJ[i].length;
    v += a * 2;
  }
  return v;
}

class Out extends Error {}

function negamax(s, depth, alpha, beta, ply, ctx) {
  if (s.over) return s.over.winner === 0 ? 0 : s.over.winner === s.turn ? WIN - ply : -WIN + ply;
  if (depth <= 0) return evaluate(s, s.turn);
  if ((++ctx.nodes & 1023) === 0 && ctx.deadline && Date.now() > ctx.deadline) throw new Out();
  const ts = turnsOf(s);
  // mills first, then the better looking positions: this makes alpha-beta cut much more
  for (const t of ts) t.k = (t.mill ? 1000 : 0) + (depth > 1 ? evaluate(t.state, s.turn) * 0.01 : 0);
  ts.sort((a, b) => b.k - a.k);
  let best = -Infinity;
  for (const t of ts) {
    const v = -negamax(t.state, depth - 1, -beta, -alpha, ply + 1, ctx);
    if (v > best) best = v;
    if (v > alpha) alpha = v;
    if (alpha >= beta) break;
  }
  return best;
}

/** Score every root turn to a given depth. Returns null if the time ran out part way. */
function rootSearch(s, ts, depth, ctx) {
  const scored = [];
  let alpha = -Infinity;
  try {
    for (const t of ts) {
      // a full window for each root move keeps the scores exact enough to choose between and to randomise among
      const v = -negamax(t.state, depth - 1, -Infinity, Infinity, 1, ctx);
      scored.push({ t, v });
      if (v > alpha) alpha = v;
    }
  } catch (e) { if (e instanceof Out) return null; throw e; }
  return scored;
}

const LEVELS = {
  easy: { depth: 1, blunder: 0.28, pickTop: 0.35, ms: 0 },
  medium: { depth: 3, blunder: 0.05, pickTop: 0.1, ms: 0 },
  hard: { depth: 12, blunder: 0, pickTop: 0, ms: 900 },
};

/**
 * Choose a whole turn for the player to move. Returns an array of one or two actions.
 * @param {object} s the position (the player to move must not be waiting to remove)
 * @param {'easy'|'medium'|'hard'} level
 * @param {() => number} rng returns a number from 0 up to but not including 1
 * @param {number} [ms] override the time limit in milliseconds (for tests)
 */
export function chooseTurn(s, level = 'medium', rng = Math.random, ms) {
  const cfg = LEVELS[level] || LEVELS.medium;
  const ts = turnsOf(s);
  if (!ts.length) return [];
  if (ts.length === 1) return ts[0].acts;

  // A human-like slip on the lower levels: now and then play a plain legal turn, but never throw away a win in one turn.
  if (cfg.blunder && rng() < cfg.blunder) {
    const wins = ts.filter((t) => t.state.over && t.state.over.winner === s.turn);
    if (!wins.length) return ts[Math.floor(rng() * ts.length)].acts;
  }

  const limit = ms === undefined ? cfg.ms : ms;
  let scored = null;
  if (limit) {
    // iterative deepening with a deadline: keep the last depth that finished
    const deadline = Date.now() + limit;
    ts.forEach((t) => { t.k = (t.mill ? 1000 : 0) + evaluate(t.state, s.turn) * 0.01; });
    ts.sort((a, b) => b.k - a.k);
    let order = ts;
    for (let d = 1; d <= cfg.depth; d++) {
      const r = rootSearch(s, order, d, { nodes: 0, deadline });
      if (!r) break;
      scored = r;
      r.sort((a, b) => b.v - a.v);
      order = r.map((x) => x.t);
      if (r[0].v >= WIN - 50 || Date.now() > deadline) break;
    }
  } else {
    scored = rootSearch(s, ts, cfg.depth, { nodes: 0, deadline: 0 });
  }
  if (!scored) return ts[0].acts;
  scored.sort((a, b) => b.v - a.v);
  const top = scored[0].v;

  if (cfg.pickTop && rng() < cfg.pickTop && scored.length > 1) {
    // take a good but not the best turn, from the better half, as a person might
    const pool = scored.filter((x) => x.v > -WIN / 2).slice(0, Math.max(2, Math.ceil(scored.length / 3)));
    if (pool.length) return pool[Math.floor(rng() * pool.length)].t.acts;
  }
  // otherwise one of the equally best turns
  const ties = scored.filter((x) => x.v >= top - 1);
  return ties[Math.floor(rng() * ties.length)].t.acts;
}

export { inMill };
