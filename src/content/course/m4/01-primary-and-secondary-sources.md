---
module: 4
order: 1
page: primary-and-secondary-sources
title: "Primary and secondary sources"
minutes: 6
description: "Learn what primary, secondary and tertiary sources are, why journalists go back to the original, and why a source that repeats another counts once."
objectives:
  - Tell a primary source from a secondary and a tertiary source
  - Explain why a journalist goes back to the primary source
  - Recognise when several sources are really one source
checks:
  - type: mc
    q: "You want to know how many households in Tinderwood used piped water in 2025/26. Which is the primary source?"
    options:
      - { text: "Table 1 of the Tinderwood Water Services Report 2025/26", correct: true, why: "The report is where the municipality first published the household counts, with a note on how they were made." }
      - { text: "A local news story that reports the figure from the report", correct: false, why: "The story is secondary. It repeats the counts, and it may round them or leave out the method." }
      - { text: "An online encyclopedia entry about the town of Tinderwood", correct: false, why: "An encyclopedia is a tertiary source. It sums up other sources, so you follow it back to the document." }
  - type: tfr
    q: "Three websites repeat the same press release. A journalist now has three sources."
    answer: false
    whyTrue: "Not quite. Counting the copies makes the claim look stronger than it is."
    whyFalse: "Correct. Copies of one announcement do not add evidence."
    reasons:
      - { text: "All three took the claim from one place, so it is one source with three copies.", correct: true, why: "The evidence goes back to the press release, and it is only as strong as that release." }
      - { text: "Websites are never a source of information, so none of the three can count as one.", correct: false, why: "Websites can hold primary documents. The problem here is that the three are copies, not that they are websites." }
      - { text: "A press release can never be used in a story, so all three are useless.", correct: false, why: "It can be used, as evidence of what an organisation said. It is not proof that the claim is true." }
  - type: mc
    q: "Why does a journalist go back to the primary source instead of trusting a summary?"
    options:
      - { text: "Summaries are always wrong, so a journalist should never read them at all.", correct: false, why: "Many summaries are accurate. The point is that you cannot know until you check." }
      - { text: "Each retelling can drop a unit, a date or a warning from the original.", correct: true, why: "The original shows the exact wording, the period covered and the method." }
      - { text: "Primary sources are always true, so there is no need to check anything else.", correct: false, why: "A primary source can be wrong or one-sided. It is closer to the evidence, not automatically correct." }
exercises: [m4-sort-source-types]
---
Every claim in a story comes from somewhere. A reporter's first question about any claim is: where did this come from? The answer tells you how much weight the claim can carry.

## Three kinds of source

A **primary source** is original material. It was made at the time, by someone directly connected to the events, or it is the first place where the information or results were published. A law's text, a budget table, a statistics release and a council's own report are primary sources for what they record.

A **secondary source** is made later by someone who studies, reports on or explains primary sources. A news article about a report is secondary. So is a textbook.

A **tertiary source** gathers and sums up other sources. Encyclopedias, dictionaries and almanacs are examples. They help you get started. In a story, you go to the source they point to.

The label depends on your question. A news article is a secondary source for a statistic it quotes. For the question "What did this newspaper report on 12 November?", the same article is a primary source.

::fig{name="research-source-chain" alt="A chain of four boxes joined by arrows. From left to right: the original document, a news report about it, a social media post repeating the report, a screenshot of the post. A note says the further along the chain, the more can be lost."}

## Why go back to the primary source

Each time a fact is passed on, something can be lost. A number is rounded, a date is dropped, "may" becomes "will", a warning disappears. The primary source shows you the exact wording, the period covered, the unit and the method.

:::example{source="Statistics South Africa, Quarterly Labour Force Survey, Quarter 3: 2025 (statistical release P0211)" url="https://www.statssa.gov.za/publications/P0211/P02113rdQuarter2025.pdf" date="2026-12-31"}
Statistics South Africa published this release on 11 November 2025. It gives the official unemployment rate for July to September 2025 as 31,9%. A reader who sees only that figure in a headline misses what the release says on its first page: the survey questionnaire was revised that quarter, and the new estimates of informal sector employment cannot be compared with earlier quarters. The note names the informality estimates. It does not say the headline unemployment rate is affected. A journalist who goes back to the release finds that note. Newer releases exist, so use the latest one.
:::

## A source that repeats another is one source

Suppose you find the same claim on five websites. Do you have five sources? Only if the five found it separately. If they all copied one announcement, you have one source and four copies.

:::practice
On 3 August 2026 the Office of the Mayor of Tinderwood issues a press release, "Water for all in Tinderwood". It says 95% of households now have water. A news site, a community page and a radio website all repeat the 95%.

That is one source: the press release. To learn more, you need a different document, such as the Water Services Report, which holds the household counts and says how they were made.
:::

## Primary does not mean true

A primary source is closer to the evidence. It can still be wrong, incomplete or one-sided. The Tinderwood press release is a primary source for what the mayor's office wants people to know. It is not proof that the claim is correct.

So you do two things. You read the primary source for its own detail, such as tables and notes. And you compare it with other documents made separately.

:::watchout
"Primary" says where a document sits in the chain. It does not say how reliable it is.
:::

:::editor
When a story says "a report found", I look for the report. If I cannot name it, I treat the claim as unchecked.
:::

:::tryit
Pick one claim from a news story you have read. On paper, write the claim. Under it, write the kind of document the writer probably used (a statistics release, a law, a report) and one thing you would look for in it. Do not contact anyone.
:::
