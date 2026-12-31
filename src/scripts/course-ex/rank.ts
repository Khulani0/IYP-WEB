// "Rank": put the sources in order, strongest first. Every row has Move up and Move down buttons, so it works by touch, keyboard and mouse.
import type { Ctx, Hooks, Result } from './types';
import { h, icon, sr, shuffle } from './util';

interface Item { text: string; why: string }

export function mountRank(ctx: Ctx): Hooks {
  const items: Item[] = ctx.ex.items;
  const n = items.length;
  const top: string = ctx.ex.top || 'Strongest';
  const bottom: string = ctx.ex.bottom || 'Weakest';
  let order = shuffle(items.map((_, i) => i), true);
  let locked = false;
  let res: boolean[] = [];

  const list = h('ol', { class: 'xe-rank-list' });
  const el = h('div', { class: 'xe-rank' },
    h('p', { class: 'xe-how' }, h('strong', { text: 'How to play. ' }), 'Use the Move up and Move down buttons to put the strongest source at the top and the weakest at the bottom. Then check.'),
    h('p', { class: 'xe-end xe-end--top' }, icon('up'), ` Top: ${top}`),
    list,
    h('p', { class: 'xe-end xe-end--bottom' }, icon('down'), ` Bottom: ${bottom}`));

  function render(focus?: { pos: number; dir: 'up' | 'down' }) {
    list.replaceChildren();
    order.forEach((idx, pos) => {
      const it = items[idx];
      const up = h('button', { type: 'button', class: 'xe-btn xe-move', 'aria-disabled': String(locked || pos === 0), 'data-dir': 'up' }, icon('up'), 'Move up', sr(`: ${it.text}`));
      const down = h('button', { type: 'button', class: 'xe-btn xe-move', 'aria-disabled': String(locked || pos === n - 1), 'data-dir': 'down' }, icon('down'), 'Move down', sr(`: ${it.text}`));
      up.addEventListener('click', () => move(pos, -1));
      down.addEventListener('click', () => move(pos, 1));
      const li = h('li', { class: 'xe-rank-row' },
        h('span', { class: 'xe-pos', 'aria-hidden': 'true', text: String(pos + 1) }),
        h('span', { class: 'xe-rank-body' }, sr(`Position ${pos + 1} of ${n}. `), h('span', { class: 'xe-rank-text', text: it.text }), h('span', { class: 'xe-card-note' })),
        h('span', { class: 'xe-rank-btns' }, up, down));
      if (locked && res.length) {
        const ok = res[pos];
        li.dataset.res = ok ? 'ok' : 'no';
        const body = li.querySelector('.xe-rank-body') as HTMLElement;
        body.prepend(h('span', { class: 'xe-mark' }, icon(ok ? 'tick' : 'cross'), sr(ok ? 'Right place. ' : 'Not the right place. ')));
        if (!ok) (li.querySelector('.xe-card-note') as HTMLElement).textContent = `Belongs at number ${idx + 1}`;
      }
      list.append(li);
    });
    if (focus) {
      const row = list.children[focus.pos] as HTMLElement | undefined;
      const btn = row?.querySelector(`[data-dir="${focus.dir}"]`) as HTMLElement | null;
      const other = row?.querySelector(`[data-dir="${focus.dir === 'up' ? 'down' : 'up'}"]`) as HTMLElement | null;
      (btn?.getAttribute('aria-disabled') === 'true' ? other : btn)?.focus();
    }
  }

  function move(pos: number, by: -1 | 1) {
    if (locked) return;
    const to = pos + by;
    if (to < 0 || to >= n) { ctx.say(by < 0 ? 'Already at the top.' : 'Already at the bottom.'); return; }
    [order[pos], order[to]] = [order[to], order[pos]];
    render({ pos: to, dir: by < 0 ? 'up' : 'down' });
    ctx.say(`${items[order[to]].text}: now number ${to + 1} of ${n}.`);
  }

  function evaluate(): Result {
    res = order.map((idx, pos) => idx === pos);
    const right = res.filter(Boolean).length;
    const ok = right === n;
    render();
    // The answer list goes strongest first, and says where the learner put each source.
    const fb = items.map((it, k) => {
      const at = order.indexOf(k);
      return { ok: at === k, word: at === k ? 'Right place' : 'Not quite', title: `Number ${k + 1}: ${it.text}`, text: (at === k ? '' : `You put it at number ${at + 1}. `) + it.why };
    });
    return { right, total: n, ok, msg: ok ? 'Every source is in the right place.' : `${right} of ${n} sources are in the right place. The right order and the reasons are below. Try again when you are ready.`, fb };
  }

  render();
  return {
    el,
    check() { locked = true; return evaluate(); },
    reset() { order = shuffle(items.map((_, i) => i), true); locked = false; res = []; render(); },
    solve() { order = items.map((_, i) => i); locked = true; return evaluate(); },
    focusFirst() { (list.querySelector('.xe-move:not([aria-disabled="true"])') as HTMLElement | null)?.focus(); },
  };
}
