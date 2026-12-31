// Everything the course remembers lives in this device's localStorage under "iyp-course-v2".
// Every read and write is in try/catch: if the browser blocks storage the course still works, it just forgets.
// Nothing is sent anywhere. The old "iyp-course-v1" data is removed once.
export const KEY = 'iyp-course-v2';

export interface CourseState {
  v: 2;
  /** lesson id (for example "m1-what-journalism-is-for") -> which check questions were answered correctly, and whether the lesson is done */
  lessons: Record<string, { checks: Record<string, true>; done?: boolean }>;
  /** module number as text ("1") -> its test result */
  tests: Record<string, { passed: boolean; best: number; attempts: number; last?: number; passedAt?: number }>;
  /** exercise id -> that exercise's saved state (each exercise type decides its own shape) */
  ex: Record<string, any>;
  /** note id -> text typed by the learner */
  notes: Record<string, string>;
  /** the last course page opened, for "Continue where you stopped" */
  last?: string;
  /** the capstone article and its research record (see src/scripts/course-capstone.ts). Never leaves this device. */
  capstone?: Capstone;
  /** the name she typed for the certificate. Never leaves this device. */
  cert?: { name: string };
  /** anonymous counter events already sent (see src/scripts/course-counter.ts): event name -> true */
  sent?: Record<string, true>;
}
export interface Source { org: string; title: string; date: string; link: string }
export interface Capstone {
  band?: string;                 // grade band id from CAPSTONE.bands
  pick?: string;                 // 'own' or the id of a practice question
  category?: string;
  question: string;
  finding: string;
  sources: Source[];
  numbers: string;               // how she checked numbers
  limits: string;                // what the evidence cannot show
  help: string;                  // help received
  headline: string;
  article: string;
  sourceList: string;
  rate: Record<string, number>;  // judging criterion id -> her own mark, 0 up to that criterion's marks (total 100)
  check: Record<string, true>;   // "Are you sure?" item id -> ticked
  done?: boolean;                // set once, the first time everything was in place
}
const fresh = (): CourseState => ({ v: 2, lessons: {}, tests: {}, ex: {}, notes: {} });

let memory: CourseState | null = null;
let ok: boolean | null = null;
let cleaned = false;

export function storageOk(): boolean {
  if (ok !== null) return ok;
  try { const k = KEY + '-probe'; localStorage.setItem(k, '1'); localStorage.removeItem(k); ok = true; } catch { ok = false; }
  return ok;
}

export function getState(): CourseState {
  if (!cleaned) { cleaned = true; try { localStorage.removeItem('iyp-course-v1'); } catch { /* storage blocked */ } }
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const s = JSON.parse(raw); if (s && s.v === 2) return { ...fresh(), ...s }; }
  } catch { /* damaged or blocked: fall through */ }
  return memory ?? (memory = fresh());
}

/** Load, change, save. `fn` edits the state it is given. */
export function update(fn: (s: CourseState) => void): CourseState {
  const s = getState();
  fn(s);
  memory = s;
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* blocked or full: the page still works until it is closed */ }
  return s;
}

export function clearAll(): void {
  memory = fresh();
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}
