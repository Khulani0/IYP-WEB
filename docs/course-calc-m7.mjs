// Module 7 (Writing): computes every figure and word count used in the lessons, exercises and bank.
// All the material is MADE UP FOR PRACTICE (Tinderwood), except the 2025 Statistics South Africa figures, which are copied from the release.
// Run: node docs/course-calc-m7.mjs . It also checks that each example sentence below really appears in the module 7 files.
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { library as L, garden as G, bus as B, selfCheck } from './tinderwood-master.mjs';
const bad = selfCheck();
if (bad.length) throw new Error('master data check failed:\n' + bad.join('\n'));
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const files = [
  ...readdirSync(join(root, 'src/content/course/m7')).map((f) => join(root, 'src/content/course/m7', f)),
  join(root, 'src/content/courseex/m7.json'),
  join(root, 'src/content/coursebank/m7.json'),
];
const corpus = files.map((f) => { try { return readFileSync(f, 'utf8'); } catch { return ''; } }).join('\n');
const words = (s) => s.trim().split(/\s+/).length;
const r1 = (x) => Math.round(x * 10) / 10;
const pct = (a, b) => r1((a / b) * 100);
const say = (k, v) => console.log(`${k}: ${v}`);

// ---- Library (made up): visits to the main library
const v24 = L.mainVisits['2024/25'], v25 = L.mainVisits['2025/26'];
say('library visits rise', v25 - v24);
say('library visits rise %', pct(v25 - v24, v24));

// ---- Garden (made up)
const bedsOpen = G.bedsAtOpening, beds = G.beds, let_ = G.bedsLet, wait = G.waitingHouseholds, grant = G.grantRand, spent = G.spentRand;
say('garden beds added', beds - bedsOpen);
say('garden beds let %', pct(let_, beds));
say('garden beds not let', beds - let_);
say('garden grant spent %', pct(spent, grant));
say('garden grant unspent (rand)', grant - spent);
say('garden grant unspent %', pct(grant - spent, grant));
say('garden: spent % + unspent % = 100', r1(pct(spent, grant) + pct(grant - spent, grant)));
say('garden waiting list households', wait);

say('bank distractor: grant divided by spent, the wrong way round, %', r1((grant / spent) * 100));
say('bank distractor: the digits 79,5 read as a percentage', 79.5);

// ---- Bus (made up): weekday trips on Route 4
const t0 = B.route4.weekdayTripsBefore, t1 = B.route4.weekdayTripsAfter;
say('bus trips change', t1 - t0);
say('bus trips change %', pct(t1 - t0, t0));
say('bus last bus: 20:00 to 21:00 is hours later', 21 - 20);

// ---- Statistics South Africa, QLFS Q3 2025 media release (real): rate fell from 33,2% to 31,9%
say('QLFS rate fall in percentage points', r1(33.2 - 31.9));
say('QLFS bank distractor: the two rates added', r1(33.2 + 31.9));
say('QLFS rate fall as a relative change %', r1(((33.2 - 31.9) / 33.2) * 100));

// ---- Word counts of the example sentences (each must appear in the files above)
const S = {
  'lead buried': 'Public transport matters to everyone who lives in Tinderwood, and a timetable is more than numbers on a page. This week the municipal bus service published a notice about Route 4.',
  'lead question': 'Will the new Route 4 timetable make life easier for people in Tinderwood?',
  'lead vague': 'Changes are coming to the Route 4 timetable, a new notice says.',
  'lead too long': 'The Tinderwood Municipal Bus Service, which runs the town\u2019s buses, has published a notice that says that from 1 February 2027 the last weekday bus on Route 4 will leave at 21:00 instead of 20:00, that buses in the daytime on weekdays will come every 30 minutes instead of every 20 minutes, and that the number of weekday trips will fall from 36 to 30.',
  'lead cliche': 'Commuters face chaos as the bus service slashes Route 4 in a shock timetable shake-up.',
  'lead works': 'Route 4\u2019s last weekday bus will leave an hour later from 1 February 2027, but daytime buses will come every 30 minutes, not every 20, the municipal bus service says.',
  'long sentence': 'The Tinderwood Library Services Report, which was published in September 2026 and which covers the financial year from July 2025 to June 2026, states that the number of visits to the main library, which are counted by a door counter, rose by 6,000 compared with the year before.',
  'split 1': 'The Library Services Report was published in September 2026 and covers July 2025 to June 2026.',
  'split 2': 'A door counter recorded visits to the main library.',
  'split 3': 'Visits rose by 6,000 from the year before.',
};
for (const [k, s] of Object.entries(S)) {
  const plain = s.replace(/\u2019/g, "'");
  const inFiles = corpus.includes(s) || corpus.includes(plain) || corpus.includes(s.replace(/\u2019/g, '\u0027'));
  say(`words in "${k}"`, `${words(s)}${k === 'lead too long' ? ' (the lesson says 65: the sentence is described, not printed)' : inFiles ? '' : '   <-- NOT FOUND IN THE FILES'}`);
}
