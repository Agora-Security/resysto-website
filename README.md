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
  components/           Header, Footer, Logo, and one component per page (Home)
  pages/                routes; a page is a few lines that render its component
  styles/global.css     tokens and the shared pieces (buttons, sections, screenshot frame)
  assets/screens/       product screenshots, optimised at build time by astro:assets
```

## Style

Tokens follow the app (resysto v2, `crates/web/style/tailwind.css` in
resysto-aio): slate surfaces, blue primary, teal accent used sparingly, 4px
radii, flat surfaces with 1px rules. The logo is the app's mark (hexagon in
`currentColor`, `y` in `#2f6dff`). Type is Geist and Geist Mono; Space Grotesk
is loaded for the wordmark only. Fonts are self-hosted by Astro's font API.

## Adding a language

1. Copy `src/i18n/en.ts` to `it.ts`, translate it, and type it
   `satisfies typeof en`.
2. Add it to `ui` in `src/i18n/index.ts`.
3. Add `src/pages/it/index.astro` rendering `<Home lang="it" />`.

The footer lists only the languages in `ui`.

## Migrating from Zola

`content/` holds the Zola sources (four languages) of the pages not migrated
yet: each page moves into `src/` and its folder in `content/` goes away. The
Zola templates, config and `static/` are gone; anything still needed from them
(author photos, screenshots) is in the history of `develop`. The old site's
redirects (`/features/vciso/`, `/features/incident-management/`), hreflang and
browser-language redirect still have to be carried over.

## Still to come

- Blog: a content collection in `src/content/blog/`, migrating the two posts
  (in four languages) from the Zola site, with the index and post pages.
- The other pages: features, partners, roadmap, about, access, legal.
- Links in the menus already point to the planned URLs; most do not exist yet.
