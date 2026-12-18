import { getEntry } from 'astro:content';

/** An application's entry, with its modules by name and in groups (page order). */
export async function loadApp(id: string) {
  const app = (await getEntry('apps', id))!;
  const modules = app.data.modules;
  return {
    app,
    module: (name: string) => modules.find((m) => m.name === name)!,
    groups: Map.groupBy(modules, (m) => m.group),
  };
}

export const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
