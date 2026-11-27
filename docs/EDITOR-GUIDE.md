# IYP Editor Guide

This guide is for IYP editors. It explains how a story goes from a learner's draft to the website. Learners never log in to the website system. Only editors do.

## 1. The learner writes the story (Google Docs)
1. The learner writes the story in Google Docs, in their own words. No AI writing tools.
2. The learner shares the document with their Teacher Champion.
3. The learner lists who they spoke to at the end of the document.

## 2. Teacher sign-off (Google Docs)
1. The Teacher Champion reads the story in Google Docs.
2. The teacher checks that it is respectful, safe and follows the student agreement.
3. The teacher writes "Approved by [teacher name], [date]" at the top of the document, then shares it with the IYP editor.

## 3. Editor verification (Google Docs)
1. The IYP editor checks every fact, name, number and quote.
2. The editor confirms that the learner and a parent agreed to the byline (first name and surname initial) and, if used, the school name.
3. Corrections go back to the learner through the teacher. Only the learner changes the wording.
4. When everything is right, the editor writes "Verified by [editor name], [date]" at the top of the document.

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
4. Copy the approved text from Google Docs and paste it into **Story**.
5. Tick **Teacher signed off and editor verified** only if both sign-offs from steps 2 and 3 are done. The website will refuse to publish a learner story without this tick.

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
