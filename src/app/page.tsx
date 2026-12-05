import { OptInButton } from "@/components/OptInProvider";
import { RoadmapVisual } from "@/components/RoadmapVisual";
import {
  discoveries,
  faqItems,
  promisePoints,
  siteConfig,
} from "@/lib/site";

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
        about: { "@id": `${siteConfig.domain}/#offer` },
        description: siteConfig.description,
        inLanguage: "en-US",
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.domain}/#person`,
        name: siteConfig.author,
        url: siteConfig.domain,
        email: siteConfig.email,
      },
      {
        "@type": "Offer",
        "@id": `${siteConfig.domain}/#offer`,
        name: siteConfig.offerName,
        description: siteConfig.description,
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: siteConfig.domain,
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.domain}/#faq`,
        mainEntity: faqItems.map((item) => ({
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

function TrustLine() {
  return (
    <p className="mt-3 text-center text-xs text-brand-mute sm:text-sm">
      🔒 100% Free. Instant Access. We respect your privacy and will never spam
      you.
    </p>
  );
}

function SparkleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mt-0.5 h-5 w-5 shrink-0 text-[#7c3aed]"
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M12 2.2 13.1 8.4 19.2 7.1 14.4 11.2 19.2 15.3 13.1 14 12 20.2 10.9 14 4.8 15.3 9.6 11.2 4.8 7.1 10.9 8.4 12 2.2Z"
      />
      <circle cx="4.2" cy="4.5" r="1.1" fill="currentColor" opacity="0.85" />
      <circle cx="19.8" cy="4.5" r="1.1" fill="currentColor" opacity="0.85" />
      <circle cx="4.2" cy="19.5" r="1.1" fill="currentColor" opacity="0.85" />
      <circle cx="19.8" cy="19.5" r="1.1" fill="currentColor" opacity="0.85" />
      <circle cx="12" cy="1.2" r="0.7" fill="currentColor" opacity="0.7" />
      <circle cx="12" cy="22.8" r="0.7" fill="currentColor" opacity="0.7" />
      <circle cx="1.2" cy="12" r="0.7" fill="currentColor" opacity="0.7" />
      <circle cx="22.8" cy="12" r="0.7" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

function CtaTrustSignals() {
  return (
    <div className="mt-5 flex justify-center">
      <ul className="flex flex-col gap-2.5">
        <li className="flex items-center gap-2.5 text-[15px] font-bold leading-snug text-brand-ink sm:text-base">
          <SparkleIcon />
          <span>Get Your Roadmap in Less than 30 Seconds</span>
        </li>
        <li className="flex items-center gap-2.5 text-[15px] font-bold leading-snug text-brand-ink sm:text-base">
          <SparkleIcon />
          <span>Requested by over 250,000 Business Owners</span>
        </li>
      </ul>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd />

      <main className="min-h-screen bg-white pb-16 pt-10 sm:pt-14">
        <header className="page-shell text-center">
          <p className="animate-rise-in text-sm font-extrabold text-brand-red sm:text-base">
            📢 Updated Roadmap For 2026 Reveals:
          </p>

          <h1 className="mt-4 text-balance text-[1.85rem] font-extrabold leading-[1.18] tracking-tight text-brand-ink sm:text-4xl sm:leading-[1.15] md:text-[2.65rem]">
            How I Help Ecommerce Brands Unlock{" "}
            <span className="mark">Predictable Growth</span> With a Clear{" "}
            <span className="mark">Roadmap</span>
          </h1>

          <p className="mt-4 text-base font-semibold text-brand-ink sm:text-lg">
            (And How You Can Copy The Exact Steps — Free)
          </p>

          <p className="mx-auto mt-4 max-w-[38rem] text-sm font-bold leading-relaxed text-brand-orange sm:text-base">
            WITHOUT guessing what to post, wasting ad spend, or stitching random
            tactics into a broken funnel.
          </p>
        </header>

        <section className="page-shell" aria-label="Roadmap preview">
          <RoadmapVisual />
        </section>

        <section className="page-shell mt-12 sm:mt-14">
          <h2 className="text-center text-xl font-extrabold text-brand-ink sm:text-2xl">
            In this free Ecommerce Growth Roadmap, you will discover:
          </h2>

          <ul className="mx-auto mt-7 max-w-[40rem] space-y-5">
            {discoveries.map((item) => (
              <li key={item.title} className="flex gap-3">
                <span
                  className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-green text-sm font-black text-white"
                  aria-hidden
                >
                  ✓
                </span>
                <p className="text-[15px] leading-relaxed text-brand-ink sm:text-base">
                  <strong className="font-extrabold">{item.title}</strong>{" "}
                  {item.body}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col items-center">
            <OptInButton className="cta-btn">
              <svg
                viewBox="0 0 20 20"
                className="h-5 w-5 shrink-0"
                fill="currentColor"
                aria-hidden
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 0 1 .75-.75h9.69L10.22 6.03a.75.75 0 1 1 1.06-1.06l4.5 4.5a.75.75 0 0 1 0 1.06l-4.5 4.5a.75.75 0 1 1-1.06-1.06l3.22-3.22H3.75A.75.75 0 0 1 3 10Z"
                  clipRule="evenodd"
                />
              </svg>
              Click Here To Get The Free Roadmap
            </OptInButton>
            <CtaTrustSignals />
          </div>
        </section>

        <section className="page-shell mt-12 sm:mt-14" aria-labelledby="promise-heading">
          <div className="rounded-2xl border border-brand-promise-border bg-brand-promise px-5 py-7 shadow-sm sm:px-8 sm:py-8">
            <h2
              id="promise-heading"
              className="text-center text-lg font-extrabold leading-snug text-brand-navy sm:text-xl"
            >
              🛡️ OUR TOTAL TRANSPARENCY PROMISE: No Hidden Funnels. No Surprise
              Costs. No Sales Phone Calls.
            </h2>

            <ol className="mx-auto mt-6 max-w-[36rem] space-y-4">
              {promisePoints.map((point, index) => (
                <li key={point.strong} className="flex gap-3">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3b82f6] text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="pt-0.5 text-[15px] leading-relaxed text-brand-ink sm:text-base">
                    {point.text}{" "}
                    <strong className="font-extrabold">{point.strong}</strong>
                    {point.after}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="faq"
          className="page-shell mt-14 sm:mt-16"
          aria-labelledby="faq-heading"
        >
          <h2
            id="faq-heading"
            className="text-center text-2xl font-extrabold text-brand-ink"
          >
            ❓ Frequently Asked Questions
          </h2>

          <div className="mx-auto mt-8 max-w-[40rem] space-y-7">
            {faqItems.map((item) => (
              <article key={item.question}>
                <h3 className="text-base font-extrabold text-brand-ink sm:text-lg">
                  Q: {item.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-mute sm:text-[15px]">
                  A: {item.answer}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="page-shell mt-14 sm:mt-16"
          aria-labelledby="invite-heading"
        >
          <div className="rounded-2xl border border-brand-invite-border bg-brand-invite px-5 py-8 text-center shadow-card sm:px-10 sm:py-10">
            <h2
              id="invite-heading"
              className="text-2xl font-extrabold text-[#1a3d2a] sm:text-3xl"
            >
              Consider This Your Personal Invitation
            </h2>
            <p className="mx-auto mt-5 max-w-[34rem] text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              If you&apos;ve read this far, something tells me you&apos;re ready
              to grow with intention. Join me for the free Ecommerce Growth
              Roadmap. Bring a coffee, bring your questions — I&apos;ll show you
              the exact path from traffic to revenue, step by step.
            </p>
            <p className="mx-auto mt-4 max-w-[34rem] text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              There&apos;s no pressure and no tricks waiting on the other side.
              If it&apos;s for you, wonderful. If not, you still keep the full
              roadmap — my gift either way.
            </p>
            <p className="mt-5 text-sm italic text-slate-500">
              I&apos;ll save your seat. — {siteConfig.author}
            </p>

            <div className="mt-7 flex flex-col items-center">
              <OptInButton className="cta-btn">
                🎟️ Yes, Send My Free Roadmap
              </OptInButton>
              <TrustLine />
            </div>
          </div>
        </section>

        <footer className="page-shell mt-14 border-t border-slate-100 pt-8 text-center text-xs text-brand-mute sm:mt-16">
          <p className="mx-auto max-w-xl leading-relaxed">
            Results mentioned are illustrative examples of what a structured
            ecommerce growth system can unlock. Your results depend on your
            market, offer, execution, and consistency.
          </p>
          <nav
            className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
            aria-label="Legal"
          >
            <a className="hover:text-brand-ink" href="#faq">
              About
            </a>
            <span aria-hidden>|</span>
            <a className="hover:text-brand-ink" href="mailto:hello@faisalbh.com">
              Contact
            </a>
            <span aria-hidden>|</span>
            <span>Privacy Policy</span>
            <span aria-hidden>|</span>
            <span>Terms</span>
          </nav>
          <p className="mt-4">
            © {new Date().getFullYear()} {siteConfig.author}. All Rights
            Reserved.
          </p>
        </footer>
      </main>
    </>
  );
}
