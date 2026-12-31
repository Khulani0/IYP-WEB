// SEO and link check, run by npm run build after the site is built (also: npm run check:links).
// 1. Cleans the sitemap: leaves out every page marked noindex, and adds <lastmod> from each story's dateModified
//    (home and section pages take the newest date of the stories they list).
// 2. Fails the build, in plain English, on: a broken internal link or image, a redirect to a page that does not exist,
//    a missing canonical, a page without exactly one h1, an image without an alt attribute, a noindex page in the
//    sitemap, a page that no other page links to, a title over 60 characters, a description outside 110 to 155
//    characters, or a title or description used on two pages.
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const SITE = 'https://www.independentyouthpress.org.za';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(DIST).filter((f) => f.endsWith('.html'));
const urlOf = (f) => '/' + relative(DIST, f).replace(/index\.html$/, '').replace(/\\/g, '/');
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attr = (tag, name) => { const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i')); return m ? decode(m[2] ?? m[3]) : undefined; };

const pages = new Map();
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  const url = urlOf(f);
  pages.set(url, {
    f, html, url,
    noindex: /<meta name="robots" content="noindex/i.test(html),
    title: decode((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] ?? '').trim(),
    desc: attr((html.match(/<meta name="description"[^>]*>/i) || [''])[0], 'content'),
    canonical: attr((html.match(/<link rel="canonical"[^>]*>/i) || [''])[0], 'href'),
    modified: attr((html.match(/<meta property="article:modified_time"[^>]*>/i) || [''])[0], 'content'),
    h1: (html.match(/<h1[\s>]/gi) || []).length,
  });
}
const exists = (path) => {
  const clean = decodeURIComponent(path.split('#')[0].split('?')[0]);
  if (!clean || clean === '/') return existsSync(join(DIST, 'index.html'));
  const p = join(DIST, clean);
  return existsSync(p) && statSync(p).isFile() || existsSync(join(p, 'index.html'));
};

// 1. Sitemap: keep indexable pages only, add lastmod.
const smFiles = readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f));
const removed = [];
for (const sf of smFiles) {
  let xml = readFileSync(join(DIST, sf), 'utf8');
  xml = xml.replace(/<url>\s*<loc>([^<]+)<\/loc>[\s\S]*?<\/url>/g, (block, loc) => {
    const page = pages.get(loc.replace(SITE, ''));
    if (!page || page.noindex) { removed.push(loc.replace(SITE, '')); return ''; }
    let mod = page.modified;
    if (!mod) {
      const listed = [...page.html.matchAll(/href="(\/articles\/[^"#]+\/)"/g)].map((m) => pages.get(m[1])?.modified).filter(Boolean).sort();
      mod = listed.at(-1);
    }
    return mod ? `<url><loc>${loc}</loc><lastmod>${mod}</lastmod></url>` : `<url><loc>${loc}</loc></url>`;
  });
  writeFileSync(join(DIST, sf), xml);
}
const inSitemap = new Set(smFiles.flatMap((sf) => [...readFileSync(join(DIST, sf), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, ''))));

// 2. Checks.
const problems = [];
const say = (url, what) => problems.push(`${url}: ${what}`);
const linkedFrom = new Map();
for (const p of pages.values()) {
  const body = p.html.replace(/<script[\s\S]*?<\/script>/gi, '');
  for (const m of body.matchAll(/<a\s[^>]*>/gi)) {
    const href = attr(m[0], 'href');
    if (!href || !href.startsWith('/') || href.startsWith('//')) continue;
    if (!exists(href)) say(p.url, `links to ${href}, which does not exist.`);
    const target = href.split('#')[0].split('?')[0];
    if (target !== p.url) linkedFrom.set(target, (linkedFrom.get(target) ?? 0) + 1);
  }
  for (const m of body.matchAll(/<(img|source)\s[^>]*>/gi)) {
    const src = attr(m[0], 'src');
    const set = (attr(m[0], 'srcset') ?? '').split(',').map((x) => x.trim().split(/\s+/)[0]).filter(Boolean);
    for (const s of [src, ...set]) if (s && s.startsWith('/') && !s.startsWith('//') && !exists(s)) say(p.url, `uses the image ${s}, which does not exist.`);
    if (m[1].toLowerCase() === 'img' && !/\salt(\s|=|>|\/)/i.test(m[0])) say(p.url, `an image has no alt attribute (${(src ?? '').slice(0, 60)}).`);
  }
  if (p.url === '/404.html' || p.url === '/404/') continue;
  if (!p.canonical) say(p.url, 'has no canonical link.');
  if (p.h1 !== 1) say(p.url, `has ${p.h1} h1 headings. Every page needs exactly one.`);
  if (p.noindex && inSitemap.has(p.url)) say(p.url, 'is marked noindex but is in the sitemap.');
}
for (const p of pages.values()) {
  // Noindex pages (empty sections, the /layouts/ samples, search) may stand alone; every indexable page must be linked.
  if (p.url.startsWith('/404') || p.url === '/' || p.noindex) continue;
  if (!linkedFrom.get(p.url)) say(p.url, 'is not linked from any other page.');
}
const index = [...pages.values()].filter((p) => !p.noindex && !p.url.startsWith('/404'));
const seenT = new Map(), seenD = new Map();
for (const p of index) {
  if (p.title.length > 60) say(p.url, `the page title is ${p.title.length} characters ("${p.title}"). Keep it to 60: set a shorter "Search title" in the CMS.`);
  if (!p.desc) say(p.url, 'has no meta description.');
  else if (p.desc.length < 110 || p.desc.length > 155) say(p.url, `the description is ${p.desc.length} characters. Make it 110 to 155: set "Search description" in the CMS. ("${p.desc}")`);
  if (seenT.has(p.title)) say(p.url, `has the same title as ${seenT.get(p.title)}.`); else seenT.set(p.title, p.url);
  if (p.desc && seenD.has(p.desc)) say(p.url, `has the same description as ${seenD.get(p.desc)}.`); else if (p.desc) seenD.set(p.desc, p.url);
}
// Redirects: every target must exist.
for (const [i, line] of readFileSync('public/_redirects', 'utf8').split('\n').entries()) {
  const t = line.trim(); if (!t || t.startsWith('#')) continue;
  const to = t.split(/\s+/)[1];
  if (to && to.startsWith('/') && !exists(to)) say('public/_redirects', `line ${i + 1} redirects to ${to}, which does not exist.`);
}

if (problems.length) {
  console.error(`\nThe website was built, but it is not ready: please fix ${problems.length === 1 ? 'this' : `these ${problems.length} things`}:\n`);
  for (const p of problems) console.error('  - ' + p);
  console.error('');
  process.exit(1);
}
console.log(`SEO and link check passed: ${pages.size} pages, ${inSitemap.size} in the sitemap${removed.length ? ` (${removed.length} noindex pages left out)` : ''}.`);
