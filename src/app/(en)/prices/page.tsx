import type { Metadata } from "next";
import { en } from "@/lib/i18n/dictionaries/en";
import { en as enContent } from "@/lib/i18n/content/en";
import { pricesAlternates } from "@/lib/i18n/config";
import { PricesPage } from "@/components/site/PricesPage";

/* The English Prices page at "/prices/" (2026-12-10). */
export const metadata: Metadata = {
  title: "Hot Air Balloon Prices in Agadir and Marrakech",
  description:
    "Hot air balloon prices per person in Agadir and Marrakech, in Moroccan dirhams (MAD): the two Agadir packages and the four Marrakech packages. Book on WhatsApp.",
  alternates: pricesAlternates("en"),
  openGraph: {
    type: "website",
    siteName: "Hot Air Balloon Experience Agadir",
    title: "Hot Air Balloon Prices in Agadir and Marrakech",
    description:
      "Hot air balloon prices per person in Agadir and Marrakech, in MAD. Book directly on WhatsApp.",
    images: [{ url: "/images/hero-agadir.webp", width: 1672, height: 941, alt: "Hot air balloons at sunrise over the Souss Valley near Agadir" }],
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <PricesPage dict={en} content={enContent} />;
}
