# IYP-WEB: Independent Youth Press website

The full build plan, phases and acceptance checks are in `BRIEF.md`. Read it first.

Static magazine site on Astro 5, hosted on Cloudflare Pages, edited through Pages CMS (`.pages.yml`).

## Rules that must never break
- Learners never publish on their own and never get a CMS login. One gate: an IYP editor publishes (`draft: false`). A learner story (`authorType: learner`) cannot be published unless `parentConsent: true`; the build fails otherwise. `teacherReviewed` is optional and only shows a small "Teacher reviewed" badge.
- No anonymous content. Bylines use consented names only. No author profile pages for minors.
- No outside company or organisation names in copy unless they have agreed to be named.
- No story numbers anywhere: no "No. 7" labels, no counters, no numbered lists of stories. Stories are ordered by date only. Numbers that are content (steps, chapters, dates, read times, statistics) stay. The one exception readers never see: the `position` values in the section page's JSON-LD ItemList (`src/pages/section/[slug].astro`), which search engines need.
- No em-dashes in site copy. Plain, human English. No invented statistics or quotes.
- No AI-written learner stories. Real photographs where possible; a story without one gets a drawn cover (`src/components/Cover.astro`; the art is in `src/lib/cover-art.ts`, and `src/lib/covers.ts` gives every story its own design). Red is only ever a small accent on a cover.
- Do not publish the PBO reference number until confirmed against a SARS letter.

## Structure
- `photos/` uploaded photos (Pages CMS writes `/photos/name.jpg`). `src/lib/photos.ts` resolves them; `src/components/Shot.astro` cuts every shape; `scripts/check-content.mjs` enforces the photo rules (landscape, 1600 px wide, alt, credit, consent or licence) before the build and prints "Stories without a photograph" after it.
- Layouts: 16 in `src/layouts/article/` (map in `index.ts`). Every story flows through `src/lib/flow.ts` (rhythm, blocks placed "after paragraph N", parts, auto pull quote) and `src/components/Flow.astro`. Blocks: `src/components/blocks/Block.astro`, schema `BLOCK` in `src/content.config.ts`, CMS `blocks` field (Pages CMS `type: block`, `blockKey: type`). Pattern library at `/layouts/` (noindex, not in sitemap or search).
- `src/content/articles/*.md` stories. `src/content/pages/*.md` static pages. Schema in `src/content.config.ts`.
- `src/data/site.ts` site name, the five sections (with the competition categories each covers), nav. Add or rename sections there AND in `.pages.yml` AND the schema enum. All five always show in the header, strip, menu and footer; a section with no stories shows an empty state and stays noindex and out of the sitemap until its first story.
- `src/styles/global.css` the whole design system. `public/_redirects` old WordPress URLs (301). `public/_headers` security headers.
- SEO: `src/components/Seo.astro` (meta, Open Graph, JSON-LD), sitemap and RSS are generated at build.

## Commands
`npm install`, `npm run dev`, `npm run build` (also builds the Pagefind search index), `npm run preview`.

## Deploy
Cloudflare Pages: build command `npm run build`, output directory `dist`, Node 22. Auto-deploys from `main`.
Keep Astro's image cache between builds: in the Cloudflare dashboard, Workers & Pages > the project > Settings > Build > Build cache: Enable. Pages then keeps `node_modules/.astro` (the optimised images), so only new photos are processed. Without it every build re-makes every image.
`npm run build` also runs `scripts/check-seo.mjs` (`npm run check:links`): broken links, h1, canonical, alt, titles, descriptions, sitemap, orphans.
