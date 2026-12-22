// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const languages = { en: 'en', it: 'it', es: 'es', fr: 'fr' };

export default defineConfig({
  site: 'https://resysto.ai',
  trailingSlash: 'always',
  redirects: {
    // Application pages renamed in October 2026.
    '/features/vciso/': '/features/cybergov/',
    '/features/incident-management/': '/features/cyberops/',
    '/it/features/vciso/': '/it/features/cybergov/',
    '/it/features/incident-management/': '/it/features/cyberops/',
    // Taxonomy pages the Zola site generated, with nothing on them.
    ...Object.fromEntries(
      ['audience', 'content-priority', 'layout-type', 'tags'].flatMap((page) => [
        [`/${page}/`, '/'],
        [`/it/${page}/`, '/it/'],
      ]),
    ),
  },
  i18n: {
    defaultLocale: 'en',
    locales: Object.keys(languages),
    routing: { prefixDefaultLocale: false },
  },
  // sitemap-index.xml, every page with its translations; robots.txt points to it.
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: languages },
      filter: (page) => !/\/(features\/(vciso|incident-management)|audience|content-priority|layout-type|tags)\/$/.test(page),
    }),
  ],
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Geist',
      cssVariable: '--font-sans',
      weights: ['300 700'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Geist Mono',
      cssVariable: '--font-mono',
      weights: [400, 500],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-monospace', 'monospace'],
    },
    {
      // The wordmark only: the brand sets "resysto" in Space Grotesk Bold.
      provider: fontProviders.fontsource(),
      name: 'Space Grotesk',
      cssVariable: '--font-brand',
      weights: [700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
  ],
});
