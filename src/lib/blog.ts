// Authors of the blog, and the small helpers the post list and the post page share.
import type { CollectionEntry } from 'astro:content';
import matteo from '../content/authors/matteo-brunati.webp';

export const authors = {
  'matteo-brunati': {
    name: 'Matteo Brunati',
    role: 'CEO, Agorà Security',
    avatar: matteo,
    linkedin: 'https://www.linkedin.com/in/matteo-brunati-36820048/',
  },
};
export type AuthorId = keyof typeof authors;

export const byDate = (a: CollectionEntry<'blog'>, b: CollectionEntry<'blog'>) => +b.data.date - +a.data.date;

export const minutesToRead = (text = '') => Math.max(1, Math.round(text.split(/\s+/).length / 220));

export const formatDate = (date: Date, lang: string) =>
  new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(date);
