# IYP Editor Guide

This guide is for IYP editors. It explains how a story goes from a learner's draft to the website. Learners never log in to the website system. Only editors do.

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
   - **Section**.
   - **Who wrote it**: choose **A learner** for learner stories.
   - **Byline**: exactly the consented name.
   - **Publish date and time**.
   - **Tags**: 2 to 5.
4. Copy the checked text from Google Docs and paste it into **Story**.
5. Tick **A parent or guardian agreed to this story being published** only when you have that consent in writing. The website will refuse to publish a learner story without this tick.
6. Tick **A teacher also reviewed this story** only if step 2 happened.

## 5. Choose a layout (Pages CMS, same screen)
Pick one in **Layout**:
- **Standard**: most stories.
- **Feature**: a big photo with the headline on it. Use only with a strong landscape photo.
- **Opinion**: first-person writing. Add a **Pull quote**.
- **Explainer**: fill in **Key points** (3 to 5 short points that only restate the story).
- **Photo essay**: add photos under **Photo essay photos**.
- **Questions and answers**: add **Questions** copied word for word from the story, with the number of the paragraph that answers each one.
- **In brief**: short news.

## 6. Add a photo and its credit (web browser: the photo page, then Pages CMS)
1. Find a real photo taken in South Africa on Wikimedia Commons, Unsplash, Pexels or Pixabay. It must be at least 2000 px wide.
2. On the photo's own page, check that it was taken in South Africa. Look at the place in the description, the location or the categories. If the place is unclear, do not use it.
3. Check the licence on that page. Allowed: CC0, CC BY, CC BY-SA, or the Unsplash, Pexels or Pixabay licence. Never NC or ND.
4. Do not use photos of identifiable children, and never a photo that could look like IYP learners, tutors, schools or events.
5. In Pages CMS, upload the photo in **Cover photo**, then fill in:
   - **Photo description (alt text)**: what is in the photo.
   - **Photographer**: copied from the source page.
   - **Photo source web address**: the full address of the photo page.
   - **Photo licence**: copied from the source page.
6. If any of these four is empty, the website will not build. That is on purpose.

## 7. Preview (Pages CMS, then the web browser)
1. Keep **Draft** ticked and click **Save**.
2. Wait about two minutes, then open the preview address that Cloudflare shows for the latest change, and check the story on your phone.

## 8. Publish (Pages CMS)
1. Untick **Draft** and click **Save**.
2. The website rebuilds by itself in about two minutes.
3. Open the live story and read it once more.

## 9. Correct a mistake (Pages CMS)
1. Open the story in Pages CMS and make the correction.
2. Set **Updated date** to now.
3. At the end of the story, add a line: "Correction, [date]: [what was wrong and what is right]."
4. If the problem could harm someone, tick **Draft** first to take the story down, then fix it.

## Short codes you can type in a story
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

**Photo inside a story.** The photo file must first be uploaded to the media library. All five details are required:
```
::figure[Caption text]{src="../../../photos/file-name.jpg" alt="What is in the photo" credit="Photographer" source="https://commons.wikimedia.org/wiki/File:..." licence="CC BY-SA 4.0"}
```
Add `wide` inside the curly brackets to make the photo wider than the text.

If the rich-text editor changes these codes, switch the Story field to its plain text (Markdown) view and type them there.
