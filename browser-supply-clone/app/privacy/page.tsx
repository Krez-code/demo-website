import { PageHero } from "@/components/ui/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";

export default function PrivacyPage() {
  return (
    <div>
      <PageHero
        badge="PRIVACY"
        title="Privacy Policy"
        subtitle="Last updated: October 2026"
      />

      <section className="max-w-3xl mx-auto px-6 sm:px-8 pb-20 prose prose-invert prose-white">
        <div className="text-[15px] text-text-muted leading-relaxed space-y-6">
          <h3 className="text-xl font-semibold text-white mt-12 mb-4">1. Information we collect</h3>
          <p>
            When you purchase a template from Browser.supply, we collect your name and email address. This is processed securely via our payment provider (LemonSqueezy) to deliver your purchase and provide a receipt. We do not store your credit card information.
          </p>
          
          <h3 className="text-xl font-semibold text-white mt-12 mb-4">2. How we use your information</h3>
          <p>
            We use your email address exclusively to:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Send you the download links for the templates you purchased.</li>
            <li>Send you important updates regarding the templates (e.g., bug fixes or new features).</li>
            <li>Respond to your customer support inquiries.</li>
          </ul>

          <h3 className="text-xl font-semibold text-white mt-12 mb-4">3. Data sharing</h3>
          <p>
            We do not sell, trade, or rent your personal identification information to others. We use third-party services like LemonSqueezy for payment processing, which have their own strict privacy policies regarding how they handle your data.
          </p>

          <h3 className="text-xl font-semibold text-white mt-12 mb-4">4. Cookie Policy</h3>
          <p>
            Our website uses basic functional cookies to ensure you get the best experience on our website. We also use privacy-friendly analytics tools to understand how our website is being used, without tracking individual users across the web.
          </p>

          <h3 className="text-xl font-semibold text-white mt-12 mb-4">5. Your rights</h3>
          <p>
            You have the right to request access to the personal data we hold about you, or request that we delete it. If you wish to exercise these rights, please contact us using the form below.
          </p>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
