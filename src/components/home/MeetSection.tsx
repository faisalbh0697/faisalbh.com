import Link from "next/link";

const STATS = [
  {
    value: "2019",
    label: "The year he began building ecommerce growth systems for founders.",
  },
  {
    value: "3",
    label: "Core levers every brand needs: traffic, conversion, and retention.",
  },
  {
    value: "250K+",
    label: "Founders who have requested the free Ecommerce Growth Roadmap.",
  },
] as const;

export function MeetSection() {
  return (
    <section
      id="about"
      className="home-meet bg-white text-[#0a0a0a]"
      aria-labelledby="meet-heading"
    >
      <div className="home-meet-shell">
        <div className="home-meet-intro">
          <div className="home-meet-intro-left">
            <p className="home-meet-label">Meet Faisal:</p>
            <h2 id="meet-heading" className="home-meet-heading">
              From one store to systems that scale brands.
            </h2>
          </div>

          <div className="home-meet-intro-right">
            <p>
              Faisal BH is an ecommerce strategist and educator who helps online
              brands grow with clear operating systems — not random tactics
              stitched into a broken funnel.
            </p>
            <p className="mt-5">
              His work answers three questions every founder eventually faces:
              How do I get traffic? How do I convert it? How do I keep customers
              coming back?
            </p>
            <p className="mt-5">
              That&apos;s <strong>Traffic</strong>, <strong>Conversion</strong>,
              and <strong>Retention</strong>.
            </p>
            <p className="mt-8 home-meet-explore">
              Explore his{" "}
              <Link href="#faq" className="home-meet-link">
                FAQ
              </Link>
              , his{" "}
              <Link href="/workshop" className="home-meet-link">
                workshop
              </Link>
              , and the{" "}
              <Link href="/consultation" className="home-meet-link">
                resources
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="home-meet-stats" role="list">
          {STATS.map((stat) => (
            <div key={stat.value} className="home-meet-stat" role="listitem">
              <p className="home-meet-stat-value">{stat.value}</p>
              <p className="home-meet-stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
