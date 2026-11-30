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
