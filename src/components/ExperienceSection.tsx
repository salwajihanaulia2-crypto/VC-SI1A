import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Briefcase,
  GraduationCap,
  Plus,
  Trash2,
  RotateCcw,
  Edit3,
  ZoomIn,
  X,
} from 'lucide-react';
import { ExperienceItem } from '../types';
import { useLanguage } from '../context/LanguageContext';

const CUSTOM_EXP_STORAGE_KEY = 'salwa_custom_experience_v1';

export const ExperienceSection: React.FC = () => {
  const { t, isRtl } = useLanguage();

  const [customExperiences, setCustomExperiences] = useState<ExperienceItem[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_EXP_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as ExperienceItem[];
    } catch {
      // ignore
    }
    return [];
  });

  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [organization, setOrganization] = useState('');
  const [period, setPeriod] = useState('');
  const [category, setCategory] = useState<ExperienceItem['category']>('Magang / Organisasi');
  const [highlight, setHighlight] = useState('');
  const [lightboxExp, setLightboxExp] = useState<ExperienceItem | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_EXP_STORAGE_KEY, JSON.stringify(customExperiences));
    } catch {
      // ignore
    }
  }, [customExperiences]);

  const allExperiences = [...customExperiences, ...t.experience.items];

  const handleAddExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !organization.trim()) return;
    const newItem: ExperienceItem = {
      id: `custom-exp-${Date.now()}`,
      title: title.trim(),
      organization: organization.trim(),
      period: period.trim() || '2026',
      category,
      highlights: highlight
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean),
    };
    if (newItem.highlights.length === 0) {
      newItem.highlights = ['—'];
    }
    setCustomExperiences((prev) => [newItem, ...prev]);
    setTitle('');
    setOrganization('');
    setPeriod('');
    setHighlight('');
    setIsAdding(false);
  };

  const handleRemove = (id: string) => {
    setCustomExperiences((prev) => prev.filter((e) => e.id !== id));
  };

  const handleReset = () => {
    setCustomExperiences([]);
    try {
      localStorage.removeItem(CUSTOM_EXP_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="education"
      className="py-16 lg:py-24 editorial-paper border-b border-[#E9E2D5] dark:border-[#2A2F2A] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-12"
        >
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-mono text-[#315B4D] dark:text-[#A9BBAA] font-medium">
                {t.experience.kicker}
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#252522] dark:text-[#F8F6EF] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.experience.title}
              </h2>
              <p className="text-base text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed">
                {t.experience.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsAdding(!isAdding)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#252522] dark:text-[#F8F6EF] bg-white dark:bg-[#1B1E1B] hover:bg-[#E9E2D5]/60 dark:hover:bg-[#242924] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5 text-[#315B4D] dark:text-[#A9BBAA]" />
                <span>{isAdding ? t.experience.closeFormBtn : t.experience.addBtn}</span>
              </button>
            </div>
          </div>

          {/* Quick Inline Add Experience Panel */}
          {isAdding && (
            <form
              onSubmit={handleAddExperience}
              className="bg-white dark:bg-[#1B1E1B] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-6 space-y-4 shadow-xs text-xs sm:text-sm"
            >
              <div className="flex items-center justify-between border-b border-[#E9E2D5] dark:border-[#2A2F2A] pb-3">
                <span className="font-bold text-[#252522] dark:text-[#F8F6EF]">
                  {t.experience.formTitle}
                </span>
                {customExperiences.length > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 text-xs text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t.experience.resetBtn}</span>
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <input
                  type="text"
                  required
                  placeholder={t.experience.rolePlaceholder}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
                <input
                  type="text"
                  required
                  placeholder={t.experience.orgPlaceholder}
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
                <input
                  type="text"
                  placeholder={t.experience.periodPlaceholder}
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ExperienceItem['category'])}
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                >
                  <option value="Magang / Organisasi">{t.experience.categoryLabels['Magang / Organisasi']}</option>
                  <option value="Akademik">{t.experience.categoryLabels.Akademik}</option>
                  <option value="Vokasi">{t.experience.categoryLabels.Vokasi}</option>
                  <option value="Pengembangan">{t.experience.categoryLabels.Pengembangan}</option>
                </select>
              </div>
              <textarea
                rows={2}
                placeholder={t.experience.highlightsPlaceholder}
                value={highlight}
                onChange={(e) => setHighlight(e.target.value)}
                className="w-full px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.experience.saveBtn}</span>
                </button>
              </div>
            </form>
          )}

          {/* Education-First 2-Column Editorial Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Column 1: Education Timeline (Prominent Left Column) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#252522] dark:text-[#F8F6EF] pb-2 border-b border-[#E9E2D5] dark:border-[#2A2F2A]">
                <GraduationCap className="w-4 h-4 text-[#315B4D] dark:text-[#A9BBAA] shrink-0" />
                <span>{t.experience.eduColumnTitle}</span>
              </div>

              <div
                className="bg-white dark:bg-[#1B1E1B] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-6 sm:p-7"
                dir={isRtl ? 'rtl' : 'ltr'}
              >
                <div className="relative pl-5 space-y-6">
                  <div
                    aria-hidden="true"
                    className="absolute left-1.5 top-2 bottom-2 w-px bg-[#D9D0C0] dark:bg-[#2E342E]"
                  />

                  {t.experience.education.map((edu, idx) => (
                    <div
                      key={edu.id}
                      className={`relative ${
                        idx > 0 ? 'pt-5 border-t border-[#E9E2D5]/70 dark:border-[#252A25]' : ''
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute -left-5 w-3 h-3 rounded-full border-2 ${
                          idx > 0 ? 'top-6.5' : 'top-1.5'
                        } ${
                          edu.isPrimary
                            ? 'bg-[#315B4D] dark:bg-[#A9BBAA] border-white dark:border-[#1B1E1B]'
                            : 'bg-white dark:bg-[#1B1E1B] border-[#A9BBAA] dark:border-[#4B584C]'
                        }`}
                      />
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-sm font-bold text-[#252522] dark:text-[#F8F6EF]">
                          {edu.institution}
                        </h3>
                        <span className="text-xs font-mono text-[#6E6B62] dark:text-[#8E938B] tabular-nums shrink-0">
                          {edu.period}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-[#315B4D] dark:text-[#A9BBAA] mt-0.5">
                        {edu.program}
                      </div>
                      <p className="text-xs text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed mt-1.5">
                        {edu.highlights}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 2: Experience & Organization Timeline */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#252522] dark:text-[#F8F6EF] pb-2 border-b border-[#E9E2D5] dark:border-[#2A2F2A]">
                <Briefcase className="w-4 h-4 text-[#315B4D] dark:text-[#A9BBAA] shrink-0" />
                <span>{t.experience.expColumnTitle}</span>
              </div>

              <div className="relative pl-6 sm:pl-7 space-y-6">
                <div
                  aria-hidden="true"
                  className="absolute left-2 top-2 bottom-2 w-px bg-[#D9D0C0] dark:bg-[#2E342E]"
                />

                {allExperiences.map((exp, idx) => (
                  <div key={exp.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-6 sm:-left-7 top-6 w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        idx === 0
                          ? 'bg-[#315B4D] dark:bg-[#A9BBAA] border-[#F8F6EF] dark:border-[#141614]'
                          : 'bg-white dark:bg-[#1B1E1B] border-[#315B4D] dark:border-[#A9BBAA]'
                      }`}
                    />

                    <div className="p-6 rounded-2xl border bg-white dark:bg-[#1B1E1B] border-[#E9E2D5] dark:border-[#2A2F2A] space-y-3 hover:border-[#A9BBAA] dark:hover:border-[#49574A] transition-colors">
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                            <span className="font-medium text-[#315B4D] dark:text-[#A9BBAA]">
                              {t.experience.categoryLabels[exp.category]}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{exp.period}</span>
                          </div>
                          <h3 className="text-base font-bold text-[#252522] dark:text-[#F8F6EF]">
                            {exp.title}
                          </h3>
                          <div className="text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE]">
                            {exp.organization}
                          </div>
                        </div>

                        {exp.id.startsWith('custom-exp-') && (
                          <button
                            type="button"
                            onClick={() => handleRemove(exp.id)}
                            className="p-1.5 text-[#7C7970] hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      {exp.image && (
                        <div className="space-y-2 pt-1">
                          <div
                            onClick={() => setLightboxExp(exp)}
                            className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#E9E2D5] dark:bg-[#222622] border border-[#E9E2D5] dark:border-[#2A2F2A] cursor-pointer group"
                          >
                            <img
                              src={exp.image}
                              alt={exp.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-[center_72%] transition-transform duration-500 group-hover:scale-[1.02]"
                            />
                            <span className="absolute bottom-3 right-3 p-2 rounded-full bg-white/95 dark:bg-[#1B1E1B]/95 text-[#252522] dark:text-[#F8F6EF] shadow-sm border border-[#E9E2D5] dark:border-[#2A2F2A] group-hover:bg-[#315B4D] group-hover:text-[#F8F6EF] dark:group-hover:bg-[#A9BBAA] dark:group-hover:text-[#141614] transition-colors">
                              <ZoomIn className="w-4 h-4" />
                            </span>
                          </div>
                          {exp.imageCaption && (
                            <p className="text-xs text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed">
                              {exp.imageCaption}
                            </p>
                          )}
                        </div>
                      )}

                      <ul className="space-y-1.5 text-sm text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed">
                        {exp.highlights.map((pt, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2.5">
                            <span className="text-[#315B4D] dark:text-[#A9BBAA] font-bold mt-0.5">
                              ›
                            </span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Documentation Lightbox Modal */}
      {lightboxExp && lightboxExp.image && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141614]/85 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxExp(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white dark:bg-[#1B1E1B] rounded-2xl overflow-hidden shadow-2xl border border-[#E9E2D5] dark:border-[#2A2F2A]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-[#252522] dark:text-[#F8F6EF]">
                  {lightboxExp.title}
                </h3>
                <p className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                  {lightboxExp.organization} · {lightboxExp.period}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxExp(null)}
                className="p-1.5 text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF] hover:bg-[#F8F6EF] dark:hover:bg-[#222622] rounded-lg transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 bg-[#141614] flex justify-center">
              <img
                src={lightboxExp.image}
                alt={lightboxExp.title}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto object-contain rounded-lg"
              />
            </div>
            {lightboxExp.imageCaption && (
              <div className="px-5 py-3 bg-[#F8F6EF] dark:bg-[#222622] border-t border-[#E9E2D5] dark:border-[#2A2F2A] text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                {lightboxExp.imageCaption}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
