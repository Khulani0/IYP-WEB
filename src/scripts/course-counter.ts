// The anonymous course counter. When a learner starts the course, passes a module test or passes the final exam, the site adds
// one to a daily count for that event (see functions/api/course-event.js and docs/COURSE-COUNTER.md).
//
// What is sent: {"event":"module-3-passed"} and nothing else. No name, no answers, no ID, no cookie. The server keeps only the
// event and the day. Each event is sent once per device: a flag in this device's saved course state ("sent") remembers it.
// The flag is cleared again if the request fails, so an event that could not be sent (offline, blocked) is tried again on a later
// page. Every failure is ignored: the course never shows an error because of the counter.
import { getState, update, storageOk } from './course-store';
import { liveModules, testPassed } from './course-core';

const URL_ = '/api/course-event';
let busy = false;

/** The events this device has earned so far, worked out from its saved progress. */
export function earned(): string[] {
  const s = getState();
  const out: string[] = [];
  if (Object.values(s.lessons).some((l) => l.done)) out.push('started');
  for (const m of liveModules) if (testPassed(s, m.n)) out.push(`module-${m.n}-passed`);
  if (s.tests['final']?.passed) out.push('completed');
  return out;
}

export async function sendPending(): Promise<void> {
  if (busy || !storageOk() || typeof fetch !== 'function') return; // with no storage there is no flag, so nothing would stop a repeat
  busy = true;
  try {
    for (const ev of earned()) {
      if (getState().sent?.[ev]) continue;
      // The flag goes on before the request, and "keepalive" lets the request finish even if she moves to another page at once,
      // so an event is not counted twice. If the request fails, the flag comes off again and a later page tries once more.
      update((x) => { (x.sent ??= {})[ev] = true; });
      try {
        const res = await fetch(URL_, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ event: ev }), credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer', keepalive: true });
        if (!res.ok) { if (res.status >= 500) update((x) => { delete x.sent?.[ev]; }); break; } // a server fault is tried again later; a 4xx (no counter here) is not
      } catch { update((x) => { delete x.sent?.[ev]; }); break; /* offline or blocked: ignore */ }
    }
  } finally { busy = false; }
}
