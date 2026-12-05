"use client";

import { useState } from "react";
import { Preloader } from "@/components/layout/Preloader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  const [isIntroComplete, setIsIntroComplete] = useState(false);

  return (
    <>
      <Preloader onComplete={() => setIsIntroComplete(true)} />
      <Navbar />

      <main className="bg-obsidian text-ink-primary">
        <HeroSection isReady={isIntroComplete} />
        <AboutSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <PackagesSection />
        <PortfolioSection />
        <TeamSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}