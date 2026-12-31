// The browser side of the course, on every course page. Everything it knows is in two places: the manifest in the page
// (which modules, lessons and tests exist, and where) and this device's saved state (src/scripts/course-store.ts).
//
//  - Gating: lesson 1 of module 1 is always open. A lesson opens when the one before it is done (every check answered correctly).
//    A module test opens when the module's last lesson is done. Lesson 1 of module N+1 opens when module N's test is passed.
//    A locked address typed into the bar shows a polite message and never the lesson: the text sits in [data-gated], which the
//    CSS keeps hidden until this script says it is open (without JavaScript the CSS shows it).
//  - Checks: "Check your understanding" at the end of a lesson; each answer is saved at once, so a reload loses nothing.
//  - States: every [data-lesson], [data-test] and [data-mod] element on a page gets its data-state (locked, open, progress, passed, done).
//  - If the browser blocks storage, nothing can be remembered, so every page is open and a kind note explains.
import { getState, update, storageOk, clearAll } from './course-store';
import { liveModules, lessonDone, lessonOpen, testOpen, testPassed, moduleOpen, moduleState, moduleProgress, resume, titleOfUrl, started, lockedText, capstoneOpen, examOpen, certificateOpen, finishState, type FinishId } from './course-core';
import { sendPending } from './course-counter';

const $ = <T extends HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];
const page = $('[data-course-page]');
const kind = page?.dataset.coursePage ?? '';
const here = location.pathname.endsWith('/') ? location.pathname : location.pathname + '/';

const MOD_LABEL: Record<string, string> = { locked: 'Locked', open: 'Open', progress: 'In progress', passed: 'Passed', soon: 'Coming in the next update' };
const LES_LABEL: Record<string, string> = { locked: 'Locked', open: 'Open', done: 'Done', passed: 'Passed' };
const FIN_LABEL: Record<FinishId, Record<string, string>> = {
  capstone: { locked: 'Locked', open: 'Open', passed: 'Done' },
  exam: { locked: 'Locked', open: 'Open', passed: 'Passed' },
  certificate: { locked: 'Locked', open: 'Open', passed: 'Ready' },
};

// ---------- States on the page ----------
function renderStates() {
  const s = getState();
  for (const m of liveModules) {
    const st = moduleState(s, m.n), pct = moduleProgress(s, m.n);
    for (const el of $$(`[data-mod="${m.n}"]`)) {
      el.dataset.state = st;
      for (const node of $$(`.c-node`, el)) { node.dataset.state = st; }
      for (const t of $$('[data-state-text]', el)) if (!t.closest('[data-lesson],[data-test]')) t.textContent = MOD_LABEL[st];
    }
    for (const node of $$(`.c-node[data-node="${m.n}"]`)) node.dataset.state = st;
    for (const ring of $$<SVGElement & HTMLElement>(`[data-ring="${m.n}"]`)) ring.style.strokeDashoffset = String(100 - pct);
    m.lessons.forEach((l, i) => {
      const state = lessonDone(s, l.id) ? 'done' : lessonOpen(s, m.n, i) ? 'open' : 'locked';
      for (const el of $$(`[data-lesson="${l.id}"]`)) setItem(el, state);
    });
    const tstate = testPassed(s, m.n) ? 'passed' : testOpen(s, m.n) ? 'open' : 'locked';
    for (const el of $$(`[data-test="${m.n}"]`)) setItem(el, tstate);
  }
  for (const id of ['capstone', 'exam', 'certificate'] as FinishId[]) {
    const st = finishState(s, id);
    for (const el of $$(`[data-finish="${id}"]`)) {
      el.dataset.state = st;
      const t = $('[data-state-text]', el);
      if (t) t.textContent = (t.classList.contains('sr') ? ' ' : '') + FIN_LABEL[id][st];
    }
  }
}
function setItem(el: HTMLElement, state: string) {
  el.dataset.state = state;
  const t = $('[data-state-text]', el);
  if (t && !el.hasAttribute('aria-current')) t.textContent = (t.parentElement?.classList.contains('sr') || t.classList.contains('sr') ? ' ' : '') + LES_LABEL[state];
  else if (t) t.textContent = 'This lesson.';
}

// ---------- The gate ----------
function gate() {
  const box = $('[data-gated]');
  if (!box) return true;
  const id = page?.dataset.id;
  const n = Number(page?.dataset.module);
  const s = getState();
  let open = true, index = 0;
  if (kind === 'lesson') {
    const m = liveModules.find((x) => x.n === n);
    index = m ? m.lessons.findIndex((l) => l.id === id) : -1;
    open = index >= 0 && lessonOpen(s, n, index);
  } else if (kind === 'test') {
    open = testOpen(s, n);
  } else if (kind === 'capstone') {
    open = capstoneOpen(s);
  } else if (kind === 'exam') {
    open = examOpen(s);
  } else if (kind === 'certificate') {
    open = certificateOpen(s);
  }
  const lock0 = $('[data-lock]');
  if (open) { box.dataset.open = '1'; lock0?.removeAttribute('data-pending'); return true; }
  box.dataset.locked = '1';
  const lock = $('[data-lock]');
  if (lock) {
    lock.removeAttribute('data-pending'); lock.dataset.show = '1';
    const ttl = $('[data-lock-title]', lock); if (ttl) ttl.textContent = ttl.getAttribute('data-lock-title') || '';
    const r = resume(s);
    const txt = $('[data-lock-text]', lock);
    if (txt) txt.textContent = lockedText(s, kind as 'lesson' | 'test' | 'capstone' | 'exam' | 'certificate', n, index) + ' Your next step is waiting for you.';
    const link = $<HTMLAnchorElement>('[data-lock-link]', lock);
    if (link && r) { link.href = r.url; link.textContent = `Go to where you stopped: ${r.title}`; }
  }
  return false;
}

// ---------- Check your understanding ----------
function initChecks() {
  const root = $('[data-checks]');
  if (!root) return;
  const id = root.dataset.checks!;
  const data = JSON.parse($('[data-checks-data]', root)?.textContent || '[]') as any[];
  const qs = $$('.c-q', root);
  const next = $<HTMLAnchorElement>('[data-next]');
  const note = $('[data-next-note]');
  const save = (key: string) => update((s) => { const l = (s.lessons[id] ??= { checks: {} }); l.checks[key] = true; });
  const done = () => { const l = getState().lessons[id]; return qs.every((_, i) => l?.checks[String(i)]); };

  const unlock = (announce: boolean) => {
    if (qs.every((q) => q.dataset.state === 'done')) {
      update((s) => { (s.lessons[id] ??= { checks: {} }).done = true; });
      if (next) { next.dataset.open = '1'; next.removeAttribute('aria-disabled'); }
      if (note) note.textContent = announce ? 'All correct. You can go on.' : 'You have finished this lesson. You can go on.';
      renderStates();
      sendPending();
    }
  };
  if (next) {
    next.setAttribute('aria-disabled', 'true');
    next.addEventListener('click', (e) => { if (next.getAttribute('aria-disabled') === 'true') { e.preventDefault(); if (note) note.textContent = 'Answer every question above correctly to open the next page.'; } });
  }
  if (note) note.setAttribute('role', 'status');

  const show = (fb: HTMLElement, ok: boolean, why: string) => {
    fb.replaceChildren();
    const p = document.createElement('p'); const b = document.createElement('b');
    b.textContent = ok ? 'Correct. ' : 'Not quite. ';
    p.append(b, document.createTextNode(why));
    fb.append(p); fb.dataset.ok = ok ? 'yes' : 'no';
  };
  const mark = (btn: HTMLElement, st: 'right' | 'wrong') => {
    btn.dataset.state = st;
    const r = $('.c-opt-r', btn); if (r) r.textContent = st === 'right' ? 'Correct' : 'Not this one';
  };
  const lock = (group: HTMLElement) => $$('.c-opt', group).forEach((b) => b.setAttribute('aria-disabled', 'true'));

  qs.forEach((q, i) => {
    const d = data[i];
    const fb = $('[data-fb]', q)!;
    const type = q.dataset.type;
    const finish = (announce: boolean) => { q.dataset.state = 'done'; unlock(announce); };
    const wasDone = !!getState().lessons[id]?.checks[String(i)];

    if (type === 'mc') {
      const group = $('.c-opts', q)!;
      const btns = $$('.c-opt', group);
      const rightIdx = d.options.findIndex((o: any) => o.correct);
      btns.forEach((b, j) => b.addEventListener('click', () => {
        if (q.dataset.state === 'done' || b.getAttribute('aria-disabled') === 'true') return;
        const ok = d.options[j].correct;
        mark(b, ok ? 'right' : 'wrong');
        show(fb, ok, d.options[j].why);
        if (ok) { lock(group); save(String(i)); finish(true); } else b.setAttribute('aria-disabled', 'true');
      }));
      if (wasDone) { mark(btns[rightIdx], 'right'); show(fb, true, d.options[rightIdx].why); lock(group); q.dataset.state = 'done'; }
    }

    if (type === 'tfr') {
      const tf = $('[data-step="tf"]', q)!;
      const rs = $('[data-step="reason"]', q)!;
      const tfB = $$('.c-opt', tf), rB = $$('.c-opt', rs);
      const rightR = d.reasons.findIndex((o: any) => o.correct);
      const tfDone = () => { rs.hidden = false; lock(tf); };
      tfB.forEach((b) => b.addEventListener('click', () => {
        if (q.dataset.state === 'done' || b.getAttribute('aria-disabled') === 'true') return;
        const pick = b.dataset.o === 'true';
        const ok = pick === d.answer;
        mark(b, ok ? 'right' : 'wrong');
        show(fb, ok, pick ? d.whyTrue : d.whyFalse);
        if (ok) tfDone(); else b.setAttribute('aria-disabled', 'true');
      }));
      rB.forEach((b, j) => b.addEventListener('click', () => {
        if (q.dataset.state === 'done' || b.getAttribute('aria-disabled') === 'true') return;
        const ok = d.reasons[j].correct;
        mark(b, ok ? 'right' : 'wrong');
        show(fb, ok, d.reasons[j].why);
        if (ok) { lock(rs); save(String(i)); finish(true); } else b.setAttribute('aria-disabled', 'true');
      }));
      if (wasDone) {
        const t = tfB.find((b) => (b.dataset.o === 'true') === d.answer)!;
        mark(t, 'right'); tfDone(); mark(rB[rightR], 'right'); lock(rs);
        show(fb, true, d.reasons[rightR].why); q.dataset.state = 'done';
      }
    }
  });
  if (qs.length && done()) {
    if (next) { next.dataset.open = '1'; next.removeAttribute('aria-disabled'); }
    if (note) note.textContent = 'You have finished this lesson. You can go on.';
    update((s) => { (s.lessons[id] ??= { checks: {} }).done = true; });
  }
}

// ---------- Landing: continue, clear ----------
function initLanding() {
  const s = getState();
  const box = $('[data-continue]');
  if (box && started(s)) {
    let url = s.last && titleOfUrl(s.last) ? s.last : '';
    const r = resume(s);
    // Where she stopped, unless that page is still locked: then the first page she has not finished.
    if (url) {
      const isLocked = $$('[data-lesson],[data-test]').some((el) => el.querySelector(`a[href="${url}"]`) && el.dataset.state === 'locked');
      if (isLocked && r) url = r.url;
    } else if (r) url = r.url;
    const title = url ? titleOfUrl(url) : null;
    const a = $<HTMLAnchorElement>('[data-continue-link]', box);
    if (url && title && a) {
      a.href = url; a.textContent = title;
      box.hidden = false;
      const start = $('[data-start]'); if (start) start.hidden = true;
    }
  }
}
function initClear() {
  const b = $<HTMLButtonElement>('[data-clear]');
  if (!b) return;
  const status = $('[data-clear-status]');
  const label = b.textContent;
  let timer = 0;
  b.addEventListener('click', () => {
    if (b.dataset.armed !== '1') {
      b.dataset.armed = '1'; b.textContent = 'Press again to clear everything';
      if (status) status.textContent = 'This removes your progress, answers and notes from this device. It cannot be undone.';
      timer = window.setTimeout(() => { b.dataset.armed = ''; b.textContent = label; if (status) status.textContent = ''; }, 6000);
      return;
    }
    clearTimeout(timer);
    clearAll(); b.dataset.armed = ''; b.textContent = label;
    if (status) status.textContent = 'Done. Everything was removed from this device.';
    renderStates(); initLanding();
    const box = $('[data-continue]'); if (box) box.hidden = true;
    const start = $('[data-start]'); if (start) start.hidden = false;
  });
}

// ---------- Module page ----------
function initModule() {
  const n = Number(page?.dataset.module);
  const s = getState();
  const note = $('[data-lock-note]');
  if (note && !moduleOpen(s, n)) {
    const i = liveModules.findIndex((m) => m.n === n);
    const prev = liveModules[i - 1];
    note.hidden = false;
    note.textContent = prev ? `This module is not open yet. Pass the Module ${prev.n} test first. You can read what is in it here.` : '';
  }
}

// ---------- Glossary ----------
function initGlossary() {
  const s = getState();
  const terms = $$('.c-term');
  let learned = 0;
  for (const t of terms) {
    const yes = !!s.lessons[t.dataset.lessonId || ''];
    t.dataset.learned = yes ? 'yes' : 'no';
    const tag = $('.c-learned', t); if (tag) tag.hidden = !yes;
    if (yes) learned++;
  }
  const wrap = $('[data-gloss-toggle]'); if (wrap) wrap.hidden = false;
  const cb = $<HTMLInputElement>('[data-gloss-only]');
  const count = $('[data-gloss-count]');
  const apply = () => {
    const only = !!cb?.checked;
    for (const t of terms) t.hidden = only && t.dataset.learned !== 'yes';
    for (const sec of $$('.c-gl')) sec.hidden = only && !$$('.c-term', sec).some((t) => !t.hidden);
    for (const a of $$<HTMLAnchorElement>('.c-az a')) { const sec = document.getElementById(a.hash.slice(1))?.closest('.c-gl') as HTMLElement | null; a.hidden = !!sec?.hidden; }
    if (count) count.textContent = only ? `Showing ${learned} of ${terms.length} words.` : `${learned} of ${terms.length} words learned.`;
  };
  cb?.addEventListener('change', apply);
  apply();
}

// ---------- Start ----------
function start() {
  if (!storageOk()) { const n = $('[data-storage-note]'); if (n) n.hidden = false; }
  const open = gate();
  document.documentElement.classList.add('c-ready'); // the footer stays hidden until the gate has decided, so nothing jumps
  if (open) {
    // Remember where she is, and (for a lesson) that she has opened it: the glossary uses that to mark words as learned.
    update((s) => {
      s.last = here;
      const id = page?.dataset.id;
      if (kind === 'lesson' && id) s.lessons[id] ??= { checks: {} };
    });
  }
  renderStates();
  sendPending();
  if (open && kind === 'lesson') initChecks();
  if (kind === 'landing') { initLanding(); initClear(); }
  if (kind === 'module') initModule();
  if (kind === 'glossary') initGlossary();
  if (kind === 'lesson' || kind === 'module') initClear();
  document.documentElement.classList.add('course-ready');
}
document.addEventListener('course:changed', () => { renderStates(); sendPending(); }); // sent by the test, exam and capstone scripts after a result
if (page) start();
