import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { CATEGORIES } from './ui';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(CATEGORIES),
    image: z.string(),
    imageAlt: z.string(),
    payaso: z.string(),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).min(1),
    draft: z.boolean().default(false),
  }),
});

const daily = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/daily' }),
  schema: z.object({
    date: z.coerce.date(),
    quote: z.object({
      es: z.string(),
      author: z.string(),
      source: z.string().url(),
    }),
    events: z
      .array(z.object({ year: z.number().int(), es: z.string(), source: z.string().url() }))
      .min(2)
      .max(5),
    comic: z.object({
      es: z.array(z.string()).length(3),
      altEs: z.string(),
    }),
  }),
});

export const collections = { articles, daily };