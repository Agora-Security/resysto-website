import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { authors } from './lib/blog';

// Every entry is a folder holding one file per language: index.<ext> in English, index.it.<ext>,
// index.es.<ext>, index.fr.<ext> beside it, sharing the folder's images. An entry's id is
// `<lang>/<folder>`: the helpers in src/lib look entries up by language and give back the folder name.
const byLanguage = (base: string, ext: string) =>
  glob({
    base,
    pattern: `*/index{,.it,.es,.fr}.${ext}`,
    generateId: ({ entry }) => {
      const [, folder, lang = 'en'] = entry.match(/^([^/]+)\/index(?:\.(\w\w))?\.\w+$/)!;
      return `${lang}/${folder}`;
    },
  });

// A post is a folder in src/content/blog: index.md and the images it uses.
const blog = defineCollection({
  loader: byLanguage('./src/content/blog', 'md'),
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
  loader: byLanguage('./src/content/apps', 'yaml'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** The page's h1; the name sits above it. */
      title: z.string(),
      tag: z.string().optional(),
      /** Position on /features/. */
      order: z.number(),
      /** The application's colour, on its page and wherever it is named on /features/. */
      tint: z.string(),
      /** Who works in it, on the /features/ diagram; the platform services have none. */
      audience: z.string().optional(),
      /** The paragraph on /features/. */
      summary: z.string(),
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

// The legal pages (/privacy/, /cookie/, /subprocessors/): markdown set as text and nothing else.
const legal = defineCollection({
  loader: byLanguage('./src/content/legal', 'md'),
  schema: z.object({ title: z.string(), description: z.string() }),
});

export const collections = { blog, apps, legal };
