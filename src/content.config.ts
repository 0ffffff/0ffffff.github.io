import { file, glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
  }),
});

const readings = defineCollection({
  loader: file('./src/content/readings/readings.json'),
  schema: z.object({
    title: z.string(),
    url: z.string().url(),
  }),
});

export const collections = { blog, readings };
