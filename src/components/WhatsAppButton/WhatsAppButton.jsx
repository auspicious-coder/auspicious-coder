import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Plus, X } from 'lucide-react';
import { FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import { footerData } from '../../data/footerData';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import GoToTopButton from '../UI/GoToTopButton';

const WhatsAppButton = () => {
  const [hoveredId, setHoveredId] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const { prefersReducedMotion } = useDeviceCapabilities();

  const phoneNumber = '919472971255';
  const preFilledMessage =
    'Hi%20Auspicious%20Coders,%20I%20visited%20your%20website%20and%20need%20help%20with%20a%20project.';

  const instagramEntry = footerData.company.socialLinks.find((s) => s.name === 'Instagram');
  const linkedinEntry = footerData.company.socialLinks.find((s) => s.name === 'Linkedin');

  const instagramUrl = instagramEntry?.url || 'https://www.instagram.com/auspiciouscoder/';
  const hasExternalLinkedin = Boolean(linkedinEntry?.url && linkedinEntry.url.startsWith('http'));
  const linkedinHref = hasExternalLinkedin ? linkedinEntry.url : '#contact';

  // Upper actions (Call, Instagram, LinkedIn) stacked upward above WhatsApp
  const upperActions = [
    {
      id: 'linkedin',
      label: hasExternalLinkedin ? 'LinkedIn' : 'Connect on LinkedIn',
      ariaLabel: 'Connect on LinkedIn',
      href: linkedinHref,
      external: hasExternalLinkedin,
      Icon: FaLinkedinIn,
      bgClass:
        'bg-gradient-to-br from-[#0A66C2] to-[#004182] shadow-[0_8px_22px_rgba(10,102,194,0.38)] hover:shadow-[0_12px_28px_rgba(10,102,194,0.55)]',
      delay: 0.25,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      ariaLabel: 'Follow on Instagram',
      href: instagramUrl,
      external: true,
      Icon: FaInstagram,
      bgClass:
        'bg-gradient-to-br from-fuchsia-600 via-rose-500 to-amber-500 shadow-[0_8px_22px_rgba(225,29,72,0.38)] hover:shadow-[0_12px_28px_rgba(225,29,72,0.55)]',
      delay: 0.32,
    },
    {
      id: 'call',
      label: 'Call +91 9472971255',
      ariaLabel: 'Call +91 9472971255',
      href: 'tel:+919472971255',
      external: false,
      Icon: Phone,
      bgClass:
        'bg-gradient-to-br from-blue-600 to-cyan-500 shadow-[0_8px_22px_rgba(37,99,235,0.4)] hover:shadow-[0_12px_28px_rgba(6,182,212,0.55)]',
      delay: 0.39,
    },
  ];

  const renderActionButton = (action, idx) => {
    const Icon = action.Icon;
    const isHovered = hoveredId === action.id;
    return (
      <div
        key={action.id}
        className="relative flex items-center justify-end gap-3"
        onMouseEnter={() => setHoveredId(action.id)}
        onMouseLeave={() => setHoveredId(null)}
      >
        <AnimatePresence>
          {isHovered && (
            <motion.span
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 10, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 8, scale: 0.94 }}
              transition={{ duration: 0.18 }}
              className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xl whitespace-nowrap pointer-events-none"
            >
              {action.label}
            </motion.span>
          )}
        </AnimatePresence>

        <motion.a
          href={action.href}
          target={action.external ? '_blank' : undefined}
          rel={action.external ? 'noopener noreferrer' : undefined}
          aria-label={action.ariaLabel}
          onFocus={() => setHoveredId(action.id)}
          onBlur={() => setHoveredId(null)}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.75, y: 12 }}
          animate={
            prefersReducedMotion
              ? { opacity: 1, scale: 1, y: 0 }
              : {
                  opacity: 1,
                  scale: 1,
                  y: [0, -3.5, 0],
                }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0.2 }
              : {
                  opacity: { delay: action.delay, duration: 0.3 },
                  scale: { delay: action.delay, duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                  y: {
                    delay: action.delay + 0.4 + idx * 0.25,
                    duration: 3.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }
          }
          whileHover={prefersReducedMotion ? undefined : { scale: 1.1, x: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.93 }}
          className={`relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 min-w-[44px] min-h-[44px] rounded-full text-white border border-white/20 transition-shadow duration-300 cursor-pointer ${action.bgClass}`}
        >
          <Icon className="relative z-10 w-5 h-5" aria-hidden="true" />
        </motion.a>
      </div>
    );
  };

  return (
    <aside
      aria-label="Quick contact and social actions"
      className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5 pb-safe pointer-events-none"
    >
      {/* Go To Top sits at the top of the floating dock */}
      <div className="pointer-events-auto">
        <GoToTopButton embedded />
      </div>

      {/* Desktop & Tablet (>= sm): all upper buttons always visible in upward vertical stack */}
      <div className="hidden sm:flex flex-col items-end gap-2.5 pointer-events-auto">
        {upperActions.map((action, idx) => renderActionButton(action, idx))}
      </div>

      {/* Mobile (< sm): expandable upward stack so nothing overlaps mobile content */}
      <div className="flex sm:hidden flex-col items-end gap-2 pointer-events-auto">
        <AnimatePresence>
          {mobileExpanded && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-end gap-2"
            >
              {upperActions.map((action, idx) => renderActionButton(action, idx))}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setMobileExpanded((prev) => !prev)}
          aria-expanded={mobileExpanded}
          aria-label={mobileExpanded ? 'Collapse quick social and call actions' : 'Expand Call, Instagram, and LinkedIn'}
          className="flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full glass-surface text-slate-800 dark:text-white shadow-xl cursor-pointer"
        >
          {mobileExpanded ? <X className="w-5 h-5" aria-hidden="true" /> : <Plus className="w-5 h-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Base Anchor: Floating WhatsApp Button */}
      <div
        className="relative flex items-center justify-end gap-3 pointer-events-auto"
        onMouseEnter={() => setHoveredId('whatsapp')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <AnimatePresence>
          {hoveredId === 'whatsapp' && (
            <motion.span
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 10, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 8, scale: 0.94 }}
              transition={{ duration: 0.18 }}
              className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xl whitespace-nowrap pointer-events-none"
            >
              Chat on WhatsApp
            </motion.span>
          )}
        </AnimatePresence>

        <motion.a
          href={`https://wa.me/${phoneNumber}?text=${preFilledMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          onFocus={() => setHoveredId('whatsapp')}
          onBlur={() => setHoveredId(null)}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.75, y: 14 }}
          animate={
            prefersReducedMotion
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 1, scale: 1, y: [0, -3.5, 0] }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0.2 }
              : {
                  opacity: { delay: 0.45, duration: 0.3 },
                  scale: { delay: 0.45, duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                  y: { delay: 0.9, duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
                }
          }
          whileHover={prefersReducedMotion ? undefined : { scale: 1.1, x: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.93 }}
          className="relative flex items-center justify-center w-12 h-12 min-w-[48px] min-h-[48px] rounded-full bg-gradient-to-br from-emerald-500 to-green-600 text-white border border-white/20 shadow-[0_8px_24px_rgba(16,185,129,0.42)] hover:shadow-[0_12px_32px_rgba(16,185,129,0.58)] transition-shadow duration-300 cursor-pointer"
        >
          {!prefersReducedMotion && (
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-emerald-400/35 animate-ping pointer-events-none"
              style={{ animationDuration: '3.2s' }}
            />
          )}
          <FaWhatsapp className="relative z-10 w-6 h-6" aria-hidden="true" />
        </motion.a>
      </div>
    </aside>
  );
};

export default WhatsAppButton;
