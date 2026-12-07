import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import DarkModeToggle from '../UI/DarkModeToggle';
import MobileMenu from './MobileMenu';
import Logo from '@/assets/logos/auspicious-coders-logo.png';
import { MagneticButton } from '../motion/MotionPrimitives';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

const NAV_ITEMS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Tech Stack', href: '#tech-stack', id: 'tech-stack' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Team', href: '#team', id: 'team' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const menuButtonRef = useRef(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 160;
      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCloseMenu = () => {
    setIsMobileMenuOpen(false);
    requestAnimationFrame(() => {
      menuButtonRef.current?.focus();
    });
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 pt-safe px-3 sm:px-6 transition-all duration-300 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto pointer-events-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isScrolled
              ? 'max-w-6xl mt-2 rounded-2xl glass-surface shadow-[0_12px_40px_rgba(2,6,23,0.18)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.6)] py-2.5 px-4 sm:px-6'
              : 'max-w-7xl mt-3 rounded-2xl bg-white/60 dark:bg-[#050814]/55 backdrop-blur-md border border-slate-200/60 dark:border-white/[0.08] py-3.5 px-4 sm:px-6'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            {/* Company Logo */}
            <a
              href="#home"
              className="group flex items-center gap-2.5 sm:gap-3 min-h-[44px] rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              aria-label="Auspicious Coder — Back to top"
            >
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { rotate: 8, scale: 1.06 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white p-0.5 ring-2 ring-blue-500/30 dark:ring-cyan-400/35 shadow-md overflow-hidden shrink-0"
              >
                <img
                  src={Logo}
                  alt="Auspicious Coder Logo"
                  width="44"
                  height="44"
                  className="w-full h-full object-contain rounded-full"
                />
              </motion.div>
              <div className="flex flex-col leading-none">
                <span className="font-heading text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                  Auspicious Coder
                </span>
                <span className="hidden sm:block text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mt-0.5">
                  Digital Agency
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1 bg-slate-100/80 dark:bg-white/[0.04] p-1 rounded-xl border border-slate-200/70 dark:border-white/[0.06]">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`group relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'text-slate-900 dark:text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-white dark:bg-white/10 shadow-sm border border-slate-200/80 dark:border-white/15 -z-10"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    {!isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1.5 left-3.5 right-3.5 h-[1.5px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2 sm:gap-3">
              <DarkModeToggle />

              <MagneticButton
                href="#contact"
                className="hidden md:inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:via-indigo-500 hover:to-violet-500 shadow-lg shadow-blue-600/25 border border-white/15 transition-all duration-300 cursor-pointer"
              >
                <span>Get Quote</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </MagneticButton>

              {/* Animated Hamburger Button */}
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="lg:hidden inline-flex flex-col items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl bg-slate-100/90 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white hover:border-blue-500/40 transition-colors cursor-pointer"
              >
                <span className="sr-only">Toggle navigation menu</span>
                <span
                  aria-hidden="true"
                  className={`block w-5 h-0.5 bg-current rounded-full transition-all duration-300 ${
                    isMobileMenuOpen ? 'rotate-45 translate-y-[6px]' : ''
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`block w-5 h-0.5 bg-current rounded-full my-[5px] transition-all duration-200 ${
                    isMobileMenuOpen ? 'opacity-0 scale-x-0' : ''
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`block w-5 h-0.5 bg-current rounded-full transition-all duration-300 ${
                    isMobileMenuOpen ? '-rotate-45 -translate-y-[6px]' : ''
                  }`}
                />
              </button>
            </div>
          </div>
        </nav>
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={handleCloseMenu}
        navItems={NAV_ITEMS}
        activeSection={activeSection}
      />
    </>
  );
};

export default Navbar;
