"use client";

import React from "react";
import { ToastProvider } from "./ToastProvider";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { SkillsSection } from "./SkillsSection";
import { ProjectsSection } from "./ProjectsSection";
import { DsaSection } from "./DsaSection";
import { AchievementsSection } from "./AchievementsSection";
import { EducationSection } from "./EducationSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";

export function PortfolioClient() {
  return (
    <ToastProvider>
      <div className="bg-architectural-grid min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <DsaSection />
          <AchievementsSection />
          <EducationSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </ToastProvider>
  );
}
