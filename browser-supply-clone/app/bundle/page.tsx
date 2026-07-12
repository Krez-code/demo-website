import { PageHero } from "@/components/ui/PageHero";
import { TemplateCard } from "@/components/ui/TemplateCard";
import { FAQSection } from "@/components/sections/FAQSection";
import templatesData from "@/data/templates.json";
import { type TemplatesData } from "@/types";

const data = templatesData as TemplatesData;

const displayTemplates = [...data.templates, ...data.templates, ...data.templates.slice(0, 5)];

const bundleFaqs = [
  { question: "What's included in the bundle?", answer: "You get immediate access to all current Framer templates, plus all future templates added to the collection." },
  { question: "Is this a one time payment or a subscription?", answer: "This is a strictly one-time payment. No recurring fees." },
  { question: "Can I use the templates on multiple websites?", answer: "Yes, the bundle includes a license to use the templates on unlimited personal and client projects." },
  { question: "I only need one template. Is the bundle still worth it?", answer: "If you plan on building more than 3 websites in the future, the bundle pays for itself." },
  { question: "Do I get updates or support after purchase?", answer: "Yes, you get lifetime updates and priority email support." },
  { question: "How do I access the templates after I buy?", answer: "You'll receive a secure download link containing the remix links for all templates." },
  { question: "Do you offer refunds?", answer: "Due to the digital nature of the bundle, all sales are final." }
];

export default function BundlePage() {
  return (
    <div className="pb-20">
      <PageHero
        badge="TEMPLATE BUNDLE"
        title="Get every current & future template"
        subtitle="Perfect for agencies and freelancers who need to deliver professional websites fast."
      >
        <div className="mt-8 flex flex-col items-center gap-6">
          <a
            href="#pricing"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:bg-white/90 transition-all hover:scale-105"
          >
            <span className="text-lg">Get the bundle</span>
            <div className="flex items-center gap-2">
              <span className="text-black/50 line-through text-sm">$1,881</span>
              <span>$399</span>
            </div>
          </a>
          
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              All current templates
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              All future templates
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              Use on unlimited sites
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              Priority support
            </div>
          </div>
        </div>
      </PageHero>

      {/* Grid of 24 items (21 templates + 3 future placeholders, 4 columns) */}
      <section className="px-5 sm:px-8 max-w-[1280px] mx-auto mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayTemplates.map((template, index) => (
            <TemplateCard key={`bundle-${template.id}-${index}`} template={template} />
          ))}
          
          {/* Future placeholders */}
          {[1, 2, 3].map((i) => (
            <div key={`future-${i}`} className="rounded-2xl border border-dashed border-white/20 bg-white/[0.02] flex flex-col items-center justify-center p-8 text-center aspect-[4/3] gap-3">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/40"><path d="M12 5v14M5 12h14"></path></svg>
              </div>
              <p className="text-sm font-medium text-white/50">And all future templates</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection
        heading="Everything you need to know"
        subheading="Frequently asked questions about the bundle"
        faqs={bundleFaqs}
        button={{ label: "Get the bundle ->", href: "#pricing" }}
      />
    </div>
  );
}
