# Games: facts, sources and checks

Written for the IYP editors. Everything the three games state as fact is recorded here with where it came from.
Nothing in the games is sent anywhere: scores, streaks and stats stay in the player's own browser (localStorage, keys that start `iyp-games-v1`).

Date of the checks: 31 December 2026.

---

## 1. Fivefold (the daily five-letter word game)

- **Answers:** 693 everyday five-letter words written by hand for this game (`src/data/fivefold-answers.txt`). Each was read by a person. The list leaves out offensive, violent, sexual and drug words, brand names and proper nouns. `scripts/make-fivefold-data.mjs` stops the build of the data file if a word is a duplicate, is missing from the guess list, or matches the blocked word stems.
- **Answers are not readable in the page source.** They are stored scrambled (letter codes plus a repeating key, in a fixed shuffled order) and only decoded in the browser.
- **Guess list:** the ENABLE word list (five-letter words only, 8,637 of them). It was released into the public domain by its compilers, Alan Beale and Mendel Cooper. Notice and exact quotes: `public/licences/enable-word-list.txt`, shown at `/licences/`.
  - Source of the licence text: the ENABLE README shipped in the SCOWL package, https://sources.debian.org/src/scowl/6-2/r/enable/README
  - Copy of the word list used: https://github.com/dolph/dictionary (`enable1.txt`).
- **Day change:** the puzzle changes at midnight South African time (UTC+2, no daylight saving).

---

## 2. Morabaraba

Morabaraba is a traditional southern African board game for two, also called "twelve men's morris" in English. Dates and origins are not claimed here, because the sources do not agree on them.

### Sources read

Seven pages were read in full. They are different publishers. The first three are the ones the rules below rest on.

1. Wikipedia, "Morabaraba": https://en.wikipedia.org/wiki/Morabaraba . The page says its rules agree with the "generally accepted rules" of Mind Sports South Africa. Used as a pointer, not as the only authority.
2. Mind Sports South Africa, "Morabaraba, Generally Accepted Rules" (blog post, December 2017): https://esportscommentator.blogspot.com/2017/12/morabaraba-rules.html . The national body for the game. Gives the board, 12 cows, placing, moving, flying, mills, removal, the protection of cows in mills, the repeat rule and the draw rule.
3. AIM International, Lesotho junior sheet (PDF): https://eu.aimint.org/wp-content/uploads/2017/01/morabaraba.pdf . Same rule text as source 2, with nine cows each as a junior variant.
4. Bead Game, "Morabaraba": https://bead.game/games/traditional/morabaraba . Board, 12 cows, placing, moving, flying, mills.
5. Wee Folk Art, "Morabaraba" (homeschool blog, 2018): https://weefolkart.com . A teaching description, used for the draw wording and the repeat-mill discussion.
6. A university student project page, "Morabaraba": https://kayalvaer.github.io/ms-project2 . Board and rules, used to cross-check the diagonals.
7. Ludii game portal, "Morabaraba": https://ludii.games/details.php?keyword=Morabaraba . Describes three concentric squares, connecting lines, 12 pieces each, and cites Coertze (2002), pages 57 to 58.

Pages that could not be read (access refused): iggamecenter, scoutwiki, games.porg.es, wikiwand. They were not used.

### The board (all sources agree)

- 24 points on three squares, one inside the next.
- Lines join the middle points of the sides of the three squares (4 connecting lines).
- Diagonal lines join the corners of the three squares. Sources 1, 2 and 3 count these as lines of three, so a mill can be made on a diagonal.
- That makes **20 possible mills**: 12 along the sides of the squares, 4 along the connecting lines and 4 along the diagonals.
- Note on source 7: Ludii words the diagonals as joining the corners of "the outer two squares". A mill needs three points, so IYP follows sources 1 to 3, where each diagonal runs through the corners of all three squares.

### The rules chosen (and who agrees)

| Rule | What the game does | Sources |
|---|---|---|
| Cows | 12 each. Navy cows and red cows. | 1, 2, 4, 5, 7 |
| Who starts | Navy moves first. | 2, 5 |
| Placing | Players take turns putting one cow on any empty point until all 12 each are down. | 1, 2, 4 |
| Moving | After all cows are placed, a cow moves to a touching empty point along a line. | 1, 2, 4 |
| Flying | A player with exactly 3 cows left may move a cow to any empty point. If only one player is down to 3, only that player flies. | 1, 2, 4 |
| Mill | Three of your cows in a line. Making a mill, by placing or by moving, lets you remove one opposing cow. | all |
| Two mills at once | Still only one cow is removed. | 2 |
| Protected cows | A cow in a mill cannot be taken, unless every cow the opponent has is in a mill. | 1, 2 |
| Breaking and remaking | A mill may be opened and closed again to take another cow. | 1, 2 |
| Repeat rule | A cow that opens a mill to make a different one may not go straight back to its old point on the very next turn if that would remake the old mill. | 1, 2 |
| Win | The opponent is down to 2 cows, or cannot make a legal move. | 1, 2, 4 |
| Draw (placing phase) | If the board fills up in the placing phase with no mill made. | 1 |
| Draw (flying) | If a player has three cows and neither player makes a mill within ten moves. IYP counts ten turns for each player. | 2, 3 |

### Where the sources disagree, and what IYP chose

- **Number of cows.** The Lesotho junior sheet (3) uses 9 cows. Everything else uses 12. IYP uses 12, the most common version.
- **The board.** Some Sesotho boards have no diagonals, or an extra point in the middle. IYP uses the version with diagonals and 24 points, the version in the sources from South Africa (1 and 2).
- **The draw wording.** Source 2 and source 3 say a draw is declared if a player has three cows and neither player makes a mill within ten moves. Source 5 says both players must have three. IYP uses the wording of the two official-style sources (2, 3) but counts the ten turns for each player.
- **Repeating a mill.** The two official-style sources (1, 2) include the repeat rule above. Source 5 does not mention it and lets a mill be opened and closed again on consecutive turns. IYP follows 1 and 2.

### An IYP addition, clearly not from the sources

- **Repeated position draw.** If the same board, with the same player to move, happens three times in the moving phase, IYP declares a draw. None of the sources has this rule. It is there so a game against a careful computer cannot go on forever. The "How to play" panel says so.

### The computer player

The computer uses minimax search with alpha-beta pruning. Easy looks 2 moves ahead and sometimes makes a human-like mistake on purpose. Medium looks 4 moves ahead. Hard looks as far as it can inside a short time limit. It runs on the player's own device. Nothing is sent anywhere.

### Rules tests

The rules engine has its own unit tests in `tests/morabaraba.test.mjs` (run with `node --test`). They cover the board and its 20 mills, placing, moving, flying, removal, the mill protection rule, the repeat rule, wins and draws.

---

## 3. Fact or Fib (South African true or false)

- Each statement belongs to a **fact**. Every fact has a true statement and a false twin, so there are two statements per fact. A round never uses both twins of the same fact.
- Every fact was checked against **two different organisations**: an official or primary source (the Constitution's text, the government, UNESCO, SARAO, the Reserve Bank, UCT and similar) plus one more independent reliable source (South African History Online, the Smithsonian, the University of Texas Constitute Project, Wits, Scientific American, Guinness World Records and similar).
- The false twin is always the true fact changed in one clear way, and the same two sources show it is false.
- **Left out on purpose:** anything contested, political, tragic or likely to change soon. That includes counts that change (the number of World Heritage Sites, the number of Nobel laureates), the Census figures (only a news report of them was read, not Statistics South Africa itself) and the number of official languages.
- Where a page was read only through a summary or a sub-page link, the table says so.
- "Fig." is the date the figure or event belongs to. The "Checked" date for every row is 31 December 2026.

<!-- FIB:START -->
**152 statements** from **76 facts** (76 true, 76 false), checked on 2026-12-31.

By topic (facts): Constitution 37, Languages 4, Nature 5, Symbols 4, History 7, Places 9, Economy 1, Science 6, Sport 3.

| Id | True statement | Primary source | Second source | What each page says | Fig. |
|---|---|---|---|---|---|
| c01 | The Constitution says South Africa is one sovereign, democratic state. | [Constitution, chapter 1 (Department of Justice)](https://www.justice.gov.za/constitution/chp01.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "The Republic of South Africa is one, sovereign, democratic state" S: "The Republic of South Africa is one, sovereign, democratic state" | 1996 text, current to 2026 |
| c02 | Human dignity is one of the founding values in section 1 of the Constitution. | [Constitution, chapter 1 (Department of Justice)](https://www.justice.gov.za/constitution/chp01.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "Human dignity, the achievement of equality and the advancement of human rights" S: "Human dignity, the achievement of equality and the advancement of human rights" | 1996 text, current to 2026 |
| c03 | The rule of law is one of South Africa's founding values. | [Constitution, chapter 1 (Department of Justice)](https://www.justice.gov.za/constitution/chp01.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "Supremacy of the constitution and the rule of law." S: "Supremacy of the constitution and the rule of law." | 1996 text, current to 2026 |
| c04 | Regular elections and universal adult suffrage are founding values of the Republic. | [Constitution, chapter 1 (Department of Justice)](https://www.justice.gov.za/constitution/chp01.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "Universal adult suffrage, a national common voters roll, regular elections" S: "Universal adult suffrage, a national common voters roll, regular elections" | 1996 text, current to 2026 |
| c05 | A law that goes against the Constitution is invalid. | [Constitution, chapter 1 (Department of Justice)](https://www.justice.gov.za/constitution/chp01.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "This Constitution is the supreme law of the Republic; law or conduct inconsistent with it" S: "This Constitution is the supreme law of the Republic; law or conduct inconsistent with it" | 1996 text, current to 2026 |
| c06 | The Constitution says there is a common South African citizenship. | [Constitution, chapter 1 (Department of Justice)](https://www.justice.gov.za/constitution/chp01.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "There is a common South African citizenship." S: "There is a common South African citizenship." | 1996 text, current to 2026 |
| c08 | The Constitution says the President determines the national anthem by proclamation. | [Constitution, chapter 1 (Department of Justice)](https://www.justice.gov.za/constitution/chp01.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "The national anthem of the Republic is determined by the President by proclamation." S: "The national anthem of the Republic is determined by the President by proclamation." | 1996 text, current to 2026 |
| c09 | The Constitution describes the national flag as black, gold, green, white, red and blue. | [Constitution, chapter 1 (Department of Justice)](https://www.justice.gov.za/constitution/chp01.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "The national flag of the Republic is black, gold, green, white, red and blue" S: "The national flag of the Republic is black, gold, green, white, red and blue" | 1996 text, current to 2026 |
| c10 | Setswana is one of the official languages listed in the Constitution. | [Constitution, chapter 1 (Department of Justice)](https://www.justice.gov.za/constitution/chp01.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "The official languages of the Republic are Sepedi, Sesotho, Setswana" S: "The official languages of the Republic are Sepedi, Sesotho, Setswana" | 1996 text, current to 2026 |
| c11 | The Constitution tells the state to take practical steps to raise the status of indigenous languages. | [Constitution, chapter 1 (Department of Justice)](https://www.justice.gov.za/constitution/chp01.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "the state must take practical and positive measures to elevate the status" S: "the state must take practical and positive measures to elevate the status" | 1996 text, current to 2026 |
| c12 | The Pan South African Language Board must promote the Khoi, Nama and San languages. | [Constitution, chapter 1 (Department of Justice)](https://www.justice.gov.za/constitution/chp01.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "the Khoi, Nama and San languages" S: "the Khoi, Nama and San languages" | 1996 text, current to 2026 |
| c14 | The Constitution calls the Bill of Rights a cornerstone of democracy in South Africa. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "This Bill of Rights is a cornerstone of democracy in South Africa." S: "This Bill of Rights is a cornerstone of democracy in South Africa." | 1996 text, current to 2026 |
| c15 | The state must respect, protect, promote and fulfil the rights in the Bill of Rights. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "The state must respect, protect, promote and fulfil the rights in the Bill of Rights." S: "The state must respect, protect, promote and fulfil the rights in the Bill of Rights." | 1996 text, current to 2026 |
| c16 | The Bill of Rights binds Parliament, the government and the courts. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "binds the legislature, the executive, the judiciary and all organs of state." S: "binds the legislature, the executive, the judiciary and all organs of state." | 1996 text, current to 2026 |
| c17 | The Constitution says everyone is equal before the law. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "Everyone is equal before the law and has the right to equal protection" S: "Everyone is equal before the law and has the right to equal protection" | 1996 text, current to 2026 |
| c18 | The state may not unfairly discriminate against anyone because of their race, gender or marital status. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "including race, gender, sex, pregnancy, marital status, ethnic or social origin, colour" S: "including race, gender, sex, pregnancy, marital status, ethnic or social origin, colour" | 1996 text, current to 2026 |
| c19 | Everyone has the right to have their dignity respected. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "Everyone has inherent dignity and the right to have their dignity respected" S: "Everyone has inherent dignity and the right to have their dignity respected" | 1996 text, current to 2026 |
| c20 | Section 11 of the Constitution says everyone has the right to life. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "Everyone has the right to life." S: "Everyone has the right to life." | 1996 text, current to 2026 |
| c21 | Everyone has the right not to be tortured in any way. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "not to be tortured in any way" S: "not to be tortured in any way" | 1996 text, current to 2026 |
| c22 | The Constitution says no one may be treated or punished in a cruel, inhuman or degrading way. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "not to be treated or punished in a cruel, inhuman or degrading way." S: "not to be treated or punished in a cruel, inhuman or degrading way." | 1996 text, current to 2026 |
| c23 | The Constitution says no one may be subjected to slavery, servitude or forced labour. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "No one may be subjected to slavery, servitude or forced labour." S: "No one may be subjected to slavery, servitude or forced labour." | 1996 text, current to 2026 |
| c24 | Section 14 of the Constitution gives everyone a right to privacy. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "Everyone has the right to privacy, which includes the right not to have" S: "Everyone has the right to privacy, which includes the right not to have" | 1996 text, current to 2026 |
| c25 | The Constitution protects freedom of religion, thought, belief and opinion. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "Everyone has the right to freedom of conscience, religion, thought, belief and opinion." S: "Everyone has the right to freedom of conscience, religion, thought, belief and opinion." | 1996 text, current to 2026 |
| c27 | Freedom of expression in the Constitution includes freedom of the press and other media. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "freedom of the press and other media;" S: "freedom of the press and other media;" | 1996 text, current to 2026 |
| c28 | The right to freedom of expression does not cover propaganda for war. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "propaganda for war;" S: "propaganda for war;" | 1996 text, current to 2026 |
| c29 | Everyone has the right to demonstrate, as long as it is peaceful and unarmed. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "Everyone has the right, peacefully and unarmed, to assemble, to demonstrate" S: "Everyone has the right, peacefully and unarmed, to assemble, to demonstrate" | 1996 text, current to 2026 |
| c30 | Every adult citizen has the right to vote. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "to vote in elections for any legislative body established in terms of the Constitution" S: "to vote in elections for any legislative body established in terms of the Constitution" | 1996 text, current to 2026 |
| c31 | The Constitution says no citizen may be deprived of citizenship. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "No citizen may be deprived of citizenship." S: "No citizen may be deprived of citizenship." | 1996 text, current to 2026 |
| c32 | Everyone has the right to freedom of movement. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "Everyone has the right to freedom of movement." S: "Everyone has the right to freedom of movement." | 1996 text, current to 2026 |
| c33 | Every citizen has the right to a passport. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "Every citizen has the right to a passport." S: "Every citizen has the right to a passport." | 1996 text, current to 2026 |
| c34 | Every citizen has the right to choose their trade, occupation or profession freely. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "Every citizen has the right to choose their trade, occupation or profession freely." S: "Every citizen has the right to choose their trade, occupation or profession freely." | 1996 text, current to 2026 |
| c35 | Every worker has the right to form and join a trade union. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "to form and join a trade union;" S: "to form and join a trade union;" | 1996 text, current to 2026 |
| c36 | The Constitution gives everyone the right to an environment that is not harmful to their health or wellbeing. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "to an environment that is not harmful to their health or wellbeing" S: "to an environment that is not harmful to their health or well-being" | 1996 text, current to 2026 |
| c37 | The Constitution says everyone has the right to have access to adequate housing. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "Everyone has the right to have access to adequate housing." S: "Everyone has the right to have access to adequate housing." | 1996 text, current to 2026 |
| c38 | No one may be evicted from their home without a court order. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "No one may be evicted from their home, or have their home demolished" S: "No one may be evicted from their home, or have their home demolished" | 1996 text, current to 2026 |
| c39 | The Constitution gives everyone the right to have access to sufficient food and water. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "sufficient food and water;" S: "sufficient food and water;" | 1996 text, current to 2026 |
| c40 | No one may be refused emergency medical treatment. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "No one may be refused emergency medical treatment." S: "No one may be refused emergency medical treatment." | 1996 text, current to 2026 |
| c41 | Every child has the right to a name and a nationality from birth. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "to a name and a nationality from birth;" S: "to a name and a nationality from birth;" | 1996 text, current to 2026 |
| c42 | In the Constitution, a child is a person under the age of 18. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "means a person under the age of 18 years." S: "means a person under the age of 18 years." | 1996 text, current to 2026 |
| c43 | The right to a basic education in the Constitution includes adult basic education. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "to a basic education, including adult basic education" S: "to a basic education, including adult basic education" | 1996 text, current to 2026 |
| c44 | Everyone has the right to receive education in the official language of their choice, where that is reasonably practicable. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "receive education in the official language or languages of their choice" S: "receive education in the official language or languages of their choice" | 1996 text, current to 2026 |
| c45 | As a general limit, an arrested person must be brought before a court within 48 hours. | [Constitution, Bill of Rights (Department of Justice)](https://www.justice.gov.za/constitution/chp02.html) | [Constitute Project, University of Texas](https://www.constituteproject.org/constitution/South_Africa_2012?lang=en) | P: "48 hours after the arrest; or" S: "48 hours after the arrest; or" | 1996 text, current to 2026 |
| y01 | The current national flag was first used on 27 April 1994. | [South African Government: national flag](https://www.gov.za/about-sa/national-symbols/national-flag) | [South African History Online: the national flag](https://sahistory.org.za/article/national-flag) | P: "was first used on 27 April 1994." S: "was first used on 27 April 1994." | flag first used 27 April 1994 |
| y02 | The motto on the coat of arms is in the /Xam language and means 'diverse people unite'. | [South African Government: coat of arms](https://www.gov.za/about-sa/national-coat-arms) | [South African History Online: the coat of arms](https://sahistory.org.za/article/national-coat-arms) | P: "The motto is: !ke e: /xarra //ke, written in the Khoisan language of the /Xam people" S: "written in the Khoisan language of the /Xam people, literally meaning: diverse people unite." | coat of arms launched 27 April 2000 |
| y03 | The national anthem joins 'Nkosi Sikelel' iAfrika' with part of 'Die Stem'. | [South African Government: national anthem](https://www.gov.za/about-sa/national-symbols/national-anthem) | [South African History Online: national symbols and anthem](https://sahistory.org.za/article/national-symbols-such-coat-arms-and-national-anthem) | P: "combining Nkosi Sikelel' iAfrika and Die Stem/The Call of South Africa," S: "The second part of the new anthem, 'Die Stem van Suid Afrika' was the official anthem of South Africa before 1994." | anthem combined 1997 |
| y04 | Freedom Day marks South Africa's first democratic elections in 1994. | [South African Government: public holidays](https://www.gov.za/about-sa/public-holidays) | [South African History Online: Freedom Day](https://sahistory.org.za/article/freedom-day-27-april) | P: "Freedom Day commemorates the first democratic elections held in South Africa on 27 April 1994." S: "an annual celebration of South Africa's first non-racial democratic elections of 1994." | Freedom Day, 27 April 1994 elections |
| y05 | Heritage Day is on 24 September. | [South African Government: public holidays](https://www.gov.za/about-sa/public-holidays) | [South African History Online: first Heritage Day](https://sahistory.org.za/dated-event/first-celebration-national-heritage-day) | P: "24 September: Heritage Day" S: "24 September 1995" | first celebrated 24 September 1995 |
| y06 | The springbok is South Africa's national animal. | [South African Government: national animal](https://www.gov.za/about-sa/national-symbols/national-animal) | [South African History Online: national symbols](https://sahistory.org.za/article/south-african-national-symbols-and-heritage) | P: "Springbuck/springbok - Antidorcas marsupialis" S: "Springbuck / Springbok Antidorcas marsupialis" | national symbols |
| y07 | The blue crane is South Africa's national bird. | [South African Government: national bird](https://www.gov.za/about-sa/national-symbols/national-bird) | [South African History Online: national symbols](https://sahistory.org.za/article/south-african-national-symbols-and-heritage) | P: "Blue crane - Anthropoides paradisia" S: "Blue Crane Anthropoides paradisia" | national symbols |
| y08 | The king protea is South Africa's national flower. | [South African Government: national flower](https://www.gov.za/about-sa/national-symbols/national-flower) | [South African History Online: national symbols](https://sahistory.org.za/article/south-african-national-symbols-and-heritage) | P: "Giant or king protea - Protea cynaroides" S: "Giant or King Protea Protea cynaroides" | national symbols |
| y09 | The galjoen is South Africa's national fish. | [South African Government: national fish](https://www.gov.za/about-sa/national-symbols/national-fish) | [South African History Online: national symbols](https://sahistory.org.za/article/south-african-national-symbols-and-heritage) | P: "Galjoen - Coracinus capensis" S: "Galjoen Coracinus capensis" | national symbols |
| y10 | The real yellowwood is South Africa's national tree. | [South African Government: national tree](https://www.gov.za/about-sa/national-symbols/national-tree) | [South African History Online: national symbols](https://sahistory.org.za/article/south-african-national-symbols-and-heritage) | P: "Real yellowwood - Podocarpus latifolius" S: "Real Yellowwood Podocarpus latifolius" | national symbols |
| g01 | South Africa has nine provinces. | [South African Government: the provinces](https://www.gov.za/provinces) | [South African History Online: provincial histories](https://sahistory.org.za/article/provincial-histories) | P: "It is divided into nine provinces, each with its own legislature" S: "In 1993 the country was organised into nine provinces as part of its new shape" | nine provinces since 1994 |
| g02 | Kimberley is the capital of the Northern Cape. | [South African Government: the provinces](https://www.gov.za/provinces) | [South African History Online: Northern Cape](https://sahistory.org.za/place/northern-cape) | P: "Capital: Kimberley" S: "Capital: Kimberley" | provincial capitals |
| g03 | Polokwane is the capital of Limpopo. | [South African Government: the provinces](https://www.gov.za/provinces) | [South African History Online: Limpopo](https://sahistory.org.za/place/limpopo-province) | P: "Capital: Polokwane" S: "Capital: Polokwane" | provincial capitals |
| g04 | Johannesburg is the capital of Gauteng. | [South African Government: the provinces](https://www.gov.za/provinces) | [South African History Online: Gauteng](https://sahistory.org.za/place/gauteng-province) | P: "Capital: Johannesburg" S: "Capital: Johannesburg" | provincial capitals |
| g05 | The Northern Cape is the largest province by area. | [South African Government: the provinces](https://www.gov.za/provinces) | [South African History Online: Northern Cape](https://sahistory.org.za/place/northern-cape) | P: "The Northern Cape is South Africa's largest province" S: "The Northern Cape is the largest Province in South Africa" | province areas, government table |
| g06 | Gauteng is the smallest province by area. | [South African Government: the provinces](https://www.gov.za/provinces) | [South African History Online: Gauteng](https://sahistory.org.za/place/gauteng-province) | P: "Area (km2): 18 178 (1,4% of total)" S: "It is the smallest Province of South Africa's nine Provinces." | province areas, government table |
| g07 | Bloemfontein is South Africa's judicial capital. | [South African Government: South Africa at a glance](https://www.gov.za/about-sa/south-africa-glance) | [South African History Online: Gauteng](https://sahistory.org.za/place/gauteng-province) | P: "Pretoria (administrative); Cape Town (legislative); Bloemfontein Judicial)" S: "the other two are Cape Town- the Legislative Capital, and Bloemfontein- the Judicial Capital" | three capitals |
| g08 | The Union Buildings in Pretoria are the official seat of the South African government. | [South African Government: the provinces](https://www.gov.za/provinces) | [South African History Online: Union Buildings](https://www.sahistory.org.za/place/union-buildings-pretoria) | P: "official seat of the South African Government" S: "The Union Buildings were completed in 1913." | Union Buildings, completed 1913 |
| g09 | Robben Island became a UNESCO World Heritage Site in 1999. | [UNESCO World Heritage Centre: Robben Island](https://whc.unesco.org/en/list/916) | [South African History Online: Robben Island](https://sahistory.org.za/article/robben-island) | P: "Robben Island, inscribed in 1999 (UNESCO listing)" S: "Unesco declared Robben Island in the Western Cape a World Heritage Site in 1999." | inscribed 1999 |
| g10 | The Dutch East India Company set up a station at Table Bay in 1652. | [South African Government: history](https://www.gov.za/about-sa/history) | [South African History Online: Cape Town timeline](https://sahistory.org.za/article/cape-town-timeline-1300-1997) | P: "established by the Dutch East India Company in Table Bay (Cape Town) in 1652" S: "6 April, Jan van Riebeeck, on board of the Drommedaris, arrives in Table Bay." | 1652 |
| g11 | The Union of South Africa was created in 1910. | [South African Government: history](https://www.gov.za/about-sa/history) | [South African History Online: heritage and identity of the provinces](https://sahistory.org.za/article/heritage-and-identity-provinces) | P: "In 1910, the Union of South Africa was created out of the Cape, Natal, Transvaal and Free State." S: "In 1910 four of the colonies were brought together as the Union of South Africa" | 1910 |
| g12 | The Witwatersrand goldfields were discovered in 1886. | [South African Government: history](https://www.gov.za/about-sa/history) | [South African History Online: Gauteng](https://sahistory.org.za/place/gauteng-province) | P: "The discovery of the Witwatersrand goldfields in 1886 was a turning point" S: "After gold was discovered on the Witwatersrand in 1886, it became the biggest gold-producer" | 1886 |
| g13 | The South African Reserve Bank opened for business in 1921. | [South African Reserve Bank: our history](https://www.resbank.co.za/en/home/about-us/history) | [South African History Online: Reserve Bank established](https://sahistory.org.za/dated-event/south-african-reserve-bank-established) | P: "first opened its doors for business on 30 June 1921" S: "The South African Bank opened its doors for business on 30 June 1921." | opened 30 June 1921 |
| h01 | The Taung Child skull, found in 1924, belongs to an early human relative called Australopithecus africanus. | [South African History Online: the Taung Child](https://sahistory.org.za/people/taung-child) | [Smithsonian Human Origins: Australopithecus africanus](https://humanorigins.si.edu/evidence/human-fossils/species/australopithecus-africanus) | P: "Dart classified the specimen as Australopithecus africanus" S: "After Prof. Raymond Dart described it and named the species Australopithecus africanus" | found 1924 |
| h02 | Homo naledi was announced in 2015, after fossils were found in the Rising Star cave system. | [Smithsonian Human Origins: Homo naledi](https://humanorigins.si.edu/evidence/human-fossils/species/homo-naledi) | [University of the Witwatersrand: Homo naledi](https://www.wits.ac.za/homonaledi/) | P: "Discovery Date: 2015" S: "In 2015 Wits University announced the discovery of the single largest fossil hominin find yet made in Africa" | announced 2015 |
| h03 | The Cradle of Humankind became a World Heritage Site in 1999. | [UNESCO World Heritage Centre: Fossil Hominid Sites of South Africa](https://whc.unesco.org/en/list/915) | [South African History Online: Cradle of Humankind](https://sahistory.org.za/article/cradle-humankind) | P: "Fossil Hominid Sites of South Africa, inscribed in 1999 (UNESCO listing)" S: "Unesco declared it a World Heritage Site in 1999." | inscribed 1999 |
| h04 | Mapungubwe became a UNESCO World Heritage Site in 2003. | [UNESCO World Heritage Centre: Mapungubwe](https://whc.unesco.org/en/list/1099) | [South African History Online: Mapungubwe](https://sahistory.org.za/place/mapungubwe) | P: "Mapungubwe Cultural Landscape, inscribed in 2003 (UNESCO listing)" S: "declared a World Heritage Site by the United Nations Educational ... (UNESCO) in July 2003" | inscribed 2003 |
| h05 | Mapungubwe lies near where the Limpopo and Shashe rivers meet. | [UNESCO World Heritage Centre: Mapungubwe](https://whc.unesco.org/en/list/1099) | [South African History Online: Mapungubwe](https://sahistory.org.za/place/mapungubwe) | P: "confluence of the Limpopo and Shashe rivers" S: "It sits close to the point where the Limpopo and Shashe Rivers meet" | Mapungubwe landscape |
| h06 | The MeerKAT radio telescope in South Africa has 64 dishes. | [SARAO: about MeerKAT](https://www.sarao.ac.za/science/meerkat/about-meerkat/) | [Scientific American: MeerKAT completed](https://www.scientificamerican.com/article/south-africa-celebrates-completion-of-gigantic-supersensitive-telescope/) | P: "an array of 64 interlinked receptors" S: "An array of 64 dishes, each 13.5 metres in diameter" | MeerKAT, 64 dishes |
| h07 | The first human heart transplant was done in Cape Town in 1967. | [University of Cape Town Health Sciences: first heart transplant](https://health.uct.ac.za/node/127576) | [South African History Online: first heart transplant](https://sahistory.org.za/node/12090) | P: "before 6am Sunday 3 Dec 1967, Groote Schuur, Louis Washkansky (UCT page)" S: "first human heart transplant, Groote Schuur Hospital, 3 December 1967 (SAHO page)" | 3 December 1967 |
| h08 | The first human heart transplant took place at Groote Schuur Hospital. | [University of Cape Town Health Sciences: first heart transplant](https://health.uct.ac.za/node/127576) | [South African History Online: first heart transplant](https://sahistory.org.za/node/12090) | P: "before 6am Sunday 3 Dec 1967, Groote Schuur, Louis Washkansky (UCT page)" S: "first human heart transplant, Groote Schuur Hospital, 3 December 1967 (SAHO page)" | 3 December 1967 |
| p01 | The Springboks have won the Rugby World Cup four times, which is a record. | [Rugby World Cup: 2023 tournament](https://www.rugbyworldcup.com/2027/en/past-tournaments/2023) | [Guinness World Records: most Rugby World Cup wins](https://www.guinnessworldrecords.com/world-records/63593-most-rugby-union-world-cup-wins) | P: "South Africa edged out New Zealand in a tightly contested final to secure a record fourth title." S: "The most wins of the Rugby World Cup is 4, achieved by South Africa in 1995, 2007, 2019 and 2023." | champions 1995, 2007, 2019, 2023 |
| p02 | Siya Kolisi was the first black captain of the Springboks. | [World Rugby: Springboks spotlight](https://www.world.rugby/news/608463/rwc-2023-spotlight-south-africa) | [South African History Online: Siya Kolisi](https://sahistory.org.za/people/siyamthanda-kolisi) | P: "Siya Kolisi leading the Springboks to victory in 2019 as the team's first black captain" S: "Kolisi was the first black player to captain the Springboks." | 2019 |
| p03 | The Comrades Marathon is an ultramarathon of roughly 90 km between Durban and Pietermaritzburg. | [Comrades Marathon: race information](https://www.comrades.com/race-information) | [South African History Online: first Comrades Marathon](https://sahistory.org.za/dated-event/first-comrades-marathon-takes-place) | P: "The race distance is approximately 90km." S: "Sixteen runners completed the 87, 9km (55 mile) race from Pietermaritzburg to Durban." | 2027 race information |

False twins (the statement the game shows when the fact is turned false):

| Id | False statement |
|---|---|
| c01 | The Constitution says South Africa is made up of several separate sovereign states. |
| c02 | A state religion is one of the founding values in section 1 of the Constitution. |
| c03 | The rule of law is not one of the founding values in the Constitution. |
| c04 | Section 1 says only citizens who own property may vote. |
| c05 | If an ordinary law and the Constitution disagree, the ordinary law wins. |
| c06 | The Constitution gives each province its own separate citizenship. |
| c08 | The Constitution says the national anthem is chosen by a public vote. |
| c09 | The Constitution describes the national flag as orange, white and blue. |
| c10 | Portuguese is one of the official languages listed in the Constitution. |
| c11 | The Constitution tells the state to phase out the use of indigenous languages. |
| c12 | The Constitution leaves the Khoi, Nama and San languages out of the Language Board's work. |
| c14 | The Constitution says the Bill of Rights is only a list of wishes that the state may ignore. |
| c15 | The state only has to respect the Bill of Rights, and need not protect or promote it. |
| c16 | The Bill of Rights does not bind Parliament. |
| c17 | The Constitution places government officials above the law. |
| c18 | The Constitution allows the state to discriminate unfairly because of race. |
| c19 | Only citizens have the right to have their dignity respected. |
| c20 | The Bill of Rights does not mention a right to life. |
| c21 | The right not to be tortured applies only to adults. |
| c22 | The Constitution allows cruel punishment if a court orders it. |
| c23 | The Constitution allows forced labour whenever an employer needs it. |
| c24 | The Constitution has no right to privacy. |
| c25 | The Constitution names one state religion that everyone must follow. |
| c27 | Freedom of expression in the Constitution does not cover the press. |
| c28 | Freedom of expression in the Constitution has no limits at all. |
| c29 | The right to demonstrate in the Constitution includes armed protests. |
| c30 | Only citizens over 40 have the right to vote. |
| c31 | The Constitution lets the state take away any citizen's citizenship at will. |
| c32 | The Constitution says people need permission to move between provinces. |
| c33 | The Constitution gives no citizen a right to a passport. |
| c34 | The Constitution says the state chooses each citizen's job. |
| c35 | Workers have no right in the Constitution to form or join a trade union. |
| c36 | The Constitution says nothing about the environment. |
| c37 | The Bill of Rights has no right relating to housing. |
| c38 | A landowner may evict people from their homes without a court order. |
| c39 | The Constitution has no right to food and water. |
| c40 | A hospital may refuse emergency treatment to a person who cannot pay. |
| c41 | A child only gets the right to a name and nationality at age 18. |
| c42 | In the Constitution, a child is a person under the age of 21. |
| c43 | The right to a basic education in the Constitution applies only to children. |
| c44 | The Constitution says all teaching must be in English only. |
| c45 | An arrested person may be held for 7 days before seeing a court. |
| y01 | The current national flag was first used in 1910. |
| y02 | The motto on the coat of arms is in Latin and means 'strength in unity'. |
| y03 | The national anthem is a single song called 'Shosholoza'. |
| y04 | Freedom Day marks the day the Constitution came into effect. |
| y05 | Heritage Day is on 24 October. |
| y06 | The lion is South Africa's national animal. |
| y07 | The ostrich is South Africa's national bird. |
| y08 | The sunflower is South Africa's national flower. |
| y09 | The great white shark is South Africa's national fish. |
| y10 | The baobab is South Africa's national tree. |
| g01 | South Africa has twelve provinces. |
| g02 | Upington is the capital of the Northern Cape. |
| g03 | Tzaneen is the capital of Limpopo. |
| g04 | Sandton is the capital of Gauteng. |
| g05 | Gauteng is the largest province by area. |
| g06 | The Western Cape is the smallest province by area. |
| g07 | Bloemfontein is South Africa's legislative capital. |
| g08 | The Union Buildings are in Cape Town. |
| g09 | Robben Island became a UNESCO World Heritage Site in 1975. |
| g10 | The Dutch East India Company set up a station at Table Bay in 1852. |
| g11 | The Union of South Africa was created in 1936. |
| g12 | The Witwatersrand goldfields were discovered in 1786. |
| g13 | The South African Reserve Bank opened for business in 1948. |
| h01 | The Taung Child skull was found in 1974. |
| h02 | Homo naledi was announced in 1915. |
| h03 | The Cradle of Humankind became a World Heritage Site in 1979. |
| h04 | Mapungubwe became a UNESCO World Heritage Site in 1973. |
| h05 | Mapungubwe lies near where the Orange and Vaal rivers meet. |
| h06 | The MeerKAT radio telescope in South Africa has only 4 dishes. |
| h07 | The first human heart transplant was done in Cape Town in 1987. |
| h08 | The first human heart transplant took place at Chris Hani Baragwanath Hospital. |
| p01 | The Springboks have won the Rugby World Cup only once. |
| p02 | Siya Kolisi captained the Springboks to the 1995 Rugby World Cup title. |
| p03 | The Comrades Marathon is a standard 42 km marathon. |

Rows whose quote is marked "UNESCO listing" or a page label come from the inscription year on the UNESCO list entry, and the UCT and SAHO heart transplant row is a summary of the page, not a word-for-word quote.
<!-- FIB:END -->

---

## 4. Facts that were looked at and NOT used

These were checked and did not reach two independent readable sources, or the sources disagreed. They are not in the game.

- **Constitution commencement (4 February 1997).** The government page says it took effect on that date. No second page could be read that states the date.
- **Union and Republic on 31 May.** South African History Online gives 31 May 1961 on one page and midnight on 30 May 1961 on another. Left out.
- **Luthuli, Tutu, Mandela and de Klerk, Gordimer and Coetzee as Nobel laureates.** Only South African History Online could be read. The Nobel Prize site could not be reached. Left out until a second source is read.
- **Cullinan diamond (26 January 1905).** Two SAHO pages agree, but both are the same organisation.
- **Rugby World Cup 1995 final (15-12, Ellis Park).** Only South African History Online states the score.
- **Africa Cup of Nations 1996, Comrades first run (1921), Two Oceans (56 km), Test championship 2025, Open Championship winners, Ladysmith Black Mambazo Grammy, kwaito, Table Mountain cableway.** One readable source each.
- **The first South African football World Cup (2010).** SAHO calls it the first African World Cup, ESPN confirms the final's score and venue but not "first", so no single statement had two supporting sources.
- **SALT, the largest telescope in the southern hemisphere.** Only the observatory's own page states it.
- **Heights, lengths and areas of mountains, rivers, falls and dams.** Sources disagree (for example the Tugela Falls, 948 m or 983 m, and the Mafadi peak).
- **Kruger National Park, the Big Five, platinum and chrome shares, rooibos, bunny chow, Ubuntu.** The pages that would confirm them refused access.
- **Robben Island's distance from the shore.** SAHO gives two different figures.
- **Public holidays other than Freedom Day and Heritage Day.** Only the government list could be read.
