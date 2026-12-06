import Link from "next/link";

const CACHE = "v1";

const CARDS = [
  {
    eyebrow: "Diagnose the leaks.",
    title: "1:1 Growth Consultation",
    description:
      "A focused 60-minute session to find where money is stuck — ads, offer, page, and follow-up — then leave with a clear Leak Map and Top 3 Fixes.",
    href: "/consultation",
    cta: "Book a session",
    cover: {
      webp: `/images/consult-cover.webp?${CACHE}`,
      jpg: `/images/consult-cover.jpg?${CACHE}`,
      alt: "Book 1:1 Growth Consultation with Faisal Bin Hossain",
      width: 1400,
      height: 787,
    },
  },
  {
    eyebrow: "Fix the constraint.",
    title: "Growth High Level",
    description:
      "A 90-day hands-on program. I help rebuild the offer, systems, and automation myself — with weekly check-ins until the bottleneck breaks.",
    href: "/growth-high-level",
    cta: "Explore the program",
    cover: {
      webp: `/images/ghl-cover.webp?${CACHE}`,
      jpg: `/images/ghl-cover.jpg?${CACHE}`,
      alt: "Growth High Level 90-day program with Faisal Bin Hossain",
      width: 1400,
      height: 787,
    },
  },
] as const;

export function ConsultancySection() {
  return (
    <section
      id="work"
      className="home-consult"
      aria-labelledby="consult-heading"
    >
      <div className="home-consult-shell">
        <header className="home-consult-header">
          <div className="home-consult-header-copy">
            <p className="home-consult-label">Faisal&apos;s consultancy</p>
            <h2 id="consult-heading" className="home-consult-heading">
              Ways to work together.
            </h2>
            <p className="home-consult-sub">
              Diagnose. Implement.
              <br />
              Two clear paths — pick the depth that fits.
            </p>
          </div>

          <Link href="/consultation" className="home-consult-header-link">
            Start with a session <span aria-hidden>↗</span>
          </Link>
        </header>

        <div className="home-consult-grid">
          {CARDS.map((card) => (
            <article key={card.href} className="home-consult-card">
              <Link
                href={card.href}
                className="home-consult-card-media"
                aria-label={card.title}
              >
                <picture>
                  <source type="image/webp" srcSet={card.cover.webp} />
                  <img
                    src={card.cover.jpg}
                    alt={card.cover.alt}
                    width={card.cover.width}
                    height={card.cover.height}
                    decoding="async"
                    loading="lazy"
                    className="home-consult-card-cover"
                  />
                </picture>
              </Link>

              <div className="home-consult-card-body">
                <p className="home-consult-card-eyebrow">{card.eyebrow}</p>
                <h3 className="home-consult-card-title">{card.title}</h3>
                <p className="home-consult-card-desc">{card.description}</p>
                <Link href={card.href} className="home-consult-card-link">
                  {card.cta} <span aria-hidden>↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
