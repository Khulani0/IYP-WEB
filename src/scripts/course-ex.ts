// The course exercises. Every element with [data-ex] (drawn by src/components/course/Exercise.astro) is brought to life here.
// Seven kinds: sort, spot, headline, rank, frontpage, fixlead, notes. The data formats are in docs/course-engine.md.
//
// Saved on this device (src/scripts/course-store.ts) under state.ex[exerciseId]:
//   { done: true, best: <number right>, total: <number>, tries: <checks so far> }   when finished correctly (notes: when checked once)
// and state.notes["<exerciseId>:<promptId>"] for the notes worksheet.
// When an exercise is finished the element fires a bubbling "ex:done" event with detail { id }.
import { getState, update, storageOk } from './course-store';
import type { Ctx, Hooks, Result } from './course-ex/types';
import { h, icon } from './course-ex/util';
import { mountSort } from './course-ex/sort';
import { mountSpot } from './course-ex/spot';
import { mountHeadline, mountFixLead } from './course-ex/options';
import { mountRank } from './course-ex/rank';
import { mountFrontPage } from './course-ex/frontpage';
import { mountNotes } from './course-ex/notes';

const MOUNTS: Record<string, (c: Ctx) => Hooks> = {
  sort: mountSort, spot: mountSpot, headline: mountHeadline, rank: mountRank, frontpage: mountFrontPage, fixlead: mountFixLead, notes: mountNotes,
};

function mount(root: HTMLElement) {
  const id = root.dataset.ex || '';
  const type = root.dataset.exType || '';
  const mounter = MOUNTS[type];
  const live = root.querySelector<HTMLElement>('[data-ex-live]');
  const json = root.querySelector('script[data-ex-json]');
  if (!mounter || !live || !json) return;
  const ex = JSON.parse(json.textContent || '{}');

  const status = h('p', { class: 'xe-status', role: 'status', 'aria-live': 'polite' });
  const ctx: Ctx = {
    id, ex, root, live, storage: storageOk(),
    say(msg) { status.textContent = ''; window.setTimeout(() => { status.textContent = msg; }, 30); },
    focusCheck() { (checkBtn.hidden ? againBtn : checkBtn).focus(); },
    complete(r) { complete(r); },
  };
  const hooks = mounter(ctx);

  const saved = getState().ex[id];
  let tries: number = (saved && saved.tries) || 0;

  const checkBtn = h('button', { type: 'button', class: 'xe-btn xe-btn--primary', on: { click: () => { const r = hooks.check(); if (r) complete(r); } } }, 'Check my answer');
  const againBtn = h('button', { type: 'button', class: 'xe-btn', hidden: true, on: { click: () => reset(true) } }, 'Try again');
  const doneBtn = h('button', { type: 'button', class: 'xe-btn xe-btn--small', on: { click: () => reset(true) } }, 'Do it again');
  const banner = h('div', { class: 'xe-done', role: 'status', hidden: true }, icon('tick'), h('p', null, hooks.keepActive ? hooks.doneMsg : 'Done earlier. Do it again?'), !hooks.keepActive && doneBtn);

  const sum = h('p', { class: 'xe-sum', tabindex: '-1' });
  const fbList = h('ul', { class: 'xe-fb' });
  const result = h('div', { class: 'xe-result', hidden: true }, sum, fbList);
  const actions = h('div', { class: 'xe-actions' }, hooks.own ? null : checkBtn, againBtn);

  live.prepend(banner, hooks.el);
  live.append(result, actions, status);

  function showResult(r: Result, focus: boolean) {
    sum.replaceChildren(icon(r.ok ? 'tick' : 'cross'), h('strong', { text: r.ok ? ' Well done. ' : ' Not quite yet. ' }), r.msg);
    sum.dataset.res = r.ok ? 'ok' : 'no';
    fbList.replaceChildren(...r.fb.map((f) => h('li', { class: 'xe-fbi', 'data-res': f.ok ? 'ok' : 'no' },
      h('span', { class: 'xe-fb-head' }, icon(f.ok ? 'tick' : 'cross'), h('strong', { class: 'xe-fb-word', text: ` ${f.word}` }), h('span', { class: 'xe-fb-title', text: f.title })),
      f.text ? h('p', { class: 'xe-fb-why', text: f.text }) : null)));
    result.hidden = false;
    if (focus) { sum.focus({ preventScroll: true }); sum.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  }

  function complete(r: Result) {
    tries++;
    status.textContent = '';
    showResult(r, true);
    if (r.ok) {
      update((s) => { s.ex[id] = { done: true, best: r.right, total: r.total, tries }; });
      root.dispatchEvent(new CustomEvent('ex:done', { bubbles: true, detail: { id } }));
    }
    if (!hooks.keepActive) { checkBtn.hidden = true; againBtn.hidden = false; againBtn.textContent = r.ok ? 'Do it again' : 'Try again'; }
    if (hooks.keepActive) banner.hidden = true;
  }

  function reset(focus: boolean) {
    hooks.reset();
    result.hidden = true; banner.hidden = true; status.textContent = '';
    checkBtn.hidden = false; againBtn.hidden = true;
    if (focus) hooks.focusFirst();
  }

  if (saved && saved.done) {
    if (hooks.keepActive) { banner.hidden = false; }
    else { const r = hooks.solve(); if (r) { showResult(r, false); banner.hidden = false; checkBtn.hidden = true; againBtn.hidden = true; } }
  }

  root.querySelector('.xe-fallback')?.remove();
  root.querySelector('.xe-loading')?.remove();
  root.dataset.ready = '';
}

function init() {
  document.querySelectorAll<HTMLElement>('[data-ex]').forEach((root) => {
    if (root.hasAttribute('data-ready')) return;
    try { mount(root); } catch (e) { root.setAttribute('data-failed', ''); console.error('Exercise could not start:', root.dataset.ex, e); }
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
