// "Write Your First Story": IYP's free self-study course. Lesson text lives in src/content/course/.
// Progress and notes are kept only in the learner's browser, under keys that start with COURSE.key.
export const COURSE = {
  name: 'Write Your First Story',
  short: 'Free course',
  key: 'iyp-course-v1',
  minutes: 150,
  grades: 'Grades 8 to 12',
};

export const MODULES = [
  { n: 1, slug: 'what-the-competition-asks', title: 'What this competition asks', minutes: 20 },
  { n: 2, slug: 'choosing-a-question', title: 'Choosing a question you can answer from documents', minutes: 25 },
  { n: 3, slug: 'finding-and-trusting-sources', title: 'Finding and trusting sources', minutes: 30 },
  { n: 4, slug: 'reading-numbers-fairly', title: 'Reading numbers fairly', minutes: 25 },
  { n: 5, slug: 'writing-it', title: 'Writing it', minutes: 35 },
  { n: 6, slug: 'check-it-like-a-judge', title: 'Check it like a judge', minutes: 15 },
] as const;

export const moduleByN = (n: number) => MODULES.find((m) => m.n === n)!;

// IYP's judging guide (100 marks), in plain words. From the competition rules (Draft 2, 27 October 2026).
export const RUBRIC = [
  { key: 'question', marks: 15, name: 'A clear question that matters to the public', ask: 'Could a stranger say in one sentence what your article set out to answer, and why it matters to people?' },
  { key: 'research', marks: 15, name: 'Your own research choices and findings', ask: 'For practice: did you choose which parts of the pack to use, and find something in them on your own?' },
  { key: 'evidence', marks: 20, name: 'Quality of evidence', ask: 'Do your main points rest on strong, original documents, not on someone repeating them?' },
  { key: 'accuracy', marks: 20, name: 'Accuracy, context and reasoning', ask: 'Does every number match its source, with its date, and do your conclusions follow from the evidence?' },
  { key: 'fairness', marks: 10, name: 'Fairness and responsible reporting', ask: 'Did you report what the documents show, including the parts that do not suit your point, and follow every safety rule?' },
  { key: 'structure', marks: 10, name: 'Structure and clarity', ask: 'Does it open with your main finding and move in an order a reader can follow?' },
  { key: 'naming', marks: 5, name: 'Naming your sources', ask: 'Can a reader tell where each important fact came from?' },
  { key: 'writing', marks: 5, name: 'Clear writing', ask: 'Short sentences, plain words, no mistakes you could have caught by reading it aloud?' },
] as const;

// "Are you sure?": IYP's before-you-submit checklist.
export const CHECKLIST = [
  'My article answers one clear question using checked facts.',
  'Every important number and claim matches a source in my research record.',
  'I followed all the safety rules and included no one\u2019s private information.',
  'I did not use AI tools, and I recorded any help I received.',
  'My parent or guardian has registered me and given permission.',
] as const;

// IYP's research record: the nine rows a learner fills in as she goes.
export const RECORD = [
  { key: 'rr-title', label: 'Category and article title' },
  { key: 'rr-question', label: 'The question I answered' },
  { key: 'rr-finding', label: 'My main checked finding' },
  { key: 'rr-source1', label: 'Source 1 (organisation, title, date, link)' },
  { key: 'rr-source2', label: 'Source 2 (organisation, title, date, link)' },
  { key: 'rr-other', label: 'Other sources and any calculations' },
  { key: 'rr-checked', label: 'How I checked my numbers' },
  { key: 'rr-cannot', label: 'What my evidence cannot show' },
  { key: 'rr-help', label: 'Help I received' },
] as const;

// The Story Pack: the learner's saved notes, gathered in this order. Keys match the boxes in the lessons.
export const PACK = [
  { title: 'My practice question', items: [{ key: 'practice-question', label: 'The question I chose for the Practice Pack' }] },
  { title: 'My source notes', items: [
    { key: 'm3-doc1', label: 'Document 1, the water report' },
    { key: 'm3-doc2-3', label: 'Documents 2 and 3, the plan and the policy' },
    { key: 'm3-doc4', label: 'Document 4, the press release' },
    { key: 'source-notes', label: 'My main source' },
    { key: 'm4-share', label: 'Working: piped water shares' },
    { key: 'm4-target', label: 'Working: the 90% target' },
    { key: 'm4-claims', label: 'Working: checking the press release' },
    { key: 'm4-cannot', label: 'What the pack cannot show' },
  ] },
  { title: 'My plan', items: [{ key: 'm5-plan', label: 'Plan' }] },
  { title: 'My headline', items: [{ key: 'headline', label: 'Headline' }] },
  { title: 'My practice article', items: [{ key: 'article', label: 'Article' }, { key: 'sources-list', label: 'Sources' }] },
  { title: 'My research record', items: RECORD.map((r) => ({ key: r.key, label: r.label })) },
  { title: 'My checklist', items: CHECKLIST.map((c, i) => ({ key: `check-${i + 1}`, label: c, check: true })) },
] as { title: string; items: { key: string; label: string; check?: boolean }[] }[];
