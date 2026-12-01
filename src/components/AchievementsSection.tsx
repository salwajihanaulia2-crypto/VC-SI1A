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

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDocId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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
    <section
      id="certificates"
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
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-mono text-[#315B4D] dark:text-[#A9BBAA] font-medium">
                {t.achievements.kicker}
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#252522] dark:text-[#F8F6EF] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.achievements.title}
              </h2>
              <p className="text-base text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed">
                {t.achievements.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2EDE3] dark:bg-[#222622] rounded-lg">
                {(['Semua', 'Sertifikat', 'Akademik', 'Non-Akademik'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                      filter === tab
                        ? 'bg-white dark:bg-[#141614] text-[#252522] dark:text-[#F8F6EF] shadow-2xs font-semibold'
                        : 'text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF]'
                    }`}
                  >
                    {tabLabel(tab)} ({counts[tab]})
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsAdding(!isAdding)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{isAdding ? t.achievements.closeFormBtn : t.achievements.addBtn}</span>
              </button>
            </div>
          </div>

          {/* Highlight Summary Bar */}
          <div className="bg-[#F8F6EF] dark:bg-[#222622] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {t.achievements.summaryHighlights.map((hl, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-xs font-mono text-[#315B4D] dark:text-[#A9BBAA]">{hl.kicker}</div>
                <div className="text-sm font-bold text-[#252522] dark:text-[#F8F6EF] tabular-nums">
                  {hl.title}
                </div>
                <div className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">{hl.subtitle}</div>
              </div>
            ))}
          </div>

          {/* Add Form */}
          {isAdding && (
            <form
              onSubmit={handleAdd}
              className="bg-[#F8F6EF] dark:bg-[#222622] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-6 space-y-4 text-xs sm:text-sm"
            >
              <div className="flex items-center justify-between border-b border-[#E9E2D5] dark:border-[#2A2F2A] pb-3">
                <span className="font-bold text-[#252522] dark:text-[#F8F6EF]">
                  {t.achievements.formTitle}
                </span>
                {customItems.length > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 text-xs text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF]"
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
                  className="px-3 py-2 bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
                <input
                  type="text"
                  required
                  placeholder={t.achievements.issuerPlaceholder}
                  value={issuer}
                  onChange={(e) => setIssuer(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
                <input
                  type="text"
                  placeholder={t.achievements.yearPlaceholder}
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as AchievementItem['category'])}
                  className="px-3 py-2 bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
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
                className="w-full px-3 py-2 bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
              />
              <textarea
                rows={2}
                placeholder={t.achievements.descPlaceholder}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.achievements.saveBtn}</span>
                </button>
              </div>
            </form>
          )}

          {/* Editorial Certificate & Awards Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border bg-[#F8F6EF] dark:bg-[#222622] border-[#E9E2D5] dark:border-[#2A2F2A] overflow-hidden flex flex-col justify-between hover:border-[#A9BBAA] dark:hover:border-[#4B584C] transition-colors"
              >
                <div>
                  {/* Framed Certificate Scan Preview */}
                  {item.certificateImage && (
                    <div
                      onClick={() => openDocumentModal(item)}
                      className="relative aspect-[16/10] w-full bg-[#EDE7DA] dark:bg-[#181B18] border-b border-[#E9E2D5] dark:border-[#2A2F2A] overflow-hidden cursor-pointer group"
                      title={t.achievements.viewDoc}
                    >
                      <img
                        src={item.certificateImage}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 dark:bg-[#1B1E1B]/95 text-[#252522] dark:text-[#F8F6EF] text-xs font-semibold shadow-sm border border-[#E9E2D5] dark:border-[#2A2F2A] group-hover:bg-[#315B4D] group-hover:text-[#F8F6EF] dark:group-hover:bg-[#A9BBAA] dark:group-hover:text-[#141614] transition-colors">
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>{t.achievements.viewDoc}</span>
                      </span>
                    </div>
                  )}

                  <div className="p-6 space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                          <Award className="w-3.5 h-3.5 text-[#315B4D] dark:text-[#A9BBAA] shrink-0" />
                          <span className="font-medium text-[#315B4D] dark:text-[#A9BBAA]">
                            {t.achievements.categoryLabels[item.category]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{item.year}</span>
                        </div>
                        <h3 className="text-base font-bold text-[#252522] dark:text-[#F8F6EF] leading-snug">
                          {item.title}
                        </h3>
                        <div className="text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE]">
                          {item.issuer}
                        </div>
                      </div>

                      {item.id.startsWith('custom-ach-') && (
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          className="p-1.5 text-[#7C7970] hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {(item.credentialNumber || item.validUntil) && (
                      <div
                        className="text-[11px] font-mono text-[#5A5852] dark:text-[#B2B5AE] bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg px-3 py-1.5 space-y-0.5"
                        dir="ltr"
                      >
                        {item.credentialNumber && <div>{item.credentialNumber}</div>}
                        {item.validUntil && (
                          <div className="text-[#252522] dark:text-[#E5ECE6]">{item.validUntil}</div>
                        )}
                      </div>
                    )}

                    <p className="text-sm text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {item.certificateImage && (
                  <div className="px-6 py-3.5 border-t border-[#E9E2D5] dark:border-[#2F352F] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => openDocumentModal(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#315B4D] dark:text-[#A9BBAA] hover:underline underline-offset-4 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{t.achievements.viewDoc}</span>
                    </button>

                    <a
                      href={item.certificateImage}
                      download={`${item.id}.jpg`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF] transition-colors"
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141614]/85 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveDocId(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] bg-white dark:bg-[#1B1E1B] rounded-2xl shadow-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-between gap-4 bg-[#F8F6EF] dark:bg-[#222622]">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-[#252522] dark:text-[#F8F6EF] truncate">
                  {activeDocModal.title}
                </h3>
                <p className="text-xs text-[#5A5852] dark:text-[#B2B5AE] truncate">
                  {activeDocModal.issuer} · {activeDocModal.year}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsZoomed(!isZoomed)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#252522] dark:text-[#F8F6EF] bg-white dark:bg-[#141614] hover:bg-[#E9E2D5]/50 dark:hover:bg-[#2E342E] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg transition-colors"
                >
                  {isZoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
                  <span className="hidden sm:inline">
                    {isZoomed ? t.achievements.zoomOut : t.achievements.zoomIn}
                  </span>
                </button>
                <a
                  href={personalInfo.certificatesPdfPath}
                  download="Kumpulan_Sertifikat_Salwa_Jihan_Aulia.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.achievements.downloadPdf}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveDocId(null)}
                  className="p-1.5 text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF] hover:bg-[#E9E2D5]/50 dark:hover:bg-[#2E342E] rounded-lg transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#141614] p-4 sm:p-6 flex items-center justify-center">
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

            <div className="px-5 py-3 border-t border-[#E9E2D5] dark:border-[#2A2F2A] bg-[#F8F6EF] dark:bg-[#222622] flex items-center justify-between gap-4 text-xs">
              <button
                type="button"
                onClick={() => navigateDocument(-1)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 font-semibold text-[#252522] dark:text-[#F8F6EF] bg-white dark:bg-[#141614] hover:bg-[#E9E2D5]/50 dark:hover:bg-[#2E342E] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{t.achievements.prevDoc}</span>
              </button>

              <span className="font-mono text-[#5A5852] dark:text-[#B2B5AE] tabular-nums">
                {t.achievements.docCounterLabel}{' '}
                {docItems.findIndex((i) => i.id === activeDocModal.id) + 1} / {docItems.length}
              </span>

              <button
                type="button"
                onClick={() => navigateDocument(1)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 font-semibold text-[#252522] dark:text-[#F8F6EF] bg-white dark:bg-[#141614] hover:bg-[#E9E2D5]/50 dark:hover:bg-[#2E342E] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg transition-colors"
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
