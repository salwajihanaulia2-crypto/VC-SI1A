import React, { useState, useEffect } from 'react';
import { Mail, Phone, Instagram, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { SavePortfolioButton } from './SavePortfolioButton';
import {
  CONTACT_UPDATED_EVENT,
  loadContactChannels,
  normalizeInstagramUrl,
  normalizePhoneClean,
} from '../utils/contactStorage';

export const Footer: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const [channels, setChannels] = useState(() => loadContactChannels());

  useEffect(() => {
    const sync = () => setChannels(loadContactChannels());
    window.addEventListener(CONTACT_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CONTACT_UPDATED_EVENT, sync);
  }, []);

  return (
    <footer className="bg-[#F8F6EF] dark:bg-[#141614] py-12 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-start">
            <div className="font-display text-base font-semibold text-[#252522] dark:text-[#F8F6EF] tracking-tight">
              {personalInfo.name}
            </div>
            <div className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">
              {personalInfo.major} · {personalInfo.university}
            </div>
          </div>

          <nav className="flex flex-wrap justify-center items-center gap-x-5 gap-y-2 text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE]">
            <a href="#home" className="hover:text-[#315B4D] dark:hover:text-[#A9BBAA] transition-colors">
              {t.nav.home}
            </a>
            <a href="#about" className="hover:text-[#315B4D] dark:hover:text-[#A9BBAA] transition-colors">
              {t.nav.about}
            </a>
            <a href="#education" className="hover:text-[#315B4D] dark:hover:text-[#A9BBAA] transition-colors">
              {t.nav.education}
            </a>
            <a href="#skills" className="hover:text-[#315B4D] dark:hover:text-[#A9BBAA] transition-colors">
              {t.nav.skills}
            </a>
            <a href="#projects" className="hover:text-[#315B4D] dark:hover:text-[#A9BBAA] transition-colors">
              {t.nav.projects}
            </a>
            <a href="#apps" className="hover:text-[#315B4D] dark:hover:text-[#A9BBAA] transition-colors">
              {t.nav.apps}
            </a>
            <a href="#certificates" className="hover:text-[#315B4D] dark:hover:text-[#A9BBAA] transition-colors">
              {t.nav.certificates}
            </a>
            <a href="#contact" className="hover:text-[#315B4D] dark:hover:text-[#A9BBAA] transition-colors">
              {t.nav.contact}
            </a>
          </nav>

          {/* Social Links & Copyright */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2" aria-label={t.footer.socialLabel}>
              <a
                href={`mailto:${channels.email}`}
                aria-label="Email"
                className="p-1.5 rounded-md text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#315B4D] dark:hover:text-[#A9BBAA] hover:bg-[#E9E2D5]/70 dark:hover:bg-[#222622] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${normalizePhoneClean(channels.phone)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-1.5 rounded-md text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#315B4D] dark:hover:text-[#A9BBAA] hover:bg-[#E9E2D5]/70 dark:hover:bg-[#222622] transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={normalizeInstagramUrl(channels.instagram)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-1.5 rounded-md text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#315B4D] dark:hover:text-[#A9BBAA] hover:bg-[#E9E2D5]/70 dark:hover:bg-[#222622] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              {channels.linkedin && (
                <a
                  href={channels.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-1.5 rounded-md text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#315B4D] dark:hover:text-[#A9BBAA] hover:bg-[#E9E2D5]/70 dark:hover:bg-[#222622] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
            </div>
            <div
              className="text-xs text-[#6E6B62] dark:text-[#8E938B] font-mono text-center md:text-end"
              dir="ltr"
            >
              © 2026 {personalInfo.name}
            </div>
          </div>
        </div>

        {/* Footer Quick Language Switcher */}
        <div className="pt-5 border-t border-[#E9E2D5] dark:border-[#2A2F2A] flex flex-wrap items-center justify-center md:justify-between gap-4 text-xs text-[#5A5852] dark:text-[#B2B5AE]">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span>{t.footer.languagePrefix}</span>
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLanguage(opt.code)}
                className={`px-2 py-0.5 rounded transition-colors ${
                  language === opt.code
                    ? 'font-semibold text-[#315B4D] dark:text-[#A9BBAA] bg-[#EEF3EE] dark:bg-[#19221B]'
                    : 'hover:text-[#252522] dark:hover:text-[#F8F6EF]'
                }`}
              >
                {opt.nativeLabel}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <SavePortfolioButton variant="footer" />
            <span className="font-mono text-[11px] text-[#6E6B62] dark:text-[#8E938B]" dir="ltr">
              ID · EN · AR · ZH · JA
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
