import type { Metadata } from "next";
import { fr } from "@/lib/i18n/dictionaries/fr";
import { fr as frContent } from "@/lib/i18n/content/fr";
import { pricesAlternates } from "@/lib/i18n/config";
import { PricesPage } from "@/components/site/PricesPage";

/* The French Prices page at "/fr/prix/" (2026-12-10). */
export const metadata: Metadata = {
  title: "Prix montgolfière à Agadir et Marrakech",
  description:
    "Prix des vols en montgolfière à Agadir et Marrakech, par personne en dirhams marocains (MAD) : les deux formules d’Agadir et les quatre formules de Marrakech. Réservation par WhatsApp.",
  alternates: pricesAlternates("fr"),
  openGraph: {
    type: "website",
    siteName: "Hot Air Balloon Experience Agadir",
    locale: "fr_FR",
    alternateLocale: ["en_US", "de_DE", "es_ES"],
    title: "Prix montgolfière à Agadir et Marrakech",
    description:
      "Prix des vols en montgolfière à Agadir et Marrakech, par personne en MAD. Réservation directe par WhatsApp.",
    images: [{ url: "/images/hero-agadir.webp", width: 1672, height: 941, alt: "Montgolfières au lever du soleil sur la vallée du Souss près d’Agadir" }],
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <PricesPage dict={fr} content={frContent} />;
}
