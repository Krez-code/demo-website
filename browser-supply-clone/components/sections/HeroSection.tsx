"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import heroData from "@/data/hero.json";
import { type HeroData } from "@/types";

const hero = heroData as HeroData;

function FramerBadgeIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 0h16v8h-8zm0 8h8l8 8H4zm0 8h8v8z" />
    </svg>
  );
}


export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-center text-center overflow-hidden"
      style={{ minHeight: "100svh" }}
      aria-labelledby="hero-heading"
    >
      {/* ── Static Background Gradients ── */}
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        {/* Right side reddish glow */}
        <div className="absolute right-[-15%] top-0 w-[70%] h-[120%] bg-[#d95c41] opacity-[0.28] blur-[150px] mix-blend-screen rounded-[100%]" />
        
        {/* Top left bluish glow */}
        <div className="absolute left-[-15%] top-[-10%] w-[50%] h-[70%] bg-[#4f7ebd] opacity-[0.18] blur-[130px] mix-blend-screen rounded-[100%]" />
        
        {/* Center subtle white glow */}
        <div className="absolute left-[30%] top-0 w-[40%] h-[50%] bg-white opacity-[0.06] blur-[100px] mix-blend-screen rounded-[100%]" />
        
        {/* Bottom vignette */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/90 to-transparent" />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 flex flex-col items-center gap-6 px-5 w-full max-w-[1200px] mx-auto pt-20 pb-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
        >
          <span
            className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.06] px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-widest text-white/60 backdrop-blur-sm shadow-[0_2px_10px_rgba(0,0,0,0.2)]"
            role="text"
          >
            <FramerBadgeIcon />
            {hero.badge}
          </span>
        </motion.div>

        {/* H1 headline — Gambetta serif */}
        <motion.h1
          id="hero-heading"
          className="font-serif font-medium text-[clamp(3.5rem,8vw,110px)] leading-[1] tracking-[-0.02em] text-[#f5f5f5] text-center"
          initial={{ opacity: 0, filter: "blur(8px)", y: 26 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.75, ease: EASE_OUT_EXPO, delay: 0.08 }}
        >
          Website te<em className="italic">m</em>pla<em className="italic">t</em>es<br />
          d<em className="italic">e</em>si<em className="italic">g</em>n<em className="italic">e</em>d to co<em className="italic">n</em>v<em className="italic">ert</em>
        </motion.h1>

        {/* Description */}
        <motion.p
          className="text-[16px] sm:text-[18px] leading-[1.6] font-medium text-[#ababab] max-w-[500px] text-center"
          initial={{ opacity: 0, filter: "blur(8px)", y: 18 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO, delay: 0.18 }}
        >
          {hero.description}
        </motion.p>

        {/* CTA button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.28 }}
        >
          <Link
            href={hero.cta.href}
            id="hero-cta-browse"
            className="group inline-flex items-center justify-center rounded-[8px] bg-white px-[24px] py-[14px] text-[15px] font-semibold text-black hover:bg-white/90 transition-all duration-200 active:scale-[0.98]"
          >
            {hero.cta.label}
          </Link>
        </motion.div>


      </div>
    </section>
  );
}
