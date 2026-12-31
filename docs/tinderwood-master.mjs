// MASTER DATA for the made-up town of Tinderwood. One file, used everywhere.
// Every Tinderwood figure in the lessons, banks, exercises, the Practice Pack and the calc scripts must agree with this file.
// The calc scripts (docs/course-calc*.mjs) import it. scripts/check-tinderwood.mjs reads it and fails the course check
// if a figure that used to be wrong comes back or a required figure is missing. Nothing here is real.
// To change a figure: change it here, rerun the calc scripts, then update the text by hand and rerun the check.

export const YEARS = ['2021/22', '2022/23', '2023/24', '2024/25', '2025/26'];

// ---- Water: "Tinderwood Water Services Report 2025/26" (published July 2026). Same as src/course/practice-pack.md. ----
export const water = {
  report: 'Tinderwood Water Services Report 2025/26',
  published: 'July 2026',
  households: [41200, 41900, 42500, 43300, 44000],
  piped: [32960, 33940, 35280, 36810, 37840],
  communal: [5150, 4820, 4460, 4240, 3960],
  none: [3090, 3140, 2760, 2250, 2200],
  lostPct: [41, 39, 38, 35, 33],
  cutDays: [31, 27, 15, 12, 9], // 2021/22 and 2022/23 count cuts over 12 hours; from 2023/24 over 24 hours
  budgetRm: [18.0, 19.5, 21.0, 24.0, 27.0],
};

// ---- Library: "Tinderwood Library Services Report 2025/26" (published July 2026). Three libraries, each year 1 July to 30 June. ----
export const library = {
  report: 'Tinderwood Library Services Report 2025/26',
  published: 'July 2026',
  branches: ['Main Library', 'Riverside Branch', 'Hilltop Branch'],
  // Items borrowed in the year, all three libraries
  loans: [95000, 101500, 109200, 118400, 129300],
  // Table by library, 2025/26
  byLibrary: [
    { name: 'Main Library', residents: 21500, visits: 86000, members: 4515 },
    { name: 'Riverside Branch', residents: 7800, visits: 46800, members: 3276 },
    { name: 'Hilltop Branch', residents: 3200, visits: 22400, members: 1184 },
  ],
  // All three libraries, by year. Residents are the residents of the three wards the libraries serve.
  visits: { '2024/25': 142000, '2025/26': 155200 },
  mainVisits: { '2024/25': 80000, '2025/26': 86000 },
  members: { '2024/25': 8000, '2025/26': 8975 },
  residents: { '2024/25': 31700, '2025/26': 32500 },
};

// ---- Bus: "Tinderwood Bus Service Report 2025/26" and the Route 4 notice (made up) ----
export const bus = {
  tripsThousand: [640, 700, 752, 905, 940], // counting changed from tally sheet to tap-card machine in 2024/25
  fareRand: { 2022: 12.0, 2023: 12.5, 2024: 13.5, 2025: 14.5, 2026: 15.0 },
  route4: { weekdayTripsBefore: 36, weekdayTripsAfter: 30, lastBusBefore: '20:00', lastBusAfter: '21:00', effective: '1 February 2027' },
};

// ---- Community garden: "Tinderwood Community Garden Progress Report" (June 2026, made up) ----
export const garden = { bedsAtOpening: 24, beds: 40, bedsLet: 31, waitingHouseholds: 18, grantRand: 85000, spentRand: 79500 };

// ---- Derived figures (the calc scripts print and check these) ----
const half = (x, d = 1) => { const f = 10 ** d; return Math.round(x * f + 1e-9) / f; };
export const pct = (part, whole) => half((part / whole) * 100);
export const change = (a, b) => half(((b - a) / a) * 100);
export const sum = (a) => a.reduce((s, x) => s + x, 0);

export const derived = {
  library: {
    totalVisits: sum(library.byLibrary.map((b) => b.visits)),
    totalResidents: sum(library.byLibrary.map((b) => b.residents)),
    totalMembers: sum(library.byLibrary.map((b) => b.members)),
    visitsChangePct: change(library.visits['2024/25'], library.visits['2025/26']),
    mainVisitsChangePct: change(library.mainVisits['2024/25'], library.mainVisits['2025/26']),
    loansChangePct: change(library.loans[3], library.loans[4]),
    loansFourYearPct: change(library.loans[0], library.loans[4]),
    membersChangePct: change(library.members['2024/25'], library.members['2025/26']),
    memberShare: { '2024/25': pct(library.members['2024/25'], library.residents['2024/25']), '2025/26': pct(library.members['2025/26'], library.residents['2025/26']) },
    loansPerMember: { '2024/25': half(library.loans[3] / library.members['2024/25']), '2025/26': half(library.loans[4] / library.members['2025/26']) },
  },
};

// Figures that must be true of the data above. The calc scripts and the check import this and stop if any fails.
export function selfCheck() {
  const L = library, D = derived.library, bad = [];
  const eq = (k, got, want) => { if (got !== want) bad.push(`${k}: got ${got}, want ${want}`); };
  eq('library visits by library add up to the total', D.totalVisits, L.visits['2025/26']);
  eq('library residents of the three wards', D.totalResidents, L.residents['2025/26']);
  eq('library members by library add up to the total', D.totalMembers, L.members['2025/26']);
  eq('library loans rise every year', L.loans.every((v, i) => i === 0 || v > L.loans[i - 1]), true);
  eq('library visits rise %', D.visitsChangePct, 9.3);
  eq('library main visits rise %', D.mainVisitsChangePct, 7.5);
  eq('library loans rise last year %', D.loansChangePct, 9.2);
  eq('library loans rise over four years %', D.loansFourYearPct, 36.1);
  eq('library members rise %', D.membersChangePct, 12.2);
  eq('library member share 2024/25', D.memberShare['2024/25'], 25.2);
  eq('library member share 2025/26', D.memberShare['2025/26'], 27.6);
  eq('library loans per member 2024/25', D.loansPerMember['2024/25'], 14.8);
  eq('library loans per member 2025/26', D.loansPerMember['2025/26'], 14.4);
  eq('water households with piped water 2025/26 %', pct(water.piped[4], water.households[4]), 86);
  for (let i = 0; i < 5; i++) eq(`water households add up ${YEARS[i]}`, water.piped[i] + water.communal[i] + water.none[i], water.households[i]);
  return bad;
}
