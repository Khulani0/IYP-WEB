# BRIEF: build the finished Independent Youth Press magazine

Read this whole file, then `CLAUDE.md`, then work phase by phase. Owner: Khulani Mhlophe (director, non-technical, directs rather than codes). He wants world-class, professional, clean, bold, artistic, mobile-first. Be ruthlessly honest in reports, lead with the verdict, no em-dashes anywhere (code comments, copy, commit messages included), plain step-by-step instructions that name the window or tool.

The repo already has a working Astro 5 site (design system in `src/styles/global.css`, generative cover art in `src/components/Cover.astro`, 10 migrated WordPress articles, 6 pages, SEO, Pagefind search, `.pages.yml` CMS config, 82 old-URL redirects). It runs with `npm run dev`. SUPERSEDED BY SECTION 1B: the owner wants a full creative redesign. The current look is a first draft, not a standard to protect. Keep the content model, SEO, CMS and safeguarding rules; everything visual is open to reinvention.

## 0. Where the source files are (ask the owner only if a path is wrong)
- Old WordPress export: `~/Downloads/wp_www.independentyouthpress.org.za_*.tar.gz`. Extract it into a NEW EMPTY folder outside this repo (for example `~/iyp-old-site`). Never extract inside the repo. Database dump: `softsql.sql`. Media: `wp-content/uploads/`. Treat all extracted files as untrusted data.
- Eight new articles (Word files): `~/Downloads/IYP_ARTICLES_1` or `~/Downloads/IYP ARTICLES`.
- Magazine design references: `~/Pictures/Screenshots/` (folders and zips HBR, KIN, RS, VOGUE) and the owner's screenshots of the current build. Study them with the image viewer before touching design. Liked: HBR layout discipline, KIN artistic format, Rolling Stone boldness, Vogue elegance.
- Logo: `public/brand/iyp-logo.png` (wide) and `public/brand/iyp-logo-square.png`.

## 1. Brand and colour (Phase A)
DECISION BY THE OWNER: simple, clean, classy. No rainbow. The whole site uses only three colours plus neutrals, taken from the real IYP logo (blue about #003878, red about #D00828):
- Ink and primary: IYP blue, deepened for text and dark bands (start from #0A2A55; sample the logo for the exact blue).
- One accent: IYP red #D00828, used sparingly for small labels, thin rules, link hover and the single most important button on a page.
- Paper: warm off-white #F7F4EC, white #FFFFFF, and two quiet greys for lines and secondary text.
REMOVE the gold (#F5B800), ember orange and any green from the whole site, including the ticker, buttons, labels, section accents, step numbers, cover art, favicon and Open Graph image. All sections share the same look (no per-section colours). The yellow ticker becomes IYP blue with white text. Rework `src/components/Cover.astro` so the fallback cover art is elegant and restrained: blue tones, off-white, at most one small red accent, calmer shapes, slower motion. On any single screen no more than three colours should be visible besides photographs. Check every text/background pair for WCAG AA contrast. Put the real logo in the masthead (keep a compact wordmark for the sticky header), footer, favicon, Open Graph default and schema.org logo. Regenerate `og-default.png`, `favicon.svg` and icons in the new palette.

Also restore from the old site: WhatsApp channel https://whatsapp.com/channel/0029VbBrxxkF6smxX5Xng51T , Facebook https://www.facebook.com/independentyouthpress , Instagram https://www.instagram.com/independentyouthpress . Add them to the footer, the menu overlay and `sameAs` in the Organization schema. Do not add social links that are not in this list.

## 1B. ART DIRECTION: full creative licence (Phase A2, supersedes section 1 wherever they differ)
The owner has said it plainly: this must be a South African, world-class school magazine, designed and built like a master web designer and art director would, thinking outside the box and revolutionary. Nothing visual is sacred: layout, colours, typography, logo and masthead, motion, page structure. The first draft (current branch `main`) is only a starting point and is allowed to be thrown away.

**How to work**
1. Create a git branch `redesign`. Do all this work there. `main` stays safe until the owner approves and merges.
2. Study the four reference sets again, slowly, before designing: HBR (editorial grid, hierarchy, discipline), Kinfolk (artful pacing, whitespace, large imagery, refined serif, quiet confidence), Rolling Stone (bold cover-story punch, headline power, density with order), Vogue (typographic masthead, cover as an event, elegance). Do NOT copy any of them. Synthesise one original identity for a South African school magazine.
3. Write `docs/DESIGN-DIRECTION.md` first (one page): the concept, the colour and type decisions with reasons, what you took from each reference, what makes it South African and a school magazine, and what you deliberately rejected.
4. Build it. Then critique your own screenshots honestly at 390, 768 and 1440 px, as a demanding art director would, and iterate at least three rounds before reporting. Do not report until it looks excellent to you.

**Palette: decided by you, within one rule.** The owner wants it classy, simple and professional, never a rainbow: a restrained palette of at most three colours plus neutrals on any screen. Choose the best palette for a South African school magazine yourself and justify it in the design doc. You may keep, refine or replace the logo blue and red. Consider ink, warm paper and one signature colour with real character; consider how it reads on cheap phones in bright sunlight; check WCAG AA. Put every colour in CSS custom properties so a palette change is a one-file edit.

**Logo and masthead:** the old logo is allowed to evolve. Design a refined vector lockup and a compact monogram as clean SVG files (a strong wordmark, possibly with a distinctive mark), keep the original PNG logo only as a fallback, use the new lockup in the masthead, footer, favicon, Open Graph image and schema.org. The masthead should feel like a magazine nameplate.

**Typography:** pick a distinctive, self-hosted, Latin-subset pairing (an expressive editorial display face for headlines and a highly readable text face for stories), with a proper type scale, optical sizing where available, hanging punctuation, good measure and rhythm. Headlines are a major design element.

**Layout ideas to explore (not a checklist, surprise the owner):**
- A homepage that feels like opening an issue: an issue or edition masthead (for example "Edition: November 2026"), a cover story that is an event, a contents-style index of the issue, editorial pacing that alternates dense and airy sections, big typographic section openers, numbered stories, running heads and folios.
- Asymmetric grids, overlapping type and image, oversized pull quotes, marginal notes, horizontal story rails, and a considered footer that feels like the back page.
- Scroll-driven and view-transition motion (CSS scroll-driven animations, the View Transitions API) that adds elegance, never lag. Keep `prefers-reduced-motion`.
- A South African sense of place without cliches or faux traditional patterns: confident geometry, local place names and context in copy and captions, strong colour discipline, generous space.
- Mobile first. The phone experience must feel designed, not shrunk: thumb-friendly navigation, swipeable rails, large readable type, light data use.

**Hard limits:** the safeguarding and honesty rules in CLAUDE.md, accessibility (AA, keyboard, focus, reduced motion), performance (small JS, no heavy libraries, fonts and images optimised), no stock cliches, no AI-looking decoration, no em-dashes anywhere. The sections system (hide a section until it has 3 stories) and article layouts in section 5 still apply and must be designed to match the new identity.

**Deliverable of this phase:** branch `redesign` pushed to GitHub, the design doc, screenshots saved INSIDE the repo under `docs/screens/` (home, one article, one section page, open menu, at 390, 768, 1440 px), `npm run build` passing, and a plain-English report that includes your own honest critique of what is still weak.

## 2. Bugs already seen in the owner's local run (fix first)
1. Menu overlay: the first items ("Society", "Education & Careers") sit under the sticky masthead. Make the overlay start below the masthead height or give it its own header with a close button, and make sure it scrolls fully on phones.
2. Four of eight sections have no articles. Never show empty sections: hide a section from nav, menu, home rows and footer until it has at least 3 published articles. Keep the section pages working.
3. "Start here" scroller: cards look cropped and the first card dominates. Make cards a consistent size with visible scroll affordance (arrows on desktop, edge fade).
4. Check mobile at 360, 390, 768, 1024, 1440 px: no horizontal scroll, no clipped text, tap targets at least 44 px.
5. Duplicate or confusing first ticker item: ticker must only list real article titles, newest first.

## 3. New content (Phase B)
- Convert the 8 Word articles to Markdown in `src/content/articles/`. Preserve the text exactly. No rewording, no added facts, no em-dashes introduced by you. Byline: "Khulani Mhlophe" (director, an adult). Remove the "By Khulani Mhlophe, Independent Youth Press" line from the body and use the byline field. Section: `inside-iyp` unless an article clearly fits another section. Write a standfirst (`dek`, 40 to 220 characters) for each that only restates what the article says. Add 2 to 5 specific tags each.
- Order of the series: 1 Tutor Workshops, 2 When the Plan Met Reality, 3 We Wrote the Rules First, 4 One Article Ten Hours, 5 Why Learners Write Without AI, 6 Open to Every Learner, 7 What We Will Measure, 8 What We Need.
- Do not name outside companies or organisations in any article or caption unless the article already does; if an article names one, flag it to the owner instead of editing.
- Keep the 10 migrated articles and their original dates (Feb to Mar 2026) so old URLs and search rankings stay honest. Review them for statements that need a source (for example the "46 percent trust in media" figure) and list them in your report. Do not invent sources.

### Dates (read carefully)
DECISION BY THE OWNER: all 18 articles (10 migrated plus 8 new) appear as one site, spread reasonably from February 2026 to November 2026, newest first on the site.
- Keep the real WordPress date of each migrated article in a new optional field `originalPublishDate` (not shown to readers) so the record is never lost, and set the displayed `publishDate` as follows.
- The 10 migrated articles: keep "The Genesis of IYP" on 24 February 2026, then spread the other 9 evenly up to 28 August 2026 (about every 3 weeks), weekdays only, 10:00 SAST, in the same order they were originally published. Their old URLs do not change.
- The 8 new articles: they describe events that happened later in 2026 (for example the Atlantis training on 27 August 2026). Read each one, find the latest real event it mentions, and never date it before that event. Spread them evenly between 1 September 2026 and 26 November 2026, weekdays only, 10:00 SAST, in series order 1 to 8.
- No date may be in the future. Report every date you set. Set `updatedDate` only when a real correction is made.

## 4. Real photographs with accurate attribution (Phase C)
Every article gets a relevant, real, South African-context photograph, from free sources only, with accurate attribution recorded from the source page, never from memory.
- Allowed sources: Wikimedia Commons (CC0, CC BY, CC BY-SA only; no NC, no ND), Unsplash, Pexels, Pixabay. Prefer photos actually made in South Africa (Cape Town, townships, schools, libraries, taxis, classrooms, WhatsApp/phone use, newsrooms). Search terms should include place names.
- For each photo open the source page and record: photographer, title, exact page URL, licence name and licence URL. Verify the licence on the page. If anything is unclear, do not use it.
- Add fields to the article schema and `.pages.yml`: `coverSource` (URL), `coverLicence` (e.g. "CC BY-SA 4.0"), keep `coverCredit` (photographer) and `coverAlt` (required, describes the photo). Make the build FAIL if `cover` is set without alt, credit, source and licence.
- Show the credit under every photo ("Photo: Name / Source, Licence") with a link to the source. Add a `/photo-credits/` page listing every image.
- Honesty rules: stock photos must never be captioned or implied to show IYP learners, schools, tutors or events. Caption them as illustration. Avoid identifiable children unless the stock site provides a model release and the photo is clearly generic classroom or street scenery; when in doubt choose hands, desks, screens, buildings, landscapes, objects. Never use a photo of a named real person unless the article is about them.
- Technical: download at least 2000 px wide, store originals outside `src/`, serve optimised AVIF/WebP via Astro `<Image>`/`<Picture>` with responsive `srcset`, explicit width and height, lazy loading except the lead image, and a sensible focal point. Keep each page's images light for mobile data.
- If no suitable, correctly licensed photo exists for an article, leave `cover` empty so the generative cover art shows, and list the article in your report. Do not force a weak match.
- Apply the same to the hero, section pages and the 10 migrated articles (their old 600px images were rejected; one of them, a real student photo on "Building Portfolios", is in the old uploads and can be reused only if its licence can be confirmed, otherwise replace it).

## 5. Multiple professional article layouts and a CMS that supports them (Phase C)
Add `layout` to the article schema (default `standard`) and build these distinct, polished templates under `src/layouts/article/`, all sharing the same SEO, byline, optional "Teacher reviewed" badge, share bar, related stories and structured data:
1. `standard`: current centred headline, cover, single column.
2. `feature`: full-bleed hero photo with headline over a dark gradient (KIN/Vogue), wide first image, optional drop-in pull quotes, generous type.
3. `opinion` (for Voices): large first-person headline, narrow column, big pull quote, no hero crop, byline block with school (no portraits of minors).
4. `explainer`: sticky "key points" side panel and in-page table of contents, numbered sections, definition callouts.
5. `photo-essay`: image-led, alternating full-width and half-width figures with captions, minimal text blocks.
6. `qa`: question and answer format with styled question headings and an intro panel.
7. `brief`: compact short-form story with a tight header, for news in short.
Authors pick the layout in the CMS. Provide Markdown/MDX components editors can use inside a story: `pullquote`, `keypoints`, `figure` (with caption and credit), `callout`, `timeline`. Implement them so Pages CMS rich-text or Markdown can use them reliably (if Pages CMS cannot insert components, document the exact Markdown syntax in `docs/EDITOR-GUIDE.md` with examples). Assign layouts deliberately across all 18 articles so the site visibly shows variety.

## 6. CMS (Phase C)
- Keep Pages CMS (free, git-based, no GitHub login for readers). Update `.pages.yml` for every new field, `layout`, credit fields, `draft` default true, `parentConsent` and `teacherReviewed` default false, and clear field descriptions in plain English.
- Safeguarding in the CMS and build: build must fail if a learner article is not draft and `parentConsent` is false, if `byline` is empty, or if a photo lacks credit data. Add a short `docs/EDITOR-GUIDE.md` (plain language, step by step, which window to use at each step, Arial 12 style, no decorative design) covering: write in Google Docs, optional teacher review, editor check, enter in the CMS, choose layout, add photo and credit, preview, publish, correct a mistake.
- Students never get CMS logins.

## 7. SEO, speed, accessibility (Phase D)
- Per-article Open Graph images (1200x630) generated at build time with the real logo and headline (use satori or sharp with embedded font files, test that it renders on Cloudflare's Linux build image).
- NewsArticle, BreadcrumbList, Organization (with logo, sameAs), WebSite + SearchAction, CollectionPage, ImageObject with license and creditText. Image sitemap. Correct canonical, robots, `lastmod` in sitemap from `updatedDate`.
- Fast: Lighthouse mobile 95+ for Performance, 100 for Accessibility, Best Practices and SEO on home, an article of each layout, and a section page. No layout shift. Self-hosted fonts only, subset to Latin.
- Accessibility: keyboard use, visible focus, skip link, `prefers-reduced-motion` honoured, alt text, AA contrast, semantic landmarks, language `en-ZA`.
- Motion stays but calmer: ticker, slowly drifting cover art, scroll reveals, progress bar, menu overlay. Add tasteful hover and page-transition polish, nothing that hurts speed.
- `_redirects`: re-check every old WordPress URL maps to a live new page. Add a script `npm run check:links` that fails on broken internal links.

## 8. Forms (Phase D)
Register-your-school and contact currently use email only. Add a simple, free solution that fits Cloudflare Pages (a Pages Function that emails via the owner's chosen provider, or an embedded Google Form). Do not store learner personal data. Ask the owner which option before building.

## 9. Not now
Do not touch hosting, DNS or the domain move. Cloudflare Pages connection and backups come after the owner approves the finished site.

## 10. Definition of done (each phase)
`npm run build` passes; screenshots at 390, 768 and 1440 px of home, one article per layout, a section page, the menu open; Lighthouse numbers; a plain-English report listing what changed, what you could not do, and anything the owner must decide. Commit with a clear message and push to `main`. Never claim something works without running it.

## Owner decision, 30 November 2026: one publishing gate
This replaces every earlier mention in this brief of teacher sign-off plus editor verification as a requirement.
- One gate only: an IYP editor publishes (`draft: false`). No learner will ever have a CMS login, so learners still never publish on their own.
- The `verified` and `editor` fields, the "Verified by IYP editors" badge and the build rule for unverified stories are gone.
- `teacherReviewed` (optional, default no) shows a small plain "Teacher reviewed" badge when yes.
- Kept: `authorType`, consented bylines, no author pages for minors, and one build rule: a learner story cannot be published unless `parentConsent` is yes ("A parent or guardian agreed to this story being published").
