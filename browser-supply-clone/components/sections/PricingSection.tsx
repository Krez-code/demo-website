"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { EASE_OUT_EXPO } from "@/lib/motion";
import pricingData from "@/data/pricing.json";
import { type PricingData, type PricingPlan } from "@/types";

const data = pricingData as PricingData;

/* ── Icon set ── */
function LayersIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function RefreshIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M1 4v6h6M23 20v-6h-6" strokeLinecap="round" strokeLinejoin="round" /><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4-4.64 4.36A9 9 0 0 1 3.51 15" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function FramerIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 0h16v8h-8zm0 8h8l8 8H4zm0 8h8v8z" /></svg>;
}
function PlayIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="10" /><polygon points="10,8 16,12 10,16" fill="currentColor" stroke="none" /></svg>;
}
function GlobeIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function InfinityIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M12 12c-2-2.5-4-4-6-4a4 4 0 0 0 0 8c2 0 4-1.5 6-4zm0 0c2 2.5 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.5-6 4z" /></svg>;
}
function SupportIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  layers: <LayersIcon />,
  refresh: <RefreshIcon />,
  framer: <FramerIcon />,
  play: <PlayIcon />,
  globe: <GlobeIcon />,
  infinity: <InfinityIcon />,
  support: <SupportIcon />,
};

function PricingCard({ plan, index }: { plan: PricingPlan; index: number }) {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.06 });

  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="relative flex flex-col overflow-hidden bg-black min-h-[480px] lg:border-t lg:border-white/5"
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: index * 0.1 }}
    >
      {/* Featured gradient blur */}
      {plan.featured && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[-20%] h-[70%]"
          style={{
            background: "radial-gradient(ellipse at 50% 100%, rgba(220,100,50,0.5) 0%, rgba(180,60,80,0.3) 30%, transparent 70%)",
            filter: "blur(40px)"
          }}
        />
      )}

      <div className="relative z-10 flex flex-col h-full p-8 sm:p-12 lg:p-16">
        {/* Type label */}
        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-text-dim mb-4">
          {plan.type}
        </p>

        {/* Name row */}
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-[32px] sm:text-[38px] font-medium text-white tracking-tight leading-none flex-1">
            {plan.name}
          </h3>
          <div className="flex items-baseline gap-2 shrink-0">
            {plan.originalPrice && (
              <span className="text-[20px] text-text-dim line-through decoration-white/30 decoration-1">
                {plan.originalPrice}
              </span>
            )}
            <span className="text-[32px] sm:text-[38px] font-medium text-white tracking-tight leading-none">
              {plan.price}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-[15px] text-text-muted leading-relaxed mb-10 max-w-[320px]">
          {plan.description}
        </p>

        {/* Included label */}
        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-text-dim mb-5">
          Included:
        </p>

        {/* Feature list */}
        <ul className="flex flex-col gap-4 flex-1 mb-10" role="list">
          {plan.features.map((feature, i) => (
            <li key={i} className="flex items-center gap-3.5">
              <span className="shrink-0 w-6 h-6 flex items-center justify-center text-white/80">
                {ICON_MAP[feature.icon] ?? <LayersIcon />}
              </span>
              <span className="text-[14px] text-white font-medium tracking-tight">{feature.text}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          href={plan.cta.href}
          id={`pricing-cta-${plan.id}`}
          className={
            plan.featured
              ? "block w-full rounded-xl py-4 px-6 text-center text-[14px] font-semibold bg-white text-black hover:bg-white/90 transition-all duration-200 shadow-[0_4px_20px_rgba(255,255,255,0.1)] mt-auto relative z-20"
              : "block w-full rounded-xl py-4 px-6 text-center text-[14px] font-semibold border border-white/10 text-white hover:bg-white/[0.05] hover:border-white/20 transition-all duration-200 mt-auto relative z-20"
          }
        >
          {plan.cta.label}
        </Link>
      </div>
    </motion.div>
  );
}

export function PricingSection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section
      id="pricing"
      className="border-t border-white/5 py-24 sm:py-32"
      aria-labelledby="pricing-heading"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          ref={ref as React.RefObject<HTMLDivElement>}
          className="mb-20 flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        >
          <span className="inline-flex w-fit items-center rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/50 mb-6">
            {data.badge}
          </span>
          <h2
            id="pricing-heading"
            className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] tracking-[-0.02em] text-white max-w-[600px] mb-6"
          >
            Need <span className="font-serif italic font-medium">one template</span><br/>or all <span className="font-serif italic font-medium">of them?</span>
          </h2>
          <p className="text-[15px] sm:text-[17px] text-text-muted leading-relaxed max-w-[420px]">
            {data.description}
          </p>
        </motion.div>
      </div>

      {/* Cards grid */}
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/5 border-y border-white/5">
          {data.plans.map((plan, i) => (
            <PricingCard key={plan.id} plan={plan} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
