import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Mail, MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  CONTACT_UPDATED_EVENT,
  loadContactChannels,
  normalizePhoneClean,
} from '../utils/contactStorage';

export const CallToActionSection: React.FC = () => {
  const { t } = useLanguage();
  const [channels, setChannels] = useState(() => loadContactChannels());

  useEffect(() => {
    const sync = () => setChannels(loadContactChannels());
    window.addEventListener(CONTACT_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CONTACT_UPDATED_EVENT, sync);
  }, []);

  const whatsappHref = `https://wa.me/${normalizePhoneClean(channels.phone)}?text=${encodeURIComponent(
    t.contact.defaultMessage
  )}`;

  return (
    <section className="py-14 lg:py-20 bg-[#315B4D] dark:bg-[#19221B] text-[#F8F6EF] border-b border-[#25473C] dark:border-[#2B372D] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-10"
        >
          {/* Editorial Invitation Top Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2.5 text-xs font-mono text-[#A9BBAA]">
                <span className="inline-block w-6 h-px bg-[#A9BBAA]" aria-hidden="true" />
                <span>{t.cta.kicker}</span>
              </div>

              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[2.55rem] font-semibold tracking-tight text-[#F8F6EF] leading-[1.16]"
                style={{ textWrap: 'balance' }}
              >
                {t.cta.headlineBefore}{' '}
                <span className="italic font-normal text-[#D9E6DA] underline decoration-[#A9BBAA] decoration-2 underline-offset-8">
                  {t.cta.headlineAccent}
                </span>{' '}
                {t.cta.headlineAfter}
              </h2>

              <p className="text-sm sm:text-base text-[#E2ECE3] leading-relaxed max-w-2xl">
                {t.cta.body}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:items-end xl:items-center justify-start lg:justify-end gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#252522] bg-[#F8F6EF] hover:bg-[#E9E2D5] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-[#315B4D]" />
                <span>{t.cta.primaryBtn}</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#F8F6EF] bg-transparent hover:bg-[#25473C] dark:hover:bg-[#233126] border border-[#A9BBAA]/60 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.cta.secondaryBtn}</span>
                <ArrowDownRight className="w-4 h-4 text-[#A9BBAA]" />
              </a>
            </div>
          </div>

          {/* 3 Editorial Opportunity Columns (Unboxed with Hairline Top Rule) */}
          <div className="pt-8 border-t border-[#A9BBAA]/30 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {t.cta.opportunities.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="text-xs font-mono text-[#A9BBAA] tabular-nums">0{idx + 1}</div>
                <h3 className="text-sm font-bold text-[#F8F6EF]">{item.title}</h3>
                <p className="text-xs sm:text-[13px] text-[#DCE6DD] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Direct Email Invitation Line */}
          <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-[#D5E1D6]">
            <Mail className="w-3.5 h-3.5 text-[#A9BBAA] shrink-0" />
            <span>{t.cta.emailLink}:</span>
            <a
              href={`mailto:${channels.email}`}
              className="font-mono font-semibold text-[#F8F6EF] underline decoration-[#A9BBAA]/70 underline-offset-4 hover:decoration-[#F8F6EF]"
              dir="ltr"
            >
              {channels.email}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
