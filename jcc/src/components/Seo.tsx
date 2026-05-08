import { Helmet } from "react-helmet-async";

const SITE = {
  name: "Jajoo Cloth Centre",
  shortName: "JCC",
  origin: "https://jajooclothcentre.com",
  defaultDescription:
    "Jajoo Cloth Centre — Kathmandu's heritage textile house since 1961. Mill-direct suiting, shirting, sarees, bridal couture, Dhaka weaves and wholesale fabrics. Sixty-five years of honest measure, fair price, fine fabric.",
  defaultOgImage: "/img/jcc-logo-2k.png",
  twitterHandle: "@jajooclothctr",
  locale: "en_NP",
  founded: "1961",
};

type Props = {
  /** Page title — appended with brand */
  title: string;
  /** Meta description (≤ 160 chars ideally) */
  description?: string;
  /** Canonical path, e.g. "/about". Origin is added automatically. */
  path?: string;
  /** Override OG image for this page */
  image?: string;
  /** Specify "article" for blog-type pages, defaults to "website" */
  type?: "website" | "article";
};

/**
 * <Seo> — owns the <head> for the current route.
 * Sets title, description, canonical, OpenGraph, Twitter card, and JSON-LD.
 * The site-level Organization JSON-LD lives in <SeoOrganization>.
 */
export function Seo({ title, description, path = "/", image, type = "website" }: Props) {
  const fullTitle = title === SITE.name ? `${title} — Premium Fabrics. Timeless Trust.` : `${title} — ${SITE.name}`;
  const desc = description ?? SITE.defaultDescription;
  const url = SITE.origin + path;
  const ogImage = SITE.origin + (image ?? SITE.defaultOgImage);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />

      {/* OpenGraph */}
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:type" content={type} />
      <meta property="og:locale" content={SITE.locale} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={`${SITE.name} — premium fabric house`} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:site" content={SITE.twitterHandle} />

      {/* Misc */}
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <meta name="theme-color" content="#FAF8F3" />
    </Helmet>
  );
}

/**
 * <SeoOrganization> — site-wide JSON-LD for Organization + LocalBusiness.
 * Mounted once at the App root.
 */
export function SeoOrganization() {
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": SITE.origin + "/#organization",
    name: SITE.name,
    alternateName: SITE.shortName,
    url: SITE.origin,
    logo: SITE.origin + "/img/jcc-logo-2k.png",
    foundingDate: SITE.founded,
    founder: {
      "@type": "Person",
      name: "Shree Ram Prasad Jajoo",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kathmandu",
      addressRegion: "Bagmati",
      addressCountry: "NP",
      streetAddress: "Indra Chowk, Kathmandu",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+977-9812370089",
      email: "contact@jajooclothcentre.com",
      contactType: "customer service",
      areaServed: "NP",
      availableLanguage: ["English", "Nepali", "Hindi"],
    },
    sameAs: [
      "https://wa.me/9779812370089",
    ],
    description: SITE.defaultDescription,
    slogan: "Premium Fabrics. Timeless Trust.",
  };

  const localBusinessLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    "@id": SITE.origin + "/#store",
    name: SITE.name,
    image: SITE.origin + "/img/jcc-logo-2k.png",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Indra Chowk",
      addressLocality: "Kathmandu",
      addressRegion: "Bagmati",
      addressCountry: "NP",
    },
    telephone: "+977-9812370089",
    url: SITE.origin,
    priceRange: "$$",
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "19:30" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "11:00", closes: "17:00" },
    ],
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(orgLd)}</script>
      <script type="application/ld+json">{JSON.stringify(localBusinessLd)}</script>
    </Helmet>
  );
}

/**
 * <SeoBreadcrumb> — emits BreadcrumbList JSON-LD for a sub-page.
 * Helps Google show breadcrumb-style URL paths in search results.
 */
export function SeoBreadcrumb({ items }: { items: { name: string; path: string }[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: SITE.origin + it.path,
    })),
  };
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(ld)}</script>
    </Helmet>
  );
}

/**
 * <SeoFaq> — FAQPage JSON-LD. Pass the same Q/A array used to render the FAQ
 * section so the structured data stays in sync with what users see.
 */
export function SeoFaq({ faqs }: { faqs: { q: string; a: string }[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(ld)}</script>
    </Helmet>
  );
}

/**
 * <SeoItemList> — ItemList JSON-LD for catalog/listing pages.
 * Surfaces the product names so Google can build rich listings.
 */
export function SeoItemList({ name, items }: { name: string; items: string[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((n, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: n,
    })),
  };
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(ld)}</script>
    </Helmet>
  );
}

export const SITE_INFO = SITE;
