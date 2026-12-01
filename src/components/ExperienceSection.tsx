import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Plus, Trash2, RotateCcw, Edit3, FileText, ZoomIn, X } from 'lucide-react';
import { ExperienceItem } from '../types';
import { useLanguage } from '../context/LanguageContext';

const CUSTOM_EXP_STORAGE_KEY = 'salwa_custom_experience_v1';

interface ExperienceSectionProps {
  onOpenCvModal: () => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ onOpenCvModal }) => {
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
    <section id="experience" className="py-16 lg:py-24 editorial-paper">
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
              <div className="text-xs font-mono text-blue-700 font-medium">
                {t.experience.kicker}
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.experience.title}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {t.experience.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsAdding(!isAdding)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5 text-blue-700" />
                <span>{isAdding ? t.experience.closeFormBtn : t.experience.addBtn}</span>
              </button>

              <button
                type="button"
                onClick={onOpenCvModal}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-950 hover:bg-blue-700 rounded-lg transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{t.experience.openCvBtn}</span>
              </button>
            </div>
          </div>

          {/* Quick Inline Add Experience Panel */}
          {isAdding && (
            <form
              onSubmit={handleAddExperience}
              className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs text-xs sm:text-sm"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="font-bold text-slate-950">{t.experience.formTitle}</span>
                {customExperiences.length > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900"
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
                  className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-hidden focus:border-blue-700"
                />
                <input
                  type="text"
                  required
                  placeholder={t.experience.orgPlaceholder}
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-hidden focus:border-blue-700"
                />
                <input
                  type="text"
                  placeholder={t.experience.periodPlaceholder}
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-hidden focus:border-blue-700"
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ExperienceItem['category'])}
                  className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-hidden focus:border-blue-700"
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
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-hidden focus:border-blue-700"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.experience.saveBtn}</span>
                </button>
              </div>
            </form>
          )}

          {/* 2-Column Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Experience Column */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-950 pb-2 border-b border-slate-200">
                <Briefcase className="w-4 h-4 text-blue-700 shrink-0" />
                <span>{t.experience.expColumnTitle}</span>
              </div>

              <div className="space-y-4">
                {allExperiences.map((exp) => (
                  <div
                    key={exp.id}
                    className="p-6 rounded-2xl border bg-white border-slate-200/90 space-y-3 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-medium text-blue-700">
                            {t.experience.categoryLabels[exp.category]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{exp.period}</span>
                        </div>
                        <h3 className="text-base font-bold text-slate-950">{exp.title}</h3>
                        <div className="text-xs font-medium text-slate-600">{exp.organization}</div>
                      </div>

                      {exp.id.startsWith('custom-exp-') && (
                        <button
                          type="button"
                          onClick={() => handleRemove(exp.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {exp.image && (
                      <div className="space-y-2 pt-1">
                        <div
                          onClick={() => setLightboxExp(exp)}
                          className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80 cursor-pointer group"
                        >
                          <img
                            src={exp.image}
                            alt={exp.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-[center_72%] transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                          <span className="absolute bottom-3 right-3 p-2 rounded-full bg-white/95 text-slate-900 shadow-sm border border-slate-200 group-hover:bg-slate-950 group-hover:text-white transition-colors">
                            <ZoomIn className="w-4 h-4" />
                          </span>
                        </div>
                        {exp.imageCaption && (
                          <p className="text-xs text-slate-500 leading-relaxed">{exp.imageCaption}</p>
                        )}
                      </div>
                    )}

                    <ul className="space-y-1.5 text-sm text-slate-600 leading-relaxed">
                      {exp.highlights.map((pt, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="text-blue-700 font-bold mt-0.5">›</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Column */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-950 pb-2 border-b border-slate-200">
                <GraduationCap className="w-4 h-4 text-blue-700 shrink-0" />
                <span>{t.experience.eduColumnTitle}</span>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7" dir={isRtl ? 'rtl' : 'ltr'}>
                <div className="space-y-6">
                  {t.experience.education.map((edu, idx) => (
                    <div key={edu.id} className={idx > 0 ? 'pt-5 border-t border-slate-100' : ''}>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-sm font-bold text-slate-950">{edu.institution}</h3>
                        <span className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
                          {edu.period}
                        </span>
                      </div>
                      <div className="text-xs font-medium text-blue-700 mt-0.5">{edu.program}</div>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1.5">{edu.highlights}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Documentation Lightbox Modal */}
      {lightboxExp && lightboxExp.image && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxExp(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-slate-950">{lightboxExp.title}</h3>
                <p className="text-xs text-slate-500">
                  {lightboxExp.organization} · {lightboxExp.period}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxExp(null)}
                className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 bg-slate-950 flex justify-center">
              <img
                src={lightboxExp.image}
                alt={lightboxExp.title}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto object-contain rounded-lg"
              />
            </div>
            {lightboxExp.imageCaption && (
              <div className="px-5 py-3 bg-[#FAFAF9] border-t border-slate-200 text-xs text-slate-600">
                {lightboxExp.imageCaption}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
