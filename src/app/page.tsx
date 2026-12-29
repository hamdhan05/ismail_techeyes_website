"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { BrandMarquee } from "@/components/BrandMarquee";
import { ServicesGrid } from "@/components/ServicesGrid";
import { TechComparison } from "@/components/TechComparison";
import { CostEstimator } from "@/components/CostEstimator";
import { IndustriesSection } from "@/components/IndustriesSection";
import { AmcAndProcess } from "@/components/AmcAndProcess";
import { CoverageAndContact } from "@/components/CoverageAndContact";
import { FloatingActions } from "@/components/FloatingActions";
import { SiteSurveyModal } from "@/components/SiteSurveyModal";

export default function HomePage() {
  const [surveyOpen, setSurveyOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("CCTV Camera Installation");

  const handleOpenSurvey = (serviceTitle = "CCTV Camera Installation") => {
    setSelectedService(serviceTitle);
    setSurveyOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#f8fbff] text-[#070c18]">
      <Navbar onOpenSurvey={() => handleOpenSurvey()} />

      <main>
        <HeroSection onOpenSurvey={() => handleOpenSurvey()} />
        <BrandMarquee />
        <ServicesGrid onSelectService={(title) => handleOpenSurvey(title)} />
        <TechComparison />
        <CostEstimator />
        <IndustriesSection onBookSector={(sector) => handleOpenSurvey(sector)} />
        <AmcAndProcess />
        <CoverageAndContact />
      </main>

      <FloatingActions />

      {surveyOpen && (
        <SiteSurveyModal
          key={selectedService}
          open={surveyOpen}
          onClose={() => setSurveyOpen(false)}
          defaultService={selectedService}
        />
      )}
    </div>
  );
}
