import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  Edit3,
  FolderGit2,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { Project, ProjectCategory } from '../types';
import { useLanguage } from '../context/LanguageContext';

const PROJECTS_STORAGE_KEY = 'salwa_projects_state_v2';

const FILTER_CATEGORIES: readonly ProjectCategory[] = [
  'Semua',
  'Sistem Keuangan',
  'Analisis Data',
  'Pengembangan Web',
  'Kajian Akademik',
];

const DEFAULT_PROJECT_IMAGES = [
  {
    label: 'Sistem Informasi Akuntansi (SIA)',
    path: '/assets/projects/project_accounting_systems_1796016891703.jpg',
  },
  {
    label: 'Pembukuan & Audit Spreadsheet',
    path: '/assets/projects/project_spreadsheet_audit_1796016891732.jpg',
  },
  {
    label: 'Kajian Manajemen Informasi',
    path: '/assets/projects/case_study_islamic_information_1792954075916.jpg',
  },
  {
    label: 'Antarmuka Web Modern',
    path: '/assets/projects/project_web_portfolio_ui_1796017633666.jpg',
  },
];

function normalizeCategory(category: string): Exclude<ProjectCategory, 'Semua'> {
  if (category === 'Sistem & Akuntansi' || category === 'Sistem Keuangan') {
    return 'Sistem Keuangan';
  }
  if (category === 'Analisis Data') {
    return 'Analisis Data';
  }
  if (category === 'Pengembangan Web') {
    return 'Pengembangan Web';
  }
  if (category === 'Kajian Akademik') {
    return 'Kajian Akademik';
  }
  return 'Sistem Keuangan';
}

export const ProjectsSection: React.FC = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<ProjectCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const [customProjects, setCustomProjects] = useState<Project[] | null>(() => {
    try {
      const saved = localStorage.getItem(PROJECTS_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as Project[];
    } catch {
      // ignore
    }
    return null;
  });

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [detailTab, setDetailTab] = useState<'overview' | 'principles'>('overview');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] =
    useState<Exclude<ProjectCategory, 'Semua'>>('Sistem Keuangan');
  const [year, setYear] = useState('2026');
  const [role, setRole] = useState('');
  const [toolsInput, setToolsInput] = useState('');
  const [summary, setSummary] = useState('');
  const [imagePath, setImagePath] = useState(DEFAULT_PROJECT_IMAGES[0].path);

  useEffect(() => {
    try {
      if (customProjects !== null) {
        localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(customProjects));
      } else {
        localStorage.removeItem(PROJECTS_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  }, [customProjects]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProjectId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeProjects = useMemo(() => {
    const raw = customProjects ?? t.projects.items;
    return raw.map((proj) => ({
      ...proj,
      category: normalizeCategory(proj.category as string),
    }));
  }, [customProjects, t.projects.items]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      Semua: activeProjects.length,
      'Sistem Keuangan': 0,
      'Analisis Data': 0,
      'Pengembangan Web': 0,
      'Kajian Akademik': 0,
    };
    for (const proj of activeProjects) {
      counts[proj.category] = (counts[proj.category] ?? 0) + 1;
    }
    return counts;
  }, [activeProjects]);

  const filteredProjects = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();
    return activeProjects.filter((p) => {
      const matchesCategory = filter === 'Semua' ? true : p.category === filter;
      if (!matchesCategory) return false;
      if (!normalizedSearch) return true;

      return (
        p.title.toLowerCase().includes(normalizedSearch) ||
        p.subtitle.toLowerCase().includes(normalizedSearch) ||
        p.summary.toLowerCase().includes(normalizedSearch) ||
        p.role.toLowerCase().includes(normalizedSearch) ||
        p.tools.some((tool) => tool.toLowerCase().includes(normalizedSearch))
      );
    });
  }, [activeProjects, filter, searchQuery]);

  const selectedProject = selectedProjectId
    ? activeProjects.find((p) => p.id === selectedProjectId) ?? null
    : null;

  const isFiltered = filter !== 'Semua' || searchQuery.trim().length > 0;

  const resetFilters = () => {
    setFilter('Semua');
    setSearchQuery('');
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setSubtitle('');
    setCategory('Sistem Keuangan');
    setYear('2026');
    setRole('');
    setToolsInput('');
    setSummary('');
    setImagePath(DEFAULT_PROJECT_IMAGES[0].path);
    setIsFormOpen(false);
  };

  const startAdd = () => {
    if (isFormOpen && !editingId) {
      resetForm();
      return;
    }
    setEditingId(null);
    setTitle('');
    setSubtitle('');
    setCategory('Sistem Keuangan');
    setYear('2026');
    setRole('');
    setToolsInput('');
    setSummary('');
    setImagePath(DEFAULT_PROJECT_IMAGES[0].path);
    setIsFormOpen(true);
  };

  const startEdit = (project: Project) => {
    setEditingId(project.id);
    setTitle(project.title);
    setSubtitle(project.subtitle);
    setCategory(normalizeCategory(project.category as string));
    setYear(project.year);
    setRole(project.role);
    setToolsInput(project.tools.join(', '));
    setSummary(project.summary);
    setImagePath(project.image);
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const parsedTools = toolsInput
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    const baseList = activeProjects;

    if (editingId) {
      setCustomProjects(
        baseList.map((proj) =>
          proj.id === editingId
            ? {
                ...proj,
                title: title.trim(),
                subtitle: subtitle.trim() || proj.subtitle,
                category,
                year: year.trim() || '2026',
                role: role.trim() || proj.role,
                tools: parsedTools.length > 0 ? parsedTools : proj.tools,
                summary: summary.trim() || proj.summary,
                image: imagePath,
                isExampleTemplate: false,
              }
            : proj
        )
      );
    } else {
      const cleanSummary = summary.trim() || subtitle.trim() || '—';
      const newProject: Project = {
        id: `custom-proj-${Date.now()}`,
        title: title.trim(),
        subtitle: subtitle.trim() || t.projects.categoryLabels[category],
        category,
        course: t.projects.categoryLabels[category],
        year: year.trim() || '2026',
        role: role.trim() || 'Salwa Jihan Aulia',
        team: 'Salwa Jihan Aulia',
        tools: parsedTools.length > 0 ? parsedTools : ['Sistem Informasi'],
        isExampleTemplate: false,
        image: imagePath,
        objective: cleanSummary,
        results: cleanSummary,
        summary: cleanSummary,
        details: {
          problemContext: cleanSummary,
          deliverables: parsedTools.length > 0 ? parsedTools : [title.trim()],
          impact: cleanSummary,
        },
      };
      setCustomProjects([newProject, ...baseList]);
    }
    resetForm();
  };

  const handleDelete = (id: string) => {
    const baseList = activeProjects;
    setCustomProjects(baseList.filter((p) => p.id !== id));
    if (selectedProjectId === id) setSelectedProjectId(null);
    if (editingId === id) resetForm();
  };

  const handleResetDefaults = () => {
    setCustomProjects(null);
    resetForm();
  };

  const openDetailModal = (project: Project) => {
    setDetailTab('overview');
    setSelectedProjectId(project.id);
  };

  return (
    <section
      id="projects"
      className="py-16 lg:py-24 editorial-paper border-b border-[#E9E2D5] dark:border-[#2A2F2A] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          {/* Header & Add Action */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-mono text-[#315B4D] dark:text-[#A9BBAA] font-medium">
                {t.projects.kicker}
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#252522] dark:text-[#F8F6EF] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.projects.title}
              </h2>
              <p className="text-base text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed">
                {t.projects.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={startAdd}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
            >
              {isFormOpen ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{isFormOpen ? t.projects.closeFormBtn : t.projects.addBtn}</span>
            </button>
          </div>

          {/* Interactive Category Toggle Bar + Tool/Keyword Filter */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2 border-b border-[#E9E2D5] dark:border-[#2A2F2A]">
            <div
              role="tablist"
              aria-label={t.projects.title}
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDE7DA] dark:bg-[#222622] rounded-lg self-start"
            >
              {FILTER_CATEGORIES.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white dark:bg-[#141614] text-[#252522] dark:text-[#F8F6EF] shadow-2xs font-semibold'
                        : 'text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF]'
                    }`}
                  >
                    <span>{t.projects.categoryLabels[cat]}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        active
                          ? 'text-[#315B4D] dark:text-[#A9BBAA]'
                          : 'text-[#7C7970] dark:text-[#8E938B]'
                      }`}
                    >
                      {categoryCounts[cat]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto lg:min-w-[300px]">
              <div className="relative flex-1 lg:w-72">
                <Search className="w-3.5 h-3.5 text-[#7C7970] dark:text-[#8E938B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.projects.searchPlaceholder}
                  aria-label={t.projects.searchPlaceholder}
                  className="w-full pl-8 pr-8 py-2 bg-white dark:bg-[#1B1E1B] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-xs text-[#252522] dark:text-[#F8F6EF] placeholder:text-[#7C7970] dark:placeholder:text-[#8E938B] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={t.projects.resetFilterBtn}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7C7970] hover:text-[#252522] dark:hover:text-[#F8F6EF]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Active Filter Status Summary */}
          {isFiltered && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A5852] dark:text-[#B2B5AE]">
              <span>
                {t.projects.showingPrefix}{' '}
                <strong className="font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF]">
                  {filteredProjects.length}
                </strong>{' '}
                {t.projects.showingSuffix}
                {filter !== 'Semua' ? ` · ${t.projects.categoryLabels[filter]}` : ''}
                {searchQuery.trim() ? ` · “${searchQuery.trim()}”` : ''}
              </span>

              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 font-semibold text-[#315B4D] dark:text-[#A9BBAA] hover:underline"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{t.projects.resetFilterBtn}</span>
              </button>
            </div>
          )}

          {/* Inline Add / Edit Project Form */}
          {isFormOpen && (
            <form
              onSubmit={handleSubmit}
              className="bg-white dark:bg-[#1B1E1B] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-6 space-y-4 text-xs sm:text-sm"
            >
              <div className="flex items-center justify-between border-b border-[#E9E2D5] dark:border-[#2A2F2A] pb-3">
                <span className="font-bold text-[#252522] dark:text-[#F8F6EF]">
                  {editingId ? t.projects.editFormTitle : t.projects.formTitle}
                </span>
                {customProjects !== null && (
                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    className="inline-flex items-center gap-1 text-xs text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t.projects.resetBtn}</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <input
                  type="text"
                  required
                  placeholder={t.projects.titlePlaceholder}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
                <input
                  type="text"
                  placeholder={t.projects.subtitlePlaceholder}
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as Exclude<ProjectCategory, 'Semua'>)
                  }
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                >
                  <option value="Sistem Keuangan">
                    {t.projects.categoryLabels['Sistem Keuangan']}
                  </option>
                  <option value="Analisis Data">
                    {t.projects.categoryLabels['Analisis Data']}
                  </option>
                  <option value="Pengembangan Web">
                    {t.projects.categoryLabels['Pengembangan Web']}
                  </option>
                  <option value="Kajian Akademik">
                    {t.projects.categoryLabels['Kajian Akademik']}
                  </option>
                </select>
                <input
                  type="text"
                  placeholder="2026"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder={t.projects.rolePlaceholder}
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
                <input
                  type="text"
                  placeholder={t.projects.toolsPlaceholder}
                  value={toolsInput}
                  onChange={(e) => setToolsInput(e.target.value)}
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
                <select
                  value={imagePath}
                  onChange={(e) => setImagePath(e.target.value)}
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                >
                  {DEFAULT_PROJECT_IMAGES.map((img) => (
                    <option key={img.path} value={img.path}>
                      {img.label}
                    </option>
                  ))}
                </select>
              </div>

              <textarea
                rows={2}
                placeholder={t.projects.descPlaceholder}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
              />

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-3.5 py-2 text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF]"
                >
                  {t.projects.closeFormBtn}
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{editingId ? t.projects.updateBtn : t.projects.saveBtn}</span>
                </button>
              </div>
            </form>
          )}

          {/* 2-Column Editorial Gallery with Animated Category Filtering */}
          {filteredProjects.length === 0 ? (
            <div className="bg-white dark:bg-[#1B1E1B] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-10 text-center space-y-4">
              <p className="text-sm text-[#5A5852] dark:text-[#B2B5AE]">
                {t.projects.emptyFilterMsg}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.projects.resetFilterBtn}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="group bg-white dark:bg-[#1B1E1B] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] overflow-hidden flex flex-col justify-between hover:border-[#A9BBAA] dark:hover:border-[#4B584C] transition-colors"
                  >
                    <div>
                      {/* Crisp Editorial Thumbnail */}
                      <div
                        onClick={() => openDetailModal(project)}
                        className="relative aspect-[16/10] w-full overflow-hidden bg-[#E9E2D5] dark:bg-[#222622] cursor-pointer"
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#141614]/70 via-[#141614]/15 to-transparent" />
                        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-xs text-[#F8F6EF]">
                          <span className="font-medium tracking-wide">
                            {t.projects.categoryLabels[project.category]}
                          </span>
                          <span className="font-mono tabular-nums opacity-90">{project.year}</span>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-6 space-y-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-1.5 text-[#5A5852] dark:text-[#B2B5AE]">
                            <span className="font-semibold text-[#315B4D] dark:text-[#A9BBAA]">
                              {project.role}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{project.course}</span>
                          </div>

                          {project.isExampleTemplate && (
                            <span className="font-mono text-[11px] text-[#7C7970] dark:text-[#8E938B]">
                              {t.projects.exampleNote}
                            </span>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <h3
                            onClick={() => openDetailModal(project)}
                            className="font-display text-xl font-semibold text-[#252522] dark:text-[#F8F6EF] leading-snug cursor-pointer group-hover:text-[#315B4D] dark:group-hover:text-[#A9BBAA] transition-colors"
                          >
                            {project.title}
                          </h3>
                          <p className="text-sm text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed">
                            {project.summary}
                          </p>
                        </div>

                        {/* Clickable Tool Filter Links (Zero Pill Badges) */}
                        {project.tools.length > 0 && (
                          <div className="pt-1 text-xs text-[#6E6B62] dark:text-[#8E938B] flex flex-wrap items-center gap-x-1.5 gap-y-1">
                            <span className="font-mono text-[#315B4D] dark:text-[#A9BBAA]">
                              {t.projects.toolsLabel}
                            </span>
                            {project.tools.map((tool, index) => (
                              <React.Fragment key={tool}>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSearchQuery((prev) =>
                                      prev.toLowerCase() === tool.toLowerCase() ? '' : tool
                                    )
                                  }
                                  className="text-[#252522] dark:text-[#E2E6DF] font-medium hover:text-[#315B4D] dark:hover:text-[#A9BBAA] hover:underline underline-offset-2 transition-colors"
                                >
                                  {tool}
                                </button>
                                {index < project.tools.length - 1 && (
                                  <span aria-hidden="true">·</span>
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="px-6 py-4 border-t border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => openDetailModal(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#315B4D] dark:text-[#A9BBAA] hover:underline underline-offset-4 transition-colors"
                      >
                        <span>{t.projects.viewDetail}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => startEdit(project)}
                          className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#315B4D] dark:hover:text-[#A9BBAA] rounded-md transition-colors"
                          title={t.projects.editBtn}
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>{t.projects.editBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(project.id)}
                          className="p-1.5 text-[#7C7970] hover:text-red-600 dark:hover:text-red-400 rounded-md transition-colors"
                          aria-label={`Delete ${project.title}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141614]/85 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedProjectId(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] bg-white dark:bg-[#1B1E1B] rounded-2xl shadow-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-[#E9E2D5] dark:border-[#2A2F2A] bg-[#F8F6EF] dark:bg-[#222622] flex items-start justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                  <FolderGit2 className="w-3.5 h-3.5 text-[#315B4D] dark:text-[#A9BBAA]" />
                  <span className="font-medium text-[#315B4D] dark:text-[#A9BBAA]">
                    {t.projects.categoryLabels[selectedProject.category]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{selectedProject.year}</span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#252522] dark:text-[#F8F6EF] leading-snug">
                  {selectedProject.title}
                </h3>
                <p className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                  {selectedProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                className="p-1.5 text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF] hover:bg-[#E9E2D5]/50 dark:hover:bg-[#2E342E] rounded-lg transition-colors shrink-0"
                aria-label={t.projects.closeLabel}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Optional Sub-Tabs for Islamic Info Governance Paper */}
            {selectedProject.details.islamicPrinciples && (
              <div className="px-6 pt-3 border-b border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center gap-4 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setDetailTab('overview')}
                  className={`pb-2.5 border-b-2 transition-colors ${
                    detailTab === 'overview'
                      ? 'border-[#315B4D] dark:border-[#A9BBAA] text-[#315B4D] dark:text-[#A9BBAA]'
                      : 'border-transparent text-[#5A5852] dark:text-[#B2B5AE]'
                  }`}
                >
                  {t.projects.tabOverview}
                </button>
                <button
                  type="button"
                  onClick={() => setDetailTab('principles')}
                  className={`pb-2.5 border-b-2 transition-colors ${
                    detailTab === 'principles'
                      ? 'border-[#315B4D] dark:border-[#A9BBAA] text-[#315B4D] dark:text-[#A9BBAA]'
                      : 'border-transparent text-[#5A5852] dark:text-[#B2B5AE]'
                  }`}
                >
                  {t.projects.tabPrinciples}
                </button>
              </div>
            )}

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {detailTab === 'overview' ? (
                <>
                  <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#E9E2D5] dark:bg-[#222622] border border-[#E9E2D5] dark:border-[#2A2F2A]">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-[#F8F6EF] dark:bg-[#222622] p-4 rounded-xl border border-[#E9E2D5] dark:border-[#2A2F2A]">
                    <div>
                      <span className="font-mono text-[#315B4D] dark:text-[#A9BBAA]">
                        {t.projects.roleLabel}
                      </span>
                      <div className="font-semibold text-[#252522] dark:text-[#F8F6EF] mt-0.5">
                        {selectedProject.role} · {selectedProject.team}
                      </div>
                    </div>
                    <div>
                      <span className="font-mono text-[#315B4D] dark:text-[#A9BBAA]">
                        {t.projects.toolsLabel}
                      </span>
                      <div className="font-semibold text-[#252522] dark:text-[#F8F6EF] mt-0.5">
                        {selectedProject.tools.join(' · ')}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#315B4D] dark:text-[#A9BBAA]">
                      {t.projects.problemTitle}
                    </h4>
                    <p className="text-sm text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed">
                      {selectedProject.details.problemContext}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-[#EEF3EE] dark:bg-[#19221B] border border-[#D4DFD5] dark:border-[#2B372D] space-y-1.5">
                      <div className="text-xs font-mono text-[#315B4D] dark:text-[#A9BBAA]">
                        {t.projects.objectiveLabel}
                      </div>
                      <p className="text-sm text-[#252522] dark:text-[#E5ECE6] leading-relaxed">
                        {selectedProject.objective}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-[#F4EFE5] dark:bg-[#201E19] border border-[#E9E2D5] dark:border-[#333028] space-y-1.5">
                      <div className="text-xs font-mono text-[#5B5242] dark:text-[#D9CEBC]">
                        {t.projects.resultsLabel}
                      </div>
                      <p className="text-sm text-[#252522] dark:text-[#EBE5DA] leading-relaxed">
                        {selectedProject.results}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#315B4D] dark:text-[#A9BBAA]">
                      {t.projects.deliverablesTitle}
                    </h4>
                    <ul className="space-y-2 text-sm text-[#252522] dark:text-[#E2E6DF]">
                      {selectedProject.details.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#315B4D] dark:text-[#A9BBAA] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F8F6EF] dark:bg-[#222622] border border-[#E9E2D5] dark:border-[#2A2F2A] space-y-1">
                    <div className="text-xs font-mono text-[#315B4D] dark:text-[#A9BBAA]">
                      {t.projects.impactLabel}
                    </div>
                    <p className="text-sm text-[#252522] dark:text-[#E2E6DF] leading-relaxed">
                      {selectedProject.details.impact}
                    </p>
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedProject.details.islamicPrinciples?.map((principle, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-xl bg-[#F8F6EF] dark:bg-[#222622] border border-[#E9E2D5] dark:border-[#2A2F2A] space-y-2"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="font-display text-base font-semibold text-[#315B4D] dark:text-[#A9BBAA]">
                          {principle.name}
                        </h4>
                        {principle.arabic && (
                          <span className="text-[11px] font-mono text-[#6E6B62] dark:text-[#8E938B]">
                            {principle.arabic}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#252522] dark:text-[#E2E6DF] leading-relaxed">
                        {principle.meaning}
                      </p>
                      <div className="pt-2 border-t border-[#E9E2D5] dark:border-[#2F352F] text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                        <span className="font-semibold text-[#315B4D] dark:text-[#A9BBAA] block mb-0.5">
                          {t.projects.applicationLabel}
                        </span>
                        {principle.applicationInIT}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 border-t border-[#E9E2D5] dark:border-[#2A2F2A] bg-[#F8F6EF] dark:bg-[#222622] flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                className="px-4 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors"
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
