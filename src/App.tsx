/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AppsSection } from './components/AppsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CallToActionSection } from './components/CallToActionSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { OfflineIndicator } from './components/OfflineIndicator';

function PortfolioShell() {
  const { isRtl } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6EF] dark:bg-[#141614] text-[#252522] dark:text-[#F8F6EF] font-sans transition-colors duration-300">
      <LoadingScreen />

      {/* Main Website Content */}
      <div className="flex-1 flex flex-col" dir={isRtl ? 'rtl' : 'ltr'}>
        <Navbar />

        <main className="flex-1">
          {/* 1. Home / Hero */}
          <Hero />

          {/* 2. About Me */}
          <AboutSection />

          {/* 3. Education & Academic Timeline */}
          <ExperienceSection />

          {/* 4. Skills */}
          <SkillsSection />

          {/* 5. Projects */}
          <ProjectsSection />

          {/* 6. Interactive Accounting & Information Systems Apps */}
          <AppsSection />

          {/* 7. Certificates & Achievements */}
          <AchievementsSection />

          {/* 8. Recommendations / Testimonials */}
          <TestimonialsSection />

          {/* 9. Collaboration Call to Action */}
          <CallToActionSection />

          {/* 10. Contact */}
          <ContactSection />
        </main>

        <Footer />
      </div>
      <OfflineIndicator />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <PortfolioShell />
      </LanguageProvider>
    </ThemeProvider>
  );
}
