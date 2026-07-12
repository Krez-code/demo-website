import { HeroSection } from "@/components/sections/HeroSection";
import { TemplatesSection } from "@/components/sections/TemplatesSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { FramerSection } from "@/components/sections/FramerSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { MockupSection } from "@/components/sections/MockupSection";
import { StatsSection } from "@/components/sections/StatsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MockupSection />
      <StatsSection />
      <TemplatesSection />
      <FeaturesSection />
      <FramerSection />
      <ProcessSection />
      <PricingSection />
      <FounderSection />
      <TestimonialsSection />
    </>
  );
}
