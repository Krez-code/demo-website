"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  animate?: boolean;
  delay?: number;
}

export function SectionWrapper({
  children,
  className,
  id,
  animate = true,
  delay = 0,
}: SectionWrapperProps) {
  const { ref, isInView } = useScrollAnimation<HTMLElement>();

  if (!animate) {
    return (
      <section id={id} className={cn("relative", className)}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      ref={ref as React.RefObject<HTMLElement>}
      id={id}
      className={cn("relative", className)}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </motion.section>
  );
}
