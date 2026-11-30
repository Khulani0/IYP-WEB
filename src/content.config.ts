import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const sections = ['society','education','tech-media','culture','voices','science','sport','inside-iyp'] as const;
export const LAYOUTS = ['standard', 'feature', 'opinion', 'explainer', 'photo-essay', 'qa', 'brief'] as const;

// Every photograph must carry full credit data, copied from its source page. The build fails otherwise.
const credit = {
  alt: z.string().min(10, 'Describe what is in the photo (alt text).'),
  credit: z.string().min(2, 'Photographer name is required.'),
  source: z.string().url('Source must be the full web address of the photo page.'),
  licence: z.string().min(3, 'Licence is required, for example "CC BY-SA 4.0".'),
  licenceUrl: z.string().url().optional(),
  caption: z.string().optional(),
};

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: ({ image }) => z.object({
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
    // Cover photograph (optional). If set, all credit fields below are required.
    cover: image().optional(),
    coverAlt: z.string().optional(),
    coverCredit: z.string().optional(),
    coverSource: z.string().url().optional(),
    coverLicence: z.string().optional(),
    coverLicenceUrl: z.string().url().optional(),
    coverCaption: z.string().optional(),
    coverFocus: z.string().regex(/^\d{1,3}% \d{1,3}%$/).default('50% 50%'),
    // Extra photographs for the photo-essay layout.
    gallery: z.array(z.object({ src: image(), ...credit, wide: z.boolean().default(false) })).default([]),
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
    if (d.cover) {
      for (const k of ['coverAlt', 'coverCredit', 'coverSource', 'coverLicence'] as const) {
        if (!d[k] || !String(d[k]).trim()) ctx.addIssue({ code: 'custom', path: [k], message: `A cover photo needs ${k} (alt text, photographer, source web address and licence).` });
      }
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
