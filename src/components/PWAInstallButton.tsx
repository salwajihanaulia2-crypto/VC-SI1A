import React, { useState } from 'react';
import { Download, Smartphone, CheckCircle2, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useLanguage } from '../context/LanguageContext';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'compact' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);
  const { t } = useLanguage();

  if (isInstalled) {
    if (variant === 'card') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#315B4D] dark:text-[#A9BBAA] bg-[#EEF3EE] dark:bg-[#19221B] border border-[#D4DFD5] dark:border-[#2B372D] rounded-lg whitespace-nowrap shrink-0">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{t.apps.pwaInstalledLabel}</span>
        </span>
      );
    }
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuideModal(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={
          variant === 'card'
            ? 'inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-2xs'
            : 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#315B4D] dark:text-[#A9BBAA] bg-[#EEF3EE] dark:bg-[#19221B] hover:bg-[#DFE9DF] dark:hover:bg-[#223025] border border-[#D4DFD5] dark:border-[#2B372D] rounded-lg transition-colors whitespace-nowrap shrink-0'
        }
      >
        {isIOS ? <Smartphone className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
        <span>{t.apps.pwaInstallBtn}</span>
      </button>

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141614]/80 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowGuideModal(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#1B1E1B] p-6 shadow-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="text-xs font-mono text-[#315B4D] dark:text-[#A9BBAA]">
                  Progressive Web App
                </div>
                <h3 className="font-display text-lg font-semibold text-[#252522] dark:text-[#F8F6EF]">
                  {t.apps.pwaGuideTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="p-1 text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF] rounded-lg"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed">
              {isIOS ? t.apps.pwaIosGuideBody : t.apps.pwaBrowserGuideBody}
            </p>

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="w-full py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors"
            >
              {t.projects.closeLabel}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
