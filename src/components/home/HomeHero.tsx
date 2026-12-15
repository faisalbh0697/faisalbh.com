import { OptInButton } from "@/components/OptInProvider";

const CACHE = "v21";

export function HomeHero() {
  return (
    <section className="stage-hero" aria-label="Hero">
      {/* Layer 1: darkened stage — same asset role as Monetise bg */}
      <div className="stage-hero-bg" aria-hidden>
        <picture>
          <source
            type="image/webp"
            srcSet={`/images/stage-background.webp?${CACHE}`}
          />
          <img
            src={`/images/stage-background.jpg?${CACHE}`}
            alt=""
            width={2000}
            height={1124}
            fetchPriority="high"
            decoding="async"
            className="stage-hero-bg-img"
          />
        </picture>
      </div>

      {/* Layer 2: cutout portrait — top ~19%, height ~58% like Monetise */}
      <div className="stage-hero-portrait">
        <picture>
          <source
            type="image/webp"
            srcSet={`/images/faisal-portrait.webp?${CACHE}`}
          />
          <img
            src={`/images/faisal-portrait.png?${CACHE}`}
            alt="Faisal BH standing on a neon stage"
            width={1591}
            height={1961}
            fetchPriority="high"
            decoding="async"
            className="stage-hero-portrait-img"
          />
        </picture>
      </div>

      {/* Layer 3: Monetise gradient — clear until 47%, solid black by 79% */}
      <div className="stage-hero-overlay" aria-hidden />

      {/* Layer 4: copy lives only in the black floor (from ~72%) */}
      <div className="stage-hero-content">
        <p className="stage-hero-partner">
          BUSINESS CONSULTANT | GROWTH ARCHITECT
        </p>

        <h1 className="stage-hero-title">
          Helping business owners scale by building their growth systems
        </h1>

        <p className="stage-hero-sub">
          Clear systems for traffic, conversion, and retention — without the
          fluff.
        </p>

        <OptInButton className="stage-hero-cta">
          Get your growth roadmap
        </OptInButton>
      </div>
    </section>
  );
}
