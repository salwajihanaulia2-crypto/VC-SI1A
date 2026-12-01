import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const LoadingScreen: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return true;
  });

  useEffect(() => {
    if (!isVisible) return;
    const timer = window.setTimeout(() => {
      setIsVisible(false);
    }, 580);
    return () => window.clearTimeout(timer);
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
          onClick={() => setIsVisible(false)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F8F6EF] dark:bg-[#141614] text-[#252522] dark:text-[#F8F6EF] cursor-pointer select-none"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4 px-6 text-center"
          >
            <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
              Salwa Jihan Aulia
            </div>
            <div className="w-44 h-[2px] bg-[#E9E2D5] dark:bg-[#2A2F2A] rounded-full overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full origin-left bg-[#315B4D] dark:bg-[#A9BBAA]"
              />
            </div>
            <div className="text-[11px] font-display italic text-[#315B4D] dark:text-[#A9BBAA]">
              From Accounting Precision to Information Systems Innovation
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
