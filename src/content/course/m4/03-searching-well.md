---
module: 4
order: 3
page: searching-well
title: "Searching well"
minutes: 6
description: "Choose search words, use quotation marks, site: and filetype:, read a web address, know where operators fail, and record the date you saw a page."
objectives:
  - Choose search words that match the wording of a document
  - "Use quotation marks, site: and filetype: to narrow a search"
  - Read the parts of a web address and say what they do and do not prove
checks:
  - type: mc
    q: "You want PDF files of the Budget Review, but only from the National Treasury's site. Which search is best?"
    options:
      - { text: "\"Budget Review\" site:treasury.gov.za filetype:pdf", correct: true, why: "Quotation marks keep the phrase together, site: limits the site, and filetype: limits the file type." }
      - { text: "Budget Review treasury.gov.za filetype pdf", correct: false, why: "These are just extra words. The engine may match them anywhere on a page and give you other sites." }
      - { text: "site: treasury.gov.za \"Budget Review\" filetype:pdf", correct: false, why: "There must be no space after the colon. With a space, the operator usually fails." }
  - type: tfr
    q: "A web address that ends in .co.za cannot belong to a real public body."
    answer: false
    whyTrue: "That would make you skip real documents. The ending alone does not settle it."
    whyFalse: "Correct. Some real public bodies, including the Auditor-General, use a .co.za address."
    reasons:
      - { text: "Anyone can register a .co.za name, and some real public bodies use it too.", correct: true, why: "The registry lists .co.za as open. You judge a site by who runs it and what it publishes, not only by its ending." }
      - { text: "Only websites ending in .com can be trusted, so .co.za is never safe.", correct: false, why: "No ending is a guarantee. Trust depends on who made the document." }
      - { text: "Every .co.za site is run by the government, so the ending is proof.", correct: false, why: "They are not. The .gov.za ending is the one meant for government bodies." }
  - type: mc
    q: "Your search with site: returns nothing from the site you named. What is a sensible next step?"
    options:
      - { text: "Decide that the document does not exist and stop looking for it", correct: false, why: "Operators are bound by what the engine has indexed. A missing result does not prove a missing document." }
      - { text: "Go to the body's own website and look in its publications section", correct: true, why: "The body's own site lists what it publishes, whether or not the engine found it." }
      - { text: "Run the same search again and again until a new page appears", correct: false, why: "The same search gives the same results. Change the words, or use the body's own site." }
exercises: [m4-sort-search-moves]
---
A search engine is a tool, not a source. It finds pages. You still have to judge them. A little skill makes the difference between ten minutes of scrolling and finding the document at once.

## Choose the words the document would use

Think about how an official writes. A person might say "jobless". Statistics South Africa writes "unemployment rate". For household water, the words in a report could be "households" and "piped water". Start with the question, list the key words, then try other words for the same idea. If a search fails, change the words before you change anything else.

## Operators that usually work

An operator is a symbol or word that changes how a search runs. The help page of a major search engine describes these, and they usually work. They can change, so treat them as habits, not guarantees.

- **Quotation marks** keep words together as an exact phrase: "Quarterly Labour Force Survey".
- **A minus sign** before a word leaves that word out: no space after the minus.
- **site:** limits results to a site or domain: site:statssa.gov.za.
- **filetype:** limits results to a file type: filetype:pdf. Many reports are PDFs.
- **before: and after:** limit results by year or date, for example after:2025. The engine's date is often when a page was last updated, so check the document's own date.

Never put a space after the colon. The words go after the operator, and you can combine them.

:::example{source="Two searches run on 31 December 2026, with the Statistics South Africa release they found" url="https://www.statssa.gov.za/publications/P0211/P02113rdQuarter2025.pdf" date="2026-12-31"}
The search "Quarterly Labour Force Survey" site:statssa.gov.za filetype:pdf returned PDF releases of the survey from several years, including Quarter 3: 2025. The address of the Quarter 3: 2025 release is the link in this box. A similar search for "Budget Review" site:treasury.gov.za filetype:pdf 2026 returned the full 2026 Budget Review, its separate chapters and annexures, and the budget speech.
:::

Your results may differ. Engines rank pages in their own way, and they change.

## Read the web address

An address tells you where a file is held. Take www.statssa.gov.za/publications/P0211/P02113rdQuarter2025.pdf.

::fig{name="research-web-address" alt="A web address split into labelled parts, stacked as three chips. The site name www.statssa.gov.za is marked as the site, the ending gov.za is marked as the type of domain, the folder path /publications/P0211/ is marked as the folder, and the last part is marked as the file."}

- After https://, the site name runs up to the first slash. The **domain** is its last parts, here statssa.gov.za, and it names who registered the site. Read it from the right.
- The ending gov.za is meant for South African government bodies. The ending ac.za is for higher education institutions.
- co.za is open to anyone. The Auditor-General's address is agsa.co.za. So the ending is a clue, not proof.
- The folders and the file name tell you what the file may be. P0211 is the code of the labour force survey series.

A made-up address such as treasury.gov.za.example.net belongs to example.net, because you read from the right. Words in front of the real domain do not make it official.

The same file can have more than one address. Treasury now keeps some old pages on an archive address. Two addresses for one file are one source.

## Limits

Operators can fail. A search engine's own documentation says operators are bound by indexing and retrieval limits. When a search misbehaves, use the body's own publications page.

## Note what you saw, and when

Pages move and change. For every page, write the address, the title and the day you read it. You will put these in your research record.

:::watchout
Search only for documents and organisations. Never search for a private person's address, phone number, ID number or photographs. If a result shows such details, close it and tell a parent, guardian or IYP.
:::

:::editor
The course rule is to write every word yourself and use no AI tools for research, writing, summarising or translating. If a search page shows an answer written by a program, skip it and open the documents.
:::

:::tryit
Choose one public question. On paper, write three different searches for it: one with plain words, one with a phrase in quotation marks, and one that uses site: or filetype:. You do not need to run them now. Ask a parent or guardian before you use a school or library computer.
:::
