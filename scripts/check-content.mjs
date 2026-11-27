// Safeguard check, run before every build (npm run build). It stops the build if a photo placed
// inside a story is missing alt text, photographer, source web address or licence.
// Front-matter rules (cover photo credits, learner verification, byline) live in src/content.config.ts.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'src/content/articles';
const problems = [];
for (const f of readdirSync(dir).filter((x) => x.endsWith('.md'))) {
  const text = readFileSync(join(dir, f), 'utf8');
  text.split('\n').forEach((line, i) => {
    if (!/^\s*::figure\b/.test(line)) return;
    const attrs = Object.fromEntries([...line.matchAll(/(\w+)="([^"]*)"/g)].map((m) => [m[1], m[2].trim()]));
    const missing = ['src', 'alt', 'credit', 'source', 'licence'].filter((k) => !attrs[k]);
    if (missing.length) problems.push(`${f} line ${i + 1}: photo is missing ${missing.join(', ')}`);
    if (attrs.source && !/^https:\/\//.test(attrs.source)) problems.push(`${f} line ${i + 1}: source must be a full https:// web address`);
  });
}
if (problems.length) {
  console.error('\nThe website was not built. Every photo needs alt text, photographer, source web address and licence:\n- ' + problems.join('\n- ') + '\n');
  process.exit(1);
}
console.log('Content check passed: every photo in every story has full credit data.');
