// The capstone page. Everything she types is saved on this device (state.capstone in src/scripts/course-store.ts) as she types and
// is never sent anywhere. The capstone is finished when three things are true at once:
//   1. the article is written: a headline, a source list, and a word count inside the band for her grade band
//   2. every part of the research record is filled in (category, question, main finding, at least two sources each with
//      organisation, title, date and link, how she checked numbers, what the evidence cannot show, help received)
//   3. every "Are you sure?" box is ticked
// The marks she gives herself (out of 100) are kept but are not needed to finish.
import { getState, update, storageOk, type Capstone, type Source } from './course-store';
import { h } from './course-ex/util';

interface Data {
  bands: { id: string; label: string; min: number; max: number }[];
  questions: { id: string; text: string; category: string }[];
  judging: { id: string; marks: number }[]; total: number; checklist: string[]; minSources: number; cats: string[];
}
const dataEl = document.getElementById('capstone-data');
const root = document.querySelector<HTMLElement>('[data-capstone-root]');

const blank = (): Capstone => ({ question: '', finding: '', sources: [], numbers: '', limits: '', help: '', headline: '', article: '', sourceList: '', rate: {}, check: {} });
export const countWords = (t: string) => (t.trim().match(/\S+/g) || []).length;
const filled = (t: string | undefined) => !!t && t.trim().length > 0;

function init(d: Data, root: HTMLElement) {
  const saved = getState().capstone;
  const c: Capstone = { ...blank(), ...saved, sources: saved?.sources?.length ? saved.sources.map((x) => ({ ...x })) : [] };
  while (c.sources.length < d.minSources) c.sources.push({ org: '', title: '', date: '', link: '' });

  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const field = (name: string) => root.querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(`[data-f="${name}"]`)!;
  const saveNote = $('[data-saved]');
  let timer = 0, autofill = '';

  // ----- the pieces of the form that are not plain fields -----
  const band = () => d.bands.find((b) => b.id === c.band);
  const sourceBox = $('[data-sources]');
  function drawSources() {
    sourceBox.replaceChildren(...c.sources.map((s, i) => {
      const id = `src-${i}`;
      const row = (key: keyof Source, label: string, hint?: string) => {
        const inp = h('input', { type: 'text', id: `${id}-${key}`, class: 'c-sel', autocomplete: 'off', value: s[key], 'aria-describedby': hint ? `${id}-${key}-h` : null }) as HTMLInputElement;
        inp.addEventListener('input', () => { s[key] = inp.value; changed(); });
        return h('div', { class: 'cap-field' }, h('label', { for: `${id}-${key}`, text: label }), hint && h('p', { class: 'cap-hint', id: `${id}-${key}-h`, text: hint }), inp);
      };
      const card = h('fieldset', { class: 'cap-src' },
        h('legend', { class: 'cap-src-l', text: `Source ${i + 1}` }),
        row('org', 'Organisation', 'Who published it.'),
        row('title', 'Title', 'Its exact title.'),
        row('date', 'Date', 'When it was published, for example "July 2026".'),
        row('link', 'Link', 'The web address you read it at. For a Practice Pack document, write "Practice Pack, Document 1" and so on.'),
      );
      if (c.sources.length > d.minSources) {
        const rm = h('button', { type: 'button', class: 'c-btn c-btn-line cap-rm', text: `Remove source ${i + 1}` });
        rm.addEventListener('click', () => { c.sources.splice(i, 1); drawSources(); changed(); (root.querySelector('[data-add-source]') as HTMLElement).focus(); });
        card.append(h('p', {}, rm));
      }
      return card;
    }));
  }
  $('[data-add-source]').addEventListener('click', () => {
    c.sources.push({ org: '', title: '', date: '', link: '' }); drawSources(); changed();
    root.querySelector<HTMLInputElement>(`#src-${c.sources.length - 1}-org`)?.focus();
  });

  // ----- put the saved values into the form -----
  const set = (name: string, v: string) => { const f = field(name); if (f) f.value = v; };
  set('category', c.category ?? ''); set('question', c.question); set('finding', c.finding); set('numbers', c.numbers); set('limits', c.limits);
  set('help', c.help); set('headline', c.headline); set('article', c.article); set('sourceList', c.sourceList);
  if (c.band) { const r = root.querySelector<HTMLInputElement>(`input[name="band"][value="${c.band}"]`); if (r) r.checked = true; }
  if (c.pick) { const r = root.querySelector<HTMLInputElement>(`input[name="pick"][value="${c.pick}"]`); if (r) r.checked = true; }
  for (const [k, v] of Object.entries(c.rate)) { const r = root.querySelector<HTMLInputElement>(`input[data-rate="${k}"]`); if (r && Number.isFinite(v)) r.value = String(v); }
  const showTotal = () => {
    let sum = 0;
    for (const j of d.judging) { const v = c.rate[j.id]; if (Number.isFinite(v)) sum += Math.min(j.marks, Math.max(0, Math.round(v))); }
    $('[data-total]').textContent = String(sum);
  };
  showTotal();
  for (const box of root.querySelectorAll<HTMLInputElement>('[data-chk]')) box.checked = !!c.check[box.value];
  drawSources();
  showOwn();

  function showOwn() { $('[data-own]').hidden = c.pick !== 'own'; }

  // ----- what the learner changes -----
  for (const f of root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('[data-f]')) {
    f.addEventListener('input', () => { (c as any)[f.dataset.f!] = f.value; if (f.dataset.f === 'question') autofill = ''; changed(); });
    f.addEventListener('change', () => { (c as any)[f.dataset.f!] = f.value; changed(); });
  }
  for (const r of root.querySelectorAll<HTMLInputElement>('input[name="band"]')) r.addEventListener('change', () => { c.band = r.value; changed(); });
  for (const r of root.querySelectorAll<HTMLInputElement>('input[name="pick"]')) r.addEventListener('change', () => {
    c.pick = r.value; showOwn();
    const q = d.questions.find((x) => x.id === r.value);
    const qf = field('question'), cf = field('category');
    if (q) {
      if (!qf.value.trim() || qf.value === autofill) { qf.value = q.text; c.question = q.text; autofill = q.text; }
      if (!cf.value || cf.value === 'Water') { cf.value = q.category; c.category = q.category; }
    } else if (qf.value === autofill) { qf.value = ''; c.question = ''; autofill = ''; }
    changed();
  });
  for (const r of root.querySelectorAll<HTMLInputElement>('input[data-rate]')) {
    const take = (final: boolean) => {
      const max = Number(r.dataset.max);
      if (r.value.trim() === '') { delete c.rate[r.dataset.rate!]; showTotal(); changed(); return; }
      const n = Math.min(max, Math.max(0, Math.round(Number(r.value)) || 0));
      c.rate[r.dataset.rate!] = n;
      if (final) r.value = String(n);
      showTotal(); changed();
    };
    r.addEventListener('input', () => take(false));
    r.addEventListener('change', () => take(true));
  }
  for (const b of root.querySelectorAll<HTMLInputElement>('[data-chk]')) b.addEventListener('change', () => { if (b.checked) c.check[b.value] = true; else delete c.check[b.value]; changed(); });
  $('[data-copy-sources]').addEventListener('click', () => {
    const lines = c.sources.filter((s) => filled(s.org) || filled(s.title)).map((s) => [s.org, s.title, s.date, s.link].map((x) => x.trim()).filter(Boolean).join('. '));
    if (!lines.length) { saveNote.textContent = 'Fill in at least one source in your research record first.'; return; }
    const f = field('sourceList');
    if (f.value.trim()) { saveNote.textContent = 'The source list already has writing in it. Clear the box first if you want to fill it again from your research record.'; return; }
    f.value = lines.join('\n'); c.sourceList = f.value; changed();
  });

  // ----- checking it is finished -----
  function status() {
    const b = band(), n = countWords(c.article);
    const inRange = !!b && n >= b.min && n <= b.max;
    const articleOk = inRange && filled(c.headline) && filled(c.sourceList);
    const parts: boolean[] = [filled(c.category), filled(c.question), filled(c.finding), filled(c.numbers), filled(c.limits), filled(c.help)];
    for (const s of c.sources) parts.push(filled(s.org), filled(s.title), filled(s.date), filled(s.link));
    const total = Math.max(parts.length, 6 + d.minSources * 4);
    const have = parts.filter(Boolean).length;
    const recordOk = have === parts.length && c.sources.length >= d.minSources;
    const ticked = d.checklist.filter((id) => c.check[id]).length;
    const checkOk = ticked === d.checklist.length;
    return { b, n, inRange, articleOk, recordOk, have, total, ticked, checkOk, all: articleOk && recordOk && checkOk };
  }
  let lastSay = '';
  function render(announce: boolean) {
    const st = status();
    const wcN = $('[data-wc-n]'), wcR = $('[data-wc-r]');
    wcN.textContent = `${st.n} ${st.n === 1 ? 'word' : 'words'}`;
    let rangeText = 'Choose your grade band to see your target.', state = 'none';
    if (st.b) {
      const { min, max } = st.b;
      if (st.n < min) { rangeText = `${min - st.n} more to reach the lowest in your range (${min} to ${max}).`; state = 'low'; }
      else if (st.n > max) { rangeText = `${st.n - max} over the top of your range (${min} to ${max}). Cut something.`; state = 'high'; }
      else { rangeText = `In your range (${min} to ${max}).`; state = 'ok'; }
    }
    wcR.textContent = rangeText;
    $('[data-wc]').dataset.state = state;
    if (announce && state !== lastSay) { $('[data-wc-say]').textContent = `${st.n} words. ${rangeText}`; }
    lastSay = state;

    const line = (key: string, ok: boolean, text: string) => { const li = root.querySelector<HTMLElement>(`[data-p="${key}"]`)!; li.dataset.ok = ok ? 'yes' : 'no'; li.querySelector('[data-p-text]')!.textContent = text; };
    const need = [!filled(c.headline) && 'a headline', !filled(c.sourceList) && 'a source list', !st.b && 'a grade band', st.b && !st.inRange && `a word count of ${st.b.min} to ${st.b.max}`].filter(Boolean) as string[];
    line('words', st.articleOk, st.articleOk ? `Your article is ready: headline, source list and ${st.n} words.` : `Your article still needs ${need.join(', ')}.`);
    line('record', st.recordOk, st.recordOk ? 'Your research record is complete.' : `Research record: ${st.have} of ${st.total} parts filled in.`);
    line('check', st.checkOk, st.checkOk ? 'Every "Are you sure?" box is ticked.' : `"Are you sure?": ${st.ticked} of ${d.checklist.length} boxes ticked.`);
    const done = $('[data-done]');
    const wasShown = !done.hidden;
    done.hidden = !st.all;
    if (st.all && !wasShown && announce) done.focus({ preventScroll: true });
    return st;
  }

  function flush() {
    window.clearTimeout(timer); timer = 0;
    const st = status();
    update((s) => { const was = s.capstone?.done; s.capstone = { ...c, sources: c.sources.map((x) => ({ ...x })), done: was || st.all || undefined }; });
    saveNote.textContent = storageOk() ? 'Saved on this device.' : 'Not saved: this browser is blocking saving. Copy what you want to keep onto paper.';
    document.dispatchEvent(new Event('course:changed'));
  }
  function changed() {
    saveNote.textContent = '';
    render(true);
    window.clearTimeout(timer); timer = window.setTimeout(flush, 500);
  }
  window.addEventListener('pagehide', () => { if (timer) flush(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && timer) flush(); });
  render(false);
}

if (dataEl && root) init(JSON.parse(dataEl.textContent || '{}'), root);
