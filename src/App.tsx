/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { AchievementsSection } from './components/AchievementsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CvModal } from './components/CvModal';

function PortfolioShell() {
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const { isRtl } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9] text-slate-900 font-sans">
      {/* Main Website Content (Hidden during A4 CV Print) */}
      <div className="no-print flex-1 flex flex-col" dir={isRtl ? 'rtl' : 'ltr'}>
        <Navbar onOpenCvModal={() => setIsCvModalOpen(true)} />

        <main className="flex-1">
          {/* 1. Homepage / Hero */}
          <Hero onOpenCvModal={() => setIsCvModalOpen(true)} />

          {/* 2. About Me */}
          <AboutSection />

          {/* 3. Skills */}
          <SkillsSection />

          {/* 4. My Projects */}
          <ProjectsSection />

          {/* 5. Experience & Education */}
          <ExperienceSection onOpenCvModal={() => setIsCvModalOpen(true)} />

          {/* 6. Achievements & Certificates */}
          <AchievementsSection />

          {/* 7. Testimonials */}
          <TestimonialsSection />

          {/* 8. Contact Me */}
          <ContactSection />
        </main>

        <Footer onOpenCvModal={() => setIsCvModalOpen(true)} />
      </div>

      {/* Printable A4 CV & Official PDF Modal */}
      <CvModal
        isOpen={isCvModalOpen}
        onClose={() => setIsCvModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}
