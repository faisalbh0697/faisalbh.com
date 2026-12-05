"use client";

import { useState } from "react";
import { consultationFaqs } from "@/lib/consultation";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0f0f0f]">
      {consultationFaqs.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : index)}
            >
              <span className="text-[15px] font-semibold text-white sm:text-base">
                {item.question}
              </span>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-sm text-ac-red transition ${
                  open ? "bg-ac-red text-white" : "bg-transparent"
                }`}
                aria-hidden
              >
                {open ? "−" : "+"}
              </span>
            </button>
            {open ? (
              <p className="px-5 pb-5 text-sm leading-relaxed text-white/65 sm:px-6">
                {item.answer}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
