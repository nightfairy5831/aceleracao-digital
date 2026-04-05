import HeroSection from "@/components/sections/HeroSection";
import BenefitsSection from "@/components/sections/BenefitsSection";
import CurriculumSection from "@/components/sections/CurriculumSection";
import InstructorSection from "@/components/sections/InstructorSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import PricingSection from "@/components/sections/PricingSection";
import GuaranteeSection from "@/components/sections/GuaranteeSection";
import FaqSection from "@/components/sections/FaqSection";
import UrgencyCTASection from "@/components/sections/UrgencyCTASection";

export default function Home() {
  return (
    <div className="pt-16">
      <HeroSection />
      <BenefitsSection />
      <CurriculumSection />
      <InstructorSection />
      <TestimonialsSection />
      <PricingSection />
      <GuaranteeSection />
      <FaqSection />
      <UrgencyCTASection />
    </div>
  );
}
