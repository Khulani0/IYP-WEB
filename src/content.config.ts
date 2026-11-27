import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const sections = ['society','education','tech-media','culture','voices','science','sport','inside-iyp'] as const;

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string().max(110),
    dek: z.string().min(40).max(220),
    section: z.enum(sections),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // Real first publication date on the old WordPress site. Kept for the record, never shown to readers.
    originalPublishDate: z.coerce.date().optional(),
    byline: z.string().default('IYP Editorial Desk'),
    school: z.string().optional(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    coverCredit: z.string().optional(),
    featured: z.boolean().default(false),
    // A sentence copied word for word from the story, used as an oversized quote. The build fails if it is not in the text.
    pullquote: z.string().max(240).optional(),
    verified: z.boolean().default(true),
    editor: z.string().default('IYP Editorial Desk'),
    seoTitle: z.string().max(70).optional(),
    seoDescription: z.string().max(165).optional(),
    draft: z.boolean().default(false),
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
