"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { EASE_OUT_EXPO } from "@/lib/motion";

export function ProcessSection() {
  const { ref: hRef, isInView: hInView } = useScrollAnimation({ threshold: 0.1 });
  const { ref: cRef, isInView: cInView } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section
      id="process"
      className="py-24 sm:py-32 px-5 sm:px-8 bg-black border-t border-white/5"
      aria-labelledby="process-heading"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <motion.div
          ref={hRef as React.RefObject<HTMLDivElement>}
          className="flex flex-col items-center text-center mb-16 sm:mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={hInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
        >
          <h2
            id="process-heading"
            className="text-[clamp(2.5rem,5vw,4.5rem)] font-serif leading-[1.1] tracking-[-0.02em] text-white font-medium max-w-[800px] mb-6"
          >
            Go live <em className="font-serif italic font-medium">in</em> hours,<br/>
            not <em className="font-serif italic font-medium">months</em>
          </h2>
          <p className="text-[15px] sm:text-[17px] text-text-muted leading-relaxed max-w-[500px]">
            Three steps. That&apos;s all it takes to get your website online.<br/>
            Pick a template, add your content, and hit publish.
          </p>
        </motion.div>

        {/* 3 Columns Grid */}
        <motion.div 
          ref={cRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 border-t border-white/10"
          initial={{ opacity: 0, y: 30 }}
          animate={cInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: 0.1 }}
        >
          {/* Column 1 */}
          <div className="pt-10 md:pt-14 md:pr-10 lg:pr-14 flex flex-col h-[500px] sm:h-[600px]">
            <div className="mb-8">
              <span className="text-[11px] font-bold tracking-widest text-text-dim uppercase">
                STEP 1
              </span>
            </div>
            <h3 className="font-serif font-medium text-[28px] sm:text-[34px] text-white mb-4">
              Select a template
            </h3>
            <p className="text-text-muted text-[16px] leading-relaxed mb-10">
              Choose from the range of expert-crafted templates.
            </p>
            <div className="mt-auto relative h-[250px] sm:h-[300px] rounded-t-[20px] overflow-hidden border border-white/10 border-b-0 bg-[#111]">
              <Image 
                src="https://framerusercontent.com/images/DvSRHhkjWsh5jpXucEWWk5b6Qvs.png?width=3454&height=2168"
                alt="Select a template"
                fill
                className="object-cover object-top opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-30" />
            </div>
          </div>

          {/* Column 2 */}
          <div className="pt-10 md:pt-14 md:px-10 lg:px-14 flex flex-col h-[500px] sm:h-[600px]">
            <div className="mb-8">
              <span className="text-[11px] font-bold tracking-widest text-text-dim uppercase">
                STEP 2
              </span>
            </div>
            <h3 className="font-serif font-medium text-[28px] sm:text-[34px] text-white mb-4">
              Make it yours
            </h3>
            <p className="text-text-muted text-[16px] leading-relaxed mb-10">
              Change text, customize colors, and swap images with ease.
            </p>
            <div className="mt-auto relative h-[250px] sm:h-[300px] rounded-t-[20px] overflow-hidden border border-white/10 border-b-0 bg-[#111]">
              <Image 
                src="https://framerusercontent.com/images/DUlF2K2Uw9TEBNJEXl872DkeOs.png?width=3456&height=2168"
                alt="Make it yours"
                fill
                className="object-cover object-top opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-30" />
            </div>
          </div>

          {/* Column 3 */}
          <div className="pt-10 md:pt-14 md:pl-10 lg:pl-14 flex flex-col h-[500px] sm:h-[600px]">
            <div className="mb-8">
              <span className="text-[11px] font-bold tracking-widest text-text-dim uppercase">
                STEP 3
              </span>
            </div>
            <h3 className="font-serif font-medium text-[28px] sm:text-[34px] text-white mb-4">
              Go live instantly
            </h3>
            <p className="text-text-muted text-[16px] leading-relaxed mb-10">
              Launch your site in seconds with just one click. Fast, simple, and code-free.
            </p>
            <div className="mt-auto relative h-[250px] sm:h-[300px] rounded-t-[20px] overflow-hidden border border-white/10 border-b-0 bg-[#111]">
              <Image 
                src="https://framerusercontent.com/images/fUQEGcE8mHItmliwyV59BT7zhzc.png?width=3456&height=2168"
                alt="Go live instantly"
                fill
                className="object-cover object-top opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-50" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
