import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLang, localize, type Lang } from '../i18n';

type Entry = CollectionEntry<'apps'>;
type Module = Entry['data']['modules'][number] & {
  /** The module's English name: how pages and the dictionaries refer to it, in every language. */
  key: string;
  /** Its English group. */
  groupKey: string;
  /** The anchor of its section on the application page, the same in every language. */
  id: string;
};
export type App = Omit<Entry, 'data'> & { data: Omit<Entry['data'], 'modules'> & { modules: Module[] } };

export const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

// What a translation may not change: it is the same application, with the same modules and pictures.
const fixed = (a: Entry) =>
  JSON.stringify([a.data.tint, a.data.order, a.data.hero.src, a.data.modules.map((m) => m.image?.src ?? null)]);

/**
 * The applications in a language, each with the id of its folder (and page): 'cybergov'. A translation
 * lists the same modules in the same order as the English file; each module carries its English name.
 */
export async function getApps(lang: Lang): Promise<App[]> {
  const all = await getCollection('apps');
  return all
    .filter((a) => a.id.startsWith(`${defaultLang}/`))
    .map((en) => {
      const folder = en.id.slice(defaultLang.length + 1);
      const app = all.find((a) => a.id === `${lang}/${folder}`);
      if (!app) throw new Error(`src/content/apps/${folder}: no translation for ${lang}`);
      if (fixed(app) !== fixed(en)) throw new Error(`src/content/apps/${folder}: the ${lang} file differs from the English one in colour, order, modules or pictures`);
      const modules = app.data.modules.map((m, i) => {
        const { name, group } = en.data.modules[i];
        return { ...m, key: name, groupKey: group, id: anchor(name) };
      });
      return { ...app, id: folder, data: { ...app.data, modules } };
    });
}

/** An application in a language, with its modules by English name and in groups (page order, by English group). */
export async function loadApp(id: string, lang: Lang) {
  const app = (await getApps(lang)).find((a) => a.id === id)!;
  const modules = app.data.modules;
  return {
    app,
    module: (key: string) => {
      const m = modules.find((m) => m.key === key);
      if (!m) throw new Error(`${id} has no module "${key}"`);
      return m;
    },
    groups: Map.groupBy(modules, (m) => m.groupKey),
  };
}

/**
 * A link to a module's section on its application page, in the application's colour. `key` is the
 * module's English name; a name that is not a module of that application fails the build.
 */
export function moduleLink(apps: App[], app: string, key: string, lang: Lang) {
  const a = apps.find((x) => x.id === app);
  const m = a?.data.modules.find((x) => x.key === key);
  if (!a || !m) throw new Error(`${app} has no module "${key}"`);
  return { name: m.name, href: localize(`/features/${app}/#${m.id}`, lang), tint: a.data.tint, app: a.data.name };
}
