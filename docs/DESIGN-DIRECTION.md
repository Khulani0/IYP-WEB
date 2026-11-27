# Design direction: The Edition

## The concept
Independent Youth Press should feel like a school magazine you could hold, not a news app. The website behaves like a printed edition. It has a nameplate across the top, a cover story that is an event, a contents page, numbered stories, running heads and a back page. Each month the newest stories form "the edition" (for example "The November 2026 edition"), so the front page changes the way a magazine does: one cover, one contents list, then the rest of the magazine.

It is built on typography rather than decoration. Until real photographs arrive, every story without a photo gets a typographic cover: its story number set very large, the way a magazine prints a numeral on a section opener. Nothing is invented and nothing looks generated.

## Colour: three colours, used with intent
| Role | Colour | Why |
|---|---|---|
| Ink and dark bands | Blazer navy `#0E2240` | A deep version of the IYP logo blue. It reads as near-black in text (13.9:1 on paper) and as a confident navy in large areas. It echoes the navy blazers of many South African schools. |
| Signature | Press red `#C2092A` | The logo red, deepened slightly so small red text passes WCAG AA on both paper tones (5.45:1 and 4.75:1). Used for one moment per screen: the cover-story kicker, a section label, the single most important button. |
| Paper | Newsprint `#F4EFE6` | Warm, calm, and gentler than white in bright sunlight on cheap screens. |
| Neutrals | `#E8E0D0` paper-deep, `#5C6271` grey (5.3:1), white, navy hairlines | Structure without adding colour. |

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

## Deliberately rejected
Flags, beadwork, "rainbow nation" palettes and faux traditional patterns. Stock photos of smiling children. Gradients, glassmorphism and blob illustrations. The busy circles cover art from the first draft. Gold and orange. Anything that moves without a reason. Motion is limited to page cross-fades (View Transitions), scroll-linked reveals (pure CSS) and a pausable headline ticker, and all of it switches off for reduced-motion users.
