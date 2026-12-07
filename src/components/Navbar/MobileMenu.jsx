import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import DarkModeToggle from '../UI/DarkModeToggle';
import Logo from '@/assets/logos/auspicious-coders-logo.png';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

const MobileMenu = ({ isOpen, onClose, navItems, activeSection }) => {
  const closeBtnRef = useRef(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  // Lock body scroll and listen for Escape key when drawer is open
  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);
    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown, true);
      clearTimeout(focusTimer);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="lg:hidden fixed inset-0 z-[70] flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-[85vw] max-w-sm h-full bg-white dark:bg-[#050814] border-l border-slate-200 dark:border-white/10 shadow-2xl flex flex-col justify-between p-6 pb-safe overflow-y-auto"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-200 dark:border-white/10">
                <a
                  href="#home"
                  onClick={onClose}
                  className="flex items-center gap-2.5 min-h-[44px]"
                >
                  <div className="w-10 h-10 rounded-full bg-white p-0.5 ring-2 ring-blue-500/30 dark:ring-cyan-400/35 overflow-hidden">
                    <img
                      src={Logo}
                      alt="Auspicious Coder"
                      width="40"
                      height="40"
                      className="w-full h-full object-contain rounded-full"
                    />
                  </div>
                  <span className="font-heading font-bold text-lg text-slate-900 dark:text-white">
                    Auspicious Coder
                  </span>
                </a>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Staggered Links */}
              <nav aria-label="Mobile menu links" className="space-y-1.5">
                {navItems.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={item.href}
                      onClick={onClose}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: prefersReducedMotion ? 0 : 0.04 + idx * 0.04,
                        duration: 0.3,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`flex items-center justify-between min-h-[48px] px-4 py-3 rounded-xl font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-blue-500/10 dark:bg-cyan-400/10 text-blue-700 dark:text-cyan-300 border border-blue-500/20 dark:border-cyan-400/25'
                          : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.06]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-mono opacity-50">0{idx + 1}</span>
                    </motion.a>
                  );
                })}
              </nav>
            </div>

            {/* Footer Controls */}
            <div className="pt-6 mt-6 border-t border-slate-200 dark:border-white/10 space-y-4">
              <div className="flex items-center justify-between px-1">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  Appearance
                </span>
                <DarkModeToggle />
              </div>

              <a
                href="#contact"
                onClick={onClose}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 shadow-lg shadow-blue-600/25 cursor-pointer"
              >
                <span>Get Quote</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
