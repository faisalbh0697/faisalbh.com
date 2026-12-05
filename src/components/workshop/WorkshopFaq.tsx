"use client";

import { useState } from "react";
import { workshopFaqs } from "@/lib/workshop";

export function WorkshopFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-[860px]">
      {workshopFaqs.map((item, index) => {
        const open = openIndex === index;
        return (
          <div
            key={item.question}
            className="mb-2.5 rounded-[14px] border border-[#ece8dd] bg-white px-5 sm:px-6"
          >
            <button
              type="button"
              className="relative flex w-full items-center justify-between gap-4 py-4 pr-8 text-left sm:py-5"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : index)}
            >
              <span className="text-base font-semibold leading-[1.4] text-ws-ink sm:text-lg">
                {item.question}
              </span>
              <span
                className="absolute right-0 top-3.5 text-[26px] font-normal leading-none text-[#A87A1F] sm:top-4"
                aria-hidden
              >
                {open ? "−" : "+"}
              </span>
            </button>
            {open ? (
              <p className="pb-5 text-base leading-[1.65] text-ws-mute">
                {item.answer}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
