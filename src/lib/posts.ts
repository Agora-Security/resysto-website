// The posts by language. Apart from src/lib/blog.ts, which the content config imports.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';
import { byDate } from './blog';

/** The posts in a language, newest first. */
export const getPosts = async (lang: Lang) =>
  (await getCollection('blog')).filter((p) => p.id.startsWith(`${lang}/`)).sort(byDate);

/** A post's folder, which is its URL: /blog/<slug>/. */
export const slugOf = (post: CollectionEntry<'blog'>) => post.id.slice(post.id.indexOf('/') + 1);
