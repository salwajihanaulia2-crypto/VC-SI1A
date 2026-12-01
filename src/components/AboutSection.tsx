import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Compass, Target } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left Editorial Title */}
          <div className="lg:col-span-4 space-y-5">
            <div className="text-xs font-mono text-blue-700 font-medium">
              {t.about.kicker}
            </div>
            <h2
              className="font-display text-3xl sm:text-[2.1rem] font-semibold tracking-tight text-slate-950 leading-[1.18]"
              style={{ textWrap: 'balance' }}
            >
              {t.about.title}
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              {t.about.subtitle}
            </p>

            <div className="pt-4 border-t border-slate-200/80 grid grid-cols-3 gap-3 text-xs">
              {t.about.pillars.map((pillar, idx) => (
                <div key={idx}>
                  <div className="font-mono text-slate-400">0{idx + 1}</div>
                  <div className="font-semibold text-slate-900 mt-0.5">{pillar}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Narrative & Vision Grid */}
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-4">
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                {t.about.intro}
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {t.about.paragraph2Before}{' '}
                <strong className="font-semibold text-slate-900">{t.about.paragraph2Bold}</strong>.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                  <GraduationCap className="w-4 h-4 text-blue-700 shrink-0" />
                  <span>{t.about.eduTitle}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{t.about.eduBody}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                  <Compass className="w-4 h-4 text-blue-700 shrink-0" />
                  <span>{t.about.focusTitle}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{t.about.focusBody}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-[#FAFAF9] border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-medium text-blue-700">
                  <Target className="w-4 h-4 shrink-0" />
                  <span>{t.about.visionTitle}</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{t.about.visionBody}</p>
              </div>

              <div className="p-6 rounded-2xl bg-[#FAFAF9] border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-medium text-blue-700">
                  <Compass className="w-4 h-4 shrink-0" />
                  <span>{t.about.missionTitle}</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{t.about.missionBody}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
