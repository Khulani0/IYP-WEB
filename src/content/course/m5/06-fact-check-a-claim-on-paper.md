---
module: 5
order: 6
page: fact-check-a-claim-on-paper
title: "Fact-check a claim on paper"
minutes: 7
description: "Run a fact-check in five steps, write the finding in plain words, and see why 'cannot be checked from my documents' is an honest answer."
objectives:
  - Split a claim into parts and check each part against documents
  - Compare like with like before you judge a figure
  - Write a finding in one of four plain labels
  - Explain why saying you cannot check something is honest
checks:
  - type: mc
    q: "A post says a town 'has cut crime in half'. The only document you have is a report that gives the number of reported thefts for last year and the year before, and thefts fell by 10%. What is the best finding?"
    options:
      - { text: "Supported, because crime went down and the post said it would go down", correct: false, why: "The claim is about half. A fall of 10% is not that." }
      - { text: "Not supported for thefts: the report shows a 10% fall, not half", correct: true, why: "The finding is tied to what the document covers. It names the figure, and says what the document does not cover." }
      - { text: "Cannot be checked, because the report only covers thefts and not all crime", correct: false, why: "The thefts part can be checked and it fails. Only the claim about all crime is outside the document." }
  - type: tfr
    q: "If you cannot find any document that settles a claim, you should write 'not supported' because it is probably false."
    answer: false
    whyTrue: "That treats a missing document as proof of falsehood, which it is not."
    whyFalse: "Correct. A claim can be true while your documents are silent. The honest label is 'cannot be checked from my documents'."
    reasons:
      - { text: "Not finding evidence is different from finding evidence against, and the label must show which.", correct: true, why: "'Not supported' means documents show something different. 'Cannot be checked' means you have nothing that decides it." }
      - { text: "Fact-checks are never allowed to end without a clear true or false, so you must guess.", correct: false, why: "The Press Code itself asks the media to say when information cannot be verified." }
      - { text: "Any claim without a document is true by default, because nobody has shown it false.", correct: false, why: "That is the mirror error. Without evidence you do not know." }
  - type: mc
    q: "A claim says 'spending on parks is up 50%'. A made-up table shows the parks budget rose from 20.0 to 30.0 million rand and its note says the amounts are not adjusted for price rises. Which step has the writer reached by reading the note?"
    options:
      - { text: "Finding the claim, which is the first step and was done long before the note", correct: false, why: "The claim was found at the start. The note belongs to checking the evidence." }
      - { text: "Writing the finding, because the note itself is the finding for this claim", correct: false, why: "The note helps you decide the finding. It is not the finding." }
      - { text: "Comparing like with like: checking what the figure measures before judging it", correct: true, why: "The note tells you what kind of figure it is. A fair finding says it is an unadjusted budget and not what was spent." }
exercises: [m5-spot-fact-check, m5-notes-claim-card]
---
You now have the tools: claims and evidence, tracing, pictures, patterns and framing. This lesson puts them together in one method, worked on paper from documents.

The handbook "Journalism, Fake News and Disinformation" describes fact-checking as three phases: find a claim that can be checked, find the facts by looking for the best available evidence, and evaluate the claim in light of the evidence. The basic question is "How do we know that?" Here the phases become five steps.

## Five steps

1. **Write the claim in one sentence.** Use your own words and keep the meaning.
2. **Split it into parts.** A sentence often hides several claims.
3. **Find the evidence for each part** in a document, and note the title, date and table or page.
4. **Compare like with like.** Same measure, same period, same unit, same definition.
5. **Write a finding for each part,** and say what you could not check.

## Four labels

::fig{name="verify-four-findings" alt="Four boxes: Supported, the documents agree with every part; Partly supported, some parts agree and some do not; Not supported, the documents show something else; Cannot be checked from my documents, no document I have settles it, so I say so and do not guess."}

These four labels are this course's own. Other fact-checkers use different scales.

## Worked example 1: a sentence from a press release

The Tinderwood mayor's release ends: "Tinderwood is on track to give every household clean, reliable water." Module 4 checked its earlier claims. Here is the last sentence, in parts.

- **"Every household."** The Council Water Plan sets a target of at least 90% of households with piped water inside the home or yard by 2027/28. The plan does not promise every household. *Not supported as a description of the plan.*
- **"Clean, reliable."** No document in the pack measures water quality. The only reliability measure, days with a water cut, changed its definition in 2023/24. *Cannot be checked from my documents.*
- **"On track."** This is a forecast. Past figures cannot prove it, but you can test it. Work out how many points a year each measure has moved so far, and how many a year its target needs. If the pace so far would reach the target, that supports the forecast. If not, the forecast is in doubt. Either way it is a guess about the future, so I label "on track" as cannot be checked from my documents, and I report the pace. The Practice Pack has the figures for both measures, so work them out yourself. A made-up example of the method: a share that rose from 20% to 26% in four years has moved 1.5 points a year. A target of 30% in two more years needs 2.0 a year, and the same pace would reach about 29%.

Note the step you did not take: you did not phone anyone to ask. A fact-check on paper uses what is published.

## Worked example 2: a viral post

:::practice
Made up for practice. A second Tinderwood pack. **Tinderwood Library Services Report 2025/26**, published July 2026 by the Library Services department: the municipality has three libraries, Main Library, Riverside Branch and Hilltop Branch. Items borrowed in the year:

| Year | Items borrowed |
|---|---|
| 2021/22 | 95,000 |
| 2022/23 | 101,500 |
| 2023/24 | 109,200 |
| 2024/25 | 118,400 |
| 2025/26 | 129,300 |

**Council minutes, 27 May 2026, item 9:** a proposal to merge the Riverside and Hilltop branches into one library will be considered after public participation. No merger may take effect before 1 July 2027.

**Post, 2 August 2026:** "BREAKING: council is CLOSING 2 of our 3 libraries! Nobody borrows books anymore! Share before they delete this!" It has a photo of a boarded-up building with no caption.
:::

- **"Closing 2 of our 3 libraries."** The minutes propose merging two branches into one, which would leave two libraries, and only after public participation. Closing two of the three would leave one. *Not supported.*
- **"Nobody borrows books anymore."** Loans rose every year, from 95,000 to 129,300. That is 34,300 more, a rise of 36.1%. *Not supported.*
- **The photo.** No date, no place, no photographer. *Cannot be checked from my documents.*
- **"Share before they delete this."** A pressure cue, not a claim.

## Saying "cannot be checked"

The Press Code asks the media to say when doubtful information could not be verified (clause 1.7) and when a report rests on limited information (clause 1.9). In IYP's rule, if you cannot name a document that supports a claim, you do not use it. Write it in your research record under what the evidence cannot show.

:::field{title="How fact-checkers get an answer a document does not give"}
Professional fact-checkers sometimes ask the person who made a claim for their evidence, or ask a statistics office what a figure means. Learners never contact anyone. If your documents cannot answer a part of a claim, you leave that part out and you say so.
:::

:::keyidea
Split the claim, check each part against a document, compare like with like, and give each part an honest label. "Cannot be checked from my documents" is a finding.
:::

:::editor
A fact-check that admits what it could not check is stronger than one that guesses. Readers can see where the edge of the evidence is.
:::

:::watchout
Do not stretch a finding past the documents. "Not supported" means the documents say something different, not that you dislike the claim.
:::
