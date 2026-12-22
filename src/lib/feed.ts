// The blog feed (Atom, RFC 4287) of one language. Entry ids are the post URLs, as on the Zola
// site, so readers already subscribed keep their history.
import { ui, localize, type Lang } from '../i18n';
import { authors, type AuthorId } from './blog';
import { getPosts, slugOf } from './posts';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function feed(lang: Lang, site: URL | undefined): Promise<Response> {
  const t = ui[lang].blog;
  const posts = await getPosts(lang);
  const url = (path: string) => new URL(localize(path, lang), site).href;
  const entries = posts.map((p) => {
    const link = url(`/blog/${slugOf(p)}/`);
    const by = p.data.author ? authors[p.data.author as AuthorId].name : t.team;
    const date = p.data.date.toISOString();
    return `<entry><title>${esc(p.data.title)}</title><link href="${link}"/><id>${link}</id><published>${date}</published><updated>${date}</updated><author><name>${esc(by)}</name></author><summary>${esc(p.data.description)}</summary></entry>`;
  });
  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${lang}"><title>${esc(t.feedTitle)}</title><subtitle>${esc(t.lead)}</subtitle><link href="${url('/blog/')}"/><link rel="self" href="${url('/blog/atom.xml')}"/><id>${url('/blog/')}</id><updated>${posts[0].data.date.toISOString()}</updated>${entries.join('')}</feed>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
}
