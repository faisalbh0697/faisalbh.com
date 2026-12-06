"use client";

import { useState } from "react";
import { homeFaqs } from "@/lib/site";

export function HomeFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="home-faq bg-white text-[#0a0a0a]"
      aria-labelledby="faq-heading"
    >
      <div className="home-faq-shell">
        <p className="home-faq-label">Questions:</p>
        <h2 id="faq-heading" className="home-faq-heading">
          Faisal BH: frequently asked questions
        </h2>

        <div className="home-faq-list">
          {homeFaqs.map((item, index) => {
            const open = openIndex === index;
            const panelId = `home-faq-panel-${index}`;
            const buttonId = `home-faq-button-${index}`;

            return (
              <div key={item.question} className="home-faq-item">
                <button
                  type="button"
                  id={buttonId}
                  className="home-faq-trigger"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  <span className="home-faq-question">{item.question}</span>
                  <span
                    className={`home-faq-icon ${open ? "is-open" : ""}`}
                    aria-hidden
                  >
                    {open ? "−" : "+"}
                  </span>
                </button>

                {open ? (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="home-faq-answer"
                  >
                    <p>{item.answer}</p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
