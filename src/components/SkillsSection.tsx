import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export const SkillsSection: React.FC = () => {
  const [filter, setFilter] = useState<'Semua' | 'Teknis' | 'Nonteknis'>('Semua');
  const { t } = useLanguage();

  const filteredSkills = t.skills.items.filter((s) =>
    filter === 'Semua' ? true : s.type === filter
  );

  const filterLabels: Record<'Semua' | 'Teknis' | 'Nonteknis', string> = {
    Semua: t.skills.filterAll,
    Teknis: t.skills.filterTech,
    Nonteknis: t.skills.filterSoft,
  };

  return (
    <section id="skills" className="py-16 lg:py-24 editorial-paper">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-12"
        >
          {/* Header & Interactive Segmented Filter */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-mono text-blue-700 font-medium">
                {t.skills.kicker}
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.skills.title}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {t.skills.subtitle}
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start md:self-auto shrink-0">
              {(['Semua', 'Teknis', 'Nonteknis'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    filter === tab
                      ? 'bg-white text-slate-950 shadow-2xs font-semibold'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {filterLabels[tab]}
                </button>
              ))}
            </div>
          </div>

          {/* Visual Skill Matrix Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSkills.map((skill) => (
              <div
                key={skill.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-6 space-y-4 hover:border-slate-300 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-medium text-blue-700">
                        {t.skills.typeLabels[skill.type]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{skill.levelLabel}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-950 tracking-tight">
                      {skill.name}
                    </h3>
                  </div>
                  <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums shrink-0">
                    {skill.proficiency}%
                  </span>
                </div>

                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      skill.type === 'Teknis' ? 'bg-blue-700' : 'bg-slate-900'
                    }`}
                    style={{ width: `${skill.proficiency}%` }}
                  />
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {skill.description}
                </p>

                <div className="pt-3 border-t border-slate-100 text-xs text-slate-500">
                  {t.skills.sourceLabel}{' '}
                  <span className="text-slate-700 font-medium">{skill.evidence}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Tools & Methods Summary Row */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.skills.tools.map((tool, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="text-xs font-mono text-blue-700">{tool.kicker}</div>
                <div className="text-sm font-semibold text-slate-950">{tool.title}</div>
                <p className="text-xs text-slate-500 leading-relaxed">{tool.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
