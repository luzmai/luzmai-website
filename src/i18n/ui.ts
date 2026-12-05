/*
 * The words of the header and the footer, by language. Spanish is the source; English is
 * `const en: Dictionary = { ... }`, so a missing key and an extra key both fail the build.
 * Every string is the design canvas's, word for word, except the two marked: those are the
 * admin's own words (luzmai-core, messages/es.json, `shell`), because the canvas has none.
 */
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
  plans: "Planes",
  about: "Nosotros",
  signIn: "Iniciar sesión",
  copyright: "© 2026 Luzmai",
  terms: "Términos",
  privacy: "Privacidad",
  subprocessors: "Subencargados",
  supportEmail: "soporte@luzmai.com",
  supportHours: "Lunes a viernes, de 8:00 a 17:00 (hora de Costa Rica)",
};

type UiKey = keyof typeof es;
type Dictionary = Record<UiKey, string>;

export const ui = { es } satisfies Record<string, Dictionary>;

export type Lang = keyof typeof ui;

/* Paths have no trailing slash (astro.config.ts `trailingSlash: "never"`). */
export const links = {
  home: "/",
  business: "/business",
  assistant: "/assistant",
  plans: "/#planes",
  about: "/about",
  signIn: "https://app.luzmai.com",
  terms: "/terms",
  privacy: "/privacy",
  subprocessors: "/subprocessors",
  support: "mailto:soporte@luzmai.com",
};

export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key];
}
