"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { EASE_OUT_EXPO } from "@/lib/motion";

export function ContactSection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section className="py-20 sm:py-28 border-t border-border px-5 sm:px-8 bg-white/[0.02]">
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        <motion.div
          ref={ref as React.RefObject<HTMLDivElement>}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="w-full flex flex-col items-center text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-wider text-white mb-6">
            Contact
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-tight mb-4">
            Still unsure? Message me below
          </h2>
          <p className="text-[15px] text-text-muted leading-relaxed max-w-lg mx-auto">
            Send me a message and I&apos;ll get back to you within 48 hours. Please provide as much detail as possible below.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.1 }}
          className="w-full flex flex-col gap-6"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="firstName" className="text-[11px] font-bold text-text-muted uppercase tracking-wider">
                First Name*
              </label>
              <input
                type="text"
                id="firstName"
                placeholder="Bruce"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-[15px] text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="lastName" className="text-[11px] font-bold text-text-muted uppercase tracking-wider">
                Last Name*
              </label>
              <input
                type="text"
                id="lastName"
                placeholder="Wayne"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-[15px] text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors"
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-[11px] font-bold text-text-muted uppercase tracking-wider">
              Email*
            </label>
            <input
              type="email"
              id="email"
              placeholder="bruce@wayneenterprise.com"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-[15px] text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="template" className="text-[11px] font-bold text-text-muted uppercase tracking-wider">
              Which template are you using?*
            </label>
            <div className="relative">
              <select
                id="template"
                className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-[15px] text-white focus:outline-none focus:border-white/30 transition-colors"
                required
                defaultValue=""
              >
                <option value="" disabled className="text-black">Select...</option>
                <option value="meraas" className="text-black">Meraas</option>
                <option value="supply" className="text-black">Supply</option>
                <option value="nexus" className="text-black">Nexus</option>
                <option value="zenith" className="text-black">Zenith</option>
                <option value="other" className="text-black">Other / Not a customer yet</option>
              </select>
              <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/50"><path d="m6 9 6 6 6-6"/></svg>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-[11px] font-bold text-text-muted uppercase tracking-wider">
              Provide a detailed explanation of your problem/question*
            </label>
            <textarea
              id="message"
              placeholder="Gotham needs me..."
              rows={5}
              className="w-full resize-y min-h-[120px] bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-[15px] text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-white text-black font-semibold rounded-xl px-4 py-4 mt-2 text-[15px] hover:bg-white/90 transition-colors"
          >
            Send message
          </button>
        </motion.form>
      </div>
    </section>
  );
}
