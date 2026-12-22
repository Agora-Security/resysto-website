import en from './en';
import it from './it';
import es from './es';
import fr from './fr';

const dictionaries = { en, it, es, fr };
export type Lang = keyof typeof dictionaries;
export type Dictionary = typeof en;

/** English is served at the root, every other language under /<lang>/. */
export const defaultLang: Lang = 'en';
export const langs = Object.keys(dictionaries) as Lang[];

/** A root-relative path in a language: localize('/features/', 'it') is '/it/features/'. */
export function localize(href: string, lang: Lang): string {
  if (lang === defaultLang || !href.startsWith('/') || href.startsWith('//')) return href;
  if (href === `/${lang}/` || href.startsWith(`/${lang}/`)) return href;
  return `/${lang}${href}`;
}

/** The language of a path and the same path without its language prefix. */
export function splitPath(pathname: string): { lang: Lang; path: string } {
  const [, first] = pathname.split('/');
  const lang = langs.find((l) => l !== defaultLang && l === first);
  return lang ? { lang, path: pathname.slice(lang.length + 1) || '/' } : { lang: defaultLang, path: pathname };
}

// The dictionaries hold the English paths; every internal link (a string that is a root-relative
// path, under any key) is rewritten to the page in the dictionary's own language.
const isPath = (s: string) => /^\/(?!\/)[\w\-./#]*$/.test(s);
function localizeLinks<T>(value: T, lang: Lang): T {
  if (typeof value === 'string') return (isPath(value) ? localize(value, lang) : value) as T;
  if (Array.isArray(value)) return value.map((v) => localizeLinks(v, lang)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localizeLinks(v, lang)])) as T;
  }
  return value;
}

export const ui = Object.fromEntries(
  Object.entries(dictionaries).map(([lang, d]) => [lang, localizeLinks(d as Dictionary, lang as Lang)]),
) as Record<Lang, Dictionary>;

/** For a page under src/pages/[...lang]/: one copy per language, English without a prefix. */
export const langPaths = () => langs.map((lang) => ({ params: { lang: lang === defaultLang ? undefined : lang } }));

/** The language of a page from its `lang` route parameter. */
export const langOf = (param: string | undefined): Lang => (param && langs.includes(param as Lang) ? (param as Lang) : defaultLang);

/** The languages, each in its own name. */
export const languages = langs.map((code) => {
  const name = new Intl.DisplayNames([code], { type: 'language' }).of(code) ?? code;
  return { code, name: name[0].toLocaleUpperCase(code) + name.slice(1) };
});
