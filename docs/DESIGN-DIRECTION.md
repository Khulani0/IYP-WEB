# Design direction: The Magazine

## The concept
Independent Youth Press should feel like a school magazine you could hold, not a news app. The website borrows the parts of a printed magazine that help a reader: a nameplate across the top, a cover story that is an event, a contents list of the latest stories, numbered stories, running heads and a back page. There are no issues or editions: the front page simply leads with the editor's chosen cover story (or the newest one) and the latest stories follow.

It is built on typography and real South African photographs, never decoration. Stories without a suitable photograph get a typographic cover (the story number set large, the way a magazine sets a numeral on a section opener). Nothing is invented and nothing looks generated.

## Colour: three colours, used with intent
| Role | Colour | Why |
|---|---|---|
| Ink and dark bands | Blazer navy `#0E2240` | A deep version of the IYP logo blue. It reads as near-black in text (15.9:1 on white) and as a confident navy in large areas. It echoes the navy blazers of many South African schools. |
| Signature | Press red `#C2092A` | The logo red, deepened slightly so small red text passes WCAG AA on white and light grey (6.2:1 and 5.7:1). Used for one moment per screen: the cover-story kicker, a section label, the single most important button. |
| Page | Pure white `#FFFFFF` | Owner decision, 30 November 2026: the cream paper and the grain are gone. |
| Neutrals | `#F4F5F7` light grey for alternate bands, cards and panels only; `#12161C` near-black body text (18.2:1); `#4F5563` grey for credits only (7.5:1); navy hairlines | Structure without adding colour. Red text is never set on navy (2.6:1 fails). |

Red text is never placed on navy (2.8:1). Every colour lives in CSS custom properties in `src/styles/global.css`, so a palette change is a one-file edit.

## Type
- **Fraunces** (display): an expressive old-style serif with an optical-size axis. At 144 pt optical size it becomes sharp and elegant (the Vogue and Kinfolk register). Heavy and tight it has the punch of a Rolling Stone cover line. Its italic gives the numbers, section openers and pull quotes their character.
- **Newsreader** (text): designed for long reading on screens. Story text is set at about 20 px with a 66-character measure and 1.6 leading.
- **Archivo** (labels): small tracked capitals for section labels, bylines and credits, in the way Vogue credits photographers. It is used small and never for headlines.

All three fonts are self-hosted, Latin subset and variable, with about 165 KB of roman styles on first load. Italics load only when used. The scale is fluid (`clamp`) and uses `font-optical-sizing`, `text-wrap: balance` for headlines, `pretty` for paragraphs, and hanging punctuation where the browser supports it.

## Nameplate and mark
- **Wordmark:** "Independent *Youth* Press", drawn from Fraunces outlines into clean SVG. "Youth" is set in italic because the young writers are the point.
- **Monogram:** IYP in a navy block with a red press rule under the letters, a direct descendant of the red bars in the original logo. It is used for the favicon, the compact header and social images.
- **Fallback:** the original PNG logo stays in `public/brand/` as a fallback.

## What I took from each reference (and did not copy)
- **HBR:** grid discipline, serif headlines over a clean meta line, numbered "popular" lists. These became the contents page.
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
- Stories move, quietly: the cover photograph zooms very slowly; "More stories" drift sideways and stop on hover, on keyboard focus, on touch and with a Pause button; cards rise into place as you scroll; feature heroes and section photographs move with a light parallax; page changes cross-fade.
- Backgrounds: plain white (no grain since 30 November 2026), section doors printed as navy-and-white duotones, and very large cropped italic type set faintly behind sections.
- Everything that moves stops for readers who ask their device for reduced motion, and the drifting rail becomes a plain sideways-scrolling row.

## Photographs
Only real photographs taken in South Africa, from Wikimedia Commons (CC0, CC BY, CC BY-SA), each checked on its source page for place and licence, labelled "Illustration" and credited under the photo and on /photo-credits/. Never identifiable children, never anything that could look like IYP learners, tutors, schools or events, and no brand-led images. See photos/SOURCES.json for the record of every file.

## Deliberately rejected
Flags, beadwork, "rainbow nation" palettes and faux traditional patterns. Stock photos of smiling children. Gradients, glassmorphism and blob illustrations. The busy circles cover art from the first draft. Gold and orange. Anything that moves without a reason. Motion is limited to page cross-fades (View Transitions), scroll-linked reveals (pure CSS) and a pausable headline ticker, and all of it switches off for reduced-motion users.

## Reading type (30 November 2026)
- Story and policy text: Newsreader 400, 19px on phones rising to 21px on desktop, line-height 1.65, near-black `#12161C`, measure 625px (measured at 66 to 72 characters a line at 21px).
- Fonts are Latin only, woff2, 143 KB in total (was 306 KB): Fraunces roman and italic narrowed to weights 300 to 600 with the optical size fixed, Newsreader roman 400 to 700, Newsreader italic 400 only, Archivo 600 only. Preloaded: Fraunces roman, Newsreader roman and Archivo, the three used above the fold.
