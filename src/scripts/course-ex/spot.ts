// "Spot the error": the paragraph is made of tappable pieces. Flag the ones that are wrong, then check.
import type { Ctx, Hooks, Result } from './types';
import { h, icon, sr } from './util';

interface Seg { text: string; error: boolean; why?: string }

export function mountSpot(ctx: Ctx): Hooks {
  const segs: Seg[] = ctx.ex.segments;
  let marked: boolean[] = segs.map(() => false);
  let locked = false;
  const btns: HTMLElement[] = [];
  const flags: HTMLElement[] = [];
  const results: HTMLElement[] = [];

  const p = h('p', { class: 'xe-spot-text' });
  segs.forEach((s, i) => {
    const flag = h('span', { class: 'xe-flag' });
    const res = h('span', { class: 'xe-segres' });
    // A span with role=button, not a <button>, so a long piece can wrap across lines like ordinary text.
    const b = h('span', { role: 'button', tabindex: '0', class: 'xe-seg', 'aria-pressed': 'false' }, flag, s.text, res);
    b.addEventListener('click', () => toggle(i));
    b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(i); } });
    btns.push(b); flags.push(flag); results.push(res);
    p.append(b);
    if (i < segs.length - 1) p.append(' ');
  });
  const count = h('p', { class: 'xe-spot-count' });
  const el = h('div', { class: 'xe-spot' },
    h('p', { class: 'xe-how' }, h('strong', { text: 'How to play. ' }), 'Read the paragraph. Tap any part you think is wrong to put a flag on it. Tap again to take the flag off. Then check.'),
    p, count);

  function paint() {
    marked.forEach((m, i) => {
      btns[i].setAttribute('aria-pressed', String(m));
      btns[i].classList.toggle('is-marked', m);
      flags[i].replaceChildren(...(m ? [icon('flag'), sr('Flagged as wrong: ')] : []));
    });
    const n = marked.filter(Boolean).length;
    count.textContent = n ? `${n} flagged` : 'Nothing flagged yet';
  }
  function toggle(i: number) {
    if (locked) return;
    marked[i] = !marked[i];
    paint();
  }

  function evaluate(): Result {
    const fb: Result['fb'] = [];
    let right = 0, caught = 0, missed = 0, falseFlags = 0;
    const errors = segs.filter((s) => s.error).length;
    segs.forEach((s, i) => {
      const m = marked[i];
      const ok = m === s.error;
      if (ok) right++;
      btns[i].dataset.res = ok ? (s.error ? 'caught' : 'fine') : (s.error ? 'missed' : 'false');
      if (m || s.error) {
        results[i].replaceChildren(icon(ok ? 'tick' : 'cross'), sr(m && s.error ? ' (right: this is an error)' : m ? ' (not an error)' : ' (missed: this is an error)'));
      }
      if (m && s.error) { caught++; fb.push({ ok: true, word: 'Right: this is an error', title: s.text, text: s.why }); }
      else if (m && !s.error) { falseFlags++; fb.push({ ok: false, word: 'Not an error', title: s.text, text: s.why || 'This part is correct, so it did not need a flag.' }); }
      else if (!m && s.error) { missed++; fb.push({ ok: false, word: 'Missed: this is an error', title: s.text, text: s.why }); }
    });
    const ok = right === segs.length;
    let msg = ok ? `You found ${errors === 1 ? 'the error' : `all ${errors} errors`} and flagged nothing that was fine.` : `You found ${caught} of ${errors} ${errors === 1 ? 'error' : 'errors'}`;
    if (!ok) msg += falseFlags ? ` and flagged ${falseFlags} ${falseFlags === 1 ? 'part' : 'parts'} that ${falseFlags === 1 ? 'was' : 'were'} fine.` : '.';
    if (!ok) msg += ' The reasons are below. Try again when you are ready.';
    return { right, total: segs.length, ok, msg, fb };
  }

  paint();
  return {
    el,
    check() {
      if (!marked.some(Boolean)) { ctx.say('Flag at least one part first. Tap the parts you think are wrong.'); return null; }
      locked = true; el.classList.add('is-locked');
      return evaluate();
    },
    reset() { marked = segs.map(() => false); locked = false; el.classList.remove('is-locked'); btns.forEach((b, i) => { delete b.dataset.res; results[i].replaceChildren(); }); paint(); },
    solve() { marked = segs.map((s) => s.error); locked = true; el.classList.add('is-locked'); paint(); return evaluate(); },
    focusFirst() { btns[0]?.focus(); },
  };
}
