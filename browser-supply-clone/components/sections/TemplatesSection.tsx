"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { TemplateCard } from "@/components/ui/TemplateCard";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { EASE_OUT_EXPO } from "@/lib/motion";
import templatesData from "@/data/templates.json";
import { type TemplatesData } from "@/types";

const data = templatesData as TemplatesData;

/* Show first 6 templates in 3x2 grid */
const displayTemplates = data.templates.slice(0, 6);

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT_EXPO },
  },
};


export function TemplatesSection() {
  const { ref: hRef, isInView: hInView } = useScrollAnimation();
  const { ref: gRef, isInView: gInView } = useScrollAnimation({ threshold: 0.03 });

  return (
    <section
      id="templates"
      className="border-t border-border py-20 sm:py-28 px-5 sm:px-8"
      aria-labelledby="templates-heading"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <motion.div
          ref={hRef as React.RefObject<HTMLDivElement>}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
          initial={{ opacity: 0, y: 18 }}
          animate={hInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        >
          <div className="max-w-[480px]">
            <h2
              id="templates-heading"
              className="text-[clamp(2.25rem,4vw,2.75rem)] font-semibold tracking-[-0.02em] leading-[1.1] text-white"
            >
              <span className="font-serif italic font-medium">Premium templates</span><br/>built to drive results
            </h2>
            <p className="mt-4 text-[15px] sm:text-[17px] text-[#ababab] leading-relaxed">
              {data.description}
            </p>
          </div>

          <Link
            href={data.viewAllHref}
            id="templates-view-all"
            className="shrink-0 self-start sm:self-end inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 text-[14px] font-semibold text-black transition-all duration-200 hover:bg-white/90 active:scale-[0.98]"
          >
            {data.viewAllLabel}
          </Link>
        </motion.div>

        {/* 3-column grid */}
        <motion.div
          ref={gRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={gInView ? "visible" : "hidden"}
        >
          {displayTemplates.map((template) => (
            <motion.div key={template.id} variants={itemVariants}>
              <TemplateCard template={template} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
