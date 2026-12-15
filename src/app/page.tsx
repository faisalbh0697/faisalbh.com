import type { Metadata } from "next";
import { SiteHeader } from "@/components/home/SiteHeader";
import { HomeHero } from "@/components/home/HomeHero";
import { MeetSection } from "@/components/home/MeetSection";
import { ConsultancySection } from "@/components/home/ConsultancySection";
import { HomeFaq } from "@/components/home/HomeFaq";
import { ClosingSection } from "@/components/home/ClosingSection";
import { homeFaqs, siteConfig } from "@/lib/site";
import {
  buildBreadcrumbList,
  buildFaqPage,
  buildOrganization,
  buildPerson,
  buildProfessionalService,
  buildWebPage,
  buildWebSite,
  toJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: siteConfig.title,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteConfig.domain,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    images: [
      {
        url: siteConfig.ogImage,
        width: siteConfig.ogImageWidth,
        height: siteConfig.ogImageHeight,
        alt: siteConfig.ogImageAlt,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    creator: siteConfig.twitter,
    images: [siteConfig.ogImage],
  },
};

function JsonLd() {
  const graph = toJsonLd([
    buildOrganization(),
    buildPerson(),
    buildWebSite(),
    buildWebPage({
      path: "/",
      title: siteConfig.title,
      description: siteConfig.description,
      image: siteConfig.ogImage,
      imageWidth: siteConfig.ogImageWidth,
      imageHeight: siteConfig.ogImageHeight,
      imageAlt: siteConfig.ogImageAlt,
    }),
    buildProfessionalService(),
    buildBreadcrumbList([{ name: "Home", path: "/" }]),
    buildFaqPage(homeFaqs, "/"),
  ]);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd />

      <main className="home-theme bg-black text-[#0a0a0a]">
        <SiteHeader />
        <HomeHero />
        <MeetSection />
        <ConsultancySection />
        <HomeFaq />
        <ClosingSection />

        <footer className="home-footer">
          <p>
            © {new Date().getFullYear()} {siteConfig.author}. All Rights
            Reserved.
          </p>
        </footer>
      </main>
    </>
  );
}
