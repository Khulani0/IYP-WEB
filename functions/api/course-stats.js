// The private course statistics page. A Cloudflare Pages Function at GET /api/course-stats.
//
// It is protected by HTTP Basic auth: any user name, and the password in the environment variable STATS_PASSWORD. If STATS_PASSWORD is
// not set the page stays shut (it never opens without a password). It shows, for each event, the total and the last 30 days, and the
// counts day by day. It is never indexed: noindex headers and tags, and it is not in the sitemap. Setup steps: docs/COURSE-COUNTER.md.
const EVENTS = ['started', ...Array.from({ length: 8 }, (_, i) => `module-${i + 1}-passed`), 'completed'];
const LABEL = (e) => (e === 'started' ? 'Started' : e === 'completed' ? 'Completed (passed the final exam)' : `Passed Module ${e.split('-')[1]} test`);
const HEAD = {
  'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow, noarchive', 'referrer-policy': 'no-referrer', 'x-content-type-options': 'nosniff',
  'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  'content-type': 'text/html; charset=utf-8',
};
const page = (status, title, body, extra = {}) => new Response(
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>${title}</title>
<style>body{font:16px/1.5 system-ui,sans-serif;color:#12161c;margin:0;padding:24px;max-width:60rem}h1{font-size:1.5rem;color:#0e2240}h2{font-size:1.1rem;color:#0e2240;margin-top:2rem}table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}th,td{border:1px solid #b9c2d3;padding:6px 10px;text-align:right}th:first-child,td:first-child{text-align:left}th{background:#eef2f9}.s{overflow-x:auto}.n{color:#4f5563;font-size:.9rem}</style></head><body>${body}</body></html>`,
  { status, headers: { ...HEAD, ...extra } });

/** Compares two strings without stopping at the first difference. */
async function same(a, b) {
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([crypto.subtle.digest('SHA-256', enc.encode(a)), crypto.subtle.digest('SHA-256', enc.encode(b))]);
  const u = new Uint8Array(x), v = new Uint8Array(y);
  let d = 0;
  for (let i = 0; i < u.length; i++) d |= u[i] ^ v[i];
  return d === 0;
}
async function allowed(request, password) {
  const h = request.headers.get('authorization') || '';
  if (!h.startsWith('Basic ')) return false;
  let given = '';
  try { given = new TextDecoder().decode(Uint8Array.from(atob(h.slice(6)), (c) => c.charCodeAt(0))); } catch { return false; }
  const i = given.indexOf(':');
  return same(i < 0 ? given : given.slice(i + 1), password);
}
const sastDay = (now = Date.now()) => new Date(now + 2 * 3600 * 1000).toISOString().slice(0, 10);
const addDays = (iso, n) => new Date(Date.parse(iso + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);

export async function onRequest({ request, env }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return page(405, 'Not allowed', '<p>Not allowed.</p>', { allow: 'GET, HEAD' });
  if (!env || !env.STATS_PASSWORD) return page(503, 'Not switched on', '<h1>Not switched on</h1><p>The statistics page is shut because no password has been set. Add STATS_PASSWORD as an environment variable and redeploy (see docs/COURSE-COUNTER.md).</p>');
  if (!(await allowed(request, env.STATS_PASSWORD))) return page(401, 'Sign in', '<h1>Sign in</h1><p>This page needs the password.</p>', { 'www-authenticate': 'Basic realm="IYP course counter", charset="UTF-8"' });
  if (!env.COURSE_DB) return page(200, 'Course counter', '<h1>Course counter</h1><p>The database is not connected yet. Bind a D1 database as COURSE_DB (see docs/COURSE-COUNTER.md), then redeploy.</p>');

  const today = sastDay(), from = addDays(today, -29);
  let totals = {}, recent = {}, days = {};
  try {
    for (const r of (await env.COURSE_DB.prepare('SELECT event, SUM(count) AS n FROM course_events GROUP BY event').all()).results || []) totals[r.event] = r.n;
    for (const r of (await env.COURSE_DB.prepare('SELECT day, event, count FROM course_events WHERE day >= ?1 AND day <= ?2').bind(from, today).all()).results || []) {
      recent[r.event] = (recent[r.event] || 0) + r.count;
      (days[r.day] ||= {})[r.event] = r.count;
    }
  } catch {
    return page(500, 'Course counter', '<h1>Course counter</h1><p>The database could not be read. Check that the table course_events exists (see docs/COURSE-COUNTER.md).</p>');
  }
  const n = (v) => (v ? String(v) : '0');
  const rows = EVENTS.map((e) => `<tr><td>${LABEL(e)}</td><td>${n(totals[e])}</td><td>${n(recent[e])}</td></tr>`).join('');
  const dayRows = Array.from({ length: 30 }, (_, i) => addDays(today, -i)).map((d) => `<tr><td>${d}</td>${EVENTS.map((e) => `<td>${n(days[d]?.[e])}</td>`).join('')}</tr>`).join('');
  const heads = EVENTS.map((e) => `<th scope="col">${e === 'started' ? 'Started' : e === 'completed' ? 'Completed' : 'M' + e.split('-')[1]}</th>`).join('');
  return page(200, 'Course counter',
    `<h1>Course counter</h1><p class="n">Anonymous counts only: the event and the day (South African time). No names, no devices, no places. Today is ${today}.</p>
<h2>Totals and the last 30 days</h2><div class="s"><table><thead><tr><th scope="col">Event</th><th scope="col">All time</th><th scope="col">Last 30 days</th></tr></thead><tbody>${rows}</tbody></table></div>
<h2>Day by day, last 30 days</h2><div class="s"><table><thead><tr><th scope="col">Day</th>${heads}</tr></thead><tbody>${dayRows}</tbody></table></div>
<p class="n">M1 to M8 mean "passed the Module test". Each device counts once per event, so one learner is one count, unless they clear their browser data and start again.</p>`);
}
