import { SECTIONS, MIN_SECTION_STORIES } from '../data/site';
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
