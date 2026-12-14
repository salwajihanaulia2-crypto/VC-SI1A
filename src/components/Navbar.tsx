import React, { useState } from 'react';
import { Mail, Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { PWAInstallButton } from './PWAInstallButton';
import { SavePortfolioButton } from './SavePortfolioButton';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.education, href: '#education' },
    { label: t.nav.skills, href: '#skills' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.apps, href: '#apps' },
    { label: t.nav.certificates, href: '#certificates' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F8F6EF]/92 dark:bg-[#141614]/92 backdrop-blur-md border-b border-[#E9E2D5] dark:border-[#2A2F2A] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-16 gap-6">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#252522] dark:text-[#F8F6EF] whitespace-nowrap shrink-0 hover:text-[#315B4D] dark:hover:text-[#A9BBAA] transition-colors"
          >
            Salwa Jihan Aulia
          </a>

          {/* Zone 2: 6 Single-line Editorial Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 text-[13.5px] font-medium text-[#5A5852] dark:text-[#B2B5AE]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 hover:text-[#315B4D] dark:hover:text-[#F8F6EF] transition-colors py-1 relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#315B4D] dark:bg-[#A9BBAA] transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Zone 3: Contact Primary CTA */}
          <div className="hidden sm:flex items-center shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-2xs"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{t.nav.contact}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF] rounded-lg"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E9E2D5] dark:border-[#2A2F2A] bg-white dark:bg-[#1B1E1B] px-4 pt-3 pb-5 space-y-1.5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#315B4D] dark:hover:text-[#A9BBAA] hover:bg-[#F8F6EF] dark:hover:bg-[#222622] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#testimonials"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 text-sm font-medium text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#315B4D] dark:hover:text-[#A9BBAA] hover:bg-[#F8F6EF] dark:hover:bg-[#222622] rounded-lg transition-colors"
          >
            {t.nav.testimonials}
          </a>

          <div className="pt-2 pb-1 px-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => {
                    setLanguage(opt.code);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                    language === opt.code
                      ? 'bg-[#315B4D] dark:bg-[#A9BBAA] text-[#F8F6EF] dark:text-[#141614]'
                      : 'bg-[#F8F6EF] dark:bg-[#222622] text-[#5A5852] dark:text-[#B2B5AE] hover:bg-[#E9E2D5] dark:hover:bg-[#2E342E]'
                  }`}
                >
                  {opt.nativeLabel}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md bg-[#F8F6EF] dark:bg-[#222622] text-[#252522] dark:text-[#F8F6EF] border border-[#E9E2D5] dark:border-[#2A2F2A]"
              aria-label={theme === 'dark' ? t.hero.themeLight : t.hero.themeDark}
            >
              {theme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-[#A9BBAA]" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[#315B4D]" />
              )}
              <span>{theme === 'dark' ? t.hero.themeLight : t.hero.themeDark}</span>
            </button>
          </div>

          <div className="pt-3 border-t border-[#E9E2D5] dark:border-[#2A2F2A] flex flex-col gap-2">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>{t.nav.contact}</span>
            </a>
            <SavePortfolioButton variant="drawer" />
            <div className="flex justify-center pt-1">
              <PWAInstallButton variant="card" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
