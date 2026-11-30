// Sample stories for the /layouts/ pattern library (noindex, not in the sitemap, not in search).
// The sample text describes the layouts themselves, so nothing in it is invented news. Sample numbers are
// real counts from this website. Photos are the site's real, credited photos.
import { LAYOUTS } from '../content.config';
import { allArticles } from './articles';
import { resolveBlocks } from './articles';

export const LAYOUT_INFO: Record<(typeof LAYOUTS)[number], { name: string; use: string; needs: string }> = {
  standard: { name: 'Standard', use: 'Most news and reports.', needs: 'Nothing extra.' },
  feature: { name: 'Feature', use: 'A big story with a strong photo.', needs: 'A strong landscape photo is best. Without one, a designed cover fills the screen.' },
  opinion: { name: 'Opinion', use: 'A first-person view or argument.', needs: 'A pull quote.' },
  explainer: { name: 'Explainer', use: 'How something works, or why.', needs: 'Key points that restate the story.' },
  'photo-essay': { name: 'Photo essay', use: 'A story told mainly in photographs.', needs: 'Gallery photos (2 to 12).' },
  qa: { name: 'Questions and answers', use: 'Answering the questions people ask.', needs: 'Questions copied word for word from the story.' },
  brief: { name: 'In brief', use: 'Short news.', needs: 'Nothing extra.' },
  'long-read': { name: 'Long read', use: 'A long story in chapters.', needs: 'Parts (chapter titles) or subheads in the story.' },
  'profile-interview': { name: 'Profile or interview', use: 'One person, in their own words.', needs: 'Questions, a facts box, and a portrait only of an adult who agreed.' },
  timeline: { name: 'Timeline', use: 'The story so far, step by step or date by date.', needs: 'Parts, with the date or stage as each title.' },
  'by-the-numbers': { name: 'By the numbers', use: 'A story built on a few important figures.', needs: 'Big numbers, each with its source. Never invent one.' },
  'editors-letter': { name: "Editor's letter", use: 'A personal message from the editors.', needs: 'A signature (or the byline is used).' },
  'list-guide': { name: 'List or guide', use: 'Steps, tips or a numbered list.', needs: 'Parts (one card each) or subheads.' },
  'visual-story': { name: 'Visual story', use: 'A short, strong story read one idea at a time.', needs: 'Short paragraphs. Gallery photos fill every other screen.' },
  'report-update': { name: 'Report or update', use: 'Progress: what we did, learned and will do next.', needs: 'A three-sentence summary and parts.' },
  announcement: { name: 'Announcement', use: 'A call to action: we need help, sign up, enter.', needs: 'A button, and parts (one card per need).' },
};

const P = [
  'This is sample text. It shows how this layout sets out a story, so an editor can see the shape before choosing it. Every story on the site can use any layout, with a photo or without one.',
  'A story pasted from Google Docs keeps its paragraphs, bold words, lists and subheads. The website then adds the rhythm: a larger opening paragraph, a drop cap, styled subheads, and a quiet ornament when a long run of paragraphs needs a pause.',
  'Blocks such as pull quotes, fact boxes, photos and galleries are chosen from a menu in the editor. Each one has an "after paragraph" number, so it lands exactly where the editor wants it, and nobody types any code.',
  'Layouts that need sections, such as chapters, cards, timeline stops or screens, get them from parts. A part has a title and the paragraph it starts at. The words of the story are never typed twice.',
  'When there are no parts, the layout uses the subheads that came with the story. When there are no subheads either, it still works: a list becomes one card per paragraph, and a timeline becomes one stop per paragraph.',
  'Photos are uploaded once, as a landscape picture at least 1600 pixels wide. The website cuts every shape it needs from that one file, for the top of the story, the cards, the banner and the picture shown when the story is shared.',
  'The rules that protect learners stay the same in every layout. Learners never publish on their own. A learner story needs a parent or guardian to agree. There are no portraits of learners under 18.',
  'Numbers are only shown with their source, and quotes are only shown when they are copied word for word from the story. The website will not build if either rule is broken.',
  'Reading text is set large and dark, with about seventy characters on a line, so a long story stays comfortable on a phone in bright sunlight.',
  'This is the end of the sample text. The real stories on the site show each layout with real writing.',
];
const QA = ['What is this layout for?', 'Does it need a photo?'];
/** The first six words of sample paragraph n (1-based): parts start at an anchor, not a number. */
const at = (n: number) => P[n - 1].split(' ').slice(0, 6).join(' ');

function html(n: number, opts: { heads?: string[]; qa?: boolean } = {}) {
  const out: string[] = [];
  P.slice(0, n).forEach((p, i) => {
    if (opts.heads && opts.heads[i]) out.push(`<h2 id="${opts.heads[i].toLowerCase().replace(/[^a-z0-9]+/g, '-')}">${opts.heads[i]}</h2>`);
    out.push(`<p>${opts.qa && i === 2 ? QA[0] + ' ' : ''}${opts.qa && i === 5 ? QA[1] + ' ' : ''}${p.replace(/"/g, '&quot;')}</p>`);
  });
  out.push('<p><em>This is a sample. Real stories end with a short contact line like this one.</em></p>');
  return out.join('\n');
}

export async function sampleArticle(layout: (typeof LAYOUTS)[number], withPhoto: boolean) {
  const all = await allArticles();
  const pics = all.map((a) => a.data.photo).filter(Boolean) as any[];
  const info = LAYOUT_INFO[layout];
  const rendered = html(10, { qa: layout === 'qa' || layout === 'profile-interview' });
  const body = rendered.replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"');
  const parts =
    layout === 'long-read' ? [{ title: 'Pasting a story', start: at(2) }, { title: 'Blocks and parts', start: at(3) }, { title: 'Photos', start: at(6) }, { title: 'The rules', start: at(7) }]
    : layout === 'timeline' ? [{ title: 'First', start: at(2) }, { title: 'Then', start: at(3) }, { title: 'Next', start: at(4) }, { title: 'After that', start: at(6) }, { title: 'Now', start: at(8) }]
    : layout === 'list-guide' ? [{ title: 'Paste the story', start: at(2) }, { title: 'Add blocks', start: at(3) }, { title: 'Name the parts', start: at(4) }, { title: 'Upload one photo', start: at(6) }, { title: 'Check the rules', start: at(7) }, { title: 'Read it on a phone', start: at(9) }]
    : layout === 'visual-story' ? []
    : layout === 'report-update' ? [{ title: 'What we did', start: at(2) }, { title: 'What we learned', start: at(5) }, { title: 'What is next', start: at(8) }]
    : layout === 'announcement' ? [{ title: 'Writers', start: at(2) }, { title: 'Editors', start: at(3) }, { title: 'Photographers', start: at(6) }, { title: 'Readers', start: at(9) }]
    : [];
  const resume = ['announcement', 'list-guide', 'timeline', 'report-update'].includes(layout) ? at(10) : undefined;
  return {
    id: `sample-${layout}`,
    body,
    rendered: { html: rendered },
    data: {
      title: `${info.name}: how this layout looks`,
      dek: `Sample text for the ${info.name.toLowerCase()} layout. ${info.use}`,
      section: 'inside-iyp', layout, publishDate: new Date('2026-11-30T09:00:00+02:00'),
      byline: 'The Editor', authorType: 'staff', tags: [], teacherReviewed: layout === 'opinion',
      dropCap: true, ornaments: true, parts, resume,
      qa: layout === 'qa' || layout === 'profile-interview' ? [{ q: QA[0], before: 3 }, { q: QA[1], before: 6 }] : [],
      keypoints: layout === 'explainer' ? ['Any story can use any layout.', 'Blocks are chosen from a menu, never typed.', 'One photo upload makes every shape.'] : [],
      facts: layout === 'profile-interview' ? [{ label: 'Layout', value: info.name }, { label: 'Best for', value: info.use }, { label: 'Needs', value: info.needs }] : [],
      figures: layout === 'by-the-numbers' ? [
        { value: String(all.length), label: 'stories published on this website so far.', source: 'This website' },
        { value: String(LAYOUTS.length), label: 'article layouts an editor can choose from.', source: 'This website' },
        { value: '13', label: 'kinds of block an editor can place anywhere in a story.', source: 'This website' },
      ] : [],
      summary: layout === 'report-update' ? { did: 'Built sixteen layouts and thirteen kinds of block.', learned: 'A pasted story needs rhythm, not decoration.', next: 'Real stories in every layout.' } : {},
      cta: layout === 'announcement' ? { label: 'Contact us', url: '/contact/' } : undefined,
      signature: layout === 'editors-letter' ? 'The Editor' : undefined,
      signatureRole: layout === 'editors-letter' ? 'Independent Youth Press' : undefined,
      pullquote: 'Every story on the site can use any layout, with a photo or without one.',
      gallery: [], galleryStyle: 'grid', blocks: [],
      photo: withPhoto ? pics[layout.length % pics.length] : undefined,
      pics: layout === 'photo-essay' || layout === 'visual-story' ? (withPhoto ? pics.slice(0, 4) : []) : [],
    },
  };
}

/** Every block, for the blocks showcase. */
export async function sampleBlocks() {
  const all = await allArticles();
  const withPhoto = all.filter((a) => a.data.photo);
  const raw = (a: any) => ({ src: a.data.cover, alt: a.data.coverAlt, focus: a.data.coverFocus, imageSource: a.data.coverImageSource, credit: a.data.coverCredit, source: a.data.coverSource, licence: a.data.coverLicence, licenceUrl: a.data.coverLicenceUrl, caption: a.data.coverCaption });
  const ph = withPhoto.map(raw);
  return resolveBlocks([
    { type: 'pullquote', style: 'classic', text: 'A classic pull quote, set in italic with an opening mark.', cite: 'Sample' },
    { type: 'pullquote', style: 'big', text: 'A big pull quote, wider than the text, for the line that matters most.' },
    { type: 'pullquote', style: 'side', text: 'A pull quote in the margin, beside the text on a wide screen.' },
    { type: 'keypoints', points: ['Key points only restate the story.', 'Three to five is the right number.', 'They help a reader in a hurry.'] },
    { type: 'callout', style: 'note', title: 'A note', text: 'A note adds context the reader may need.' },
    { type: 'callout', style: 'did-you-know', text: 'A "did you know" box holds one interesting fact from the story.' },
    { type: 'callout', style: 'warning', title: 'Take care', text: 'A warning box is for safety information, for example what a learner must never do when reporting.' },
    { type: 'figure', size: 'inline', ...ph[0] },
    { type: 'figure', size: 'side', ...ph[1] },
    { type: 'figure', size: 'wide', ...ph[2] },
    { type: 'figure', size: 'full', ...ph[3] },
    { type: 'gallery', style: 'grid', photos: ph.slice(0, 6) },
    { type: 'gallery', style: 'mosaic', photos: ph.slice(0, 5) },
    { type: 'gallery', style: 'slider', photos: ph.slice(0, 6) },
    { type: 'compare', title: 'Two-column compare', leftTitle: 'With a photo', left: 'The photo leads\nA credit sits under it', rightTitle: 'Without a photo', right: 'A designed cover leads\nThe story looks finished either way' },
    { type: 'numbers', title: 'Numbers strip', items: [{ value: String(all.length), label: 'stories published', source: 'This website' }, { value: '16', label: 'layouts', source: 'This website' }, { value: '13', label: 'kinds of block', source: 'This website' }] },
    { type: 'factbox', title: 'Fact box', facts: [{ label: 'What', value: 'Short facts in a box' }, { label: 'Where', value: 'Anywhere in the story' }, { label: 'Rule', value: 'Only facts from the story' }] },
    { type: 'quote', text: 'A quote with a portrait shows initials unless the person is an adult who agreed to a photo.', name: 'Sample Name', role: 'Sample role' },
    { type: 'definition', term: 'Lede', text: 'The opening lines of a news story.' },
    { type: 'sources', items: [{ title: 'Protection of Personal Information Act' }, { title: "Children's Act" }] },
    { type: 'divider', style: 'asterism' }, { type: 'divider', style: 'rule' }, { type: 'divider', style: 'dots' },
    { type: 'related', title: 'Related stories row', stories: [] },
  ]);
}
