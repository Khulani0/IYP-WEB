// "Journalism Foundations: research and write a real article", IYP's free self-study course.
// Lesson text lives in src/content/course/m<N>/. The file formats and rules are in docs/course-engine.md.
// Progress, answers and notes are kept only in the learner's browser, under COURSE.key (see src/scripts/course-store.ts).
export const COURSE = {
  name: 'Journalism Foundations',
  subtitle: 'research and write a real article',
  full: 'Journalism Foundations: research and write a real article',
  short: 'Free course',
  key: 'iyp-course-v2',
  hours: 6,
  minutes: 360,
  grades: 'Grades 8 to 12',
  pass: 0.8,   // 8 of 10
  testSize: 10,
} as const;

// Each module has an accent colour. `ink` is the text colour to use ON the accent (navy or white); every pair is at least 4.5:1.
export const MODULES = [
  { n: 1, slug: 'what-journalism-is', title: 'What journalism is', hook: 'What reporters do, and what the work is for.', minutes: 45, accent: '#ff5a4d', ink: '#0e2240' },
  { n: 2, slug: 'news-judgement', title: 'News judgement', hook: 'How editors decide what is news.', minutes: 45, accent: '#ffb400', ink: '#0e2240' },
  { n: 3, slug: 'ethics-and-the-law', title: 'Ethics and the law', hook: 'The rules that protect people and your work.', minutes: 45, accent: '#6f4bff', ink: '#ffffff' },
  { n: 4, slug: 'research', title: 'Research', hook: 'Find and read documents you can trust.', minutes: 45, accent: '#00c2a8', ink: '#0e2240' },
  { n: 5, slug: 'verification-and-media-literacy', title: 'Verification and media literacy', hook: 'Check a claim before you believe it.', minutes: 45, accent: '#2d8cff', ink: '#0e2240' },
  { n: 6, slug: 'numbers-and-data', title: 'Numbers and data', hook: 'Read figures fairly and count them right.', minutes: 45, accent: '#7ed321', ink: '#0e2240' },
  { n: 7, slug: 'writing', title: 'Writing', hook: 'Turn what you found into clear sentences.', minutes: 45, accent: '#ff4fa3', ink: '#0e2240' },
  { n: 8, slug: 'editing-and-publishing', title: 'Editing and publishing', hook: 'Cut, check and finish your article.', minutes: 45, accent: '#22c7e0', ink: '#0e2240' },
] as const;
export type ModuleMeta = (typeof MODULES)[number];

export const moduleByN = (n: number) => MODULES.find((m) => m.n === n)!;
export const moduleBySlug = (s: string) => MODULES.find((m) => m.slug === s);

// The five safety rules shown on the landing page (and repeated in module 1).
export const SAFETY = [
  'Use documents only. You may read them on a school or library computer if your parent or guardian knows.',
  'Never contact anyone, not even to ask for help finding something. You never interview, phone, message or email anyone.',
  'Never go anywhere to collect information or to take photographs of people or places.',
  'Never investigate a person or write about problems at your own school. Never collect anyone\u2019s private information.',
  'Write every word yourself. Do not use AI tools to research, write, summarise or translate.',
] as const;

// The capstone article: how long it must be. These are targets for this course, not competition rules (IYP announces those before entries open).
// The word count covers the article text only, not the headline, standfirst or source list.
export const CAPSTONE = {
  bands: [
    { id: 'g8-9', label: 'Grades 8 and 9', min: 350, max: 600 },
    { id: 'g10-12', label: 'Grades 10 to 12', min: 500, max: 800 },
  ],
} as const;

// The final exam: drawn from all eight module banks.
export const EXAM = { size: 25, pass: 0.8, need: 20 } as const;

// The last three steps after the eight modules.
export const FINISH = {
  capstone: { url: '/course/capstone/', title: 'The capstone article' },
  exam: { url: '/course/final-exam/', title: 'The final exam' },
  certificate: { url: '/course/certificate/', title: 'Your certificate' },
} as const;
