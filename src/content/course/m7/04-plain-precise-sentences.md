---
module: 7
order: 4
page: plain-precise-sentences
title: "Plain, precise sentences"
minutes: 7
description: "Use active verbs, concrete nouns and short sentences, cut padding and jargon, explain acronyms and units, and follow South African spelling."
objectives:
  - Say who did what, and know when the passive voice hides it
  - Replace hidden verbs, padding and jargon with plain, exact words
  - Check a long sentence and split it when it holds more than one idea
  - Spell out acronyms and units, and use the spelling IYP uses
checks:
  - type: mc
    q: "A made-up sentence reads: \"A decision was taken to reduce the number of weekday trips.\" The bus service's notice says the service itself will make the cut. What is the best fix?"
    options:
      - { text: "Add \"it should be noted that\" at the start, to show that the point is important", correct: false, why: "That adds padding and still hides who decided." }
      - { text: "Write that the bus service will cut weekday trips, and give the numbers from the notice", correct: true, why: "The document names the actor, and an active verb lets the reader see who did what." }
      - { text: "Write that weekday trips will be impacted going forward", correct: false, why: "It is vaguer still, and hides both the actor and the size of the change." }
      - { text: "Write that someone has decided to reduce the trips, since the writer cannot be sure", correct: false, why: "The notice does name the actor. A writer only avoids naming the actor when no document says who it is." }
  - type: tfr
    q: "The passive voice is always an error, and a good writer never uses it."
    answer: false
    whyTrue: "That overstates the rule. The passive has proper uses, and a ban would push you into false or awkward sentences."
    whyFalse: "Correct. The passive can be right when the actor is unknown or unimportant. The fault is using it to hide an actor you know."
    reasons:
      - { text: "The passive suits a sentence when the actor is unknown or does not matter, and it is a fault when it hides a known actor.", correct: true, why: "The test is whether the reader loses something she needs, namely who did the thing." }
      - { text: "The passive is required in news writing, so a writer should use it in every sentence.", correct: false, why: "Nothing requires it. Overuse makes writing heavy and hides actors." }
      - { text: "The passive is only a problem in headlines and is fine in the body of an article.", correct: false, why: "The same test applies in headlines and in the body." }
  - type: mc
    q: "Which change makes this sentence more precise? \"A significant increase in footfall was observed at the facility.\""
    options:
      - { text: "Visits to the main library rose from 48,000 to 54,000, the report says.", correct: true, why: "It replaces vague words with a place, two figures and a source." }
      - { text: "A really big increase in footfall was observed at the facility.", correct: false, why: "A louder adjective makes the sentence stronger on the surface and no more exact." }
      - { text: "Footfall was seen to increase significantly at the facility.", correct: false, why: "It rewords the vagueness and keeps it, and the passive still hides who saw it." }
  - type: mc
    q: "A writer uses the shortened name \"TMBS\" on first mention and never explains it. What should she do?"
    options:
      - { text: "Keep it, because readers in Tinderwood will already know it", correct: false, why: "A writer cannot assume this. A reader outside the town, or an editor, may not." }
      - { text: "Spell out the full name on first use and give the short form in brackets only if she uses it again", correct: true, why: "Spelling out the name first helps every reader. The short form earns its place only if the name returns." }
      - { text: "Put a footnote at the end of the article so the main text stays short", correct: false, why: "A reader should not have to look away from the sentence to understand it." }
exercises: [m7-sort-sentence-faults]
---
Your documents are often written in official language. Your reader should not have to translate it. This lesson shows what **plain language** looks like at the level of one sentence, using made-up library and bus material.

:::legal
This lesson mentions one law only to show that plain language is a public expectation. It does not set rules for your article.
:::

:::example{source="Consumer Protection Act 68 of 2008 (South Africa), section 22, Government Gazette no. 32186, 29 April 2009" url="https://www.gov.za/sites/default/files/gcis_document/201409/321864670.pdf" date="2026-12-31"}
Section 22 gives consumers a right to notices and documents in plain and understandable language. Its test is that an ordinary reader of the intended group, with average literacy skills, could understand the content without undue effort. It lists vocabulary, sentence structure, headings and examples among the things to consider. It covers documents that law requires for consumers, not news writing.
:::

## Say who did what

In an **active voice** sentence the subject does the action: "The bus service will cut weekday trips." In a **passive voice** sentence the subject receives it: "Weekday trips will be cut." The passive can leave the actor out altogether, which is why it can hide responsibility.

Use the passive when the actor is unknown or does not matter. Avoid it when your document names the actor and the reader would want to know. If no document says who did something, do not guess. Write what the document does say.

## Strong verbs, concrete nouns

A **hidden verb** is a verb turned into a noun, which then needs a weak verb beside it. "The report makes a comparison of visits in the two years" becomes "The report compares visits in the two years." Shorter, and the action is clear.

Concrete nouns name things a reader can picture or count. "The facility" becomes "the library". "A significant increase in footfall" becomes "visits rose from 48,000 to 54,000". If you cannot replace a vague word with a figure or a name, ask whether your evidence really supports the claim.

## Padding and jargon

**Padding** is words that add length and no meaning: "it should be noted that", "in order to", "due to the fact that", "at this point in time". Delete them and read the sentence again. If nothing is lost, they were padding.

**Jargon** is specialist language that readers outside the field do not know. A word like "utilisation" can nearly always become "use". If a technical term cannot be replaced, explain it the first time it appears, as this module does.

## Short enough to hold

One sentence should carry one main idea. A government style guide, described below, asks writers to check any sentence of more than 25 words to see whether it can be split. That is a prompt to look, not a ban. A long sentence is fine when every part belongs together, as in the lead that worked in lesson 2.

:::example{source="GOV.UK content and publishing guidance, A to Z style guide (Government Digital Service, United Kingdom)" url="https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/" date="2026-12-31"}
The guide asks writers to use the active voice, to explain an abbreviation in full the first time it appears, and to check any sentence of more than 25 words to see if it can be split.
:::

:::practice
Made up for practice. A weak sentence: "The Tinderwood Library Services Report, which was published in September 2026 and which covers the financial year from July 2025 to June 2026, states that the number of visits to the main library, which are counted by a door counter, rose by 6,000 compared with the year before." It has 48 words. Split into three sentences: "The Library Services Report was published in September 2026 and covers July 2025 to June 2026. A door counter recorded visits to the main library. Visits rose by 6,000 from the year before." The sentences have 16, 9 and 8 words. Each has one idea, and nothing the reader needs was lost.
:::

## Acronyms, units, tense and spelling

An **acronym** is a name shortened to initials. Spell out the full name on first use. Add the short form in brackets only if you use it again. A reader who does not know the short form cannot look it up in the middle of a sentence.

Always give a number its unit and its period. "R27 million" is clear and "27" is not. Say how the document's year runs when it matters, for example from 1 July to 30 June.

Choose a tense and keep it. A convention that works: say what a document says in the present tense, "the report says", and what it measured in the past, "visits rose".

Use South African English spelling, which follows British spelling. IYP's own pages write organisation, programme and summarise, and the Press Code uses the same British spellings, such as organisation and summarisation. Choose one style for numbers, such as the comma in 54,000, and keep to it. When you copy a figure from a document, change its layout if you wish, never its value.

:::keyidea
Say who did what, pick exact words over general ones, give every number a unit and a period, and stop a sentence when its idea is finished.
:::

:::editor
Read your draft aloud. If you run out of breath in a sentence, the reader will too.
:::

:::tryit
Pick one paragraph you plan to write. List every noun that is vague, every passive verb and every acronym. Decide for each whether to fix it, and why.
:::
