"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { EASE_OUT_EXPO } from "@/lib/motion";
import founderData from "@/data/founder.json";
import { type FounderData } from "@/types";

const data = founderData as FounderData;

// Framer logo to use alongside the story
function FramerLogo() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 0h16v8h-8zm0 8h8l8 8H4zm0 8h8v8z" />
    </svg>
  );
}

export function FounderSection() {
  const { ref: leftRef, isInView: leftInView } = useScrollAnimation({ threshold: 0.05 });
  const { ref: rightRef, isInView: rightInView } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section
      className="border-t border-border overflow-hidden"
      aria-labelledby="founder-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[580px]">
          {/* Left — founder image */}
          <motion.div
            ref={leftRef as React.RefObject<HTMLDivElement>}
            className="relative min-h-[360px] lg:min-h-full overflow-hidden"
            initial={{ opacity: 0 }}
            animate={leftInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
          >
            <Image
              src="https://framerusercontent.com/images/84a619TPnpLVfRQawB1hy4ADHcM.jpeg?width=400&height=400"
              alt="Ramish Aziz — Founder of Browser.supply"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
              priority
            />
            {/* Gradient fade to right to merge with content */}
            <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-r from-transparent to-black hidden lg:block" />
            {/* Bottom gradient */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/70 to-transparent lg:hidden" />

            {/* Floating Framer badge over image */}
            <motion.div
              className="absolute bottom-6 left-6 hidden lg:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-black/70 border border-white/10 backdrop-blur-md"
              initial={{ opacity: 0, y: 12 }}
              animate={leftInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.4 }}
            >
              <FramerLogo />
              <span className="text-xs font-medium text-white/80">Framer Expert</span>
            </motion.div>
          </motion.div>

          {/* Right — content */}
          <motion.div
            ref={rightRef as React.RefObject<HTMLDivElement>}
            className="flex flex-col justify-center py-14 px-6 sm:px-10 lg:px-12 xl:px-14"
            initial={{ opacity: 0, x: 28 }}
            animate={rightInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, ease: EASE_OUT_EXPO, delay: 0.1 }}
          >
            {/* Founder badge */}
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-text-muted mb-5">
              {data.badge}
            </span>

            {/* Heading */}
            <h2
              id="founder-heading"
              className="font-serif text-4xl sm:text-5xl text-white leading-[1.05] tracking-tight"
            >
              {data.headline}
            </h2>
            <p className="font-serif text-4xl sm:text-5xl text-text-muted leading-[1.05] tracking-tight mb-7 italic">
              {data.subheadline}
            </p>

            {/* Story paragraphs */}
            <div className="space-y-3 mb-9">
              {data.story.map((paragraph, i) => (
                <motion.p
                  key={i}
                  className="text-[14px] sm:text-sm text-text-muted leading-relaxed"
                  initial={{ opacity: 0, y: 10 }}
                  animate={rightInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    ease: EASE_OUT_EXPO,
                    delay: 0.15 + i * 0.06,
                  }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Stats 2×2 grid */}
            <div className="grid grid-cols-2 border border-border rounded-2xl overflow-hidden mb-8">
              {data.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="flex flex-col gap-1.5 p-5 sm:p-6"
                  style={{
                    borderRight: i % 2 === 0 ? "1px solid #2b2b2b" : "none",
                    borderBottom: i < 2 ? "1px solid #2b2b2b" : "none",
                  }}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={rightInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{
                    duration: 0.5,
                    ease: EASE_OUT_EXPO,
                    delay: 0.35 + i * 0.07,
                  }}
                >
                  <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-none">
                    {stat.value}
                  </span>
                  <span className="text-xs text-text-muted leading-snug">{stat.label}</span>
                </motion.div>
              ))}
            </div>

            {data.cta && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={rightInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, ease: EASE_OUT_EXPO, delay: 0.5 }}
              >
                <Link
                  href={data.cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-2 w-full rounded-none bg-[#1c1c1c] px-6 py-4 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#2c2c2c]"
                >
                  {data.cta.label}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
