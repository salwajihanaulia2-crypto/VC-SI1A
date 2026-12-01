import React, { useState } from 'react';
import { ArrowRight, Mail, FileText, ZoomIn, X, Phone, Instagram, MapPin, Globe } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGE_OPTIONS } from '../i18n/translations';

interface HeroProps {
  onOpenCvModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCvModal }) => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();

  return (
    <section id="home" className="relative editorial-paper border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 pt-6 pb-14 lg:pt-10 lg:pb-20">
        {/* Clean Interactive Language Selector Bar */}
        <div className="mb-8 pb-4 border-b border-slate-200/70 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Globe className="w-3.5 h-3.5 text-blue-700 shrink-0" />
            <span className="font-medium">{t.hero.languageLabel}</span>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200/90 rounded-lg">
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLanguage(opt.code)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  language === opt.code
                    ? 'bg-slate-950 text-white font-semibold'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                {opt.nativeLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Balanced Split Hero */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Typographic Column */}
          <div className="md:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
              <span className="text-blue-700 font-semibold">{t.hero.role}</span>
              <span aria-hidden="true">·</span>
              <span>{personalInfo.university}</span>
              <span aria-hidden="true">·</span>
              <span>
                {t.hero.cohortPrefix} {personalInfo.cohortYear}
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-display text-2xl sm:text-[1.85rem] text-slate-900 tracking-tight leading-snug">
                {t.hero.greetingPrefix}{' '}
                <span className="italic font-semibold text-blue-700">
                  {personalInfo.name}
                </span>
              </p>

              <h1
                className="font-display text-[1.9rem] sm:text-[2.35rem] lg:text-[2.75rem] font-semibold tracking-tight text-slate-950 leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                {t.hero.headlineBefore}{' '}
                <span className="italic font-normal text-blue-700 underline decoration-blue-200 decoration-2 underline-offset-8">
                  {t.hero.headlineAccent}
                </span>{' '}
                {t.hero.headlineAfter}
              </h1>
            </div>

            <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed max-w-xl">
              {t.hero.heroLead}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-950 hover:bg-blue-700 active:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.hero.ctaProjects}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 text-slate-600" />
                <span>{t.hero.ctaContact}</span>
              </a>

              <button
                type="button"
                onClick={onOpenCvModal}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium text-blue-700 hover:text-blue-800 underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4" />
                <span>{t.hero.ctaCv}</span>
              </button>
            </div>

            {/* Compact Quick Contact Grid */}
            <div className="pt-5 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs text-slate-600 max-w-xl">
              <a
                href={`mailto:${personalInfo.contact.email}`}
                className="inline-flex items-center gap-2.5 hover:text-blue-700 transition-colors min-w-0"
                dir="ltr"
              >
                <span className="w-6 h-6 rounded-md bg-white border border-slate-200 flex items-center justify-center text-slate-700 shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <span className="truncate font-mono">{personalInfo.contact.email}</span>
              </a>

              <a
                href={`https://wa.me/${personalInfo.contact.phoneClean}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-blue-700 transition-colors min-w-0"
                dir="ltr"
              >
                <span className="w-6 h-6 rounded-md bg-white border border-slate-200 flex items-center justify-center text-slate-700 shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <span className="truncate font-mono tabular-nums">{personalInfo.contact.phone}</span>
              </a>

              <a
                href={personalInfo.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-blue-700 transition-colors min-w-0"
                dir="ltr"
              >
                <span className="w-6 h-6 rounded-md bg-white border border-slate-200 flex items-center justify-center text-slate-700 shrink-0">
                  <Instagram className="w-3.5 h-3.5" />
                </span>
                <span className="truncate">{personalInfo.contact.instagram}</span>
              </a>

              <div className="inline-flex items-center gap-2.5 text-slate-600 min-w-0">
                <span className="w-6 h-6 rounded-md bg-white border border-slate-200 flex items-center justify-center text-slate-700 shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <span className="truncate">{personalInfo.location}</span>
              </div>
            </div>
          </div>

          {/* Right Creative Sculpted Portrait Column */}
          <div className="md:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[360px] mx-auto pt-3 pb-2">
              <svg
                viewBox="0 0 420 460"
                fill="none"
                aria-hidden="true"
                className="absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+1.5rem)] pointer-events-none select-none"
              >
                <path
                  d="M362 94C403 151 416 244 388 317C360 390 291 443 212 446C133 449 44 401 19 327C-6 253 33 153 91 92C149 31 226 9 282 26C338 43 321 37 362 94Z"
                  fill="#1E3A8A"
                  fillOpacity="0.10"
                />
                <path
                  d="M342 74C386 122 396 206 376 286C356 366 306 442 227 444C148 446 40 374 20 292C0 210 68 118 140 69C212 20 298 26 342 74Z"
                  stroke="#1D4ED8"
                  strokeOpacity="0.24"
                  strokeWidth="1.5"
                  strokeDasharray="5 6"
                />
              </svg>

              <div
                onClick={() => setIsLightboxOpen(true)}
                className="relative aspect-[4/5] w-full rounded-[44%_56%_46%_54%/40%_42%_58%_60%] overflow-hidden bg-slate-200 ring-4 ring-white shadow-xl cursor-pointer group"
                title={t.hero.zoomTitle}
              >
                <img
                  src={personalInfo.avatarImage}
                  alt={personalInfo.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[center_10%] transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/10 transition-colors" />
              </div>

              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="absolute bottom-6 right-2 p-2.5 rounded-full bg-white text-slate-900 border border-slate-200 shadow-md hover:bg-slate-950 hover:text-white transition-colors"
                aria-label={t.hero.zoomTitle}
                title={t.hero.zoomTitle}
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 text-center space-y-0.5">
              <div className="text-sm font-semibold text-slate-950">{personalInfo.name}</div>
              <div className="text-xs text-slate-500">
                {personalInfo.major} · SMKN Karangpucung
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Summary Strip */}
        <div className="mt-12 pt-8 border-t border-slate-200/90 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {t.hero.summaryStrip.map((col, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-xs font-mono text-blue-700">{col.kicker}</div>
              <div className="text-sm font-semibold text-slate-950">{col.title}</div>
              <div className="text-xs text-slate-500">{col.subtitle}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider Ribbon */}
      <div className="bg-white/90 border-t border-slate-200/80 py-3 overflow-hidden select-none" dir="ltr">
        <div className="animate-marquee items-center gap-8 text-xs font-mono text-slate-500">
          {[...t.hero.marquee, ...t.hero.marquee].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="text-blue-700/50">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Clean Lightbox Modal */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="relative max-w-lg w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-950">{personalInfo.name}</h3>
                <p className="text-xs text-slate-500">
                  {personalInfo.major} · {personalInfo.university}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
                aria-label={t.hero.closePhoto}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 bg-slate-950 flex justify-center">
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
