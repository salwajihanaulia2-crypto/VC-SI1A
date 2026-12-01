import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Plus,
  Trash2,
  RotateCcw,
  Edit3,
  Eye,
  X,
  Download,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { AchievementItem } from '../types';
import { useLanguage } from '../context/LanguageContext';

const CUSTOM_ACH_STORAGE_KEY = 'salwa_custom_achievements_v1';

export const AchievementsSection: React.FC = () => {
  const { t } = useLanguage();

  const [customItems, setCustomItems] = useState<AchievementItem[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_ACH_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as AchievementItem[];
    } catch {
      // ignore
    }
    return [];
  });

  const [filter, setFilter] = useState<'Semua' | 'Sertifikat' | 'Akademik' | 'Non-Akademik'>('Semua');
  const [isAdding, setIsAdding] = useState(false);
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [year, setYear] = useState('2026');
  const [category, setCategory] = useState<AchievementItem['category']>('Sertifikat');
  const [credentialNumber, setCredentialNumber] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_ACH_STORAGE_KEY, JSON.stringify(customItems));
    } catch {
      // ignore
    }
  }, [customItems]);

  const allItems = [...customItems, ...t.achievements.items];
  const filteredItems = allItems.filter((it) => (filter === 'Semua' ? true : it.category === filter));
  const docItems = allItems.filter((it) => Boolean(it.certificateImage));
  const activeDocModal = activeDocId ? docItems.find((i) => i.id === activeDocId) ?? null : null;

  const counts = {
    Semua: allItems.length,
    Sertifikat: allItems.filter((i) => i.category === 'Sertifikat').length,
    Akademik: allItems.filter((i) => i.category === 'Akademik').length,
    'Non-Akademik': allItems.filter((i) => i.category === 'Non-Akademik').length,
  };

  const tabLabel = (tab: 'Semua' | 'Sertifikat' | 'Akademik' | 'Non-Akademik') =>
    tab === 'Semua' ? t.achievements.allLabel : t.achievements.categoryLabels[tab];

  const openDocumentModal = (item: AchievementItem) => {
    setIsZoomed(false);
    setActiveDocId(item.id);
  };

  const navigateDocument = (direction: -1 | 1) => {
    if (!activeDocModal || docItems.length === 0) return;
    const currentIndex = docItems.findIndex((i) => i.id === activeDocModal.id);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + direction + docItems.length) % docItems.length;
    setIsZoomed(false);
    setActiveDocId(docItems[nextIndex].id);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !issuer.trim()) return;
    const newItem: AchievementItem = {
      id: `custom-ach-${Date.now()}`,
      title: title.trim(),
      issuer: issuer.trim(),
      year: year.trim() || '2026',
      category,
      credentialNumber: credentialNumber.trim() || undefined,
      description: description.trim() || '—',
      isPlaceholder: false,
    };
    setCustomItems((prev) => [newItem, ...prev]);
    setTitle('');
    setIssuer('');
    setCredentialNumber('');
    setDescription('');
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    setCustomItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleReset = () => {
    setCustomItems([]);
    try {
      localStorage.removeItem(CUSTOM_ACH_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <section id="achievements" className="py-16 lg:py-24 bg-white border-y border-slate-200/80">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-10"
        >
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-mono text-blue-700 font-medium">
                {t.achievements.kicker}
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.achievements.title}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {t.achievements.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(['Semua', 'Sertifikat', 'Akademik', 'Non-Akademik'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      filter === tab
                        ? 'bg-white text-slate-950 shadow-2xs font-semibold'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {tabLabel(tab)} ({counts[tab]})
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsAdding(!isAdding)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-950 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{isAdding ? t.achievements.closeFormBtn : t.achievements.addBtn}</span>
              </button>
            </div>
          </div>

          {/* Highlight Summary Bar */}
          <div className="bg-[#FAFAF9] rounded-2xl border border-slate-200/90 p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {t.achievements.summaryHighlights.map((hl, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-xs font-mono text-blue-700">{hl.kicker}</div>
                <div className="text-sm font-bold text-slate-950 tabular-nums">{hl.title}</div>
                <div className="text-xs text-slate-500">{hl.subtitle}</div>
              </div>
            ))}
          </div>

          {/* Add Form */}
          {isAdding && (
            <form
              onSubmit={handleAdd}
              className="bg-[#FAFAF9] rounded-2xl border border-slate-200 p-6 space-y-4 text-xs sm:text-sm"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <span className="font-bold text-slate-950">{t.achievements.formTitle}</span>
                {customItems.length > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t.achievements.resetBtn}</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <input
                  type="text"
                  required
                  placeholder={t.achievements.titlePlaceholder}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-hidden focus:border-blue-700"
                />
                <input
                  type="text"
                  required
                  placeholder={t.achievements.issuerPlaceholder}
                  value={issuer}
                  onChange={(e) => setIssuer(e.target.value)}
                  className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-hidden focus:border-blue-700"
                />
                <input
                  type="text"
                  placeholder={t.achievements.yearPlaceholder}
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-hidden focus:border-blue-700"
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as AchievementItem['category'])}
                  className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-hidden focus:border-blue-700"
                >
                  <option value="Sertifikat">{t.achievements.categoryLabels.Sertifikat}</option>
                  <option value="Akademik">{t.achievements.categoryLabels.Akademik}</option>
                  <option value="Non-Akademik">{t.achievements.categoryLabels['Non-Akademik']}</option>
                </select>
              </div>
              <input
                type="text"
                placeholder={t.achievements.credPlaceholder}
                value={credentialNumber}
                onChange={(e) => setCredentialNumber(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-hidden focus:border-blue-700"
              />
              <textarea
                rows={2}
                placeholder={t.achievements.descPlaceholder}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-hidden focus:border-blue-700"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.achievements.saveBtn}</span>
                </button>
              </div>
            </form>
          )}

          {/* Clean 2-Column Certificates & Awards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-2xl border bg-[#FAFAF9] border-slate-200/90 flex flex-col justify-between space-y-4 hover:border-slate-300 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <Award className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                        <span className="font-medium text-blue-700">
                          {t.achievements.categoryLabels[item.category]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{item.year}</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-950 leading-snug">{item.title}</h3>
                      <div className="text-xs font-medium text-slate-600">{item.issuer}</div>
                    </div>

                    {item.id.startsWith('custom-ach-') && (
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {(item.credentialNumber || item.validUntil) && (
                    <div
                      className="text-[11px] font-mono text-slate-500 bg-white border border-slate-200/80 rounded-lg px-3 py-1.5 space-y-0.5"
                      dir="ltr"
                    >
                      {item.credentialNumber && <div>{item.credentialNumber}</div>}
                      {item.validUntil && <div className="text-slate-600">{item.validUntil}</div>}
                    </div>
                  )}

                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>

                {item.certificateImage && (
                  <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => openDocumentModal(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{t.achievements.viewDoc}</span>
                    </button>

                    <a
                      href={item.certificateImage}
                      download={`${item.id}.jpg`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{t.achievements.downloadImg}</span>
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* High-Resolution Certificate Image Lightbox Modal */}
      {activeDocModal && activeDocModal.certificateImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveDocId(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4 bg-[#FAFAF9]">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-slate-950 truncate">
                  {activeDocModal.title}
                </h3>
                <p className="text-xs text-slate-500 truncate">
                  {activeDocModal.issuer} · {activeDocModal.year}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsZoomed(!isZoomed)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors"
                >
                  {isZoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
                  <span className="hidden sm:inline">
                    {isZoomed ? t.achievements.zoomOut : t.achievements.zoomIn}
                  </span>
                </button>
                <a
                  href={personalInfo.certificatesPdfPath}
                  download="Kumpulan_Sertifikat_Salwa_Jihan_Aulia.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-950 hover:bg-blue-700 rounded-lg transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.achievements.downloadPdf}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveDocId(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-slate-200 rounded-lg transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-slate-900 p-4 sm:p-6 flex items-center justify-center">
              <img
                src={activeDocModal.certificateImage}
                alt={activeDocModal.title}
                referrerPolicy="no-referrer"
                onClick={() => setIsZoomed(!isZoomed)}
                className={`rounded-lg shadow-xl cursor-zoom-in transition-all duration-200 ${
                  isZoomed
                    ? 'w-full max-w-none cursor-zoom-out'
                    : 'max-h-[68vh] w-auto object-contain'
                }`}
              />
            </div>

            <div className="px-5 py-3 border-t border-slate-200 bg-[#FAFAF9] flex items-center justify-between gap-4 text-xs">
              <button
                type="button"
                onClick={() => navigateDocument(-1)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{t.achievements.prevDoc}</span>
              </button>

              <span className="font-mono text-slate-500 tabular-nums">
                {t.achievements.docCounterLabel}{' '}
                {docItems.findIndex((i) => i.id === activeDocModal.id) + 1} / {docItems.length}
              </span>

              <button
                type="button"
                onClick={() => navigateDocument(1)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors"
              >
                <span>{t.achievements.nextDoc}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
