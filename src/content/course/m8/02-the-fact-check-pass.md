---
module: 8
order: 2
page: the-fact-check-pass
title: "The fact-check pass"
minutes: 6
description: "Check every name, date, number and claim against your research record, redo every sum, and learn what to do when a check fails."
objectives:
  - Check each claim in a draft against its row in the research record
  - Redo calculations and tell a change in percentage points from a change in per cent
  - Decide what to change when a check fails
checks:
  - type: mc
    q: "A draft says a share \"rose 2.4%\", from 25.2% to 27.6%. What should the sentence say?"
    options:
      - { text: "It rose 2.4 percentage points, from 25.2% to 27.6%", correct: true, why: "When you compare two percentages, the difference between them is measured in percentage points." }
      - { text: "It rose 2.4%, because 27.6 minus 25.2 is 2.4", correct: false, why: "The subtraction is right, but the unit is not. A rise of 2.4% would mean 25.2% became about 25.8%." }
      - { text: "It rose 25.2%, because that is where it started", correct: false, why: "The starting value is not the change. The change is the difference between 25.2% and 27.6%." }
  - type: tfr
    q: "When your sum does not match your sentence, you should change your research record to match the sentence."
    answer: false
    whyTrue: "That would hide the error. The record shows what the source says, so it is not the thing to adjust."
    whyFalse: "Correct. The record shows what the source says. You change the article so that it matches the evidence."
    reasons:
      - { text: "The record should show what the source says, so the article has to change to match it.", correct: true, why: "If you edit the record to fit the article, the check proves nothing. Evidence comes first and the sentence follows." }
      - { text: "A research record cannot be changed once you have started writing.", correct: false, why: "You can correct a record if you copied a figure wrongly. You do that by reading the source again, not to fit a sentence." }
      - { text: "Sentences are always right because you wrote them carefully.", correct: false, why: "Careful writing does not make a sentence accurate. The check exists because sentences can be wrong." }
  - type: mc
    q: "You cannot find any row in your research record that supports a sentence in your draft. What do you do?"
    options:
      - { text: "Keep it, because you are fairly sure you read it somewhere", correct: false, why: "A claim you cannot trace to a document cannot be checked by you or by an editor." }
      - { text: "Add a row now and write down that you have checked it, to finish the record", correct: false, why: "A row written without opening the source is a false record. A check means you read the source." }
      - { text: "Look again in the documents you used. If you cannot find it, cut the sentence", correct: true, why: "If you cannot point to the page, the claim is not yet evidence. Find the source or remove the claim." }
exercises: [m8-spot-fact-check, m8-sort-check-result]
---
Editing for style can make a wrong sentence read better. The **fact-check pass** is a separate read of your draft with one job: to make sure that every claim in it matches your evidence. It comes after you have finished cutting and rewording, because editing can change facts. Shortening "from 118,400 in 2024/25 to 129,300" might drop a year. Repeat the pass after any last change.

## What to check

Keep your research record open next to the draft and go through it one sentence at a time. Look for six kinds of claim.

- **Names.** The exact names of organisations, documents and places.
- **Dates and periods.** A report's "2025/26" may mean 1 July to 30 June, not a calendar year.
- **Numbers and units.** Thousands, millions, per cent, rand. A figure in rand million is not a figure in rand.
- **Comparisons.** Words such as "doubled", "most", "almost a fifth", "the highest". Each one hides a sum.
- **Causes.** Any "because" or "led to". Does a document say it, or did you assume it?
- **Who said what.** A report that "shows" a figure is not a report that "proves" a reason.

::fig{name="editing-fact-check-loop" alt="A flow of boxes joined by arrows: pick one claim in the draft, find its row in the record, open the source and compare the name, date, unit and figure, redo any sum yourself, then ask whether the article matches the source. Yes: tick it and go to the next. No: change the article, not the evidence."}

For each claim, find its row, open the source again and compare. Do not trust your memory of what the source said.

## Redo every sum

Every figure that you worked out yourself, such as a rise, a share or a difference, must be calculated again, from the source figures, on paper. Do it fresh and do not copy your old working. Then check that the result matches the sentence. Module 6 covered how to count and compare. Here you are using it as a last test.

The commonest slip is mixing up a change in per cent with a change in **percentage points**. A percentage point is the difference between two percentages. A value of 10% that falls by 1 percentage point becomes 9%. A fall of 1% would give 9.9%.

:::practice
Made-up figures from a "Tinderwood Library Services Report 2025/26". Each year runs from 1 July to 30 June. In 2024/25: 118,400 books borrowed, 8,000 registered members, 31,700 residents of the three wards. In 2025/26: 129,300 books, 8,975 members, 32,500 residents. The report gives no reasons for any change.

A learner's draft says: "Loans rose by almost a fifth." The sum is (129,300 minus 118,400) divided by 118,400, which is 9.2%. A fifth is 20%. The article must change to 9.2%.

The draft says: "The share of residents who are members went up 2.4%." The shares are 25.2% (8,000 divided by 31,700) and 27.6% (8,975 divided by 32,500). The difference is 2.4 percentage points.

The draft says: "Each member borrowed more books." Loans per member were 14.8 in 2024/25 (118,400 divided by 8,000) and 14.4 in 2025/26 (129,300 divided by 8,975). The average fell slightly. The sentence is wrong.
:::

## When a check fails

The rule is simple: change the article, not the evidence. If the source says 129,300 and you wrote 129,000, your article changes. Never alter a row of your record, or a figure from the source, so that it fits a sentence you like.

Sometimes two sources disagree, or you cannot be sure. Then say so in the article, or leave the claim out. Two websites that repeat one press release are copies of one source, not two checks. The Press Council's guide to its Code points out that you can "corroborate" a lie by finding another source that repeats it. Verifying means establishing that something is true.

:::example{source="Press Council of South Africa, Press Code (effective 1 September 2022), clauses 1.7 and 1.9" url="https://presscouncilsa.org.za/wp-content/uploads/2024/08/Press-Code_Eng.pdf" date="2026-12-31"}
Clause 1.7 says the media should verify the accuracy of doubtful information if practicable, and if that is not possible, say so. Clause 1.9 says to state where a report is based on limited information. They are the professional version of "check, and tell the reader what you could not check".
:::

## Check the source list

Last, check your list of sources against the article. Every document named in the article should be on the list, and every document on the list should be used in the article. Each entry should have its organisation, title, date and a link that opens the right document.

:::watchout
Do not fix a mismatch by changing the research record, and do not tick a claim as checked unless you have opened the source. A check you did not do is worse than no check, because you will stop looking.
:::

:::editor
I trust a number only after I have worked it out myself from the table. The sentence that "looks right" is the one that has caught me out.
:::

:::tryit
Pick five numbers in your draft. For each one, write down the row in your research record, the page or table in the source, and your own calculation if there is one. If you cannot fill in all three, the number is not checked yet.
:::
