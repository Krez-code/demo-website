"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { EASE_OUT_EXPO } from "@/lib/motion";
import quizData from "@/data/quiz.json";
import { type QuizData } from "@/types";

const data = quizData as QuizData;

function ArrowRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export function QuizSection() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.1 });

  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="fixed bottom-6 right-6 z-50 w-full max-w-[360px] rounded-2xl bg-[#0f0f0f] border border-white/10 p-6 shadow-2xl flex flex-col gap-4"
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: 1 }}
    >
      <div className="flex justify-between items-start">
        <span className="inline-flex w-fit items-center rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white/50">
          {data.badge}
        </span>
        <button className="text-white/40 hover:text-white transition-colors">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
             <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div>
        <h3 className="font-serif font-medium text-[20px] leading-tight text-white mb-2">
          Not sure which template is right for you?
        </h3>
        <p className="text-[13px] text-text-muted leading-relaxed">
          {data.description}
        </p>
      </div>

      <Link
        href={data.cta.href}
        id="quiz-cta"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-[13px] font-semibold text-black shadow-[0_4px_20px_rgba(255,255,255,0.08)] transition-all duration-200 hover:bg-white/90 active:scale-[0.98] mt-2"
      >
        {data.cta.label}
        <ArrowRightIcon />
      </Link>
    </motion.div>
  );
}
