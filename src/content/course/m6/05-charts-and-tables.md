---
module: 6
order: 5
page: charts-and-tables
title: "Reading charts and tables"
minutes: 6
description: "Read a chart's title, axis, unit, source and date. Spot a cut-off axis, a chosen start date, a pie that does not add up, and pick the chart that fits."
objectives:
  - Read a chart's title, axes, unit, source and date before its shape
  - Spot four ways a chart can mislead
  - Choose the chart type that fits a question
checks:
  - type: mc
    q: "A made-up chart shows two bars for the fares R12.00 and R15.00. The vertical axis starts at R11, and the R15 bar looks four times as tall as the R12 bar. What is the fair reading?"
    options:
      - { text: "The fare quadrupled, because the bar is four times as tall", correct: false, why: "The height shows the distance above R11, not the fare. Four times the height is not four times the fare." }
      - { text: "The fare rose by 25%. The bars look four times apart only because the axis was cut off at R11", correct: true, why: "15 divided by 12 is 1.25. With the axis cut at R11, the bars show 4 and 1, which exaggerates the gap." }
      - { text: "The chart is fair, because the numbers on the axis are correct", correct: false, why: "Correct labels do not make a fair picture. A bar chart compares bar lengths, so a cut axis misleads." }
  - type: mc
    q: "A made-up pie chart shows four slices of 40%, 35%, 20% and 15%. What is the first thing to do?"
    options:
      - { text: "Report the largest slice, 40%, because it is the biggest", correct: false, why: "Until you know the figures are right, none of the slices is safe to report." }
      - { text: "Round every slice down until the total is 100%", correct: false, why: "You should not change figures to make them fit. Find out what the real figures are." }
      - { text: "Look up the table behind the chart, because the slices add to 110%", correct: true, why: "Parts of a whole must add to 100%. When they do not, a figure is wrong or the whole is not what the chart says." }
  - type: tfr
    q: "If every number on a line chart is correct, the chart cannot mislead."
    answer: false
    whyTrue: "A chart can use true numbers and still give a false picture, for example by choosing the start date."
    whyFalse: "Correct. What the chart leaves out, and where it starts, can change the message."
    reasons:
      - { text: "Line charts are always less accurate than tables.", correct: false, why: "A line chart can be accurate. The point is that it can be drawn so as to give a false impression." }
      - { text: "The start and end dates, the axis and the scale all affect what the picture says.", correct: true, why: "The same true figures can show a fall from one start date and a rise from another." }
      - { text: "Charts are only decoration, so nobody reads them closely.", correct: false, why: "Readers do take messages from charts, which is why you check them." }
exercises: [m6-sort-chart-faults]
---
Readers often take a message from a chart before they read the text next to it. A chart is a strong claim in picture form, so you check it like any other source.

## Read the labels first

Before you look at the shape, read these:

- **Title.** What does it say the chart shows?
- **Axes and unit.** What is measured, in what unit (rand, thousand, per cent), and what are the steps?
- **Period.** From when to when? Are the intervals equal?
- **Source and date.** Who made the figures, and when? A chart with no source cannot be checked.
- **The table behind it.** The exact figures are in the table. Use the chart to find the story and the table to confirm it.

## Four ways a chart can mislead

**1. A cut-off axis.** A bar chart compares lengths, so its axis should start at zero. If it starts higher, small gaps look large.

:::practice
The made-up bus report shows fares of R12.00 in 2022 and R15.00 in 2026. On an axis from 0, the bars are 12 and 15 units tall, and the second is 1.25 times the first. On an axis starting at R11, they are 1 and 4 units, so the second looks four times as tall. The fare did not quadruple. It rose 25%.
:::

::fig{name="numbers-cut-axis" alt="Two bar charts of the made-up fares R12 and R15 side by side. On the left the axis starts at 0 and the R15 bar is a little taller than the R12 bar. On the right the axis starts at R11 and the R15 bar is four times as tall as the R12 bar. A label says both show the same numbers."}

**2. A chosen start date.** The same series can show a fall or a rise, depending on where you begin.

:::example{source="Statistics South Africa, Consumer Price Index, September 2026 (P0141), Table B2" url="https://www.statssa.gov.za/publications/P0141/P0141September2026.pdf" date="2026-12-31"}
Table B2 gives annual inflation for September of each year: 7.5% in 2022, 5.4% in 2023, 3.8% in 2024, 3.4% in 2025 and 4.5% in 2026. A chart from 2022 to 2025 shows a fall of 4.1 percentage points. A chart from 2025 to 2026 shows a rise of 1.1 points. A chart from 2022 to 2026 shows a fall of 3.0 points. All three use true figures. State the period you chose, and why.
:::

**3. Two scales on one chart.** A chart with one scale on the left and another on the right lets the maker slide the lines until they seem to follow each other. Look for two separate charts, or for the table.

**4. Size drawn by area.** If a circle is drawn twice as wide to show a figure twice as large, its area is four times as large, and the eye sees the area. Where figures are shown as circles, icons or maps, look for the printed numbers.

A pie chart has its own rule. Its slices are parts of one whole, so they must add to 100%. A pie with many thin slices is hard to read, and the guidance below advises against three-dimensional shapes.

:::example{source="UK Government Analysis Function, Data visualisation: charts (guidance for statistics producers)" url="https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/" date="2026-12-31"}
The guidance advises against breaking the numerical axis on bar charts, uses pie charts only for five categories or fewer, and recommends line charts for change over time. It advises giving the specific data source for each chart, and says it does not generally recommend dual-axis charts because they are easily misread. It accepts a broken axis on a line chart when needed, provided the break is clearly marked.
:::

## Which chart for which question

- **Compare amounts across places or groups:** a bar chart, with the axis from zero.
- **Show change over time:** a line chart, with a clear start and end.
- **Show parts of a whole:** a pie chart for a few parts, or a single bar split into parts.
- **Give exact figures or many categories:** a table.
- **Show whether two measures move together:** a chart with one measure on each axis, and a warning that a link is not a cause.

:::keyidea
Read the labels, the unit, the period and the source before the shape. Check any striking picture against the table behind it.
:::

:::watchout
A chart made by a government body or a charity is still a chart someone chose to draw. Read it the way you would read a press release: it is a claim to check.
:::

:::tryit
In the Practice Pack, Table 2 gives the share of treated water lost, from 41% to 33%. Write which chart type fits best, what the axis should start at, and the title you would give so that it states the period and the unit.
:::
