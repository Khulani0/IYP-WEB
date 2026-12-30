import { SECTIONS, MIN_SECTION_STORIES, sectionBySlug } from '../data/site';
import { getCollection, type CollectionEntry } from 'astro:content';
import { toPic, type Pic } from './photos';
type Entry = CollectionEntry<'articles'>;
/** A published story, with its photos resolved: data.photo is the cover (or undefined), data.pics the gallery. */
export type Article = Entry & { data: Entry['data'] & { photo?: Pic; pics: Pic[] } };

/** Resolve the photos inside blocks: figure -> pic, gallery -> pics, quote portrait -> pic. */
export function resolveBlocks(blocks: any[]) {
  return blocks.map((b) => b.type === 'figure' ? { ...b, pic: toPic(b) }
    : b.type === 'gallery' ? { ...b, pics: b.photos.map((x: any) => toPic(x)) }
    : b.type === 'quote' && b.portrait ? { ...b, pic: toPic(b.portrait) } : b);
}

let cache: Promise<Article[]> | undefined;
export function allArticles(): Promise<Article[]> {
  if (import.meta.env.DEV) cache = undefined; // always fresh while editing
  cache ??= (async () => {
    const list = await getCollection('articles', ({ data }) => !data.draft && data.publishDate <= new Date());
    return list
      .map((a) => {
        const d = a.data;
        const photo = toPic({ src: d.cover, alt: d.coverAlt, focus: d.coverFocus, imageSource: d.coverImageSource, credit: d.coverCredit, source: d.coverSource, licence: d.coverLicence, licenceUrl: d.coverLicenceUrl, caption: d.coverCaption });
        const pics = d.gallery.map((g) => toPic(g)!).filter(Boolean);
        return { ...a, data: { ...d, photo, pics, blocks: resolveBlocks(d.blocks) } } as Article;
      })
      .sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());
  })();
  return cache;
}
export function readMinutes(body: string | undefined): number {
  const words = (body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Johannesburg' });
export const isoDate = (d: Date) => d.toISOString();

/** Sections with enough published stories to be shown in nav, menu, home rows and footer. */
export async function liveSections() {
  const all = await allArticles();
  return SECTIONS.filter((s) => all.filter((a) => a.data.section === s.slug).length >= MIN_SECTION_STORIES);
}

/** Story numbers: each published story gets a permanent ordinal in publication order (oldest is No. 1). */
/** The cover story: the newest story the editor ticked as cover story, otherwise the newest story. */
export async function coverStory(): Promise<Article | undefined> {
  const all = await allArticles();
  return all.find((a) => a.data.coverStory) ?? all[0];
}
export async function storyNumbers(): Promise<Map<string, number>> {
  const all = await allArticles();
  const asc = [...all].reverse();
  return new Map(asc.map((a, i) => [a.id, i + 1]));
}
export const fmtShort = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Africa/Johannesburg' });

/** The small red label above a headline: what kind of story it is, or its section for an ordinary story. */
const KIND: Record<string, string> = {
  opinion: 'Opinion', explainer: 'Explainer', qa: 'Q&A', brief: 'In brief', 'long-read': 'Long read', 'profile-interview': 'Profile',
  timeline: 'Timeline', 'by-the-numbers': 'By the numbers', 'editors-letter': "Editor's letter", 'list-guide': 'Guide',
  'visual-story': 'Visual story', 'report-update': 'Report', announcement: 'Announcement', 'photo-essay': 'Photo essay', feature: 'Feature',
};
export const kickerFor = (a: Article) => KIND[a.data.layout] ?? sectionBySlug(a.data.section).name;
/** "3 min read" */
export const readLabel = (a: Article) => `${readMinutes(a.body)} min read`;

/** How many story cards one section block shows on the front page; the rest are one tap away on the section page. */
export const HOME_PER_SECTION = 8;

/**
 * What the front page shows, in reading order. A story is a picture card once at most, so a photograph is never shown twice;
 * the text-only lists ("In brief" and "Editor's picks") may name a story that is also a card.
 *  lead    the cover story (the editor's choice, otherwise the newest)
 *  brief   the newest four stories after the lead, headline only (stories ticked "featured" are left for the picks)
 *  picks   up to four stories ticked "featured"; if fewer, filled with the newest stories not already in "In brief"
 *  blocks  one per live section: its newest stories as picture cards, without the lead and the brief
 */
export async function frontPage() {
  const all = await allArticles();
  const lead = await coverStory();
  const others = all.filter((a) => a.id !== lead?.id);
  const featured = others.filter((a) => a.data.featured).slice(0, 4);
  const featuredIds = new Set(featured.map((a) => a.id));
  const brief = others.filter((a) => !featuredIds.has(a.id)).slice(0, 4);
  const briefIds = new Set(brief.map((a) => a.id));
  const picks = [...featured, ...others.filter((a) => !featuredIds.has(a.id) && !briefIds.has(a.id))].slice(0, 4);
  const blocks = (await liveSections())
    .map((s) => ({ s, total: all.filter((a) => a.data.section === s.slug).length, items: others.filter((a) => a.data.section === s.slug && !briefIds.has(a.id)).slice(0, HOME_PER_SECTION) }))
    .filter((b) => b.items.length > 0);
  return { all, lead, brief, picks, blocks };
}
