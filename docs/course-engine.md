# The IYP course: file formats and rules

"Journalism Foundations: research and write a real article". Eight modules, about 45 minutes each (about 6 hours). Course A builds modules 1 to 4 and the engine. Course B builds modules 5 to 8, the final exam and the certificate. Everything below applies to all eight.

Run `node scripts/validate-course.mjs` (add module numbers to check only those) after every change to a course file. It must print `0 error(s)`.

## Hard rules (from the brief and CLAUDE.md)

- No em-dashes or en-dashes anywhere (copy, code comments, commit messages). Write ranges as "350 to 600".
- No cream or beige backgrounds. No story numbers. No invented facts, quotes or statistics.
- No stock AI phrasing: never "journey", "unlock", "empower", "delve", "It is not X. It is Y." Plain, human English. Reading level about Grade 8 to 9 in explanations. Introduce correct terms and define them (glossary).
- Audience: learners in Grades 8 to 12 (13 to 18). Academic, precise, practical, never childish, never patronising.
- No outside company or brand names in the copy. Name public bodies (government, courts, statistics office, press council, universities) only as cited sources of real documents. Never name a real person's wrongdoing.
- Safety, always. Learners never interview or contact anyone, go anywhere to collect information, photograph anyone, collect private information, or write about problems at their own school. Reading documents on a school or library computer is fine if a parent or guardian knows. Asking a librarian or anyone else for help is contacting someone: the learner asks a parent, guardian or IYP. Learners write every word themselves: no AI tools for research, writing, summarising or translating. Never promise publication or prizes. Nothing in a lesson may suggest contacting or visiting anyone for IYP.
- Field reporting (interviews, going to events, photographing, door-knocking) is taught as knowledge, always inside a `:::field` box, which the page titles "How professional reporters work. Not something to do for IYP."
- State IYP rules as "IYP's rule", not as law. Law is labelled with its source. Legal content carries "IYP is not a law firm and this is not legal advice" (use the `:::legal` box once in any lesson that teaches law).
- Real examples: real, public, primary documents and official figures, named and dated, cited and checked three ways. Quote at most a short phrase (under 15 words) from any copyrighted text; describe and link instead. Made-up practice material is labelled "Made up for practice" (use `:::practice`); keep the fictional town of Tinderwood (see `src/course/practice-pack.md`).
- Emojis only as small signposts at the start of a heading or box title, never inside teaching sentences.

## Folder map

| What | Where |
|---|---|
| Lessons | `src/content/course/m<N>/<NN>-<page>.md` (collection `course`) |
| Question banks | `src/content/coursebank/m<N>.json` (collection `coursebank`) |
| Exercises | `src/content/courseex/m<N>.json` (collection `courseex`) |
| Glossary | `src/content/glossary/m<N>.json` (collection `glossary`) |
| Figures and characters | `src/course-art/<name>.svg` (plain SVG, inlined by the lesson renderer) |
| Fact ledger | `docs/course-facts.md` |

Module slugs (the URL part): 1 `what-journalism-is`, 2 `news-judgement`, 3 `ethics-and-the-law`, 4 `research`, 5 `verification-and-media-literacy`, 6 `numbers-and-data`, 7 `writing`, 8 `editing-and-publishing`.

URLs: `/course/` (landing and course map), `/course/<module-slug>/` (module page), `/course/<module-slug>/<page>/` (lesson), `/course/<module-slug>/test/` (module test), `/course/glossary/`, `/course/practice-pack/`.

## Lesson file

```
---
module: 1
order: 1                      # 1, 2, 3 ... no gaps
page: what-journalism-is-for  # URL slug, unique across the whole course
title: "What journalism is for"   # at most 60 characters
minutes: 6                    # 3 to 15; a module's lessons add up to about 30 to 38 (the rest is exercises and the test)
description: "..."            # 110 to 155 characters
objectives:                   # 2 to 4, each starts with a verb
  - Explain what journalism is for
  - Name two things journalism is not
checks:                       # 2 to 4 questions; the learner must answer each correctly to continue
  - type: mc
    q: "Which of these..."
    options:
      - { text: "...", correct: true,  why: "..." }
      - { text: "...", correct: false, why: "..." }
      - { text: "...", correct: false, why: "..." }
  - type: tfr                 # true or false, then pick the reason
    q: "A press release proves that something happened."
    answer: false
    whyTrue: "What the learner is told if they tap True (and True is wrong)."
    whyFalse: "What the learner is told if they tap False (and False is right)."
    reasons:                  # exactly 3, exactly one correct, every one explained
      - { text: "...", correct: true,  why: "..." }
      - { text: "...", correct: false, why: "..." }
      - { text: "...", correct: false, why: "..." }
exercises: [m1-sort-kinds]    # ids from courseex/m1.json, shown after the lesson text, before the checks (optional)
---
Lesson text in Markdown (about 600 to 900 words).
```

Write `whyTrue`/`whyFalse` so that they read correctly whichever answer is right: each one explains the consequence of choosing that button.

### Boxes (Markdown directives)

```
:::keyidea
One or two sentences the learner should remember.
:::

:::example{source="Statistics South Africa, Quarterly Labour Force Survey, Q3 2026" url="https://..." date="2026-12-31"}
A REAL example. `source`, `url` (a page you read) and `date` (the day you checked it) are required; the box shows them. Describe, do not copy. At most a short phrase.
:::

:::practice
A MADE-UP example. The box is labelled "Made up for practice". Use Tinderwood for places and organisations.
:::

:::editor
Kit the editor gives a tip in the first person, short (one to three sentences).
:::

:::watchout
A common mistake, in two sentences at most.
:::

:::tryit
A small thing to try on paper or in the head. Never anything that involves contacting or visiting anyone.
:::

:::field{title="How reporters get a quote at a council meeting"}
How professional reporters work, with the risks. The page adds the line "How professional reporters work. Not something to do for IYP."
:::

:::legal
Law content. The page adds "IYP is not a law firm and this is not legal advice."
:::

::fig{name="source-ladder" alt="A ladder with archives and official statistics at the top and social media posts at the bottom."}
```

A `::fig` names an SVG in `src/course-art/`. Give every figure a full-sentence `alt`. Figures are drawn after the text is written (list them in your report). The words a figure needs to show are limited to a few labels, so say in the `alt` exactly what it contains, and keep it simple (a diagram, a ladder, a flow, a labelled scene).

Inline glossary term: write the first use of a new term in bold: `**primary source**`. The glossary entry carries the definition (below). Do not add the definition twice in the lesson unless it helps the sentence.

## Glossary file

`src/content/glossary/m<N>.json`: an array, at least 8 terms per module.

```
[ { "id": "primary-source", "term": "primary source", "def": "At most 240 characters, one plain sentence or two.", "lesson": "page-slug-of-the-lesson-that-first-teaches-it" } ]
```

## Question bank (module test)

`src/content/coursebank/m<N>.json`: an array of at least 25 questions: at least 12 `mc`, 5 `tfr`, 3 `order`, 3 `match`. Every question has `id` (`m1-q01`), `lesson` (the page slug of the lesson where the answer is taught, for the review screen), `type`, and:

- `mc` and `tfr`: exactly as in lesson checks above.
- `order`: `{ type: "order", q: "Put these steps in order, first to last.", items: ["first", "second", "third"], why: "..." }` with `items` in the CORRECT order (3 to 6). The engine shuffles them.
- `match`: `{ type: "match", q: "Match each ...", pairs: [{ left: "...", right: "..." }, ...], why: "..." }` (3 to 5 pairs). The engine shuffles the right-hand side.

Do not reuse a lesson check question word for word in the bank: use new wording, or test the idea from a new angle. Spread questions over all the lessons. Do not let one correct option always be the longest, or the first.

## Exercises

`src/content/courseex/m<N>.json`: an array. Every exercise has `id` (`m1-sort-kinds`, must start with the module), `type`, `title` (at most 60 characters), `prompt` (plain instruction). At least one exercise per module, and across modules 1 to 4 at least four different types. Each type:

- `sort` (drag and sort into buckets): `buckets: [{id, label, hint?}]` (2 to 5), `cards: [{text, bucket, why}]` (6 to 14).
- `spot` (spot the error in a paragraph): `segments: [{text, error: true|false, why}]`, 4 or more, in reading order, joined with spaces. `why` is required where `error` is true; add it to correct segments too when it helps.
- `headline` (build a headline): `brief` (the facts the headline must report), `slots: [{label, options: [{text, good, why}]}]` (2 to 4 slots, 3 or 4 options each, exactly one `good` per slot). The learner picks one option per slot and sees the headline assembled; optional `maxWords`.
- `rank` (rank sources by strength): `items: [{text, why}]` (4 to 7), written strongest first. Optional `top` and `bottom` labels.
- `frontpage` (tap the parts of a front page): `tasks: [{ask, part, why}]` (3 or more). `part` is one of: masthead, folio, headline, deck, byline, photo, caption, lead, subhead, pullquote, sidebar, index, advert, weather, jump. The page shows a made-up front page ("Made up for practice").
- `fixlead` (fix the lead): `weak` (the weak opening), optional `problem`, `options: [{text, good, why}]` (3 or 4, exactly one good), optional `model` (a model answer shown after).
- `notes` (a "Try it" worksheet saved on the device): `prompts: [{id, label, hint?}]`.

Every exercise works by touch and keyboard, and has a no-JavaScript fallback that shows the task and the answers.

## Fact ledger

`docs/course-facts.md` has one row per factual claim in the lessons, tests and exercises: definitions, laws, court cases, history, statistics, rules of thumb stated as fact. Columns: `ID | Module and lesson | Claim (as written) | Primary source (link) | Independent source 1 (link) | Independent source 2 (link) | Checked (date) | Verdict (kept, softened, removed) | Note`. For a calculation: a code check and a hand check instead of the two independent sources. Read the sources: open the pages and confirm the claim is on them. A claim that fails is removed or rewritten as advice. IYP rules ("IYP's rule: ...") need no outside source but are listed with the rule's source in IYP's own documents (`src/content/pages/writing-competition.md`, `student-agreement.md`, `editorial-ethics-policy.md`, `how-it-works.md`), and the ledger says which.

Course A agents write `docs/course-facts-m<N>.md` for their module (same columns); the pieces are joined into `docs/course-facts.md`.

## Engine behaviour (for the pages and script)

- Progress, answers and notes are kept in `localStorage` under `iyp-course-v2`, inside try/catch; if storage is blocked say so kindly and let the learner continue. The old `iyp-course-v1` key is removed once.
- Locked path. Lessons in a module open in order. A lesson is done when every check is answered correctly (explanation after any wrong answer, retry at once). Lesson N+1 opens when lesson N is done. The module test opens when the module's last lesson is done. Module N+1 opens (its first lesson) when module N's test is passed. A locked page typed into the address bar shows a polite "not open yet" message with a link to where to continue, and does not show the lesson.
- Module test: 10 questions drawn at random from the bank, options shuffled, 80 per cent to pass (8 of 10), unlimited retakes, a fresh draw each time, a review screen listing what to revisit (lesson links). Order and match questions count as one question each.
- No JavaScript: lesson text is readable, exercises show their task and answers, and a clear message says the checks and tests need JavaScript.
- A module with no lessons yet appears on the course map as locked "Coming in the next update" (all eight are now written).
- After module 8's lessons: the capstone (opens with module 8's test), then the final exam (opens when every module test is passed and the capstone is done; stored as `tests.final`), then the certificate (opens when the exam is passed; the date is the day she first passed, Africa/Johannesburg). Anonymous counter events are sent once each (see docs/COURSE-COUNTER.md).
