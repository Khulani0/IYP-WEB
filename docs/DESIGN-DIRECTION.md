# Design direction: The Magazine

## The concept
Independent Youth Press should feel like a school magazine you could hold, not a news app. The website borrows the parts of a printed magazine that help a reader: a nameplate across the top, a cover story that is an event, picture cards for the latest stories, running heads and a back page. There are no issues or editions: the front page simply leads with the editor's chosen cover story (or the newest one) and the latest stories follow.

It is built on typography and real South African photographs, never decoration. Stories without a suitable photograph get a drawn cover: plain geometry in navy, red, white and light grey, a different design for every story (twelve designs, none repeated until all are used). Nothing is invented and nothing looks generated. Stories are never numbered: no "No. 7" labels, no counters, no numbered lists of stories. Stories are ordered by date and nothing else.

## Colour: three colours, used with intent
| Role | Colour | Why |
|---|---|---|
| Ink and dark bands | Blazer navy `#0E2240` | A deep version of the IYP logo blue. It reads as near-black in text (15.9:1 on white) and as a confident navy in large areas. It echoes the navy blazers of many South African schools. |
| Signature | Press red `#C2092A` | The logo red, deepened slightly so small red text passes WCAG AA on white and light grey (6.2:1 and 5.7:1). Used for one moment per screen: the cover-story kicker, a section label, the single most important button. |
| Page | Pure white `#FFFFFF` | Owner decision, 30 November 2026: the cream paper and the grain are gone. |
| Neutrals | `#F4F5F7` light grey for alternate bands, cards and panels only; `#12161C` near-black body text (18.2:1); `#4F5563` grey for credits only (7.5:1); navy hairlines | Structure without adding colour. Red text is never set on navy (2.6:1 fails). |

Red text is never placed on navy (2.8:1). Every colour lives in CSS custom properties in `src/styles/global.css`, so a palette change is a one-file edit.

## Type
Updated 30 December 2026 (Stage 1 of the mobile magazine work). Two open-source families, both under the SIL Open Font License 1.1 (see /licences/):
- **Source Serif 4** (headlines and story text): a variable serif with an optical size axis, so small text and large headlines each get their own drawing (`font-optical-sizing: auto`). Headlines are set at weight 650, story text at 400, pull quotes and emphasis in the italic.
- **Schibsted Grotesk** (kickers, labels, navigation, buttons, bylines, read times, captions): a plain, sturdy sans in weights 400 to 700. Kickers are red and in sentence case, like a section label, never all capitals.
- The masthead wordmark is a drawing (SVG), so it needs no font. Fraunces, Newsreader and Archivo are gone from the site.

Files are Latin-only woff2 subsets of the official variable fonts, in `src/fonts/`: Source Serif 4 roman (weights 400 to 700, optical size 8 to 60) 51 KB, its italic (one weight, optical size 14 to 40) 29 KB, Schibsted Grotesk 24 KB. Accented letters sit in separate `ext` files (35 KB and 13 KB) that the browser fetches only on a page that has one. First load is 106 KB (was 144 KB), and only the serif and the sans are preloaded. `font-display: swap`, with Georgia, Noto Serif, Arial and Roboto resized to match (size-adjust and the three metric overrides, worked out from the site's own text) so lines break in the same places before and after the swap. Source Serif 4's licence reserves the name "Source", so the changed copies are renamed "IYP Serif" inside the files.

The scale is fluid (`clamp`) and lives in the `--step-*`, `--h1`, `--dek` and `--read` variables: story text 18 px on a phone, 19 px on a tablet, 20 px on a desktop; kickers and captions 13 to 14 px; story headline 32 to 60 px; standfirst 20 to 26 px. On a phone the screen sets the line length (about 40 to 45 characters at 18 px); from tablet up the measure is 600 px, which is 62 to 70 characters. `text-wrap: balance` for headlines, `pretty` for paragraphs, hanging punctuation where the browser supports it.

## Nameplate and mark
- **Wordmark:** "Independent *Youth* Press", drawn from Fraunces outlines into clean SVG (credited on /licences/). "Youth" is set in italic because the young writers are the point.
- **Monogram:** IYP in a navy block with a red press rule under the letters, a direct descendant of the red bars in the original logo. It is used for the favicon, the compact header and social images.
- **Fallback:** the original PNG logo stays in `public/brand/` as a fallback.

## What I took from each reference (and did not copy)
- **HBR:** grid discipline, serif headlines over a clean meta line, plain "popular" lists. These became the contents page, without the numbers.
- **Kinfolk:** pacing and whitespace, one idea per screen, a centred feature headline, and a full-screen menu with its own header.
- **Rolling Stone:** the cover line as an event, headlines at poster scale, red kickers, density with order in the index.
- **Vogue:** the typographic nameplate as identity, fine tracked credits, quiet black-and-white elegance.

## What makes it South African and a school magazine
- A Cape Town dateline and real place names from the stories.
- School-uniform colours.
- Data-light pages for prepaid phone data.
- Large type that holds up in sunlight.
- A thumb bar at the bottom of the screen on phones (Contents, Search, Register).
- Every story carries the publishing promise: written by a learner, signed off by a teacher, verified by an editor.

## Movement and texture (Phase C)
- Stories move, quietly: cards rise into place as you scroll; feature heroes and section photographs move with a light parallax; page changes cross-fade. Nothing moves by itself: the headline ticker and the drifting rail of stories were removed in December 2026.
- Backgrounds: plain white (no grain since 30 November 2026).
- Everything that moves stops for readers who ask their device for reduced motion.

## The front page (Stage 1, December 2026)
Built phone first, in this order: the masthead, a swipeable strip of section links (phones only; from 760 px the masthead has its own bar), the cover story with a large picture above a large serif headline, "In brief" (headlines only), one block of picture cards per live section, "Editor's picks" (a plain list with a thin rule between items and a small picture), how a story reaches you, and the calls to action. One card system (`StoryCard.astro`) serves the front page, the section pages and the list of all stories: a red kicker, a serif headline, a standfirst on larger cards, a read time, and a picture. A story without a photograph shows its drawn cover (`Cover.astro`), drawn wide for a 3:2 or 16:9 card and square for a thumbnail. Card pictures are decorative (empty alt text) because the headline beside them names the story.

### Section pages and story lists (Stage 1, December 2026)
A section page opens with the section name, a one-line description and a story count, then one large card for the newest story and a grid of picture cards for the rest (one column of small thumbnails on a phone, two columns from 701 px, three from 1000 px). The 404 page and the "Read next" row at the end of every story use the same cards, so there is no second style of story list. The site has no archive or tag page. The menu overlay's "Latest stories" and the HTML sitemap stay plain text lists on purpose: they are for finding a page fast, not for browsing.

On a story card the drawn cover (a story with no photograph) has no words and no numbers, because the headline is already on the card, and red is only ever a small accent on it. Each design is built from a few hand-set choices that the story's slug picks between, so a story keeps its look, and no two stories without a photograph share a design until all twelve have been used (`src/lib/cover-art.ts`, `src/lib/covers.ts`; the whole set is at `/layouts/covers/`). The cover story at the top of the front page is the one place a cover carries words: it shows the pull quote.

## Photographs
Only real photographs taken in South Africa, from Wikimedia Commons (CC0, CC BY, CC BY-SA), each checked on its source page for place and licence, labelled "Illustration" and credited under the photo and on /photo-credits/. Never identifiable children, never anything that could look like IYP learners, tutors, schools or events, and no brand-led images. See photos/SOURCES.json for the record of every file.

## Deliberately rejected
Flags, beadwork, "rainbow nation" palettes and faux traditional patterns. Stock photos of smiling children. Gradients, glassmorphism and blob illustrations. The busy circles cover art from the first draft. Gold and orange. Anything that moves without a reason. Motion is limited to page cross-fades (View Transitions) and scroll-linked reveals (pure CSS), and all of it switches off for reduced-motion users.

## Reading type (30 November 2026)
- Story and policy text: Source Serif 4 400, 18 px on phones rising to 20 px on desktop, line-height 1.62, near-black `#12161C`, measure 600 px (62 to 70 characters a line on tablet and desktop; about 40 to 45 on a phone, where the screen sets the width).
- Font files and weights: see the Type section above (106 KB on first load, serif and sans preloaded).