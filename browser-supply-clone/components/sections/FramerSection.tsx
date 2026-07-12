"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { EASE_OUT_EXPO } from "@/lib/motion";

export function FramerSection() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section className="py-24 sm:py-32 px-5 sm:px-8 bg-black">
      <div className="max-w-[1280px] mx-auto border border-white/10 rounded-[24px] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          
          {/* Left: Premium Animated Video */}
          <div className="relative h-[400px] lg:h-[600px] bg-[#0a0a0a] border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden flex items-center justify-center">
             <div className="absolute inset-0 bg-gradient-to-tr from-[#2a0845] to-[#6441A5] opacity-20 z-0" />
             <video
               autoPlay
               loop
               muted
               playsInline
               className="relative z-10 w-full h-full object-cover scale-[1.4] opacity-90 transition-transform duration-700 hover:scale-[1.5]"
               src="https://framerusercontent.com/assets/giZNSxxsU70FwAyC41BzhRuSKU.mp4"
             />
             <div className="absolute inset-0 bg-black/10 z-20 pointer-events-none" />
             {/* Vignette for cinematic look */}
             <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_50%,_rgba(0,0,0,0.6)_100%)] z-30 pointer-events-none" />
          </div>

          {/* Right: Content */}
          <motion.div 
            ref={ref as React.RefObject<HTMLDivElement>}
            className="flex flex-col justify-center p-8 sm:p-16 lg:p-20 bg-[#000000]"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          >
            <div className="mb-6">
              <span className="inline-block px-3 py-1 bg-white/[0.08] text-white/60 text-[10px] font-bold tracking-widest uppercase rounded-md border border-white/10">
                FRAMER
              </span>
            </div>
            
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-serif leading-[1.1] tracking-[-0.02em] text-white mb-6">
              Powered by a <em className="font-serif italic font-medium">simple</em> &<br/>
              <em className="font-serif italic font-medium">flexible</em> website <em className="font-serif italic font-medium">builder</em>
            </h2>
            
            <p className="text-text-muted text-[15px] sm:text-[17px] leading-relaxed mb-10 max-w-[400px]">
              Packed with speed and powerful tools to help your site stand out. Design, personalize, and launch. All in one place with Framer.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/templates"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-white text-black text-[14px] font-semibold rounded-xl hover:bg-white/90 transition-colors"
              >
                Browse templates
              </Link>
              <a
                href="https://framer.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-white/10 text-white text-[14px] font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/5"
              >
                Explore Framer
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
