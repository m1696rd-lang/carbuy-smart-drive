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
import ScrollToTop from "@/components/ScrollToTop";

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
      <ScrollToTop />
    </div>
  );
};

export default Index;
