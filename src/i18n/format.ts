/*
 * Prices and dates in a page's language. The tags are the admin's (luzmai-core,
 * src/lib/i18n/format.ts): the audience is Costa Rica, so Spanish formats as es-CR.
 */
import type { Lang } from "./routing";

const intlLocales: Record<Lang, string> = {
  es: "es-CR",
  en: "en-US",
};

/**
 * A price in US dollars, "US$29" or "US$32,77" / "US$32.77": the number is Intl's for the
 * language, with cents only when there are any. The symbol is written "US$", before the number,
 * in both languages, as docs/claims-and-words.md rule 5 writes it: Intl's own currency style
 * would give "USD 29" in es-CR and "$29" in en-US, and neither says dollars to a reader who
 * pays in colones.
 */
export function formatPrice(amount: number, lang: Lang): string {
  const number = new Intl.NumberFormat(intlLocales[lang], {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    trailingZeroDisplay: "stripIfInteger",
  }).format(amount);
  return `US$${number}`;
}

/**
 * A date in the language, by default in full with no weekday: "4 de diciembre de 2026" /
 * "December 4, 2026". Always on Costa Rica's clock, never the reader's or the build machine's.
 */
export function formatDate(
  date: Date,
  lang: Lang,
  options: Intl.DateTimeFormatOptions = { dateStyle: "long" },
): string {
  return new Intl.DateTimeFormat(intlLocales[lang], {
    ...options,
    timeZone: "America/Costa_Rica",
  }).format(date);
}

/**
 * A time of day, "3:30 PM" in both languages, as the app writes it (luzmai-core,
 * src/lib/i18n/format.ts): es-CR's own "3:30 p. m." is not the app's form. The space does not
 * break.
 */
export function formatTime(hhmm: string): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  })
    .format(new Date(`2025-12-04T${hhmm}:00Z`))
    .replace(/\s/, "\u00a0");
}
