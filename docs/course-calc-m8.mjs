// Computes every figure in Module 8 (Editing and publishing). All the data is MADE UP FOR PRACTICE
// (the fictional "Tinderwood Library Services Report 2025/26"). Run: node docs/course-calc-m8.mjs
// The results are copied into docs/course-facts-m8.md and checked by hand there.
const r1 = (x) => Math.round(x * 10) / 10;
const pct = (part, whole) => r1((part / whole) * 100);
const change = (a, b) => r1(((b - a) / a) * 100);
const words = (s) => s.trim().split(/\s+/).length;

// The figures come from the master data set (docs/tinderwood-master.mjs). Do not type them here.
import { library as L, selfCheck } from './tinderwood-master.mjs';
const bad = selfCheck();
if (bad.length) throw new Error('master data check failed:\n' + bad.join('\n'));
const d = {
  '2024/25': { loans: L.loans[3], members: L.members['2024/25'], residents: L.residents['2024/25'] },
  '2025/26': { loans: L.loans[4], members: L.members['2025/26'], residents: L.residents['2025/26'] },
};
const a = d['2024/25'], b = d['2025/26'];
const out = [];
const say = (k, v) => out.push([k, v]);

say('loans: change', b.loans - a.loans);
say('loans: % change', change(a.loans, b.loans));
say('loans: % change unrounded', ((b.loans - a.loans) / a.loans) * 100);
say('loans: "almost a fifth" would be about (%)', 20);
say('members: change', b.members - a.members);
say('members: % change', change(a.members, b.members));
say('member share of residents 2024/25 (%)', pct(a.members, a.residents));
say('member share of residents 2025/26 (%)', pct(b.members, b.residents));
say('member share: change in percentage points', r1(pct(b.members, b.residents) - pct(a.members, a.residents)));
say('loans per member 2024/25', r1(a.loans / a.members));
say('loans per member 2025/26', r1(b.loans / b.members));
say('loans per member: change', r1(b.loans / b.members - a.loans / a.members));
say('residents: change', b.residents - a.residents);
say('residents: % change', change(a.residents, b.residents));

// Words in the before and after paragraphs of lesson 1 (must match the lesson text exactly).
const before = "It is a fact that, in the current period of time, there has been a really significant and quite substantial increase in the number of books that were borrowed from the libraries of Tinderwood, according to a report that was published by the municipality, which is called the Library Services Report 2025/26, and which says that the number of books borrowed went up from 118,400 in 2024/25 to 129,300 in 2025/26.";
const after = "Books borrowed from Tinderwood's libraries rose from 118,400 in 2024/25 to 129,300 in 2025/26, a rise of 9.2%, according to the municipality's Library Services Report 2025/26.";
say('lesson 1 before: words', words(before));
say('lesson 1 after: words', words(after));
say('lesson 1: words cut', words(before) - words(after));
say('lesson 1: share of words cut (%)', pct(words(before) - words(after), words(before)));

// Headline lengths (lesson 3)
const hs = ['Library boom proves Tinderwood loves books', 'Loans rose 9.2% in Tinderwood libraries, report shows'];
hs.forEach((h) => say(`headline words: ${h}`, words(h)));

for (const [k, v] of out) console.log(`${k}: ${v}`);
