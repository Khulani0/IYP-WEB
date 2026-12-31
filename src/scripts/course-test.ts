// The module test. 10 questions drawn at random from the module's bank (the whole bank if it has fewer), options shuffled,
// 80 per cent to pass, unlimited retakes. One question at a time. An attempt in progress and a finished one are kept in this
// device's state under ex["_test-m<N>"], so a reload loses nothing. Order and match questions count as one question each.
import { getState, update } from './course-store';
import { testOpen, examOpen } from './course-core';

type Q = any;
interface Data {
  n: number; id: string; size: number; need: number; bank: Q[]; url: string; moduleUrl: string;
  final?: boolean;   // the final exam: the bank holds every module's questions (each has "m", its module number) and the draw is spread over the modules
  lessons: Record<string, { title: string; url: string }>;
  next: { n: number; title: string; live: boolean; url: string | null } | null;
  after?: { title: string; url: string } | null;   // what follows the last module test
}
interface Attempt { draw: { id: string; perm: number[] }[]; ans: Record<string, any>; idx: number; done?: boolean; score?: number; at?: number }

const dataEl = document.getElementById('test-data');
const root = document.querySelector<HTMLElement>('[data-test-root]');

function h<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, any> = {}, ...kids: (Node | string | null | false)[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') el.className = v; else if (k === 'text') el.textContent = v; else el.setAttribute(k, v === true ? '' : String(v));
  }
  for (const c of kids) if (c) el.append(c);
  return el;
}
const shuffle = <T,>(a: T[]): T[] => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const sameArr = (a: number[], b: number[]) => a.length === b.length && a.every((x, i) => x === b[i]);

function init(d: Data, root: HTMLElement) {
  const intro = root.querySelector<HTMLElement>('[data-test-intro]')!;
  const run = root.querySelector<HTMLElement>('[data-test-run]')!;
  const result = root.querySelector<HTMLElement>('[data-test-result]')!;
  const key = `_test-${d.id}`;
  const tkey = d.final ? 'final' : String(d.n);
  const byId = new Map<string, Q>(d.bank.map((q) => [q.id, q]));
  let at: Attempt | null = (getState().ex[key] as Attempt) ?? null;
  if (at && !at.draw?.every((x) => byId.has(x.id))) at = null; // the bank changed since: start fresh
  const save = () => update((s) => { if (at) s.ex[key] = at; else delete s.ex[key]; });

  // ----- drawing -----
  function newAttempt(): Attempt {
    if (d.final) return newFinalAttempt();
    const byType: Record<string, Q[]> = {};
    for (const q of shuffle(d.bank)) (byType[q.type] ??= []).push(q);
    const pick: Q[] = [];
    for (const t of ['order', 'match', 'tfr', 'mc']) if (byType[t]?.length && pick.length < d.size) pick.push(byType[t].shift()!); // one of each kind, when the bank has them
    const rest = shuffle(Object.values(byType).flat());
    while (pick.length < d.size && rest.length) pick.push(rest.shift()!);
    const draw = shuffle(pick).map((q) => {
      let perm: number[] = [];
      if (q.type === 'mc') perm = shuffle(range(q.options.length));
      if (q.type === 'tfr') perm = shuffle(range(q.reasons.length));
      if (q.type === 'order') { perm = shuffle(range(q.items.length)); for (let k = 0; k < 8 && sameArr(perm, range(q.items.length)); k++) perm = shuffle(range(q.items.length)); }
      if (q.type === 'match') perm = shuffle(range(q.pairs.length));
      return { id: q.id, perm };
    });
    return { draw, ans: {}, idx: 0 };
  }

  // The final exam: the same number of questions from each module (the few left over go to modules picked at random), then shuffled.
  function newFinalAttempt(): Attempt {
    const byMod: Record<number, Q[]> = {};
    for (const q of shuffle(d.bank)) (byMod[q.m] ??= []).push(q);
    const mods = Object.keys(byMod).map(Number);
    const per = Math.floor(d.size / mods.length);
    const extra = shuffle(mods).slice(0, d.size - per * mods.length);
    const pick: Q[] = [];
    for (const m of mods) pick.push(...byMod[m].splice(0, per + (extra.includes(m) ? 1 : 0)));
    const rest = shuffle(Object.values(byMod).flat());
    while (pick.length < d.size && rest.length) pick.push(rest.shift()!);
    const draw = shuffle(pick).map((q) => {
      let perm: number[] = [];
      if (q.type === 'mc') perm = shuffle(range(q.options.length));
      if (q.type === 'tfr') perm = shuffle(range(q.reasons.length));
      if (q.type === 'order') { perm = shuffle(range(q.items.length)); for (let k = 0; k < 8 && sameArr(perm, range(q.items.length)); k++) perm = shuffle(range(q.items.length)); }
      if (q.type === 'match') perm = shuffle(range(q.pairs.length));
      return { id: q.id, perm };
    });
    return { draw, ans: {}, idx: 0 };
  }

  // ----- scoring -----
  const answered = (q: Q, a: any) => {
    if (a === undefined) return false;
    if (q.type === 'mc') return typeof a === 'number';
    if (q.type === 'tfr') return typeof a.tf === 'boolean' && typeof a.r === 'number';
    if (q.type === 'order') return !!a.touched;
    if (q.type === 'match') return Array.isArray(a) && a.every((x: number) => x >= 0);
    return false;
  };
  const correct = (q: Q, a: any): boolean => {
    if (a === undefined) return false;
    if (q.type === 'mc') return a !== undefined && q.options[a]?.correct === true;
    if (q.type === 'tfr') return a.tf === q.answer && a.r !== undefined && q.reasons[a.r]?.correct === true;
    if (q.type === 'order') return Array.isArray(a.arr) && sameArr(a.arr, range(q.items.length));
    if (q.type === 'match') return Array.isArray(a) && a.every((x: number, i: number) => x === i);
    return false;
  };

  // ----- intro -----
  function showIntro() {
    run.hidden = true; result.hidden = true; intro.hidden = false;
    const btn = intro.querySelector<HTMLButtonElement>('[data-test-start]')!;
    const resume = intro.querySelector<HTMLElement>('[data-resume]')!;
    intro.querySelector('[data-test-restart]')?.remove();
    if (at && !at.done && Object.keys(at.ans).length) {
      const n = Object.keys(at.ans).length;
      resume.hidden = false; resume.textContent = `You have ${d.final ? 'an exam' : 'a test'} in progress: ${n} of ${at.draw.length} questions answered.`;
      btn.textContent = d.final ? 'Continue the exam' : 'Continue the test';
      btn.parentElement!.append(' ', h('button', { type: 'button', class: 'c-btn c-btn-line', 'data-test-restart': true, text: 'Start over with a new draw' }));
      intro.querySelector('[data-test-restart]')!.addEventListener('click', () => { at = newAttempt(); save(); renderQ(); });
    } else { resume.hidden = true; btn.textContent = d.final ? 'Start the exam' : 'Start the test'; }
  }
  root.querySelector('[data-test-start]')!.addEventListener('click', () => {
    if (!at || at.done) { at = newAttempt(); save(); }
    renderQ();
  });

  // ----- one question -----
  let warned = false;
  function renderQ(focus = true) {
    if (!at) return;
    intro.hidden = true; result.hidden = true; run.hidden = false;
    const i = at.idx, total = at.draw.length;
    const dq = at.draw[i], q = byId.get(dq.id)!;
    const a = at.ans[q.id];
    const box = h('div', { class: 'c-tq' });
    box.append(
      h('p', { class: 'cap c-tq-n', text: `Question ${i + 1} of ${total}` }),
      h('div', { class: 'c-tq-bar', role: 'progressbar', 'aria-label': 'Questions answered', 'aria-valuemin': 0, 'aria-valuemax': total, 'aria-valuenow': Object.keys(at.ans).length }, h('span', { style: `width:${(Object.keys(at.ans).length / total) * 100}%` })),
    );
    const head = h('p', { class: 'c-tq-t', id: 'tq-t', tabindex: '-1', text: q.q });
    box.append(head);
    const set = (v: any) => { at!.ans[q.id] = v; save(); const b = box.querySelector('.c-tq-bar') as HTMLElement; b.setAttribute('aria-valuenow', String(Object.keys(at!.ans).length)); (b.firstElementChild as HTMLElement).style.width = `${(Object.keys(at!.ans).length / total) * 100}%`; };

    if (q.type === 'mc') {
      const fs = h('fieldset', { class: 'c-fs' }, h('legend', { class: 'sr', text: q.q }));
      dq.perm.forEach((oi, k) => {
        const id = `o-${i}-${k}`;
        const inp = h('input', { type: 'radio', name: `tq-${i}`, id, value: oi, checked: a === oi }) as HTMLInputElement;
        inp.addEventListener('change', () => set(oi));
        fs.append(h('div', { class: 'c-radio' }, inp, h('label', { for: id, text: q.options[oi].text })));
      });
      box.append(fs);
    }
    if (q.type === 'tfr') {
      const cur = a ?? {};
      const fsTf = h('fieldset', { class: 'c-fs' }, h('legend', { class: 'c-fs-l', text: 'True or false?' }));
      for (const v of [true, false]) {
        const id = `tf-${i}-${v}`;
        const inp = h('input', { type: 'radio', name: `tf-${i}`, id, checked: cur.tf === v }) as HTMLInputElement;
        inp.addEventListener('change', () => set({ ...(at!.ans[q.id] ?? {}), tf: v }));
        fsTf.append(h('div', { class: 'c-radio' }, inp, h('label', { for: id, text: v ? 'True' : 'False' })));
      }
      const fsR = h('fieldset', { class: 'c-fs' }, h('legend', { class: 'c-fs-l', text: 'Which is the best reason?' }));
      dq.perm.forEach((ri, k) => {
        const id = `r-${i}-${k}`;
        const inp = h('input', { type: 'radio', name: `r-${i}`, id, checked: cur.r === ri }) as HTMLInputElement;
        inp.addEventListener('change', () => set({ ...(at!.ans[q.id] ?? {}), r: ri }));
        fsR.append(h('div', { class: 'c-radio' }, inp, h('label', { for: id, text: q.reasons[ri].text })));
      });
      box.append(fsTf, fsR);
    }
    if (q.type === 'order') {
      const cur: number[] = a?.arr ?? dq.perm;
      const live = h('p', { class: 'sr', role: 'status', 'aria-live': 'polite' });
      const list = h('ol', { class: 'c-order', 'aria-labelledby': 'tq-t' });
      const draw = (arr: number[], focusKey?: string) => {
        list.replaceChildren(...arr.map((oi, pos) => {
          const up = h('button', { type: 'button', class: 'c-mv', 'data-k': `${oi}-up`, 'aria-label': `Move up: ${q.items[oi]}`, text: 'Up' }) as HTMLButtonElement;
          const dn = h('button', { type: 'button', class: 'c-mv', 'data-k': `${oi}-down`, 'aria-label': `Move down: ${q.items[oi]}`, text: 'Down' }) as HTMLButtonElement;
          if (pos === 0) up.setAttribute('aria-disabled', 'true');
          if (pos === arr.length - 1) dn.setAttribute('aria-disabled', 'true');
          const move = (to: number) => {
            if (to < 0 || to >= arr.length) return;
            const nx = [...arr]; nx.splice(pos, 1); nx.splice(to, 0, oi);
            set({ arr: nx, touched: true });
            draw(nx, `${oi}-${to < pos ? 'up' : 'down'}`);
            live.textContent = `${q.items[oi]} is now number ${to + 1} of ${arr.length}.`;
          };
          up.addEventListener('click', () => move(pos - 1)); dn.addEventListener('click', () => move(pos + 1));
          return h('li', { class: 'c-ord-i' }, h('span', { class: 'c-ord-t', text: q.items[oi] }), h('span', { class: 'c-ord-b' }, up, dn));
        }));
        if (focusKey) {
          let t = list.querySelector<HTMLElement>(`[data-k="${focusKey}"]`);
          if (t?.getAttribute('aria-disabled') === 'true') t = list.querySelector<HTMLElement>(`[data-k="${focusKey.replace(/-(up|down)$/, (_m, w) => (w === 'up' ? '-down' : '-up'))}"]`);
          t?.focus();
        }
      };
      draw(cur);
      box.append(h('p', { class: 'c-hint', text: 'Use the Up and Down buttons to put the steps in order, first at the top.' }), list, live);
    }
    if (q.type === 'match') {
      const cur: number[] = a ?? q.pairs.map(() => -1);
      const rows = h('div', { class: 'c-match' });
      q.pairs.forEach((p: any, li: number) => {
        const id = `m-${i}-${li}`;
        const sel = h('select', { id, class: 'c-sel' }, h('option', { value: '-1', text: 'Choose a match', selected: cur[li] < 0 })) as HTMLSelectElement;
        dq.perm.forEach((ri) => sel.append(h('option', { value: String(ri), text: q.pairs[ri].right, selected: cur[li] === ri })));
        sel.addEventListener('change', () => { const nx = [...(at!.ans[q.id] ?? q.pairs.map(() => -1))]; nx[li] = Number(sel.value); set(nx); });
        rows.append(h('div', { class: 'c-match-row' }, h('label', { for: id, class: 'c-match-l', text: p.left }), sel));
      });
      box.append(h('p', { class: 'c-hint', text: 'Choose the match for each item.' }), rows);
    }

    const msg = h('p', { class: 'c-warn', role: 'status', 'aria-live': 'polite' });
    const nav = h('div', { class: 'c-tq-nav' });
    if (i > 0) nav.append(h('button', { type: 'button', class: 'c-btn c-btn-line', text: 'Previous question' }));
    const last = i === total - 1;
    nav.append(h('button', { type: 'button', class: 'c-btn', 'data-adv': true, text: last ? 'Check my answers' : 'Next question' }));
    nav.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('button'); if (!b) return;
      leave(q, dq);
      if (b.hasAttribute('data-adv')) {
        if (!last) { at!.idx = i + 1; save(); renderQ(); return; }
        const missing = at!.draw.filter((x) => !answered(byId.get(x.id)!, at!.ans[x.id])).length;
        if (missing && !warned) { warned = true; msg.textContent = `You have ${missing} ${missing === 1 ? 'question' : 'questions'} without an answer. Go back to answer ${missing === 1 ? 'it' : 'them'}, or press the button again to hand in the test as it is.`; return; }
        submit();
      } else { at!.idx = i - 1; save(); renderQ(); }
    });
    box.append(msg, nav);
    run.replaceChildren(box);
    if (focus) head.focus({ preventScroll: false });
  }
  // An order question counts as answered once she has seen it and moved on: whatever order she left it in is her answer.
  function leave(q: Q, dq: { perm: number[] }) {
    if (q.type === 'order' && at && !at.ans[q.id]?.touched) { at.ans[q.id] = { arr: dq.perm, touched: true }; save(); }
  }

  // ----- submit and result -----
  function submit() {
    if (!at) return;
    const score = at.draw.filter((x) => correct(byId.get(x.id)!, at!.ans[x.id])).length;
    at.done = true; at.score = score; at.at = Date.now();
    update((s) => {
      s.ex[key] = at;
      const t = s.tests[tkey] ?? { passed: false, best: 0, attempts: 0 };
      t.attempts += 1; t.best = Math.max(t.best, score); t.last = score;
      if (!t.passed && score >= need()) { t.passed = true; t.passedAt = Date.now(); } // the day she first passed is the day on the certificate
      s.tests[tkey] = t;
    });
    document.dispatchEvent(new Event('course:changed'));
    showResult(true);
  }
  const need = () => Math.ceil((at?.draw.length ?? d.size) * 0.8 - 1e-9);

  function showResult(focus: boolean) {
    if (!at) return;
    intro.hidden = true; run.hidden = true; result.hidden = false;
    const total = at.draw.length, score = at.score ?? 0, pass = score >= need();
    const missed = at.draw.filter((x) => !correct(byId.get(x.id)!, at!.ans[x.id]));
    const revisit = [...new Set(missed.map((x) => byId.get(x.id)!.lesson))].filter((l) => d.lessons[l]);
    const out = h('div', { class: 'c-result' });
    out.append(
      h('h2', { class: 'c-result-t', id: 'res-h', text: pass ? 'You passed' : 'Not yet' }),
      h('p', { class: 'c-score', text: `You got ${score} out of ${total}. You needed ${need()}.` }),
    );
    if (pass) {
      const nx = d.next;
      const p = h('p');
      if (d.final) p.append('Your result is saved. ', h('a', { href: '/course/certificate/', text: 'Get your certificate' }), '.');
      else if (d.after) p.append(`Your result is saved. Next: `, h('a', { href: d.after.url, text: d.after.title }), '.');
      else if (nx && nx.live && nx.url) p.append(`Your result is saved and Module ${nx.n} is now open: `, h('a', { href: nx.url, text: nx.title }), '.');
      else if (nx) p.append(`Your result is saved. Module ${nx.n}, ${nx.title}, is coming in the next update.`);
      else p.append('Your result is saved.');
      out.append(p);
    } else {
      out.append(h('p', { text: `You can take the ${d.final ? 'exam' : 'test'} again as often as you like. You get a new draw of questions each time. Read the lessons below first, then try again.` }));
    }
    if (revisit.length) {
      out.append(h('h3', { text: pass ? 'Lessons to look at again' : 'Lessons to read again' }),
        h('ul', { class: 'c-revisit' }, ...revisit.map((l) => h('li', {}, h('a', { href: d.lessons[l].url, text: d.lessons[l].title })))));
    }
    const acts = h('p', { class: 'c-result-act' },
      h('button', { type: 'button', class: 'c-btn', 'data-retake': true, text: d.final ? (pass ? 'Take the exam again' : 'Retake the exam') : (pass ? 'Take the test again' : 'Retake the test') }), ' ',
      h('a', { class: 'c-btn c-btn-line', href: d.moduleUrl, text: d.final ? 'Back to the course map' : `Module ${d.n} overview` }));
    out.append(acts);
    out.append(h('h3', { text: 'Your answers' }), review());
    result.replaceChildren(out);
    result.querySelector('[data-retake]')!.addEventListener('click', () => { at = newAttempt(); warned = false; save(); renderQ(); });
    if (focus) { result.focus(); result.scrollIntoView({ block: 'start' }); }
  }

  function review() {
    const ol = h('ol', { class: 'c-review' });
    at!.draw.forEach((x, n) => {
      const q = byId.get(x.id)!, a = at!.ans[q.id], ok = correct(q, a);
      const li = h('li', { class: 'c-rv', 'data-ok': ok ? 'yes' : 'no' });
      li.append(h('p', { class: 'c-rv-h' }, h('span', { class: 'c-rv-s', text: ok ? 'Right' : 'Not right' }), ` Question ${n + 1}`), h('p', { class: 'c-rv-q', text: q.q }));
      const line = (label: string, text: string) => h('p', { class: 'c-rv-l' }, h('b', { text: label + ' ' }), text);
      if (q.type === 'mc') {
        const mine = typeof a === 'number' ? q.options[a] : null, right = q.options.find((o: any) => o.correct);
        li.append(line('Your answer:', mine ? mine.text : 'No answer'));
        if (!ok) li.append(line('Right answer:', right.text));
        li.append(h('p', { class: 'c-rv-w', text: (mine ? mine.why + (ok ? '' : ' ') : '') + (ok ? '' : `The right answer: ${right.why}`) }));
      }
      if (q.type === 'tfr') {
        const mineTf = a && typeof a.tf === 'boolean' ? (a.tf ? 'True' : 'False') : 'No answer';
        const mineR = a && typeof a.r === 'number' ? q.reasons[a.r] : null, rightR = q.reasons.find((o: any) => o.correct);
        li.append(line('Your answer:', `${mineTf}${mineR ? '. Reason: ' + mineR.text : '. No reason chosen'}`));
        if (!ok) li.append(line('Right answer:', `${q.answer ? 'True' : 'False'}. Reason: ${rightR.text}`));
        const tfWhy = a && typeof a.tf === 'boolean' ? (a.tf ? q.whyTrue : q.whyFalse) : '';
        li.append(h('p', { class: 'c-rv-w', text: [tfWhy, mineR?.why, ok ? '' : `The right reason: ${rightR.why}`].filter(Boolean).join(' ') }));
      }
      if (q.type === 'order') {
        const mine: number[] = a?.arr ?? x.perm;
        li.append(line('Your order:', mine.map((oi) => q.items[oi]).join(', then ')));
        if (!ok) li.append(line('Right order:', q.items.join(', then ')));
        li.append(h('p', { class: 'c-rv-w', text: q.why }));
      }
      if (q.type === 'match') {
        const mine: number[] = Array.isArray(a) ? a : [];
        li.append(line('Your matches:', q.pairs.map((p: any, k: number) => `${p.left} with ${mine[k] >= 0 && mine[k] !== undefined ? q.pairs[mine[k]].right : 'no match'}`).join('; ')));
        if (!ok) li.append(line('Right matches:', q.pairs.map((p: any) => `${p.left} with ${p.right}`).join('; ')));
        li.append(h('p', { class: 'c-rv-w', text: q.why }));
      }
      ol.append(li);
    });
    return ol;
  }

  // ----- start -----
  if (d.final ? !examOpen(getState()) : !testOpen(getState(), d.n)) return;
  if (at?.done) showResult(false); else showIntro();
}

if (dataEl && root) init(JSON.parse(dataEl.textContent || '{}'), root);
