import { PageHero } from "@/components/ui/PageHero";
import { TemplateCard } from "@/components/ui/TemplateCard";
import { FAQSection } from "@/components/sections/FAQSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { QuizSection } from "@/components/sections/QuizSection";
import templatesData from "@/data/templates.json";
import { type TemplatesData } from "@/types";

const data = templatesData as TemplatesData;

function FramerIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 0h16v8h-8zm0 8h8l8 8H4zm0 8h8v8z" />
    </svg>
  );
}

// The reference site has 21 templates. We'll duplicate our 8 templates to mimic this.
const displayTemplates = [...data.templates, ...data.templates, ...data.templates.slice(0, 5)];

const faqs = [
  { question: "What do I need to get started?", answer: "All you need is a free Framer account and a browser. No coding experience required." },
  { question: "What's included with my purchase?", answer: "You get the complete Framer template, lifetime updates, and access to priority email support." },
  { question: "Is this beginner-friendly?", answer: "Absolutely. The templates are designed to be intuitive and come with step-by-step video tutorials." },
  { question: "How do I start using the template?", answer: "After purchase, you'll receive a remix link that copies the template directly into your Framer workspace." },
  { question: "Do I get updates or support after purchase?", answer: "Yes, you receive lifetime updates and priority support for any issues." },
  { question: "Can I use the same template for multiple websites?", answer: "Single template purchases are for one project. The bundle allows for unlimited projects." },
  { question: "Do you offer refunds?", answer: "Due to the digital nature of the products, all sales are final." }
];

export default function TemplatesPage() {
  return (
    <div className="pb-20">
      <PageHero
        badge={
          <>
            <FramerIcon />
            <span>Framer Templates</span>
          </>
        }
        title="Browse premium website templates"
        subtitle="View our collection of premium Framer templates and launch your website in hours, not months."
      />

      {/* Grid of templates (3 columns) */}
      <section className="px-5 sm:px-8 max-w-[1280px] mx-auto mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayTemplates.map((template, index) => (
            <TemplateCard key={`${template.id}-${index}`} template={template} />
          ))}
        </div>
      </section>

      {/* Stats Row */}
      <section className="border-y border-border py-12 mb-20 bg-white/[0.02]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center divide-y sm:divide-y-0 sm:divide-x divide-border">
            <div className="flex flex-col items-center justify-center gap-2 pt-4 sm:pt-0">
              <span className="text-4xl font-bold text-white tracking-tight">6+</span>
              <span className="text-sm text-text-muted">Years building sites</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-2 pt-8 sm:pt-0">
              <span className="text-4xl font-bold text-white tracking-tight">2,000+</span>
              <span className="text-sm text-text-muted">Templates sold</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-2 pt-8 sm:pt-0">
              <span className="text-4xl font-bold text-white tracking-tight">5/5</span>
              <span className="text-sm text-text-muted">Template rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Existing Sections */}
      <PricingSection />
      
      <QuizSection />

      {/* FAQ Section */}
      <FAQSection
        heading="Clearing all doubts & concerns"
        faqs={faqs}
      />
    </div>
  );
}
