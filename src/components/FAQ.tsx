"use client";

import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";

const faqs = [
  {
    question: "What image formats are supported?",
    answer:
      "GridSnap supports JPG, PNG, and WebP files. There is no file size limit since everything is processed locally in your browser.",
  },
  {
    question: "Does my image get uploaded to a server?",
    answer:
      "No. All processing happens directly in your browser using client-side JavaScript. Your images never leave your device.",
  },
  {
    question: "Which grid sizes are available?",
    answer:
      "You can split images into 3x1 (horizontal panorama strip), 2x2 (four tiles), 3x3 (nine tiles for a full profile grid), and 3x4 (twelve tiles for extended grids).",
  },
  {
    question: "How do I know which tile to post first?",
    answer:
      "Every tile in the downloaded ZIP is numbered in posting order. Start with the highest number and work down to tile 1. This ensures the final grid looks correct on your profile.",
  },
  {
    question: "Is GridSnap free to use?",
    answer:
      "Yes. GridSnap is completely free with no account required. There are no watermarks, no usage limits, and no hidden fees.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="w-full bg-surface/50">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-text-primary md:text-4xl">
            Common questions
          </h2>
          <p className="mb-12 text-base leading-relaxed text-text-secondary">
            Quick answers to the things people ask most.
          </p>

          <div className="flex flex-col divide-y divide-border-subtle">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-medium text-text-primary">
                      {faq.question}
                    </span>
                    <CaretDown
                      size={16}
                      weight="bold"
                      className={`shrink-0 text-text-muted transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-text-secondary">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
