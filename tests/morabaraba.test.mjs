// Unit tests for the Morabaraba rules engine. Run with:  node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  N, MILLS, MILLS_OF, ADJ, XY, newState, apply, legalActions, destinations, removable, inMill, phase, flies, count, Game,
} from '../src/scripts/games/morabaraba-engine.mjs';

/** Build a position. cows: { point: player }, hands: [navyInHand, redInHand]. */
function mk(cows, hands = [0, 0], turn = 1) {
  const s = newState();
  for (const [p, v] of Object.entries(cows)) s.board[+p] = v;
  s.hand = [0, hands[0], hands[1]];
  s.turn = turn;
  return s;
}
const act = (s, ...list) => list.reduce((st, a) => { assert.ok(!st.over, 'game ended early'); assert.ok(legalActions(st).some((b) => JSON.stringify(b) === JSON.stringify(a)), 'illegal: ' + JSON.stringify(a)); return apply(st, a); }, s);
const mv = (from, to) => ({ type: 'move', from, to });
const pl = (to) => ({ type: 'place', to });
const rm = (at) => ({ type: 'remove', at });

test('the board has 24 points and 20 mills (12 sides, 4 connectors, 4 diagonals)', () => {
  assert.equal(N, 24);
  assert.equal(MILLS.length, 20);
  const sets = new Set(MILLS.map((l) => [...l].sort((a, b) => a - b).join()));
  assert.equal(sets.size, 20, 'no mill is listed twice');
  for (const l of MILLS) {
    assert.equal(l.length, 3);
    const [a, b, c] = l.map((p) => XY[p]);
    const cross = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    assert.equal(cross, 0, 'the three points of a mill are in one straight line: ' + l);
  }
  // diagonals run through the corners of all three squares
  for (const k of [0, 2, 4, 6]) assert.ok(MILLS.some((l) => l.join() === [k, 8 + k, 16 + k].join()));
  for (let p = 0; p < N; p++) assert.equal(MILLS_OF[p].length, p % 2 === 0 ? 3 : 2, 'corners are in 3 mills, middles in 2');
});

test('the lines of the board: 40 links, each one both ways', () => {
  let total = 0;
  for (let p = 0; p < N; p++) {
    for (const q of ADJ[p]) assert.ok(ADJ[q].includes(p), `${p} and ${q} link both ways`);
    total += ADJ[p].length;
  }
  assert.equal(total, 80);
  assert.equal(ADJ[0].length, 3); // outer corner: two along the square, one diagonal inward
  assert.equal(ADJ[9].length, 4); // middle square, middle of a side: two along the square, two connectors
  assert.equal(ADJ[8].length, 4); // middle corner: two along the square, two diagonals
});

test('Navy moves first, cows are placed one at a time on empty points, 12 each', () => {
  let s = newState();
  assert.equal(s.turn, 1);
  assert.equal(s.hand[1], 12); assert.equal(s.hand[2], 12);
  assert.equal(legalActions(s).length, 24);
  s = act(s, pl(0));
  assert.equal(s.turn, 2); assert.equal(s.hand[1], 11);
  assert.equal(legalActions(s).length, 23);
  assert.ok(!legalActions(s).some((a) => a.to === 0), 'an occupied point is not offered');
  assert.equal(phase(s), 'place');
});

test('placing three in a line makes a mill and the player must remove a cow', () => {
  let s = mk({ 0: 1, 1: 1, 9: 2, 10: 2 }, [5, 5]);
  s = act(s, pl(2));
  assert.equal(s.removing, true);
  assert.equal(s.turn, 1, 'still the same player until the cow is taken');
  assert.deepEqual(legalActions(s).map((a) => a.type), ['remove', 'remove']);
  s = act(s, rm(9));
  assert.equal(s.board[9], 0);
  assert.equal(s.turn, 2);
  assert.equal(s.removing, false);
});

test('a diagonal is a line of three', () => {
  let s = mk({ 0: 1, 8: 1 }, [5, 5]);
  s = act(s, pl(16));
  assert.equal(s.removing, false, 'no cow to take yet because red has no cows on the board');
  s = mk({ 0: 1, 8: 1, 20: 2 }, [5, 5]);
  s = act(s, pl(16));
  assert.equal(s.removing, true);
});

test('cows in a mill are safe, unless every opposing cow is in a mill', () => {
  // Red has a mill on 0,1,2 and a loose cow on 20
  let s = mk({ 0: 2, 1: 2, 2: 2, 20: 2, 9: 1, 10: 1 }, [3, 3]);
  assert.deepEqual(removable(s, 1), [20]);
  // now Red's only cows are the three in the mill: they can all be taken
  s = mk({ 0: 2, 1: 2, 2: 2, 9: 1, 10: 1 }, [3, 3]);
  assert.deepEqual(removable(s, 1).sort((a, b) => a - b), [0, 1, 2]);
  assert.ok(inMill(s.board, 0));
});

test('two mills at once still take only one cow', () => {
  // Navy places at 2 and completes the top side (0,1,2) and the right side (2,3,4)
  let s = mk({ 0: 1, 1: 1, 3: 1, 4: 1, 12: 2, 13: 2, 14: 2, 20: 2 }, [4, 4]);
  s = act(s, pl(2));
  assert.equal(s.removing, true);
  s = act(s, rm(20));
  assert.equal(s.removing, false);
  assert.equal(s.turn, 2);
  assert.equal(s.board.filter((v) => v === 2).length, 3);
});

test('moving: a cow steps only to a touching empty point, and only after every cow is placed', () => {
  const s = mk({ 0: 1, 1: 2, 4: 1, 12: 2, 20: 1, 22: 1, 21: 2, 15: 2 }, [0, 0]);
  assert.equal(phase(s), 'move');
  assert.deepEqual(destinations(s, 0).sort((a, b) => a - b), [7, 8]); // 1 is taken by Red
  assert.ok(!destinations(s, 0).includes(2), 'not two steps');
  const busy = mk({ 0: 1 }, [3, 3]);
  assert.ok(legalActions(busy).every((a) => a.type === 'place'), 'no moving while cows are still to be placed');
});

test('moving a cow to make a mill removes a cow', () => {
  let s = mk({ 0: 1, 1: 1, 10: 1, 12: 2, 13: 2, 14: 2, 22: 2 }, [0, 0]);
  // Navy has 0,1 and a cow at 10 that can step down... 9 touches 1? 9 is below 1 (ring 1, k=1). 10 -> 2 is a diagonal link
  s = act(s, mv(10, 2));
  assert.equal(s.removing, true);
});

test('flying: only a player with exactly three cows may jump to any empty point', () => {
  const s = mk({ 0: 1, 4: 1, 18: 1, 3: 2, 5: 2, 7: 2, 9: 2, 12: 2 }, [0, 0], 1);
  assert.ok(flies(s, 1));
  assert.ok(!flies(s, 2));
  const d = destinations(s, 0);
  assert.equal(d.length, N - 8, 'every empty point');
  const red = { ...s, turn: 2 };
  assert.ok(destinations(red, 3).every((t) => ADJ[3].includes(t)), 'the player with more cows still walks');
});

test('flying also applies when both players are down to three', () => {
  const s = mk({ 0: 1, 2: 1, 4: 1, 12: 2, 14: 2, 20: 2 }, [0, 0], 2);
  assert.ok(flies(s, 1) && flies(s, 2));
});

test('cows still in hand count: no one flies, and no one has lost, while placing', () => {
  let s = mk({ 0: 1, 1: 1, 9: 2, 17: 2 }, [4, 2]);
  assert.equal(count(s, 2), 4);
  assert.ok(!flies(s, 2), 'still placing, so no flying');
  s = act(s, pl(2), rm(9));
  assert.equal(s.over, null, 'Red has 3 cows left (one on the board, two in hand), so the game goes on');
  assert.equal(count(s, 2), 3);
  assert.ok(!flies(s, 2), 'Red does not fly until every cow is placed');
});

test('win: the opponent is left with two cows', () => {
  let s = mk({ 0: 1, 1: 1, 10: 1, 14: 2, 15: 2, 20: 2 }, [0, 0], 1);
  s = act(s, mv(10, 2), rm(14));
  assert.deepEqual(s.over, { winner: 1, reason: 'fewer than three cows' });
  assert.deepEqual(legalActions(s), []);
});

test('win: the opponent has no legal move', () => {
  // Red has four cows, one at each outer corner. Navy cows fill every point next to them.
  const cows = { 0: 2, 2: 2, 4: 2, 6: 2 };
  for (const p of [1, 3, 5, 7, 8, 10, 12, 14, 20]) cows[p] = 1;
  let s = mk(cows, [0, 0], 2);
  assert.deepEqual(legalActions(s), [], 'Red cannot move');
  s.turn = 1;
  s = act(s, mv(20, 21));
  assert.deepEqual(s.over, { winner: 1, reason: 'no legal move' });
});

test('draw: the board fills up with no cow taken', () => {
  // 23 cows on the board, no mills possible, the last placement fills the board
  const cows = {};
  // fill in a pattern with no three in a row of the same colour on any mill
  const pattern = [1, 2, 1, 2, 2, 1, 2, 1, 2, 1, 1, 2, 1, 2, 2, 1, 1, 2, 2, 1, 2, 1, 1, 2];
  for (let i = 0; i < 23; i++) cows[i] = pattern[i];
  for (const l of MILLS) {
    const v = l.map((p) => pattern[p]);
    assert.ok(!(v[0] === v[1] && v[1] === v[2]), 'the test pattern has no mill: ' + l);
  }
  const s = mk(cows, [pattern[23] === 1 ? 1 : 0, pattern[23] === 2 ? 1 : 0], pattern[23]);
  const t = apply(s, pl(23));
  assert.deepEqual(t.over, { winner: 0, reason: 'the board filled up' });
});

test('draw: a player has three cows and nobody makes a mill in ten turns each', () => {
  const g = new Game();
  g.state = mk({ 0: 1, 4: 1, 20: 1, 3: 2, 7: 2, 13: 2, 17: 2 }, [0, 0], 1);
  // Navy (three cows, flying) sends one cow to ten different points, so no position repeats; Red steps a cow to and fro.
  const route = [5, 6, 21, 22, 23, 19, 15, 14, 11, 1];
  let from = 0, plies = 0;
  for (let i = 0; i < 10 && !g.state.over; i++) {
    assert.ok(g.play(mv(from, route[i])), 'navy ' + i); plies++; from = route[i];
    if (g.state.over) break;
    assert.ok(g.play(i % 2 === 0 ? mv(17, 16) : mv(16, 17)), 'red ' + i); plies++;
  }
  assert.ok(g.state.over, 'the game was declared over');
  assert.deepEqual(g.state.over, { winner: 0, reason: 'nobody made a mill for ten turns each' });
  assert.equal(plies, 20);
});

test('repeat rule: a cow that opens a mill to make another may not go straight back to remake the first', () => {
  // Navy has a mill on 0,1,2 and cows on 15 and 23. Stepping 0 to 7 opens that mill and makes the line 7,15,23.
  let s = mk({ 0: 1, 1: 1, 2: 1, 15: 1, 23: 1, 11: 2, 13: 2, 19: 2, 20: 2 }, [0, 0], 1);
  s = act(s, mv(0, 7));
  assert.equal(s.removing, true, 'a new mill was made');
  assert.deepEqual(s.noReturn[1], { from: 7, to: 0 });
  s = act(s, rm(20));
  s = act(s, mv(11, 10)); // Red makes a harmless move
  assert.ok(!legalActions(s).some((a) => a.type === 'move' && a.from === 7 && a.to === 0), 'the way straight back is closed this turn');
  assert.ok(legalActions(s).some((a) => a.type === 'move' && a.from === 15), 'other moves are fine');
  s = act(s, mv(15, 14));
  assert.equal(s.noReturn[1], null, 'the ban lasts one turn only');
  s = act(s, mv(10, 11));
  assert.ok(legalActions(s).some((a) => a.type === 'move' && a.from === 7 && a.to === 0), 'now it may go back');
});

test('the repeat rule does not stop an ordinary quiet move back and forth', () => {
  let s = mk({ 0: 1, 4: 1, 20: 1, 22: 1, 11: 2, 13: 2, 19: 2, 21: 2 }, [0, 0], 1);
  s = act(s, mv(0, 1));
  s = act(s, mv(11, 10));
  assert.ok(legalActions(s).some((a) => a.from === 1 && a.to === 0), 'no mill was involved, so stepping back is allowed');
});

test('undo steps back and keeps the position count in step', () => {
  const g = new Game();
  g.play(pl(0)); g.play(pl(1)); g.play(pl(2));
  assert.equal(g.state.board[2], 1);
  g.back(2);
  assert.equal(g.state.board[2], 0);
  assert.equal(g.state.board[1], 0);
  assert.equal(g.state.board[0], 1);
  assert.equal(g.state.turn, 2);
});

test('three repeats of the same position in the moving phase is a draw (an IYP addition)', () => {
  const g = new Game();
  g.state = mk({ 0: 1, 4: 1, 20: 1, 3: 2, 7: 2, 13: 2, 17: 2 }, [0, 0], 1);
  // fly back and forth: positions repeat every four plies
  const loop = [mv(0, 5), mv(17, 16), mv(5, 0), mv(16, 17)];
  for (let r = 0; r < 3 && !g.state.over; r++) for (const a of loop) { if (g.state.over) break; assert.ok(g.play(a)); }
  assert.ok(g.state.over);
  assert.equal(g.state.over.winner, 0);
});

test('200 random games: legal moves only, cow counts stay right, and every game ends', () => {
  let seed = 12345;
  const rnd = (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
  const results = { 0: 0, 1: 0, 2: 0, open: 0 };
  for (let g = 0; g < 200; g++) {
    const game = new Game();
    let steps = 0;
    while (!game.state.over && steps++ < 1500) {
      const acts = legalActions(game.state);
      assert.ok(acts.length > 0, 'a live game always has a legal action');
      assert.ok(game.play(acts[rnd(acts.length)]));
      const s = game.state;
      for (const p of [1, 2]) assert.ok(count(s, p) <= 12 && count(s, p) >= 0);
      assert.ok(s.board.filter((v) => v).length <= 24);
    }
    if (game.state.over) results[game.state.over.winner]++; else results.open++;
  }
  assert.equal(results.open, 0, 'every random game finished');
});
