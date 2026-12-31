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
- No cookies and no cookie banner. The site sets none (`document.cookie` is empty, no `Set-Cookie` header, no request to another site), and the privacy policy and the footer say so. Course progress, notes and app settings stay in this device's localStorage. Add nothing that sets a cookie or loads from another site (the CSP allows only our own files and Cloudflare's analytics beacon).

## Structure
- `photos/` uploaded photos (Pages CMS writes `/photos/name.jpg`). `src/lib/photos.ts` resolves them; `src/components/Shot.astro` cuts every shape; `scripts/check-content.mjs` enforces the photo rules (landscape, 1600 px wide, alt, credit, consent or licence) before the build and prints "Stories without a photograph" after it.
- Layouts: 16 in `src/layouts/article/` (map in `index.ts`). Every story flows through `src/lib/flow.ts` (rhythm, blocks placed "after paragraph N", parts, auto pull quote) and `src/components/Flow.astro`. Blocks: `src/components/blocks/Block.astro`, schema `BLOCK` in `src/content.config.ts`, CMS `blocks` field (Pages CMS `type: block`, `blockKey: type`). Pattern library at `/layouts/` (noindex, not in sitemap or search).
- The editor's form is `.pages.yml`: all 16 layouts, the five sections, every field with a short plain-English description, Story near the top and Draft last, the five required fields (headline, standfirst, section, byline, publish date). When the schema in `src/content.config.ts` changes, change `.pages.yml` with it. In a one-line YAML mapping, quote any label that has a comma, or Pages CMS cuts it at the comma. `docs/EDITOR-GUIDE.md` is the one-page "How to post a story" for editors; `src/pages/admin-guide.astro` prints it at `/admin-guide/` (noindex, not in the sitemap or search, linked from nowhere). Keep it on one A4 page: after any edit, print the page to PDF in Chromium and count the pages. No `:name` text in it (remark-directive reads those). `docs/EDITOR-REFERENCE.md` is the long version (blocks, parts, dates, photo sources, front page).
- `src/content/articles/*.md` stories. `src/content/pages/*.md` static pages. Schema in `src/content.config.ts`.
- The free course, "Journalism Foundations: research and write a real article" (eight modules, about 6 hours, URLs under `/course/`): the file formats, boxes, banks, exercises, engine behaviour and hard rules are in `docs/course-engine.md`. Lessons are `src/content/course/m<N>/`, banks `src/content/coursebank/`, exercises `src/content/courseex/`, glossary `src/content/glossary/`, drawings `src/course-art/`; `node scripts/validate-course.mjs` checks them and runs in `npm run build`. Module list and colours: `src/data/course.ts`; loaders and the manifest: `src/lib/course.ts`; pages: `src/pages/course/`; boxes and `::fig`: `src/lib/remark-iyp.mjs`; styles: `src/styles/course.css`. In the browser, `src/scripts/course-store.ts` (the only place that touches `iyp-course-v2` in localStorage), `course-core.ts` (what is open), `course.ts` (gating, checks, states) and `course-test.ts` (module tests). A locked lesson's text sits in `[data-gated]` and is hidden by CSS until the script opens it. Old addresses of the first course redirect in `public/_redirects`.
- `src/data/site.ts` site name, the five sections (with the competition categories each covers), nav. Add or rename sections there AND in `.pages.yml` AND the schema enum. All five always show in the header, strip, menu and footer; a section with no stories shows an empty state and stays noindex and out of the sitemap until its first story.
- `src/styles/global.css` the whole design system. `public/_redirects` old WordPress URLs (301). `public/_headers` security headers.
- SEO: `src/components/Seo.astro` (meta, Open Graph, JSON-LD), sitemap and RSS are generated at build.
- The installable app (PWA):
  - `public/site.webmanifest`, `public/icons/` and `public/apple-touch-icon.png` (drawn from `public/favicon.svg` by `node scripts/make-icons.mjs`, run by hand, not part of the build), `public/app/` (the two manifest screenshots; retake them if the front page changes).
  - `public/sw.js` is the hand-written service worker, no libraries. HTML is network first with the saved copy as fallback (offline, or no answer in 6 s), then `/offline/`. The whole course and every story opened are saved. Hashed CSS, JS and fonts are cache first; images are capped at 60, pages at 80, oldest removed first. The logo and app icons are saved when the worker installs. On a visitor's very first page, which loads before the worker is in charge, `app.ts` sends the worker the list of same-site pictures already shown and the worker keeps them, so that page opens offline with its pictures. It never touches `/admin` or CMS addresses, non-GET requests or anything cross-origin. No push, no background sync, no tracking.
  - `scripts/postbuild.mjs` stamps `__BUILD__` in `dist/sw.js` from the worker and the files that keep their names, so a deploy that only adds stories leaves the worker unchanged. Do not hand-edit the stamp.
  - `src/scripts/app.ts` registers the worker and runs the install card (`src/components/InstallCard.astro`, the "Install the app" item in the Contents menu). The rules for when the card appears are in the comment at the top of that file. It stores only `iyp-app-v1` keys in localStorage and sessionStorage.
  - `src/pages/offline.astro` and `src/scripts/offline.ts` are the offline page (noindex), which lists what is saved on the device.
  - `astro.config.mjs` keeps scripts as external files (`assetsInlineLimit`), so the CSP needs no extra inline script hashes. `public/_headers` allows `worker-src 'self'` and nothing external.

## Commands
`npm install`, `npm run dev`, `npm run build` (also builds the Pagefind search index), `npm run preview`.

## Deploy
Cloudflare Pages: build command `npm run build`, output directory `dist`, Node 22. Auto-deploys from `main`.
Keep Astro's image cache between builds: in the Cloudflare dashboard, Workers & Pages > the project > Settings > Build > Build cache: Enable. Pages then keeps `node_modules/.astro` (the optimised images), so only new photos are processed. Without it every build re-makes every image.
`npm run build` also runs `scripts/check-seo.mjs` (`npm run check:links`): broken links, h1, canonical, alt, titles, descriptions, sitemap, orphans.
