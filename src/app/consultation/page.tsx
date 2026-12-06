import Link from "next/link";
import { BookingForm } from "@/components/consultation/BookingForm";
import { FaqAccordion } from "@/components/consultation/FaqAccordion";
import {
  bookingSteps,
  consultationConfig,
  consultationFaqs,
  forYou,
  heroTrust,
  niches,
  notForYou,
  painPoints,
  profitEngine,
  resultCards,
  revenueStats,
  roadmapIncludes,
  roadmapSteps,
  singleSessionIncludes,
  walkAway,
} from "@/lib/consultation";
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
      path: consultationConfig.path,
      title: consultationConfig.title,
      description: consultationConfig.description,
      image: "/images/consult-cover.jpg",
    }),
    buildBreadcrumbList([
      { name: "Home", path: "/" },
      { name: "1:1 Growth Consultation", path: consultationConfig.path },
    ]),
    {
      "@type": "Service",
      "@id": `${absoluteUrl(consultationConfig.path)}/#service`,
      name: "1:1 Growth Consultation",
      description: consultationConfig.description,
      url: absoluteUrl(consultationConfig.path),
      provider: { "@id": personId() },
      serviceType: "Ecommerce growth consultation",
      areaServed: [
        { "@type": "Country", name: "Bangladesh" },
        { "@type": "Place", name: "Worldwide" },
      ],
      offers: [
        {
          "@type": "Offer",
          name: "Single Session",
          price: "4900",
          priceCurrency: "BDT",
          availability: "https://schema.org/InStock",
          url: absoluteUrl(consultationConfig.path),
        },
        {
          "@type": "Offer",
          name: "Growth Roadmap",
          price: "12900",
          priceCurrency: "BDT",
          availability: "https://schema.org/InStock",
          url: absoluteUrl(consultationConfig.path),
        },
      ],
    },
    buildFaqPage(consultationFaqs, consultationConfig.path),
  ]);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

function SectionLabel({ children }: { children: string }) {
  return <p className="ac-eyebrow">{children}</p>;
}

export default function ConsultationPage() {
  return (
    <>
      <JsonLd />

      <header className="sticky top-0 z-40 border-b border-white/5 bg-black/70 backdrop-blur-md">
        <div className="ac-shell flex items-center justify-between py-3">
          <Link href="/" className="text-sm font-extrabold tracking-tight text-white">
            <span className="text-ac-red">faisal</span>bh
          </Link>
          <a href="#book" className="ac-btn px-5 py-2.5 text-xs sm:text-sm">
            Book Session
          </a>
        </div>
      </header>

      <main>
        <section className="ac-shell pb-16 pt-12 text-center sm:pt-16">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/80 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-ac-red" aria-hidden />
            1:1 Growth Consultation · Google Meet
          </p>

          <h1 className="mt-6 text-balance text-3xl font-extrabold leading-[1.2] tracking-tight text-white sm:text-5xl sm:leading-[1.15]">
            Growth stuck?{" "}
            <span className="ac-mark">Sit with an expert</span> and leave with a
            clear plan.
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-white/70 sm:text-base">
            You’re running ads. Orders are coming in. But the business isn’t
            growing the way it should. In a private session, we review your ads,
            offer, page, and follow-up — then tell you where money is stuck and
            what to fix first.
          </p>

          <div className="mx-auto mt-6 max-w-lg rounded-xl border border-ac-red/40 bg-ac-red/10 px-4 py-3 text-sm text-white/90">
            <strong className="text-ac-red">Important:</strong> Full payment is
            required before the session starts.
          </div>

          <div className="mt-8 flex flex-col items-center gap-3">
            <a
              href="#packages"
              className="ac-btn min-w-[280px] gap-3 px-8 py-4 text-base"
            >
              <span className="text-xs font-bold uppercase tracking-wider opacity-90">
                {consultationConfig.duration} session
              </span>
              <span className="text-lg">{consultationConfig.priceSingle}</span>
            </a>
            <a href="#book" className="text-sm font-semibold text-white underline-offset-4 hover:underline">
              Book your session
            </a>
            <p className="text-sm text-white/55">
              Or the 3-session Growth Roadmap:{" "}
              <strong className="text-white">
                {consultationConfig.priceRoadmap}
              </strong>
            </p>
            <div className="mt-4 grid w-full max-w-lg grid-cols-3 gap-2 sm:gap-3">
              {heroTrust.map((item) => (
                <div
                  key={item.value}
                  className="rounded-xl border border-white/10 bg-white/5 px-2 py-3 text-center"
                >
                  <p className="text-sm font-extrabold text-white sm:text-base">
                    {item.value}
                  </p>
                  <p className="mt-1 text-[10px] leading-snug text-white/50 sm:text-xs">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/5 bg-white/[0.02] py-10">
          <div className="ac-shell">
            <SectionLabel>Brands We&apos;ve Worked With</SectionLabel>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {niches.map((niche) => (
                <span
                  key={niche}
                  className="rounded-full border border-white/10 bg-black/40 px-3.5 py-1.5 text-xs font-medium text-white/65"
                >
                  {niche}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="ac-shell pb-16 pt-16">
          <SectionLabel>Sound Familiar?</SectionLabel>
          <h2 className="mt-3 max-w-2xl text-2xl font-extrabold leading-snug text-white sm:text-3xl">
            Ads are running. Orders are coming. But…{" "}
            <span className="ac-mark">there’s no cash left at month-end.</span>
          </h2>

          <ol className="mt-8 space-y-3">
            {painPoints.map((point, index) => (
              <li key={point} className="ac-card flex gap-4 p-4 sm:p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ac-red text-sm font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="pt-1.5 text-[15px] leading-relaxed text-white/80">
                  {point}
                </p>
              </li>
            ))}
          </ol>

          <div className="ac-card mt-8 border-ac-red/30 p-6 sm:p-8">
            <SectionLabel>The Real Problem</SectionLabel>
            <p className="mt-3 text-lg font-semibold leading-relaxed text-white">
              The problem usually isn’t the ads. Ads just expose weak spots in
              your offer, page, or follow-up.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              So another boost — or another agency — isn’t the fix. First you
              need to find exactly where the money is leaking.
            </p>
          </div>
        </section>

        <section className="ac-shell pb-16">
          <SectionLabel>Who You&apos;ll Work With</SectionLabel>
          <div className="ac-card mt-4 overflow-hidden p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-ac-red">
              FAISAL BH
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-white">
              {siteConfig.author}
            </h2>
            <p className="mt-1 text-sm text-white/55">
              Ecommerce Growth Advisor
            </p>
            <p className="mt-5 text-[15px] leading-relaxed text-white/75">
              Over the last several years, Faisal has helped ecommerce brands
              grow across the full funnel — from Meta Ads and content to
              customer retention. The goal is simple: find which lever to pull
              first so profit actually goes up.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {revenueStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-black/40 px-2 py-3 text-center"
                >
                  <p className="text-lg font-extrabold text-white sm:text-xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-wide text-white/45 sm:text-xs">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>

            <blockquote className="mt-6 border-l-2 border-ac-red pl-4 text-sm italic leading-relaxed text-white/70">
              “Most of the time the problem isn’t the ads. Ads just show you
              where the offer, page, or follow-up is weak.”
              <footer className="mt-2 not-italic text-xs text-white/40">
                — {siteConfig.author}
              </footer>
            </blockquote>

            <div className="mt-6 flex flex-wrap gap-2">
              {niches.map((niche) => (
                <span
                  key={niche}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60"
                >
                  {niche}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="ac-shell pb-16">
          <SectionLabel>Real Results</SectionLabel>
          <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
            Real Ad Account.{" "}
            <span className="ac-mark">Real Numbers.</span>
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {resultCards.map((card) => (
              <article key={card.value} className="ac-card p-6">
                <p className="text-5xl font-extrabold tracking-tight text-white">
                  {card.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-white/85">
                  {card.label}
                </p>
                <p className="mt-1 text-xs text-white/45">{card.meta}</p>
                <div className="mt-4 flex gap-3 text-xs font-semibold">
                  <span className="rounded-md bg-ac-red/15 px-2 py-1 text-ac-red">
                    {card.roas}
                  </span>
                  <span className="rounded-md bg-white/5 px-2 py-1 text-white/60">
                    {card.spend}
                  </span>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-white/40">
            Source: Meta Ads Manager. Campaign names hidden. Every business is
            different — this is not a guarantee of results.
          </p>
        </section>

        <section className="ac-shell pb-16">
          <SectionLabel>What You Walk Away With</SectionLabel>
          <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
            What you leave the session with
          </h2>
          <p className="mt-3 max-w-xl text-sm text-white/60">
            A good conversation isn’t enough. After the session, you’ll know
            exactly what to do — and in what order.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {walkAway.map((item) => (
              <article key={item.title} className="ac-card p-5">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-ac-red text-sm font-bold text-white">
                  ✓
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="ac-shell pb-16" id="packages">
          <SectionLabel>Choose Your Session</SectionLabel>
          <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
            Which one is right for you?
          </h2>
          <p className="mt-3 max-w-xl text-sm text-white/60">
            Just need to find the problem? Take the Single Session. Want
            diagnosis, a full plan, and a review after you implement? Take the
            Growth Roadmap.
          </p>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <article className="ac-card flex flex-col p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-wider text-white/45">
                Single Session
              </p>
              <h3 className="mt-2 text-xl font-extrabold text-white">
                1:1 Growth Consultation
              </h3>
              <p className="mt-2 text-sm text-white/60">
                For when you need clarity on where money is leaking — and what
                to fix first.
              </p>
              <p className="mt-5 text-3xl font-extrabold text-white">
                {consultationConfig.priceSingle}
                <span className="ml-2 text-sm font-medium text-white/45">
                  1 session · 60 minutes
                </span>
              </p>
              <ul className="mt-5 flex-1 space-y-3">
                {singleSessionIncludes.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-white/75">
                    <span className="text-ac-red">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#book" className="ac-btn mt-6 w-full">
                Book Single Session
              </a>
            </article>

            <article className="ac-card relative flex flex-col border-ac-red/50 p-6 sm:p-7">
              <span className="absolute right-4 top-4 rounded-full bg-ac-red px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                Best value
              </span>
              <p className="text-xs font-bold uppercase tracking-wider text-ac-red">
                3 Sessions · Within 60 Days
              </p>
              <h3 className="mt-2 text-xl font-extrabold text-white">
                Growth Roadmap
              </h3>
              <p className="mt-2 text-sm text-white/60">
                For when you want the full path: find the leaks, build the plan,
                then review after you implement.
              </p>
              <p className="mt-5 text-3xl font-extrabold text-white">
                {consultationConfig.priceRoadmap}
              </p>
              <ul className="mt-5 flex-1 space-y-3">
                {roadmapIncludes.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-white/75">
                    <span className="text-ac-red">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#book" className="ac-btn mt-6 w-full">
                Book Growth Roadmap
              </a>
            </article>
          </div>

          <p className="mt-4 text-center text-xs text-white/40">
            Full payment is required before the session starts. Payment: bKash,
            Nagad, or bank transfer.
          </p>
        </section>

        <section className="ac-shell pb-16">
          <SectionLabel>How the Growth Roadmap Works</SectionLabel>
          <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
            3 sessions. 3 clear jobs.
          </h2>
          <p className="mt-3 max-w-xl text-sm text-white/60">
            Each session has a specific job. The last one happens after you
            implement — so decisions are based on real data.
          </p>

          <ol className="mt-8 space-y-4">
            {roadmapSteps.map((step, index) => (
              <li key={step.title} className="ac-card p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ac-red text-xs font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-xs font-bold uppercase tracking-wider text-ac-red">
                    {step.week}
                  </p>
                </div>
                <h3 className="mt-3 text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-white/50">
            Stuck while implementing between sessions? You can ask on WhatsApp.
          </p>
        </section>

        <section className="ac-shell pb-16">
          <SectionLabel>The Method Behind Every Session</SectionLabel>
          <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
            We don’t just look at ads. We look at the{" "}
            <span className="ac-mark">full profit engine</span>.
          </h2>
          <p className="mt-3 max-w-xl text-sm text-white/60">
            Every session reviews these 5 parts of your business. If one is
            weak, the rest can’t deliver full results.
          </p>

          <ol className="mt-8 space-y-3">
            {profitEngine.map((item, index) => (
              <li key={item.title} className="ac-card flex gap-4 p-4 sm:p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ac-red text-sm font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-white/60">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="ac-shell pb-16">
          <SectionLabel>Is This for You?</SectionLabel>
          <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
            Who this is for — and who it isn’t
          </h2>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <article className="ac-card border-emerald-500/30 p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                ✓ For you
              </p>
              <h3 className="mt-2 text-xl font-bold text-white">
                This is for you if
              </h3>
              <ul className="mt-4 space-y-3">
                {forYou.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-white/75">
                    <span className="text-emerald-400">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="ac-card border-ac-red/30 p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-ac-red">
                ✕ Not for you
              </p>
              <h3 className="mt-2 text-xl font-bold text-white">
                This is not for you if
              </h3>
              <ul className="mt-4 space-y-3">
                {notForYou.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-white/75">
                    <span className="text-ac-red">✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="ac-shell pb-16">
          <SectionLabel>How to Book</SectionLabel>
          <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
            Book in 3 steps
          </h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-3">
            {bookingSteps.map((step, index) => (
              <li key={step.title} className="ac-card p-5">
                <span className="text-2xl font-extrabold text-ac-red">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="ac-shell pb-16">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="mt-3 mb-8 text-2xl font-extrabold text-white sm:text-3xl">
            Common questions
          </h2>
          <FaqAccordion />
        </section>

        <section id="book" className="ac-shell pb-20">
          <div className="ac-card border-ac-red/40 p-6 sm:p-8">
            <p className="ac-eyebrow">Book Your Session</p>
            <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
              Book your session
            </h2>
            <p className="mt-3 text-sm text-white/60">
              Fill out the form. Our team will confirm payment and session time
              on WhatsApp.
            </p>
            <div className="mt-8">
              <BookingForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-8">
        <div className="ac-shell flex flex-col items-center justify-between gap-3 text-center text-xs text-white/40 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {siteConfig.author}. All Rights
            Reserved.
          </p>
          <nav className="flex gap-4">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <a href="#book" className="hover:text-white">
              Book
            </a>
            <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
              Contact
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
