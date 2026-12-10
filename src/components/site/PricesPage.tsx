import { MapPin, Tag } from "lucide-react";
import { Header } from "@/components/site/Header";
import { AgadirOfferCard } from "@/components/site/sections";
import { MarrakechOfferCard } from "@/components/site/MarrakechSections";
import { FaqSection } from "@/components/site/FaqSection";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { pagePaths, siteUrl, type Locale } from "@/lib/i18n/config";
import type { Dictionary, SiteContent } from "@/lib/i18n/types";

/**
 * THE Prices page body (2026-12-10), shared by every language. Agadir and
 * Marrakech stay in two fully separate sections. Every price, minimum,
 * badge and included item comes from the localized offers (which take their
 * prices from site.ts) through the existing offer cards, and every card
 * button opens the shared booking modal with destination + package
 * preselected, exactly like on the destination pages.
 */

/** Canonical form of a page path: always with a trailing slash. */
function canonicalUrl(path: string): string {
  return `${siteUrl}${path === "/" ? "/" : `${path}/`}`;
}

/** JSON-LD: BreadcrumbList only (no rating or review markup). */
function PricesStructuredData({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: dict.prices.seo.breadcrumbHome,
        item: canonicalUrl(pagePaths.home[locale]),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: dict.prices.seo.breadcrumbSelf,
        item: canonicalUrl(pagePaths.prices[locale]),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function SectionIntro({ badge, title, text }: { badge: string; title: string; text: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-secondary-foreground">
        <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {badge}
      </span>
      <h2 className="mt-4 font-display text-3xl font-bold text-foreground text-balance md:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">{text}</p>
    </div>
  );
}

export function PricesPage({ dict, content }: { dict: Dictionary; content: SiteContent }) {
  const { locale } = content;
  const agadir = content.destinations.agadir;
  const marrakech = content.destinations.marrakech;

  return (
    <div className="flex min-h-screen flex-col">
      <PricesStructuredData dict={dict} locale={locale} />
      <Header variant="prices" />
      <main className="flex-1">
        {/* Hero: plain navy band under the transparent header. */}
        <section id="home" className="relative isolate overflow-hidden bg-navy-900">
          <div className="mx-auto max-w-7xl px-4 pb-14 pt-36 md:px-6 md:pb-16 md:pt-44">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-300 ring-1 ring-white/20">
                <Tag className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" /> {dict.prices.hero.badge}
              </span>
              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] text-white text-balance sm:text-5xl">
                {dict.prices.hero.title}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-cream-100/90 md:text-lg">
                {dict.prices.hero.text}
              </p>
            </div>
          </div>
        </section>

        {/* AGADIR: the Agadir packages only. */}
        <section id="flights" className="bg-background py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <SectionIntro
              badge={dict.prices.agadir.badge}
              title={dict.prices.agadir.title}
              text={dict.prices.agadir.text}
            />
            <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 sm:gap-8">
              {agadir.offers.map((offer) => (
                <AgadirOfferCard key={offer.id} offer={offer} dict={dict} locale={locale} tall />
              ))}
            </div>
          </div>
        </section>

        {/* MARRAKECH: the Marrakech packages only. */}
        <section id="marrakech-prices" className="border-t border-border bg-cream-100 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <SectionIntro
              badge={dict.prices.marrakech.badge}
              title={dict.prices.marrakech.title}
              text={dict.prices.marrakech.text}
            />
            <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {marrakech.offers.map((offer) => (
                <MarrakechOfferCard key={offer.id} offer={offer} dict={dict} locale={locale} />
              ))}
            </div>
          </div>
        </section>

        <FaqSection
          items={dict.prices.faq.items}
          waMessage={dict.prices.faq.wa}
          title={dict.prices.faq.title}
          subtitle={dict.prices.faq.subtitle}
          dict={dict}
        />
      </main>
      <Footer dict={dict} content={content} variant="prices" />
      {/* Spacer so the mobile sticky bar never covers the footer bottom line */}
      <div className="h-16 bg-navy-950 md:hidden" aria-hidden="true" />
      <FloatingActions page="prices" />
    </div>
  );
}
