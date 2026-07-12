"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  heading: string;
  subheading?: string;
  faqs: FAQItem[];
  button?: {
    label: string;
    href: string;
  };
}

export function FAQSection({ heading, subheading, faqs, button }: FAQSectionProps) {
  const { ref, isInView } = useScrollAnimation();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 sm:py-28 border-t border-border" aria-labelledby="faq-heading">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <motion.div
          ref={ref as React.RefObject<HTMLDivElement>}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          className="flex flex-col md:flex-row gap-12"
        >
          {/* Header Area */}
          <div className="md:w-1/3 flex flex-col gap-4">
            <h2 id="faq-heading" className="text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
              {heading}
            </h2>
            {subheading && <p className="text-[15px] text-text-muted leading-relaxed">{subheading}</p>}
            {button && (
              <a
                href={button.href}
                className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black text-sm font-semibold hover:bg-white/90 transition-colors w-max"
              >
                {button.label}
              </a>
            )}
          </div>

          {/* FAQ Accordion */}
          <div className="md:w-2/3 flex flex-col">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={index} className="border-b border-border">
                  <button
                    onClick={() => toggle(index)}
                    className="w-full py-6 flex items-center justify-between text-left group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[17px] font-medium text-white group-hover:text-white/80 transition-colors">
                      {faq.question}
                    </span>
                    <span className="ml-4 flex-shrink-0 text-text-muted group-hover:text-white transition-colors">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={cn("transition-transform duration-300", isOpen ? "rotate-45" : "rotate-0")}>
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-[15px] text-text-muted leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
