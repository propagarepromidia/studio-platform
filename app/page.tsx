import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { AboutSection } from "@/components/landing/AboutSection";
import { StudioSection } from "@/components/landing/StudioSection";
import { EquipmentSection } from "@/components/landing/EquipmentSection";
import { BenefitsSection } from "@/components/landing/BenefitsSection";
import { CasesSection } from "@/components/landing/CasesSection";
import { GallerySection } from "@/components/landing/GallerySection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { FAQSection } from "@/components/landing/FAQSection";
import { CTASection } from "@/components/landing/CTASection";
import { FooterSection } from "@/components/landing/FooterSection";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-studio-dark overflow-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <StudioSection />
      <EquipmentSection />
      <BenefitsSection />
      <CasesSection />
      <GallerySection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <FooterSection />
    </main>
  );
}
