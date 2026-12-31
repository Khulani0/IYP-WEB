// The anonymous course counter. A Cloudflare Pages Function at POST /api/course-event.
//
// It accepts {"event": "..."} where the event is one of started, module-1-passed to module-8-passed, or completed, and adds one to
// the count for that event on that day in the D1 database bound as COURSE_DB (table course_events: day, event, count).
//
// What it never stores or reads: no IP address, no user agent, no name, no ID, no cookie, no referrer. It reads only the request
// body. If COURSE_DB is not bound it does nothing and answers 204, so the site never breaks. Setup steps: docs/COURSE-COUNTER.md.
const EVENTS = new Set(['started', ...Array.from({ length: 8 }, (_, i) => `module-${i + 1}-passed`), 'completed']);
const HEADERS = { 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow', 'referrer-policy': 'no-referrer' };
const reply = (status, text) => new Response(text ?? null, { status, headers: HEADERS });

/** The day in South Africa (UTC+2 all year), as 2026-12-30. */
const sastDay = (now = Date.now()) => new Date(now + 2 * 3600 * 1000).toISOString().slice(0, 10);

export async function onRequest({ request, env }) {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { ...HEADERS, allow: 'POST' } });
  try {
    if (!env || !env.COURSE_DB) return reply(204);                     // not set up: do nothing, never break the site
    const origin = request.headers.get('origin');
    if (origin && origin !== new URL(request.url).origin) return reply(403);   // only this site's own pages may count
    const text = await request.text();
    if (text.length > 200) return reply(413);
    let event;
    try { event = JSON.parse(text).event; } catch { return reply(400); }
    if (typeof event !== 'string' || !EVENTS.has(event)) return reply(400);
    await env.COURSE_DB.prepare('INSERT INTO course_events (day, event, count) VALUES (?1, ?2, 1) ON CONFLICT (day, event) DO UPDATE SET count = count + 1')
      .bind(sastDay(), event).run();
    return reply(204);
  } catch {
    return reply(204);                                                  // a database problem must never show the learner an error
  }
}

