import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

const GoToTopButton = ({ embedded = false }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 360);
    };

    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div
          className={
            embedded
              ? 'relative flex items-center justify-end gap-3'
              : 'fixed bottom-20 sm:bottom-24 right-4 sm:right-6 z-40 flex items-center gap-3 pb-safe'
          }
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <AnimatePresence>
            {isHovered && (
              <motion.span
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 8 }}
                transition={{ duration: 0.18 }}
                className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xl whitespace-nowrap pointer-events-none"
              >
                Back to top
              </motion.span>
            )}
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={scrollToTop}
            onFocus={() => setIsHovered(true)}
            onBlur={() => setIsHovered(false)}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.75, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.75, y: 12 }}
            transition={{ duration: 0.22 }}
            whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.08 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
            aria-label="Go to top"
            className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 min-w-[44px] min-h-[44px] rounded-full glass-surface text-slate-800 dark:text-white hover:border-blue-500/50 dark:hover:border-cyan-400/50 shadow-xl cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" aria-hidden="true" />
          </motion.button>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GoToTopButton;
