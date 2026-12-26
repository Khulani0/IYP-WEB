# Course fact ledger: "Write Your First Story"

Every factual claim in the free course (`src/content/course/`, `src/course/practice-pack.md`, `src/data/course.ts`), with three separate checks. Date checked for every row: 26 December 2026.

Rules for this ledger:
- A claim stays only if three checks agree. Otherwise it is removed or rewritten as plain advice ("a good habit is...").
- IYP's competition rules are stated in the course as "IYP's rule", not as law. Their only source is the competition summary from Draft 2 of the IYP Student Reporting Guide (27 October 2026), given in the brief. No final Student Reporting Guide was found on this computer (searched ~/Documents, ~/Documents/IYP CURRICULUM 101 and ~/Downloads, then the whole disk, for "Student_Reporting_Guide" and "Reporting Guide").
- The Practice Pack and every example are made up and labelled "Made up for practice". Their figures are checked twice: by code (`node docs/course-calc.mjs`) and by hand.
- Web pages were read in full where the site allowed it. Pages that refused automated reading (for example Eurostat during its 23 December to 4 January outage, Britannica, Merriam-Webster, Cambridge, BBC Bitesize, Oxford) were replaced by other sources and are not counted.

## 1. Definitions and facts (three sources each)

| # | Claim | Where | Check 1 | Check 2 | Check 3 | Verdict |
|---|---|---|---|---|---|---|
| 1 | A news article informs readers, using facts, and keeps the writer's own views out. | M1 lesson 1 | Purdue OWL, Journalism and Journalistic Writing: stories "not aim to persuade their readers but instead to inform". https://owl.purdue.edu/owl/subject_specific_writing/journalism_and_journalistic_writing/index.html | Writing Commons, News vs Opinion: news articles "attempt to provide information on a current event". https://writingcommons.org/section/information-literacy/information-evaluation/news-or-opinion/ | Wikipedia, Opinion journalism (contrasts news with stating a view). https://en.wikipedia.org/wiki/Opinion_piece | Kept |
| 2 | An opinion piece argues for what the writer believes. | M1 lesson 1 | Writing Commons: opinion pieces "attempt to persuade readers to adopt a particular position". (URL above) | Wikipedia, Opinion journalism: the journalist "states their (or the publication's) view on an issue". (URL above) | Purdue OWL: journalism informs rather than persuades, so persuasion marks opinion. (URL above) | Kept |
| 3 | An essay sets out the writer's own ideas or argument about a subject. | M1 lesson 1 | Wikipedia, Essay: "a piece of writing that gives the author's own argument". https://en.wikipedia.org/wiki/Essay | Vocabulary.com, essay: "an analytic or interpretive literary composition". https://www.vocabulary.com/dictionary/essay | Purdue OWL, Essay Writing: essays help students "develop ideas and concepts". https://owl.purdue.edu/owl/general_writing/academic_writing/essay_writing/index.html | Softened. The first draft said essays include "memories"; no source supports that as a definition, so it was removed, and the essay example and quiz option no longer use a memory. |
| 4 | A primary source is the original: made by the people who collected the figures or made the decision. | M3 lesson 1, quiz | Cornell University Library: "Primary sources are the original compilers of data or other research results." https://guides.library.cornell.edu/citations_and_sources/types_of_sources | University of Maryland Global Campus: "created by people or organizations directly involved in an issue or event". https://libguides.umgc.edu/primary | Brown University Library: "evidence that was created at a time under study". https://libguides.brown.edu/evaluate/PrimarySecondary | Kept |
| 5 | A secondary source describes, explains or comments on a primary source. | M3 lesson 1, quiz | Cornell: secondary sources are written "using the information from primary sources". (URL above) | Brown: "scholarly or other analyses of a primary source". (URL above) | UMGC: secondary sources "analyze and interpret issues and events". (URL above) | Kept |
| 6 | A press release is an official statement an organisation sends to the news media to announce something. | M3 lesson 2 | Wikipedia, Press release: "official statement delivered to members of the news media". https://en.wikipedia.org/wiki/Press_release | Shopify Encyclopedia: "a written document prepared for the media" that "announces something newsworthy". https://www.shopify.com/encyclopedia/press-release | Adobe Express: "a short, written statement" issued "to publicly share an important announcement". https://www.adobe.com/uk/express/learn/blog/what-is-a-press-release | Kept |
| 7 | Plagiarism means using someone else's words or ideas as if they were your own. | M3 lesson 4, quiz | Cañada College Library: "presenting someone else's words or ideas as your own". https://guides.canadacollege.edu/citation/plagiarism | Northern Illinois University: plagiarism "involves the use of another person's ideas, words". https://www.niu.edu/academic-integrity/students/plagiarism/index.shtml | Wikipedia, Plagiarism: "representation of another person's language, thoughts, ideas, or expressions as one's own". https://en.wikipedia.org/wiki/Plagiarism | Kept |
| 8 | A percentage tells you how many out of every hundred. To get one, divide the part by the whole and multiply by 100. | M4 lesson 1 | Math is Fun, Percentage: "we are really saying 'per 100'". https://www.mathsisfun.com/percentage.html | Wikipedia, Percentage: "a number or ratio expressed as a fraction of 100". https://en.wikipedia.org/wiki/Percentage | Third Space Learning, Percentages: "Percent means 'number of parts per hundred'". https://thirdspacelearning.com/gcse-maths/number/percentages/ | Kept. The examples are also checked by code and by hand (section 3). |
| 9 | Percentage change = (new minus old) divided by old, times 100. Always divide by the old number. | M4 lesson 3, quiz, exercise | Math is Fun, Percentage Change: "Subtract the old from the new, then divide by the old value." https://www.mathsisfun.com/numbers/percentage-change.html | Wikipedia, Relative change: change divided by the "reference or starting value". https://en.wikipedia.org/wiki/Relative_change | Wikipedia, Percentage point: 40% to 44% is "a 10-percent increase" (4 divided by the starting 40). https://en.wikipedia.org/wiki/Percentage_point | Kept |
| 10 | The gap between two percentages is given in percentage points, which is different from a percentage change. | M4 lesson 3, quiz, exercise | Wikipedia, Percentage point: "the arithmetic difference between two percentages". (URL above) | Journalist's Resource: "When comparing percentages, use 'percentage points'". https://journalistsresource.org/?p=72733 (the same advice appears at https://ewa.org/data-research-tips/tips-for-avoiding-math-errors-data-journalism-jennifer-lafleur and is not counted separately) | Baruch College: "a difference of 1.1 percentage points but not a 1.1% rise". https://blogs.baruch.cuny.edu/dwtscspring2021/?p=920 | Kept |
| 11 | To round to one decimal place, look at the second decimal: 5 or more rounds up, 4 or less rounds down. | M4 lesson 2 | Open University OpenLearn, Rounding and estimation 1.4: round "depending on whether this digit is '5 or more' or '4 or less'". https://www.open.edu/openlearn/science-maths-technology/mathematics-statistics/rounding-and-estimation/content-section-1.4 | W3Schools: "Look at the second decimal. If it is 5 or more, round up." https://www.w3schools.com/math/decimals_round_one_decimal.php | Third Space Learning, Rounding decimals: "If the digit is a 5 or more, we round up." https://thirdspacelearning.com/gcse-maths/number/rounding-decimals | Kept. A value exactly on a half is handled differently in some statistics work; no figure in the course sits on a half, so the school rule is enough. |
| 12 | When prices rise, the same amount of money buys less. That is what inflation means. | M4 lesson 2, quiz | South African Reserve Bank: "Inflation is an increase in the general price level of an economy." https://www.resbank.co.za/en/home/what-we-do/monetary-policy | IMF, Back to Basics: Inflation: "the rate of increase in prices over a given period of time". https://www.imf.org/en/Publications/fandd/issues/Series/Back-to-Basics/Inflation | Wikipedia, Inflation: it "corresponds to a reduction in the purchasing power of money". https://en.wikipedia.org/wiki/Inflation (also Wikipedia, Real and nominal value: "Real value takes into account inflation") | Softened. The first draft said "a rand buys less each year". Prices do not rise every year, so "each year" was removed. |
| 13 | The companies that make AI tools say themselves that the tools can get things wrong. | M1 lesson 4 | OpenAI Help Center, Does ChatGPT tell the truth?: "it can produce incorrect or misleading outputs"; users should "verify important information". https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth | Google Gemini Apps Help: may "produce inaccurate, offensive, or inappropriate information". https://support.google.com/gemini/answer/16279220?hl=en | Anthropic Claude Help Center: "Claude can occasionally produce responses that are incorrect or misleading." https://support.claude.com/en/articles/8525154-claude-is-providing-incorrect-or-misleading-responses-what-s-going-on | Softened after review. The first draft also said all three "warn users to check important information"; only OpenAI's page says that in so many words, so the sentence now says only that the tools can get things wrong. |

## 2. IYP's rules (source: the competition summary, Draft 2, 27 October 2026)

Stated in the course as IYP's rules. Checked three ways: against the summary in the brief, against the other pages of this site, and for consistency across the course (same wording in every module).

| Rule | Where in the course |
|---|---|
| Grades 8 to 12; a parent or guardian registers the learner and gives permission; the learner cannot register herself; one article, her own work, not published before | M1 lesson 4, M6 lesson 3, landing page, Story Pack |
| The eight safety rules | M1 lesson 3 (all eight), landing page (four plain lines), M1 exercise and quiz, M2 lessons 3 and 4 |
| The 20 categories and six ways to report | M2 lesson 2 |
| Topic proposal through the IYP website, wait for approval, usually within five working days | M2 lesson 4, M6 lesson 3, Story Pack |
| Evidence rules: strong sources; a press release shows a claim; two sites repeating one announcement count as one source; give the date of every figure; say when figures cannot be fairly compared | M3 lesson 2, quiz |
| Article order: main checked finding, background, evidence, why it matters, what you could not find out | M5 lessons 1 and 2 |
| Length excluding sources: Grades 8 to 9, 350 to 600 words; Grades 10 to 12, 500 to 850 words | M5 lesson 3, writing page, quiz |
| No AI tools for research, writing, summarising or translating; spell-checkers allowed; general advice from a teacher or parent only; record any help; never invent sources, quotes, figures or calculations | M1 lesson 4, quiz |
| Judging guide: 15, 15, 20, 20, 10, 10, 5, 5 (adds to 100); judges do not see name or school; winning does not mean publication; publication needs separate permission; saying no does not affect any award | M6 lesson 1, checking page, quiz |
| "Before you submit" checklist (five lines) | M6 lesson 2, checking page, Story Pack |
| Research record (nine rows) | M3 lesson 4, checking page, Story Pack |
| Entries are not open yet; no date, prize or deadline stated | M1 lesson 4, M2 lesson 4, M6 lesson 3, landing page, Story Pack |
| Director's decision (26 December 2026): reading published documents on a library or school computer is allowed if a parent or guardian knows; asking a librarian or anyone else for help finding information is contacting someone and is not allowed (ask a parent, guardian or IYP) | M1 lessons 2 and 3, M1 quiz, landing page |
| Director's decision (26 December 2026): a brief search to check that documents exist is allowed before the topic proposal; no research record and no writing for the entry until IYP approves the question | M2 lessons 3 and 4, M2 quiz, M2 summary, M3 lesson 4, M6 lesson 3, Story Pack |
| Director's decision (26 December 2026): after the results, wait until IYP says whether it will publish the piece before sharing it anywhere online | M1 lesson 3 (rule 7), M6 lessons 1 and 3, M6 quiz, landing page |

The rubric marks add up: 15 + 15 + 20 + 20 + 10 + 10 + 5 + 5 = 100 (checked by hand and by the course script, which totals the self-score out of 100).

The phrases "approved", "redirected" and "declined" for the three kinds of answer to a topic proposal come from the brief. The examples of each are made up and labelled.

## 3. Calculations (code check and hand check)

Code: `node docs/course-calc.mjs` (the script also stops if any year's rows do not add up to that year's households). Hand: worked on paper, shown here.

| Figure in the course | Where | Code | Hand | Verdict |
|---|---|---|---|---|
| Table 1 rows add up, every year | Practice Pack | passes | 32,960 + 5,150 + 3,090 = 41,200; 33,940 + 4,820 + 3,140 = 41,900; 35,280 + 4,460 + 2,760 = 42,500; 36,810 + 4,240 + 2,250 = 43,300; 37,840 + 3,960 + 2,200 = 44,000 | Correct |
| Piped water 2021/22: 80.0% | M3 lesson 2, M4 lesson 3, M4 exercise | 80 | 41,200 × 0.80 = 32,960 | Correct |
| Piped water 2025/26: 86.0% | M3 lesson 2, M3 exercise, M4 lesson 3, M4 exercise | 86 | 44,000 × 0.86 = 37,840 | Correct |
| Communal tap 2025/26: 9.0% | M3 lesson 2, M3 exercise | 9 | 44,000 × 0.09 = 3,960 | Correct |
| Press release "95% have water" = piped + communal | Practice Pack, M3 lesson 2, M3 exercise | 95 | 37,840 + 3,960 = 41,800; 44,000 × 0.95 = 41,800 | Correct |
| Gap 2021/22 to 2025/26: 6.0 percentage points | M4 lesson 3, M4 exercise, quiz | 6 | 86.0 − 80.0 = 6.0 | Correct |
| The same rise as a percentage change: 7.5% | M4 lesson 3, quiz | 7.5 | 6.0 ÷ 80.0 = 0.075 | Correct |
| 90% target: 4.0 points short; 39,600 households; 1,760 more | M4 exercise | 4; 39,600; 1,760 | 90.0 − 86.0 = 4.0; 44,000 × 0.9 = 39,600; 39,600 − 37,840 = 1,760 | Correct |
| Water lost 41% to 33%: not halved; half is 20.5%; fall of 8 points (the pack has no figure for leaks alone, and the course now says so) | M3 exercise, M4 exercise | 20.5; −8 | 41 ÷ 2 = 20.5; 41 − 33 = 8 | Correct |
| Water lost relative fall 19.5% (ledger only, not in the course text) | none | −19.5 | 8 ÷ 41 = 0.195 | Correct |
| Repair budget (a budget, not spending) 18.0 to 27.0 million rand: +9.0 million, +50% | M3 exercise, M4 lesson 3, Practice Pack | 9; 50 | 27.0 − 18.0 = 9.0; 9.0 ÷ 18.0 = 0.5; check backwards: 18.0 + 9.0 = 27.0 | Correct |
| Cut days 31 to 9 looks like a 71% fall, but not comparable | M4 lesson 2, M4 exercise, quiz | −71 | 22 ÷ 31 = 0.7097 | Correct, and the course says the comparison is not fair |
| Cut days 15 to 9 (same definition): 40% fall | M4 lesson 2, M4 exercise | −40 | 6 ÷ 15 = 0.4 | Correct |
| "More than two thirds" (press release claim) | Practice Pack | 71% > 66.7% | 2 ÷ 3 = 0.667 | Arithmetic is right; the course explains the comparison is unfair |
| 60 of 1,500 = 4.0%; 45 of 600 = 7.5% | M4 lesson 1 | 4; 7.5 | 1,500 × 0.04 = 60; 600 × 0.075 = 45 | Correct |
| No safe water 2025/26: 2,200 of 44,000 = 5.0% | M4 lesson 1 (Try it) | 5 | 44,000 × 0.05 = 2,200 | Correct |
| Library 1,250 to 1,400: +150, +12%; dividing by the new number gives about 10.7% | M4 lesson 3, quiz | 150; 12; 10.7 | 1,400 − 1,250 = 150; 150 ÷ 1,250 = 0.12; 150 ÷ 1,400 = 0.107 | Correct |
| 85.96 rounds to 86.0; 37,840 is about 37,800 | M4 lesson 2 | 86; 37,800 | second decimal 6 → round up; tens digit 4 → round down | Correct |
| Library hours 42 in 2022 to 30 in 2025: 12 fewer | M5 lessons 1, 2, 3 and 4, quiz | n/a | 42 − 30 = 12 | Correct |

## 4. Advice, not facts

These are worded as advice or plain reasoning, so they need no outside source: "a good habit is...", "read your article aloud", "write your headline last", the order for reading a report (contents, summary, tables, notes on method, search), "changing a few words in someone else's sentence does not make it yours" (follows from the plagiarism definition in row 7), "each time a figure is passed on, it can change", "a figure for a whole municipality tells you about the whole area".

## 5. Softened or removed while writing and checking

- "Much careful journalism starts this way" (M1 lesson 2): removed, not checkable. Now: desk-based reporting is still real reporting, and a careful reader can notice things others skimmed past.
- "Many reports open with a short summary" (M3 lesson 3): rewritten as advice ("If the report has a short summary... read it next").
- Essay "includes memories" (M1 lesson 1): removed (row 3).
- "A rand buys less each year" (M4 lesson 2): softened (row 12).
- "Two years of figures cannot show a long-term trend" (M4 lesson 4): rewritten as advice.
- "A big town has more of almost everything" (M4 lesson 1): rewritten as reasoning ("can have more... simply because it is bigger").
- "Can hide big differences between neighbourhoods" (M4 lesson 4): rewritten ("tells you about the whole area").

No claim in the course is left without three checks.

## 6. Fresh-eyes review (26 December 2026)

A separate reviewer that had not seen the work read only the finished course text and this ledger, tried to disprove every claim and flagged unclear, unsafe or AI-sounding sentences. It tested 52 claims: every calculation and table total held; 10 statements were wrong or overstated and 3 were contradictions. All were fixed:

- "Spending" on pipe repairs was really a budget: the pack heading, the press-release model answer, a Module 2 example and a Module 5 example now say "budget".
- "Leaks cut in half... Not true" went further than the evidence: the pack has no figure for leaks alone. Now: the closest figure, water lost, fell 8 percentage points, not half.
- "The release has added two different things together" guessed at intent: now says the 95% matches only if piped water and communal taps are counted together, and the release does not say so.
- A model question that the pack cannot answer yet (the plan's targets are for 2027/28) was rewritten; the press release has five claims, not four, and the fifth now has a model answer.
- The rounding rule now states "5 or more, round up; 4 or less, round down" (row 11 now matches the course).
- The paraphrase example kept "at least" and "inside the home or yard".
- "In five years" became "between 2021/22 and 2025/26"; "bad news" about a target not yet due became "still 4 percentage points short of the 2027/28 target".
- The power-cut example now asks what was planned, since schedules show plans, not results; the height example now says unconverted units mislead; the library example uses 2025 throughout.
- Safety and rules: a library was no longer pictured as a place to go (since settled by the director, see below); a line was added on websites that ask for your details or offer a chat box; spell-checkers are explained (a tool that rewrites sentences counts as AI; skip AI summaries in search); rule 5 is explained in plain words; "the IYP contact" now points to the competition page; "Who is responsible" became "Which organisation is in charge"; registration now comes first; sharing online is stated the same way everywhere; the landing page and Module 1 summary now include surveys and private information; "guardian" added wherever "parent" appeared alone.
- Quizzes and exercises: "needs changing" and "not allowed" are defined before the sorting task; a quiz explanation that misquoted rule 3 was fixed; the self-score question on research choices now fits practice with a supplied pack; duplicate "Right." removed; "below" changed to "above".
- Tone and reading level: three stock phrases rewritten; "excerpt", "adopted" and "recognised archives" glossed; "district" changed to "municipality".
- Time: the practice article now has 20 minutes (was 15) and the numbers practice 6 (was 5), with Module 5 lessons shortened to keep the total at about 2 hours 30 minutes. The writing page now says "take as long as you need".

Settled by IYP's director on 26 December 2026 and now in the course: reading published documents on a library or school computer is allowed if a parent or guardian knows, but asking a librarian or anyone else for help finding information is not; a brief search to check that documents exist is allowed before the topic proposal, but no research record or writing until approval; after the results, the learner waits until IYP says whether it will publish her piece before sharing it anywhere online.
