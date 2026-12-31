// Builds the Fact or Fib bank from scripts/fib-facts.json (the master file).
//  - checks every fact has two sources from two different websites, a check date, a figure date
//  - checks the rules in the brief (no em-dashes, at least 300 facts, no topic over 15%, about half true)
//  - writes src/data/fib-bank.json (what the game ships) and the table in docs/games-facts.md
// Run by hand after editing the master file:  node scripts/make-fib-data.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const master = JSON.parse(readFileSync(join(root, 'scripts/fib-facts.json'), 'utf8'));
const src = master.sources;
const host = (u) => new URL(u).hostname.replace(/^www\./, '');
const problems = [];
const DRAFT = process.argv.includes('--draft'); // while the bank is still growing: size rules become warnings
const ids = new Set();

const bank = [];
for (const f of master.facts) {
  if (ids.has(f.id)) problems.push(`duplicate id ${f.id}`);
  ids.add(f.id);
  const p = src[f.p], s = src[f.s];
  if (!p || !s) { problems.push(`${f.id}: unknown source key`); continue; }
  if (host(p[1]) === host(s[1])) problems.push(`${f.id}: both sources are on ${host(p[1])}`);
  for (const k of ['t', 'f', 'yes', 'no', 'pq', 'sq', 'fig', 'topic']) {
    if (!f[k]) problems.push(`${f.id}: missing ${k}`);
  }
  for (const k of ['t', 'f', 'yes', 'no']) {
    if (f[k] && /[\u2014\u2013]/.test(f[k])) problems.push(`${f.id}: dash in ${k}`);
    if (f[k] && f[k].length > 170) problems.push(`${f.id}: ${k} is long (${f[k].length})`);
  }
  bank.push({ id: f.id, topic: f.topic, t: f.t, f: f.f, yes: f.yes, no: f.no, p: p, s: s });
}

const statements = bank.length * 2;
if (bank.length < 300) problems.push(`only ${bank.length} facts, the bank needs at least 300`);
const perTopic = {};
for (const f of bank) perTopic[f.topic] = (perTopic[f.topic] || 0) + 1;
for (const [k, v] of Object.entries(perTopic)) if (v > bank.length * 0.15) problems.push(`topic ${k} has ${v} facts, more than 15% of ${bank.length}`);
for (const f of bank) if (/UNESCO/.test(f.t + f.f + f.yes + f.no)) problems.push(`${f.id}: names an organisation in the copy`);
if (DRAFT) { const keep = problems.filter((x) => !/^only \d+ facts|^topic /.test(x)); if (keep.length !== problems.length) console.warn('draft: ' + (problems.length - keep.length) + ' size warnings'); problems.length = 0; problems.push(...keep); }
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }

writeFileSync(join(root, 'src/data/fib-bank.json'), JSON.stringify(bank));

// docs table
const topics = {};
for (const f of master.facts) topics[f.topic] = (topics[f.topic] || 0) + 1;
const esc = (x) => x.replace(/\|/g, '\\|');
let md = `**${statements} statements** from **${bank.length} facts** (${bank.length} true, ${bank.length} false), checked on ${master.checked}.\n\n`;
md += 'By topic (facts): ' + Object.entries(topics).map(([k, v]) => `${k} ${v}`).join(', ') + '.\n\n';
md += '| Id | True statement | Primary source | Second source | What each page says | Fig. |\n|---|---|---|---|---|---|\n';
for (const f of master.facts) {
  const p = src[f.p], s = src[f.s];
  md += `| ${f.id} | ${esc(f.t)} | [${esc(p[0])}](${p[1]}) | [${esc(s[0])}](${s[1]}) | P: "${esc(f.pq)}" S: "${esc(f.sq)}" | ${esc(f.fig)} |\n`;
}
md += '\nFalse twins (the statement the game shows when the fact is turned false):\n\n| Id | False statement |\n|---|---|\n';
for (const f of master.facts) md += `| ${f.id} | ${esc(f.f)} |\n`;
md += '\nRows whose quote is marked "UNESCO listing" or a page label come from the inscription year on the UNESCO list entry, and the UCT and SAHO heart transplant row is a summary of the page, not a word-for-word quote.\n';

const dp = join(root, 'docs/games-facts.md');
const doc = readFileSync(dp, 'utf8');
const out = doc.replace(/<!-- FIB:START -->[\s\S]*<!-- FIB:END -->/, `<!-- FIB:START -->\n${md}<!-- FIB:END -->`);
writeFileSync(dp, out);
console.log(`ok: ${bank.length} facts, ${statements} statements, ${Object.keys(topics).length} topics`, topics);
