import en from './en';
import it from './it';
import es from './es';
import fr from './fr';
import de from './de';

export const ui = { en, it, es, fr, de };
export type Lang = keyof typeof ui;

// The languages that exist, each in its own name, linking to its home page (the only page in every language).
export const languages = Object.entries(ui).map(([code, u]) => {
  const name = new Intl.DisplayNames([code], { type: 'language' }).of(code) ?? code;
  return { code, name: name[0].toLocaleUpperCase(code) + name.slice(1), href: u.nav.home.href };
});
