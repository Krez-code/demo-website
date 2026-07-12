"use client";

import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface PageHeroProps {
  badge: React.ReactNode;
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}

export function PageHero({ badge, title, subtitle, children }: PageHeroProps) {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-6 sm:px-8 max-w-4xl mx-auto text-center flex flex-col items-center">
      <motion.div
        ref={ref as React.RefObject<HTMLDivElement>}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
        className="flex flex-col items-center gap-6"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/50 backdrop-blur-sm">
          {badge}
        </div>
        
        <h1 className="font-serif font-medium text-[clamp(3rem,7vw,80px)] leading-[1] tracking-[-0.02em] text-white">
          {title}
        </h1>
        
        <p className="text-[16px] leading-[1.6] font-semibold text-[#ababab] max-w-[480px]">
          {subtitle}
        </p>

        {children}
      </motion.div>
    </section>
  );
}
