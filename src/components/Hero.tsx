import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Mail,
  ZoomIn,
  X,
  Phone,
  Instagram,
  MapPin,
  Globe,
  Sun,
  Moon,
  Download,
  FileText,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { PWAInstallButton } from './PWAInstallButton';
import { SavePortfolioButton } from './SavePortfolioButton';
import {
  CONTACT_UPDATED_EVENT,
  loadContactChannels,
  normalizeInstagramUrl,
  normalizePhoneClean,
} from '../utils/contactStorage';
import { exportPortfolioPdf } from '../utils/pdfExporter';

export const Hero: React.FC = () => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [channels, setChannels] = useState(() => loadContactChannels());
  const [pdfState, setPdfState] = useState<'idle' | 'generating' | 'done'>('idle');
  const { t, language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const handleDownloadCvPdf = async () => {
    if (pdfState === 'generating') return;
    setPdfState('generating');
    try {
      await exportPortfolioPdf(t, language);
      setPdfState('done');
      setTimeout(() => setPdfState('idle'), 3500);
    } catch {
      setPdfState('idle');
    }
  };

  useEffect(() => {
    const sync = () => setChannels(loadContactChannels());
    window.addEventListener(CONTACT_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CONTACT_UPDATED_EVENT, sync);
  }, []);

  return (
    <section
      id="home"
      className="relative editorial-paper border-b border-[#E9E2D5] dark:border-[#2A2F2A] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 pt-6 pb-14 lg:pt-10 lg:pb-20">
        {/* Clean Interactive Language & Theme Utility Bar */}
        <div className="mb-8 pb-4 border-b border-[#E9E2D5] dark:border-[#2A2F2A] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#5A5852] dark:text-[#B2B5AE]">
            <Globe className="w-3.5 h-3.5 text-[#315B4D] dark:text-[#A9BBAA] shrink-0" />
            <span className="font-medium">{t.hero.languageLabel}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-white dark:bg-[#1B1E1B] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg">
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLanguage(opt.code)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    language === opt.code
                      ? 'bg-[#315B4D] dark:bg-[#A9BBAA] text-[#F8F6EF] dark:text-[#141614] font-semibold'
                      : 'text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF] hover:bg-[#F8F6EF] dark:hover:bg-[#222622]'
                  }`}
                >
                  {opt.nativeLabel}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#1B1E1B] text-[#252522] dark:text-[#F8F6EF] border border-[#E9E2D5] dark:border-[#2A2F2A] hover:border-[#315B4D] dark:hover:border-[#A9BBAA] rounded-lg transition-colors whitespace-nowrap shrink-0"
              aria-label={theme === 'dark' ? t.hero.themeLight : t.hero.themeDark}
            >
              {theme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-[#A9BBAA]" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[#315B4D]" />
              )}
              <span>{theme === 'dark' ? t.hero.themeLight : t.hero.themeDark}</span>
            </button>

            <SavePortfolioButton variant="bar" />
            <PWAInstallButton />
          </div>
        </div>

        {/* Top CV PDF Download Box */}
        <motion.div
          id="cv-download-box"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 rounded-2xl bg-white/95 dark:bg-[#1B1E1B]/95 border border-[#E9E2D5] dark:border-[#2A2F2A] px-5 py-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#F8F6EF] dark:bg-[#222622] border border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-center text-[#315B4D] dark:text-[#A9BBAA] shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0 space-y-0.5">
              <div className="text-sm font-semibold text-[#252522] dark:text-[#F8F6EF]">
                {t.hero.cvBoxTitle}
              </div>
              <p className="text-xs text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed">
                {t.hero.cvBoxSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownloadCvPdf}
            disabled={pdfState === 'generating'}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] disabled:opacity-75 rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-2xs cursor-pointer"
          >
            {pdfState === 'generating' ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : pdfState === 'done' ? (
              <CheckCircle2 className="w-4 h-4" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            <span>
              {pdfState === 'generating'
                ? t.hero.cvBoxGenerating
                : pdfState === 'done'
                  ? t.hero.cvBoxDone
                  : t.hero.cvBoxBtn}
            </span>
          </button>
        </motion.div>

        {/* Balanced Split Editorial Hero */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-7 space-y-6"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 text-[11px] font-mono tracking-wider uppercase text-[#315B4D] dark:text-[#A9BBAA] font-medium">
                <span className="inline-block w-6 h-px bg-[#A9BBAA] dark:bg-[#315B4D]" aria-hidden="true" />
                <span>{t.hero.tagline}</span>
              </div>
              <div className="text-xs sm:text-[13px] font-medium text-[#5A5852] dark:text-[#B2B5AE] tabular-nums">
                {t.hero.identityLine}
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-display text-2xl sm:text-[1.9rem] text-[#252522] dark:text-[#F8F6EF] tracking-tight leading-snug">
                {t.hero.greetingPrefix}{' '}
                <span className="italic font-semibold text-[#315B4D] dark:text-[#A9BBAA]">
                  {personalInfo.name}.
                </span>
              </p>

              <h1
                className="font-display text-[1.95rem] sm:text-[2.45rem] lg:text-[2.85rem] font-semibold tracking-tight text-[#252522] dark:text-[#F8F6EF] leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                {t.hero.headlineBefore}{' '}
                <span className="italic font-normal text-[#315B4D] dark:text-[#A9BBAA] underline decoration-[#A9BBAA] dark:decoration-[#315B4D] decoration-2 underline-offset-8">
                  {t.hero.headlineAccent}
                </span>{' '}
                {t.hero.headlineAfter}
              </h1>
            </div>

            <p className="text-[15px] sm:text-base text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed max-w-xl">
              {t.hero.heroLead}
            </p>

            {/* Primary & Secondary Editorial Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-xs"
              >
                <span>{t.hero.ctaProjects}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#252522] dark:text-[#F8F6EF] bg-white dark:bg-[#1B1E1B] hover:bg-[#E9E2D5]/55 dark:hover:bg-[#242924] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.hero.ctaAbout}</span>
              </a>
            </div>

            {/* Compact Quick Contact Grid */}
            <div className="pt-5 border-t border-[#E9E2D5] dark:border-[#2A2F2A] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs text-[#5A5852] dark:text-[#B2B5AE] max-w-xl">
              <a
                href={`mailto:${channels.email}`}
                className="inline-flex items-center gap-2.5 hover:text-[#315B4D] dark:hover:text-[#A9BBAA] transition-colors min-w-0"
                dir="ltr"
              >
                <span className="w-6 h-6 rounded-md bg-white dark:bg-[#1B1E1B] border border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-center text-[#315B4D] dark:text-[#A9BBAA] shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <span className="truncate font-mono">{channels.email}</span>
              </a>

              <a
                href={`https://wa.me/${normalizePhoneClean(channels.phone)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-[#315B4D] dark:hover:text-[#A9BBAA] transition-colors min-w-0"
                dir="ltr"
              >
                <span className="w-6 h-6 rounded-md bg-white dark:bg-[#1B1E1B] border border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-center text-[#315B4D] dark:text-[#A9BBAA] shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <span className="truncate font-mono tabular-nums">{channels.phone}</span>
              </a>

              <a
                href={normalizeInstagramUrl(channels.instagram)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-[#315B4D] dark:hover:text-[#A9BBAA] transition-colors min-w-0"
                dir="ltr"
              >
                <span className="w-6 h-6 rounded-md bg-white dark:bg-[#1B1E1B] border border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-center text-[#315B4D] dark:text-[#A9BBAA] shrink-0">
                  <Instagram className="w-3.5 h-3.5" />
                </span>
                <span className="truncate">{channels.instagram}</span>
              </a>

              <div className="inline-flex items-center gap-2.5 text-[#5A5852] dark:text-[#B2B5AE] min-w-0">
                <span className="w-6 h-6 rounded-md bg-white dark:bg-[#1B1E1B] border border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-center text-[#315B4D] dark:text-[#A9BBAA] shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <span className="truncate">{personalInfo.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Oval / Arch Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5 flex flex-col items-center"
          >
            <div className="relative w-full max-w-[330px] sm:max-w-[355px] mx-auto pt-3 pb-2">
              <svg
                viewBox="0 0 420 470"
                fill="none"
                aria-hidden="true"
                className="absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+1.5rem)] pointer-events-none select-none"
              >
                <path
                  d="M366 108C404 166 414 256 385 328C356 400 288 452 210 454C132 456 46 408 22 334C-2 260 36 162 94 100C152 38 228 16 284 34C340 52 328 50 366 108Z"
                  fill="#A9BBAA"
                  fillOpacity="0.22"
                />
                <path
                  d="M348 84C388 134 396 218 375 296C354 374 302 448 224 450C146 452 42 380 22 298C2 216 68 124 142 74C216 24 308 34 348 84Z"
                  stroke="#315B4D"
                  strokeOpacity="0.28"
                  strokeWidth="1.25"
                  strokeDasharray="4 6"
                />
              </svg>

              <div
                onClick={() => setIsLightboxOpen(true)}
                className="relative aspect-[4/5] w-full rounded-[48%_52%_48%_52%/36%_36%_64%_64%] overflow-hidden bg-[#E9E2D5] dark:bg-[#222622] ring-4 ring-white dark:ring-[#1B1E1B] shadow-xl cursor-pointer group"
                title={t.hero.zoomTitle}
              >
                <img
                  src={personalInfo.avatarImage}
                  alt={personalInfo.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[center_10%] transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-[#252522]/0 group-hover:bg-[#252522]/10 transition-colors" />
              </div>

              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="absolute bottom-6 right-2 p-2.5 rounded-full bg-white dark:bg-[#1B1E1B] text-[#252522] dark:text-[#F8F6EF] border border-[#E9E2D5] dark:border-[#2A2F2A] shadow-md hover:bg-[#315B4D] hover:text-[#F8F6EF] dark:hover:bg-[#A9BBAA] dark:hover:text-[#141614] transition-colors"
                aria-label={t.hero.zoomTitle}
                title={t.hero.zoomTitle}
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 text-center space-y-0.5">
              <div className="font-display text-base font-semibold text-[#252522] dark:text-[#F8F6EF]">
                {personalInfo.name}
              </div>
              <div className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                {personalInfo.major} · SMKN Karangpucung
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Editorial Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 pt-8 border-t border-[#E9E2D5] dark:border-[#2A2F2A] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {t.hero.summaryStrip.map((col, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-xs font-mono text-[#315B4D] dark:text-[#A9BBAA]">{col.kicker}</div>
              <div className="text-sm font-semibold text-[#252522] dark:text-[#F8F6EF]">{col.title}</div>
              <div className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">{col.subtitle}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Subtle Editorial Marquee Divider Ribbon */}
      <div
        className="bg-white/90 dark:bg-[#1B1E1B]/95 border-t border-[#E9E2D5] dark:border-[#2A2F2A] py-3 overflow-hidden select-none"
        dir="ltr"
      >
        <div className="animate-marquee items-center gap-8 text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE]">
          {[...t.hero.marquee, ...t.hero.marquee].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#315B4D]/60 dark:text-[#A9BBAA]/60">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Clean Portrait Lightbox Modal */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141614]/85 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="relative max-w-lg w-full bg-white dark:bg-[#1B1E1B] rounded-2xl overflow-hidden shadow-2xl border border-[#E9E2D5] dark:border-[#2A2F2A]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#252522] dark:text-[#F8F6EF]">{personalInfo.name}</h3>
                <p className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                  {personalInfo.major} · {personalInfo.university}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                className="p-1.5 text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF] hover:bg-[#F8F6EF] dark:hover:bg-[#222622] rounded-lg transition-colors"
                aria-label={t.hero.closePhoto}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 bg-[#141614] flex justify-center">
              <img
                src={personalInfo.avatarImage}
                alt={personalInfo.name}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
