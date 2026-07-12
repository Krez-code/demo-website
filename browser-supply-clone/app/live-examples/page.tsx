import { PageHero } from "@/components/ui/PageHero";
import { LiveExampleCard } from "@/components/ui/LiveExampleCard";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import Link from "next/link";
import Image from "next/image";

// Placeholder data since we don't have a live-examples.json yet
// We duplicate them to show a 3x7 grid (21 items) as described by the subagent.
const placeholderExamples = Array.from({ length: 21 }).map((_, i) => ({
  id: `example-${i}`,
  imageSrc: "https://images.unsplash.com/photo-1481481600465-9d8d08c6a05f?w=800&q=80",
  customerName: `Customer Website ${i + 1}`,
  templateUsed: ["MERAAS", "SUPPLY", "NEXUS", "ZENITH"][i % 4],
}));

export default function LiveExamplesPage() {
  return (
    <div className="pb-20">
      <PageHero
        badge="LIVE EXAMPLES"
        title="Real sites built from a template"
        subtitle="A showcase of real customer websites, live right now, built using my Framer website templates."
      />

      {/* Grid of 21 live examples (3 columns x 7 rows) */}
      <section className="px-5 sm:px-8 max-w-[1280px] mx-auto mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {placeholderExamples.map((example) => (
            <LiveExampleCard key={example.id} {...example} />
          ))}
        </div>
      </section>

      {/* Process Section - reused from homepage */}
      <ProcessSection />

      {/* Customer Success Section (Single Card specific to live-examples) */}
      <section className="py-20 border-t border-border px-5 sm:px-8 bg-white/[0.02]">
        <div className="max-w-[1280px] mx-auto flex flex-col items-center">
          <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
            <div className="w-full md:w-1/2 relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80"
                alt="Matt's website"
                fill
                className="object-cover"
              />
            </div>
            <div className="w-full md:w-1/2 flex flex-col gap-6">
              <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
                Matt launched his new website in only 1 hour
              </h2>
              <p className="text-[15px] text-text-muted leading-relaxed">
                By starting with a premium Framer template, Matt was able to skip the design phase entirely and focus on his content. The result is a stunning, high-converting website launched in record time.
              </p>
              <Link
                href="/templates"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black text-sm font-semibold hover:bg-white/90 transition-colors w-max"
              >
                View template Matt used
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Masonry Grid */}
      <TestimonialsSection />
    </div>
  );
}
