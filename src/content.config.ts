import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const sections = ['society','education','tech-media','culture','voices','science','sport','inside-iyp'] as const;
export const LAYOUTS = ['standard', 'feature', 'opinion', 'explainer', 'photo-essay', 'qa', 'brief'] as const;

// Photo fields. The full rules (size, landscape, alt text, credit, consent) are checked in plain English
// by scripts/check-content.mjs before every build. These types only make sure the values are the right kind.
const FOCUS = ['centre', 'top', 'bottom', 'left', 'right'] as const;
const LICENCES = ['CC0', 'CC BY', 'CC BY-SA', 'Public domain'] as const;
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

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string().max(110),
    dek: z.string().min(40).max(220),
    section: z.enum(sections),
    layout: z.enum(LAYOUTS).default('standard'),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // Real first publication date on the old WordPress site. Kept for the record, never shown to readers.
    originalPublishDate: z.coerce.date().optional(),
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
    // The editor's chosen cover story for the front page. If none is ticked, the newest story leads.
    coverStory: z.boolean().default(false),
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
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(165),
    updatedDate: z.coerce.date().optional(),
  }),
});

export const collections = { articles, pages };
