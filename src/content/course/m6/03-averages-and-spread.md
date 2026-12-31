---
module: 6
order: 3
page: averages-and-spread
title: "Averages and spread"
minutes: 5
description: "Find the mean, median, mode and range, see how one very large value drags the mean, and always say which average a headline is using."
objectives:
  - Calculate the mean, median, mode and range of a small set
  - Explain why one very large value can make the mean misleading
  - Choose and name the average that fits the question
checks:
  - type: mc
    q: "A made-up report lists the number of books four members borrowed last month: 4, 6, 9 and 15. What is the median?"
    options:
      - { text: "8.5, the total of 34 divided by 4", correct: false, why: "That is the mean. It is a correct mean, but the question asked for the median." }
      - { text: "7.5, the middle of the two middle values, 6 and 9", correct: true, why: "With an even number of values, the median is halfway between the two middle ones: 6 plus 9, divided by 2." }
      - { text: "6, because it is the second value", correct: false, why: "The median is the middle of the ordered values. With four values, no single value is in the middle." }
  - type: mc
    q: "A made-up report says households in a small town pay an average of R950 a month for transport. Three households pay R4,000 or more, and most pay under R500. Which is the best question to ask?"
    options:
      - { text: "Is that the mean or the median, and what is the middle value?", correct: true, why: "A few large values pull the mean up. Knowing which average was used, and the median, shows what most households pay." }
      - { text: "Is the figure rounded to the nearest rand?", correct: false, why: "Rounding is a small matter here. The bigger risk is that the average does not describe most households." }
      - { text: "Is the average the same as the total?", correct: false, why: "An average is a total divided by a count. The question is which average and whom it describes." }
  - type: tfr
    q: "The mean is always the best average to report."
    answer: false
    whyTrue: "The mean uses every value, but one extreme value can pull it far from what is typical."
    whyFalse: "Correct. The best average depends on the question and on the spread of the figures."
    reasons:
      - { text: "When a few values are very large or very small, the median describes the typical case better.", correct: true, why: "The median is the middle value, so extreme values do not move it much." }
      - { text: "The mean is hard to calculate, so reporters avoid it.", correct: false, why: "It is easy to calculate. The problem is what it can hide." }
      - { text: "The median uses every value, so it is always more accurate.", correct: false, why: "The median does not use every value's size. It uses their order." }
exercises: [m6-notes-averages]
---
"The average" sounds like one number. It is really a family of numbers, and they can tell different stories about the same data. Your job is to say which one you are using.

## Three averages

- The **mean** is the total divided by the number of values.
- The **median** is the middle value when the values are put in order. If there are two middle values, the median is halfway between them.
- The **mode** is the value that appears most often.

The **range** is the largest value minus the smallest. It shows how spread out the values are.

:::practice
The made-up Tinderwood Bus Service Report lists how many minutes late the first bus from Central Station was on nine weekday mornings: 1, 2, 2, 3, 3, 3, 4, 5 and 47. The 47 was a day a bus broke down.

The total is 70 minutes over 9 mornings, so the mean is 7.8 minutes. The middle value, the fifth of nine, is 3 minutes, so the median is 3. The mode is 3, which appears three times. The range is 47 minus 1, which is 46.

Take out the 47 and the mean falls to 2.9 minutes. The median stays at 3. One value moved the mean by almost 5 minutes and did not move the median at all.
:::

::fig{name="numbers-mean-median" alt="A number line from 0 to 50 minutes with nine dots for the nine mornings. Eight dots sit between 1 and 5 minutes and one sits at 47. A marker at 3 is labelled median and a marker at 7.8 is labelled mean."}

## Which average, for which question

A headline that said "The average bus is nearly 8 minutes late" would be true of the mean. It would also mislead. On eight of nine mornings the bus was 5 minutes late or less. A fairer sentence would say that the typical morning was 3 minutes late, and that one morning was 47 minutes late.

The mean fits when the total matters, such as the average number of passengers per bus when you want to plan the total. The median fits when you want the typical case and a few values are very large or very small, as with pay. The mode fits when you want the commonest value or a category.

There is no rule that says one is correct. There is a rule that says you name the one you used.

:::example{source="Statistics South Africa, Monthly earnings in South Africa, 2017 to 2022 (report 02-11-20), Table 1.1 and introduction" url="https://www.statssa.gov.za/publications/02-11-20/02-11-202022.pdf" date="2026-12-31"}
The report says Stats SA will publish only medians and other quantiles for earnings, because they describe the spread of earnings well and are more stable over time. For employees in 2022 it gives a median of R5,417 a month. It also gives the level that a quarter of employees were above, R15,000, and the level that 5% were above, R35,000. The top 5% level is about 6.5 times the median. That spread is why one "average" would hide a lot.
:::

## Spread: more than one number

An average alone says nothing about spread. Two sets can have the same median and very different spreads. The range is quick to find, but one extreme value can set it, as the 47 did. A better habit is to give the middle and some of the ends. The same report gives the earnings level that a quarter of employees were below, R3,467, and the level that a quarter were above, R15,000. So the middle half of employees earned between those two levels.

:::example{source="Statistics South Africa, Census 2022 statistical release (P0301.4), section 2.6" url="https://www.gov.za/sites/default/files/P03014_Census_2022_Statistical_Release.pdf" date="2026-12-31"}
The release defines the median age as the age above which one half of the population is located and below which the other half is located. It gives a national median age of 28 years in 2022, against 25 years in 2011. A median age of 28 does not mean everyone is about 28. It means half the people are younger and half are older.
:::

:::keyidea
An average is a summary, not a fact about each person or place. Say whether it is the mean, the median or the mode, and look at the spread before you report it.
:::

:::editor
When I see "average" in a draft I write "which one?" in the margin. If the writer cannot say, I ask for the table again.
:::

:::tryit
Eleven riders took these numbers of rides last week (made up): 2, 3, 4, 4, 5, 5, 5, 6, 7, 9 and 40. Work out the mean, the median and the mode. Which of the three would you quote to say what a typical rider does?
:::
