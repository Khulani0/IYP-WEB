// After the build, before the search index: keep the /layouts/ pattern library out of site search.
import { readdirSync, readFileSync, writeFileSync, statSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
let n = 0;
for (const f of walk('dist/layouts').filter((x) => x.endsWith('.html'))) {
  const t = readFileSync(f, 'utf8');
  const u = t.replace(/\sdata-pagefind-body(="")?/g, '');
  if (u !== t) { writeFileSync(f, u); n++; }
}
console.log(`Pattern library kept out of search (${n} pages).`);

// Astro copies every uploaded original into dist/_astro even when no page uses it. Remove the ones nothing refers to,
// so only the sizes and formats actually used are deployed.
const files = walk('dist');
const text = files.filter((f) => /\.(html|css|js|xml|json|webmanifest)$/.test(f)).map((f) => readFileSync(f, 'utf8')).join('\n');
let gone = 0, bytes = 0;
for (const f of files.filter((x) => x.startsWith(join('dist', '_astro')) && /\.(jpe?g|png|webp|avif)$/i.test(x))) {
  const name = f.split(/[\\/]/).pop();
  if (!text.includes(name)) { bytes += statSync(f).size; unlinkSync(f); gone++; }
}
console.log(`Removed ${gone} unused image files (${(bytes / 1048576).toFixed(1)} MB).`);

// Content-Security-Policy: allow exactly the inline scripts the build produced, by hash. The hashes in
// public/_headers are rewritten in dist/_headers on every build, so a changed inline script never breaks.
// JSON blocks (JSON-LD, and the data the course pages read) are data, not scripts, and need no hash. Cloudflare Pages ignores any
// _headers line longer than 2000 characters, so the policy must stay short: hashing data blocks made it 6000 characters long.
import { createHash } from 'node:crypto';
const hashes = new Set();
for (const f of files.filter((x) => x.endsWith('.html'))) {
  for (const m of readFileSync(f, 'utf8').matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=/.test(m[1]) || /type=["']?application\/(ld\+)?json/.test(m[1])) continue; // data blocks are never run, so they need no hash
    hashes.add(`'sha256-${createHash('sha256').update(m[2], 'utf8').digest('base64')}'`);
  }
}
const hp = join('dist', '_headers');
const h = readFileSync(hp, 'utf8');
const h2 = h.replace(/(Content-Security-Policy(?:-Report-Only)?: [^\n]*?script-src 'self' 'wasm-unsafe-eval' https:\/\/static\.cloudflareinsights\.com)[^;]*;/,
  (_, pre) => `${pre}${[...hashes].sort().map((x) => ' ' + x).join('')};`);
if (h2 === h && !h.includes([...hashes][0] ?? '')) { console.error('Could not write the script hashes into dist/_headers.'); process.exit(1); }
writeFileSync(hp, h2);
console.log(`Content-Security-Policy: ${hashes.size} inline script hashes.`);

// Service worker (public/sw.js): name its caches after a short code made from the files that keep their name between builds
// (scripts, icons, logos, manifest) plus the worker's own text. A deploy that only adds or edits stories leaves the code, and so
// sw.js and every reader's saved files, unchanged. Files with a hash in their name (/_astro) never need this.
import { relative } from 'node:path';
const swPath = join('dist', 'sw.js');
const swText = readFileSync(swPath, 'utf8');
if (!swText.includes("'__BUILD__'")) { console.error('dist/sw.js has no __BUILD__ placeholder to fill in.'); process.exit(1); }
const fixed = files.map((f) => ({ f, r: relative('dist', f).replace(/\\/g, '/') }))
  .filter(({ r }) => /^(scripts|icons)\//.test(r) || /^brand\/[^/]+\.svg$/.test(r) || /^(favicon\.|apple-touch-icon|site\.webmanifest|icon-192|logo-512)/.test(r))
  .sort((a, b) => (a.r < b.r ? -1 : 1));
const sum = createHash('sha256').update(swText);
for (const { f, r } of fixed) sum.update(r).update(readFileSync(f));
const build = sum.digest('hex').slice(0, 10);
writeFileSync(swPath, swText.replace("'__BUILD__'", `'${build}'`));
console.log(`Service worker version ${build} (from ${fixed.length} files that keep their name).`);
