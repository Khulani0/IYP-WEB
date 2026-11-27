import { SECTIONS, MIN_SECTION_STORIES } from '../data/site';
import { getCollection, type CollectionEntry } from 'astro:content';
export type Article = CollectionEntry<'articles'>;

export async function allArticles(): Promise<Article[]> {
  const list = await getCollection('articles', ({ data }) => !data.draft && data.publishDate <= new Date());
  return list.sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());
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
export async function storyNumbers(): Promise<Map<string, number>> {
  const all = await allArticles();
  const asc = [...all].reverse();
  return new Map(asc.map((a, i) => [a.id, i + 1]));
}
/** The edition is named after the month of the newest story, for example "November 2026". */
export const editionName = (d: Date) =>
  d.toLocaleDateString('en-ZA', { month: 'long', year: 'numeric', timeZone: 'Africa/Johannesburg' });
export const sameMonth = (a: Date, b: Date) => editionName(a) === editionName(b);
export const fmtShort = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Africa/Johannesburg' });
