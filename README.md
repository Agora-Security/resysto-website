# resysto.ai

The marketing site, rebuilt in Astro. It replaces the Zola site in
`Agora-Security/resysto-website`, one page at a time.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
```

## Layout

```
src/
  i18n/en.ts            every string of the layout and the pages, in English
  i18n/index.ts         the languages that exist
  layouts/Base.astro    <head>, SEO and social tags, fonts, header, footer
  layouts/App.astro     the frame of an application page: its colour and the closing band
  layouts/Legal.astro   the legal pages (privacy, cookie, subprocessors), markdown in pages/
  components/           Header, Footer, Logo, PostCard, Final (the closing band), and one component per page (Home)
  pages/                routes; a page is a few lines that render its component
  pages/blog/           the post list, the post page and the Atom feed (/blog/atom.xml)
  content/blog/         one folder per post: index.md and its images
  lib/blog.ts           blog authors and the helpers the blog pages share
  lib/apps.ts           loads an application's copy, its modules by name and by group
  lib/connectors.ts     the 34 connectors with their logos and kinds (homepage, platform pages)
  pages/features/       the platform overview and one page per application, each composed its own way
  content/apps/         one folder per application: index.yaml (copy, colour, modules) and its screenshots
  styles/global.css     tokens and the shared pieces (buttons, sections, screenshot frame, prose)
  assets/               screenshots, connector logos and the map, optimised by astro:assets
```

## Writing a post

Add a folder in `src/content/blog/`; its name is the URL (`/blog/<folder>/`).
Inside it, `index.md` starts with:

```yaml
---
title: 'What changed in resysto'
description: 'One or two sentences: the list, the feed and search results show them.'
date: 2026-12-16
author: matteo-brunati   # a key of `authors` in src/lib/blog.ts; leave out to sign as the team
tags: [NIS2, GRC]
cover: ./cover.webp      # optional; also the social preview
coverAlt: 'What the cover shows'
---
```

Images go in the same folder and are linked as `![Alt text](./image.webp)`. An
italic line right under an image is shown as its caption. A post appears in the
list and in the feed as soon as it is built.

## Style

Tokens follow the app (resysto v2, `crates/web/style/tailwind.css` in
resysto-aio): slate surfaces, blue primary, teal accent used sparingly, 4px
radii, flat surfaces with 1px rules. The logo is the app's mark (hexagon in
`currentColor`, `y` in `#2f6dff`). Type is Geist and Geist Mono; Space Grotesk
is loaded for the wordmark only. Fonts are self-hosted by Astro's font API.

## Adding a language

1. Add `src/i18n/xx.ts`: it spreads `en` and overrides the sections it
   translates (see `it.ts`), typed `satisfies typeof en`. `nav.home.href`
   is `/xx/`.
2. Add it to `ui` in `src/i18n/index.ts` and to `locales` in `astro.config.mjs`.

`pages/[lang]/index.astro` builds `/xx/` for every language in `ui`, the footer
lists them, and the home pages carry hreflang alternates. Only the home page and
the layout are translated so far: the other pages exist in English only.

## Migrating from Zola

`content/` holds the Zola sources (four languages) of the pages not migrated
yet: each page moves into `src/` and its folder in `content/` goes away. The
English blog posts and application pages are migrated; their Italian, Spanish
and French versions stay in `content/` until those languages exist here. An
application page shows one screenshot per module, picked from the ones the old
page cycled through. The
Zola templates, config and `static/` are gone; anything still needed from them
(author photos, screenshots) is in the history of `develop`. The old site's
redirects for the renamed applications are in `astro.config.mjs`; the
browser-language redirect still has to be carried over.

## Still to come

- The other languages beyond the home page: the it, es and fr texts of the old site are in `content/`.
