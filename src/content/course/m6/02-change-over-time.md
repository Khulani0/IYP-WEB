---
module: 6
order: 2
page: change-over-time
title: "Change over time and inflation"
minutes: 7
description: "Work out percent change from the starting figure, tell percentage points from per cent, compare like with like, and read prices in real terms with the CPI."
objectives:
  - Calculate a percent change and a change in percentage points
  - Explain why a change of definition makes two figures unfit to compare
  - Use a price index to compare money amounts from different years
checks:
  - type: mc
    q: "In a made-up report, a museum ticket rose from R20 to R26. What is the percent change?"
    options:
      - { text: "30.0%, because the R6 rise is divided by the old price, R20", correct: true, why: "Percent change divides the change by the starting figure: 6 divided by 20 is 0.30." }
      - { text: "23.1%, because the R6 rise is divided by the new price, R26", correct: false, why: "This divides by the wrong figure. The base for a change is where you started, not where you ended." }
      - { text: "6%, because the ticket rose by R6", correct: false, why: "R6 is the change in rand. A percentage needs a base: R6 out of R20." }
  - type: mc
    q: "A made-up report says the share of trips paid by card went from 38% to 50%. Which sentence is correct?"
    options:
      - { text: "The share rose by 12%", correct: false, why: "12% would be a change measured against 38. That is 31.6%, a different figure." }
      - { text: "The share rose by 50%", correct: false, why: "50% is the new share itself, not the change." }
      - { text: "The share rose by 12 percentage points", correct: true, why: "Take one share from the other: 50 minus 38 is 12 percentage points." }
  - type: tfr
    q: "If a bus fare in rand rose from one year to the next, the bus became more expensive in real terms."
    answer: false
    whyTrue: "A rise in rand does not settle it. If prices in general rose faster, the fare fell compared with other things."
    whyFalse: "Correct. You must compare the fare's change with the change in prices in general."
    reasons:
      - { text: "Rand amounts cannot be compared across years at all.", correct: false, why: "They can be compared once you adjust them with a price index." }
      - { text: "Real terms means adjusted for price changes, so the fare must be set against a price index.", correct: true, why: "A fare that rises 3% when prices in general rise 5% has become cheaper in real terms." }
      - { text: "Fares cannot be compared with a price index.", correct: false, why: "A fare is a price like any other, and you can set its change against the change in a price index." }
exercises: [m6-spot-bus-press]
---
Much news about numbers is about change. The arithmetic is short, but it is easy to start from the wrong figure or to compare things that are not alike.

## Percent change: start from where you began

**Percent change** is the change divided by the starting figure, times 100. In symbols: (new minus old) divided by old, times 100.

:::practice
The Tinderwood Bus Service Report (made up) gives the adult single fare on 1 January each year. In 2022 it was R12.00. In 2026 it was R15.00. The rise is R3.00. Divide by the starting fare: 3.00 divided by 12.00 is 0.25, so the fare rose by 25.0%.

The way back is different. A fall from R15.00 to R12.00 is R3.00 out of a starting R15.00, which is 20.0%. A rise of 25% needs a fall of 20% to undo it.
:::

## Per cent and percentage points

When you compare two percentages, subtract them. The answer is in **percentage points**. A **percent change** is a relative change measured against the starting percentage.

:::practice
The made-up report says 38% of trips were paid by card in 2023/24 and 50% in 2025/26. The change is 12 percentage points. As a percent change it is 12 divided by 38, which is 31.6%. Both are true and they answer different questions, so say which you mean.
:::

::fig{name="numbers-percent-points" alt="Two horizontal bars on the same 0 to 100 scale. The first bar is filled to 38 and labelled 2023/24. The second is filled to 50 and labelled 2025/26. A bracket over the gap between 38 and 50 reads plus 12 percentage points, and a line below reads that is 31.6% more than 38."}

:::example{source="Statistics South Africa, Quarterly Labour Force Survey, Quarter 4: 2025, page 2" url="https://www.statssa.gov.za/publications/P0211/P02114thQuarter2025.pdf" date="2026-12-31"}
The release says the unemployment rate decreased by 0.5 of a percentage point to 31.4% in the fourth quarter of 2025. Table A gives 31.9% for July to September 2025. Measured against 31.9 the fall is 1.6%, but the release uses percentage points, the clearer choice for a rate.
:::

## Like with like

A change only means something if both figures were measured the same way. Always read the note on method.

:::practice
Table 2 of the made-up bus report gives passenger trips in thousands: 640 in 2021/22, 700, 752, 905 and 940 in 2025/26. Its note says that until 2023/24 drivers counted trips on a tally sheet, and from 2024/25 a tap-card machine counted them, including children who travel free.

From 2021/22 to 2025/26 the rise is 46.9%, but that mixes two ways of counting. Within the old method, 2021/22 to 2023/24 is up 17.5%. Within the new method, 2024/25 to 2025/26 is up 3.9%. The jump from 752 to 905 is 20.3%, and the report gives no way to tell how much comes from the new counting.
:::

## Prices over time: money terms and real terms

A rand in 2022 buys more than a rand in 2026, because prices have risen. The **consumer price index**, or CPI, follows the cost of a basket of goods and services that households buy, each counted according to how much households spend on it. It is an **index**: a series that sets a base period to 100. An index figure of 108.1, with the base at 100, means prices, on average, are 8.1% above the base. The index is not a percentage change. You calculate the change between two index figures.

Money terms (also called nominal terms) are the amounts as they were. **Real terms** are adjusted for price changes, so that amounts from different times can be compared.

:::example{source="Statistics South Africa, Consumer Price Index, September 2026 (P0141), Tables A and B1" url="https://www.statssa.gov.za/publications/P0141/P0141September2026.pdf" date="2026-12-31"}
The index uses December 2024 as 100. Table B1 gives 103.4 for September 2025 and 108.1 for September 2026. The release defines the annual inflation rate as the change in the index compared with the same month a year earlier. So 108.1 divided by 103.4, minus 1, gives the 4.5% printed. Table B1 also gives 86.3 for January 2022 and 103.8 for January 2026. Take both index figures from the same table. The release's separate additional tables hold other indices, such as one for the total country, which give different figures for the same month.
:::

:::practice
Take the made-up fares and the real January index figures. Prices rose 20.3% from January 2022 (86.3) to January 2026 (103.8). The fare rose 25.0%. In January 2022 rand, R15.00 is worth R12.47, so the fare rose by 3.9% in real terms. It rose faster than prices, but by far less than 25%.
:::

:::keyidea
Divide a change by the figure you started from. Subtract percentages to get percentage points. Compare only figures measured the same way, and use a price index before you compare money from different years.
:::

:::example{source="Statistics South Africa, Census 2022 statistical release (P0301.4), Table 2.2 and executive summary" url="https://www.gov.za/sites/default/files/P03014_Census_2022_Statistical_Release.pdf" date="2026-12-31"}
Table 2.2 gives 51,770,560 people in 2011 and 62,027,503 in 2022, a change of 19.8%. The summary also gives a growth rate of 1.8% for the same period. They do not conflict. The first is the whole change between the two counts. The second is the size of a typical yearly step. About ten years of 1.8% a year add up to roughly a fifth.
:::

:::tryit
In the Practice Pack's Table 2, water lost fell from 41% to 33%. Write the change in percentage points, then as a percent change. Which would you put in a sentence, and why?
:::
