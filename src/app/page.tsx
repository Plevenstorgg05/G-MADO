"use client";

import HeroSection from "@/components/sections/HeroSection";
import TrustSection from "@/components/sections/TrustSection";
import ServicesSection from "@/components/sections/ServicesSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import RoutesPreview from "@/components/sections/RoutesPreview";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import PricingPreview from "@/components/sections/PricingPreview";
import CTASection from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <ServicesSection />
      <HowItWorksSection />
      <RoutesPreview />
      <PricingPreview />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
