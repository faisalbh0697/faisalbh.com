import { siteConfig } from "@/lib/site";

export type FaqItem = {
  question: string;
  answer: string;
};

export const siteRoutes = [
  {
    path: "/",
    priority: 1,
    changeFrequency: "weekly" as const,
    title: siteConfig.title,
    description: siteConfig.description,
    image: siteConfig.ogImage,
  },
  {
    path: "/consultation",
    priority: 0.9,
    changeFrequency: "weekly" as const,
    title: "1:1 Growth Consultation | Faisal BH",
    description:
      "Growth stuck? Book a 60-minute private session with Faisal BH. We review your ads, offer, page, and follow-up — then give you a clear plan for what to fix first.",
    image: "/images/consult-cover.jpg",
  },
  {
    path: "/growth-high-level",
    priority: 0.9,
    changeFrequency: "weekly" as const,
    title: "Growth High Level | Faisal BH",
    description:
      "A 90-day 1-on-1 growth program. Break your biggest constraint with hands-on systems, automation, and offer work — plus weekly check-ins.",
    image: "/images/ghl-cover.jpg",
  },
] as const;

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/"
    ? siteConfig.domain
    : `${siteConfig.domain}${normalized}`;
}

export function personId(): string {
  return `${siteConfig.domain}/#person`;
}

export function organizationId(): string {
  return `${siteConfig.domain}/#organization`;
}

export function websiteId(): string {
  return `${siteConfig.domain}/#website`;
}

export function buildPerson() {
  return {
    "@type": "Person",
    "@id": personId(),
    name: siteConfig.author,
    url: siteConfig.domain,
    email: siteConfig.email,
    image: absoluteUrl("/images/faisal-portrait.webp"),
    jobTitle: siteConfig.jobTitle,
    description: siteConfig.description,
    worksFor: { "@id": organizationId() },
    knowsAbout: [...siteConfig.knowAbout],
    sameAs: [...siteConfig.sameAs],
    nationality: {
      "@type": "Country",
      name: "Bangladesh",
    },
  };
}

export function buildOrganization() {
  return {
    "@type": "Organization",
    "@id": organizationId(),
    name: siteConfig.name,
    legalName: siteConfig.author,
    url: siteConfig.domain,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/faisal-bh-logo.svg"),
      width: 171,
      height: 75,
    },
    image: absoluteUrl(siteConfig.ogImage),
    email: siteConfig.email,
    founder: { "@id": personId() },
    foundingDate: "2019",
    description: siteConfig.description,
    sameAs: [...siteConfig.sameAs],
    areaServed: [
      { "@type": "Country", name: "Bangladesh" },
      { "@type": "Place", name: "Worldwide" },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: siteConfig.email,
      availableLanguage: ["English", "Bengali"],
    },
  };
}

export function buildWebSite() {
  return {
    "@type": "WebSite",
    "@id": websiteId(),
    url: siteConfig.domain,
    name: siteConfig.name,
    alternateName: ["Faisal Bin Hossain", "FaisalBH"],
    description: siteConfig.description,
    inLanguage: "en-US",
    publisher: { "@id": organizationId() },
    creator: { "@id": personId() },
    copyrightHolder: { "@id": personId() },
    copyrightYear: new Date().getFullYear(),
  };
}

export function buildWebPage({
  path,
  title,
  description,
  image,
  imageWidth,
  imageHeight,
  imageAlt,
}: {
  path: string;
  title: string;
  description: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
}) {
  const url = absoluteUrl(path);
  const imageUrl = image ? absoluteUrl(image) : undefined;
  return {
    "@type": "WebPage",
    "@id": `${url}/#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": websiteId() },
    about: { "@id": personId() },
    image: imageUrl,
    primaryImageOfPage: imageUrl
      ? {
          "@type": "ImageObject",
          url: imageUrl,
          width: imageWidth,
          height: imageHeight,
          caption: imageAlt,
        }
      : undefined,
    inLanguage: "en-US",
    dateModified: new Date().toISOString(),
  };
}

export function buildBreadcrumbList(
  items: ReadonlyArray<{ name: string; path: string }>,
) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(items[items.length - 1]?.path ?? "/")}/#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqPage(
  faqs: ReadonlyArray<FaqItem>,
  pagePath: string,
) {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(pagePath)}/#faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildProfessionalService() {
  return {
    "@type": "ProfessionalService",
    "@id": `${siteConfig.domain}/#service`,
    name: `${siteConfig.name} Ecommerce Growth Consultancy`,
    url: siteConfig.domain,
    image: absoluteUrl(siteConfig.ogImage),
    description: siteConfig.description,
    provider: { "@id": personId() },
    areaServed: [
      { "@type": "Country", name: "Bangladesh" },
      { "@type": "Place", name: "Worldwide" },
    ],
    serviceType: [
      "Ecommerce growth strategy",
      "1:1 growth consultation",
      "Conversion optimization",
      "Paid ads diagnostics",
      "Offer and funnel rebuild",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Ways to work with Faisal BH",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Free Ecommerce Growth Roadmap",
            url: absoluteUrl("/"),
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "1:1 Growth Consultation",
            url: absoluteUrl("/consultation"),
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Growth High Level",
            url: absoluteUrl("/growth-high-level"),
          },
        },
      ],
    },
  };
}

export function toJsonLd(graph: ReadonlyArray<object>) {
  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
