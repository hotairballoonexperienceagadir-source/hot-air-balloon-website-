import type { Metadata } from "next";
import { es } from "@/lib/i18n/dictionaries/es";
import { es as esContent } from "@/lib/i18n/content/es";
import { pricesAlternates } from "@/lib/i18n/config";
import { PricesPage } from "@/components/site/PricesPage";

/* The Spanish Prices page at "/es/precios/" (2026-12-10). */
export const metadata: Metadata = {
  title: "Precios del globo aerostático en Agadir y Marrakech",
  description:
    "Precios de los vuelos en globo aerostático en Agadir y Marrakech, por persona en dírhams marroquíes (MAD): los dos paquetes de Agadir y los cuatro paquetes de Marrakech. Reserva por WhatsApp.",
  alternates: pricesAlternates("es"),
  openGraph: {
    type: "website",
    siteName: "Hot Air Balloon Experience Agadir",
    locale: "es_ES",
    alternateLocale: ["en_US", "fr_FR", "de_DE"],
    title: "Precios del globo aerostático en Agadir y Marrakech",
    description:
      "Precios de los vuelos en globo aerostático en Agadir y Marrakech, por persona en MAD. Reserva directa por WhatsApp.",
    images: [{ url: "/images/hero-agadir.webp", width: 1672, height: 941, alt: "Globos aerostáticos al amanecer sobre el valle del Souss cerca de Agadir" }],
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <PricesPage dict={es} content={esContent} />;
}
