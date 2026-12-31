/* IYP service worker. Small, hand-written, no libraries.

   What it does
   1. Pages: network first, so a reader online always gets the newest page (a new story shows on the next visit).
      Each page that loads is kept. With no connection, or no answer for 6 seconds, the kept copy opens instead.
      A page that was never opened shows /offline/, which lists what is saved on this device.
   2. The free course: opening any course page saves every lesson, test, module page, the glossary and the Practice Pack (read from the links on /course/), so the whole course works offline. It also keeps the scripts and styles those pages need (read from each page and from the files they import), so exercises, tests, the capstone and the certificate work offline even on pages never opened online.
   3. CSS, JavaScript and fonts: cache first. Their file names change when the file changes, so a kept copy is never stale.
   4. Pictures: kept as they are seen, newest 60 only. A kept picture shows at once and is refreshed in the background.
      The logo and app icons are kept when the worker is installed. On the very first visit the page's own pictures loaded
      before this worker was in charge, so the page lists them and the worker keeps them too.
   5. A new version takes over on the next page load, with no message to the reader. Caches of old versions are deleted.

   What it never does
   It never touches /admin or other CMS addresses, and never anything from another website. There is no push, no
   background sync and no tracking. It keeps files on this device only and sends nothing anywhere.

   scripts/postbuild.mjs replaces __BUILD__ with a short code made from the files that keep their name between builds
   (scripts, icons, logos, manifest). A deploy that only adds or edits stories leaves this file unchanged, so readers
   are not asked to update anything. */

const BUILD = '__BUILD__';
const STATIC = `iyp-static-${BUILD}`; // files whose names stay the same (site.js, icons, logos, manifest, the offline page): new for every build
const ASSETS = 'iyp-assets-v1';       // CSS, JS and fonts with a code in the name: kept across builds so saved pages still look right offline
const PAGES = 'iyp-pages-v1';         // stories and other pages a reader opened (at most PAGES_MAX)
const COURSE = 'iyp-course-v2';       // the free course and the Practice Pack (v1 was the old six-module course: deleted on activate)
const IMAGES = 'iyp-images-v1';       // pictures (at most IMAGES_MAX)
const PAGES_MAX = 80;
const IMAGES_MAX = 60;
const ASSET_FILES_MAX = 60;           // old CSS and JS files kept for saved pages. Fonts are never counted: there are only a few.
const WAIT_MS = 6000;                 // how long a saved page waits for the network before it is shown instead

const NEVER = /^\/(admin|api|cdn-cgi|cms|_cms)(\/|$)/;      // never touched
const NOT_SAVED = /^\/(search|layouts|offline)(\/|$)/;      // pages that are no use offline
const isCourse = (path) => path.startsWith('/course/');
const isHtml = (res) => (res.headers.get('content-type') || '').includes('text/html');
const isStaticFile = (p) => /^\/(scripts|icons)\//.test(p) || /^\/brand\/[^/]+\.svg$/.test(p) || /^\/(favicon|apple-touch-icon|site\.webmanifest|icon-192|logo-512)/.test(p);
const key = (url) => { const u = new URL(url); return u.origin + u.pathname; }; // saved without ?query or #hash

self.addEventListener('install', (e) => {
  e.waitUntil(precache().catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const current = [STATIC, ASSETS, PAGES, COURSE, IMAGES];
    for (const name of await caches.keys()) if (name.startsWith('iyp-') && !current.includes(name)) await caches.delete(name); // includes iyp-course-v1
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url), p = url.pathname;
  if (req.method !== 'GET' || url.origin !== self.location.origin || NEVER.test(p) || req.headers.has('range')) return;
  if (req.mode === 'navigate') e.respondWith(page(e));
  else if (p.startsWith('/_astro/') && /\.(css|js|woff2)$/.test(p)) e.respondWith(cacheFirst(e, ASSETS));
  else if (isStaticFile(p)) e.respondWith(cacheFirst(e, STATIC));
  else if (req.destination === 'image') e.respondWith(picture(e));
});

// A page asks for the page it is showing to be saved, with the pictures on it (the very first visit, before this worker was in charge).
self.addEventListener('message', (e) => {
  const d = e.data;
  if (!d || d.type !== 'save' || typeof d.url !== 'string') return;
  const u = new URL(d.url, self.location.origin);
  if (u.origin !== self.location.origin || NEVER.test(u.pathname)) return;
  e.waitUntil(Promise.all([
    fetch(u.href).then((res) => (res.ok && !res.redirected && isHtml(res) ? remember(u.href, res) : 0)).catch(() => {}),
    keepPictures(d.pictures).catch(() => {}),
  ]));
});

// The pictures the first page already showed. Same site only, pictures only, at most a dozen. The files that live in the
// static cache (logo, icons) are saved at install, so they are skipped here.
async function keepPictures(list) {
  if (!Array.isArray(list)) return;
  const cache = await caches.open(IMAGES);
  for (const item of list.slice(0, 12)) {
    try {
      const u = new URL(String(item), self.location.origin);
      if (u.origin !== self.location.origin || NEVER.test(u.pathname) || isStaticFile(u.pathname) || !/\.(avif|webp|jpe?g|png|gif|svg)$/i.test(u.pathname)) continue;
      const res = await fetch(u.href);
      if (res.status === 200 && res.type === 'basic' && (res.headers.get('content-type') || '').startsWith('image/')) await cache.put(u.href, res);
    } catch { /* kept later, when a page shows it */ }
  }
  await trim(IMAGES, IMAGES_MAX);
}

// ---------- Pages: network first ----------
async function page(e) {
  const url = e.request.url;
  const asked = fetch(e.request); // the request goes out at once; looking for a saved copy happens while it travels
  asked.catch(() => {});
  const saved = await savedCopy(url);
  let after = Promise.resolve();
  const net = asked.then((res) => {
    // A redirected response is never kept: a browser will not accept one as the answer to a page request.
    if (res.ok && res.type === 'basic' && !res.redirected && isHtml(res)) { const copy = res.clone(); after = after.then(() => remember(url, copy)); }
    return res.status >= 500 && saved ? saved : res;
  });
  e.waitUntil(net.then(() => after, () => {}));
  if (!saved) return net.catch(offlinePage);
  const late = new Promise((done) => setTimeout(() => done(saved), WAIT_MS));
  return Promise.race([net, late]).catch(() => saved);
}

async function savedCopy(url) {
  const cache = await caches.open(isCourse(new URL(url).pathname) ? COURSE : PAGES);
  return cache.match(key(url), { ignoreVary: true });
}

async function remember(url, res) {
  const path = new URL(url).pathname;
  if (NOT_SAVED.test(path)) return;
  if (isCourse(path)) {
    await (await caches.open(COURSE)).put(key(url), res);
    await saveCourse();
  } else {
    await (await caches.open(PAGES)).put(key(url), res);
    await trim(PAGES, PAGES_MAX);
    if (!(await (await caches.open(STATIC)).match('/offline/'))) await precache().catch(() => {});
  }
}

async function offlinePage() {
  return (await (await caches.open(STATIC)).match('/offline/', { ignoreVary: true })) || new Response(
    '<!doctype html><html lang="en-ZA"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>You are offline</title>' +
    '<body style="font:18px/1.5 Georgia,serif;max-width:32rem;margin:12vh auto;padding:0 1rem;color:#12161c"><h1>You are offline</h1>' +
    '<p>This page is not saved on this device. Please try again when you have a connection.</p></body></html>',
    { headers: { 'content-type': 'text/html; charset=utf-8' } });
}

// ---------- The free course: save every page once the course is opened ----------
async function saveCourse() {
  const mark = new Request('/__course-checked__');
  const statics = await caches.open(STATIC);
  const last = await statics.match(mark);
  if (last && Date.now() - Number(await last.text()) < 864e5) return; // looked at it in the last day
  const home = await fetch('/course/', { cache: 'reload' });
  if (!home.ok || !isHtml(home)) return;
  const course = await caches.open(COURSE);
  const homeHtml = await home.clone().text();
  const links = [...homeHtml.matchAll(/href="(\/course\/[^"#?]*)"/g)].map((m) => m[1]);
  await course.put(key(new URL('/course/', self.location.origin)), home);
  const todo = [];
  for (const path of new Set(links)) if (!(await course.match(path, { ignoreVary: true }))) todo.push(path);
  let failed = false;
  const files = new Set(assetsIn(homeHtml));
  await Promise.all(Array.from({ length: 4 }, async () => { // four at a time, kind to a slow connection
    for (let path; (path = todo.shift()); ) {
      try { const res = await fetch(path); if (res.ok && isHtml(res)) { assetsIn(await res.clone().text()).forEach((f) => files.add(f)); await course.put(path, res); } else failed = true; } catch { failed = true; }
    }
  }));
  await saveAssets(files);
  if (!failed) await statics.put(mark, new Response(String(Date.now())));
}

// The scripts and styles a saved page needs. A lesson, test, capstone, exam or certificate page that was never opened online has not
// loaded its own script yet, so the worker reads each page for its /_astro/ files (and the files those scripts import) and keeps them.
const assetsIn = (html) => [...html.matchAll(/\/_astro\/[A-Za-z0-9_.\-]+\.(?:js|css)/g)].map((m) => m[0]);
async function saveAssets(files) {
  const cache = await caches.open(ASSETS);
  const queue = [...files], seen = new Set();
  for (let f; (f = queue.shift()); ) {
    if (seen.has(f) || seen.size > 120) continue;
    seen.add(f);
    try {
      let res = await cache.match(f, { ignoreVary: true });
      if (!res) { res = await fetch(f); if (!res.ok) continue; await cache.put(f, res.clone()); }
      if (f.endsWith('.js')) for (const m of (await res.clone().text()).matchAll(/["']\.\/([A-Za-z0-9_.\-]+\.js)["']/g)) queue.push('/_astro/' + m[1]);
    } catch { /* one missing file is not worth stopping for */ }
  }
}

// ---------- Files and pictures ----------
async function cacheFirst(e, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(e.request, { ignoreVary: true });
  if (hit) return hit;
  const res = await fetch(e.request);
  if (res.status === 200 && res.type === 'basic') e.waitUntil(cache.put(e.request, res.clone()).then(() => (name === ASSETS ? trim(ASSETS, ASSET_FILES_MAX, /\.(css|js)$/) : 0)));
  return res;
}

async function picture(e) {
  const cache = await caches.open(IMAGES);
  const hit = await cache.match(e.request, { ignoreVary: true });
  // A picture under /_astro/ has a code in its name, so a kept one can never be out of date: no refresh needed.
  if (hit && new URL(e.request.url).pathname.startsWith('/_astro/')) return hit;
  const fresh = fetch(e.request).then(async (res) => {
    if (res.status === 200 && res.type === 'basic') { await cache.put(e.request, res.clone()); await trim(IMAGES, IMAGES_MAX); }
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  return hit || fresh;
}

// Keep the newest `max`. A cache lists its entries oldest first, and saving a page again moves it to the end.
async function trim(name, max, only) {
  const cache = await caches.open(name);
  const all = (await cache.keys()).filter((r) => !only || only.test(new URL(r.url).pathname));
  for (const r of all.slice(0, Math.max(0, all.length - max))) await cache.delete(r);
}

// ---------- Install: the offline page and the files it needs ----------
async function precache() {
  const res = await fetch('/offline/', { cache: 'reload' });
  if (!res.ok) throw new Error('offline page');
  const html = await res.clone().text();
  await (await caches.open(STATIC)).put('/offline/', res);
  const files = new Set([...html.matchAll(/(?:href|src)="(\/[^"#?]+\.(?:css|js|woff2|webmanifest|svg|png))"/g)].map((m) => m[1]));
  await Promise.all([...files].map(async (f) => {
    try {
      const r = await fetch(f);
      if (r.ok) await (await caches.open(f.startsWith('/_astro/') ? ASSETS : STATIC)).put(f, r);
    } catch { /* kept later, when the page needs it */ }
  }));
}
