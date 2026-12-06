import { SiteHeader } from "@/components/home/SiteHeader";
import { HomeHero } from "@/components/home/HomeHero";
import { MeetSection } from "@/components/home/MeetSection";
import { ConsultancySection } from "@/components/home/ConsultancySection";
import { HomeFaq } from "@/components/home/HomeFaq";
import { ClosingSection } from "@/components/home/ClosingSection";
import { homeFaqs, siteConfig } from "@/lib/site";

function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.domain}/#website`,
        url: siteConfig.domain,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: { "@id": `${siteConfig.domain}/#person` },
        inLanguage: "en-US",
      },
      {
        "@type": "WebPage",
        "@id": `${siteConfig.domain}/#webpage`,
        url: siteConfig.domain,
        name: siteConfig.title,
        isPartOf: { "@id": `${siteConfig.domain}/#website` },
        about: { "@id": `${siteConfig.domain}/#person` },
        description: siteConfig.description,
        inLanguage: "en-US",
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.domain}/#person`,
        name: siteConfig.author,
        url: siteConfig.domain,
        email: siteConfig.email,
        jobTitle: "Ecommerce Growth Strategist",
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.domain}/#faq`,
        mainEntity: homeFaqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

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
