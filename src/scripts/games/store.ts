// Everything the games remember lives in this device's localStorage, under keys that start with "iyp-games-v1".
// Nothing is sent anywhere. Every read and write is wrapped in try/catch, so a phone that blocks storage
// (private mode, full storage) still plays: the game just forgets when the page is closed.
const PREFIX = 'iyp-games-v1:';
const memory = new Map<string, string>();

export function load<T>(name: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + name);
    if (raw !== null) return { ...fallback, ...JSON.parse(raw) } as T;
  } catch { /* storage blocked or damaged: fall through */ }
  try {
    const raw = memory.get(name);
    if (raw !== undefined) return { ...fallback, ...JSON.parse(raw) } as T;
  } catch { /* ignore */ }
  return fallback;
}

export function save(name: string, value: unknown): void {
  const text = JSON.stringify(value);
  memory.set(name, text);
  try { localStorage.setItem(PREFIX + name, text); } catch { /* storage blocked or full: the game still works */ }
}

/** Today's date in South Africa as YYYY-MM-DD. South Africa has no daylight saving, so this is always UTC plus two hours. */
export function dayKey(now: number = Date.now()): string {
  return new Date(now + 2 * 3600 * 1000).toISOString().slice(0, 10);
}

/** Whole days since 2026-01-01 for a day key. */
export function dayNumber(key: string): number {
  return Math.round((Date.parse(key + 'T00:00:00Z') - Date.parse('2026-01-01T00:00:00Z')) / 86400000);
}

export function addDays(key: string, n: number): string {
  return new Date(Date.parse(key + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
}

/** The streak shown to the player: still alive only if they last won today or yesterday. */
export interface Streak { current: number; best: number; last: string }
export function liveStreak(s: Streak, today: string): number {
  return s.last === today || s.last === addDays(today, -1) ? s.current : 0;
}
/** Record a win on `today`: it extends the streak if the last win was yesterday, starts at 1 otherwise. A day already counted does nothing. */
export function recordWin(s: Streak, today: string): Streak {
  if (s.last === today) return s;
  const current = s.last === addDays(today, -1) ? s.current + 1 : 1;
  return { current, best: Math.max(s.best, current), last: today };
}
/** Record a loss: the streak ends. */
export function recordLoss(s: Streak, today: string): Streak {
  void today;
  return { current: 0, best: s.best, last: s.last };
}
