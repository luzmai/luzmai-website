/*
 * The home page's copy. Every page's copy file has this shape: `es` is the source, `en` is typed
 * as `typeof es`, so a key missing from English, or one English adds, fails `pnpm check`. Lists
 * and nested objects follow the same rule. The default export is the pair, keyed by language;
 * tests/i18n-dictionaries.test.ts reads every file in this folder and checks that both languages
 * hold the same keys, the same list lengths, and no empty string.
 *
 * A page reads its language's half: `home[lang].title`.
 */
import type { Lang } from "../routing";

const es = {
  title: "Luzmai",
  heading: "Luzmai",
};

const en: typeof es = {
  title: "Luzmai",
  heading: "Luzmai",
};

export default { es, en } satisfies Record<Lang, typeof es>;
