import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import WhySection from "@/components/WhySection";
import FeaturesSection from "@/components/FeaturesSection";
import TariffSection from "@/components/TariffSection";
import FinderSection from "@/components/FinderSection";
import PricingSection from "@/components/PricingSection";
import ProofSection from "@/components/ProofSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Ticker />
      <WhySection />
      <FeaturesSection />
      <TariffSection />
      <FinderSection />
      <PricingSection />
      <ProofSection />
      <CtaSection />
      <Footer />
    </>
  );
}
