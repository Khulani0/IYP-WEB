// Computes every figure used in Module 6 (Numbers and data): lessons, checks, exercises and question bank.
// Run: node docs/course-calc-m6.mjs . It prints each figure with its inputs and stops with an error if a figure
// that the lessons state does not match. The results are re-done by hand in docs/course-facts-m6.md.
//
// MADE UP FOR PRACTICE: the Tinderwood Library Services Report, the Tinderwood Bus Service Report and the Quarry Hill
// figures. REAL: the Stats SA releases named next to each block (opened and read on 2026-12-31).

import { library as L, selfCheck } from './tinderwood-master.mjs';
const bad = selfCheck();
if (bad.length) throw new Error('master data check failed:\n' + bad.join('\n'));
const half = (x, d) => { const f = 10 ** d; return Math.round(x * f + 1e-9) / f; }; // round half up, d decimals
const r1 = (x) => half(x, 1);
const r2 = (x) => half(x, 2);
const pct = (part, whole) => r1((part / whole) * 100);
const chg = (a, b) => r1(((b - a) / a) * 100);
const out = [];
const say = (k, v) => out.push([k, v]);
const must = (k, got, want) => { if (got !== want) throw new Error(`${k}: got ${got}, the lessons say ${want}`); say(k, got); };

// ---------- MADE UP: Tinderwood Library Services Report 2025/26, Table 1 ----------
const lib = L.byLibrary.map((b) => ({ name: b.name, pop: b.residents, visits: b.visits, members: b.members })); // master data set
const totVisits = lib.reduce((s, b) => s + b.visits, 0);
const totPop = lib.reduce((s, b) => s + b.pop, 0);
must('library: total visits', totVisits, 155200);
must('library: total residents of the three wards', totPop, 32500);
for (const b of lib) {
  say(`library ${b.name}: visits per resident`, r1(b.visits / b.pop));
  say(`library ${b.name}: visits per 1,000 residents`, Math.round((b.visits / b.pop) * 1000));
  say(`library ${b.name}: members per 100 residents`, pct(b.members, b.pop));
  say(`library ${b.name}: share of all visits %`, pct(b.visits, totVisits));
  say(`library ${b.name}: share of residents %`, pct(b.pop, totPop));
}
must('library: Main visits per resident', r1(86000 / 21500), 4.0);
must('library: Riverside visits per resident', r1(46800 / 7800), 6.0);
must('library: Hilltop visits per resident', r1(22400 / 3200), 7.0);
must('library: Main members per 100', pct(4515, 21500), 21.0);
must('library: Riverside members per 100', pct(3276, 7800), 42.0);
must('library: Hilltop members per 100', pct(1184, 3200), 37.0);
must('library: Main share of all visits %', pct(86000, totVisits), 55.4);
must('library: Riverside share of all visits %', pct(46800, totVisits), 30.2);
must('library: Hilltop share of all visits %', pct(22400, totVisits), 14.4);
must('library: the three visit shares add to', r1(55.4 + 30.2 + 14.4), 100.0);
must('library: whole town visits per resident', r1(totVisits / totPop), 4.8);
must('library: Main share of residents %', pct(21500, totPop), 66.2); // 66.15 rounds half up to 66.2
must('library: Hilltop share of residents %', pct(3200, totPop), 9.8);
must('library: Riverside share of residents %', pct(7800, totPop), 24.0);
// Library visits, whole service, two years (used in lesson 6).
must('library: rise in visits 2024/25 to 2025/26', 155200 - 142000, 13200);
must('library: % rise, divided by the EARLIER year (right)', chg(142000, 155200), 9.3);
must('library: % rise, divided by the LATER year (wrong)', pct(13200, 155200), 8.5);

// ---------- MADE UP: Tinderwood Bus Service Report 2025/26 ----------
// Table 1: breakdowns and distance by route (lesson 1)
must('bus: route 1 breakdowns per 100,000 km', r1(9 / (180000 / 100000)), 5.0);
must('bus: route 2 breakdowns per 100,000 km', r1(14 / (560000 / 100000)), 2.5);
must('bus: route 2 minus route 1 breakdowns (count)', 14 - 9, 5);
// Table 2: passenger trips (thousand), counting method changed from 2024/25 (lesson 2)
const trips = [640, 700, 752, 905, 940]; // 2021/22 .. 2025/26
must('bus: trips % change 2021/22 to 2025/26 (NOT like for like)', chg(trips[0], trips[4]), 46.9);
must('bus: trips % change 2021/22 to 2023/24 (same counting)', chg(trips[0], trips[2]), 17.5);
must('bus: trips % change 2023/24 to 2024/25 (counting changed)', chg(trips[2], trips[3]), 20.3);
must('bus: trips % change 2024/25 to 2025/26 (same counting)', chg(trips[3], trips[4]), 3.9);
say('bus: trips change 2023/24 to 2024/25 (thousand)', trips[3] - trips[2]);
// Card share of trips (lesson 2: percentage points)
must('bus: card share rise, percentage points (38 to 50)', 50 - 38, 12);
must('bus: card share rise, relative %', chg(38, 50), 31.6);
// Fare and prices (lesson 2). Fares MADE UP; index REAL, Stats SA CPI September 2026, Table B1 (Dec 2024=100), January values.
const fare = { 2022: 12.0, 2023: 12.5, 2024: 13.5, 2025: 14.5, 2026: 15.0 };
const cpiJan = { 2022: 86.3, 2023: 92.2, 2024: 97.2, 2025: 100.3, 2026: 103.8 };
must('fare: % change Jan 2022 to Jan 2026', chg(fare[2022], fare[2026]), 25.0);
must('prices: CPI % change Jan 2022 to Jan 2026', chg(cpiJan[2022], cpiJan[2026]), 20.3);
const realFare2026in2022 = r2((fare[2026] * cpiJan[2022]) / cpiJan[2026]);
must('fare: R15.00 of Jan 2026 in Jan 2022 rand', realFare2026in2022, 12.47);
must('fare: real % change (R12.47 against R12.00)', chg(12.0, realFare2026in2022), 3.9);
must('fare: R12.00 of Jan 2022 in Jan 2026 rand', r2((fare[2022] * cpiJan[2026]) / cpiJan[2022]), 14.43);
must('fare: gap between R15.00 and R14.43', r2(15 - 14.43), 0.57);
// Up 25 per cent then down by what?
must('fare: a 25% rise from 12.00 reaches', 12 * 1.25, 15);
must('fare: the fall from 15.00 back to 12.00 is %', chg(15, 12), -20.0);
must('fare: a 20% rise then a 20% fall from 12.00 ends at', r2(12 * 1.2 * 0.8), 11.52);

// REAL: Stats SA, Consumer Price Index, September 2026 (P0141), Table B1 and B2.
must('CPI: Sep 2026 against Sep 2025, 108,1 against 103,4, %', chg(103.4, 108.1), 4.5);
must('CPI: Sep 2025 against Sep 2024, 103,4 against 100,0, %', chg(100.0, 103.4), 3.4);
must('CPI: Sep 2026 against Sep 2022, 108,1 against 91,4, %', chg(91.4, 108.1), 18.3);
must('CPI: annual rate Sep 2026 minus Sep 2025, percentage points', r1(4.5 - 3.4), 1.1);
must('CPI: annual rate Sep 2022 minus Sep 2026, percentage points', r1(7.5 - 4.5), 3.0);
must('CPI: Jan 2026 annual rate, 103,8 against 100,3, %', chg(100.3, 103.8), 3.5);
must('CPI: Oct 2024 annual rate minus Sep 2026 (2,8 to 4,5), percentage points', r1(4.5 - 2.8), 1.7);

// REAL: Stats SA, Census 2022 (P0301.4), Table 2.2.
must('Census: change in count 2011 to 2022, 51 770 560 to 62 027 503, %', chg(51770560, 62027503), 19.8);
must('Census: rise in the count', 62027503 - 51770560, 10256943);
// A yearly rate that compounds to 19.8% over about ten years. Stats SA gives 1,8%.
must('Census: yearly rate over 10 years, compounding, %', r1((Math.pow(62027503 / 51770560, 1 / 10) - 1) * 100), 1.8);
must('Census: one tenth of 19.8% (the wrong shortcut)', r1(19.8 / 10), 2.0);

// ---------- REAL: Stats SA, Quarterly Labour Force Survey Q4 2025 (P0211), Table A (thousand) ----------
const q = { pop: 42068, lf: 24935, emp: 17099, unemp: 7836, formal: 12303, informal: 3667, house: 1129 };
must('QLFS: employed plus unemployed equals labour force', q.emp + q.unemp, q.lf);
must('QLFS: unemployment rate = unemployed / labour force, %', pct(q.unemp, q.lf), 31.4);
must('QLFS: unemployed as a share of the whole working-age population, %', pct(q.unemp, q.pop), 18.6);
must('QLFS: participation = labour force / working-age population, %', pct(q.lf, q.pop), 59.3);
must('QLFS: employed / working-age population, %', pct(q.emp, q.pop), 40.6);
must('QLFS: formal + informal + household equals employed', q.formal + q.informal + q.house, q.emp);
must('QLFS: unemployed in millions (7 836 thousand)', r1(q.unemp / 1000), 7.8);
must('QLFS: Q3 2025 to Q4 2025 rate change, percentage points', r1(31.4 - 31.9), -0.5);
must('QLFS: the same change as a relative %', chg(31.9, 31.4), -1.6);
must('QLFS: change in unemployed Q3 to Q4 2025 (8 007 to 7 836)', 7836 - 8007, -171); // the release prints -172: rounding in the published figures
say('QLFS: the release prints -172 for that change (its own unrounded data)', -172);
must('QLFS: the interval for the change in the rate, width', r1(0.2 - -1.3), 1.5);
must('QLFS: half that width', r2(1.5 / 2), 0.75);
say('QLFS: interval -1,3 to 0,2 contains zero', -1.3 < 0 && 0 < 0.2);

// REAL: Stats SA, Monthly earnings in South Africa 2017-2022 (02-11-20), Table 1.1, employees 2022 (rand per month)
const earn = { p5: 1000, p10: 1733, p25: 3467, med: 5417, top25: 15000, top10: 26500, top5: 35000 };
must('earnings: top 5% level divided by the median', r1(earn.top5 / earn.med), 6.5);
must('earnings: top 25% level divided by the bottom 25% level', r1(earn.top25 / earn.p25), 4.3);

// ---------- MADE UP: minutes late, nine mornings (lesson 3) ----------
const late = [1, 2, 2, 3, 3, 3, 4, 5, 47];
const sum = (a) => a.reduce((s, x) => s + x, 0);
const mean = (a) => sum(a) / a.length;
const median = (a) => { const s = [...a].sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
must('late: sum', sum(late), 70);
must('late: count', late.length, 9);
must('late: mean', r1(mean(late)), 7.8);
must('late: median', median(late), 3);
must('late: range', Math.max(...late) - Math.min(...late), 46);
const lateNo = late.slice(0, 8);
must('late: mean without the 47', r1(mean(lateNo)), 2.9);
must('late: median without the 47', median(lateNo), 3);
must('late: range without the 47', Math.max(...lateNo) - Math.min(...lateNo), 4);
const modeOf = (a) => { const c = {}; a.forEach((x) => (c[x] = (c[x] || 0) + 1)); const mx = Math.max(...Object.values(c)); return Object.keys(c).filter((k) => c[k] === mx).map(Number); };
must('late: mode', modeOf(late)[0], 3);
must('late: how many mornings were 5 minutes late or less', late.filter((x) => x <= 5).length, 8);

// Exercise worksheet (lesson 3): rides last week, eleven riders (MADE UP)
const rides = [2, 3, 4, 4, 5, 5, 5, 6, 7, 9, 40];
must('rides: sum', sum(rides), 90);
must('rides: mean', r1(mean(rides)), 8.2);
must('rides: median', median(rides), 5);
must('rides: mode', modeOf(rides)[0], 5);
must('rides: range', Math.max(...rides) - Math.min(...rides), 38);
must('rides: mean without 40', mean(rides.slice(0, 10)), 5);
// A second small set for the bank: pocket-money style prices of a bus snack (MADE UP): 8, 9, 9, 10, 12
const snack = [8, 9, 9, 10, 12];
must('snack: mean', mean(snack), 9.6);
must('snack: median', median(snack), 9);
must('snack: mode', modeOf(snack)[0], 9);
const even = [4, 6, 9, 15];
must('even set: median is the middle of the two middle values', median(even), 7.5);
must('even set: mean', mean(even), 8.5);

// ---------- MADE UP: surveys (lesson 4) ----------
const moe = (p, n) => r1(1.96 * Math.sqrt((p * (1 - p)) / n) * 100);
const moe2 = (p, n) => r2(1.96 * Math.sqrt((p * (1 - p)) / n) * 100);
must('survey A: share satisfied, 126 of 200, %', pct(126, 200), 63.0);
must('survey A: margin if it WERE a random sample, points', moe(0.63, 200), 6.7);
must('survey B: share who ride weekly, 648 of 1,200, %', pct(648, 1200), 54.0);
must('survey B: margin of error (95%), points', moe(0.54, 1200), 2.8);
must('survey B: lower end of the range', r1(54.0 - 2.8), 51.2);
must('survey B: upper end of the range', r1(54.0 + 2.8), 56.8);
must('margin for a share of 50%, n = 100', moe2(0.5, 100), 9.8);
must('margin for a share of 50%, n = 400', moe2(0.5, 400), 4.9);
must('margin for a share of 50%, n = 1,600', moe2(0.5, 1600), 2.45);
must('margin for a share of 50%, n = 1,000', moe(0.5, 1000), 3.1);
must('four times the sample, 100 to 400: margin falls by a factor of', r1(moe2(0.5, 100) / moe2(0.5, 400)), 2.0);
// Two surveys of the same question, the gap between them
must('two shares, 54.0 and 56.0, are they further apart than a margin of 2.8? gap', r1(56.0 - 54.0), 2.0);
// Quarry Hill: small numbers (lesson 4). Faults reported on street lights. MADE UP.
must('Quarry Hill: faults per 1,000 residents 2024/25 (2 of 800)', r1((2 / 800) * 1000), 2.5);
must('Quarry Hill: faults per 1,000 residents 2025/26 (4 of 800)', r1((4 / 800) * 1000), 5.0);
must('Quarry Hill: % change in faults', chg(2, 4), 100.0);
must('Central ward: faults per 1,000 residents 2024/25 (215 of 21,500)', r1((215 / 21500) * 1000), 10.0);
must('Central ward: faults per 1,000 residents 2025/26 (236 of 21,500)', r1((236 / 21500) * 1000), 11.0);
must('Central ward: % change in faults', chg(215, 236), 9.8);
must('Central ward: rise in faults', 236 - 215, 21);

// ---------- Charts (lesson 5) ----------
// Two bar charts of the fares R12.00 and R15.00. One axis starts at 0, one at 11.
const barH = (v, base, top, px) => ((v - base) / (top - base)) * px;
must('chart: true ratio of fares 15.00 / 12.00', r2(15 / 12), 1.25);
must('chart: bar ratio when the axis starts at R11 ((15-11)/(12-11))', (15 - 11) / (12 - 11), 4);
must('chart: bar ratio when the axis starts at 0', r2((15 - 0) / (12 - 0)), 1.25);
say('chart: bar heights, axis 0 to 16, 192 px tall: R12 and R15', [barH(12, 0, 16, 192), barH(15, 0, 16, 192)]);
say('chart: bar heights, axis 11 to 16, 192 px tall: R12 and R15', [barH(12, 11, 16, 192), barH(15, 11, 16, 192)]);
must('chart: pie slices 40 + 35 + 20 + 15', 40 + 35 + 20 + 15, 110);
must('chart: pie slices 45 + 30 + 20 + 5', 45 + 30 + 20 + 5, 100);
must('chart: circle with twice the width has times the area', r1(Math.PI * 2 ** 2 / (Math.PI * 1 ** 2)), 4.0);
must('chart: circle with 1.25 times the width has times the area', r2(1.25 ** 2), 1.56);
// Real: CPI Table B2, the same month each year (annual rates, %).
const sepRate = { 2022: 7.5, 2023: 5.4, 2024: 3.8, 2025: 3.4, 2026: 4.5 };
must('CPI chart: fall Sep 2022 to Sep 2025, percentage points', r1(sepRate[2022] - sepRate[2025]), 4.1);
must('CPI chart: rise Sep 2025 to Sep 2026, percentage points', r1(sepRate[2026] - sepRate[2025]), 1.1);
must('CPI chart: fall Sep 2022 to Sep 2026, percentage points', r1(sepRate[2022] - sepRate[2026]), 3.0);
// Trips chart that starts in 2023/24 (lesson 5 exercise)
must('trips: 2023/24 to 2025/26, %', chg(752, 940), 25.0);

// ---------- Checking (lesson 6) ----------
// Rounding: half up
must('rounding: 4.45 to one decimal, half up', r1(4.45), 4.5);
must('rounding: 2.449 to one decimal', r1(2.449), 2.4);
must('rounding: 86 to the nearest ten', Math.round(86 / 10) * 10, 90);
must('rounding: 37 840 to the nearest thousand', Math.round(37840 / 1000) * 1000, 38000);
must('rounding: 9.296 to one decimal', r1(9.296), 9.3);
// Rounded parts that do not add up: shares of a total 100 split into thirds. MADE UP: three lessons of 1 / 3 each.
const th = r1(100 / 3);
must('rounding: one third as a share, one decimal', th, 33.3);
must('rounding: three thirds added after rounding', r1(th * 3), 99.9);
// Units: thousand
must('units: 17 099 thousand written out', 17099 * 1000, 17099000);
must('units: 7 836 thousand in millions', r1(7836 / 1000), 7.8);
// Sense check: the Hilltop members per 100 is 37.0: members cannot exceed residents
must('sense: Hilltop members (1,184) are fewer than residents (3,200)', 1184 < 3200, true);
// Worked example: a claim "visits are up 13%" does not recompute.
must('library: claim 13% against recomputed 9.3% is a gap of points', r1(13 - 9.3), 3.7);
// Bus trips per resident (a sense check on size): 940 thousand trips, 4.8 visits...  not used.
// Checking a table total (made up): three rows 640 + 700 + 752 = 2,092 thousand trips in three years.
must('trips: three years 2021/22 to 2023/24 added', 640 + 700 + 752, 2092);
must('trips: average per year over those three years', r1(2092 / 3), 697.3);


// ---------- Added for the lesson checks, exercises and question bank (all MADE UP unless marked) ----------
// Lesson 1 tryit (Practice Pack, Table 1): communal tap households in 2025/26
must('pack: communal tap 3,960 of 44,000, %', pct(3960, 44000), 9.0);
must('pack: communal tap per 1,000 households', Math.round((3960 / 44000) * 1000), 90);
// Notes worksheet, library members
must('members: Main per 1,000 residents', Math.round((4515 / 21500) * 1000), 210);
must('members: Riverside per 1,000 residents', Math.round((3276 / 7800) * 1000), 420);
must('members: Hilltop per 1,000 residents', Math.round((1184 / 3200) * 1000), 370);
must('members: Riverside members as a share of residents of all three wards (WRONG whole), %', pct(3276, totPop), 10.1);
must('members: Riverside residents divided by members (inverted), ratio', r1(7800 / 3276), 2.4);
must('members: total members', 4515 + 3276 + 1184, 8975);
// Lesson 2 check: museum ticket R20 to R26
must('ticket: rise in rand', 26 - 20, 6);
must('ticket: % change (divide by old)', chg(20, 26), 30.0);
must('ticket: wrong, divide by new', pct(6, 26), 23.1);
// Bank: pool pass R40 to R46
must('pool pass: % change', chg(40, 46), 15.0);
must('pool pass: wrong, divide by new', pct(6, 46), 13.0);
// Bank: library card share 20% to 26%
must('cards: percentage points', 26 - 20, 6);
must('cards: relative %', chg(20, 26), 30.0);
// Bank: up 10% then down 10%
must('price: R12.00 up 10% then down 10%', r2(12 * 1.1 * 0.9), 11.88);
must('price: R100 up 10% then down 10%', r2(100 * 1.1 * 0.9), 99.0);
// Bank: CPI wrong way
must('CPI: index points rise Sep 2025 to Sep 2026 (NOT a percent)', r1(108.1 - 103.4), 4.7);
must('CPI: index minus 100 for Sep 2026', r1(108.1 - 100), 8.1);
// Bank: allowance R200 to R210 while prices rose 8%
must('allowance: % rise', chg(200, 210), 5.0);
must('allowance: R210 in earlier money when prices rose 8%', r2(210 / 1.08), 194.44);
must('allowance: real % change', chg(200, 194.44), -2.8);
// Bank: clinics per 1,000 under-fives
must('clinic A: visits per 1,000 children', Math.round((120 / 4000) * 1000), 30);
must('clinic B: visits per 1,000 children', Math.round((90 / 1500) * 1000), 60);
// Bank: potholes per 100 km
must('potholes ward 3 per 100 km', r1(40 / (200 / 100)), 20.0);
must('potholes ward 5 per 100 km', r1(25 / (100 / 100)), 25.0);
// Bank: village shelters
must('shelters: per 1,000 residents, 3 of 600', r1((3 / 600) * 1000), 5.0);
must('shelters: per 1,000 residents, 6 of 600', r1((6 / 600) * 1000), 10.0);
must('shelters: % change', chg(3, 6), 100.0);
// Bank: two surveys of the same question
must('survey: 56.0 against 54.0, gap in points', r1(56.0 - 54.0), 2.0);
must('survey: gap is smaller than the margin of 2.8', 2.0 < 2.8, true);
// Bank: budget unit
must('pack: budget 27.0 R million is in rand', 27.0 * 1000000, 27000000);
// Bank: "more than half"
must('members: Riverside share, below half', pct(3276, 7800) < 50, true);
// Exercise: spot paragraph uses 46.9, 17.5, 3.9, 12 pts, 25.0, 20.3, 63.0, 7.8, 3, 2.5, 5.0, 100 (all checked above)
// Exercise sort: fare, ratios (checked above)

// ---------- Practice Pack link (computed in docs/course-calc.mjs) ----------
// Piped water 37,840 of 44,000 households in 2025/26 is 86.0 %; target 90 %. Not recomputed here.
must('pack: 37,840 of 44,000 households, %', pct(37840, 44000), 86.0);
must('pack: target 90% against 86.0%, percentage points', r1(90 - 86.0), 4.0);
must('pack: the release says 95% and the report says 86%: gap in points', 95 - 86, 9);

for (const [k, v] of out) console.log(`${k}: ${Array.isArray(v) ? v.map((x) => r1(x)).join(' and ') : v}`);
console.log(`\n${out.length} figures checked. No mismatch.`);
