// "Build a headline" and "Fix the lead" both ask the learner to choose one option from a group (radio buttons).
import type { Ctx, Hooks, Result } from './types';
import { h, icon, sr, words } from './util';

interface Opt { text: string; good: boolean; why: string }
interface Group { label: string; options: Opt[] }

function group(ctx: Ctx, gi: number, g: Group, onChange: () => void) {
  const inputs: HTMLInputElement[] = [];
  const optEls: HTMLElement[] = [];
  const fs = h('fieldset', { class: 'xe-slot' }, h('legend', { text: g.label }));
  g.options.forEach((o, oi) => {
    const input = h('input', { type: 'radio', name: `${ctx.id}-g${gi}`, value: String(oi), class: 'xe-radio' }) as HTMLInputElement;
    input.addEventListener('change', onChange);
    const fbEl = h('span', { class: 'xe-opt-fb' });
    const lab = h('label', { class: 'xe-opt' }, input, h('span', { class: 'xe-opt-box' }, h('span', { class: 'xe-opt-text', text: o.text }), fbEl));
    inputs.push(input); optEls.push(lab);
    fs.append(lab);
  });
  return {
    fs, inputs,
    chosen: () => inputs.findIndex((i) => i.checked),
    lock(v: boolean) { inputs.forEach((i) => { i.disabled = v; }); },
    clear() { inputs.forEach((i) => { i.checked = false; }); optEls.forEach((l) => { delete l.dataset.res; (l.querySelector('.xe-opt-fb') as HTMLElement).replaceChildren(); }); },
    select(oi: number) { inputs[oi].checked = true; },
    /** reveal the reason for every option: a tick and "Best choice" on the good one, a cross and a reason on the others */
    reveal(chosen: number) {
      g.options.forEach((o, oi) => {
        const mine = oi === chosen;
        optEls[oi].dataset.res = o.good ? 'ok' : (mine ? 'no' : 'other');
        const word = o.good ? (mine ? 'Best choice, and you chose it' : 'Best choice') : (mine ? 'Not the best, and you chose it' : 'Weaker choice');
        (optEls[oi].querySelector('.xe-opt-fb') as HTMLElement).replaceChildren(icon(o.good ? 'tick' : 'cross'), h('strong', { text: ` ${word}. ` }), o.why);
      });
    },
  };
}

export function mountHeadline(ctx: Ctx): Hooks {
  const slots: Group[] = ctx.ex.slots;
  const max: number | undefined = ctx.ex.maxWords;
  const preview = h('p', { class: 'xe-preview' });
  const wc = h('p', { class: 'xe-wc' });
  const gs = slots.map((s, i) => group(ctx, i, s, update));
  const el = h('div', { class: 'xe-headline' },
    h('div', { class: 'xe-brief' }, h('h4', { text: 'The facts the headline must report' }), h('p', { text: ctx.ex.brief })),
    h('p', { class: 'xe-how' }, h('strong', { text: 'How to play. ' }), 'Choose one option in each group. Your headline builds below as you choose. Then check.'),
    ...gs.map((g) => g.fs),
    h('div', { class: 'xe-built' }, h('h4', { text: 'Your headline' }), preview, wc));

  function assembled(done: boolean) {
    const parts = gs.map((g, i) => { const c = g.chosen(); return c >= 0 ? slots[i].options[c].text : null; });
    return { parts, text: parts.map((t, i) => t ?? `[${slots[i].label}]`).join(' '), full: parts.every((t) => t !== null) };
  }
  function update() {
    const a = assembled(false);
    preview.textContent = a.text;
    preview.classList.toggle('is-partial', !a.full);
    const n = words(a.parts.filter(Boolean).join(' '));
    wc.textContent = max ? `${n} ${n === 1 ? 'word' : 'words'} so far. The most this headline can have is ${max}.${a.full && n > max ? ' That is too long: pick shorter options.' : ''}` : `${n} ${n === 1 ? 'word' : 'words'} so far.`;
  }

  function evaluate(): Result {
    let right = 0;
    const fb: Result['fb'] = [];
    gs.forEach((g, i) => {
      const c = g.chosen();
      const best = slots[i].options.findIndex((o) => o.good);
      const ok = c === best;
      if (ok) right++;
      g.reveal(c);
      fb.push({ ok, word: ok ? 'Best choice' : 'Not the best', title: slots[i].label, text: ok ? slots[i].options[c].why : `You chose "${slots[i].options[c].text}". ${slots[i].options[c].why} The best choice was "${slots[i].options[best].text}": ${slots[i].options[best].why}` });
    });
    const ok = right === slots.length;
    const bestText = slots.map((s) => s.options.find((o) => o.good)!.text).join(' ');
    const n = words(assembled(true).parts.join(' '));
    const tooLong = max && n > max;
    let msg = ok ? `Every choice was the best one. The headline reads: "${bestText}".` : `${right} of ${slots.length} choices were the best. The strongest headline from these options reads: "${bestText}".`;
    if (tooLong) msg += ` Your headline has ${n} words, which is over the limit of ${max}.`;
    else if (max) msg += ` Your headline has ${n} ${n === 1 ? 'word' : 'words'}, inside the limit of ${max}.`;
    if (!ok) msg += ' Try again when you are ready.';
    return { right, total: slots.length, ok, msg, fb };
  }

  update();
  return {
    el,
    check() {
      const missing = gs.map((g, i) => (g.chosen() < 0 ? slots[i].label : '')).filter(Boolean);
      if (missing.length) { ctx.say(`Choose one option in every group first. Still to choose: ${missing.join(', ')}.`); return null; }
      gs.forEach((g) => g.lock(true)); el.classList.add('is-locked');
      return evaluate();
    },
    reset() { gs.forEach((g) => { g.lock(false); g.clear(); }); el.classList.remove('is-locked'); update(); },
    solve() { gs.forEach((g, i) => g.select(slots[i].options.findIndex((o) => o.good))); update(); gs.forEach((g) => g.lock(true)); el.classList.add('is-locked'); return evaluate(); },
    focusFirst() { gs[0].inputs[0]?.focus(); },
  };
}

export function mountFixLead(ctx: Ctx): Hooks {
  const opts: Opt[] = ctx.ex.options;
  const g = group(ctx, 0, { label: 'Choose the best rewrite', options: opts }, () => {});
  const model = ctx.ex.model ? h('div', { class: 'xe-model', hidden: true }, h('h4', { text: 'A model answer' }), h('p', { text: ctx.ex.model })) : null;
  const el = h('div', { class: 'xe-fixlead' },
    h('div', { class: 'xe-weak' }, h('h4', { text: 'The weak opening' }), h('blockquote', { text: ctx.ex.weak }), ctx.ex.problem && h('p', { class: 'xe-problem' }, h('strong', { text: 'What is wrong with it: ' }), ctx.ex.problem)),
    h('p', { class: 'xe-how' }, h('strong', { text: 'How to play. ' }), 'Choose the rewrite that fixes the problem best. Then check.'),
    g.fs, model);
  const best = opts.findIndex((o) => o.good);

  function evaluate(): Result {
    const c = g.chosen();
    g.reveal(c);
    if (model) model.hidden = false;
    const ok = c === best;
    return { right: ok ? 1 : 0, total: 1, ok, msg: ok ? 'You chose the strongest rewrite.' : 'That was not the strongest rewrite. The reasons for every option are above and below. Try again when you are ready.',
      fb: opts.map((o, i) => ({ ok: o.good, word: o.good ? 'Best choice' : 'Weaker choice', title: o.text, text: (i === c ? 'You chose this one. ' : '') + o.why })) };
  }
  return {
    el,
    check() {
      if (g.chosen() < 0) { ctx.say('Choose one of the rewrites first.'); return null; }
      g.lock(true); el.classList.add('is-locked'); return evaluate();
    },
    reset() { g.lock(false); g.clear(); if (model) model.hidden = true; el.classList.remove('is-locked'); },
    solve() { g.select(best); g.lock(true); el.classList.add('is-locked'); return evaluate(); },
    focusFirst() { g.inputs[0]?.focus(); },
  };
}
