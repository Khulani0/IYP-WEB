// Checks every file of the course against the course file formats (see docs/course-engine.md).
//   node scripts/validate-course.mjs            all modules
//   node scripts/validate-course.mjs 1 3        only modules 1 and 3
// Prints problems (errors stop the build) and warnings. Exit code 1 if there is any error.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import yaml from 'js-yaml';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const C = join(root, 'src/content');
const only = process.argv.slice(2).map(Number).filter(Boolean);
const errors = [], warns = [];
const err = (f, m) => errors.push(`${f}: ${m}`);
const warn = (f, m) => warns.push(`${f}: ${m}`);
const rel = (p) => p.replace(root + '/', '');

const BANNED = [/\bjourney\b/i, /\bunlock(s|ed|ing)?\b/i, /\bempower(s|ed|ing|ment)?\b/i, /\bdelve\b/i, /\btapestry\b/i, /\bgame[- ]changer\b/i, /\bin today['’]s (digital )?world\b/i, /\bdive (deep )?into\b/i, /\bIt is not [^.!?]{2,80}\. It is\b/, /\bIt['’]s not [^.!?]{2,80}\. It['’]s\b/];
const DASH = /[\u2014\u2013]/;
const textRules = (f, s) => {
  if (DASH.test(s)) err(f, 'contains an em-dash or en-dash');
  for (const b of BANNED) { const m = s.match(b); if (m) err(f, `stock phrase: "${m[0]}"`); }
};
const slug = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const isStr = (x) => typeof x === 'string' && x.trim().length > 0;

function checkOptions(f, label, opts, min, max) {
  if (!Array.isArray(opts) || opts.length < min || opts.length > max) return err(f, `${label}: needs ${min} to ${max} options`);
  if (opts.filter((o) => o.correct === true).length !== 1) err(f, `${label}: exactly one option must be correct`);
  opts.forEach((o, i) => { if (!isStr(o.text)) err(f, `${label}: option ${i + 1} has no text`); if (!isStr(o.why)) err(f, `${label}: option ${i + 1} has no "why" (every option needs an explanation)`); });
  const texts = opts.map((o) => o.text);
  if (new Set(texts).size !== texts.length) err(f, `${label}: two options have the same text`);
}
function checkQuestion(f, q, label, kinds) {
  if (!q || !kinds.includes(q.type)) return err(f, `${label}: type must be one of ${kinds.join(', ')}`);
  if (!isStr(q.q)) err(f, `${label}: no question text "q"`);
  if (q.type === 'mc') checkOptions(f, label, q.options, 3, 4);
  if (q.type === 'tfr') {
    if (typeof q.answer !== 'boolean') err(f, `${label}: "answer" must be true or false`);
    if (!isStr(q.whyTrue) || !isStr(q.whyFalse)) err(f, `${label}: needs whyTrue and whyFalse (what the learner is told after tapping each)`);
    if (Array.isArray(q.reasons) && q.reasons.length === 3) checkOptions(f, label + ' reasons', q.reasons, 3, 3); else err(f, `${label}: needs exactly 3 reasons`);
  }
  if (q.type === 'order') {
    if (!Array.isArray(q.items) || q.items.length < 3 || q.items.length > 6) err(f, `${label}: order needs 3 to 6 items, written in the CORRECT order`);
    if (!isStr(q.why)) err(f, `${label}: order needs "why"`);
  }
  if (q.type === 'match') {
    if (!Array.isArray(q.pairs) || q.pairs.length < 3 || q.pairs.length > 5 || q.pairs.some((p) => !isStr(p.left) || !isStr(p.right))) err(f, `${label}: match needs 3 to 5 pairs {left, right}`);
    if (!isStr(q.why)) err(f, `${label}: match needs "why"`);
  }
  textRules(f, JSON.stringify(q));
}

const EX_FRONT_PARTS = ['masthead', 'folio', 'headline', 'deck', 'byline', 'photo', 'caption', 'lead', 'subhead', 'pullquote', 'sidebar', 'index', 'advert', 'weather', 'jump'];
function checkExercise(f, e) {
  const L = `exercise ${e?.id}`;
  if (!e || !isStr(e.id) || !slug.test(e.id)) return err(f, `${L}: bad id`);
  if (!isStr(e.title) || !isStr(e.prompt)) err(f, `${L}: needs title and prompt`);
  switch (e.type) {
    case 'sort':
      if (!Array.isArray(e.buckets) || e.buckets.length < 2 || e.buckets.length > 5) err(f, `${L}: sort needs 2 to 5 buckets {id,label}`);
      if (!Array.isArray(e.cards) || e.cards.length < 6 || e.cards.length > 14) err(f, `${L}: sort needs 6 to 14 cards`);
      else for (const c of e.cards) { if (!isStr(c.text) || !isStr(c.why) || !e.buckets?.some((b) => b.id === c.bucket)) err(f, `${L}: card "${c.text}" needs text, why and a valid bucket id`); }
      break;
    case 'spot':
      if (!Array.isArray(e.segments) || e.segments.length < 4) err(f, `${L}: spot needs at least 4 segments {text,error,why}`);
      else {
        if (!e.segments.some((s) => s.error)) err(f, `${L}: spot needs at least one error`);
        for (const s of e.segments) if (!isStr(s.text) || typeof s.error !== 'boolean' || (s.error && !isStr(s.why))) err(f, `${L}: each segment needs text, error (true/false) and, for errors, why`);
      }
      break;
    case 'headline':
      if (!isStr(e.brief)) err(f, `${L}: headline needs "brief" (the facts the headline must report)`);
      if (!Array.isArray(e.slots) || e.slots.length < 2 || e.slots.length > 4) err(f, `${L}: headline needs 2 to 4 slots`);
      else for (const s of e.slots) checkOptions(f, `${L} slot "${s.label}"`, (s.options || []).map((o) => ({ ...o, correct: o.good })), 3, 4);
      break;
    case 'rank':
      if (!Array.isArray(e.items) || e.items.length < 4 || e.items.length > 7 || e.items.some((i) => !isStr(i.text) || !isStr(i.why))) err(f, `${L}: rank needs 4 to 7 items {text,why}, written strongest first`);
      break;
    case 'frontpage':
      if (!Array.isArray(e.tasks) || e.tasks.length < 3 || e.tasks.some((t) => !isStr(t.ask) || !EX_FRONT_PARTS.includes(t.part) || !isStr(t.why))) err(f, `${L}: frontpage needs 3 or more tasks {ask, part, why}; part is one of ${EX_FRONT_PARTS.join(', ')}`);
      break;
    case 'fixlead':
      if (!isStr(e.weak)) err(f, `${L}: fixlead needs "weak" (the weak opening)`);
      checkOptions(f, L, (e.options || []).map((o) => ({ ...o, correct: o.good })), 3, 4);
      break;
    case 'notes':
      if (!Array.isArray(e.prompts) || !e.prompts.length || e.prompts.some((p) => !slug.test(p.id || '') || !isStr(p.label))) err(f, `${L}: notes needs prompts [{id,label,hint?}]`);
      break;
    default: err(f, `${L}: type must be sort, spot, headline, rank, frontpage, fixlead or notes`);
  }
  textRules(f, JSON.stringify(e));
}

const readJson = (p) => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch (x) { err(rel(p), 'not valid JSON: ' + x.message); return null; } };
const mods = [1, 2, 3, 4, 5, 6, 7, 8].filter((n) => !only.length || only.includes(n));
const exIds = new Set(), lessonSlugs = new Set(), allQ = new Set();

for (const n of mods) {
  const dir = join(C, 'course', 'm' + n);
  const lessons = existsSync(dir) ? readdirSync(dir).filter((x) => x.endsWith('.md')).sort() : [];
  const slugs = new Set();
  const exFile = join(C, 'courseex', `m${n}.json`);
  const exs = existsSync(exFile) ? readJson(exFile) || [] : [];
  exs.forEach((e) => { checkExercise(rel(exFile), e); if (exIds.has(e.id)) err(rel(exFile), `duplicate exercise id ${e.id}`); exIds.add(e.id); if (e.id && !e.id.startsWith(`m${n}-`)) err(rel(exFile), `exercise id ${e.id} must start with m${n}-`); });
  let minutes = 0, words = 0;
  const order = [];
  for (const file of lessons) {
    const p = join(dir, file), f = rel(p);
    const raw = readFileSync(p, 'utf8');
    const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!m) { err(f, 'no frontmatter'); continue; }
    let d; try { d = yaml.load(m[1]); } catch (x) { err(f, 'frontmatter is not valid YAML: ' + x.message); continue; }
    const body = m[2]; words += body.split(/\s+/).filter(Boolean).length;
    if (d.module !== n) err(f, `module must be ${n}`);
    if (!Number.isInteger(d.order)) err(f, 'order must be a whole number'); else order.push(d.order);
    if (!slug.test(d.page || '')) err(f, 'page must be a lowercase-hyphen slug'); else { if (lessonSlugs.has(d.page)) err(f, `page "${d.page}" is used twice`); lessonSlugs.add(d.page); slugs.add(d.page); }
    if (!isStr(d.title) || d.title.length > 60) err(f, 'title missing or over 60 characters');
    if (!isStr(d.description) || d.description.length < 110 || d.description.length > 155) err(f, `description must be 110 to 155 characters (is ${String(d.description || '').length})`);
    if (!Number.isInteger(d.minutes) || d.minutes < 3 || d.minutes > 15) err(f, 'minutes must be 3 to 15'); else minutes += d.minutes;
    if (!Array.isArray(d.objectives) || d.objectives.length < 2 || d.objectives.length > 4) err(f, 'objectives: 2 to 4 lines starting with a verb ("Tell fact from opinion")');
    if (!Array.isArray(d.checks) || d.checks.length < 2 || d.checks.length > 4) err(f, 'checks: 2 to 4 "Check your understanding" questions'); else d.checks.forEach((q, i) => checkQuestion(f, q, `check ${i + 1}`, ['mc', 'tfr']));
    for (const id of d.exercises || []) if (!exs.some((e) => e.id === id)) err(f, `exercise "${id}" is not in courseex/m${n}.json`);
    textRules(f, m[1] + '\n' + body.replace(/\(https?:[^)]*\)/g, ''));
    if (body.split(/\s+/).length < 450) warn(f, `short lesson (${body.split(/\s+/).length} words)`);
    // boxes and figures
    for (const mm of body.matchAll(/^:::example(\{[^}]*\})?/gm)) {
      const a = mm[1] || '';
      if (!/source="[^"]+"/.test(a) || !/url="https?:\/\/[^"]+"/.test(a) || !/date="[^"]+"/.test(a)) err(f, 'a real :::example needs source="", url="" and date="" (use :::practice for made-up material)');
    }
    for (const mm of body.matchAll(/^::fig\{([^}]*)\}/gm)) {
      const a = mm[1], nm = a.match(/name="([a-z0-9-]+)"/)?.[1];
      if (!nm || !/alt="[^"]{12,}"/.test(a)) err(f, '::fig needs name="" and a descriptive alt="" of at least 12 characters');
      else if (!existsSync(join(root, 'src/course-art', nm + '.svg'))) warn(f, `figure "${nm}" has no src/course-art/${nm}.svg yet`);
    }
    for (const mm of body.matchAll(/^:::(\w+)/gm)) if (!['example', 'practice', 'keyidea', 'tryit', 'watchout', 'editor', 'field', 'legal'].includes(mm[1])) err(f, `unknown box ":::${mm[1]}"`);
    if (/\b(interview|contact|call|phone|visit|email)\b[^.]*\bIYP\b[^.]*\b(learner|you)\b/i.test(body) && !/Not something to do for IYP/.test(body)) { /* heuristic left to the human reader */ }
    // a :::field box gets the fixed line "Not something to do for IYP" from the page; the body does not need to repeat it
  }
  const sortedOrder = [...order].sort((a, b) => a - b);
  if (order.length && sortedOrder.some((x, i) => x !== i + 1)) err(`m${n}`, 'lesson "order" values must be 1, 2, 3 ... with no gaps');
  if (lessons.length && (lessons.length < 4 || lessons.length > 6)) err(`m${n}`, `a module has 4 to 6 lessons (has ${lessons.length})`);
  if (lessons.length && (minutes < 28 || minutes > 40)) warn(`m${n}`, `lesson minutes add up to ${minutes}; the module is about 45 with exercises and the test, so aim for 30 to 38`);
  // bank
  const bf = join(C, 'coursebank', `m${n}.json`);
  if (lessons.length) {
    if (!existsSync(bf)) err(`m${n}`, 'no question bank src/content/coursebank/m' + n + '.json');
    else {
      const bank = readJson(bf) || [], f = rel(bf);
      if (bank.length < 25) err(f, `the bank needs at least 25 questions (has ${bank.length})`);
      const count = { mc: 0, tfr: 0, order: 0, match: 0 }; const perLesson = {};
      bank.forEach((q, i) => {
        const L = `question ${q?.id || i + 1}`;
        if (!q?.id || !slug.test(q.id) || !q.id.startsWith(`m${n}-`)) err(f, `${L}: id must be m${n}-something`);
        if (allQ.has(q?.id)) err(f, `${L}: duplicate id`); allQ.add(q?.id);
        if (!slugs.has(q?.lesson)) err(f, `${L}: "lesson" must be the page slug of a lesson in this module (where to revisit)`); else perLesson[q.lesson] = (perLesson[q.lesson] || 0) + 1;
        checkQuestion(f, q, L, ['mc', 'tfr', 'order', 'match']);
        count[q?.type]++;
      });
      if (count.mc < 12 || count.tfr < 5 || count.order < 3 || count.match < 3) err(f, `needs at least 12 mc, 5 tfr, 3 order, 3 match (has ${JSON.stringify(count)})`);
      for (const s of slugs) if (!perLesson[s]) warn(f, `no bank question points back to lesson "${s}"`);
    }
  }
  const gf = join(C, 'glossary', `m${n}.json`);
  if (lessons.length) {
    if (!existsSync(gf)) err(`m${n}`, 'no glossary src/content/glossary/m' + n + '.json');
    else {
      const g = readJson(gf) || [], f = rel(gf);
      if (g.length < 8) err(f, `needs at least 8 glossary terms (has ${g.length})`);
      const ids = new Set();
      for (const t of g) {
        if (!slug.test(t.id || '') || ids.has(t.id)) err(f, `glossary id "${t.id}" missing, malformed or repeated`); ids.add(t.id);
        if (!isStr(t.term) || !isStr(t.def) || t.def.length > 240) err(f, `glossary "${t.id}": term and def (at most 240 characters) are needed`);
        if (!slugs.has(t.lesson)) err(f, `glossary "${t.id}": "lesson" must be the page slug of the lesson that first teaches it`);
        textRules(f, t.def || '');
      }
    }
  }
  if (lessons.length) console.log(`module ${n}: ${lessons.length} lessons, ${minutes} lesson minutes, ${words} words, ${exs.length} exercises`);
}
// The made-up town of Tinderwood must have one set of figures (docs/tinderwood-master.mjs).
if (!only.length) {
  const t = spawnSync(process.execPath, [join(root, 'scripts/check-tinderwood.mjs')], { encoding: 'utf8' });
  if (t.status !== 0) err('scripts/check-tinderwood.mjs', (t.stderr || t.stdout || 'failed').trim().replace(/\n/g, ' | '));
  else console.log(t.stdout.trim());
}
warns.forEach((w) => console.log('warning: ' + w));
errors.forEach((e) => console.error('ERROR: ' + e));
console.log(`${errors.length} error(s), ${warns.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
