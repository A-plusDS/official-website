import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  HeroSection,
  PerspectiveSection,
  WhatWeDoSection,
  SelectedWorkSection,
  AboutOtherkindSection,
  FinalCtaSection,
} from "@/components/home/HomepageSections";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-soft text-pine">
      <Header />
      <main id="main" className="flex-1">
        <HeroSection />
        <PerspectiveSection />
        <WhatWeDoSection />
        <SelectedWorkSection />
        <AboutOtherkindSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
