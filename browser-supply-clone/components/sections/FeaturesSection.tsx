"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { EASE_OUT_EXPO } from "@/lib/motion";

export function FeaturesSection() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section
      id="features"
      className="py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
      aria-labelledby="features-heading"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <motion.div
          ref={ref as React.RefObject<HTMLDivElement>}
          className="flex flex-col items-center text-center mb-16 sm:mb-24"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        >
          <span className="inline-flex w-fit items-center rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/50 mb-6">
            BENEFITS
          </span>
          <h2
            id="features-heading"
            className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.02em] text-white font-semibold max-w-[800px]"
          >
            Professional website, live before the weekend
          </h2>
          <p className="mt-6 text-[15px] sm:text-[17px] text-text-muted max-w-[500px] leading-relaxed">
            Go live with a website that&apos;s premium just like your business. No code, no budget, just a few hours.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Column 1 */}
          <motion.div 
            className="col-span-1 flex flex-col bg-black border border-white/10 rounded-[24px] overflow-hidden p-8 sm:p-10 min-h-[480px]"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.1 }}
          >
            <h3 className="text-2xl font-semibold text-white mb-4 leading-tight">
              No coding or design experience required
            </h3>
            <p className="text-text-muted text-[15px] leading-relaxed mb-10">
              Easily make edits, customize colors, and swap content so you don&apos;t have to start from scratch.
            </p>
            <div className="mt-auto relative h-[250px] w-full rounded-t-[20px] overflow-hidden border border-white/10 border-b-0 bg-[#111]">
              <Image 
                src="https://framerusercontent.com/images/TokDxzj31tnZjhNato5Dt2DCM.png?width=3456&height=2168"
                alt="No coding required"
                fill
                className="object-cover object-top opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-30" />
            </div>
          </motion.div>

          {/* Column 2 */}
          <div className="col-span-1 flex flex-col gap-6">
            {/* Top Card */}
            <motion.div 
              className="flex-[1.2] bg-black border border-white/10 rounded-[24px] p-8 sm:p-10 flex flex-col justify-center relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.2 }}
            >
              <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-white/[0.03] to-transparent" />
              <div className="relative z-10 flex gap-2 mb-10">
                {/* Fake icons */}
                <div className="w-9 h-9 rounded-xl bg-[#5433FF] flex items-center justify-center text-[11px] font-bold text-white shadow-xl">S</div>
                <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-[11px] font-bold text-[#00457C] shadow-xl">P</div>
                <div className="w-9 h-9 rounded-xl bg-[#222222] border border-white/10 flex items-center justify-center text-[11px] font-bold text-white shadow-xl">C</div>
                <div className="w-9 h-9 rounded-xl bg-[#006AFF] flex items-center justify-center text-[11px] font-bold text-white shadow-xl">S</div>
                <div className="w-9 h-9 rounded-xl bg-[#FF90E8] flex items-center justify-center text-[11px] font-bold text-black shadow-xl">G</div>
              </div>
              <div className="relative z-10 flex items-center gap-2 mb-4">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#33d478" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                   <path d="M23 6l-9.5 9.5-5-5L1 18"/>
                   <path d="M17 6h6v6"/>
                </svg>
                <span className="text-[10px] font-bold text-[#33d478] tracking-widest uppercase">Convert more</span>
              </div>
              <h3 className="relative z-10 text-[22px] sm:text-[26px] font-semibold text-white leading-[1.2]">
                Designed to turn web visitors into customers.
              </h3>
            </motion.div>

            {/* Bottom Card */}
            <motion.div 
              className="flex-[0.8] bg-black border border-white/10 rounded-[24px] p-8 sm:p-10 flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.3 }}
            >
              <h3 className="text-[17px] font-medium text-white leading-[1.3] mb-6">
                Building a high-quality website shouldn&apos;t cost you a fortune.
              </h3>
              <div className="mt-auto flex flex-col gap-2.5">
                <div className="flex justify-between items-center bg-white/5 rounded-xl px-4 py-3.5 border border-white/5">
                  <span className="text-[10px] font-bold text-text-muted tracking-widest">WEB DESIGNER / AGENCY</span>
                  <span className="text-[13px] font-bold text-white/50 line-through">$5,000 - $20,000</span>
                </div>
                <div className="flex justify-between items-center bg-white/10 rounded-xl px-4 py-3.5 border border-white/10 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_3s_infinite]" />
                  <span className="text-[10px] font-bold text-white tracking-widest z-10">FRAMER TEMPLATE</span>
                  <span className="text-[13px] font-bold text-white z-10">STARTING AT $99</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Column 3 */}
          <motion.div 
            className="col-span-1 relative bg-black border border-white/10 rounded-[24px] overflow-hidden min-h-[480px]"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.4 }}
          >
             <video 
               src="https://framerusercontent.com/assets/jAEFGrxvDEsNVix8CRAWNtNslGc.mp4"
               autoPlay
               loop
               muted
               playsInline
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
             <div className="absolute bottom-0 inset-x-0 p-8 sm:p-10">
               <h3 className="text-2xl font-semibold text-white mb-4 leading-[1.2]">
                 Step-by-step video tutorials included
               </h3>
               <p className="text-text-muted text-[15px] leading-relaxed">
                 Each template comes with guided tutorials to help you from customization to launch.
               </p>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
