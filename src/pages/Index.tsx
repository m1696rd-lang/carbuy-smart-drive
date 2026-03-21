import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ValueProposition from "@/components/ValueProposition";
import VehiclesSection from "@/components/VehiclesSection";
import HowItWorks from "@/components/HowItWorks";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import TrustSection from "@/components/TrustSection";
import FinancingSection from "@/components/FinancingSection";
import PartnersSection from "@/components/PartnersSection";
import ContactSection from "@/components/ContactSection";
import FinalCTA from "@/components/FinalCTA";
import StickyWhatsApp from "@/components/StickyWhatsApp";
import ScrollToTop from "@/components/ScrollToTop";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ValueProposition />
      <VehiclesSection />
      <HowItWorks />
      <TestimonialsSection />
      <FAQSection />
      <TrustSection />
      <FinancingSection />
      <PartnersSection />
      <ContactSection />
      <FinalCTA />
      <StickyWhatsApp />
      <ScrollToTop />
    </div>
  );
};

export default Index;
