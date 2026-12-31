// "Sort": put every card in the bucket it belongs in.
// Touch and keyboard: tap a card to pick it up, then tap a bucket (arrow keys move between buckets, Enter or Space puts it down, Escape lets go).
// Mouse and pen: you can also drag a card onto a bucket. Dragging is only a shortcut; nothing needs it.
import type { Ctx, Hooks, Result } from './types';
import { h, icon, sr, shuffle, plural } from './util';

interface Card { text: string; bucket: string; why: string }
interface Bucket { id: string; label: string; hint?: string }

export function mountSort(ctx: Ctx): Hooks {
  const cards: Card[] = ctx.ex.cards;
  const buckets: Bucket[] = ctx.ex.buckets;
  const label = (id: string) => buckets.find((b) => b.id === id)?.label ?? id;

  let place: (string | null)[] = cards.map(() => null);
  let sel: number | null = null;
  let locked = false;
  let suppressClick = false;
  const order = shuffle(cards.map((_, i) => i), true);

  const cardEls: HTMLButtonElement[] = [];
  const liEls: HTMLLIElement[] = [];
  const marks: HTMLElement[] = [];
  const notes: HTMLElement[] = [];

  cards.forEach((c, i) => {
    const mark = h('span', { class: 'xe-mark' });
    const note = h('span', { class: 'xe-card-note' });
    const b = h('button', { type: 'button', class: 'xe-card', 'aria-pressed': 'false' }, mark, h('span', { class: 'xe-card-text', text: c.text }), note);
    b.addEventListener('click', () => { if (suppressClick) return; pick(i); });
    b.addEventListener('pointerdown', (e) => startDrag(e, i, b));
    cardEls.push(b); marks.push(mark); notes.push(note);
    liEls.push(h('li', { class: 'xe-li' }, b));
  });

  const hint = h('p', { class: 'xe-how' }, h('strong', { text: 'How to play. ' }),
    'Tap a card to pick it up, then tap the bucket it belongs in. With a keyboard, press Enter on a card, then use the arrow keys to choose a bucket and press Enter again. With a mouse you can drag a card too.');
  const poolCount = h('span', { class: 'xe-count' });
  const poolUl = h('ul', { class: 'xe-pool-list', 'aria-label': 'Cards still to sort' });
  const backBtn = h('button', { type: 'button', class: 'xe-btn xe-btn--small', hidden: true, on: { click: () => put(null) } }, 'Put the card back in the pile');
  const pool = h('div', { class: 'xe-pool', 'data-drop': '' }, h('div', { class: 'xe-pool-head' }, h('h4', { text: 'Cards to sort' }), poolCount, backBtn), poolUl);

  const bucketUl: Record<string, HTMLUListElement> = {};
  const putBtns: HTMLButtonElement[] = [];
  const bucketsWrap = h('div', { class: 'xe-buckets' });
  for (const b of buckets) {
    const ul = h('ul', { class: 'xe-blist', 'aria-label': `Cards in ${b.label}` });
    bucketUl[b.id] = ul;
    const pb = h('button', { type: 'button', class: 'xe-put', 'aria-disabled': 'true', 'data-bucket': b.id }, 'Put here', sr(` in ${b.label}`));
    pb.addEventListener('click', () => put(b.id));
    pb.addEventListener('keydown', (e) => arrows(e, pb));
    putBtns.push(pb);
    bucketsWrap.append(h('section', { class: 'xe-bucket', 'data-drop': b.id, 'aria-label': b.label }, h('h4', { text: b.label }), b.hint && h('p', { class: 'xe-bhint', text: b.hint }), ul, pb));
  }

  const el = h('div', { class: 'xe-sort' }, hint, pool, bucketsWrap);
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sel !== null) { const i = sel; drop(); cardEls[i].focus(); ctx.say('Card put down. Nothing moved.'); } });

  function render() {
    poolUl.replaceChildren();
    for (const b of buckets) bucketUl[b.id].replaceChildren();
    for (const i of order) (place[i] === null ? poolUl : bucketUl[place[i] as string]).append(liEls[i]);
    const left = place.filter((p) => p === null).length;
    poolCount.textContent = left ? `${left} left` : 'All sorted';
    pool.classList.toggle('is-empty', !left);
    cardEls.forEach((b, i) => { b.setAttribute('aria-pressed', String(sel === i)); b.classList.toggle('is-sel', sel === i); });
    const active = sel !== null;
    putBtns.forEach((p) => { p.setAttribute('aria-disabled', String(!active)); p.classList.toggle('is-ready', active); });
    backBtn.hidden = !(active && place[sel as number] !== null);
    el.classList.toggle('has-sel', active);
  }

  function pick(i: number) {
    if (locked) return;
    if (sel === i) { drop(); ctx.say('Card put down.'); return; }
    sel = i; render();
    ctx.say(`Picked up: ${cards[i].text}. Now choose a bucket.`);
    (putBtns.find((p) => p.dataset.bucket !== place[i]) || putBtns[0]).focus();
  }
  function drop() { sel = null; render(); }

  function put(bucket: string | null) {
    if (locked) return;
    if (sel === null) { ctx.say('Pick up a card first, then choose a bucket.'); return; }
    const i = sel; const was = place[i];
    if (was === bucket) { ctx.say('That card is already there. Choose a different bucket, or press Escape to put it down.'); return; }
    place[i] = bucket; sel = null; render();
    const left = place.filter((p) => p === null).length;
    ctx.say(`${cards[i].text}: now in ${bucket ? label(bucket) : 'the pile'}. ${left ? plural(left, 'card', 'cards') + ' left to sort.' : 'Every card is sorted. Press Check my answer.'}`);
    const next = order.find((k) => place[k] === null);
    if (was !== null) cardEls[i].focus();
    else if (next !== undefined) cardEls[next].focus();
    else ctx.focusCheck();
  }

  function arrows(e: KeyboardEvent, from: HTMLButtonElement) {
    const k = e.key; if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(k)) return;
    e.preventDefault();
    const i = putBtns.indexOf(from);
    const n = putBtns.length;
    putBtns[(i + (k === 'ArrowRight' || k === 'ArrowDown' ? 1 : n - 1)) % n].focus();
  }

  // Pointer drag for mouse and pen only. Touch scrolls the page, so touch uses tap-and-tap.
  function startDrag(e: PointerEvent, i: number, btn: HTMLButtonElement) {
    if (locked || e.pointerType === 'touch' || e.button !== 0) return;
    const sx = e.clientX, sy = e.clientY;
    let ghost: HTMLElement | null = null;
    let over: Element | null = null;
    const mark = (t: Element | null) => { if (over === t) return; over?.classList.remove('is-over'); over = t; over?.classList.add('is-over'); };
    const move = (ev: PointerEvent) => {
      if (!ghost) {
        if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return;
        ghost = h('div', { class: 'xe-ghost', text: cards[i].text, 'aria-hidden': 'true' });
        document.body.append(ghost);
        btn.classList.add('is-drag');
      }
      ghost.style.transform = `translate(${ev.clientX + 10}px, ${ev.clientY + 10}px)`;
      mark(document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-drop]') ?? null);
    };
    const end = (ev: PointerEvent, cancelled: boolean) => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', cancel);
      const target = ghost && !cancelled ? (document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-drop]') as HTMLElement | null) : null;
      mark(null);
      btn.classList.remove('is-drag');
      if (ghost) {
        ghost.remove(); ghost = null;
        suppressClick = true; setTimeout(() => { suppressClick = false; }, 0);
        if (target && root().contains(target)) { sel = i; const was = place[i]; const to = target.dataset.drop || null; if (was !== to) put(to); else { sel = null; render(); } }
      }
    };
    const up = (ev: PointerEvent) => end(ev, false);
    const cancel = (ev: PointerEvent) => end(ev, true);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', cancel);
  }
  const root = () => ctx.root;

  function clearMarks() {
    liEls.forEach((li, i) => { delete li.dataset.res; marks[i].replaceChildren(); notes[i].textContent = ''; });
  }

  function evaluate(): Result {
    const fb = cards.map((c, i) => {
      const ok = place[i] === c.bucket;
      liEls[i].dataset.res = ok ? 'ok' : 'no';
      marks[i].replaceChildren(icon(ok ? 'tick' : 'cross'), sr(ok ? 'Right. ' : 'Not right. '));
      notes[i].textContent = ok ? '' : `Belongs in: ${label(c.bucket)}`;
      return { ok, word: ok ? 'Right' : 'Not quite', title: c.text, text: (ok ? '' : `You put it in ${place[i] ? label(place[i] as string) : 'no bucket'}. It belongs in ${label(c.bucket)}. `) + c.why };
    });
    const right = fb.filter((f) => f.ok).length;
    const ok = right === cards.length;
    return { right, total: cards.length, ok, msg: ok ? `All ${cards.length} cards are in the right bucket.` : `${right} of ${cards.length} cards are in the right bucket. The reasons are below. Try again when you are ready.`, fb };
  }

  render();
  return {
    el,
    check() {
      const left = place.filter((p) => p === null).length;
      if (left) { ctx.say(`Put every card in a bucket first. ${plural(left, 'card is', 'cards are')} still in the pile.`); return null; }
      sel = null; locked = true; render(); el.classList.add('is-locked');
      return evaluate();
    },
    reset() { place = cards.map(() => null); sel = null; locked = false; el.classList.remove('is-locked'); clearMarks(); render(); },
    solve() { place = cards.map((c) => c.bucket); sel = null; locked = true; el.classList.add('is-locked'); render(); return evaluate(); },
    focusFirst() { cardEls[order[0]]?.focus(); },
  };
}
