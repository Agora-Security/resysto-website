# resysto.ai

The marketing site, in Astro, in English, Italian, Spanish and French.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
```

## Layout

```
src/
  i18n/en.ts            every string of the layout and the pages, in English
  i18n/it.ts, es.ts, fr.ts   the same, translated (same keys, English paths)
  i18n/index.ts         the languages, and the helpers to localize paths
  layouts/Base.astro    <head>, SEO, hreflang and social tags, fonts, header, footer
  layouts/App.astro     the frame of an application page: its colour and the closing band
  layouts/Legal.astro   the legal pages (privacy, cookie, subprocessors)
  components/           Header, Footer, Logo, PostCard, Final (the closing band), and one component per page (Home)
  pages/[...lang]/      every route, built once per language: /about/, /it/about/, /es/about/, /fr/about/
  pages/[...lang]/blog/ the post list, the post page and the Atom feed (/blog/atom.xml, also at /atom.xml)
  pages/[...lang]/[legal].astro   /privacy/, /cookie/ and /subprocessors/, from content/legal
  content/blog/         one folder per post: index.md (English), index.it.md, index.es.md, index.fr.md and the images
  content/apps/         one folder per application: index.yaml and index.<lang>.yaml (copy, colour, modules) and the screenshots
  content/legal/        one folder per legal page, one markdown file per language
  lib/apps.ts           the applications of a language, their modules by English name
  lib/posts.ts          the posts of a language; lib/blog.ts the authors and helpers
  lib/feed.ts           the Atom feed of a language
  lib/connectors.ts     the 34 connectors with their logos and kinds (homepage, platform pages)
  styles/global.css     tokens and the shared pieces (buttons, sections, screenshot frame, prose)
  assets/               screenshots, connector logos and the map, optimised by astro:assets
public/                 favicons, web manifest and robots.txt (the sitemap is generated)
```

## Languages

English is served at the root and every other language under `/<lang>/`.
Every page exists in every language: a page in `src/pages/[...lang]/` takes
its language from the route (`langOf(Astro.params.lang)`) and its text from
`ui[lang]`.

- **Links.** The dictionaries hold English paths (`'/features/'`); each
  language's copy is rewritten to its own (`/it/features/`). Links written in
  a template go through `localize(path, lang)`. Markdown is not rewritten: a
  translated post or legal page links to `/it/…` itself.
- **Applications.** A translated `index.<lang>.yaml` lists the same modules in
  the same order as the English one, with the same colour and pictures (the
  build fails otherwise). Pages and dictionaries refer to a module by its
  English name (`'cybergov:Compliance'`), and its anchor is the English one in
  every language.
- **Language menu.** It leads to the same page in the other language, and every
  page lists its translations as hreflang alternates. A first visit to an
  English page from a browser in Italian, Spanish or French goes to that
  version; a language chosen in the menu is remembered and turns this off.
- **Adding a language.** Add `src/i18n/xx.ts`, add it to `src/i18n/index.ts`,
  to `languages` in `astro.config.mjs` and to the file pattern in
  `src/content.config.ts`, then add an `index.xx.*` beside every blog post,
  application and legal page.

## Feeds and sitemap

Each language has an Atom feed at `/blog/atom.xml` (`/it/blog/atom.xml`…),
announced in every page's `<head>`; the same feed is also at `/atom.xml`, where
the Zola site published it. `@astrojs/sitemap` writes `sitemap-index.xml` with
every page and its translations; `robots.txt` points to it.

## Writing a post

Add a folder in `src/content/blog/`; its name is the URL (`/blog/<folder>/`).
Inside it, `index.md` is the English post and `index.it.md`, `index.es.md`,
`index.fr.md` its translations, with the same front matter apart from the
text. Write all four: the language menu of a post links to each of them.
`index.md` starts with:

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
