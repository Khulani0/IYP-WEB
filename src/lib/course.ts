// Loads the course from the content collections and builds the structure the pages and the browser script share.
// Everything here runs at build time. The browser gets only the small manifest (see manifestOf).
import { getCollection, type CollectionEntry } from 'astro:content';
import { MODULES, COURSE, FINISH, type ModuleMeta } from '../data/course';
import type { QuestionData } from '../content.config';

export interface Lesson {
  id: string;            // progress id: "m1-what-journalism-is-for"
  n: number;             // module number
  order: number;         // 1-based position in its module
  page: string;
  title: string;
  minutes: number;
  description: string;
  objectives: string[];
  checks: QuestionData[];
  exercises: string[];
  url: string;           // /course/<module-slug>/<page>/
  entry: CollectionEntry<'course'>;
}
export interface Term { id: string; term: string; def: string; lesson: string; n: number; lessonTitle: string; lessonUrl: string }
export interface BankQuestion extends QuestionData { id: string; lesson: string }
export interface CourseModule extends ModuleMeta {
  live: boolean;
  url: string;
  testUrl: string;
  testId: string;
  lessons: Lesson[];
  terms: Term[];
  bank: BankQuestion[];
  lessonMinutes: number;
}
export interface Course {
  modules: CourseModule[];
  lessons: Lesson[];
  exercises: Map<string, any>;
  terms: Term[];
}

let cache: Promise<Course> | null = null;
export function loadCourse(): Promise<Course> { return (cache ??= build()); }

async function build(): Promise<Course> {
  const [entries, bank, ex, glossary] = await Promise.all([
    getCollection('course'), getCollection('coursebank'), getCollection('courseex'), getCollection('glossary'),
  ]);
  const lessons: Lesson[] = entries
    .map((e) => {
      const d = e.data, m = MODULES.find((x) => x.n === d.module)!;
      return {
        id: `m${d.module}-${d.page}`, n: d.module, order: d.order, page: d.page, title: d.title, minutes: d.minutes,
        description: d.description, objectives: d.objectives, checks: d.checks as QuestionData[], exercises: d.exercises,
        url: `/course/${m.slug}/${d.page}/`, entry: e,
      };
    })
    .sort((a, b) => a.n - b.n || a.order - b.order);
  const byPage = new Map(lessons.map((l) => [`${l.n}/${l.page}`, l]));

  const terms: Term[] = glossary.map((g) => {
    const l = byPage.get(`${g.data.module}/${g.data.lesson}`);
    return { id: g.data.id, term: g.data.term, def: g.data.def, lesson: g.data.lesson, n: g.data.module, lessonTitle: l?.title ?? '', lessonUrl: l?.url ?? '' };
  }).filter((t) => t.lessonUrl).sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }));

  const modules: CourseModule[] = MODULES.map((m) => {
    const ls = lessons.filter((l) => l.n === m.n);
    return {
      ...m,
      live: ls.length > 0,
      url: `/course/${m.slug}/`,
      testUrl: `/course/${m.slug}/test/`,
      testId: `m${m.n}`,
      lessons: ls,
      lessonMinutes: ls.reduce((a, l) => a + l.minutes, 0),
      terms: terms.filter((t) => t.n === m.n),
      bank: bank.filter((b) => b.data.module === m.n).map((b) => ({ ...(b.data as any) })).sort((a, b) => a.id.localeCompare(b.id)),
    };
  });
  const exercises = new Map<string, any>(ex.map((e) => [e.data.id, e.data]));
  return { modules, lessons, exercises, terms };
}

/** What the browser needs to decide what is open: modules, lesson ids in order, and the address of each page. */
export function manifestOf(c: Course) {
  return {
    key: COURSE.key,
    pass: COURSE.pass,
    finish: { capstone: FINISH.capstone.url, exam: FINISH.exam.url, certificate: FINISH.certificate.url },
    modules: c.modules.map((m) => ({
      n: m.n, slug: m.slug, title: m.title, live: m.live, url: m.url,
      lessons: m.lessons.map((l) => ({ id: l.id, title: l.title, url: l.url })),
      test: m.live ? { url: m.testUrl } : null,
    })),
  };
}

/** JSON for a <script type="application/json"> block: "<" is escaped so the data can never close the tag. */
export const jsonForScript = (v: unknown) => JSON.stringify(v).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, '');

/** "2026-12-31" becomes "31 December 2026". */
export function longDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${Number(m[3])} ${months[Number(m[2]) - 1]} ${m[1]}`;
}

export const hoursText = () => `about ${COURSE.hours} hours`;

// Short plain text to HTML: blank lines make paragraphs, lines starting "- " make a list, **words** become bold. Everything else is escaped.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
export function plainToHtml(s: string): string {
  return s.trim().split(/\n\s*\n/).map((block) => {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.every((l) => l.startsWith('- '))) return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
    return `<p>${inline(lines.join(' '))}</p>`;
  }).join('');
}
