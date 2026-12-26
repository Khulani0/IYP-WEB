// "Write Your First Story": progress, notes, quizzes and the Story Pack.
// Everything is kept in this browser's localStorage under keys that start with "iyp-course-v1". Nothing is sent anywhere.
// If storage is blocked, the course still works for the open page and says so kindly.

const PREFIX = 'iyp-course-v1';
const KEY = PREFIX; // one JSON object: { done: {id: 1}, last: "/course/...", notes: {key: value} }
type State = { done: Record<string, 1>; last?: string; notes: Record<string, string> };

let memory: State = { done: {}, notes: {} };
let canStore = true;
function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    const s = raw ? JSON.parse(raw) : {};
    memory = { done: s.done ?? {}, last: s.last, notes: s.notes ?? {} };
  } catch { canStore = false; }
  return memory;
}
function save() {
  if (!canStore) return;
  try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch { canStore = false; showStorageNote(); }
}
function clearAll(notesOnly: boolean) {
  if (notesOnly) memory.notes = {};
  else memory = { done: {}, notes: {} };
  try {
    if (notesOnly) save();
    else for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (k && k.startsWith(PREFIX)) localStorage.removeItem(k); }
  } catch { /* nothing stored */ }
}
function showStorageNote() { document.querySelectorAll<HTMLElement>('[data-storage-note]').forEach((n) => (n.hidden = false)); }

const $ = <T extends Element>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];
const words = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

load();
if (!canStore) showStorageNote();

// ---------- Ticks in the contents ----------
function paintTicks() {
  $$<HTMLElement>('[data-tick]').forEach((a) => {
    const id = a.dataset.tick!;
    const on = !!memory.done[id];
    a.classList.toggle('is-done', on);
    const label = $<HTMLElement>(`[data-tick-label="${id}"]`, a);
    if (label) label.textContent = on ? ' (done)' : '';
  });
}
paintTicks();
const markDone = (id: string) => { memory.done[id] = 1; save(); paintTicks(); };

// ---------- A course page ----------
const page = $<HTMLElement>('[data-course-page]');
if (page && page.dataset.id) {
  const id = page.dataset.id;
  const kind = page.dataset.kind;
  memory.last = location.pathname; save();
  // Next marks this page done. Summaries and the Story Pack count as done when opened.
  $$<HTMLAnchorElement>('[data-next-page]').forEach((a) => a.addEventListener('click', () => markDone(id)));
  if (kind === 'summary' || kind === 'storypack') markDone(id);
  if (kind === 'summary') {
    const ids = (page.dataset.moduleIds ?? '').split(' ').filter(Boolean);
    const missing = ids.filter((x) => !memory.done[x] && x !== id && !x.endsWith('story-pack'));
    const badge = $<HTMLElement>('[data-module-complete]');
    const miss = $<HTMLElement>('[data-module-missing]');
    if (!missing.length && badge) badge.hidden = false;
    else if (miss) {
      const names = missing.map((x) => $<HTMLElement>(`[data-tick="${x}"] .c-toc-t`)?.textContent).filter(Boolean);
      miss.textContent = `You have not ticked off ${names.length === 1 ? 'one page' : `${names.length} pages`} in this module yet: ${names.join(', ')}. You can go back any time from Course contents.`;
      miss.hidden = false;
    }
  }
}

// ---------- Notes: every box with data-note saves as she types ----------
let timer: number | undefined;
function setSaved(key: string, text: string) { $$<HTMLElement>(`[data-saved-for="${key}"]`).forEach((n) => (n.textContent = text)); }
$$<HTMLInputElement | HTMLTextAreaElement>('[data-note]').forEach((el) => {
  const key = el.dataset.note!;
  const v = memory.notes[key];
  if (el instanceof HTMLInputElement && (el.type === 'checkbox' || el.type === 'radio')) {
    if (el.type === 'checkbox') el.checked = v === '1';
    else el.checked = v !== undefined && v === el.value;
    el.addEventListener('change', () => { memory.notes[key] = el.type === 'checkbox' ? ((el as HTMLInputElement).checked ? '1' : '') : el.value; save(); rubricTotal(); });
  } else {
    if (v) el.value = v;
    el.addEventListener('input', () => {
      memory.notes[key] = el.value;
      countWords(key, el.value);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => { save(); setSaved(key, canStore ? 'Saved on this device' : 'Not saved: this browser blocks saving'); }, 400);
    });
    if (v) setSaved(key, 'Saved on this device');
  }
  countWords(key, el.value);
});
function countWords(key: string, text: string) {
  const out = $<HTMLElement>(`[data-count-for="${key}"]`);
  if (!out) return;
  const n = words(text);
  const min = Number(out.dataset.min), max = Number(out.dataset.max);
  const where = n < min ? `${min - n} to go to reach ${min}` : n > max ? `${n - max} over ${max}` : 'within the practice range';
  out.textContent = `${n} ${n === 1 ? 'word' : 'words'}, ${where}. Aim for ${min} to ${max}.`;
  out.classList.toggle('wc-ok', n >= min && n <= max);
}

// ---------- Rubric total ----------
function rubricTotal() {
  const out = $<HTMLElement>('[data-rubric-total]');
  if (!out) return;
  const rows = $$<HTMLElement>('[data-rubric]');
  let total = 0, answered = 0;
  rows.forEach((r) => {
    const c = $<HTMLInputElement>('input:checked', r);
    if (c) { answered++; total += Number(c.value) * Number(r.dataset.marks); }
  });
  out.textContent = answered < rows.length
    ? `${answered} of ${rows.length} parts scored so far.`
    : `Your rough score: about ${Math.round(total)} out of 100. Look again at any part you marked "Not yet" or "Partly".`;
}
rubricTotal();

// ---------- Quizzes: one question at a time, instant feedback, retry any time ----------
$$<HTMLElement>('[data-quiz]').forEach((quiz) => {
  const qs = $$<HTMLElement>('.qz', quiz);
  const count = $<HTMLElement>('[data-q-count]', quiz)!;
  const end = $<HTMLElement>('[data-q-end]', quiz)!;
  const first: (boolean | undefined)[] = [];
  quiz.classList.add('q-on');
  count.hidden = false;
  const show = (i: number) => {
    qs.forEach((q, j) => (q.hidden = j !== i));
    end.hidden = true;
    count.textContent = `Question ${i + 1} of ${qs.length}`;
  };
  qs.forEach((q, i) => {
    const actions = $<HTMLElement>('[data-q-actions]', q)!;
    const check = $<HTMLButtonElement>('[data-check]', q)!;
    const nextB = $<HTMLButtonElement>('[data-next]', q)!;
    const fb = $<HTMLElement>('[data-feedback]', q)!;
    actions.hidden = false;
    check.addEventListener('click', () => {
      const chosen = $<HTMLInputElement>('input:checked', q);
      if (!chosen) { fb.className = 'q-feedback'; fb.textContent = 'Choose an answer first, then check it.'; return; }
      const right = !!chosen.dataset.correct;
      if (first[i] === undefined) first[i] = right;
      const correct = $<HTMLInputElement>('input[data-correct]', q)!;
      $$<HTMLLabelElement>('.q-opt', q).forEach((l) => l.classList.remove('is-right', 'is-wrong'));
      chosen.closest('label')!.classList.add(right ? 'is-right' : 'is-wrong');
      fb.className = 'q-feedback ' + (right ? 'fb-right' : 'fb-wrong');
      fb.innerHTML = '';
      const head = document.createElement('p');
      head.innerHTML = right ? '<b>Right.</b> ' : '<b>Not quite.</b> ';
      head.append(chosen.dataset.why ?? '');
      fb.append(head);
      if (!right) {
        const r = document.createElement('p');
        r.innerHTML = '<b>The right answer:</b> ';
        r.append(`${correct.dataset.text}. ${correct.dataset.why}`);
        fb.append(r);
        const again = document.createElement('p');
        again.className = 'credit';
        again.textContent = 'You can choose another answer and check again.';
        fb.append(again);
      }
      nextB.hidden = false;
    });
    nextB.addEventListener('click', () => {
      if (i < qs.length - 1) { show(i + 1); (qs[i + 1].querySelector('input') as HTMLInputElement | null)?.focus(); }
      else finish();
    });
  });
  function finish() {
    qs.forEach((q) => (q.hidden = true));
    count.textContent = 'Your result';
    const score = first.filter(Boolean).length;
    const wrong = qs.map((_, i) => i).filter((i) => !first[i]);
    end.innerHTML = '';
    const h = document.createElement('p');
    h.className = 'q-score';
    h.textContent = wrong.length
      ? `${score} out of ${qs.length}. See the ${wrong.length === 1 ? 'one' : 'ones'} to revisit below.`
      : `${score} out of ${qs.length}. You got every one right first time.`;
    end.append(h);
    if (wrong.length) {
      const ul = document.createElement('ul');
      wrong.forEach((i) => {
        const li = document.createElement('li');
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'read-link';
        b.textContent = `Question ${i + 1}: ${$<HTMLElement>('legend', qs[i])!.textContent}`;
        b.addEventListener('click', () => { show(i); (qs[i].querySelector('input') as HTMLInputElement | null)?.focus(); });
        li.append(b); ul.append(li);
      });
      end.append(ul);
    }
    const again = document.createElement('button');
    again.type = 'button'; again.className = 'read-link cap';
    again.textContent = 'Try the quiz again';
    again.addEventListener('click', () => {
      first.length = 0;
      qs.forEach((q) => { $$<HTMLInputElement>('input', q).forEach((x) => (x.checked = false)); $$('.q-opt', q).forEach((l) => l.classList.remove('is-right', 'is-wrong')); const fb = $<HTMLElement>('[data-feedback]', q)!; fb.textContent = ''; fb.className = 'q-feedback'; $<HTMLElement>('[data-next]', q)!.hidden = true; });
      show(0); (qs[0].querySelector('input') as HTMLInputElement | null)?.focus();
    });
    end.append(again);
    end.hidden = false;
    end.focus();
    const pid = page?.dataset.id; if (pid) markDone(pid);
  }
  show(0);
});

// ---------- Story Pack ----------
const pack = $<HTMLElement>('[data-storypack]');
function fillPack() {
  if (!pack) return;
  $$<HTMLElement>('[data-pack-show]', pack).forEach((box) => {
    const v = memory.notes[box.dataset.packShow!];
    box.innerHTML = '';
    if (box.dataset.check) { box.textContent = v === '1' ? 'Ticked' : 'Not ticked yet'; return; }
    if (!v || !v.trim()) { const s = document.createElement('span'); s.className = 'sp-empty'; s.textContent = 'Nothing saved yet.'; box.append(s); return; }
    v.trim().split(/\n\s*\n/).forEach((para) => { const p = document.createElement('p'); p.textContent = para; box.append(p); });
  });
}
function packText() {
  const out: string[] = ['Write Your First Story: my Story Pack', ''];
  $$<HTMLElement>('.sp-sec', pack!).forEach((sec) => {
    out.push(($<HTMLElement>('h2', sec)?.textContent ?? '').toUpperCase());
    $$<HTMLElement>('.sp-item', sec).forEach((it) => {
      out.push(($<HTMLElement>('h3', it)?.textContent ?? '') + ':');
      out.push(($<HTMLElement>('[data-pack-show]', it)?.innerText ?? '').trim());
      out.push('');
    });
  });
  return out.join('\n');
}
if (pack) {
  pack.classList.add('sp-on');
  fillPack();
  const status = $<HTMLElement>('[data-sp-status]', pack)!;
  $<HTMLElement>('[data-sp-actions]', pack)!.hidden = false;
  $<HTMLButtonElement>('[data-sp-copy]', pack)!.addEventListener('click', async () => {
    const text = packText();
    try { await navigator.clipboard.writeText(text); status.textContent = 'Copied. You can paste it into a document of your own.'; }
    catch {
      const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.className = 'sr'; document.body.append(t); t.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch { ok = false; }
      t.remove();
      status.textContent = ok ? 'Copied. You can paste it into a document of your own.' : 'Your browser did not allow copying. Select the text on this page and copy it instead.';
    }
  });
  $<HTMLButtonElement>('[data-sp-print]', pack)!.addEventListener('click', () => window.print());
}

// ---------- Clear buttons: ask once more, inline, before clearing ----------
$$<HTMLButtonElement>('[data-clear]').forEach((btn) => {
  const all = btn.dataset.clear === 'all';
  const original = btn.textContent!;
  let armed = false;
  const status = () => $<HTMLElement>('[data-sp-status]') ?? undefined;
  btn.addEventListener('click', () => {
    if (!armed) {
      armed = true;
      btn.textContent = all ? 'Yes, clear my progress and notes' : 'Yes, clear my notes';
      const s = status(); if (s) s.textContent = all ? 'This removes your ticks and every note from this device. Tap again to confirm.' : 'This removes every note from this device. Your ticks stay. Tap again to confirm.';
      window.setTimeout(() => { if (armed) { armed = false; btn.textContent = original; } }, 6000);
      return;
    }
    armed = false;
    btn.textContent = original;
    clearAll(!all);
    $$<HTMLInputElement | HTMLTextAreaElement>('[data-note]').forEach((el) => { if (el instanceof HTMLInputElement && (el.type === 'checkbox' || el.type === 'radio')) el.checked = false; else el.value = ''; });
    paintTicks(); fillPack(); homeProgress();
    const s = status(); if (s) s.textContent = all ? 'Done. Everything from this course has been cleared from this device.' : 'Done. Your notes have been cleared from this device.';
  });
});

// ---------- Landing page: progress ring and Continue ----------
function homeProgress() {
  const home = $<HTMLElement>('[data-course-home]');
  if (!home) return;
  const total = Number(home.dataset.total);
  const ids = $$<HTMLElement>('[data-tick]').map((a) => a.dataset.tick!);
  const done = [...new Set(ids)].filter((x) => memory.done[x]).length;
  const ring = $<HTMLElement>('[data-ring]')!;
  const cont = $<HTMLAnchorElement>('[data-continue]')!;
  const start = $<HTMLAnchorElement>('[data-start]')!;
  const pct = Math.round((done / total) * 100);
  ring.hidden = false;
  $<SVGCircleElement>('.c-ring-fg', ring)!.setAttribute('stroke-dashoffset', String(100 - pct));
  $<HTMLElement>('[data-ring-pct]', ring)!.textContent = `${pct}%`;
  $<HTMLElement>('[data-ring-label]', ring)!.textContent = `${done} of ${total} pages done`;
  if (memory.last) { cont.href = memory.last; cont.hidden = false; start.textContent = 'Start from the beginning'; }
  else { cont.hidden = true; start.textContent = 'Start the course'; }
}
homeProgress();
