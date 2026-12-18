// The blog feed, at the address the Zola site published it, with the same entry ids
// (the post URLs), so readers already subscribed keep their history.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { ui } from '../../i18n';
import { authors, byDate, type AuthorId } from '../../lib/blog';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const t = ui.en.blog;
  const posts = (await getCollection('blog')).sort(byDate);
  const url = (path: string) => new URL(path, site).href;
  const entries = posts.map((p) => {
    const link = url(`/blog/${p.id}/`);
    const by = p.data.author ? authors[p.data.author as AuthorId].name : t.team;
    return `<entry><title>${esc(p.data.title)}</title><link href="${link}"/><id>${link}</id><published>${p.data.date.toISOString()}</published><updated>${p.data.date.toISOString()}</updated><author><name>${esc(by)}</name></author><summary>${esc(p.data.description)}</summary></entry>`;
  });
  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en"><title>resysto blog</title><subtitle>${esc(t.lead)}</subtitle><link href="${url('/blog/')}"/><link rel="self" href="${url('/blog/atom.xml')}"/><id>${url('/blog/')}</id><updated>${posts[0].data.date.toISOString()}</updated>${entries.join('')}</feed>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
};
