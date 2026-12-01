import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGE_OPTIONS } from '../i18n/translations';

interface FooterProps {
  onOpenCvModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCvModal }) => {
  const { t, language, setLanguage } = useLanguage();

  return (
    <footer className="border-t border-slate-200 bg-[#FAFAF9] py-12">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-start">
            <div className="font-display text-base font-semibold text-slate-950 tracking-tight">
              {personalInfo.name}
            </div>
            <div className="text-xs text-slate-500">
              {personalInfo.major} · {personalInfo.university}
            </div>
          </div>

          <nav className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
            <a href="#home" className="hover:text-slate-950 transition-colors">
              {t.nav.home}
            </a>
            <a href="#about" className="hover:text-slate-950 transition-colors">
              {t.nav.about}
            </a>
            <a href="#skills" className="hover:text-slate-950 transition-colors">
              {t.nav.skills}
            </a>
            <a href="#projects" className="hover:text-slate-950 transition-colors">
              {t.nav.projects}
            </a>
            <a href="#experience" className="hover:text-slate-950 transition-colors">
              {t.nav.experience}
            </a>
            <a href="#achievements" className="hover:text-slate-950 transition-colors">
              {t.nav.achievements}
            </a>
            <a href="#contact" className="hover:text-slate-950 transition-colors">
              {t.nav.contact}
            </a>
            <button
              type="button"
              onClick={onOpenCvModal}
              className="font-semibold text-blue-700 hover:text-blue-800 transition-colors"
            >
              {t.nav.openCv}
            </button>
          </nav>

          <div className="text-xs text-slate-400 font-mono text-center md:text-end" dir="ltr">
            © 2026 {personalInfo.name}
          </div>
        </div>

        {/* Footer Quick Language Switcher */}
        <div className="pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-center md:justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span>{t.footer.languagePrefix}</span>
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLanguage(opt.code)}
                className={`px-2 py-0.5 rounded transition-colors ${
                  language === opt.code
                    ? 'font-semibold text-blue-700 bg-blue-50'
                    : 'hover:text-slate-900'
                }`}
              >
                {opt.nativeLabel}
              </button>
            ))}
          </div>
          <span className="font-mono text-[11px] text-slate-400" dir="ltr">
            ID · EN · AR · JV · JA
          </span>
        </div>
      </div>
    </footer>
  );
};
