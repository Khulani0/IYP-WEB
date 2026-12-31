---
module: 6
order: 1
page: counts-shares-and-rates
title: "Counts, shares and rates"
minutes: 6
description: "Ask 'of what?' about every number. Turn a count into a share or a rate per 100, per 1,000 or per 100,000, and compare places of different sizes fairly."
objectives:
  - Ask "of what?" about every number you meet
  - Turn a count into a share or a rate
  - Compare places of different sizes by using the same base
checks:
  - type: mc
    q: "A made-up council member says, \"Hilltop Branch is the least used library, because it had the fewest visits.\" Hilltop had 22,400 visits and 3,200 residents in its ward. Main Library had 86,000 visits and 21,500 residents. What is the best next step?"
    options:
      - { text: "Agree, because 22,400 is smaller than 86,000", correct: false, why: "The count is smaller, but the ward is much smaller too. A count alone cannot show which library is used least." }
      - { text: "Divide each branch's visits by the residents of its ward, then compare", correct: true, why: "That gives visits per resident: 7.0 at Hilltop and 4.0 at Main Library. On that fair basis Hilltop is used more, not less." }
      - { text: "Add the two counts together so the total looks bigger", correct: false, why: "Adding counts does not remove the difference in ward size. You need to put the visits on the same base." }
  - type: tfr
    q: "A bus route with more breakdowns is always the less reliable route."
    answer: false
    whyTrue: "That ignores how far each route runs. A long route can have more breakdowns and still break down less often for each kilometre."
    whyFalse: "Correct. A count of breakdowns says nothing until you know how much driving the buses did."
    reasons:
      - { text: "Breakdowns are never recorded, so they cannot be compared.", correct: false, why: "They can be recorded and compared. The problem is the base, not the record." }
      - { text: "A bigger count always means the route is better run.", correct: false, why: "A bigger count says nothing about how well a route is run. It only says how many." }
      - { text: "The routes may cover very different distances, so a rate per kilometre is fairer than a count.", correct: true, why: "In the practice example, the route with 14 breakdowns had fewer for each 100,000 kilometres than the route with 9." }
  - type: mc
    q: "The unemployment rate is the number of unemployed people divided by which group?"
    options:
      - { text: "Everyone who lives in South Africa", correct: false, why: "That whole would include children and people who are not looking for work. It is not the base Stats SA uses." }
      - { text: "Everyone of working age, including people not looking for work", correct: false, why: "That is the base for the participation rate. The unemployment rate uses the labour force, which is smaller." }
      - { text: "The labour force: people who are employed plus people who are unemployed", correct: true, why: "Stats SA defines the unemployment rate as the proportion of the labour force that is unemployed." }
exercises: [m6-sort-count-share-rate, m6-notes-library-table]
---
A number on its own tells you very little. "86,000 visits" sounds large. Is it? It depends on how many people could have visited. This lesson gives you one habit: for every number, ask **of what?**

## Three ways to say "how much"

A **count** is a number of things: 86,000 visits, 14 breakdowns, about 7.8 million unemployed people. Counts show size.

A **share** is a part of a whole, written as a percentage. If 4,515 of 21,500 residents are library members, the share is 21.0%. Divide the part by the whole, then multiply by 100.

A **rate** compares a count with a base, often a number of people, a distance or a period of time. "Visits per resident" and "breakdowns per 100,000 kilometres" are rates. The base is called the **denominator**: the number you divide by. The count on top is the numerator.

Counts show size. Shares and rates allow comparison. Comparing places of different sizes by counts alone is not a fair comparison.

## Choose a base that gives a readable number

Rates are written "per 100", "per 1,000" or "per 100,000". The choice only makes the number easy to read. A rate of 0.004 visits per resident is hard to picture. Written as 4 visits per 1,000 residents, it is clear. Per 100 is the same as a percentage. Health statistics often use per 100,000. A **per person** figure, also called per capita, divides by the number of people.

Whichever base you pick, state it in the sentence.

:::practice
The Tinderwood Library Services Report 2025/26 (made up) gives each branch's visits and the residents of the ward it serves.

| Branch | Residents | Visits | Visits per resident |
|---|---|---|---|
| Main Library | 21,500 | 86,000 | 4.0 |
| Riverside Branch | 7,800 | 46,800 | 6.0 |
| Hilltop Branch | 3,200 | 22,400 | 7.0 |

Main Library has 55.4% of all 155,200 visits, but 66.2% of the residents of the three wards live in its ward. Hilltop has 14.4% of the visits from 9.8% of the residents. The branch with the most visits has the fewest visits per resident.
:::

::fig{name="numbers-denominator" alt="Three rows, one for each library branch. Each row shows the count of visits on the left and, after a division sign and the number of residents, the visits per resident on the right: Main Library 86,000 visits gives 4.0, Riverside Branch 46,800 gives 6.0, Hilltop Branch 22,400 gives 7.0."}

## Same count, different whole

The same count can describe different shares. Always find which whole was used. If a report says "9 in 10", ask: 9 in 10 of what? All households, or only households that answered?

:::example{source="Statistics South Africa, Quarterly Labour Force Survey, Quarter 4: 2025, Table A and concepts (page 18)" url="https://www.statssa.gov.za/publications/P0211/P02114thQuarter2025.pdf" date="2026-12-31"}
Table A gives, in thousands, 7,836 unemployed people and a labour force of 24,935. The release defines the unemployment rate as the proportion of the labour force that is unemployed, and prints 31.4%. Divide 7,836 by 24,935 and you get 0.314. The working-age population (15 to 64 years) is 42,068 thousand. The same 7,836 thousand are 18.6% of that larger group. Which whole you divide by changes the answer. Stats SA writes a decimal comma, so its own release prints 31,4% where this course writes 31.4%, and it puts a space in thousands, such as 24 935.
:::

The release is careful to name its whole. Your sentence must do the same: "the unemployment rate, the share of people in the labour force who are unemployed, was 31.4%."

## Counts are not wrong

Counts have a use. When a report says 14 breakdowns, that is a fact you can state. The mistake is using a count to compare places that differ in size or in how much work they did.

:::practice
The Tinderwood Bus Service Report 2025/26 (made up) says Route 1, the city loop, had 9 breakdowns over 180,000 kilometres. Route 2, the north road, had 14 breakdowns over 560,000 kilometres. Route 2 has 5 more breakdowns. Per 100,000 kilometres, Route 1 had 5.0 and Route 2 had 2.5.
:::

:::watchout
Do not call a small base "the whole". If a survey asked only 200 riders at one stop, "63% of riders" means 63% of those 200 people, not of all riders in Tinderwood.
:::

:::editor
In my notes I write the "of what" in brackets next to every figure, such as "31.4% (of the labour force)". It takes seconds, and it stops me writing a sentence I cannot defend.
:::

:::tryit
Look at the Practice Pack's Table 1. Write the share of households with a communal tap in 2025/26 as a percentage of all households, then as a number per 1,000 households. Check that the two answers say the same thing.
:::
