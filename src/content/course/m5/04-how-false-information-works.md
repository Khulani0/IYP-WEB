---
module: 5
order: 4
page: how-false-information-works
title: "How false information works"
minutes: 6
description: "Learn the patterns that make false and misleading content work, why share counts prove nothing, and how your own beliefs can steer what you check."
objectives:
  - Name the common patterns in false and misleading content
  - Explain why a share count does not show a claim is true
  - Spot a real statistic that has lost its context
  - Recognise confirmation bias in your own reading
checks:
  - type: mc
    q: "A post says 'Doctors are begging you to share this before it is deleted!' with no names. Which patterns does it use?"
    options:
      - { text: "Satire taken as news, because it is meant to be funny", correct: false, why: "Nothing in it signals a joke. Satire is humour used to criticise, and it is a different pattern." }
      - { text: "Urgency and fake or missing authority", correct: true, why: "'Before it is deleted' pushes you to act fast. 'Doctors' with no names borrows authority without giving anything to check." }
      - { text: "A real statistic with no context, because it quotes a figure", correct: false, why: "The post contains no statistic at all." }
  - type: tfr
    q: "A post that has been shared 50,000 times is more likely to be true than one shared 50 times."
    answer: false
    whyTrue: "Sharing does not work like that. Counts measure attention and not accuracy."
    whyFalse: "Correct. A share count says how many people passed it on, not whether it is true."
    reasons:
      - { text: "Only posts with few shares are ever checked by fact-checkers.", correct: false, why: "Fact-checkers look at widely shared claims too. Checking has nothing to do with the number." }
      - { text: "One study found false stories reached more people, faster, than true ones.", correct: true, why: "So wide spread can go with false content. Only evidence can show a claim is true." }
      - { text: "False posts are never shared widely, because people spot them at once.", correct: false, why: "The research found the opposite." }
  - type: mc
    q: "You are certain a claim is false because it attacks a cause you support. A friend sends a report that appears to back it. What is the best move?"
    options:
      - { text: "Dismiss the report without reading it, since you already know the claim is false", correct: false, why: "That is the bias at work. It lets what you already believe decide the result." }
      - { text: "Accept the report because your friend sent it and your friend is usually right", correct: false, why: "Who sent it is not evidence. The report has to be checked." }
      - { text: "Check the report as carefully as you would check a claim you like", correct: true, why: "Confirmation bias is the tendency to gather evidence that agrees with what you already expect. The fix is to hold both to the same standard." }
exercises: [m5-sort-patterns]
---
In Module 1 you learned to separate false information by intent: misinformation is shared by someone who believes it, disinformation by someone who knows it is false. This lesson is about technique. How is false and misleading content built, and why does it spread?

## Seven kinds, and what they do

The 2018 handbook "Journalism, Fake News and Disinformation" lists seven types of false or misleading content. Each one works in a different way.

- **Satire or parody:** humour used to criticise. It becomes a problem when someone shares it as if it were news.
- **False connection:** a headline, caption or picture that does not support the text. A clickbait headline is the common case.
- **Misleading content:** a true thing used in a misleading way, such as a cropped picture or a selected quote or statistic.
- **False context:** genuine content shared with the wrong date, place or event.
- **Imposter content:** the name or logo of a real news organisation used by people with no connection to it.
- **Manipulated content:** real content changed to deceive.
- **Fabricated content:** content made up entirely.

Two warning signs show up again and again. One is **emotion**: anger, fear and disgust. The other is **urgency**: "share before it is deleted". Both ask you to act before you think.

:::practice
Made up for practice. A Tinderwood post says: "The council is HIDING the truth about the park! A senior engineer, who cannot be named, says the ground is poisoned. SHARE NOW before they take this down!" It uses emotion, urgency and an authority who is not named. It offers nothing to check.
:::

## Why shares prove nothing

A share is a click. It records that someone passed the claim on. It does not record that anyone checked it.

:::example{source="Vosoughi, Roy and Aral, 'The spread of true and false news online', Science 359(6380), 9 March 2018, pages 1146 to 1151" url="https://www.science.org/doi/10.1126/science.aap9559" date="2026-12-31"}
The researchers followed stories on one social media site from 2006 to 2017 that independent fact-checking organisations had classed as true or false. False stories reached more people, faster, than true ones. The authors found that false stories were more novel, and that replies to them showed fear, disgust and surprise. Automated accounts spread true and false stories at the same rate, so people, not software, explain the difference. This is one study of one site, and the novelty finding is a suggested explanation, not a proof.
:::

## Repetition makes a claim feel true

The more often you see a claim, the easier it is to process, and the truer it feels. Researchers call this the illusory truth effect. A 2015 experiment found it happened even when people knew better. So seeing a claim in ten different places is not a reason to believe it.

## A real number without its context

The most convincing false claim can be made from a real figure. The quiet change is to drop the measure's name.

:::example{source="Statistics South Africa, Quarterly Labour Force Survey, Quarter 3: 2025 (P0211), Table A, page 1" url="https://www.statssa.gov.za/publications/P0211/P02113rdQuarter2025.pdf" date="2026-12-31"}
Table A gives four labour underutilisation rates for the same quarter: 31.9% (the unemployment rate), 34.9% (unemployment plus time-related underemployment), 42.4% (unemployment plus the potential labour force) and 44.9% (a composite of all three). The release says these measures complement each other and describe people in different situations. A post that says "42.4% are unemployed" would be a real number with the wrong name.
:::

The check is simple. Find the figure in the release, find its name and definition, and see whether the claim uses the same name.

## Your own bias

**Confirmation bias** is the tendency to gather evidence that confirms what you already expect, while dismissing or not looking for evidence against it. The handbook adds that it is not something that happens to other people. It happens to everyone.

You cannot remove it, but you can work around it. Check the claims you like as hard as the ones you dislike. Before you search, write down what would change your mind.

:::keyidea
Spread is not proof. Look for the pattern, check the measure behind a number, and hold the claims you like to the same standard as the ones you do not.
:::

:::editor
My test is a swap. If this claim said the opposite thing, would I check it harder? If so, I check it harder now.
:::

:::watchout
Do not label something "disinformation" because you disagree with it. The label needs evidence that it is false, and evidence about what the person knew.
:::

:::tryit
On paper, write one claim you believe strongly. Under it, write what you would need to see to change your mind. Then look in published documents for that evidence.
:::
