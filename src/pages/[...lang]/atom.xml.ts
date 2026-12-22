// The same feed at /atom.xml (and /it/atom.xml…), the address the Zola site also published it at.
import type { APIRoute } from 'astro';
import { langOf, langPaths } from '../../i18n';
import { feed } from '../../lib/feed';

export const getStaticPaths = langPaths;
export const GET: APIRoute = ({ params, site }) => feed(langOf(params.lang), site);
