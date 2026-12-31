---
module: 4
order: 2
page: documents-that-answer-public-questions
title: "Documents that answer public questions"
minutes: 7
description: "Meet the main kinds of published document, from statistics and budgets to laws, reports and research, what each can show, its limits and where to look."
objectives:
  - Name the main kinds of public document and what each is good for
  - State one limit of each kind
  - Match a question to the kind of document most likely to answer it
checks:
  - type: mc
    q: "Which document would show what Tinderwood planned to spend on pipe repairs in 2025/26?"
    options:
      - { text: "The municipality's budget for the 2025/26 year", correct: true, why: "A budget is a plan for money to be received and spent. It is the document that sets out planned amounts." }
      - { text: "The Water Services Report's table on households", correct: false, why: "That table counts households by the water they use. It says nothing about planned spending." }
      - { text: "A press release about water from the mayor's office", correct: false, why: "A press release gives the organisation's own message. The planned amount sits in the budget." }
  - type: mc
    q: "The Tinderwood Pipe Repair Policy says reported leaks on main pipes \"are to be repaired within 48 hours\". What does this show?"
    options:
      - { text: "That every reported leak was in fact repaired within 48 hours", correct: false, why: "A policy states what is meant to happen. It does not record what did happen." }
      - { text: "That the municipality has set itself a target for repair times", correct: true, why: "The policy shows an intention. Its section 4.2 says the first figure on repairs will appear in the 2026/27 report, so the results come later." }
      - { text: "That the policy is a law that everyone must obey", correct: false, why: "A municipal policy is not an Act of Parliament. Check what a document is before you call it a law." }
  - type: tfr
    q: "Not every item in a peer-reviewed journal has been peer reviewed."
    answer: true
    whyTrue: "Correct. A journal that is peer reviewed still prints some items, such as editorials and letters, that are not reviewed."
    whyFalse: "That is a common belief, but it is wrong, and it could make you trust an editorial as if it were a study."
    reasons:
      - { text: "Journals also print editorials and letters, which are usually not reviewed.", correct: true, why: "Library guides warn that the label belongs to the research articles, not to everything in the journal." }
      - { text: "Peer review means the author checked the article alone, so other items skip it.", correct: false, why: "Peer review means experts other than the author judge the work before it is published." }
      - { text: "Peer-reviewed articles are often wrong, which is why journals review only some items.", correct: false, why: "Peer review is a quality check, not a mark of error. It is also not a guarantee of accuracy." }
exercises: [m4-sort-documents]
---
Most public questions have a document behind them. How many households have water? What did the council plan to spend? What does the law require? Your job is to find the right kind of document, and to know what it cannot tell you.

::fig{name="research-document-map" alt="A map of seven labelled boxes around the words a public question: official statistics, budgets, laws and regulations, policies, reports, peer-reviewed research and archives. Each box has a short phrase saying what it answers."}

## Official statistics

**Official statistics** are figures produced using stated methods that the Statistician-General, who heads Statistics South Africa, has designated as official. Under the Statistics Act, as changed by an amendment in force from 1 October 2025, that designation is what makes statistics official. They are good for counts, rates and trends over time.

Limits: many are estimates from a sample, not a count of everyone, and definitions can change. Look for the notes. Where to look: the Statistics South Africa website, statssa.gov.za, under its publications.

:::example{source="Statistics South Africa, Quarterly Labour Force Survey, Quarter 3: 2025" url="https://www.statssa.gov.za/publications/P0211/P02113rdQuarter2025.pdf" date="2026-12-31"}
A 140-page release with a headline table, technical notes on the survey design and tables in the appendices. It describes the survey as a household-based sample survey and says its results are subject to sampling and other errors. A journalist uses it for the rate and the numbers, and the notes for what they can safely say.
:::

## Budgets

A **budget** is a plan for how much money will come in and how much will be spent, and on what. It answers "what was planned?", not "what happened?". The Budget Review itself says some of its information is unaudited or may be revised.

:::example{source="National Treasury, Budget Review 2026 (25 February 2026)" url="https://www.treasury.gov.za/documents/national%20budget/2026/review/FullBR.pdf" date="2026-12-31"}
A 269-page document. Its chapter 6 covers the division of revenue and spending by provinces and municipalities. The Estimates of National Expenditure, tabled with the Appropriation Bill, give spending plans for each national department and how institutions spent in the previous three years. Both are on the National Treasury site, treasury.gov.za. The same body runs municipalmoney.gov.za, which shows municipal finance figures.
:::

## Laws and regulations

An Act is passed by Parliament and signed by the President. A **regulation** is a rule made by a minister or another body using power that an Act gives. It fills in the detail.

:::legal
Law here is labelled with its source, the Act's text on the National Treasury's MFMA website. The Municipal Finance Management Act 56 of 2003, section 121, says every municipality must prepare an annual report for each financial year, including the Auditor-General's audit report on its financial statements. Acts are amended, so check you are reading the current version.
:::

Limits: a law says what must happen, not what does happen. Where to look: gov.za for the Constitution and Acts, and parliament.gov.za for Acts and Bills.

## Policies

A policy says what an organisation intends to do. Plans, strategies and targets are policies. Compare them with later reports on results. They sit on the website of the body that made them, and on gov.za.

:::practice
The Tinderwood Council Water Plan says that by 2027/28 at least 90% of households will have piped water inside the home or yard. That is a target. The Water Services Report tells you where things stood in 2025/26.
:::

## Reports

Reports include municipal annual reports, audit reports and the reports of commissions of inquiry. The Department of Justice keeps a page listing commission reports. Reports are good for what an organisation did and what was found. Limits: they cover a set period, and the author chooses the emphasis.

:::example{source="Auditor-General of South Africa, Consolidated general report on local government audit outcomes 2024-25" url="https://www.agsa.co.za/reports/mfma-reports" date="2026-12-31"}
Tabled on 24 June 2026. The auditor's site, agsa.co.za, offers a 12-page executive summary in six languages and a full report of 336 pages. The report's own cut-off date for including audits was 30 April 2026.
:::

## Peer-reviewed research

In peer review, experts judge a study before a journal publishes it. It is a quality check, not a guarantee. An open-access journal platform hosted by the Academy of Science of South Africa (scielo.org.za) gives free access to many South African journals. University websites are another place to look. Studies may cover a different place or year from your question.

## Archives

Archives hold older documents. Treasury keeps earlier budgets, the Auditor-General lists earlier reports back to 2014-15, and Parliament publishes Hansard, its record of debates. Web addresses move: Treasury now keeps old pages on an archive site.

:::field{title="How reporters ask a public body for a record"}
Reporters sometimes use the Promotion of Access to Information Act 2 of 2000. Under section 11 a requester must be given a public body's record if the Act's procedures are followed and no ground for refusal applies. As passed, section 25 told a public body to decide within 30 days. This is a professional route. Learners never make such requests.
:::

:::tryit
Write three public questions about a town or a topic in the news (not about your own school). Next to each, write the kind of document that could answer it. Do not contact anyone.
:::
