/**
 * i18n configuration: locales, native language names and the URL map.
 *
 * ROUTING MODEL (owner approved 2026-11-21):
 * - English stays the DEFAULT language at the exact existing URLs "/" and
 *   "/marrakech-flights". Those two URLs are NEVER moved or redirected.
 * - French, German and Spanish live under their own prefix with their own
 *   translated, keyword friendly slugs:
 *       /fr/                          /fr/montgolfiere-marrakech
 *       /de/                          /de/ballonfahrt-marrakesch
 *       /es/                          /es/globo-aerostatico-marrakech
 * - There is NO automatic browser or IP based language redirect anywhere.
 *   Visitors pick their language with the header switcher; the choice is
 *   remembered in localStorage only for convenience (it never triggers a
 *   redirect by itself).
 */

export const locales = ["en", "fr", "de", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Native language names shown in the switcher (identical in every UI language). */
export const localeNames: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  de: "Deutsch",
  es: "Español",
};

/** Uppercase short code shown next to the globe icon in the switcher. */
export const localeShortCodes: Record<Locale, string> = {
  en: "EN",
  fr: "FR",
  de: "DE",
  es: "ES",
};

/**
 * Language name written in English. Used ONLY inside WhatsApp messages
 * ("Language: French") so the team can filter incoming conversations
 * regardless of the language the visitor writes in.
 */
export const languageNameInEnglish: Record<Locale, string> = {
  en: "English",
  fr: "French",
  de: "German",
  es: "Spanish",
};

export type PageKey = "home" | "marrakech" | "prices";

/**
 * The exact URL of every page in every language. ONE single map, used by
 * the language switcher, the hreflang alternates and the sitemap, so all
 * three can never drift apart.
 */
export const pagePaths: Record<PageKey, Record<Locale, string>> = {
  home: {
    en: "/",
    fr: "/fr",
    de: "/de",
    es: "/es",
  },
  marrakech: {
    en: "/marrakech-flights",
    fr: "/fr/montgolfiere-marrakech",
    de: "/de/ballonfahrt-marrakesch",
    es: "/es/globo-aerostatico-marrakech",
  },
  /* Prices page (2026-12-10): both destinations in two separate sections. */
  prices: {
    en: "/prices",
    fr: "/fr/prix",
    de: "/de/preise",
    es: "/es/precios",
  },
};

/**
 * The live production domain (Vercel, DNS on Cloudflare, connected
 * 2026-11-22). ONE source for metadataBase, canonicals, hreflang, sitemap,
 * robots and JSON-LD. The apex hotairballoontoursmorocco.com redirects to
 * this www host in Vercel.
 */
export const siteUrl = "https://www.hotairballoontoursmorocco.com";

/** Absolute URL helpers for hreflang and the sitemap. */
export function absolutePageUrl(pageKey: PageKey, locale: Locale): string {
  return `${siteUrl}${pagePaths[pageKey][locale]}`;
}

/**
 * Prices page metadata alternates (2026-12-10): absolute www URLs with the
 * trailing slash, self canonical, reciprocal hreflang en/fr/de/es plus
 * x-default to the English Prices page. Built from pagePaths only.
 */
export function pricesAlternates(locale: Locale) {
  const url = (code: Locale) => `${siteUrl}${pagePaths.prices[code]}/`;
  return {
    canonical: url(locale),
    languages: {
      en: url("en"),
      fr: url("fr"),
      de: url("de"),
      es: url("es"),
      "x-default": url("en"),
    },
  };
}

/**
 * Section ids that exist on the Prices page. Header / footer links to any
 * other section ("#gallery", "#reviews"...) point to that section on the
 * same-language Agadir homepage instead ("/#gallery", "/fr/#gallery").
 */
const pricesPageSections = new Set(["#home", "#flights", "#faq"]);

/** "#gallery" -> "/fr/#gallery" unless the Prices page has that section. */
export function pricesSectionHref(hash: string, locale: Locale): string {
  if (!hash.startsWith("#") || pricesPageSections.has(hash)) return hash;
  const homePath = pagePaths.home[locale];
  return `${homePath === "/" ? "" : homePath}/${hash}`;
}

/** Sitemap alternates of the Prices page (same URLs as the metadata). */
export function pricesSitemapAlternates() {
  return { languages: pricesAlternates("en").languages };
}

/**
 * Which of the two real pages does this pathname belong to? Used by the
 * language switcher so it always links to the SAME page in the other
 * language (Agadir home to Agadir home, Marrakech page to Marrakech page).
 * Unknown paths (404 and friends) fall back to the homepage.
 */
export function pageKeyFromPathname(pathname: string): PageKey {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (
    clean === "/marrakech-flights" ||
    clean === "/fr/montgolfiere-marrakech" ||
    clean === "/de/ballonfahrt-marrakesch" ||
    clean === "/es/globo-aerostatico-marrakech"
  ) {
    return "marrakech";
  }
  if (Object.values(pagePaths.prices).includes(clean)) {
    return "prices";
  }
  return "home";
}
