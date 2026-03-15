import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ValueProposition from "@/components/ValueProposition";
import HowItWorks from "@/components/HowItWorks";
import TrustSection from "@/components/TrustSection";
import FinancingSection from "@/components/FinancingSection";
import PartnersSection from "@/components/PartnersSection";
import ContactSection from "@/components/ContactSection";
import FinalCTA from "@/components/FinalCTA";
import StickyWhatsApp from "@/components/StickyWhatsApp";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ValueProposition />
      <HowItWorks />
      <TrustSection />
      <FinancingSection />
      <PartnersSection />
      <ContactSection />
      <FinalCTA />
      <StickyWhatsApp />
    </div>
  );
};

export default Index;
