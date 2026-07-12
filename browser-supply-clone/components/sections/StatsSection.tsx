"use client";

import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";

function StarFilledIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        fill={filled ? "#f59e0b" : "rgba(255,255,255,0.15)"}
      />
    </svg>
  );
}

export function StatsSection() {
  return (
    <section className="border-y border-white/[0.04] py-16 sm:py-20 mt-16 sm:mt-24">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.04] text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
        >
          {/* Years stat */}
          <div className="flex flex-col items-center justify-center gap-1.5 pt-4 sm:pt-0">
            <span className="text-[42px] sm:text-[48px] font-semibold text-white tracking-tight leading-none">6+</span>
            <span className="text-[15px] text-[#ababab] font-medium">Years building sites</span>
          </div>

          {/* Customers stat */}
          <div className="flex flex-col items-center justify-center gap-1.5 pt-8 sm:pt-0">
            <span className="text-[42px] sm:text-[48px] font-semibold text-white tracking-tight leading-none">2,000+</span>
            <span className="text-[15px] text-[#ababab] font-medium">Templates sold</span>
          </div>

          {/* Rating stat */}
          <div className="flex flex-col items-center justify-center gap-2 pt-8 sm:pt-0">
            <span className="flex gap-0.5 mb-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarFilledIcon key={i} filled={true} />
              ))}
            </span>
            <span className="text-[42px] sm:text-[48px] font-semibold text-white tracking-tight leading-none">5/5</span>
            <span className="text-[15px] text-[#ababab] font-medium">Template rating</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
