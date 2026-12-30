import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { readDate } from './lib/dates.mjs';

const sections = ['society','education','tech-media','culture','voices','science','sport','inside-iyp'] as const;
export const LAYOUTS = [
  'standard', 'feature', 'opinion', 'explainer', 'photo-essay', 'qa', 'brief',
  'long-read', 'profile-interview', 'timeline', 'by-the-numbers', 'editors-letter', 'list-guide', 'visual-story', 'report-update', 'announcement',
] as const;

// Photo fields. The full rules (size, landscape, alt text, credit, consent) are checked in plain English
// by scripts/check-content.mjs before every build. These types only make sure the values are the right kind.
const FOCUS = ['centre', 'top', 'bottom', 'left', 'right'] as const;
const LICENCES = ['CC0', 'CC BY', 'CC BY-SA', 'Public domain', 'Pexels licence', 'Unsplash licence', 'Pixabay licence'] as const;
const photo = {
  alt: z.string().optional(),
  focus: z.enum(FOCUS).default('centre'),
  // "own": a photograph taken by or for IYP. "licensed": a free licensed photograph from another site.
  imageSource: z.enum(['own', 'licensed']).default('own'),
  credit: z.string().optional(),
  // Own photo only: everyone identifiable in it, or their parent or guardian, agreed.
  consent: z.boolean().default(false),
  // Licensed photo only.
  source: z.string().url().optional(),
  licence: z.enum(LICENCES).optional(),
  licenceUrl: z.string().url().optional(),
  caption: z.string().optional(),
};

// Dates are plain text in Pages CMS. See src/lib/dates.mjs for the formats. An empty value counts as not set.
const dateField = (label: string, required = false) => z.any().transform((v, ctx): Date | undefined => {
  let d: Date | undefined;
  try { d = readDate(v); }
  catch (e) { ctx.addIssue({ code: z.ZodIssueCode.custom, message: `${label}: ${(e as Error).message}` }); return z.NEVER; }
  if (required && !d) { ctx.addIssue({ code: z.ZodIssueCode.custom, message: `${label} is empty. Every story needs one.` }); return z.NEVER; }
  return d;
});
const requiredDate = (label: string) => dateField(label, true) as unknown as z.ZodType<Date>;

const photoObj = z.object({ src: z.string(), ...photo });
// Pages CMS may save an untouched optional field as null or an empty string. Treat both as "not set".
const clean = (v: any): any => Array.isArray(v) ? v.map(clean)
  : v && typeof v === 'object' && !(v instanceof Date) ? Object.fromEntries(Object.entries(v).filter(([, x]) => x !== null && x !== '').map(([k, x]) => [k, clean(x)]))
  : v;
const sourced = z.object({ value: z.string().min(1), label: z.string().min(1), source: z.string().min(2, 'Every number needs its source.'), sourceUrl: z.string().url().optional() });

// Blocks the editor can place anywhere in a story, chosen from a menu in Pages CMS (a "block" field,
// stored with the key "type"). "after" is the paragraph number the block follows: 0 puts it before the
// first paragraph, empty puts it at the end. Full rules are checked by scripts/check-content.mjs.
const after = { after: z.number().int().min(0).optional() };
const BLOCK = z.discriminatedUnion('type', [
  z.object({ type: z.literal('pullquote'), ...after, text: z.string().min(1), cite: z.string().optional(), style: z.enum(['classic', 'big', 'side']).default('classic') }),
  z.object({ type: z.literal('keypoints'), ...after, title: z.string().optional(), points: z.array(z.string()).min(1) }),
  z.object({ type: z.literal('callout'), ...after, style: z.enum(['note', 'did-you-know', 'warning']).default('note'), title: z.string().optional(), text: z.string().min(1) }),
  z.object({ type: z.literal('figure'), ...after, size: z.enum(['inline', 'wide', 'full', 'side']).default('inline'), src: z.string(), ...photo }),
  z.object({ type: z.literal('gallery'), ...after, style: z.enum(['grid', 'mosaic', 'slider']).default('grid'), photos: z.array(photoObj) }),
  z.object({ type: z.literal('compare'), ...after, title: z.string().optional(), leftTitle: z.string(), left: z.string(), rightTitle: z.string(), right: z.string() }),
  z.object({ type: z.literal('numbers'), ...after, title: z.string().optional(), items: z.array(sourced).min(1) }),
  z.object({ type: z.literal('factbox'), ...after, title: z.string().default('Fact box'), facts: z.array(z.object({ label: z.string(), value: z.string() })).min(1) }),
  z.object({ type: z.literal('quote'), ...after, text: z.string().min(1), name: z.string().min(1), role: z.string().optional(), portrait: z.object({ src: z.string().optional(), ...photo }).optional(), adult: z.boolean().default(false) }),
  z.object({ type: z.literal('definition'), ...after, term: z.string().min(1), text: z.string().min(1) }),
  z.object({ type: z.literal('sources'), ...after, title: z.string().default('Sources'), items: z.array(z.object({ title: z.string(), url: z.string().url().optional(), note: z.string().optional() })).min(1) }),
  z.object({ type: z.literal('divider'), ...after, style: z.enum(['asterism', 'rule', 'dots']).default('asterism') }),
  z.object({ type: z.literal('related'), ...after, title: z.string().default('Read next'), stories: z.array(z.string()).default([]) }),
]);
export type BlockData = z.infer<typeof BLOCK>;

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.preprocess(clean, z.object({
    title: z.string().max(110),
    dek: z.string().min(40).max(220),
    section: z.enum(sections),
    layout: z.enum(LAYOUTS).default('standard'),
    publishDate: requiredDate('Publish date'),
    updatedDate: dateField('Updated date').optional(),
    // Real first publication date on the old WordPress site. Kept for the record, never shown to readers.
    originalPublishDate: dateField('Original date on the old website').optional(),
    byline: z.string().trim().min(1, 'Byline must not be empty.'),
    // "learner": a story by a learner, entered and published by an IYP editor. "staff": a piece written by IYP itself.
    authorType: z.enum(['learner', 'staff']).default('learner'),
    school: z.string().optional(),
    tags: z.array(z.string()).default([]),
    // Cover photograph (optional): one landscape photo, at least 1600 px wide. Stored as "/photos/name.jpg".
    // Every other shape (hero, cards, banner, social card, square) is cut from it at build time.
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    coverFocus: z.enum(FOCUS).default('centre'),
    coverImageSource: z.enum(['own', 'licensed']).default('own'),
    coverCredit: z.string().optional(),
    coverConsent: z.boolean().default(false),
    coverSource: z.string().url().optional(),
    coverLicence: z.enum(LICENCES).optional(),
    coverLicenceUrl: z.string().url().optional(),
    coverCaption: z.string().optional(),
    // Gallery: 2 to 12 photos, shown as a grid or a slider (the photo-essay layout weaves them into the story).
    gallery: z.array(z.object({ src: z.string(), ...photo, wide: z.boolean().default(false) })).default([]),
    galleryStyle: z.enum(['grid', 'slider']).default('grid'),
    // Explainer layout: short points that only restate the story.
    keypoints: z.array(z.string().max(200)).default([]),
    // Q&A layout: questions taken word for word from the story, shown as headings before paragraph number "before".
    qa: z.array(z.object({ q: z.string(), before: z.number().int().min(1) })).default([]),
    // Story rhythm: a drop cap on the first paragraph, and an ornament break every few paragraphs when the story has no subheads.
    dropCap: z.boolean().default(true),
    ornaments: z.boolean().default(true),
    // Parts: name the sections of a story without retyping it. Each part starts at the paragraph whose first words
    // match "start" (copy the first six words of that paragraph from the story). Long read: chapters. List guide: cards.
    // Timeline: stops. Visual story: screens. Report update and announcement: sections and need cards.
    // "resume" (optional): the first words of the paragraph where normal text starts again after the parts.
    // If no parts are set, the story's own subheads (from Google Docs) are used.
    parts: z.array(z.object({ title: z.string().min(1), start: z.string().min(3) })).default([]),
    resume: z.string().optional(),
    // Profile and interview: a facts box.
    facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    // By the numbers: large figures. Each needs its source. Never invent a number.
    figures: z.array(sourced).default([]),
    // Editor's letter: the sign-off under the letter (defaults to the byline).
    signature: z.string().optional(),
    signatureRole: z.string().optional(),
    // Report update: one sentence each, restating the story.
    summary: z.object({ did: z.string().optional(), learned: z.string().optional(), next: z.string().optional() }).default({}),
    // Announcement: the call to action.
    cta: z.object({ label: z.string(), url: z.string() }).optional(),
    // Blocks placed in the story (see BLOCK above).
    blocks: z.array(BLOCK).default([]),
    // The editor's chosen cover story for the front page. If none is ticked, the newest story leads.
    coverStory: z.boolean().default(false),
    // Optional. Tick to put the story in "Editor's picks" on the front page. Up to four show; with none ticked the picks are the next newest stories.
    featured: z.boolean().default(false),
    // A sentence copied word for word from the story, used as an oversized quote. The build fails if it is not in the text.
    pullquote: z.string().max(240).optional(),
    // Optional: a teacher also read the story. Shows a small "Teacher reviewed" badge. Not required to publish.
    teacherReviewed: z.boolean().default(false),
    // Learner stories only: a parent or guardian agreed to this story being published. Required to publish.
    parentConsent: z.boolean().default(false),
    seoTitle: z.string().max(70).optional(),
    seoDescription: z.string().max(165).optional(),
    draft: z.boolean().default(true),
  }).superRefine((d, ctx) => {
    if (d.gallery.length === 1 || d.gallery.length > 12) {
      ctx.addIssue({ code: 'custom', path: ['gallery'], message: 'A gallery needs between 2 and 12 photos.' });
    }
    if (d.authorType === 'learner' && !d.draft && !d.parentConsent) {
      ctx.addIssue({ code: 'custom', path: ['parentConsent'], message: 'This learner story cannot be published yet. Tick "A parent or guardian agreed to this story being published" once you have their consent, or keep the story as a draft.' });
    }
    if (d.authorType === 'learner' && d.byline.trim() === '') {
      ctx.addIssue({ code: 'custom', path: ['byline'], message: 'Learner stories need the consented byline.' });
    }
  })),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(165),
    updatedDate: dateField('Last updated').optional(),
  }),
});

// "Write Your First Story", the free self-study course. See src/data/course.ts and src/pages/course/.
const option = z.object({ text: z.string(), correct: z.boolean().default(false), why: z.string() });
const course = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/course' }),
  schema: z.object({
    module: z.number().int().min(1).max(6),
    order: z.number().int().min(1),
    kind: z.enum(['lesson', 'exercise', 'quiz', 'summary', 'storypack']),
    title: z.string().max(52),
    page: z.string().regex(/^[a-z0-9-]+$/), // the last part of the URL (not "slug": the loader would use it as the id)
    minutes: z.number().int().min(1).max(20),
    description: z.string().min(110).max(155),
    // Quiz: five questions, each with exactly one right option and an explanation for every option.
    questions: z.array(z.object({ q: z.string(), options: z.array(option).min(2).max(4) })).optional(),
    // Exercise: boxes the learner types into. Each id is the key her note is saved under on her device.
    prompts: z.array(z.object({ id: z.string().regex(/^[a-z0-9-]+$/), label: z.string(), hint: z.string().optional(), rows: z.number().int().default(4), model: z.string().optional() })).optional(),
    // Special tools: the Module 5 writing page and the Module 6 checking page.
    tool: z.enum(['writing', 'check']).optional(),
    pack: z.boolean().default(false), // show the Practice Pack one tap away
    // Summary: "What you can do now", three plain sentences.
    cando: z.array(z.string()).length(3).optional(),
  }).superRefine((d, ctx) => {
    if (d.kind === 'quiz') {
      if (!d.questions || d.questions.length !== 5) ctx.addIssue({ code: 'custom', path: ['questions'], message: 'A quiz needs exactly five questions.' });
      d.questions?.forEach((q, i) => { if (q.options.filter((o) => o.correct).length !== 1) ctx.addIssue({ code: 'custom', path: ['questions', i], message: 'Each question needs exactly one right answer.' }); });
    }
    if (d.kind === 'summary' && !d.cando) ctx.addIssue({ code: 'custom', path: ['cando'], message: 'A summary needs three "What you can do now" sentences.' });
    if (d.kind === 'exercise' && !d.prompts?.length && !d.tool) ctx.addIssue({ code: 'custom', path: ['prompts'], message: 'An exercise needs at least one box to type in.' });
  }),
});

export const collections = { articles, pages, course };
