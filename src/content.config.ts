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

// An application page (/features/<folder>/): index.yaml and its screenshots, one per module at most.
const apps = defineCollection({
  loader: glob({ base: './src/content/apps', pattern: '*/index.yaml' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** The page's h1; the name sits above it. */
      title: z.string(),
      tag: z.string().optional(),
      description: z.string(),
      lead: z.string(),
      hero: image(),
      heroAlt: z.string(),
      /** In page order; modules of the same group are shown together under it. */
      modules: z.array(
        z.object({ group: z.string(), name: z.string(), text: z.string(), image: image().optional(), alt: z.string().default('') }),
      ),
    }),
});

export const collections = { blog, apps };
