import { PageHero } from "@/components/ui/PageHero";
import { FAQSection } from "@/components/sections/FAQSection";
import { ContactSection } from "@/components/sections/ContactSection";

const supportFaqs = [
  { question: "What do I need to get started?", answer: "All you need is a free Framer account and a browser. No coding experience required." },
  { question: "What's included with my purchase?", answer: "You get the complete Framer template, lifetime updates, and access to priority email support." },
  { question: "Is this beginner-friendly?", answer: "Absolutely. The templates are designed to be intuitive and come with step-by-step video tutorials." },
  { question: "How do I start using the template?", answer: "After purchase, you'll receive a remix link that copies the template directly into your Framer workspace." },
  { question: "Do I get updates or support after purchase?", answer: "Yes, you receive lifetime updates and priority support for any issues." },
  { question: "Can I use the same template for multiple websites?", answer: "Single template purchases are for one project. The bundle allows for unlimited projects." },
  { question: "Do you offer refunds?", answer: "Due to the digital nature of the products, all sales are final." }
];

export default function SupportPage() {
  return (
    <div>
      <PageHero
        badge="SUPPORT"
        title="Here to help when you need"
        subtitle="Do you have any trouble or questions? Check out the FAQs below or scroll a little further to contact me directly"
      />

      <FAQSection
        heading="Clearing all doubts & concerns"
        faqs={supportFaqs}
      />

      <ContactSection />
    </div>
  );
}
