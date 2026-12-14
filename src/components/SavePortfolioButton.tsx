import React, { useEffect, useRef, useState } from 'react';
import {
  BookmarkCheck,
  CheckCircle2,
  Download,
  FileText,
  Printer,
  Save,
  Upload,
  X,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  exportPortfolioHtmlDocument,
  exportPortfolioSnapshotJson,
  getLastSavedTimestamp,
  importPortfolioSnapshotJson,
  markPortfolioSavedNow,
} from '../utils/portfolioBackup';
import { exportPortfolioPdf } from '../utils/pdfExporter';

interface SavePortfolioButtonProps {
  variant?: 'bar' | 'footer' | 'drawer';
  onAfterTrigger?: () => void;
}

export const SavePortfolioButton: React.FC<SavePortfolioButtonProps> = ({
  variant = 'bar',
  onAfterTrigger,
}) => {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [lastSavedIso, setLastSavedIso] = useState<string | null>(() => getLastSavedTimestamp());
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openModal = () => {
    setLastSavedIso(getLastSavedTimestamp());
    setStatusMessage(null);
    setIsOpen(true);
    onAfterTrigger?.();
  };

  const handleSaveLocal = () => {
    const iso = markPortfolioSavedNow();
    setLastSavedIso(iso);
    setStatusMessage({ type: 'success', text: t.savePortfolio.statusSavedLocal });
  };

  const handleExportJson = () => {
    const iso = exportPortfolioSnapshotJson();
    setLastSavedIso(iso);
    setStatusMessage({ type: 'success', text: t.savePortfolio.statusExportedJson });
  };

  const handleExportHtml = () => {
    const iso = exportPortfolioHtmlDocument(t);
    setLastSavedIso(iso);
    setStatusMessage({ type: 'success', text: t.savePortfolio.statusExportedHtml });
  };

  const handleExportPdf = async () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    try {
      const iso = await exportPortfolioPdf(t, language);
      setLastSavedIso(iso);
      setStatusMessage({ type: 'success', text: t.savePortfolio.statusExportedPdf });
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handlePrintPdf = () => {
    setIsOpen(false);
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      const ok = await importPortfolioSnapshotJson(file);
      if (ok) {
        setLastSavedIso(getLastSavedTimestamp());
        setStatusMessage({ type: 'success', text: t.savePortfolio.statusImportedOk });
        setTimeout(() => {
          window.location.reload();
        }, 900);
      } else {
        setStatusMessage({ type: 'error', text: t.savePortfolio.statusImportError });
      }
    } catch {
      setStatusMessage({ type: 'error', text: t.savePortfolio.statusImportError });
    }
  };

  const formattedLastSaved = lastSavedIso
    ? new Date(lastSavedIso).toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : t.savePortfolio.notSavedYet;

  return (
    <>
      {variant === 'drawer' ? (
        <button
          type="button"
          onClick={openModal}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#252522] dark:text-[#F8F6EF] bg-[#F8F6EF] dark:bg-[#222622] hover:border-[#315B4D] dark:hover:border-[#A9BBAA] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg transition-colors"
        >
          <BookmarkCheck className="w-4 h-4 text-[#315B4D] dark:text-[#A9BBAA]" />
          <span>{t.savePortfolio.triggerBtn}</span>
        </button>
      ) : variant === 'footer' ? (
        <button
          type="button"
          onClick={openModal}
          className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-[#315B4D] dark:text-[#A9BBAA] bg-[#EEF3EE] dark:bg-[#19221B] hover:bg-[#E1EBE1] dark:hover:bg-[#222E24] border border-[#D4DFD5] dark:border-[#2B372D] rounded-md transition-colors whitespace-nowrap"
        >
          <BookmarkCheck className="w-3.5 h-3.5" />
          <span>{t.savePortfolio.triggerBtn}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={openModal}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#1B1E1B] text-[#252522] dark:text-[#F8F6EF] border border-[#E9E2D5] dark:border-[#2A2F2A] hover:border-[#315B4D] dark:hover:border-[#A9BBAA] rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <BookmarkCheck className="w-3.5 h-3.5 text-[#315B4D] dark:text-[#A9BBAA]" />
          <span>{t.savePortfolio.triggerBtn}</span>
        </button>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141614]/80 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-xl bg-white dark:bg-[#1B1E1B] rounded-2xl shadow-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-[#E9E2D5] dark:border-[#2A2F2A] bg-[#F8F6EF] dark:bg-[#222622] flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono text-[#315B4D] dark:text-[#A9BBAA]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{t.savePortfolio.autoSaveNote}</span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#252522] dark:text-[#F8F6EF]">
                  {t.savePortfolio.modalTitle}
                </h3>
                <p className="text-xs text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed">
                  {t.savePortfolio.modalSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF] hover:bg-[#E9E2D5]/50 dark:hover:bg-[#2E342E] rounded-lg transition-colors shrink-0"
                aria-label={t.savePortfolio.closeBtn}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-[#F8F6EF] dark:bg-[#222622] border border-[#E9E2D5] dark:border-[#2A2F2A] text-xs">
                <span className="text-[#5A5852] dark:text-[#B2B5AE]">
                  {t.savePortfolio.lastSavedLabel}
                </span>
                <span className="font-mono font-semibold text-[#252522] dark:text-[#F8F6EF] tabular-nums">
                  {formattedLastSaved}
                </span>
              </div>

              {statusMessage && (
                <div
                  role={statusMessage.type === 'error' ? 'alert' : 'status'}
                  className={`flex items-start gap-2.5 p-3.5 rounded-xl border text-xs ${
                    statusMessage.type === 'success'
                      ? 'bg-[#EEF3EE] dark:bg-[#19221B] border-[#D4DFD5] dark:border-[#2B372D] text-[#315B4D] dark:text-[#A9BBAA]'
                      : 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-400'
                  }`}
                >
                  {statusMessage.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span className="font-medium">{statusMessage.text}</span>
                </div>
              )}

              <div className="space-y-2.5">
                {/* 1. Direct Download Professional PDF CV & Portfolio */}
                <button
                  type="button"
                  onClick={handleExportPdf}
                  disabled={isExportingPdf}
                  className="w-full text-start p-4 rounded-xl border border-[#315B4D]/35 dark:border-[#A9BBAA]/35 hover:border-[#315B4D] dark:hover:border-[#A9BBAA] bg-[#EEF3EE]/70 dark:bg-[#19221B]/80 flex items-center justify-between gap-4 transition-colors disabled:opacity-75"
                >
                  <div className="space-y-0.5">
                    <div className="text-sm font-semibold text-[#252522] dark:text-[#F8F6EF] flex items-center gap-2">
                      {isExportingPdf ? (
                        <Loader2 className="w-4 h-4 text-[#315B4D] dark:text-[#A9BBAA] animate-spin" />
                      ) : (
                        <Download className="w-4 h-4 text-[#315B4D] dark:text-[#A9BBAA]" />
                      )}
                      <span>{t.savePortfolio.exportPdfBtn}</span>
                    </div>
                    <p className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                      {t.savePortfolio.exportPdfDesc}
                    </p>
                  </div>
                </button>

                {/* 2. Save Snapshot Locally */}
                <button
                  type="button"
                  onClick={handleSaveLocal}
                  className="w-full text-start p-4 rounded-xl border border-[#E9E2D5] dark:border-[#2A2F2A] hover:border-[#315B4D] dark:hover:border-[#A9BBAA] bg-[#F8F6EF]/60 dark:bg-[#222622]/60 flex items-center justify-between gap-4 transition-colors"
                >
                  <div className="space-y-0.5">
                    <div className="text-sm font-semibold text-[#252522] dark:text-[#F8F6EF] flex items-center gap-2">
                      <Save className="w-4 h-4 text-[#315B4D] dark:text-[#A9BBAA]" />
                      <span>{t.savePortfolio.saveLocalBtn}</span>
                    </div>
                    <p className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                      {t.savePortfolio.saveLocalDesc}
                    </p>
                  </div>
                </button>

                {/* 2. Download JSON Backup */}
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="w-full text-start p-4 rounded-xl border border-[#E9E2D5] dark:border-[#2A2F2A] hover:border-[#315B4D] dark:hover:border-[#A9BBAA] bg-white dark:bg-[#1B1E1B] flex items-center justify-between gap-4 transition-colors"
                >
                  <div className="space-y-0.5">
                    <div className="text-sm font-semibold text-[#252522] dark:text-[#F8F6EF] flex items-center gap-2">
                      <Download className="w-4 h-4 text-[#315B4D] dark:text-[#A9BBAA]" />
                      <span>{t.savePortfolio.exportJsonBtn}</span>
                    </div>
                    <p className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                      {t.savePortfolio.exportJsonDesc}
                    </p>
                  </div>
                </button>

                {/* 3. Restore from JSON Backup */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full text-start p-4 rounded-xl border border-[#E9E2D5] dark:border-[#2A2F2A] hover:border-[#315B4D] dark:hover:border-[#A9BBAA] bg-white dark:bg-[#1B1E1B] flex items-center justify-between gap-4 transition-colors"
                >
                  <div className="space-y-0.5">
                    <div className="text-sm font-semibold text-[#252522] dark:text-[#F8F6EF] flex items-center gap-2">
                      <Upload className="w-4 h-4 text-[#315B4D] dark:text-[#A9BBAA]" />
                      <span>{t.savePortfolio.importJsonBtn}</span>
                    </div>
                    <p className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                      {t.savePortfolio.importJsonDesc}
                    </p>
                  </div>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {/* 4. Save Offline HTML Document */}
                <button
                  type="button"
                  onClick={handleExportHtml}
                  className="w-full text-start p-4 rounded-xl border border-[#E9E2D5] dark:border-[#2A2F2A] hover:border-[#315B4D] dark:hover:border-[#A9BBAA] bg-white dark:bg-[#1B1E1B] flex items-center justify-between gap-4 transition-colors"
                >
                  <div className="space-y-0.5">
                    <div className="text-sm font-semibold text-[#252522] dark:text-[#F8F6EF] flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#315B4D] dark:text-[#A9BBAA]" />
                      <span>{t.savePortfolio.exportHtmlBtn}</span>
                    </div>
                    <p className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                      {t.savePortfolio.exportHtmlDesc}
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-3.5 border-t border-[#E9E2D5] dark:border-[#2A2F2A] bg-[#F8F6EF] dark:bg-[#222622] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handlePrintPdf}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#252522] dark:text-[#F8F6EF] bg-white dark:bg-[#1B1E1B] border border-[#E9E2D5] dark:border-[#2A2F2A] hover:border-[#315B4D] dark:hover:border-[#A9BBAA] rounded-lg transition-colors"
              >
                <Printer className="w-3.5 h-3.5 text-[#315B4D] dark:text-[#A9BBAA]" />
                <span>{t.savePortfolio.printPdfBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors"
              >
                {t.savePortfolio.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
