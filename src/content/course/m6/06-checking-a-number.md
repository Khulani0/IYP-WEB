---
module: 6
order: 6
page: checking-a-number
title: "Checking and writing a number"
minutes: 5
description: "Recompute a figure from its inputs, check units, periods and rounding, make a sense check, record how you checked, and put a number in a sentence fairly."
objectives:
  - Recompute a figure from the inputs and compare it with the printed one
  - Check units, periods and rounding before you trust a number
  - Record how you checked a number and what it cannot show
checks:
  - type: mc
    q: "A made-up library report says visits rose from 142,000 in 2024/25 to 155,200 in 2025/26, \"up 13,200, or 8.5%\". What should you do?"
    options:
      - { text: "Divide 13,200 by the earlier year, 142,000, which gives 9.3%, and note the report's figure does not match", correct: true, why: "Percent change uses the starting figure as its base. 8.5% comes from dividing by the later year, 155,200." }
      - { text: "Accept 8.5%, because a report printed it", correct: false, why: "A printed figure is a claim. You can recompute it from the figures beside it." }
      - { text: "Average 8.5% and 9.3% and use 8.9%", correct: false, why: "You should not blend two figures. Find out which is right and why they differ." }
  - type: mc
    q: "A statistics table headed \"Thousand\" gives 7 836 for the number of unemployed people. How should you write it in a sentence?"
    options:
      - { text: "7,836 people", correct: false, why: "That ignores the heading. The table is in thousands, so the real figure is 1,000 times larger." }
      - { text: "About 78 million people", correct: false, why: "That multiplies by 10,000 instead of 1,000. Check that your answer is the right size for the place." }
      - { text: "About 7.8 million people", correct: true, why: "7 836 thousand is 7,836,000, which is about 7.8 million. Always write the unit with the figure." }
  - type: tfr
    q: "If three rounded shares add up to 99.9% instead of 100%, at least one of them must be wrong."
    answer: false
    whyTrue: "Rounding alone can leave a total 0.1 off. It does not prove an error."
    whyFalse: "Correct. Rounded figures often add to slightly more or less than the total."
    reasons:
      - { text: "Each share was rounded separately, so the small gaps can add up to 0.1.", correct: true, why: "Three thirds of 100 rounded to one decimal are 33.3, 33.3 and 33.3, which add to 99.9." }
      - { text: "Shares never need to add up to 100%.", correct: false, why: "Parts of a whole should add to 100%, apart from small rounding gaps." }
      - { text: "Rounding is always done downwards.", correct: false, why: "The usual rule is half up, so figures are sometimes rounded up and sometimes down." }
exercises: [m6-fixlead-fair-number, m6-notes-number-record]
---
You can check most numbers in a few minutes, using only the document in front of you. The habit is called **recompute and compare**: work the figure out yourself from its inputs, then compare it with the one printed.

## Recompute and compare

1. Find the inputs: the numbers the figure is built from.
2. Recompute it the way the document says it was worked out.
3. Compare. If the two agree, write that down. If they do not, find out why before you use either.

Check these five causes first: the wrong base, a different unit, a different period, rounding, or a change in definition.

:::practice
The made-up Tinderwood Library Service Report says total visits rose from 142,000 in 2024/25 to 155,200 in 2025/26, "up 13,200, or 8.5%". The rise, 13,200, is right. For the percentage, divide by the starting year: 13,200 divided by 142,000 is 0.093, or 9.3%. The report's 8.5% comes from dividing by 155,200, the later year. Cause: the wrong base.
:::

## Units and periods

Read the heading. A table marked "Thousand" gives 17 099 for employment, which is 17 099 000 people. Check whether a figure is per month or per year, and whether a year is a calendar year or runs from July to June, as the Practice Pack's years do. Two figures can only be compared if their units and periods agree.

:::example{source="Statistics South Africa, Quarterly Labour Force Survey, Quarter 4: 2025, Table A" url="https://www.statssa.gov.za/publications/P0211/P02114thQuarter2025.pdf" date="2026-12-31"}
Table A, in thousands, gives employment of 17 099, made up of the formal sector 12 303, the informal sector 3 667 and the household sector 1 129. Those three add to 17 099, so the parts match the total. The table also gives employment 17 099 plus unemployment 7 836, which makes the labour force of 24 935. The table carries the note that, due to rounding, numbers do not necessarily add up to totals. The table names its unit, its period and its rounding note, and each one matters.
:::

## Rounding and sense checks

Round at the end. If you round each step, small errors grow. This course uses the usual rule, round half up: 4.45 to one decimal place is 4.5, and 2.449 is 2.4. Rounded parts may not add to the whole: three shares of 33.3 add to 99.9. Do not change a figure to make a total fit. A short note that the figures are rounded is enough.

Then ask whether the number makes sense:

- Can a part be larger than its whole? Riverside's 46,800 visits cannot exceed the service's total of 155,200.
- Does a share fall between 0 and 100?
- Is the size right for the place? A town with 3,200 residents does not have millions of visits.
- Does another document give a similar figure?

## Number styles

Official documents differ in how they write numbers. Stats SA uses a decimal comma and a space for thousands: 31,4 and 17 099. The Practice Pack uses a comma for thousands and a point for decimals: 37,840 and 27.0. Copy a figure exactly as printed in your notes, then check which style the document uses. In your own writing, pick one style and keep to it.

## What to record

In your research record, "how I checked" for a number should say what you did: "13,200 divided by 142,000 is 9.3%; the report says 8.5%." Add "what it cannot show": "It counts visits, not different visitors, so it cannot say how many people use the library." Writing these two lines will usually tell you what your sentence may claim.

## A number in a sentence

A fair sentence gives the figure, what it is a share or count of, the period, the comparison and the source.

:::practice
Weak: "Library use has exploded in Tinderwood."

Fairer: "Visits to Tinderwood's libraries rose 9.3% in 2025/26, from 142,000 to 155,200, according to the Tinderwood Library Service Report 2025/26."

The second gives the base, the period and the source, and "rose" fits the number. "Exploded" claims more than 9.3% shows.
:::

:::keyidea
A printed number is a claim. Recompute it, check its unit, period and rounding, and write down how you checked and what it cannot show.
:::

:::editor
I trust a number most when the writer has shown me the sum. Keep your working in your notes, even for a figure you think is obvious.
:::

:::tryit
Choose one figure from the Practice Pack and write its research record line: the figure with its unit and period, how you recomputed it, and one thing it cannot show.
:::
