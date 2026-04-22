"use client";

import { useState } from "react";
import { clsx } from "clsx";
import type { FAQ } from "@/data/faqs";

interface FAQSectionProps {
  faqs: FAQ[];
  title?: string;
  background?: "white" | "slate";
  id?: string;
}

export function FAQSection({
  faqs,
  title = "Preguntas frecuentes",
  background = "slate",
  id,
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const bgClasses = {
    white: "bg-white",
    slate: "bg-slate-50",
  };

  return (
    <section id={id} className={`py-20 ${bgClasses[background]}`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-navy-600 text-center mb-12">
          {title}
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-card"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-slate-50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
                aria-expanded={openIndex === index}
              >
                <span className="font-semibold text-navy-700 text-sm md:text-base leading-snug pr-2">
                  {faq.question}
                </span>
                <svg
                  className={clsx(
                    "w-5 h-5 flex-shrink-0 text-navy-400 transition-transform duration-200",
                    openIndex === index && "rotate-180"
                  )}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div
                className={clsx(
                  "overflow-hidden transition-all duration-300",
                  openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed border-t border-slate-100">
                  <p className="pt-4">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
