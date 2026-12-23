import { CONTACT, FAQS, SERVICES } from "@/components/site/data";

export const SITE_URL = "https://vndtech.co.in";
export const SITE_NAME = "VND Tech";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/logo.png`;

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  breadcrumbName?: string;
  extraSchemas?: Record<string, unknown>[];
}

/** Build canonical, Open Graph, Twitter, and JSON-LD head metadata for a route. */
export function buildPageHead({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  breadcrumbName,
  extraSchemas = [],
}: PageSeoInput) {
  const normalizedPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const resolvedOgTitle = ogTitle ?? title;
  const resolvedOgDescription = ogDescription ?? description;

  const schemas: Record<string, unknown>[] = [...extraSchemas];

  if (breadcrumbName && normalizedPath !== "/") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: breadcrumbName,
          item: canonicalUrl,
        },
      ],
    });
  }

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:url", content: canonicalUrl },
      { property: "og:title", content: resolvedOgTitle },
      { property: "og:description", content: resolvedOgDescription },
      { name: "twitter:title", content: resolvedOgTitle },
      { name: "twitter:description", content: resolvedOgDescription },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
    ...(schemas.length > 0
      ? {
          scripts: schemas.map((schema) => ({
            type: "application/ld+json",
            children: JSON.stringify(schema),
          })),
        }
      : {}),
  };
}

/** Root Organization, ProfessionalService, and WebSite JSON-LD schemas. */
export function getRootSchemas() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: DEFAULT_OG_IMAGE,
      image: DEFAULT_OG_IMAGE,
      description:
        "VND Tech is a high-performance digital engineering studio crafting websites, web applications, mobile apps, AI automation, and custom software.",
      email: CONTACT.email,
      telephone: CONTACT.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Floor F, First, 3, Thiruvalluvar Cross St, Anna Nagar",
        addressLocality: "Palani",
        addressRegion: "Tamil Nadu",
        postalCode: "624601",
        addressCountry: "IN",
      },
      sameAs: CONTACT.socials
        .map((s) => s.href)
        .filter((href) => !href.includes("wa.me")),
      areaServed: "Worldwide",
      makesOffer: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.desc,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ];
}

/** FAQPage JSON-LD schema derived from FAQS data. */
export function getFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
