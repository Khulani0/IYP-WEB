// "Notes": a worksheet. Each box is saved on this device as the learner types (state.notes["<exerciseId>:<promptId>"]).
import type { Ctx, Hooks, Result } from './types';
import { h } from './util';
import { getState, update } from '../course-store';

interface Prompt { id: string; label: string; hint?: string }

export function mountNotes(ctx: Ctx): Hooks {
  const prompts: Prompt[] = ctx.ex.prompts;
  const key = (p: Prompt) => `${ctx.id}:${p.id}`;
  const saved = getState().notes;
  const areas: HTMLTextAreaElement[] = [];
  const stamps: HTMLElement[] = [];
  const timers: number[] = [];

  const el = h('div', { class: 'xe-notes' },
    !ctx.storage && h('p', { class: 'xe-warn' }, 'This browser is not letting the course save anything, so what you write here will be lost when you close the page. If you want to keep it, copy it onto paper or ask a parent or guardian to help you save it.'),
    h('p', { class: 'xe-how' }, h('strong', { text: 'How to use this. ' }), 'Write in the boxes. What you write is saved on this device only, as you type. Nobody else can see it. Check when you have finished.'));

  const cleanups: Array<() => void> = [];
  prompts.forEach((p, i) => {
    const id = `${ctx.id}-n-${p.id}`;
    const hid = `${id}-h`;
    const area = h('textarea', { id, rows: 5, class: 'xe-area', spellcheck: 'true', 'aria-describedby': p.hint ? hid : null }) as HTMLTextAreaElement;
    area.value = saved[key(p)] || '';
    const stamp = h('p', { class: 'xe-saved', role: 'status', 'aria-live': 'polite' });
    const flush = () => { window.clearTimeout(timers[i]); update((s) => { s.notes[key(p)] = area.value; }); stamp.textContent = ctx.storage ? 'Saved on this device.' : 'Not saved: this browser is blocking saving.'; };
    area.addEventListener('input', () => { stamp.textContent = ''; window.clearTimeout(timers[i]); timers[i] = window.setTimeout(flush, 400); });
    area.addEventListener('blur', () => { if (timers[i]) { flush(); timers[i] = 0; } });
    const out = () => { if (timers[i]) { flush(); timers[i] = 0; } };
    window.addEventListener('pagehide', out);
    cleanups.push(() => window.removeEventListener('pagehide', out));
    areas.push(area); stamps.push(stamp);
    el.append(h('div', { class: 'xe-note' }, h('label', { for: id, class: 'xe-note-label', text: p.label }), p.hint && h('p', { class: 'xe-note-hint', id: hid, text: p.hint }), area, stamp));
  });

  function evaluate(): Result {
    const fb = prompts.map((p, i) => { const ok = areas[i].value.trim().length > 0; return { ok, word: ok ? 'Written' : 'Still empty', title: p.label, text: ok ? '' : 'Nothing written here yet. You can come back to it: it will be saved on this device.' }; });
    const right = fb.filter((f) => f.ok).length;
    return { right, total: prompts.length, ok: true, msg: right === prompts.length ? `All ${prompts.length} ${prompts.length === 1 ? 'box has' : 'boxes have'} writing in ${prompts.length === 1 ? 'it' : 'them'}. Your notes stay on this device.` : `${right} of ${prompts.length} boxes have writing in them. You can fill in the rest whenever you like. Your notes stay on this device.`, fb };
  }

  return {
    el, keepActive: true,
    doneMsg: 'Done earlier. Your notes are saved on this device. You can change them and check again.',
    check: () => { timers.forEach((t, i) => { if (t) { window.clearTimeout(t); update((s) => { s.notes[key(prompts[i])] = areas[i].value; }); timers[i] = 0; } }); return evaluate(); },
    reset() { /* notes are never wiped by Try again */ },
    solve: () => null,
    focusFirst() { areas[0]?.focus(); },
  };
}
