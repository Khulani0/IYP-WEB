// Computes every figure in the course Practice Pack (src/course/practice-pack.md), which is MADE UP FOR PRACTICE.
// Run: node docs/course-calc.mjs . The results are copied into docs/course-facts.md and checked by hand there.
const years = ['2021/22', '2022/23', '2023/24', '2024/25', '2025/26'];
const households = [41200, 41900, 42500, 43300, 44000];
const piped = [32960, 33940, 35280, 36810, 37840];
const communal = [5150, 4820, 4460, 4240, 3960];
const none = [3090, 3140, 2760, 2250, 2200];
const lost = [41, 39, 38, 35, 33];          // % of treated water lost before it reaches a tap
const cutDays = [31, 27, 15, 12, 9];        // 2021/22 and 2022/23: cuts over 12 hours. From 2023/24: cuts over 24 hours.
const budget = [18.0, 19.5, 21.0, 24.0, 27.0]; // rand million, not adjusted for rising prices

const r1 = (x) => Math.round(x * 10) / 10; // one decimal place, half up (no value here sits exactly on a half)
const pct = (part, whole) => r1((part / whole) * 100);
const change = (a, b) => r1(((b - a) / a) * 100);
const out = [];
const say = (k, v) => out.push([k, v]);

years.forEach((y, i) => {
  const sum = piped[i] + communal[i] + none[i];
  if (sum !== households[i]) throw new Error(`${y}: rows add to ${sum}, not ${households[i]}`);
  say(`${y} piped %`, pct(piped[i], households[i]));
  say(`${y} communal %`, pct(communal[i], households[i]));
  say(`${y} none %`, pct(none[i], households[i]));
  say(`${y} piped + communal %`, pct(piped[i] + communal[i], households[i]));
});
const L = 4;
say('piped: change in households 2021/22 to 2025/26', piped[L] - piped[0]);
say('piped %: change in percentage points 2021/22 to 2025/26', r1(pct(piped[L], households[L]) - pct(piped[0], households[0])));
say('households: change 2021/22 to 2025/26', households[L] - households[0]);
say('households: % change 2021/22 to 2025/26', change(households[0], households[L]));
say('piped households: % change 2021/22 to 2025/26', change(piped[0], piped[L]));
say('water lost: change in percentage points', lost[L] - lost[0]);
say('water lost: relative % change', change(lost[0], lost[L]));
say('water lost: half of 2021/22 value', lost[0] / 2);
say('budget: change in R million', r1(budget[L] - budget[0]));
say('budget: % change 2021/22 to 2025/26', change(budget[0], budget[L]));
say('budget: % change 2024/25 to 2025/26', change(budget[3], budget[L]));
say('cut days: % change 2021/22 to 2025/26 (NOT a fair comparison: definition changed)', change(cutDays[0], cutDays[L]));
say('cut days: % change 2023/24 to 2025/26 (same definition)', change(cutDays[2], cutDays[L]));
say('target 90%: households needed in 2025/26', Math.round(0.9 * households[L]));
say('target 90%: extra households beyond 2025/26 piped', Math.round(0.9 * households[L]) - piped[L]);
say('target 90%: gap in percentage points', r1(90 - pct(piped[L], households[L])));
say('none: change in households 2021/22 to 2025/26', none[L] - none[0]);
say('communal: change in households 2021/22 to 2025/26', communal[L] - communal[0]);
// Worked example in Module 4, lesson 3 (also made up): a library's members rise from 1,250 to 1,400.
say('worked example: difference', 1400 - 1250);
say('worked example: % change', change(1250, 1400));
say('worked example: wrong way, dividing by the new number', r1(150 / 1400 * 100));
say('no safe water 2025/26 as %', pct(2200, 44000));
// Module 4, lesson 1 example: 60 of 1,500 and 45 of 600.
say('lesson example: 60 of 1,500 as %', pct(60, 1500));
say('lesson example: 45 of 600 as %', pct(45, 600));
say('piped share: relative % change 80.0 to 86.0 (not the same as 6 percentage points)', change(pct(piped[0], households[0]), pct(piped[L], households[L])));
// Rounding examples in Module 4, lesson 2.
say('rounding: 85.96 to one decimal', r1(85.96));
say('rounding: 37,840 to the nearest hundred', Math.round(37840 / 100) * 100);
for (const [k, v] of out) console.log(`${k}: ${v}`);
