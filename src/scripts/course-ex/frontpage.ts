// "Front page": a made-up newspaper page (drawn in HTML and CSS by ex/FrontPage.astro). The learner can look around first,
// then do the tasks: each task names a part to tap. The parts are real keyboard targets (role=button, Tab or arrow keys).
import type { Ctx, Hooks, Result } from './types';
import { h, icon, sr } from './util';
import { PARTS, type PartId } from './parts';

interface Task { ask: string; part: PartId; why: string }

export function mountFrontPage(ctx: Ctx): Hooks {
  const tasks: Task[] = ctx.ex.tasks;
  const stage = ctx.live.querySelector('.xe-stage') as HTMLElement;
  const parts = Array.from(stage.querySelectorAll<HTMLElement>('[data-part]'));
  const byId = (p: PartId) => parts.find((x) => x.dataset.part === p)!;

  let mode: 'look' | 'tasks' = 'look';
  let ti = 0;
  let choice: PartId | null = null;
  let checked = false;
  let finished = false;
  const answers: (PartId | null)[] = tasks.map(() => null);
  const outcome: (boolean | null)[] = tasks.map(() => null);

  // Make every part a keyboard-friendly button. The label describes the part by its look and place, not by its name.
  parts.forEach((p) => {
    const id = p.dataset.part as PartId;
    p.setAttribute('role', 'button');
    p.setAttribute('tabindex', '0');
    // The name is the words shown on the part (WCAG 2.5.3, label in name); the look and place go in the description.
    const desc = `Part of the front page, ${PARTS[id].look}`;
    if ((p.textContent || '').trim()) p.setAttribute('aria-description', desc); else p.setAttribute('aria-label', desc); // a part with no words (the photograph) needs a name
    p.addEventListener('click', () => tap(id));
    p.addEventListener('keydown', (e) => {
      const k = e.key;
      if (k === 'Enter' || k === ' ') { e.preventDefault(); tap(id); }
      else if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(k)) {
        e.preventDefault();
        const i = parts.indexOf(p);
        parts[(i + (k === 'ArrowRight' || k === 'ArrowDown' ? 1 : parts.length - 1)) % parts.length].focus();
      }
    });
  });
  stage.classList.add('is-live');

  const clearChips = () => parts.forEach((p) => { p.classList.remove('is-pick', 'is-answer', 'is-wrong'); p.removeAttribute('data-chip'); });
  function chip(id: PartId, kind: 'is-pick' | 'is-answer' | 'is-wrong', text: string) { const p = byId(id); p.classList.add(kind); p.dataset.chip = text; }

  // ----- the control panel above the page -----
  const lookBtn = h('button', { type: 'button', class: 'xe-btn xe-tab', 'aria-pressed': 'true', on: { click: () => setMode('look') } }, 'Look around');
  const taskBtn = h('button', { type: 'button', class: 'xe-btn xe-tab', 'aria-pressed': 'false', on: { click: () => setMode('tasks') } }, 'Do the tasks');
  const panel = h('div', { class: 'xe-fp-panel' });
  const el = h('div', { class: 'xe-fp-ctl' },
    h('div', { class: 'xe-tabs', role: 'group', 'aria-label': 'What to do' }, lookBtn, taskBtn),
    panel);

  function setMode(m: 'look' | 'tasks') {
    mode = m;
    if (m === 'tasks') { checked = false; choice = null; }
    lookBtn.setAttribute('aria-pressed', String(m === 'look'));
    taskBtn.setAttribute('aria-pressed', String(m === 'tasks'));
    clearChips(); choice = null;
    if (m === 'look') drawLook(null); else drawTask();
  }

  function drawLook(id: PartId | null) {
    panel.replaceChildren();
    panel.removeAttribute('data-kind');
    if (!id) { panel.append(h('p', { class: 'xe-fp-tip' }, icon('info'), ' Tap any part of the page to see what it is called and what it does. Take your time. When you are ready, choose Do the tasks.')); return; }
    panel.append(h('div', { role: 'status', 'aria-live': 'polite' }, h('h4', { class: 'xe-fp-name', text: PARTS[id].name }), h('p', { text: PARTS[id].does })));
  }

  function drawTask() {
    panel.replaceChildren();
    panel.dataset.kind = 'task';
    if (finished) { panel.append(h('p', { class: 'xe-fp-tip' }, icon('tick'), ' All the tasks are done. Your results are below the page.')); return; }
    const t = tasks[ti];
    const live = h('div', { class: 'xe-fp-fb', role: 'status', 'aria-live': 'polite' });
    const pickLine = h('p', { class: 'xe-fp-pick' }, choice ? 'You have chosen a part. You can change your mind, or check.' : 'Tap a part of the page to choose it.');
    const check = h('button', { type: 'button', class: 'xe-btn xe-btn--primary', 'aria-disabled': String(!choice), on: { click: () => checkTask(check, live) } }, 'Check my answer');
    panel.append(
      h('p', { class: 'xe-fp-step', text: `Task ${ti + 1} of ${tasks.length}` }),
      h('p', { class: 'xe-ask', tabindex: '-1', text: t.ask }),
      pickLine, h('div', { class: 'xe-fp-btns' }, check), live);
    (panel as any)._check = check;
    (panel as any)._pick = pickLine;
  }

  function checkTask(check: HTMLElement, live: HTMLElement) {
    if (checked) return;
    if (!choice) { ctx.say('Tap a part of the page first, then check.'); return; }
    const t = tasks[ti];
    const ok = choice === t.part;
    checked = true; answers[ti] = choice; outcome[ti] = ok;
    clearChips();
    chip(t.part, 'is-answer', `Answer: ${PARTS[t.part].name}`);
    if (!ok) chip(choice, 'is-wrong', `Your choice: ${PARTS[choice].name}`);
    check.hidden = true;
    (panel as any)._pick.hidden = true;
    const last = ti === tasks.length - 1;
    live.replaceChildren(
      h('p', { class: 'xe-fp-verdict', 'data-res': ok ? 'ok' : 'no' }, icon(ok ? 'tick' : 'cross'), h('strong', { text: ok ? ' Right. ' : ' Not quite. ' }), ok ? `That is the ${PARTS[t.part].name.toLowerCase()}.` : `You chose the ${PARTS[choice].name.toLowerCase()}. The answer is the ${PARTS[t.part].name.toLowerCase()}, now outlined on the page.`),
      h('p', { text: t.why }));
    const next = h('button', { type: 'button', class: 'xe-btn xe-btn--primary', on: { click: () => { if (last) finish(); else { ti++; checked = false; choice = null; clearChips(); drawTask(); panel.querySelector<HTMLElement>('.xe-ask')?.focus(); } } } }, last ? 'See my results' : 'Next task');
    live.append(h('div', { class: 'xe-fp-btns' }, next));
    next.focus();
  }

  function result(): Result {
    const fb = tasks.map((t, i) => {
      const ok = outcome[i] === true;
      return { ok, word: ok ? 'Right' : 'Not quite', title: t.ask, text: (ok ? '' : `You chose the ${answers[i] ? PARTS[answers[i] as PartId].name.toLowerCase() : 'nothing'}. `) + `The answer is the ${PARTS[t.part].name.toLowerCase()}. ${t.why}` };
    });
    const right = fb.filter((f) => f.ok).length;
    const ok = right === tasks.length;
    return { right, total: tasks.length, ok, msg: ok ? `All ${tasks.length} tasks were right.` : `${right} of ${tasks.length} tasks were right. The answers and the reasons are below. Try again when you are ready.`, fb };
  }
  function finish() { finished = true; clearChips(); drawTask(); ctx.complete(result()); }

  function tap(id: PartId) {
    if (mode === 'look') { clearChips(); chip(id, 'is-pick', PARTS[id].name); drawLook(id); return; }
    if (finished || checked) return;
    choice = id;
    clearChips(); chip(id, 'is-pick', 'Your choice');
    const chk = (panel as any)._check as HTMLElement | undefined;
    chk?.setAttribute('aria-disabled', 'false');
    const pl = (panel as any)._pick as HTMLElement | undefined;
    if (pl) pl.textContent = 'You have chosen a part, marked "Your choice" on the page. You can pick a different one, or check.';
    ctx.say('Part chosen. Press Check my answer, or choose a different part.');
  }

  drawLook(null);
  return {
    el, own: true,
    check: () => null,
    reset() { finished = false; ti = 0; choice = null; checked = false; answers.fill(null); outcome.fill(null); clearChips(); setMode('tasks'); },
    solve() { tasks.forEach((t, i) => { answers[i] = t.part; outcome[i] = true; }); finished = true; setMode('tasks'); return result(); },
    focusFirst() { panel.querySelector<HTMLElement>('.xe-ask')?.focus(); },
  };
}
