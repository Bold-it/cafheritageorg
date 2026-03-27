import PublicLayout from "@/components/PublicLayout";
import HeroCarousel from "@/components/HeroCarousel";
import StatsSection from "@/components/StatsSection";
import ProgramCards from "@/components/ProgramCards";
import Newsletter from "@/components/Newsletter";
import ContactSection from "@/components/ContactSection";
import CTASection from "@/components/CTASection";

const Index = () => (
  <PublicLayout>
    <HeroCarousel />
    <StatsSection />
    <ProgramCards />
    <CTASection />
    <Newsletter />
    <ContactSection />
  </PublicLayout>
);

export default Index;
