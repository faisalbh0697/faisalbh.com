import Link from "next/link";
import { OptInButton } from "@/components/OptInProvider";

export function ClosingSection() {
  return (
    <section
      id="contact"
      className="home-close"
      aria-labelledby="close-heading"
    >
      <div className="home-close-shell">
        <p className="home-close-kicker">Keep building.</p>
        <h2 id="close-heading" className="home-close-heading">
          The next chapter
          <br />
          belongs to you.
        </h2>
        <p className="home-close-sub">
          Start with a clearer plan for your business.
        </p>

        <div className="home-close-actions">
          <OptInButton className="stage-hero-cta !mt-0">
            Get your growth roadmap
          </OptInButton>
          <Link href="/workshop" className="home-close-secondary">
            Explore workshops <span aria-hidden>↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
