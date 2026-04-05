"use client";

import { useState } from "react";
import { ChevronDownIcon } from "./Icons";
import type { Faq } from "@/data/mockData";

interface FaqAccordionProps {
  faqs: Faq[];
}

export default function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {faqs.map((faq, index) => (
        <div key={index} className="border border-gray-200 rounded-lg">
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <span className="text-left font-medium text-gray-900">
              {faq.pergunta}
            </span>
            <ChevronDownIcon
              size={20}
              className={`text-primary-600 flex-shrink-0 transition-transform duration-300 ${
                openIndex === index ? "rotate-180" : ""
              }`}
            />
          </button>
          {openIndex === index && (
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-gray-700 text-sm leading-relaxed">
              {faq.resposta}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
