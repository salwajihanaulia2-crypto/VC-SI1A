import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Calculator,
  CheckCircle2,
  Code2,
  Compass,
  Database,
  Edit3,
  FileSpreadsheet,
  FolderArchive,
  LucideIcon,
  Plus,
  RotateCcw,
  Trash2,
  Users,
  Workflow,
  X,
} from 'lucide-react';
import { SkillCategory, SkillItem } from '../types';
import { useLanguage } from '../context/LanguageContext';

const SKILLS_STORAGE_KEY = 'salwa_skills_state_v2';

const SKILL_ICONS: Record<string, LucideIcon> = {
  'sk-1': Workflow,
  'sk-2': Code2,
  'sk-3': FileSpreadsheet,
  'sk-4': Calculator,
  'sk-5': Database,
  'sk-6': FolderArchive,
  'sk-7': Users,
  'sk-8': Compass,
};

const CATEGORY_DEFAULT_ICON: Record<SkillCategory, LucideIcon> = {
  Technical: Code2,
  Accounting: Calculator,
  Soft: Users,
};

export const SkillsSection: React.FC = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'Semua' | SkillCategory>('Semua');

  const [customSkills, setCustomSkills] = useState<SkillItem[] | null>(() => {
    try {
      const saved = localStorage.getItem(SKILLS_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as SkillItem[];
    } catch {
      // ignore
    }
    return null;
  });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [type, setType] = useState<SkillCategory>('Technical');
  const [evidence, setEvidence] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    try {
      if (customSkills !== null) {
        localStorage.setItem(SKILLS_STORAGE_KEY, JSON.stringify(customSkills));
      } else {
        localStorage.removeItem(SKILLS_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  }, [customSkills]);

  const activeSkills = customSkills ?? t.skills.items;
  const filteredSkills = activeSkills.filter((s) =>
    filter === 'Semua' ? true : s.type === filter
  );

  const filterLabels: Record<'Semua' | SkillCategory, string> = {
    Semua: t.skills.filterAll,
    Technical: t.skills.filterTechnical,
    Accounting: t.skills.filterAccounting,
    Soft: t.skills.filterSoft,
  };

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setType('Technical');
    setEvidence('');
    setDescription('');
    setIsFormOpen(false);
  };

  const startAdd = () => {
    if (isFormOpen && !editingId) {
      resetForm();
      return;
    }
    setEditingId(null);
    setName('');
    setType('Technical');
    setEvidence('');
    setDescription('');
    setIsFormOpen(true);
  };

  const startEdit = (skill: SkillItem) => {
    setEditingId(skill.id);
    setName(skill.name);
    setType(skill.type);
    setEvidence(skill.evidence);
    setDescription(skill.description);
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const baseList = customSkills ?? [...t.skills.items];

    if (editingId) {
      setCustomSkills(
        baseList.map((item) =>
          item.id === editingId
            ? {
                ...item,
                name: name.trim(),
                type,
                evidence: evidence.trim() || '—',
                description: description.trim() || '—',
              }
            : item
        )
      );
    } else {
      const newSkill: SkillItem = {
        id: `custom-sk-${Date.now()}`,
        name: name.trim(),
        type,
        evidence: evidence.trim() || '—',
        description: description.trim() || '—',
      };
      setCustomSkills([newSkill, ...baseList]);
    }
    resetForm();
  };

  const handleDelete = (id: string) => {
    const baseList = customSkills ?? [...t.skills.items];
    setCustomSkills(baseList.filter((item) => item.id !== id));
    if (editingId === id) resetForm();
  };

  const handleResetDefaults = () => {
    setCustomSkills(null);
    resetForm();
  };

  return (
    <section
      id="skills"
      className="py-16 lg:py-24 bg-white dark:bg-[#1B1E1B] border-b border-[#E9E2D5] dark:border-[#2A2F2A] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-10"
        >
          {/* Header & Interactive Controls */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-mono text-[#315B4D] dark:text-[#A9BBAA] font-medium">
                {t.skills.kicker}
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#252522] dark:text-[#F8F6EF] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.skills.title}
              </h2>
              <p className="text-base text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed">
                {t.skills.subtitle}
              </p>
              <p className="text-xs text-[#6E6B62] dark:text-[#8E938B]">{t.skills.editableHint}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2EDE3] dark:bg-[#222622] rounded-lg">
                {(['Semua', 'Technical', 'Accounting', 'Soft'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      filter === tab
                        ? 'bg-white dark:bg-[#141614] text-[#252522] dark:text-[#F8F6EF] shadow-2xs font-semibold'
                        : 'text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF]'
                    }`}
                  >
                    {filterLabels[tab]}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={startAdd}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {isFormOpen ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                <span>{isFormOpen ? t.skills.closeFormBtn : t.skills.addBtn}</span>
              </button>
            </div>
          </div>

          {/* Inline Add / Edit Skill Form */}
          {isFormOpen && (
            <form
              onSubmit={handleSubmit}
              className="bg-[#F8F6EF] dark:bg-[#222622] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-6 space-y-4 text-xs sm:text-sm"
            >
              <div className="flex items-center justify-between border-b border-[#E9E2D5] dark:border-[#2A2F2A] pb-3">
                <span className="font-bold text-[#252522] dark:text-[#F8F6EF]">
                  {editingId ? t.skills.editFormTitle : t.skills.formTitle}
                </span>
                {customSkills !== null && (
                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    className="inline-flex items-center gap-1 text-xs text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t.skills.resetBtn}</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  required
                  placeholder={t.skills.namePlaceholder}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as SkillCategory)}
                  className="px-3 py-2 bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                >
                  <option value="Technical">{t.skills.typeLabels.Technical}</option>
                  <option value="Accounting">{t.skills.typeLabels.Accounting}</option>
                  <option value="Soft">{t.skills.typeLabels.Soft}</option>
                </select>
                <input
                  type="text"
                  placeholder={t.skills.evidencePlaceholder}
                  value={evidence}
                  onChange={(e) => setEvidence(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
              </div>

              <textarea
                rows={2}
                placeholder={t.skills.descPlaceholder}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
              />

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-3.5 py-2 text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF]"
                >
                  {t.skills.closeFormBtn}
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{editingId ? t.skills.updateBtn : t.skills.saveBtn}</span>
                </button>
              </div>
            </form>
          )}

          {/* 3-Category Factual Skill Cards (Zero Fabricated Percentages) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSkills.map((skill) => {
              const IconComp = SKILL_ICONS[skill.id] || CATEGORY_DEFAULT_ICON[skill.type] || CheckCircle2;

              const badgeStyle =
                skill.type === 'Technical'
                  ? 'bg-[#EEF3EE] dark:bg-[#19221B] border-[#D4DFD5] dark:border-[#2B372D] text-[#315B4D] dark:text-[#A9BBAA]'
                  : skill.type === 'Accounting'
                  ? 'bg-[#F4EFE5] dark:bg-[#201E19] border-[#E4DAC9] dark:border-[#333028] text-[#5B5242] dark:text-[#D9CEBC]'
                  : 'bg-[#F8F6EF] dark:bg-[#222622] border-[#E9E2D5] dark:border-[#2F352F] text-[#252522] dark:text-[#E2E6DF]';

              const labelTone =
                skill.type === 'Technical'
                  ? 'text-[#315B4D] dark:text-[#A9BBAA]'
                  : skill.type === 'Accounting'
                  ? 'text-[#5B5242] dark:text-[#D9CEBC]'
                  : 'text-[#5A5852] dark:text-[#B2B5AE]';

              return (
                <div
                  key={skill.id}
                  className="bg-[#F8F6EF] dark:bg-[#222622] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-6 flex flex-col justify-between space-y-4 hover:border-[#A9BBAA] dark:hover:border-[#4B584C] transition-colors"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${badgeStyle}`}
                        >
                          <IconComp className="w-4 h-4" />
                        </div>

                        <div className="space-y-1 min-w-0">
                          <div className={`text-xs font-mono font-medium ${labelTone}`}>
                            {t.skills.typeLabels[skill.type]}
                          </div>
                          <h3 className="text-base font-bold text-[#252522] dark:text-[#F8F6EF] tracking-tight leading-snug">
                            {skill.name}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEdit(skill)}
                          className="p-1.5 text-[#6E6B62] dark:text-[#8E938B] hover:text-[#315B4D] dark:hover:text-[#A9BBAA] rounded-lg transition-colors"
                          aria-label={`Edit ${skill.name}`}
                          title="Edit"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(skill.id)}
                          className="p-1.5 text-[#6E6B62] dark:text-[#8E938B] hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors"
                          aria-label={`Delete ${skill.name}`}
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed">
                      {skill.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E9E2D5] dark:border-[#2F352F] text-xs text-[#6E6B62] dark:text-[#8E938B]">
                    {t.skills.sourceLabel}{' '}
                    <span className="text-[#252522] dark:text-[#E5ECE6] font-medium">
                      {skill.evidence}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tools & Methods Summary Row */}
          <div className="bg-[#F8F6EF] dark:bg-[#222622] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.skills.tools.map((tool, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="text-xs font-mono text-[#315B4D] dark:text-[#A9BBAA]">
                  {tool.kicker}
                </div>
                <div className="text-sm font-semibold text-[#252522] dark:text-[#F8F6EF]">
                  {tool.title}
                </div>
                <p className="text-xs text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed">
                  {tool.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
