// After the build, before the search index: keep the /layouts/ pattern library out of site search.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
let n = 0;
for (const f of walk('dist/layouts').filter((x) => x.endsWith('.html'))) {
  const t = readFileSync(f, 'utf8');
  const u = t.replace(/\sdata-pagefind-body(="")?/g, '');
  if (u !== t) { writeFileSync(f, u); n++; }
}
console.log(`Pattern library kept out of search (${n} pages).`);
