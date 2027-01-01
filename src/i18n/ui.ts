/*
 * The words of the header and the footer, by language. Spanish is the source; `en` is typed as
 * `Dictionary`, so a missing key and an extra key both fail `pnpm check` (CI), and
 * tests/i18n-dictionaries.test.ts checks the same at run time. Every Spanish string is the design
 * canvas's, word for word, except the three marked: two are the admin's own words (luzmai-core,
 * messages/es.json, `shell`), because the canvas has none, and one is the owner's. English takes
 * the admin's English (messages/en.json) and the glossary's English column where they hold the
 * word.
 *
 * A page's own copy is not here: it lives in src/i18n/pages/<page>.ts, in the same shape.
 */
import { localizePath, type Lang } from "./routing";

const es = {
  // luzmai-core shell.skipToContent
  skipToContent: "Saltar al contenido",
  // luzmai-core shell.mainMenu: the name of the phone's menu button
  mainMenu: "Menú principal",
  navLabel: "Principal",
  logoHome: "Luzmai, inicio",
  logoName: "Luzmai",
  products: "Productos",
  business: "Luzmai Business",
  businessSummary: "Agenda en línea y reserva de citas",
  assistant: "Luzmai Assistant",
  assistantSummary: "Asistente con inteligencia artificial",
  soon: "Próximamente",
  // The owner's word for the link to the plans (2026-12-07); the section keeps its own title.
  plans: "Precios",
  about: "Nosotros",
  signIn: "Iniciar sesión",
  // The call to try the app: the header's button and the plans' buttons, one label.
  tryLuzmai: "Probar Luzmai",
  copyright: "© 2026 Luzmai",
  terms: "Términos",
  privacy: "Privacidad",
  subprocessors: "Subencargados",
  supportEmail: "soporte@luzmai.com",
  supportHours: "Lunes a viernes, de 8:00 AM a 5:00 PM (hora de Costa Rica)",
};

type UiKey = keyof typeof es;
type Dictionary = Record<UiKey, string>;

const en: Dictionary = {
  skipToContent: "Skip to content",
  mainMenu: "Main menu",
  navLabel: "Main",
  logoHome: "Luzmai, home",
  logoName: "Luzmai",
  products: "Products",
  business: "Luzmai Business",
  businessSummary: "Online scheduling and booking",
  assistant: "Luzmai Assistant",
  assistantSummary: "AI assistant",
  soon: "Soon",
  plans: "Pricing",
  about: "About us",
  signIn: "Sign in",
  tryLuzmai: "Try Luzmai",
  copyright: "© 2026 Luzmai",
  terms: "Terms",
  privacy: "Privacy",
  subprocessors: "Sub-processors",
  supportEmail: "soporte@luzmai.com",
  // The hours as Intl writes them for en-US, the admin's English format.
  supportHours: "Monday to Friday, 8:00 AM to 5:00 PM (Costa Rica time)",
};

export const ui = { es, en } satisfies Record<Lang, Dictionary>;

/**
 * Each language's own name, which the language switch shows in that language ("English" on a
 * Spanish page). A language's name for itself is not translated.
 */
export const languageNames: Record<Lang, string> = {
  es: "Español",
  en: "English",
};

/**
 * Each language's code, which the header's language switch shows ("EN" on a Spanish page). The
 * link's name is the code and the language's name, so it holds the visible text (WCAG 2.5.3).
 */
export const languageCodes: Record<Lang, string> = {
  es: "ES",
  en: "EN",
};

/**
 * The id of the home page's plans section, which `plans` links to. It is part of the URL, so it
 * is in the page's language.
 */
export const plansAnchor: Record<Lang, string> = {
  es: "planes",
  en: "plans",
};

/*
 * Where the header and the footer link to, in a page's language. Sign-in, support, and the legal
 * texts have one address for both languages.
 */
export function localizedLinks(lang: Lang) {
  const home = localizePath("/", lang);
  return {
    home,
    business: localizePath("/business", lang),
    assistant: localizePath("/assistant", lang),
    plans: `${home}#${plansAnchor[lang]}`,
    about: localizePath("/about", lang),
    signIn: "https://app.luzmai.com",
    signUp: "https://app.luzmai.com/sign-up",
    signUpBasic: "https://app.luzmai.com/sign-up?plan=basic",
    signUpPlus: "https://app.luzmai.com/sign-up?plan=plus",
    terms: "/terms",
    privacy: "/privacy",
    subprocessors: "/subprocessors",
    support: "mailto:soporte@luzmai.com",
  };
}

export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key];
}
