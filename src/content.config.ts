import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { authors } from './lib/blog';

// A post is a folder in src/content/blog: index.md and the images it uses.
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '*/index.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      /** A key of `authors` in src/lib/blog.ts; without one the post is signed by the team. */
      author: z.string().refine((id) => id in authors, 'not an author in src/lib/blog.ts').optional(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().default(''),
    }),
});

export const collections = { blog };
