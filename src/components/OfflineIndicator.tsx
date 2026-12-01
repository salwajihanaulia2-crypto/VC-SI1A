import React, { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const OfflineIndicator: React.FC = () => {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const { t } = useLanguage();

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-[#252522] dark:bg-[#F8F6EF] px-3.5 py-2 text-xs font-medium text-[#F8F6EF] dark:text-[#252522] shadow-lg border border-[#3A3B36] dark:border-[#E9E2D5]"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#A9BBAA] dark:text-[#315B4D]" />
      <span>{t.apps.offlineBanner}</span>
    </div>
  );
};
