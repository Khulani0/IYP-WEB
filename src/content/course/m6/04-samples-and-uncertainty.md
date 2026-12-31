---
module: 6
order: 4
page: samples-and-uncertainty
title: "Samples, surveys and uncertainty"
minutes: 6
description: "See how a sample is chosen, read a margin of error, spot figures that cannot support a conclusion, and tell a link between two things from a cause."
objectives:
  - Explain why the way a sample is chosen matters as much as its size
  - Read a margin of error and say what it does not cover
  - Treat small numbers, and links between two things, with care
checks:
  - type: mc
    q: "A made-up report says 126 of 200 riders, asked at Central Station between 6 am and 8 am on four weekdays, were satisfied with the bus service. Which description is best?"
    options:
      - { text: "63% of Tinderwood's residents are satisfied with the bus service", correct: false, why: "The people asked were riders at one station, not residents chosen from everyone in Tinderwood." }
      - { text: "63% of all riders are satisfied, give or take 6.7 points", correct: false, why: "A margin of error only describes a sample chosen at random. These riders were not." }
      - { text: "63% of those 200 riders were satisfied. They were found at one place and time, so they may not stand for all riders", correct: true, why: "126 of 200 is 63.0%. The sample was whoever was easy to reach, so it cannot be taken as the views of everyone who rides." }
  - type: mc
    q: "A made-up poll of 400 randomly chosen people has a margin of error of about 4.9 percentage points for a share near half. About what margin would the same kind of poll of 1,600 people have?"
    options:
      - { text: "About 1.2 points, because four times the people makes the margin four times smaller", correct: false, why: "That would be true if the margin fell in step with the sample size. It does not. It falls more slowly." }
      - { text: "About 2.5 points, because four times the people halves the margin", correct: true, why: "The margin shrinks with the square root of the sample size. Four times the sample gives half the margin." }
      - { text: "About 4.9 points, because the margin depends on the question, not the sample size", correct: false, why: "Sample size is one of the main things that sets the margin of error." }
  - type: tfr
    q: "A made-up village's street light faults rose from 2 to 4 reports. So a rate that has doubled proves that things are getting worse."
    answer: false
    whyTrue: "A doubling from 2 to 4 is two more reports. Chance alone can move such a small count by that much."
    whyFalse: "Correct. When the counts are very small, a doubling can be a change of only a few events, and chance can cause it."
    reasons:
      - { text: "Rates cannot be worked out for small places.", correct: false, why: "They can be worked out. They are just unstable when the count is small." }
      - { text: "A rate is only valid when it is worked out per 100,000 people.", correct: false, why: "The base only makes the number easy to read. Per 1,000 works here. The trouble is the tiny count." }
      - { text: "The change is only two reports, so chance alone could explain it.", correct: true, why: "With such small counts, a rate swings widely from one year to the next without any real change." }
exercises: [m6-rank-survey-trust]
---
A **survey** asks some people a question and uses their answers to say something about many. Many figures about what people think, or how many people do something, come from a sample. You need to know what a sample can and cannot tell you.

## Population and sample

The **population** is everyone you want to know about, such as every household in Tinderwood. A **sample** is the smaller group you actually ask. A sample works when it stands for the population. Two things decide that: how people were chosen and how many there were.

In a **random sample**, every member of the population has a known chance of being picked, such as drawing households from a complete list. Because chance does the choosing, you can calculate how far the answer is likely to be from the truth. In a **convenience sample** you ask whoever is easy to reach, such as people at one bus stop. You cannot calculate that distance, because the people who are easy to reach may differ from everyone else.

:::practice
The made-up Tinderwood Bus Service Report has two surveys.

Survey A asked 200 riders at Central Station on four weekday mornings between 6 am and 8 am. 126 said they were satisfied, which is 63.0%.

Survey B drew 1,200 households at random from the municipal billing list. 648 said they ride the bus at least once a week, which is 54.0%.

Survey A found people at one place and one time. Early commuters are not all riders, and nobody who gave up the bus is there to be asked. Survey B was chosen by chance from a complete list.
:::

## Margin of error

A random sample gives an estimate, not the exact figure for the population. The **margin of error** says how far the estimate is likely to be from the truth because only some people were asked. It is quoted with a **confidence level**, usually 95%. "Within 3 points, 19 times out of 20" is the same idea. The estimate plus and minus the margin makes the range to report.

For Survey B, a calculation gives a margin of about 2.8 percentage points. The range is 51.2% to 56.8%. A sentence that says "54% ride weekly" is shorter. A sentence that says "between 51% and 57%" is more honest.

Sample size matters, but with a limit. For a random sample and a share near half, a sample of 100 gives about 9.8 points, 400 gives 4.9, and 1,600 gives about 2.5. Each time the sample grows four times, the margin halves.

Two warnings. The margin covers only the error from sampling. It does not cover badly worded questions, people who did not answer, or a sample that was not random. And the margin that you would calculate for Survey A, about 6.7 points, means nothing, because Survey A was not random.

:::example{source="Statistics South Africa, Quarterly Labour Force Survey, Quarter 4: 2025, sections 8.2 and 8.6, Table G and Table 2A" url="https://www.statssa.gov.za/publications/P0211/P02114thQuarter2025.pdf" date="2026-12-31"}
The survey is household-based and uses an expected sample of about 33 000 dwelling units. Table G gives a national response rate of 87,2% for October to December 2025. Section 8.6 says that estimates based on a sample differ from what a count of everyone would give. Table 2A gives the change in the unemployment rate from the third to the fourth quarter as minus 0,5 percentage points, with a 95% range of minus 1,3 to 0,2. That range includes zero, so the survey cannot tell a small fall from no change at all.
:::

## Small numbers

A rate built on a few events is unstable. One extra event can double it.

:::practice
Quarry Hill, a made-up village of 800 people, reported 2 street light faults in 2024/25 and 4 in 2025/26. That is 2.5 faults per 1,000 residents, then 5.0. The rate doubled, a rise of 100%. The central ward, with 21,500 residents, reported 215 faults and then 236. That is 10.0 then 11.0 per 1,000, a rise of 9.8%. The Quarry Hill rise is two faults. The central ward rise is 21.
:::

Official tables also warn about this. The Labour Force Survey's tables carry a note that for all values of 10 000 or lower, the sample is too small for reliable estimates.

## A link is not a cause

Two things can move together without one causing the other. A **correlation** is a pattern in which two measures rise and fall together. Often a third factor drives both.

:::practice
Suppose a made-up report notes that the months with the most late buses are also the months when the market sells the most umbrellas. Umbrellas do not delay buses. Rain does both.
:::

:::keyidea
Ask how the people were chosen and how many there were. Quote a margin of error with the figure, and do not claim a cause from a pattern.
:::

:::watchout
A big sample does not fix a bad sample. A million people who all came from one website's readers still stand for that website's readers, not for everyone.
:::

:::tryit
Write the survey question "How satisfied are you with the bus?" in a fairer form and in a leading form. Say which answers each would push people toward.
:::
