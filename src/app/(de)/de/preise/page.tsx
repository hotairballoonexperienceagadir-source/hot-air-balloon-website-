import type { Metadata } from "next";
import { de } from "@/lib/i18n/dictionaries/de";
import { de as deContent } from "@/lib/i18n/content/de";
import { pricesAlternates } from "@/lib/i18n/config";
import { PricesPage } from "@/components/site/PricesPage";

/* The German Prices page at "/de/preise/" (2026-12-10). */
export const metadata: Metadata = {
  title: "Ballonfahrt Preise in Agadir und Marrakesch",
  description:
    "Preise für Heißluftballonfahrten in Agadir und Marrakesch, pro Person in Marokkanischen Dirham (MAD): die zwei Agadir-Pakete und die vier Marrakesch-Pakete. Buchung über WhatsApp.",
  alternates: pricesAlternates("de"),
  openGraph: {
    type: "website",
    siteName: "Hot Air Balloon Experience Agadir",
    locale: "de_DE",
    alternateLocale: ["en_US", "fr_FR", "es_ES"],
    title: "Ballonfahrt Preise in Agadir und Marrakesch",
    description:
      "Preise für Heißluftballonfahrten in Agadir und Marrakesch, pro Person in MAD. Direkt über WhatsApp buchen.",
    images: [{ url: "/images/hero-agadir.webp", width: 1672, height: 941, alt: "Heißluftballons bei Sonnenaufgang über dem Souss-Tal bei Agadir" }],
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <PricesPage dict={de} content={deContent} />;
}
