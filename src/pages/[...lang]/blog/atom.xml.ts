// The feed of each language: /blog/atom.xml, /it/blog/atom.xml…
import type { APIRoute } from 'astro';
import { langOf, langPaths } from '../../../i18n';
import { feed } from '../../../lib/feed';

export const getStaticPaths = langPaths;
export const GET: APIRoute = ({ params, site }) => feed(langOf(params.lang), site);
