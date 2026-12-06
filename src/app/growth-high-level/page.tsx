import Link from "next/link";
import type { ReactNode } from "react";
import { GrowthFramework } from "@/components/workshop/GrowthFramework";
import { WorkshopFaq } from "@/components/workshop/WorkshopFaq";
import { WorkshopForm } from "@/components/workshop/WorkshopForm";
import {
  afterItems,
  beforeItems,
  busyReasons,
  caseStudies,
  deliverables,
  forYou,
  heroStats,
  industries,
  notForYou,
  qualifyChecks,
  systems,
  testimonials,
  ventures,
  workshopConfig,
  workshopFaqs,
} from "@/lib/workshop";
import { siteConfig } from "@/lib/site";
import {
  absoluteUrl,
  buildBreadcrumbList,
  buildFaqPage,
  buildOrganization,
  buildPerson,
  buildWebPage,
  buildWebSite,
  personId,
  toJsonLd,
} from "@/lib/seo";

function JsonLd() {
  const graph = toJsonLd([
    buildOrganization(),
    buildPerson(),
    buildWebSite(),
    buildWebPage({
      path: workshopConfig.path,
      title: workshopConfig.title,
      description: workshopConfig.description,
      image: "/images/ghl-cover.jpg",
    }),
    buildBreadcrumbList([
      { name: "Home", path: "/" },
      { name: workshopConfig.name, path: workshopConfig.path },
    ]),
    {
      "@type": "Service",
      "@id": `${absoluteUrl(workshopConfig.path)}/#service`,
      name: workshopConfig.name,
      description: workshopConfig.description,
      url: absoluteUrl(workshopConfig.path),
      provider: { "@id": personId() },
      serviceType: "90-day ecommerce growth implementation",
      areaServed: [
        { "@type": "Country", name: "Bangladesh" },
        { "@type": "Place", name: "Worldwide" },
      ],
      offers: {
        "@type": "Offer",
        name: workshopConfig.name,
        priceCurrency: "BDT",
        description: `${workshopConfig.price} ${workshopConfig.priceNote}`,
        availability: "https://schema.org/LimitedAvailability",
        url: absoluteUrl(workshopConfig.path),
      },
    },
    {
      "@type": "Course",
      "@id": `${absoluteUrl(workshopConfig.path)}/#course`,
      name: workshopConfig.name,
      description: workshopConfig.description,
      provider: { "@id": personId() },
      educationalLevel: "Professional",
      timeRequired: "P90D",
      inLanguage: "en",
      isAccessibleForFree: false,
      offers: {
        "@type": "Offer",
        priceCurrency: "BDT",
        description: `${workshopConfig.price} ${workshopConfig.priceNote}`,
        availability: "https://schema.org/LimitedAvailability",
        url: absoluteUrl(workshopConfig.path),
      },
    },
    buildFaqPage(workshopFaqs, workshopConfig.path),
  ]);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

function Disclaimer({ children }: { children: string }) {
  return <p className="ws-fine mx-auto mt-7 max-w-[900px] text-center">{children}</p>;
}

function GoldCta({
  href = "#book",
  children,
  className = "",
}: {
  href?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} className={`ws-btn ${className}`}>
      {children}
    </a>
  );
}

export default function GrowthHighLevelPage() {
  return (
    <>
      <JsonLd />

      {/* 1. HERO — black */}
      <div className="bg-black text-white">
        <div className="ws-bar">
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-ws-gold align-middle" />
          90-DAY 1-ON-1 · {workshopConfig.nextDates}
        </div>

        <div className="ws-shell pt-[18px] text-center sm:pt-[26px]">
          <Link
            href="/"
            className="inline-block text-sm font-extrabold tracking-[0.12em] text-white sm:text-base"
          >
            FAISAL<span className="text-ws-gold">BH</span>.COM
          </Link>
        </div>

        <section className="ws-shell pb-12 pt-3 text-center sm:pb-16 sm:pt-4">
          <p className="ws-eyebrow mb-3">{workshopConfig.name}</p>
          <h1 className="ws-h1 text-balance text-white">
            Your business is running, but{" "}
            <span className="ws-mark">growth is stuck?</span>
          </h1>
          <p className="mx-auto mt-2.5 max-w-xl text-[clamp(17px,2.2vw,26px)] font-semibold leading-[1.3] text-white/85">
            Break your biggest constraint in 90 days.
          </p>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-white/60 sm:text-base">
            Not just advice. I work inside your business and fix the systems,
            automation and offer myself, with weekly check-ins. The video below
            is for you:
          </p>

          <div className="relative mx-auto mt-6 aspect-video w-full max-w-[min(100%,640px)] overflow-hidden rounded-2xl border border-white/10 bg-[#111] sm:mt-7">
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#1a1510] via-black to-black p-6">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ws-gold text-2xl text-black shadow-[0_0_40px_rgba(184,149,90,0.45)] sm:h-16 sm:w-16">
                ▶
              </span>
              <p className="mt-4 max-w-xs text-sm font-semibold text-white/80">
                Watch: 3–5 minute VSL with a case study
              </p>
            </div>
          </div>

          <div className="mx-auto mt-6 max-w-md sm:mt-8">
            <GoldCta className="w-full">See if you qualify →</GoldCta>
          </div>

          <div className="mx-auto mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-3">
            {heroStats.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[rgba(242,207,116,0.28)] bg-white/[0.03] px-5 py-3 text-left sm:text-center"
              >
                <p className="text-[15px] font-semibold text-white">
                  <span className="text-ws-gold">{item.value}</span>
                </p>
                <p className="mt-0.5 text-xs font-normal text-white/60">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <main>
        {/* 2. RESULTS */}
        <section className="ws-sec bg-ws-cream">
          <div className="ws-shell">
            <h2 className="ws-h2 text-center text-balance">
              Results from businesses I&apos;ve{" "}
              <span className="ws-mark">worked with</span>
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-11 sm:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <article
                  key={n}
                  className="flex aspect-[4/5] items-center justify-center rounded-[22px] border border-dashed border-[#d9cfb6] bg-white px-4 text-center text-[15px] text-ws-mute"
                >
                  [Client message/result screenshot {n}]
                </article>
              ))}
            </div>

            <Disclaimer>
              Results depend on the business, the market and implementation.
              They are not guaranteed.
            </Disclaimer>

            <div className="mt-8 flex justify-center sm:mt-10">
              <GoldCta>See if you qualify →</GoldCta>
            </div>
          </div>
        </section>

        {/* 3. BEFORE / AFTER */}
        <section className="ws-sec bg-ws-sand !py-12 sm:!py-16">
          <div className="ws-shell">
            <h2 className="ws-h2 mx-auto max-w-[900px] text-center text-balance">
              In 90 days your business can look{" "}
              <span className="ws-mark">completely different</span>
            </h2>

            <div className="relative mx-auto mt-7 max-w-[720px] sm:mt-8">
              <div className="ws-card-light overflow-hidden px-5 pb-2 pt-5 sm:px-7 sm:pt-6">
                <h3 className="ws-h3 mb-2.5">Right now</h3>
                <ul>
                  {beforeItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3.5 border-t border-[#f0ece2] py-[15px]"
                    >
                      <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#f1eee6] text-[15px] text-[#a39d8e]">
                        ×
                      </span>
                      <span className="text-base font-semibold leading-[1.4] text-ws-ink sm:text-[17px]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 -my-4 flex justify-center sm:-my-5">
                <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#141210] text-[15px] font-extrabold uppercase text-white">
                  vs
                </span>
              </div>

              <div className="ws-card-light overflow-hidden px-5 pb-2 pt-5 sm:px-7 sm:pt-6">
                <h3 className="ws-h3 mb-2.5">After {workshopConfig.name}</h3>
                <ul>
                  {afterItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3.5 border-t border-[#f0ece2] py-[15px]"
                    >
                      <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-ws-gold-light to-ws-gold-dark text-[15px] font-bold text-[#141210]">
                        ✓
                      </span>
                      <span className="text-base font-semibold leading-[1.4] text-ws-ink sm:text-[17px]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex justify-center sm:mt-10">
              <GoldCta>See if you qualify →</GoldCta>
            </div>
          </div>
        </section>

        {/* 4. CASE STUDIES */}
        <section className="ws-sec bg-ws-cream">
          <div className="ws-shell">
            <h2 className="ws-h2 text-center text-balance">
              Real businesses, real numbers
            </h2>
            <p className="ws-sub mx-auto mt-4 max-w-[780px] text-center">
              Every case follows the same sequence: Diagnostic → Hidden Leverage
              → 2–3 tactical changes → track the results.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-3">
              {caseStudies.map((item) => (
                <article key={item.brand} className="ws-card-light p-6 sm:p-[30px]">
                  <p className="text-lg font-bold text-ws-ink">{item.brand}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#A87A1F]">
                    {item.type}
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2 text-center text-xs">
                    <div className="rounded-xl bg-[#f4eedf] px-2 py-3">
                      <p className="text-ws-mute">Before</p>
                      <p className="mt-1 text-sm font-bold text-ws-ink">
                        [৳X/month]
                      </p>
                    </div>
                    <div className="rounded-xl bg-ws-gold/20 px-2 py-3">
                      <p className="text-ws-mute">After 90 days</p>
                      <p className="mt-1 text-sm font-bold text-ws-ink">
                        [৳Y/month]
                      </p>
                    </div>
                  </div>
                  <p className="ws-body mt-3 !text-[15px]">{item.note}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. 4 SYSTEMS */}
        <section className="ws-sec bg-ws-sand">
          <div className="ws-shell">
            <h2 className="ws-h2 text-center text-balance">
              The 4 systems we fix in 90 days
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2">
              {systems.map((system) => (
                <article
                  key={system.title}
                  className="rounded-[18px] border border-[#ece8dd] bg-white p-6 sm:p-[26px]"
                >
                  <p className="text-xs font-bold tracking-[0.14em] text-ws-gold">
                    {system.n}
                  </p>
                  <h3 className="mt-2 text-xl font-bold leading-tight text-ws-ink">
                    {system.title}
                  </h3>
                  <p className="ws-body mt-2 !text-[15px] !text-ws-mute">
                    {system.body}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-4 rounded-[18px] bg-[#141210] px-6 py-8 text-white sm:px-8 sm:[padding:34px_32px]">
              <h3 className="text-[clamp(22px,2.8vw,30px)] font-extrabold leading-[1.2] tracking-[-0.02em]">
                All 90 days are tactical work.
              </h3>
              <p className="mt-3 max-w-[760px] text-[17px] leading-[1.6] text-white/80">
                No motivational talks. One specific change every week, and the
                numbers to back it.
              </p>
              <a
                href="#framework"
                className="mt-5 inline-block text-[15px] font-semibold text-ws-gold"
              >
                See how it works →
              </a>
            </div>
          </div>
        </section>

        {/* 6. OUR FRAMEWORK */}
        <GrowthFramework />

        {/* 7. FIT */}
        <section className="ws-sec bg-ws-sand">
          <div className="ws-shell">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.1fr_1fr_1fr]">
              <div>
                <h2 className="ws-h2 text-balance">
                  This isn&apos;t for everyone
                </h2>
                <p className="ws-sub mt-4">
                  I take on only 2–3 businesses a month, because I get hands-on
                  with every implementation. So first we check whether we&apos;re
                  truly the right fit for each other.
                </p>
              </div>
              <article className="ws-card-light border-ws-gold/40 p-7">
                <h3 className="text-[22px] font-bold text-ws-gold">
                  It&apos;s for you if
                </h3>
                <ul className="mt-4 space-y-3">
                  {forYou.map((item) => (
                    <li key={item} className="ws-body flex gap-2">
                      <span className="font-bold text-ws-gold">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
              <article className="ws-card-light p-7">
                <h3 className="text-[22px] font-bold text-[#FF8A7A]">
                  It&apos;s not for you if
                </h3>
                <ul className="mt-4 space-y-3">
                  {notForYou.map((item) => (
                    <li key={item} className="ws-body flex gap-2">
                      <span className="font-bold text-ws-mute">✕</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* 8. TOO BUSY */}
        <section className="ws-sec bg-ws-cream">
          <div className="ws-shell max-w-[860px]">
            <h2 className="ws-h2 text-balance">
              &ldquo;I&apos;m too busy right now, I&apos;ll do it later.&rdquo;
              That&apos;s exactly why you need to start now.
            </h2>
            <p className="ws-sub mt-5">There will always be something:</p>
            <ul className="mt-4 space-y-2">
              {busyReasons.map((item) => (
                <li key={item} className="ws-body flex gap-2">
                  <span className="text-ws-gold">•</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-lg font-bold text-ws-ink sm:text-xl">
              If your business can&apos;t run without you, that is your
              constraint.
            </p>
            <p className="mt-2 text-lg font-bold text-ws-gold sm:text-xl">
              If it isn&apos;t fixed, you&apos;ll be stuck in the same place 3–6
              months from now.
            </p>
          </div>
        </section>

        {/* 9. FOUNDER */}
        <section className="ws-sec bg-black text-white">
          <div className="ws-shell">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
              <div className="flex aspect-[4/5] max-w-md items-center justify-center rounded-[20px] border border-dashed border-white/20 bg-white/5 text-[15px] text-white/45 lg:max-w-none">
                [Faisal&apos;s photo]
              </div>
              <div>
                <p className="ws-eyebrow">Who you&apos;ll work with</p>
                <h2 className="mt-2 text-[clamp(2rem,4vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">
                  {siteConfig.author}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.65] text-white/70 sm:text-[17px]">
                  Most growth gurus only teach frameworks. I&apos;m a builder: I
                  build SaaS products, set up automation systems for clients,
                  and run multiple businesses of my own. So in{" "}
                  {workshopConfig.name}, I deliver growth through systems and
                  technology, not talk.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {ventures.map((v) => (
                    <div
                      key={v.name}
                      className="rounded-2xl border border-[rgba(242,207,116,0.28)] bg-white/[0.03] p-5"
                    >
                      <p className="text-[19px] font-bold text-ws-gold">
                        {v.name}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-white/70">
                        {v.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. EVERYTHING YOU GET */}
        <section className="ws-sec bg-ws-cream">
          <div className="ws-shell">
            <h2 className="ws-h2 text-center text-balance">
              Everything you get in 90 days
            </h2>

            <div className="mx-auto mt-8 grid max-w-[1080px] grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-10">
              <ul className="space-y-3.5">
                {deliverables.map((item) => (
                  <li
                    key={item.title}
                    className="flex gap-4 rounded-2xl border border-[#ece8dd] bg-white px-5 py-5 sm:px-[26px] sm:py-6"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-ws-gold-light to-ws-gold-dark text-[15px] font-bold text-[#141210]">
                      ✓
                    </span>
                    <div>
                      <h3 className="text-[17px] font-semibold leading-[1.35] text-ws-ink sm:text-xl sm:font-semibold">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-ws-mute">
                        {item.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="rounded-[22px] bg-[#141210] p-7 text-white sm:p-8 lg:sticky lg:top-6">
                <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-ws-gold">
                  {workshopConfig.name}
                </p>
                <p className="mt-3 text-[clamp(2rem,5vw,3.75rem)] font-extrabold leading-[1.15] tracking-[-0.04em]">
                  {workshopConfig.price}
                </p>
                <p className="mt-2 text-[13px] font-semibold text-white/60">
                  {workshopConfig.priceNote}
                </p>
                <p className="mt-4 text-[15px] leading-[1.55] text-white/80">
                  Flat fee plus commission, so my incentive stays aligned with
                  your growth. Final pricing is set after the Diagnostic call,
                  based on the size of your business.
                </p>
                <GoldCta className="mt-6 !w-full !px-5 !text-lg">
                  See if you qualify →
                </GoldCta>
              </div>
            </div>
          </div>
        </section>

        {/* 11. SPOTS */}
        <section className="ws-sec bg-ws-sand">
          <div className="ws-shell max-w-[880px] text-center">
            <h2 className="ws-h2 text-balance">
              It starts with a Business Growth Diagnostic call (45–60 minutes).
            </h2>
            <p className="ws-sub mx-auto mt-4 max-w-xl">
              I&apos;m taking a maximum of 2–3 spots this month. I&apos;m
              personally involved in every implementation, so I can&apos;t take
              on more.
            </p>
            <div className="mt-8 flex justify-center">
              <GoldCta>Book your spot →</GoldCta>
            </div>
          </div>
        </section>

        {/* 12. QUALIFY / BOOK */}
        <section id="book" className="ws-sec bg-ws-cream">
          <div className="ws-shell">
            <h2 className="ws-h2 text-center text-balance">
              See if your business qualifies for {workshopConfig.name}
            </h2>
            <p className="ws-sub mx-auto mt-4 max-w-xl text-center">
              If you answer &ldquo;yes&rdquo; to these 3 questions, fill in the
              form:
            </p>
            <ul className="mx-auto mt-7 max-w-xl space-y-4 sm:mt-8">
              {qualifyChecks.map((item) => (
                <li
                  key={item.n}
                  className="relative pl-11 text-base font-semibold leading-[1.5] text-ws-ink sm:text-[19px]"
                >
                  <span className="absolute left-0 top-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-ws-gold-light to-ws-gold-dark text-[15px] font-bold text-[#141210]">
                    ✓
                  </span>
                  {item.t}
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-7 max-w-2xl text-center text-[15px] font-semibold text-ws-mute">
              Works across industries: {industries}
            </p>

            <div className="ws-card-light mx-auto mt-8 max-w-lg border-ws-gold/30 p-6 sm:mt-10 sm:p-8">
              <h3 className="text-center text-[22px] font-extrabold leading-tight text-ws-ink sm:text-2xl">
                Apply for a Growth Diagnostic call
              </h3>
              <div className="mt-6">
                <WorkshopForm />
              </div>
            </div>
          </div>
        </section>

        {/* 13. TESTIMONIALS */}
        <section className="ws-sec bg-ws-sand">
          <div className="ws-shell">
            <h2 className="ws-h2 text-center text-balance">
              What clients are saying
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((review, i) => (
                <article
                  key={`${review.name}-${i}`}
                  className="flex flex-col rounded-2xl border border-[#ece8dd] bg-white p-6 text-[15px] leading-[1.6] text-[#3a362d]"
                >
                  <p className="mb-2.5 text-[15px] text-ws-gold">★★★★★</p>
                  <p className="flex-1">{review.quote}</p>
                  <cite className="mt-4 block not-italic">
                    <span className="block text-[15px] font-semibold text-ws-ink">
                      {review.name}
                    </span>
                    <span className="text-[13px] text-[#8a8475]">
                      {review.role}
                    </span>
                  </cite>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 14. FAQ */}
        <section className="ws-sec bg-ws-cream">
          <div className="ws-shell">
            <h2 className="ws-h2 mb-8 text-center text-balance sm:mb-10">
              Questions founders ask before starting
            </h2>
            <WorkshopFaq />
            <div className="mt-8 flex justify-center sm:mt-10">
              <GoldCta>See if you qualify →</GoldCta>
            </div>
          </div>
        </section>

        {/* 15. END CTA */}
        <section className="bg-black py-[72px] text-center text-white sm:py-[104px]">
          <div className="ws-shell">
            <h2 className="mx-auto max-w-[900px] text-[clamp(32px,4.6vw,54px)] font-bold leading-[1.1] tracking-[-0.03em]">
              Ready to take your business to the next level?
            </h2>
            <p className="ws-sub mx-auto mt-4 max-w-xl !text-white/65">
              It starts with a Diagnostic call. On the call you&apos;ll get your
              biggest constraint and 2–3 specific action steps.
            </p>
            <div className="mt-8 flex justify-center">
              <GoldCta>Apply for a spot →</GoldCta>
            </div>
            <Disclaimer>
              Results vary from business to business. The case studies on this
              page are not average or guaranteed results.
            </Disclaimer>
          </div>
        </section>
      </main>

      <footer className="bg-[#0B0B0C] px-6 py-9 text-center text-xs leading-[1.7] text-white/45">
        <p className="mx-auto max-w-[960px]">
          © {new Date().getFullYear()} {siteConfig.author} | faisalbh.com
        </p>
        <nav className="mt-3 flex flex-wrap justify-center gap-4">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <Link href="/consultation" className="hover:text-white">
            Consultation
          </Link>
          <a href="#book" className="hover:text-white">
            Apply
          </a>
        </nav>
      </footer>
    </>
  );
}
