// Checks that the made-up town of Tinderwood has ONE set of figures across the whole course.
//   node scripts/check-tinderwood.mjs
// The master data is docs/tinderwood-master.mjs. This script
//   1. runs the master's own self-check (every derived figure),
//   2. fails if a figure that was once wrong comes back (the STALE list), anywhere in the course text, banks, exercises, art or Practice Pack,
//   3. fails if a required figure is missing (the REQUIRED list: each must appear in the file named).
// It is run by scripts/validate-course.mjs, so `npm run build` stops if the figures drift apart.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { selfCheck } from '../docs/tinderwood-master.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dirs = ['src/content/course', 'src/content/coursebank', 'src/content/courseex', 'src/content/glossary', 'src/course-art', 'src/course', 'src/data'];
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = dirs.flatMap((d) => walk(join(root, d))).filter((f) => /\.(md|json|svg)$/.test(f));
const text = new Map(files.map((f) => [f.replace(root + '/', ''), readFileSync(f, 'utf8')]));
const problems = selfCheck().map((m) => `master: ${m}`);

// Old figures and names that must not come back. Each entry is a regular expression and the reason.
const STALE = [
  [/\b(158,000|171,500|183,200|192,600|201,300)\b/, 'old library loans series (the master has 95,000 to 129,300)'],
  [/\b(9,500|10,640|30,600|31,300)\b/, 'old library members and residents (the master has 8,000/8,975 and 31,700/32,500)'],
  [/Library Service Report\b/, 'the report is "Library Services Report"'],
  [/Public Library Services Report/, 'the report is "Tinderwood Library Services Report 2025/26"'],
  [/Library Services Annual Summary/, 'the report is "Tinderwood Library Services Report 2025/26"'],
  [/\b(five|5) (libraries|library branches)\b|the library has five branches|\b3 of (our|Tinderwood's) 5\b/i, 'Tinderwood has three libraries'],
  [/\b(Eastside|Riverbend)\b/, 'the three libraries are Main Library, Riverside Branch and Hilltop Branch'],
  [/library[^.]{0,60}September 2026|September 2026[^.]{0,60}library/i, 'the library report was published in July 2026'],
];
for (const [name, body] of text) {
  if (name.startsWith('src/data/capstone.json')) continue;
  for (const [re, why] of STALE) { const m = body.match(re); if (m) problems.push(`${name}: "${m[0]}" (${why})`); }
}

// Figures that must appear, in the file that owns them.
const REQUIRED = [
  ['src/content/course/m5/06-fact-check-a-claim-on-paper.md', ['95,000', '129,300', '36.1%', 'Riverside and Hilltop']],
  ['src/content/course/m6/01-counts-shares-and-rates.md', ['86,000', '46,800', '22,400', '155,200', '21,500', '7,800', '3,200']],
  ['src/content/course/m6/06-checking-a-number.md', ['142,000', '155,200', '9.3%']],
  ['src/content/course/m7/01-what-your-article-must-do.md', ['86,000', '80,000']],
  ['src/content/course/m8/01-edit-your-own-draft.md', ['118,400', '129,300', '9.2%']],
  ['src/content/course/m8/02-the-fact-check-pass.md', ['8,000', '8,975', '31,700', '32,500', '25.2%', '27.6%', '14.8', '14.4']],
  ['src/course/practice-pack.md', ['37,840', '44,000', '2,200', '27.0']],
];
for (const [name, list] of REQUIRED) {
  const body = text.get(name);
  if (!body) { problems.push(`${name}: file not found`); continue; }
  for (const f of list) if (!body.includes(f)) problems.push(`${name}: expected figure "${f}" is missing`);
}

if (problems.length) { console.error('Tinderwood check FAILED:\n' + problems.map((p) => '  ' + p).join('\n')); process.exit(1); }
console.log(`Tinderwood check ok (${files.length} files read, master data consistent).`);
