"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { EASE_OUT_EXPO } from "@/lib/motion";
import testimonialsData from "@/data/testimonials.json";
import { type TestimonialsData } from "@/types";

const data = testimonialsData as TestimonialsData;

// Split into three rows
const row1 = data.testimonials.slice(0, 4);
const row2 = data.testimonials.slice(4, 8);
const row3 = data.testimonials.slice(8);

export function TestimonialsSection() {
  const { ref: headerRef, isInView: headerInView } = useScrollAnimation();

  return (
    <section
      className="py-24 sm:py-32 border-t border-white/5 overflow-hidden relative"
      aria-labelledby="testimonials-heading"
    >
      {/* Background Glow */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 50%, rgba(220,100,50,0.1) 0%, transparent 60%)",
          filter: "blur(60px)"
        }}
      />

      {/* Header */}
      <motion.div
        ref={headerRef as React.RefObject<HTMLDivElement>}
        className="px-5 sm:px-8 max-w-[1280px] mx-auto mb-16 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-[540px]">
            <h2
              id="testimonials-heading"
              className="text-[clamp(2.5rem,5vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-white"
            >
              <span className="font-serif italic font-medium">Trusted by </span>2k+ customers<br/>
              <span className="font-serif italic font-medium">around </span>the globe
            </h2>
            <p className="mt-6 text-[15px] sm:text-[17px] text-text-muted leading-relaxed max-w-[400px]">
              {data.description}
            </p>
          </div>
          <Link
            href={data.cta.href}
            id="testimonials-cta"
            className="flex-shrink-0 self-start sm:self-end inline-flex items-center gap-2 px-6 py-4 text-[14px] font-semibold text-white border border-white/10 rounded-xl hover:bg-white/[0.05] hover:border-white/20 transition-all duration-200"
          >
            {data.cta.label}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </motion.div>

      {/* Marquee rows */}
      <div className="flex flex-col gap-4 relative z-10">
        {/* Row 1 — scrolls left */}
        <div className="overflow-hidden" role="region" aria-label="Customer testimonials, first row">
          <div className="flex gap-4 marquee-track" style={{ paddingLeft: "1rem", paddingRight: "1rem" }}>
            {[...row1, ...row1, ...row1].map((t, i) => (
              <TestimonialCard key={`r1-${t.id}-${i}`} testimonial={t} />
            ))}
          </div>
        </div>

        {/* Row 2 — scrolls right (reverse) */}
        <div className="overflow-hidden" role="region" aria-label="Customer testimonials, second row">
          <div className="flex gap-4 marquee-track-reverse" style={{ paddingLeft: "1rem", paddingRight: "1rem" }}>
            {[...row2, ...row2, ...row2].map((t, i) => (
              <TestimonialCard key={`r2-${t.id}-${i}`} testimonial={t} />
            ))}
          </div>
        </div>

        {/* Row 3 — scrolls left */}
        <div className="overflow-hidden" role="region" aria-label="Customer testimonials, third row">
          <div className="flex gap-4 marquee-track" style={{ paddingLeft: "1rem", paddingRight: "1rem" }}>
            {[...row3, ...row3, ...row3].map((t, i) => (
              <TestimonialCard key={`r3-${t.id}-${i}`} testimonial={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
