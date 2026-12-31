---
module: 4
order: 4
page: reading-a-long-report-fast
title: "Reading a long report fast"
minutes: 6
description: "A seven-stop method for finding what you need in a long report, what to write down, and how to avoid being fooled by a summary or a headline figure."
objectives:
  - Use seven stops to find the answer in a long report without reading every page
  - List what to write down from each figure you use
  - Check a summary against the tables and notes behind it
checks:
  - type: mc
    q: "A statistics table has the heading \"Thousand\" and shows 17 055 for employment. How many people is that?"
    options:
      - { text: "Exactly 17 055 people in total", correct: false, why: "The heading gives the unit. Ignoring it makes the number a thousand times too small." }
      - { text: "About 17 million people", correct: true, why: "17 055 thousand is 17 055 000, about 17 million. Always write down the unit with the figure." }
      - { text: "About 170 000 people", correct: false, why: "That moves the decimal the wrong way. The unit is thousands, so you multiply by 1 000." }
  - type: mc
    q: "In the Tinderwood Water Services Report, which part tells you that households are counted from billing and housing lists?"
    options:
      - { text: "The note on method under Table 1", correct: true, why: "Notes on method say what was counted and how. They are where limits are often stated." }
      - { text: "The title on the cover of the report", correct: false, why: "The title names the report. It does not describe how the counts were made." }
      - { text: "The mayor's press release about water", correct: false, why: "The press release does not explain the method. That is one reason to go back to the report." }
  - type: tfr
    q: "If the executive summary of a report says something, you can safely quote it without checking the tables."
    answer: false
    whyTrue: "A summary is shorter than the report. Quoting it without checking risks repeating a gap or a slip."
    whyFalse: "Correct. A summary chooses what to show, so you check its claims against the tables and notes."
    reasons:
      - { text: "A summary shortens, so the detail that limits a claim can be left out.", correct: true, why: "Tables, definitions and notes show the unit, the period and the method." }
      - { text: "Executive summaries are written by people who do not know the report.", correct: false, why: "Authors usually write them. The risk is shortening, not ignorance." }
      - { text: "Tables are always more reliable than text, so only tables can be quoted.", correct: false, why: "A table can also be wrong. The point is to compare the two." }
exercises: [m4-spot-press-release]
---
A government report can run to hundreds of pages. You do not read it like a novel. You read it like a map: you find where you are, then go to the part you need. Here are seven stops.

::fig{name="research-report-anatomy" alt="A long report drawn as a stack of seven labelled pages: cover, contents, executive summary, headline tables, methods and notes, last chapter, and a magnifying glass for searching within the file. Arrows show the order to visit them."}

## Seven stops

1. **Cover.** Note the title, the body that published it and the date. Note the period it covers, which is often earlier than the publication date.
2. **Contents.** This shows where things are, including lists of tables.
3. **Executive summary.** An **executive summary** is a short section at the start that sums up the main findings. Read it for the shape of the report.
4. **Headline tables and figures.** Find the table that answers your question. Note its number and page.
5. **Methods and notes.** Read what was counted, how, and what changed.
6. **The last chapter.** Conclusions, limits and recommendations often sit here.
7. **Search within the file.** Use your browser's find-in-page, usually Ctrl and F on a computer or Find in page in a phone browser's menu. A scanned PDF may not be searchable.

:::example{source="Statistics South Africa, Quarterly Labour Force Survey, Quarter 3: 2025" url="https://www.statssa.gov.za/publications/P0211/P02113rdQuarter2025.pdf" date="2026-12-31"}
The cover shows the release code P0211 and the embargo date, 11 November 2025. The contents list the tables. The introduction and Table A, on page 1, give the headline figures. The technical notes, from page 14, cover response rates, design and the reliability of estimates. The appendices run from page 20. The headline figures use the unit "Thousand", and the release writes decimals with a comma: 31,9.
:::

:::example{source="Auditor-General of South Africa, Consolidated general report on local government audit outcomes 2024-25" url="https://www.agsa.co.za/storage/app/media/reporting/mfma-2025/mfma_report_2024_25.pdf" date="2026-12-31"}
The full report has 336 pages. The executive summary, in the first pages, says 39 municipalities (15%) got clean audits in 2024-25 and that they managed about 8% of the local government expenditure budget. Two shares, two different wholes: municipalities, and money. The list of each auditee's outcome sits in annexures on the auditor's website, not in the main file.
:::

## What to write down

For each figure or fact you may use, write:

- the exact figure, with its unit and its period
- the table or page number
- the title, publisher and date of the document
- any note, definition or warning attached to it
- the address where you read it, and the day you read it

Copy numbers exactly as printed. Put a short phrase in quotation marks only when its exact words matter. Otherwise use your own words. IYP's rule is that you write every word yourself.

## Do not be fooled by the summary

A summary or headline gives the main message in few words. The risk is what is left out. Ask four questions:

- **Of what?** A percentage of what whole?
- **Compared with what?** Which year or place?
- **Is it like for like?** Did the definition change?
- **Does the detail agree?** Check the table and the notes.

:::practice
The Tinderwood press release says water leaks have been "cut in half since 2021". Table 2 of the Water Services Report shows treated water lost before it reaches a tap fell from 41% in 2021/22 to 33% in 2025/26. That is a fall of 8 percentage points, far from half. The release also says water cuts fell by more than two thirds. Table 2 shows 31 days in 2021/22 and 9 in 2025/26, but its note says that from 2023/24 a cut counts only if it lasts longer than 24 hours, not 12. The two figures are not like for like.
:::

:::watchout
A change of definition can look like a change in the world. Always read the note on method.
:::

:::field{title="How reporters ask what a figure means"}
When a note is unclear, reporters sometimes ask the publishing body or the author what a figure means. They then name that explanation in their story. Learners work only from published documents and never contact anyone.
:::

:::tryit
Look at the Tinderwood report's Table 1 in the practice pack. On paper, write the figure for households with piped water inside the home or yard in 2025/26, its unit and the sentence in the note on method that limits it.
:::
