import { getCollection, type CollectionEntry } from 'astro:content';
import { MODULES, moduleByN } from '../data/course';

export type CourseEntry = CollectionEntry<'course'>;
export interface CoursePage {
  e: CourseEntry;
  id: string;          // stable progress id, e.g. "2-question-not-topic"
  url: string;         // /course/<module>/<lesson>/
  module: (typeof MODULES)[number];
  i: number;           // position in the whole course
  inModule: number;    // 1-based position in its module
  moduleCount: number; // pages in its module
  lessonNo?: number;   // 1-based, lessons only
  lessonCount: number; // lessons in its module
}

export async function coursePages(): Promise<CoursePage[]> {
  const all = (await getCollection('course')).sort((a, b) => a.data.module - b.data.module || a.data.order - b.data.order);
  return all.map((e, i) => {
    const m = moduleByN(e.data.module);
    const same = all.filter((x) => x.data.module === e.data.module);
    const lessons = same.filter((x) => x.data.kind === 'lesson');
    const li = lessons.indexOf(e);
    return {
      e, i, module: m,
      id: `${m.n}-${e.data.page}`,
      url: `/course/${m.slug}/${e.data.page}/`,
      inModule: same.indexOf(e) + 1,
      moduleCount: same.length,
      lessonNo: li >= 0 ? li + 1 : undefined,
      lessonCount: lessons.length,
    };
  });
}

export const kindLabel = (p: CoursePage) =>
  p.e.data.kind === 'lesson' ? `lesson ${p.lessonNo} of ${p.lessonCount}`
  : p.e.data.kind === 'exercise' ? 'practice'
  : p.e.data.kind === 'quiz' ? 'quiz'
  : p.e.data.kind === 'summary' ? 'summary'
  : 'your Story Pack';

// Model answers and quiz explanations are short plain text in frontmatter. Blank lines make paragraphs,
// lines starting "- " make a list, **words** become bold. Everything else is escaped.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
export function plainToHtml(s: string): string {
  return s.trim().split(/\n\s*\n/).map((block) => {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.every((l) => l.startsWith('- '))) return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
    return `<p>${inline(lines.join(' '))}</p>`;
  }).join('');
}
