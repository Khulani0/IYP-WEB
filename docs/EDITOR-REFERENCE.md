# IYP Editor Reference

This is the long version. For everyday use, read the one-page guide, "How to post a story": it is in `docs/EDITOR-GUIDE.md` and it prints from the website at /admin-guide/. Come back here for the details: the blocks, parts, dates, photo sources, the front page and the older short codes.

It explains how a story goes from a learner's draft to the website. Learners never log in to the website system. Only editors do.

## How publishing works
There is one gate: an IYP editor publishes. Learners never have a login, so they can never publish on their own. A teacher may also read a story, but that is optional.

## 1. The learner writes the story (Google Docs)
1. The learner writes the story in Google Docs, in their own words. No AI writing tools.
2. The learner lists who they spoke to at the end of the document.
3. The learner shares the document with the IYP editor. If a teacher is helping, they can share it through the teacher.

## 2. Optional: a teacher reviews it (Google Docs)
1. If a teacher reads the story, they check that it is respectful, safe and follows the student agreement.
2. The teacher writes "Reviewed by [teacher name], [date]" at the top of the document.
3. This step is not required. When it happens, the story shows a small "Teacher reviewed" mark.

## 3. The editor checks it (Google Docs)
1. The IYP editor checks every fact, name, number and quote.
2. The editor checks that a parent or guardian agreed, in writing, to the story being published and to the byline (first name and surname initial) and, if used, the school name.
3. Corrections go back to the learner. Only the learner changes the wording.

## 4. Enter the story in the CMS (web browser, Pages CMS)
1. Open https://app.pagescms.org in your web browser and sign in.
2. Choose the IYP-WEB project, then **Articles**, then **Add an entry**.
3. Fill in the fields from top to bottom:
   - **Headline** and **Standfirst**: the standfirst only says what the story says.
   - **Section**: one of five, in this order: Environment, Education & Careers, Tech & Media, Society and Inside IYP. They follow the topics of the writing competition, and each section's page says which competition categories it covers (they are listed in `src/data/site.ts`). A competition story goes in the section of its category. IYP's own news and plans go in Inside IYP. A section with no stories yet still shows in the menu, with a short page that points to the writing competition and the free course. That page stays out of search engines and the sitemap until its first story is published.
   - **Who wrote it**: choose **A learner** for learner stories.
   - **Byline**: exactly the consented name.
   - **Publish date and time**: type it as text (see "How to type a date" below).
   - **Tags**: 2 to 5.
   - **How to type a date.** Dates are plain text. Type one of these:
     - `2026-11-26T10:00:00+02:00`: date, time and the South African offset (+02:00). This is the full form.
     - `2026-11-26T10:00`: date and time. The website reads it as South African time.
     - `2026-11-26`: a day only, read as midnight South African time.
     Year, month and day always come first, with dashes, and the letter T before the time. Leave **Updated date** and **Original date on the old website** empty unless you need them: the form does not fill them in for you. If a date is typed wrongly, the website will not build and the message names the story and the date to fix.
4. Copy the checked text from Google Docs and paste it into **Story**.
5. Tick **A parent or guardian agreed to this story being published** only when you have that consent in writing. The website will refuse to publish a learner story without this tick.
6. Tick **A teacher also reviewed this story** only if step 2 happened.

## 5. Choose a layout (Pages CMS, same screen)
Pick one in **Layout**. Every layout works with or without a photo. To see each one with sample text, open **/layouts/** on the website (it is hidden from search engines).

### Which layout for which kind of story

| Kind of story | Layout | What to fill in |
|---|---|---|
| Most news and reports | Standard | Nothing extra. A **Pull quote** helps. |
| A big story with a strong landscape photo | Feature | A photo. Without one, a designed cover fills the top. |
| One person's view or argument, in the first person | Opinion | A **Pull quote**. It is shown large at the top. |
| How something works, or why | Explainer | **Key points**: 3 to 5 short points that only restate the story. |
| Questions people ask, answered | Questions and answers | **Questions**, copied word for word, with the paragraph number that answers each. |
| Short news, under about 300 words | In brief | Nothing extra. |
| A story told mainly in photos | Photo essay | **Gallery**: 2 to 12 photos. |
| A long story, 800 words or more | Long read | **Parts**: one chapter title per part. Or use subheads in Google Docs. |
| One person, in their own words | Profile or interview | **Questions**, a **Facts box**, and a portrait only of an adult who agreed. Never a learner under 18. |
| What happened, step by step or date by date | Timeline | **Parts**: put the date or stage as each title. |
| A story built on a few important figures | By the numbers | **Big numbers**: only numbers from the story, each with its source. |
| A personal message from the editors | Editor's letter | **Signed by** (optional; the byline is used otherwise). |
| Steps, tips or a numbered list | List or guide | **Parts**: one card per step. |
| A short, strong story, read one idea at a time | Visual story | Short paragraphs. Gallery photos fill every other screen. |
| Progress: what we did, learned and will do next | Report or update | **Report or update summary** (three sentences that restate the story) and **Parts**. |
| Asking readers to help, sign up or enter | Announcement | **Announcement button** (text and link) and **Parts**: one card per need. |

### Parts: naming sections without retyping the story
Some layouts show a story in sections: chapters, cards, timeline stops, screens or need cards. You make these with **Parts**.
1. Under **Parts**, add one part for each section and give it a short **Part title**.
2. In **Starts at**, copy the first six words of the paragraph where that section begins, exactly as they are in the story. Example: `We need judges. Entries will be`.
3. If the story ends with a closing line or a contact line that is not part of any section, copy the first six words of that paragraph into **Back to normal text from**.
4. If the words match no paragraph, or more than one, the website will not build and will tell you which part to fix. Add a few more words to make it unique.
5. If you leave Parts empty, the layout uses the subheads that came with the story from Google Docs. With no subheads either, it still works: each paragraph becomes a card, stop or screen.

Because parts follow the words and not paragraph numbers, adding or removing a paragraph elsewhere never moves them.

### What the website does to every story by itself
- The first paragraph is set larger, with a large first letter (untick **Large first letter** to turn this off).
- Subheads from Google Docs are styled.
- In long stories with no subheads, a small ornament breaks the text every few paragraphs (untick **Ornament break** to turn this off).
- The **Pull quote** is placed part-way through the story in most layouts.
- A closing line in italics, such as a contact line, is set quietly at the end.

## 6. Add a photo (Pages CMS)
**The rule in one line: a landscape photo, at least 1600 pixels wide, JPG, no text on it.**

You upload one photo. The website makes every shape it needs from it: the big top photo, the cards, the wide banner, the small square and the picture people see when the story is shared on WhatsApp or Facebook. You never crop or resize anything yourself.

### Before you upload
1. **Landscape.** The photo must be wider than it is tall. Turn the phone sideways when you take it.
2. **At least 1600 pixels wide.** Use the original file from the camera or phone. A photo saved from WhatsApp, Facebook or a screenshot is usually too small.
3. **JPG.** Phone photos are JPG already.
4. **No text on the photo.** No words, logos, watermarks or dates added on top.
5. **No brand names, no named schools, no political posters** in the picture.
6. **Children:** never use a photo of anyone under 18.

### Fill in the photo fields
1. **Cover photo**: click it and upload the JPG.
2. **Photo description for blind readers (alt text)**: one sentence about what is in the photo. Example: "Two learners interview a shop owner outside a spaza shop."
3. **Most important part of the photo**: choose Centre, Top, Bottom, Left or Right. This part is kept when the photo is cut into a narrow or tall shape. If a face or the main thing is near the top, choose Top.
4. **Where the photo comes from**:
   - **IYP own photo**: a photo taken by IYP, a learner or a teacher for IYP.
     - **Photographer**: their name.
     - Tick **IYP own photo: everyone identifiable in this photo, or their parent or guardian, agreed** only when you have that agreement. Without this tick the website will not build.
   - **Free licensed photo**: a photo from Wikimedia Commons, Unsplash, Pexels or Pixabay.
     - **Photographer**: copied exactly from the photo's page.
     - **Source web address**: the full address of the photo's page, starting with https://
     - **Licence**: CC0, CC BY, CC BY-SA or Public domain, as the photo's page says. For a photo from Pexels, Unsplash or Pixabay, choose **Pexels licence**, **Unsplash licence** or **Pixabay licence**. Never use a Creative Commons licence with NC or ND.
     - **Licence web address**: optional. Copy it from the photo's page if there is one. For Pexels, Unsplash and Pixabay you can leave it empty: the website links their licence page itself.
     - The photo must really be from South Africa and must show what the story is about. It must never look like IYP learners, tutors, schools or events.
5. **Photo caption**: optional. Licensed photos are labelled "Illustration" automatically.

### Where the cover photo appears
A photo is optional. When a story has one, the page changes a little: the headline, standfirst and byline are set closer together and slightly smaller, and the photo follows straight after them, large and the full width of the page, with the caption and credit underneath. That way the photo is seen without scrolling, on a phone too. A story without a photo looks exactly as before. If the story is the **cover story** on the home page, its photo is the large picture at the top of the home page, with the headline, standfirst, byline and photo credit underneath. The photo is shown wide on a computer and as a 3:2 crop on a phone, so a photo with its main subject near the middle works best.

Before you choose any photo, check it once more: no readable brand or company names, no school names (on a sign, a gate, a uniform or a bag) and nobody under 18.

### A story without a photo
That is fine. The website gives it a drawn cover instead, in one of twelve designs. No two stories without a photograph share a design until all twelve are in use, and adding a photograph later replaces the cover. The whole set is at /layouts/covers/. At the end of every build there is a warning list called "Stories without a photograph". It is a reminder, not an error.
On a story card (front page, section pages, "Read next") that drawn cover has no words, so the headline is not printed twice. Stories are not numbered anywhere on the site.

### The front page picks its own stories
Nothing is arranged by hand. From top to bottom the front page shows the **cover story** (tick "Make this the front-page cover story" on one story; with none ticked, the newest story leads), **In brief** (the next four newest stories, headlines only), a block of picture cards for each section, newest first, and **Editor's picks**. To choose the picks, tick "Show in Editor's picks on the front page" on up to four stories. With none ticked, the picks are the next newest stories. Every card shows the story's photo, or its designed cover if it has none.

### A gallery (optional)
Under **Gallery**, add between 2 and 12 photos. Each one follows the same rules and has the same fields as the cover photo. Choose **Grid** or **Slider (swipe sideways)** in **How to show the gallery**. Tick **Show full width** on a photo to make it span the grid. In the **Photo essay** layout the gallery photos are placed between the paragraphs instead.

### If the website does not build
Pages CMS shows that the build failed. The build log starts with "The website was not built" and lists, in plain words, which story and which photo to fix, for example "the photo is 1200 pixels wide. It must be at least 1600 pixels wide." Fix it and save again.

## 7. Preview (Pages CMS, then the web browser)
1. Keep **Draft** ticked and click **Save**.
2. Wait about five minutes, then open the preview address that Cloudflare shows for the latest change, and check the story on your phone.

## 8. Publish (Pages CMS)
1. Untick **Draft** and click **Save**.
2. The website rebuilds by itself. The story is live in about five minutes.
3. Open the live story and read it once more.

## 9. Correct a mistake (Pages CMS)
1. Open the story in Pages CMS and make the correction.
2. Set **Updated date** to today, for example `2026-11-27` (see "How to type a date").
3. At the end of the story, add a line: "Correction, [date]: [what was wrong and what is right]."
4. If the problem could harm someone, tick **Draft** first to take the story down, then fix it.

## Blocks: pull quotes, photos, boxes and more (Pages CMS)
You never type codes. In the story's screen, go to **Blocks in the story**, click **Add**, and choose a kind of block. Fill in its fields and set **After paragraph number**: the block appears after that paragraph. 0 puts it at the very top. Leave it empty to put the block at the end.

| Block | Use it for | Rules |
|---|---|---|
| Pull quote (classic, big, in the margin) | One strong sentence | Copied word for word from the story, or the website will not build. |
| Key points | A summary for readers in a hurry | Only restate the story. |
| Callout box (note, did you know, take care) | Context, one interesting fact, or safety information | Nothing that is not in the story or checked. |
| Photo (same width as text, wider, full screen width, beside the text) | A photo in the middle of the story | The photo rules in section 6. |
| Photo gallery (grid, mosaic, slider) | 2 to 12 photos together | The photo rules for each photo. |
| Two-column compare | Before and after, for and against | One point per line. |
| Numbers strip | Up to four numbers in a row | Each number needs its source. Never invent or round one. |
| Fact box | Short facts: who, what, where, when | Only facts from the story. |
| Quote with portrait | A quote from a named person | A portrait only of an adult (18 or older) who agreed. Otherwise their initials are shown. |
| Definition box | A word readers may not know | Plain words. |
| Sources list | Where the facts came from | Add the web address if there is one. |
| Divider ornament | A pause between two parts of a story | |
| Related stories row | Up to three stories to read next | Leave empty and the website chooses. |

## Short codes (older stories only)
You do not need these any more: use **Blocks** instead. They still work in older stories.
Type these on their own lines in the **Story** field. Each block starts with three colons and the name, and ends with three colons. The website turns them into designed boxes.

**Pull quote** (words copied from the story):
```
:::pullquote{cite="Name of the speaker"}
Words copied from the story.
:::
```

**Key points box:**
```
:::keypoints
- First point
- Second point
:::
```

**Callout**, for example a definition:
```
:::callout{title="What is a lede?"}
The opening lines of a news story.
:::
```

**Timeline:**
```
:::timeline
- **27 August 2026** What happened on that day.
- **3 September 2026** What happened next.
:::
```

**Photo inside a story.** Upload the photo to the media library first (same rules: landscape JPG, at least 1600 pixels wide, no text on it). Then type one of these on its own line.

A free licensed photo:
```
::figure[Caption text]{src="/photos/file-name.jpg" alt="What is in the photo" credit="Photographer" source="https://commons.wikimedia.org/wiki/File:..." licence="CC BY-SA"}
```
An IYP own photo, once everyone identifiable in it (or their parent or guardian) agreed:
```
::figure[Caption text]{src="/photos/file-name.jpg" alt="What is in the photo" credit="Photographer" imageSource="own" consent="yes"}
```
Add `wide` inside the curly brackets to make the photo wider than the text.

If the rich-text editor changes these codes, switch the Story field to its plain text (Markdown) view and type them there.
