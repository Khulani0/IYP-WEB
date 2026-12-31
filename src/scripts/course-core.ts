// What is open and what is done, worked out from the manifest the page carries (#course-manifest) and the state on this device.
// Shared by src/scripts/course.ts (every course page) and src/scripts/course-test.ts (the test page).
import { getState, storageOk, type CourseState } from './course-store';

export interface ManifestModule {
  n: number; slug: string; title: string; live: boolean; url: string;
  lessons: { id: string; title: string; url: string }[];
  test: { url: string } | null;
}
export interface Manifest { key: string; pass: number; finish: { capstone: string; exam: string; certificate: string }; modules: ManifestModule[] }

export const manifest: Manifest = (() => {
  try { return JSON.parse(document.getElementById('course-manifest')?.textContent || ''); } catch { return { key: '', pass: 0.8, finish: { capstone: '', exam: '', certificate: '' }, modules: [] }; }
})();
export const liveModules = manifest.modules.filter((m) => m.live);

/** If the browser will not save anything, every page is open: otherwise a learner could never get past the first lesson. */
export const free = (): boolean => !storageOk();

export const lessonDone = (s: CourseState, id: string) => !!s.lessons[id]?.done;
export const testPassed = (s: CourseState, n: number) => !!s.tests[String(n)]?.passed;

export function moduleOpen(s: CourseState, n: number): boolean {
  if (free()) return true;
  const i = liveModules.findIndex((m) => m.n === n);
  if (i < 0) return false;
  return i === 0 || testPassed(s, liveModules[i - 1].n);
}
export function lessonOpen(s: CourseState, n: number, index: number): boolean {
  if (free()) return true;
  const m = liveModules.find((x) => x.n === n);
  if (!m) return false;
  return index === 0 ? moduleOpen(s, n) : lessonDone(s, m.lessons[index - 1].id);
}
export function testOpen(s: CourseState, n: number): boolean {
  if (free()) return true;
  const m = liveModules.find((x) => x.n === n);
  if (!m || !m.lessons.length) return false;
  return moduleOpen(s, n) && lessonDone(s, m.lessons[m.lessons.length - 1].id);
}

// ----- The last three steps: the capstone, the final exam and the certificate -----
const lastLive = () => liveModules[liveModules.length - 1];
export const capstoneDone = (s: CourseState) => !!s.capstone?.done;
export const examPassed = (s: CourseState) => !!s.tests['final']?.passed;
/** The capstone opens when the last lesson of the last module is done (the same moment that module's test opens). */
export function capstoneOpen(s: CourseState): boolean {
  if (free()) return true;
  const m = lastLive();
  return !!m && testOpen(s, m.n);
}
/** The final exam opens when every module test is passed and the capstone is done. */
export function examOpen(s: CourseState): boolean {
  if (free()) return true;
  return liveModules.length > 0 && liveModules.every((m) => testPassed(s, m.n)) && capstoneDone(s);
}
/** The certificate opens when the final exam is passed. */
export const certificateOpen = (s: CourseState): boolean => free() || examPassed(s);
export type FinishId = 'capstone' | 'exam' | 'certificate';
export function finishState(s: CourseState, id: FinishId): 'locked' | 'open' | 'passed' {
  if (id === 'capstone') return capstoneDone(s) ? 'passed' : capstoneOpen(s) ? 'open' : 'locked';
  if (id === 'exam') return examPassed(s) ? 'passed' : examOpen(s) ? 'open' : 'locked';
  return s.cert?.name ? 'passed' : certificateOpen(s) ? 'open' : 'locked';
}

export type ModState = 'locked' | 'open' | 'progress' | 'passed';
export function moduleState(s: CourseState, n: number): ModState {
  const m = liveModules.find((x) => x.n === n);
  if (!m) return 'locked';
  if (testPassed(s, n)) return 'passed';
  if (!moduleOpen(s, n)) return 'locked';
  return m.lessons.some((l) => lessonDone(s, l.id)) ? 'progress' : 'open';
}
export function moduleProgress(s: CourseState, n: number): number {
  const m = liveModules.find((x) => x.n === n);
  if (!m) return 0;
  const total = m.lessons.length + 1;
  return Math.round(((m.lessons.filter((l) => lessonDone(s, l.id)).length + (testPassed(s, n) ? 1 : 0)) / total) * 100);
}

/** The first page in the course the learner has not finished: a lesson, then the module test, then the next module. */
export function resume(s: CourseState): { url: string; title: string } | null {
  for (const m of liveModules) {
    for (const l of m.lessons) if (!lessonDone(s, l.id)) return { url: l.url, title: l.title };
    if (!testPassed(s, m.n) && m.test) return { url: m.test.url, title: `Module ${m.n} test` };
  }
  if (!capstoneDone(s)) return { url: manifest.finish.capstone, title: 'The capstone article' };
  if (!examPassed(s)) return { url: manifest.finish.exam, title: 'The final exam' };
  return { url: manifest.finish.certificate, title: 'Your certificate' };
}

/** The title of a course page by its address, for "Continue where you stopped". */
export function titleOfUrl(url: string): string | null {
  if (url === manifest.finish.capstone) return 'The capstone article';
  if (url === manifest.finish.exam) return 'The final exam';
  if (url === manifest.finish.certificate) return 'Your certificate';
  for (const m of manifest.modules) {
    if (m.url === url) return `Module ${m.n}: ${m.title}`;
    if (m.test && m.test.url === url) return `Module ${m.n} test`;
    const l = m.lessons.find((x) => x.url === url);
    if (l) return l.title;
  }
  return null;
}

/** Has the learner done anything yet? */
export function started(s: CourseState): boolean {
  return Object.keys(s.lessons).length > 0 || Object.keys(s.tests).length > 0;
}

/** What to tell a learner who opens a page that is not open yet. */
export function lockedText(s: CourseState, kind: 'lesson' | 'test' | 'capstone' | 'exam' | 'certificate', n: number, index: number): string {
  if (kind === 'capstone') return 'The capstone opens when you have finished every lesson in the last module.';
  if (kind === 'exam') {
    const miss = liveModules.find((m) => !testPassed(s, m.n));
    if (miss) return `The final exam opens when you have passed every module test. Next: the Module ${miss.n} test.`;
    return 'The final exam opens when you have finished the capstone article.';
  }
  if (kind === 'certificate') return 'Your certificate opens when you pass the final exam.';
  const m = liveModules.find((x) => x.n === n);
  if (!m) return 'Finish the earlier lessons first.';
  if (kind === 'lesson' && index === 0) {
    const prev = liveModules[liveModules.findIndex((x) => x.n === n) - 1];
    return prev ? `Pass the Module ${prev.n} test first: ${prev.title}.` : 'Finish the earlier lessons first.';
  }
  if (kind === 'lesson') return `Finish the lesson before it first: ${m.lessons[index - 1].title}.`;
  const miss = m.lessons.find((l) => !lessonDone(s, l.id));
  return miss ? `Finish the lesson ${miss.title} first.` : 'Finish the earlier lessons first.';
}
