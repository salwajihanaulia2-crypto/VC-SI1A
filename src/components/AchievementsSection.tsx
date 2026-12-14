import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion } from 'motion/react';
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
  Maximize2,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { AchievementItem } from '../types';
import { useLanguage } from '../context/LanguageContext';

const CUSTOM_ACH_STORAGE_KEY = 'salwa_custom_achievements_v1';

interface GalleryMote {
  left: string;
  top: string;
  size: number;
  dx: string;
  dy: string;
  dur: string;
  tone: 'gold' | 'sage';
}

const GALLERY_MOTES: GalleryMote[] = [
  { left: '7%', top: '14%', size: 5, dx: '16px', dy: '-24px', dur: '13s', tone: 'gold' },
  { left: '19%', top: '62%', size: 4, dx: '-12px', dy: '-18px', dur: '16s', tone: 'sage' },
  { left: '34%', top: '22%', size: 6, dx: '18px', dy: '14px', dur: '18s', tone: 'gold' },
  { left: '52%', top: '11%', size: 4, dx: '-14px', dy: '-20px', dur: '14s', tone: 'sage' },
  { left: '68%', top: '34%', size: 5, dx: '12px', dy: '-26px', dur: '15s', tone: 'gold' },
  { left: '84%', top: '19%', size: 6, dx: '-16px', dy: '16px', dur: '17s', tone: 'sage' },
  { left: '91%', top: '58%', size: 4, dx: '-10px', dy: '-22px', dur: '13s', tone: 'gold' },
  { left: '26%', top: '84%', size: 5, dx: '14px', dy: '-16px', dur: '19s', tone: 'gold' },
  { left: '74%', top: '79%', size: 5, dx: '-14px', dy: '-20px', dur: '15s', tone: 'sage' },
];

interface TiltCardProps {
  children: React.ReactNode;
  floatVariant: 'a' | 'b' | 'c';
  reducedMotion: boolean;
  className?: string;
}

const GalleryTiltCard: React.FC<TiltCardProps> = ({
  children,
  floatVariant,
  reducedMotion,
  className = '',
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setIsCoarsePointer(window.matchMedia('(pointer: coarse)').matches);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isCoarsePointer) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 7.5;
    const ry = (px - 0.5) * 9.5;
    const sx = (0.5 - px) * 18;
    const sy = (0.5 - py) * 14;

    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--scale', '1.018');
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--sx', `${sx.toFixed(1)}px`);
    el.style.setProperty('--sy', `${sy.toFixed(1)}px`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--scale', '1');
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '35%');
    el.style.setProperty('--sx', '0px');
    el.style.setProperty('--sy', '0px');
  };

  const floatClass = reducedMotion
    ? ''
    : floatVariant === 'a'
      ? 'gallery-float-a'
      : floatVariant === 'b'
        ? 'gallery-float-b'
        : 'gallery-float-c';

  return (
    <div className={`gallery-perspective ${floatClass} ${className}`}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="gallery-tilt-card relative h-full rounded-2xl bg-white/95 dark:bg-[#1B1E1B]/95 border border-[#DFD6C5] dark:border-[#2E342E] hover:border-[#C6A45C] dark:hover:border-[#C6A45C]/70 overflow-hidden flex flex-col justify-between group"
      >
        {/* Cursor-tracked ambient edge & surface spotlight */}
        <div
          aria-hidden="true"
          className="gallery-spotlight pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        />
        {children}
      </div>
    </div>
  );
};

export const AchievementsSection: React.FC = () => {
  const { t } = useLanguage();
  const prefersReducedMotion = Boolean(useReducedMotion());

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
  const [stageIndex, setStageIndex] = useState(0);

  const stageTouchStartX = useRef<number | null>(null);
  const modalTouchStartX = useRef<number | null>(null);
  const stageCenterRef = useRef<HTMLDivElement | null>(null);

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

  const safeStageIndex = docItems.length > 0 ? stageIndex % docItems.length : 0;

  const navigateDocument = useCallback(
    (direction: -1 | 1) => {
      if (!activeDocId || docItems.length === 0) return;
      const currentIndex = docItems.findIndex((i) => i.id === activeDocId);
      if (currentIndex === -1) return;
      const nextIndex = (currentIndex + direction + docItems.length) % docItems.length;
      setIsZoomed(false);
      setActiveDocId(docItems[nextIndex].id);
    },
    [activeDocId, docItems]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!activeDocId) return;
      if (e.key === 'Escape') {
        setActiveDocId(null);
      } else if (e.key === 'ArrowLeft') {
        navigateDocument(-1);
      } else if (e.key === 'ArrowRight') {
        navigateDocument(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDocId, navigateDocument]);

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

  const shiftStage = (dir: -1 | 1) => {
    if (docItems.length === 0) return;
    setStageIndex((prev) => (prev + dir + docItems.length) % docItems.length);
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const el = stageCenterRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 7;
    const ry = (px - 0.5) * 9;
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--scale', '1.02');
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  };

  const handleStageMouseLeave = () => {
    const el = stageCenterRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--scale', '1');
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '35%');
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

  const activeStageItem = docItems[safeStageIndex];
  const prevStageItem =
    docItems.length > 1
      ? docItems[(safeStageIndex - 1 + docItems.length) % docItems.length]
      : null;
  const nextStageItem =
    docItems.length > 1 ? docItems[(safeStageIndex + 1) % docItems.length] : null;

  return (
    <section
      id="certificates"
      className="relative overflow-hidden py-16 lg:py-24 bg-[#F8F6EF] dark:bg-[#141614] border-b border-[#E9E2D5] dark:border-[#2A2F2A] transition-colors duration-300"
    >
      {/* Subtle Museum Gallery Lighting & Floating Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[920px] h-[460px] rounded-full opacity-60 dark:opacity-35 blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(198,164,92,0.22) 0%, rgba(169,187,170,0.16) 45%, transparent 72%)',
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-[520px] h-[380px] rounded-full opacity-45 dark:opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at center, rgba(49,91,77,0.14) 0%, transparent 70%)',
          }}
        />
        {!prefersReducedMotion &&
          GALLERY_MOTES.map((mote, idx) => (
            <span
              key={idx}
              className={`gallery-mote absolute rounded-full ${
                mote.tone === 'gold'
                  ? 'bg-[#C6A45C]/45 dark:bg-[#C6A45C]/35'
                  : 'bg-[#315B4D]/30 dark:bg-[#A9BBAA]/30'
              }`}
              style={
                {
                  left: mote.left,
                  top: mote.top,
                  width: `${mote.size}px`,
                  height: `${mote.size}px`,
                  '--dx': mote.dx,
                  '--dy': mote.dy,
                  '--dur': mote.dur,
                } as React.CSSProperties
              }
            />
          ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-12"
        >
          {/* Editorial Gallery Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono text-[#315B4D] dark:text-[#A9BBAA] font-medium">
                <span className="inline-block w-6 h-px bg-[#C6A45C]" aria-hidden="true" />
                <span>{t.achievements.kicker}</span>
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
              <button
                type="button"
                onClick={() => setIsAdding(!isAdding)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-xs cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{isAdding ? t.achievements.closeFormBtn : t.achievements.addBtn}</span>
              </button>
            </div>
          </div>

          {/* Highlight Summary Bar */}
          <div className="bg-white/90 dark:bg-[#1B1E1B]/90 backdrop-blur-xs rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-6 shadow-2xs">
            {t.achievements.summaryHighlights.map((hl, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-xs font-mono text-[#315B4D] dark:text-[#C6A45C]">{hl.kicker}</div>
                <div className="text-sm font-bold text-[#252522] dark:text-[#F8F6EF] tabular-nums">
                  {hl.title}
                </div>
                <div className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">{hl.subtitle}</div>
              </div>
            ))}
          </div>

          {/* Interactive 3D Spatial Certificate Carousel Stage */}
          {activeStageItem && (
            <div className="rounded-3xl bg-white/80 dark:bg-[#191C19]/85 backdrop-blur-xs border border-[#DFD6C5] dark:border-[#2E342E] p-5 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="text-xs font-mono text-[#315B4D] dark:text-[#C6A45C] font-semibold">
                    {t.achievements.galleryStageKicker}
                  </div>
                  <p className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                    {t.achievements.galleryStageHint}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => shiftStage(-1)}
                    aria-label={t.achievements.prevSlide}
                    className="p-2 rounded-lg bg-[#F8F6EF] dark:bg-[#222622] border border-[#E9E2D5] dark:border-[#2A2F2A] text-[#252522] dark:text-[#F8F6EF] hover:border-[#315B4D] dark:hover:border-[#C6A45C] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-2.5 text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE] tabular-nums">
                    {safeStageIndex + 1} / {docItems.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => shiftStage(1)}
                    aria-label={t.achievements.nextSlide}
                    className="p-2 rounded-lg bg-[#F8F6EF] dark:bg-[#222622] border border-[#E9E2D5] dark:border-[#2A2F2A] text-[#252522] dark:text-[#F8F6EF] hover:border-[#315B4D] dark:hover:border-[#C6A45C] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 3D Perspective Stage */}
              <div
                className="gallery-perspective relative min-h-[300px] sm:min-h-[370px] flex items-center justify-center py-4 select-none"
                onTouchStart={(e) => {
                  stageTouchStartX.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (stageTouchStartX.current === null) return;
                  const diff = (e.changedTouches[0]?.clientX ?? 0) - stageTouchStartX.current;
                  stageTouchStartX.current = null;
                  if (Math.abs(diff) > 42) {
                    shiftStage(diff < 0 ? 1 : -1);
                  }
                }}
              >
                {/* Left Flanking Angled Certificate Frame */}
                {prevStageItem && (
                  <button
                    type="button"
                    onClick={() => shiftStage(-1)}
                    aria-label={prevStageItem.title}
                    className="hidden lg:block absolute left-3 xl:left-8 w-[240px] xl:w-[270px] opacity-65 hover:opacity-90 transition-all duration-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#315B4D]"
                    style={{
                      transform: prefersReducedMotion
                        ? 'scale(0.86)'
                        : 'translateX(0) translateZ(-90px) rotateY(22deg) scale(0.86)',
                    }}
                  >
                    <div className="p-2.5 rounded-xl bg-[#F8F6EF] dark:bg-[#222622] border border-[#C6A45C]/45 shadow-lg">
                      <div className="aspect-[16/11] bg-white dark:bg-[#141614] rounded-lg overflow-hidden p-1.5 border border-[#E9E2D5] dark:border-[#2A2F2A]">
                        <img
                          src={prevStageItem.certificateImage}
                          alt={prevStageItem.title}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                  </button>
                )}

                {/* Center Elevated Hero Certificate Frame */}
                <div
                  className={`relative z-20 w-full max-w-[520px] ${
                    prefersReducedMotion ? '' : 'gallery-float-a'
                  }`}
                >
                  <div
                    ref={stageCenterRef}
                    onMouseMove={handleStageMouseMove}
                    onMouseLeave={handleStageMouseLeave}
                    onClick={() => openDocumentModal(activeStageItem)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openDocumentModal(activeStageItem);
                      }
                    }}
                    className="gallery-tilt-card relative rounded-2xl bg-[#F8F6EF] dark:bg-[#222622] p-3 sm:p-4 border-2 border-[#C6A45C]/65 dark:border-[#C6A45C]/50 cursor-pointer group"
                  >
                    <div
                      aria-hidden="true"
                      className="gallery-spotlight pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
                    />

                    {/* Inner Forest Green + Gold Museum Matboard */}
                    <div className="gallery-sheen-layer rounded-xl bg-white dark:bg-[#141614] p-2 sm:p-3 border border-[#315B4D]/25 dark:border-[#A9BBAA]/25">
                      <div className="aspect-[16/10] w-full flex items-center justify-center bg-[#FAF8F3] dark:bg-[#121412] rounded-lg overflow-hidden">
                        <img
                          src={activeStageItem.certificateImage}
                          alt={activeStageItem.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                    </div>

                    {/* Active Piece Caption Strip */}
                    <div className="mt-3.5 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[11px] font-mono text-[#315B4D] dark:text-[#C6A45C]">
                          <span>{t.achievements.categoryLabels[activeStageItem.category]}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{activeStageItem.year}</span>
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-[#252522] dark:text-[#F8F6EF] truncate">
                          {activeStageItem.title}
                        </h3>
                        <p className="text-xs text-[#5A5852] dark:text-[#B2B5AE] truncate">
                          {activeStageItem.issuer}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#315B4D] dark:bg-[#A9BBAA] text-[#F8F6EF] dark:text-[#141614] text-xs font-semibold whitespace-nowrap shrink-0 self-start sm:self-center">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>{t.achievements.viewDoc}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Flanking Angled Certificate Frame */}
                {nextStageItem && docItems.length > 2 && (
                  <button
                    type="button"
                    onClick={() => shiftStage(1)}
                    aria-label={nextStageItem.title}
                    className="hidden lg:block absolute right-3 xl:right-8 w-[240px] xl:w-[270px] opacity-65 hover:opacity-90 transition-all duration-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#315B4D]"
                    style={{
                      transform: prefersReducedMotion
                        ? 'scale(0.86)'
                        : 'translateX(0) translateZ(-90px) rotateY(-22deg) scale(0.86)',
                    }}
                  >
                    <div className="p-2.5 rounded-xl bg-[#F8F6EF] dark:bg-[#222622] border border-[#C6A45C]/45 shadow-lg">
                      <div className="aspect-[16/11] bg-white dark:bg-[#141614] rounded-lg overflow-hidden p-1.5 border border-[#E9E2D5] dark:border-[#2A2F2A]">
                        <img
                          src={nextStageItem.certificateImage}
                          alt={nextStageItem.title}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                  </button>
                )}
              </div>

              {/* Carousel Dots + Tap Hint */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-1.5">
                  {docItems.map((docItem, idx) => (
                    <button
                      key={docItem.id}
                      type="button"
                      onClick={() => setStageIndex(idx)}
                      aria-label={docItem.title}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === safeStageIndex
                          ? 'w-7 bg-[#315B4D] dark:bg-[#C6A45C]'
                          : 'w-2 bg-[#D6CEBE] dark:bg-[#3A403A] hover:bg-[#315B4D]/50 dark:hover:bg-[#A9BBAA]/60'
                      }`}
                    />
                  ))}
                </div>

                <span className="text-[11px] text-[#6E6B62] dark:text-[#9CA199]">
                  {t.achievements.tapHint}
                </span>
              </div>
            </div>
          )}

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDE6D8] dark:bg-[#222622] rounded-lg border border-[#E2DAC9] dark:border-[#2A2F2A]">
              {(['Semua', 'Sertifikat', 'Akademik', 'Non-Akademik'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                    filter === tab
                      ? 'bg-white dark:bg-[#141614] text-[#252522] dark:text-[#F8F6EF] shadow-2xs font-semibold'
                      : 'text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF]'
                  }`}
                >
                  {tabLabel(tab)} ({counts[tab]})
                </button>
              ))}
            </div>
          </div>

          {/* Add Certificate Form */}
          {isAdding && (
            <form
              onSubmit={handleAdd}
              className="bg-white dark:bg-[#1B1E1B] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-6 space-y-4 text-xs sm:text-sm shadow-xs"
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
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
                <input
                  type="text"
                  required
                  placeholder={t.achievements.issuerPlaceholder}
                  value={issuer}
                  onChange={(e) => setIssuer(e.target.value)}
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
                <input
                  type="text"
                  placeholder={t.achievements.yearPlaceholder}
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as AchievementItem['category'])}
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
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
                className="w-full px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
              />
              <textarea
                rows={2}
                placeholder={t.achievements.descPlaceholder}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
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

          {/* Staggered 3D Floating Certificate Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
            {filteredItems.map((item, idx) => {
              const floatVariant = idx % 3 === 0 ? 'a' : idx % 3 === 1 ? 'b' : 'c';
              return (
                <motion.div
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : Math.min(idx * 0.055, 0.28),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <GalleryTiltCard
                    floatVariant={floatVariant}
                    reducedMotion={prefersReducedMotion}
                  >
                    <div className="relative z-20">
                      {/* Authentic Certificate Mounted Inside Ivory & Gold Museum Matboard */}
                      {item.certificateImage && (
                        <div
                          onClick={() => openDocumentModal(item)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              openDocumentModal(item);
                            }
                          }}
                          className="p-3 sm:p-3.5 bg-[#F2ECE0] dark:bg-[#161916] border-b border-[#E4DBCA] dark:border-[#2A2F2A] cursor-pointer"
                          title={t.achievements.viewDoc}
                        >
                          <div className="gallery-sheen-layer relative aspect-[16/10] w-full rounded-xl bg-white dark:bg-[#121412] p-2 border border-[#C6A45C]/45 dark:border-[#C6A45C]/35 shadow-inner overflow-hidden">
                            <img
                              src={item.certificateImage}
                              alt={item.title}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 dark:bg-[#1B1E1B]/95 text-[#252522] dark:text-[#F8F6EF] text-xs font-semibold shadow-sm border border-[#E9E2D5] dark:border-[#2A2F2A] group-hover:bg-[#315B4D] group-hover:text-[#F8F6EF] dark:group-hover:bg-[#A9BBAA] dark:group-hover:text-[#141614] transition-colors">
                              <ZoomIn className="w-3.5 h-3.5" />
                              <span>{t.achievements.viewDoc}</span>
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="p-6 space-y-3">
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                              <Award className="w-3.5 h-3.5 text-[#315B4D] dark:text-[#C6A45C] shrink-0" />
                              <span className="font-medium text-[#315B4D] dark:text-[#C6A45C]">
                                {t.achievements.categoryLabels[item.category]}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">{item.year}</span>
                            </div>
                            <h3 className="font-display text-base sm:text-lg font-semibold text-[#252522] dark:text-[#F8F6EF] leading-snug">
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
                            className="text-[11px] font-mono text-[#5A5852] dark:text-[#B2B5AE] bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg px-3 py-1.5 space-y-0.5"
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
                      <div className="relative z-20 px-6 py-3.5 border-t border-[#E9E2D5] dark:border-[#2F352F] bg-[#FCFBF7] dark:bg-[#171A17] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => openDocumentModal(item)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#315B4D] dark:text-[#A9BBAA] hover:underline underline-offset-4 transition-colors cursor-pointer"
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
                  </GalleryTiltCard>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* High-Resolution Certificate Lightbox Modal */}
      {activeDocModal && activeDocModal.certificateImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141614]/88 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveDocId(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] bg-white dark:bg-[#1B1E1B] rounded-2xl shadow-2xl border border-[#C6A45C]/45 dark:border-[#C6A45C]/35 flex flex-col overflow-hidden"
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
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#252522] dark:text-[#F8F6EF] bg-white dark:bg-[#141614] hover:bg-[#E9E2D5]/50 dark:hover:bg-[#2E342E] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg transition-colors cursor-pointer"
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
                  className="p-1.5 text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF] hover:bg-[#E9E2D5]/50 dark:hover:bg-[#2E342E] rounded-lg transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div
              className="flex-1 overflow-auto bg-[#141614] p-4 sm:p-6 flex items-center justify-center"
              onTouchStart={(e) => {
                if (isZoomed) return;
                modalTouchStartX.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (isZoomed || modalTouchStartX.current === null) return;
                const diff = (e.changedTouches[0]?.clientX ?? 0) - modalTouchStartX.current;
                modalTouchStartX.current = null;
                if (Math.abs(diff) > 45) {
                  navigateDocument(diff < 0 ? 1 : -1);
                }
              }}
            >
              <img
                src={activeDocModal.certificateImage}
                alt={activeDocModal.title}
                referrerPolicy="no-referrer"
                onClick={() => setIsZoomed(!isZoomed)}
                className={`rounded-lg shadow-2xl border border-[#C6A45C]/30 cursor-zoom-in transition-all duration-200 ${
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
                className="inline-flex items-center gap-1.5 px-3 py-1.5 font-semibold text-[#252522] dark:text-[#F8F6EF] bg-white dark:bg-[#141614] hover:bg-[#E9E2D5]/50 dark:hover:bg-[#2E342E] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg transition-colors cursor-pointer"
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
                className="inline-flex items-center gap-1.5 px-3 py-1.5 font-semibold text-[#252522] dark:text-[#F8F6EF] bg-white dark:bg-[#141614] hover:bg-[#E9E2D5]/50 dark:hover:bg-[#2E342E] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg transition-colors cursor-pointer"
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
