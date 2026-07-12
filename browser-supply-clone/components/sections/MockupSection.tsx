"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function MockupSection() {
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Scale up from 0.85 to 1 as it enters, and slightly scale down as it leaves
  const scale = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [0.85, 1, 1, 0.95]);
  // Opacity fades in and out
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  // Slight 3D rotation or vertical translation
  const y = useTransform(scrollYProgress, [0, 0.4], [100, 0]);

  return (
    <section ref={containerRef} className="relative px-5 sm:px-8 w-full max-w-[1440px] mx-auto mt-12 sm:mt-20 z-20" style={{ perspective: "1000px" }}>
      <motion.div
        style={{ scale, opacity, y }}
        className="w-full aspect-[16/9] rounded-2xl sm:rounded-[24px] border border-white/10 bg-[#0f0f0f] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)] relative origin-bottom"
      >
        {/* Fake UI header */}
        <div className="absolute top-0 inset-x-0 h-10 sm:h-12 bg-[#1c1c1c] border-b border-white/5 flex items-center px-4 gap-4 z-20">
          <div className="flex gap-1.5">
            <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-white/20" />
            <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-white/20" />
            <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-white/20" />
          </div>
          <div className="flex-1 text-center">
            <div className="inline-block bg-black/40 rounded px-4 py-1 sm:py-1.5 text-[10px] sm:text-[11px] text-white/40">
              Framer | reformr.website
            </div>
          </div>
          <div className="w-16" />
        </div>
        
        {/* Video content */}
        <div className="absolute top-10 sm:top-12 inset-0 bg-[#0a0a0a] flex items-center justify-center p-0 overflow-hidden z-10">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            src="https://framerusercontent.com/assets/UOBfe4Boy73eQInj7CPl91CALSQ.mp4"
          />
        </div>
      </motion.div>
    </section>
  );
}
