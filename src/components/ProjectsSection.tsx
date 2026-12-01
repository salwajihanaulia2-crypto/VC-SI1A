import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { Project, ProjectCategory } from '../types';
import { useLanguage } from '../context/LanguageContext';

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Semua');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [activeModalTab, setActiveModalTab] = useState<'overview' | 'principles'>('overview');
  const { t } = useLanguage();

  const categories: ProjectCategory[] = [
    'Semua',
    'Sistem & Akuntansi',
    'Kajian Akademik',
    'Pengembangan Web',
  ];

  const filteredProjects = t.projects.items.filter((project) =>
    activeCategory === 'Semua' ? true : project.category === activeCategory
  );

  const selectedProject: Project | null =
    selectedProjectId ? t.projects.items.find((p) => p.id === selectedProjectId) ?? null : null;

  const openProjectModal = (proj: Project) => {
    setSelectedProjectId(proj.id);
    setActiveModalTab('overview');
  };

  return (
    <section id="projects" className="py-16 lg:py-24 bg-white border-y border-slate-200/80">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-12"
        >
          {/* Section Header & Category Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-mono text-blue-700 font-medium">
                {t.projects.kicker}
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.projects.title}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {t.projects.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    activeCategory === cat
                      ? 'bg-white text-slate-950 shadow-2xs font-semibold'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {t.projects.categoryLabels[cat]}
                </button>
              ))}
            </div>
          </div>

          {/* 2-Column Editorial Project Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => openProjectModal(project)}
                className="group cursor-pointer flex flex-col bg-[#FAFAF9] rounded-2xl border border-slate-200/90 overflow-hidden hover:border-slate-300 transition-colors"
              >
                <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 via-slate-950/10 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/95">
                    <span>{t.projects.categoryLabels[project.category]}</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-medium text-blue-700">{project.role}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.course}</span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-950 tracking-tight leading-snug group-hover:text-blue-700 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                      <span>{t.projects.viewDetail}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                    <span className="text-xs text-slate-400 truncate">{project.team}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Project Detail Lightbox Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/65 backdrop-blur-xs overflow-y-auto"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedProjectId(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-slate-200 flex items-start justify-between gap-4 bg-[#FAFAF9]">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono">
                  <span className="text-blue-700 font-sans font-semibold">
                    {t.projects.categoryLabels[selectedProject.category]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.course}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.year}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
                  {selectedProject.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  {selectedProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-200/70 rounded-lg transition-colors"
                aria-label={t.projects.closeLabel}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedProject.details.islamicPrinciples && (
              <div className="px-6 pt-2 border-b border-slate-200 bg-white flex items-center gap-4 text-sm">
                <button
                  type="button"
                  onClick={() => setActiveModalTab('overview')}
                  className={`py-2.5 px-2 font-medium border-b-2 transition-colors ${
                    activeModalTab === 'overview'
                      ? 'border-blue-700 text-blue-700'
                      : 'border-transparent text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {t.projects.tabOverview}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModalTab('principles')}
                  className={`py-2.5 px-2 font-medium border-b-2 transition-colors ${
                    activeModalTab === 'principles'
                      ? 'border-blue-700 text-blue-700'
                      : 'border-transparent text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {t.projects.tabPrinciples}
                </button>
              </div>
            )}

            <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-700 leading-relaxed">
              {activeModalTab === 'overview' ? (
                <>
                  <div className="aspect-16/9 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-base font-bold text-slate-950">{t.projects.problemTitle}</h4>
                    <p className="text-slate-600">{selectedProject.details.problemContext}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-[#FAFAF9] rounded-xl border border-slate-200 space-y-1">
                      <div className="text-xs font-mono text-slate-500">{t.projects.objectiveLabel}</div>
                      <p className="text-slate-800 font-medium">{selectedProject.objective}</p>
                    </div>
                    <div className="p-4 bg-[#FAFAF9] rounded-xl border border-slate-200 space-y-1">
                      <div className="text-xs font-mono text-slate-500">{t.projects.resultsLabel}</div>
                      <p className="text-slate-800 font-medium">{selectedProject.results}</p>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <h4 className="text-base font-bold text-slate-950">{t.projects.deliverablesTitle}</h4>
                    <div className="space-y-2">
                      {selectedProject.details.deliverables.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 p-3 bg-white border border-slate-200 rounded-lg"
                        >
                          <CheckCircle2 className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" />
                          <span className="text-slate-800">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-200/70 space-y-1">
                    <div className="text-xs font-mono text-blue-800">{t.projects.impactLabel}</div>
                    <p className="text-slate-800">{selectedProject.details.impact}</p>
                  </div>
                </>
              ) : (
                selectedProject.details.islamicPrinciples && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedProject.details.islamicPrinciples.map((principle, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-[#FAFAF9] rounded-xl border border-slate-200 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <h5 className="text-base font-bold text-slate-950">{principle.name}</h5>
                          {principle.arabic && (
                            <span
                              className="text-sm text-slate-500 font-serif"
                              dir={/[\u0600-\u06FF]/.test(principle.arabic) ? 'rtl' : 'ltr'}
                            >
                              {principle.arabic}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 italic">"{principle.meaning}"</p>
                        <div className="pt-2 border-t border-slate-200 text-xs text-slate-700">
                          <span className="font-semibold text-slate-900">{t.projects.applicationLabel}</span>
                          {principle.applicationInIT}
                        </div>
                      </div>
                    ))}
                  </div>
                )
              )}
            </div>

            <div className="px-6 py-3.5 border-t border-slate-200 bg-[#FAFAF9] flex items-center justify-between text-xs text-slate-500">
              <span>
                {t.projects.roleLabel} {selectedProject.role}
              </span>
              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                className="px-4 py-1.5 font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors"
              >
                {t.projects.closeLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
