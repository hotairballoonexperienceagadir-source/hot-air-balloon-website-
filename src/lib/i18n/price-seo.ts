import { agadirOffers, marrakechOffers, type Offer } from "@/lib/site";
import type { Locale } from "./config";
import { formatPrice } from "./format";

/**
 * Price intent SEO (owner approved 2026-12-10): page titles, meta
 * descriptions and the "How much does it cost?" FAQ of the 8 existing pages.
 *
 * Every number comes from site.ts (agadirOffers / marrakechOffers) and is
 * formatted with formatPrice(), so the titles, descriptions and FAQ answers
 * can never drift from the real prices. Each destination only ever uses its
 * OWN offers: Agadir texts never mention Marrakech prices and vice versa.
 * Package names stay English in every language (owner decision).
 */

export type PriceDestination = "agadir" | "marrakech";

const offersOf: Record<PriceDestination, Offer[]> = {
  agadir: agadirOffers,
  marrakech: marrakechOffers,
};

/** Display name of the destination per language ("Marrakesch" in German). */
const cityName: Record<PriceDestination, Record<Locale, string>> = {
  agadir: { en: "Agadir", fr: "Agadir", de: "Agadir", es: "Agadir" },
  marrakech: { en: "Marrakech", fr: "Marrakech", de: "Marrakesch", es: "Marrakech" },
};

function priceRange(destination: PriceDestination, locale: Locale) {
  const prices = offersOf[destination].map((offer) => offer.priceMad);
  return {
    min: formatPrice(Math.min(...prices), locale),
    max: formatPrice(Math.max(...prices), locale),
  };
}

/** <title>, og:title: lowest price of the destination, per locale format. */
export function priceTitle(destination: PriceDestination, locale: Locale): string {
  const { min } = priceRange(destination, locale);
  const titles: Record<PriceDestination, Record<Locale, string>> = {
    marrakech: {
      en: `Hot Air Balloon Marrakech Morocco | Prices from ${min}`,
      fr: `Montgolfière Marrakech Maroc | Prix dès ${min}`,
      de: `Heißluftballon Marrakesch Marokko | Preise ab ${min}`,
      es: `Globo Aerostático Marrakech Marruecos | Precios desde ${min}`,
    },
    agadir: {
      en: `Hot Air Balloon Agadir | Sunrise Flights from ${min}`,
      fr: `Montgolfière Agadir | Prix dès ${min}, Vallée du Souss`,
      de: `Ballonfahrt Agadir | Preise ab ${min} im Souss-Tal`,
      es: `Globo Aerostático Agadir | Precios desde ${min}`,
    },
  };
  return titles[destination][locale];
}

/** Meta description: price range of the destination + sunrise + WhatsApp. */
export function priceDescription(destination: PriceDestination, locale: Locale): string {
  const { min, max } = priceRange(destination, locale);
  const descriptions: Record<PriceDestination, Record<Locale, string>> = {
    agadir: {
      en: `Licensed sunrise hot air balloon flights in Agadir, Morocco, over the Souss Valley. Prices from ${min} to ${max} per person, Berber breakfast and flight certificate included. Book on WhatsApp.`,
      fr: `Vols en montgolfière au lever du soleil à Agadir, Maroc, au-dessus de la vallée du Souss. Prix de ${min} à ${max} par personne, petit-déjeuner berbère et certificat de vol inclus. Réservation par WhatsApp.`,
      de: `Ballonfahrten bei Sonnenaufgang in Agadir, Marokko, über dem Souss-Tal. Preise von ${min} bis ${max} pro Person, berberisches Frühstück und Flugzertifikat inklusive. Buchung per WhatsApp.`,
      es: `Vuelos en globo aerostático al amanecer en Agadir, Marruecos, sobre el valle del Souss. Precios desde ${min} hasta ${max} por persona, desayuno bereber y certificado de vuelo incluidos. Reserva por WhatsApp.`,
    },
    marrakech: {
      en: `Sunrise hot air balloon flights in Marrakech, Morocco, over the desert with Atlas mountain views. Prices from ${min} to ${max} per person, breakfast and flight certificate included. Book on WhatsApp.`,
      fr: `Vol en montgolfière au lever du soleil à Marrakech, Maroc, au-dessus du désert avec vue sur l’Atlas. Prix de ${min} à ${max} par personne, petit-déjeuner et certificat de vol inclus. Réservation par WhatsApp.`,
      de: `Ballonfahrt bei Sonnenaufgang in Marrakesch, Marokko, über der Wüste mit Blick auf den Atlas. Preise von ${min} bis ${max} pro Person, Frühstück und Flugzertifikat inklusive. Buchung per WhatsApp.`,
      es: `Vuelo en globo aerostático al amanecer en Marrakech, Marruecos, sobre el desierto con vistas al Atlas. Precios desde ${min} hasta ${max} por persona, desayuno y certificado de vuelo incluidos. Reserva por WhatsApp.`,
    },
  };
  return descriptions[destination][locale];
}

/** "a", "a and b", "a, b and c" with the language's conjunction. */
function joinList(items: string[], conjunction: string): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} ${conjunction} ${items[items.length - 1]}`;
}

/**
 * The "How much does a hot air balloon ride in {city} cost?" FAQ, placed at
 * the TOP of each page's FAQ (owner decision 2026-12-10). The answer lists
 * every package of that destination with its price and minimum.
 */
export function priceFaq(destination: PriceDestination, locale: Locale): { q: string; a: string } {
  const city = cityName[destination][locale];
  const offers = offersOf[destination];
  const price = (offer: Offer) => formatPrice(offer.priceMad, locale);

  switch (locale) {
    case "fr":
      return {
        q: `Combien coûte un vol en montgolfière à ${city} ?`,
        a: `À ${city}, ${joinList(
          offers.map(
            (o) => `le ${o.name} coûte ${price(o)} par personne${o.minGuests ? ` (minimum ${o.minGuests} personnes)` : ""}`,
          ),
          "et",
        )}.`,
      };
    case "de":
      return {
        q: `Was kostet eine Ballonfahrt in ${city}?`,
        a: `In ${city} kostet ${joinList(
          offers.map(
            (o) => `der ${o.name} ${price(o)} pro Person${o.minGuests ? ` (mindestens ${o.minGuests} Personen)` : ""}`,
          ),
          "und",
        )}.`,
      };
    case "es":
      return {
        q: `¿Cuánto cuesta un paseo en globo aerostático en ${city}?`,
        a: `En ${city}, ${joinList(
          offers.map(
            (o) => `el ${o.name} cuesta ${price(o)} por persona${o.minGuests ? ` (mínimo ${o.minGuests} personas)` : ""}`,
          ),
          "y",
        )}.`,
      };
    default:
      return {
        q: `How much does a hot air balloon ride in ${city} cost?`,
        a: `In ${city}, ${joinList(
          offers.map(
            (o) => `the ${o.name} costs ${price(o)} per person${o.minGuests ? ` (minimum ${o.minGuests} guests)` : ""}`,
          ),
          "and",
        )}.`,
      };
  }
}
