// Computes every figure used in Module 5 (Verification and media literacy).
// Run: node docs/course-calc-m5.mjs . The results are copied into docs/course-facts-m5.md and checked by hand there.
// Two data sets are MADE UP FOR PRACTICE: the Tinderwood water pack (src/course/practice-pack.md) and the
// Tinderwood Library pack that lives inside Module 5, lesson 6 (a short table of library loans and branches).
// One data set is REAL: Table A of Statistics South Africa, Quarterly Labour Force Survey, Quarter 3: 2025 (P0211).
import { library as L, water as W, selfCheck } from './tinderwood-master.mjs';
const bad = selfCheck();
if (bad.length) throw new Error('master data check failed:\n' + bad.join('\n'));
const r1 = (x) => Math.round(x * 10) / 10; // one decimal place, half up (no value here sits exactly on a half)
const out = [];
const say = (k, v) => out.push([k, v]);

// ---- Water pack (made up). Same figures as docs/course-calc.mjs. ----
const years = ['2021/22', '2022/23', '2023/24', '2024/25', '2025/26'];
const households = [41200, 41900, 42500, 43300, 44000];
const piped = [32960, 33940, 35280, 36810, 37840];
const lost = [41, 39, 38, 35, 33]; // % of treated water lost before it reaches a tap
const pipedPct = piped.map((p, i) => r1((p / households[i]) * 100));
say('piped % 2021/22', pipedPct[0]);
say('piped % 2025/26', pipedPct[4]);
const pipedRise = r1(pipedPct[4] - pipedPct[0]);
say('piped: rise in percentage points over 4 years', pipedRise);
const pipedPerYear = r1(pipedRise / 4);
say('piped: average rise per year (points)', pipedPerYear);
say('piped: points still needed to reach the 90% target', r1(90 - pipedPct[4]));
say('piped: points per year needed over the 2 years 2026/27 and 2027/28', r1((90 - pipedPct[4]) / 2));
say('piped: share in 2027/28 if the 4-year pace simply continued', r1(pipedPct[4] + 2 * pipedPerYear));
say('piped: shortfall against 90% in 2027/28 at that pace (points)', r1(90 - (pipedPct[4] + 2 * pipedPerYear)));
const lostFall = lost[0] - lost[4];
say('water lost: fall in percentage points over 4 years', lostFall);
const lostPerYear = lostFall / 4;
say('water lost: average fall per year (points)', lostPerYear);
say('water lost: points still to fall to reach the 30% target', lost[4] - 30);
say('water lost: points per year needed over 2 years', (lost[4] - 30) / 2);
say('water lost: level in 2027/28 if the 4-year pace simply continued', lost[4] - 2 * lostPerYear);
say('water lost: lowest value of the five years in Table 2', Math.min(...lost));
say('water lost: 33 as a fraction of 100 versus one third (1/3 = 33.33...)', r1((1 / 3) * 100));
say('water lost: share of treated water that still reaches a tap in 2025/26 (%)', 100 - lost[4]);
say('water lost: number of years in Table 2', lost.length);

// ---- Library pack (made up for Module 5, lesson 6) ----
const libYears = ['2021/22', '2022/23', '2023/24', '2024/25', '2025/26'];
const loans = L.loans; // items borrowed in the year, all three libraries (master data set)
say('library: loans 2021/22', loans[0]);
say('library: loans 2025/26', loans[4]);
say('library: loans, rise over 4 years', loans[4] - loans[0]);
say('library: loans, % rise over 4 years (one decimal)', r1(((loans[4] - loans[0]) / loans[0]) * 100));
say('library: loans, % rise over 4 years (whole number)', Math.round(((loans[4] - loans[0]) / loans[0]) * 100));
say('library: loans, rise in the last year', loans[4] - loans[3]);
say('library: loans, % rise in the last year (one decimal)', r1(((loans[4] - loans[3]) / loans[3]) * 100));
say('library: did loans rise in every year? (1 = yes)', loans.every((v, i) => i === 0 || v > loans[i - 1]) ? 1 : 0);
say('library: loans, the wrong way: halving 2021/22 would give', loans[0] / 2);
const branches = L.branches.length; // 3
say('library: "close 2 of 3" is this % of branches', (2 / branches) * 100);
say('library: the proposal (merge 2 branches into 1) leaves this many branches', branches - 2 + 1);
say('library: the proposal removes this % of branches', ((branches - (branches - 2 + 1)) / branches) * 100);
say('library: "close 2 of 3" would leave this many branches', branches - 2);

// ---- Real figures: Stats SA QLFS Q3 2025, Table A (page 1), percent. Decimal comma in the release. ----
const lu = { LU1: 31.9, LU2: 34.9, LU3: 42.4, LU4: 44.9 };
say('QLFS Q3 2025: LU3 minus LU1 (percentage points)', r1(lu.LU3 - lu.LU1));
say('QLFS Q3 2025: LU4 minus LU1 (percentage points)', r1(lu.LU4 - lu.LU1));
say('QLFS Q3 2025: LU2 minus LU1 (percentage points)', r1(lu.LU2 - lu.LU1));
// Check that LU3 follows from the counts in Table A (thousands): (unemployed + potential labour force) / (labour force + potential labour force)
const unemployed = 8007, labourForce = 25062, potential = 4529;
say('QLFS Q3 2025: LU3 recomputed from the thousands in Table A (%)', r1(((unemployed + potential) / (labourForce + potential)) * 100));
say('QLFS Q3 2025: LU1 recomputed from the thousands in Table A', Math.round((unemployed / labourForce) * 1000) / 10);
say('QLFS Q3 2025: number of labour underutilisation measures in Table A', Object.keys(lu).length);

// ---- Made-up library card share used for the forecast method example (lesson 6, bank q35) ----
say('library card share: points a year from 20% to 26% in four years', (26 - 20) / 4);
say('library card share: points a year needed for 30% in two more years', (30 - 26) / 2);
say('library card share: level in two years at the same pace', 26 + 2 * ((26 - 20) / 4));

// ---- Real figures: Press Code and ruling dates (no calculation, listed so the dates are in one place) ----
say('Press Code effective date', '1 September 2022');

for (const [k, v] of out) console.log(`${k}: ${v}`);
