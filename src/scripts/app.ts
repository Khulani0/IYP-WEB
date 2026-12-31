// The IYP app: registers the service worker (public/sw.js) and offers the install card at a sensible moment.
// Everything it remembers stays in this browser, under keys that start with "iyp-app-v1". Nothing is sent anywhere.
// If the browser blocks storage the card is never shown by itself (it cannot remember "Not now"); the Contents menu still offers it.
//
// The card appears by itself only when ALL of these are true:
//   - the browser can install the app (Chrome, Edge, Samsung Internet) or it is Safari, Chrome or Edge on an iPhone or iPad (two-step guide);
//   - the app is not installed yet, and "Not now" was not chosen in the last 30 days;
//   - it has not been shown already in this visit, and at least 20 seconds of the visit have passed;
//   - the reader has shown real interest: reached the end of a story (on a story page, the end of that story), or comes back
//     on a second day, or has finished the first lesson of the free course;
//   - she is not typing and the Contents menu is closed. On a phone it sits above the bottom bar, never over the text.
// The Contents menu item "Install the app" opens the same card on request, at any time, unless the app is installed or cannot be.

const PREFIX = 'iyp-app-v1';
const FIRST_WAIT = 20_000;          // never in the first 20 seconds of a visit
const SNOOZE = 30 * 864e5;          // "Not now" hides the card for 30 days
const VISIT_GAP = 30 * 60_000;      // a pause longer than this starts a new visit
const GIVE_UP = 15 * 60_000;        // stop looking for the right moment after this long on one page

interface InstallEvent extends Event { prompt(): Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>; }
type Saved = { days?: number; last?: string; until?: number; done?: 1 };   // localStorage: lasts
type Visit = { t: number; seen: number; shown?: 1; read?: 1 };              // sessionStorage: this visit only

// ---------- The service worker ----------
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  const first = !navigator.serviceWorker.controller;
  const start = () => navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' })
    // A reader who comes back gets any new version of the site's files on this load. The new worker takes over by itself.
    .then((reg) => { if (!first) reg.update().catch(() => {}); })
    .catch(() => {});
  if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
  // The very first visit: this page loaded before the worker was in charge, so ask it to keep the page too, and the pictures on it.
  if (first) navigator.serviceWorker.ready.then((reg) => {
    const pictures = performance.getEntriesByType('resource')
      .filter((r) => (r as PerformanceResourceTiming).initiatorType === 'img' && new URL(r.name).origin === location.origin)
      .map((r) => new URL(r.name).pathname);
    reg.active?.postMessage({ type: 'save', url: location.href, pictures });
  }).catch(() => {});
}

// ---------- Where are we? ----------
const ua = navigator.userAgent;
const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
// Safari, Chrome and Edge on iPhone and iPad can all add a site to the Home Screen from the Share sheet, so all three get the two steps.
// Only the first step differs, because each has its Share button in a different place. Firefox and the rest show nothing.
const iosOther = /FxiOS|OPiOS|OPT\/|GSA\/|DuckDuckGo|YaBrowser/.test(ua);
const iosBrowser = !ios || iosOther ? null : /EdgiOS/.test(ua) ? 'edge' : /CriOS/.test(ua) ? 'chrome' : /Safari\//.test(ua) ? 'safari' : null;
const iosGuide = iosBrowser !== null;
const insideApp = () => ['standalone', 'fullscreen', 'minimal-ui', 'window-controls-overlay'].some((m) => matchMedia(`(display-mode: ${m})`).matches)
  || (navigator as Navigator & { standalone?: boolean }).standalone === true;

const card = document.getElementById('app-card') as HTMLElement | null;
const item = document.querySelector<HTMLElement>('[data-install-item]');
if (!card || insideApp()) { if (item) item.hidden = true; }   // already installed: nothing, ever
else init(card);

function init(card: HTMLElement) {
  const $ = <T extends HTMLElement>(sel: string) => card.querySelector<T>(sel)!;
  const installBtn = $<HTMLButtonElement>('[data-app-install]'), laterBtn = $<HTMLButtonElement>('[data-app-later]'), steps = $('[data-app-steps]');
  let deferred: InstallEvent | null = null;
  let stored = false;

  // ----- Memory (all of it in try/catch: storage can be blocked) -----
  const read = (): Saved => { try { return JSON.parse(localStorage.getItem(PREFIX) || '{}') || {}; } catch { return {}; } };
  const write = (m: Saved) => { try { localStorage.setItem(PREFIX, JSON.stringify(m)); return true; } catch { return false; } };
  const readVisit = (): Visit => { try { return JSON.parse(sessionStorage.getItem(`${PREFIX}:visit`) || 'null') || { t: 0, seen: 0 }; } catch { return { t: 0, seen: 0 }; } };
  const writeVisit = (v: Visit) => { try { sessionStorage.setItem(`${PREFIX}:visit`, JSON.stringify(v)); return true; } catch { return false; } };
  const day = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };

  const mem = read();
  const now = Date.now();
  let visit = readVisit();
  if (!visit.t || now - visit.seen > VISIT_GAP) visit = { t: now, seen: now };
  visit.seen = now;
  // A visit on another day than the last one counts as one more visit day.
  let counted = true;
  if (mem.last !== day()) { mem.days = (mem.days ?? 0) + 1; mem.last = day(); counted = write(mem); }
  stored = counted && writeVisit(visit);

  // ----- What the page tells us about the reader's interest -----
  const isStory = !!document.querySelector('[data-article]');
  const onCourse = location.pathname.startsWith('/course/');
  const courseDone = () => { try { const l = JSON.parse(localStorage.getItem('iyp-course-v2') || '{}').lessons ?? {}; return Object.values<any>(l).filter((x) => x && x.done).length; } catch { return 0; } };
  const readBefore = !!visit.read;   // reached the end of a story earlier in this visit
  let endReached = false;            // reached the end of this story
  const end = document.querySelector('[data-article-end]');
  if (isStory && end && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { endReached = true; visit.read = 1; writeVisit(visit); io.disconnect(); }
    });
    io.observe(end);
  }
  // On a story the card waits until the reader has reached the end of that story, so it is never over the text she is reading.
  // Elsewhere a story finished earlier in the visit, a second visit day, or a finished first lesson is enough.
  const interested = () => isStory ? endReached : (readBefore || (mem.days ?? 0) >= 2 || (onCourse && courseDone() >= 1));

  // ----- Showing and hiding -----
  let opener: HTMLElement | null = null;
  const canInstall = () => !!deferred || iosGuide;
  const sync = () => { if (item) item.hidden = !canInstall() || insideApp(); };
  const typing = () => { const a = document.activeElement as HTMLElement | null; return !!a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable); };

  function open(byReader: boolean) {
    const guide = !deferred && iosGuide;
    if (guide && iosBrowser !== 'safari') { const t = steps.querySelector('[data-app-step1]'); if (t) t.innerHTML = iosBrowser === 'edge' ? 'Tap the menu button (<b>three dots</b>), then <b>Share</b>.' : 'Tap the <b>Share</b> button next to the address bar.'; }
    steps.hidden = !guide;
    installBtn.hidden = guide;
    card.hidden = false;
    requestAnimationFrame(() => card.classList.add('is-open'));
    if (!byReader) { visit.shown = 1; writeVisit(visit); return; }
    opener = document.activeElement as HTMLElement | null;
    setTimeout(() => (guide ? laterBtn : installBtn).focus({ preventScroll: true }), 60);
  }
  function close(snooze: boolean) {
    if (snooze) { mem.until = Date.now() + SNOOZE; write(mem); }
    const hadFocus = card.contains(document.activeElement);
    card.classList.remove('is-open');
    const hide = () => { card.hidden = true; };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) hide(); else setTimeout(hide, 260);
    if (hadFocus) (opener && document.contains(opener) ? opener : document.querySelector<HTMLElement>('[data-menu-open]'))?.focus({ preventScroll: true });
    opener = null;
  }

  // ----- Is this the moment? -----
  const eligible = () => stored && !mem.done && !(mem.until && Date.now() < mem.until) && !visit.shown && !insideApp();
  const moment = () => eligible() && canInstall() && Date.now() - visit.t >= FIRST_WAIT && interested() && card.hidden
    && document.visibilityState === 'visible' && !document.body.classList.contains('menu-open') && !typing();
  const started = Date.now();
  const look = () => {
    if (moment()) { open(false); return; }
    if (eligible() && Date.now() - started < GIVE_UP) setTimeout(look, 2500);
  };
  // A browser that cannot install at all (no install event, not Safari, Chrome or Edge on iOS) is never asked: no timers, nothing shown.
  if (iosGuide || 'onbeforeinstallprompt' in window) setTimeout(look, Math.max(0, FIRST_WAIT - (now - visit.t)) + 50);

  // ----- Android, Chrome, Edge, Samsung Internet -----
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e as InstallEvent; sync(); });
  addEventListener('appinstalled', () => {
    deferred = null; mem.done = 1; write(mem); sync();
    if (!card.hidden) close(false);
  });
  installBtn.addEventListener('click', async () => {
    const ev = deferred;
    if (!ev) return;
    deferred = null; sync(); close(false);
    try {
      await ev.prompt();
      const { outcome } = await ev.userChoice;
      if (outcome === 'accepted') { mem.done = 1; write(mem); } else { mem.until = Date.now() + SNOOZE; write(mem); }
    } catch { /* the browser said no: nothing to do */ }
  });

  // ----- Not now, Escape, the Contents menu item -----
  laterBtn.addEventListener('click', () => close(true));
  // The Contents menu covers the page: if it opens while the card is up, the card steps aside (no 30 day wait).
  new MutationObserver(() => { if (document.body.classList.contains('menu-open') && !card.hidden) close(false); })
    .observe(document.body, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !card.hidden && card.classList.contains('is-open')) close(!opener);
  });
  item?.querySelector('button')?.addEventListener('click', () => {
    document.getElementById('menu-close')?.click();   // close the menu first (site.js), then show the card
    setTimeout(() => open(true), 120);
  });
  sync();
}
