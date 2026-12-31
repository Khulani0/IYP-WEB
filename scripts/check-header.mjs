// Header overlap check. Run by hand (not part of the build). Playwright is NOT a dependency of this project: install it in /tmp
// (see docs/HEADER-CHECK.md) and point PW_DIR at that folder, for example:
//
//   PW_DIR=/tmp/pw node scripts/check-header.mjs --base http://localhost:4600 --browsers chromium
//
// For every browser x window width x zoom x page it opens the page, waits for the fonts, and checks the header at the top of the
// page, after scrolling 900 px (while the compact bar slides in, and once it has settled), and while scrolling slowly back up:
//   1. no two boxes in the masthead, the compact bar, the phone strip or the phone bottom bar intersect;
//   2. no link or button text wraps onto a second line (the section links in the masthead may sit on two rows, but each word stays whole);
//   3. nothing in the header is clipped by its own box or runs off the side of the window;
//   4. the compact bar carries no section links and the thin line above the masthead is gone.
// It prints a table and exits with 1 if there is any problem. Options:
//   --base URL         the site (default http://localhost:4600; serve dist with the real headers, see docs/HEADER-CHECK.md)
//   --browsers a,b     chromium, firefox, webkit (default all three)
//   --widths a,b       window widths in px (default 320,360,390,430,768,1000,1100,1180,1280,1366,1440,1600,1920,2560)
//   --zooms a,b        browser zoom in percent (default 100,125,150). Each zoom above 100 is run twice: as real browser zoom
//                      (a narrower CSS window with a larger device scale factor) and as CSS zoom on the page.
//   --pages a,b        paths (default: home, a section, an article, the course, the games hub, a game)
//   --selftest         break the header on purpose after each page loads (the old section links back in the bar, buttons pulled over the
//                      wordmark): the run must then FAIL, which proves the check can see an overlap
//   --shots DIR        save a picture of the top of every home-page run (and of every failing run) in DIR
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > -1 ? process.argv[i + 1] : d; };
const BASE = arg('base', 'http://localhost:4600').replace(/\/$/, '');
const BROWSERS = arg('browsers', 'chromium,firefox,webkit').split(',');
const WIDTHS = arg('widths', '320,360,390,430,768,1000,1100,1180,1280,1366,1440,1600,1920,2560').split(',').map(Number);
const ZOOMS = arg('zooms', '100,125,150').split(',').map(Number);
const PAGES = arg('pages', '/,/section/environment/,/articles/building-portfolios-not-just-passing-grades/,/course/,/games/,/games/fivefold/').split(',');
const SHOTS = arg('shots', '');
const SELFTEST = process.argv.includes('--selftest');
const PW = process.env.PW_DIR || '/tmp/pw';
const pw = createRequire(path.join(PW, 'package.json'))('playwright');
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

// Runs inside the page. Returns a list of problem strings for the header as it is drawn right now.
function inPage() {
  const problems = [];
  const vw = document.documentElement.clientWidth;
  const z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
  const shown = (el) => { const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0; };
  const name = (el) => (el.getAttribute('aria-label') || el.textContent || el.getAttribute('alt') || el.className || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 28);
  const groups = {
    masthead: ['.mast .plate-side > *', '.mast .plate-mark', '.mast .plate-tag', '.mast .mast-nav a', '.mast .strip'],
    bar: ['.bar .bar-mark img', '.bar .bar-r > *'],
    thumb: ['.thumb > *'],
    strip: ['.strip .strip-list li a'],
  };
  const textual = ['.mast .plate-side > *', '.mast .mast-nav a', '.bar .bar-r > *', '.thumb > *', '.strip .strip-list li a'];
  const bar = document.getElementById('bar');
  for (const [g, sels] of Object.entries(groups)) {
    if (g === 'bar' && !(bar && bar.classList.contains('show'))) continue;
    const els = [];
    for (const s of sels) for (const el of document.querySelectorAll(s)) if (shown(el)) els.push(el);
    for (let i = 0; i < els.length; i++) for (let j = i + 1; j < els.length; j++) {
      const a = els[i].getBoundingClientRect(), b = els[j].getBoundingClientRect();
      const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (w > 1 && h > 1 && !els[i].contains(els[j]) && !els[j].contains(els[i])) problems.push(`overlap in ${g}: "${name(els[i])}" and "${name(els[j])}" (${Math.round(w)}x${Math.round(h)} px)`);
    }
  }
  // Every header box must stay inside the window (the strip scrolls inside its own row, so only its box is checked).
  for (const s of ['.mast .plate-side > *', '.mast .plate-mark', '.mast .mast-nav a', '.mast .strip', '.bar .bar-r > *', '.thumb > *']) for (const el of document.querySelectorAll(s)) {
    if (!shown(el) || (el.closest('.bar') && !(bar && bar.classList.contains('show')))) continue;
    const r = el.getBoundingClientRect();
    if (r.left < -0.5 || r.right > vw + 0.5) problems.push(`runs off the window: "${name(el)}" (${Math.round(r.left)} to ${Math.round(r.right)} of ${vw})`);
  }
  // Text that wraps, is clipped by its box, or leaves the window.
  for (const s of textual) for (const el of document.querySelectorAll(s)) {
    if (!shown(el)) continue;
    if (s.includes('strip') && !el.matches('a')) continue;
    if (el.closest('.bar') && !(bar && bar.classList.contains('show'))) continue;
    // Only the words are measured (an icon above a label is not a wrapped line): one rectangle per line of text.
    const tops = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!n.textContent.trim()) continue;
      const range = document.createRange(); range.selectNodeContents(n);
      for (const r of range.getClientRects()) if (r.width > 0 && r.height > 0) tops.push(Math.round(r.top / (3 * z)));
    }
    if (new Set(tops).size > 1) problems.push(`text wraps: "${name(el)}"`);
    if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX !== 'visible') problems.push(`text clipped: "${name(el)}"`);
    const r = el.getBoundingClientRect();
    const inStrip = !!el.closest('.strip-list');
    if (!inStrip && (r.left < -0.5 || r.right > vw + 0.5)) problems.push(`runs off the window: "${name(el)}" (${Math.round(r.left)} to ${Math.round(r.right)} of ${vw})`);
  }
  for (const el of document.querySelectorAll('.bar .bar-mark img, .mast .plate-mark img')) {
    if (!shown(el)) continue; const r = el.getBoundingClientRect();
    if (r.left < -0.5 || r.right > vw + 0.5) problems.push(`wordmark runs off the window (${Math.round(r.left)} to ${Math.round(r.right)} of ${vw})`);
  }
  if (document.querySelector('.bar nav, .bar a[href^="/section/"]')) problems.push('the compact bar carries section links');
  if (document.querySelector('.mast-top')) problems.push('the thin line above the masthead is still there');
  return problems;
}

const results = []; // one row per browser x width x zoom mode, with the number of checks and the problems
const t0 = Date.now();
for (const bn of BROWSERS) {
  const browser = await pw[bn].launch();
  for (const W of WIDTHS) for (const Z of ZOOMS) for (const mode of (Z === 100 ? ['browser'] : ['browser', 'css'])) {
    const z = Z / 100;
    const ctx = await browser.newContext(mode === 'browser'
      ? { viewport: { width: Math.round(W / z), height: Math.round(800 / z) }, deviceScaleFactor: z }
      : { viewport: { width: W, height: 800 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const label = `${bn} ${W}px ${Z}%${Z === 100 ? '' : mode === 'css' ? ' css-zoom' : ' browser-zoom'}`;
    let checks = 0; const problems = []; const seen = new Set();
    const run = async (page_, state, url) => {
      const ps = await page_.evaluate(inPage); checks++;
      for (const p of new Set(ps)) if (!seen.has(label + url + p)) { seen.add(label + url + p); problems.push(`${label} ${url} [${state}]: ${p}`); }
      return ps.length;
    };
    for (const url of PAGES) {
      let status = 0;
      try { const r = await page.goto(BASE + url, { waitUntil: 'domcontentloaded' }); status = r ? r.status() : 0; } catch (e) { problems.push(`${label} ${url}: could not open (${e.message.slice(0, 60)})`); continue; }
      if (status !== 200) { problems.push(`${label} ${url}: HTTP ${status}`); continue; }
      if (mode === 'css' && Z !== 100) await page.evaluate((v) => { document.documentElement.style.zoom = String(v); }, z);
      if (SELFTEST) await page.addStyleTag({ content: '.bar-r{position:relative!important;left:-420px!important}.plate-side.right{position:relative!important;left:-420px!important}.mast-nav a{white-space:normal!important;width:40px!important}' });
      await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(200);
      let bad = await run(page, 'top', url);
      const shot = async (tag) => { if (SHOTS && (url === '/' || bad)) await page.screenshot({ path: path.join(SHOTS, `${label.replace(/ /g, '_')}_${url === '/' ? 'home' : url.replace(/\W+/g, '-')}_${tag}.png`), clip: { x: 0, y: 0, width: Math.round(W / (mode === 'browser' ? z : 1)), height: tag === 'top' ? 230 : 110 } }).catch(() => {}); };
      await shot('top');
      // down 900 px: check while the bar slides in (it takes 350 ms) and after it has settled
      await page.evaluate(() => window.scrollTo(0, 900)); await page.waitForTimeout(60);
      bad += await run(page, 'bar sliding in', url); await shot('sliding');
      await page.waitForTimeout(140); bad += await run(page, 'bar half way', url);
      await page.waitForTimeout(400); bad += await run(page, 'scrolled 900', url); await shot('scrolled');
      // slowly back up
      for (let y = 700; y >= 0; y -= 175) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(50); bad += await run(page, `scrolling up at ${y}`, url); }
      await page.waitForTimeout(400); await run(page, 'back at top', url);
    }
    await ctx.close();
    results.push({ label, checks, problems });
    process.stdout.write(`${problems.length ? 'FAIL' : 'ok  '} ${label} (${checks} checks)${problems.length ? ' ' + problems.length + ' problems' : ''}\n`);
  }
  await browser.close();
}

// Summary table: rows are widths, columns are browser x zoom; every cell is the number of problems.
const cols = []; for (const bn of BROWSERS) for (const Z of ZOOMS) for (const mode of (Z === 100 ? ['browser'] : ['browser', 'css'])) cols.push({ bn, Z, mode });
const colName = (c) => `${c.bn.slice(0, 2)} ${c.Z}${c.Z === 100 ? '' : c.mode === 'css' ? 'c' : 'b'}`;
console.log('\nProblems found (0 = clean). Columns: browser (ch, fi, we), zoom %, b = real browser zoom, c = CSS zoom.');
console.log(['width'.padEnd(6), ...cols.map((c) => colName(c).padEnd(7))].join(' '));
for (const W of WIDTHS) console.log([String(W).padEnd(6), ...cols.map((c) => { const r = results.find((x) => x.label === `${c.bn} ${W}px ${c.Z}%${c.Z === 100 ? '' : c.mode === 'css' ? ' css-zoom' : ' browser-zoom'}`); return String(r ? r.problems.length : '-').padEnd(7); })].join(' '));
const all = results.flatMap((r) => r.problems);
const total = results.reduce((n, r) => n + r.checks, 0);
console.log(`\n${results.length} browser/width/zoom runs, ${total} header checks, ${all.length} problems, ${Math.round((Date.now() - t0) / 1000)} s.`);
for (const p of all.slice(0, 60)) console.log(' - ' + p);
if (all.length > 60) console.log(` ... and ${all.length - 60} more`);
process.exit(all.length ? 1 : 0);
