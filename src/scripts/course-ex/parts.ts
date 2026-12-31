// The fifteen parts of the made-up front page: the name, what it does, and how to describe it without naming it.
// Used by the front page component (the descriptions become the screen reader labels) and by the exercise script.
export const PART_IDS = ['masthead', 'folio', 'headline', 'deck', 'byline', 'photo', 'caption', 'lead', 'subhead', 'pullquote', 'sidebar', 'index', 'advert', 'weather', 'jump'] as const;
export type PartId = (typeof PART_IDS)[number];

export const PARTS: Record<PartId, { name: string; does: string; look: string }> = {
  masthead: { name: 'Masthead', does: 'The newspaper\'s name, set in large decorative lettering across the top of the page. It tells readers whose work they are holding.', look: 'the large title in decorative lettering across the top of the page' },
  folio: { name: 'Folio line', does: 'A thin strip of small print under the masthead with the date and edition. It tells readers, and anyone searching an archive later, which issue this is.', look: 'a thin strip of small text just under the title, with a date and a few other details' },
  headline: { name: 'Headline', does: 'The biggest words of a story. It says what happened in a few strong words and makes the reader want to read on.', look: 'the largest, boldest line of text in the main story, which begins "Library roof fund"' },
  deck: { name: 'Deck', does: 'A line or two under the headline that adds the key detail the headline has no room for. Some newsrooms call it a standfirst.', look: 'a smaller line of text directly under the biggest words, adding a figure' },
  byline: { name: 'Byline', does: 'The line that says who wrote the story. It puts the writer\'s name to the work, so readers know who is responsible for it.', look: 'a short line of small text naming a person, just below the introduction to the story' },
  photo: { name: 'Photo', does: 'The picture that goes with the story. A news photo shows readers something real that the words alone cannot, so it is evidence and not decoration. (This one is a drawing.)', look: 'a drawn picture of a building with a blue cover over part of its roof' },
  caption: { name: 'Caption', does: 'The words under a picture. A caption says who or what is shown, and where and when, so the picture is never left to explain itself.', look: 'a short line of small text directly under the drawn picture' },
  lead: { name: 'Lead', does: 'The first paragraph of the story, also spelled "lede". It gives the most important facts first, so a reader who stops here still knows what happened.', look: 'the first paragraph of the main story text, which begins "Tinderwood residents have raised"' },
  subhead: { name: 'Subhead', does: 'A small heading inside the story text. It breaks up a long story and tells the reader what the next part is about.', look: 'a short bold line in the middle of the story text, standing alone' },
  pullquote: { name: 'Pull quote', does: 'A striking sentence taken from the story and repeated in large type. It catches the eye and invites the reader into the text.', look: 'a large quotation with a thick line beside it, repeating a sentence from the story' },
  sidebar: { name: 'Sidebar', does: 'A small box beside or inside a story with extra facts, such as a quick summary of the figures. It stands apart from the story so it can be read on its own.', look: 'a boxed panel with a short list of figures and a small heading' },
  index: { name: 'Index', does: 'A short list of what is inside the paper and on which page. It helps readers find what they want. This one is called "Inside today".', look: 'a boxed list of section names, each with a page number' },
  advert: { name: 'Advert', does: 'A paid message from a business. It is not news, which is why it is boxed and labelled apart from the stories.', look: 'a boxed message for a stationery shop, with a sale offer' },
  weather: { name: 'Weather box', does: 'A small regular item with tomorrow\'s forecast. It is a service for readers, not a news story.', look: 'a small box with a drawing of the sun and two temperatures' },
  jump: { name: 'Jump line', does: 'A short note saying where a story carries on. Long stories "jump" to an inside page, and the jump line shows readers where.', look: 'a small italic line at the end of the story text, which mentions another page' },
};
