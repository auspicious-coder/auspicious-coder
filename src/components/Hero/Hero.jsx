import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  Rocket,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import {
  SiReact,
  SiPython,
  SiFlutter,
  SiPostgresql,
  SiTypescript,
  SiNodedotjs,
  SiLaravel,
  SiTailwindcss,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { MagneticButton } from '../motion/MotionPrimitives';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

// Deterministic particle coordinates (no Math.random during React render)
const STABLE_PARTICLES = [
  { id: 1, top: '12%', left: '8%', size: 2, duration: 5.2, delay: 0.2, opacity: 0.45 },
  { id: 2, top: '24%', left: '19%', size: 3, duration: 6.4, delay: 1.1, opacity: 0.35 },
  { id: 3, top: '18%', left: '44%', size: 2, duration: 4.8, delay: 0.6, opacity: 0.5 },
  { id: 4, top: '10%', left: '72%', size: 3, duration: 6.1, delay: 1.5, opacity: 0.4 },
  { id: 5, top: '29%', left: '88%', size: 2, duration: 5.6, delay: 0.4, opacity: 0.45 },
  { id: 6, top: '46%', left: '6%', size: 2, duration: 6.8, delay: 1.8, opacity: 0.35 },
  { id: 7, top: '54%', left: '34%', size: 3, duration: 5.0, delay: 0.9, opacity: 0.4 },
  { id: 8, top: '63%', left: '61%', size: 2, duration: 6.2, delay: 0.3, opacity: 0.5 },
  { id: 9, top: '71%', left: '84%', size: 3, duration: 5.4, delay: 1.4, opacity: 0.35 },
  { id: 10, top: '82%', left: '15%', size: 2, duration: 6.6, delay: 0.7, opacity: 0.45 },
  { id: 11, top: '86%', left: '48%', size: 2, duration: 5.9, delay: 1.6, opacity: 0.4 },
  { id: 12, top: '77%', left: '92%', size: 3, duration: 4.9, delay: 0.5, opacity: 0.45 },
];

const HERO_BADGE_STACK = [
  { label: 'React', Icon: SiReact, color: 'text-cyan-400' },
  { label: 'Java Spring', Icon: FaJava, color: 'text-amber-400' },
  { label: 'Python', Icon: SiPython, color: 'text-blue-400' },
  { label: 'Flutter', Icon: SiFlutter, color: 'text-sky-400' },
  { label: 'Laravel', Icon: SiLaravel, color: 'text-rose-400' },
  { label: 'PostgreSQL', Icon: SiPostgresql, color: 'text-indigo-400' },
];

const ORBIT_TECH_NODES = [
  {
    name: 'React.js',
    Icon: SiReact,
    color: '#61DAFB',
    restX: -12,
    restY: -14,
    burstX: -66,
    burstY: -54,
    posClass: 'top-2 left-2',
  },
  {
    name: 'Java',
    Icon: FaJava,
    color: '#F89820',
    restX: 16,
    restY: -6,
    burstX: 72,
    burstY: -36,
    posClass: 'top-24 -right-2',
  },
  {
    name: 'Flutter',
    Icon: SiFlutter,
    color: '#38BDF8',
    restX: -16,
    restY: 6,
    burstX: -72,
    burstY: 36,
    posClass: 'bottom-24 -left-2',
  },
  {
    name: 'Python',
    Icon: SiPython,
    color: '#3776AB',
    restX: 14,
    restY: 14,
    burstX: 68,
    burstY: 56,
    posClass: 'bottom-3 right-2',
  },
  {
    name: 'TypeScript',
    Icon: SiTypescript,
    color: '#3178C6',
    restX: 0,
    restY: -18,
    burstX: 0,
    burstY: -72,
    posClass: '-top-2 left-1/2 -translate-x-1/2',
  },
  {
    name: 'Node.js',
    Icon: SiNodedotjs,
    color: '#22C55E',
    restX: 0,
    restY: 18,
    burstX: 0,
    burstY: 72,
    posClass: '-bottom-2 left-1/2 -translate-x-1/2',
  },
  {
    name: 'Tailwind',
    Icon: SiTailwindcss,
    color: '#06B6D4',
    restX: -20,
    restY: 0,
    burstX: -78,
    burstY: 0,
    posClass: 'top-1/2 -left-3 -translate-y-1/2',
  },
  {
    name: 'PostgreSQL',
    Icon: SiPostgresql,
    color: '#60A5FA',
    restX: 20,
    restY: 0,
    burstX: 78,
    burstY: 0,
    posClass: 'top-1/2 -right-3 -translate-y-1/2',
  },
];

const TERMINAL_SEQUENCES = [
  {
    file: 'empire.config.ts',
    lines: [
      { num: 1, tokens: [{ text: 'import', cls: 'text-violet-400' }, { text: ' { Architecture } ', cls: 'text-slate-100' }, { text: 'from', cls: 'text-violet-400' }, { text: " '@auspicious/core'", cls: 'text-emerald-400' }, { text: ';', cls: 'text-slate-400' }] },
      { num: 2, tokens: [{ text: '', cls: '' }] },
      { num: 3, tokens: [{ text: 'export const', cls: 'text-violet-400' }, { text: ' squad', cls: 'text-cyan-300' }, { text: ' = ', cls: 'text-slate-300' }, { text: 'Architecture.compose({', cls: 'text-amber-300' }] },
      { num: 4, tokens: [{ text: '  frontend:', cls: 'text-sky-300' }, { text: " ['React', 'TypeScript', 'Tailwind']", cls: 'text-emerald-400' }, { text: ',', cls: 'text-slate-400' }] },
      { num: 5, tokens: [{ text: '  backend:', cls: 'text-sky-300' }, { text: "  ['Java Spring', 'FastAPI', 'Laravel']", cls: 'text-emerald-400' }, { text: ',', cls: 'text-slate-400' }] },
      { num: 6, tokens: [{ text: '  mobile:', cls: 'text-sky-300' }, { text: "   ['Flutter', 'React Native']", cls: 'text-emerald-400' }, { text: ',', cls: 'text-slate-400' }] },
      { num: 7, tokens: [{ text: '  ownership:', cls: 'text-sky-300' }, { text: " '100% Client-Owned'", cls: 'text-cyan-300' }] },
      { num: 8, tokens: [{ text: '});', cls: 'text-amber-300' }] },
    ],
    status: 'Compiled clean in 0.42s • 0 warnings',
  },
  {
    file: 'deploy.pipeline.sh',
    lines: [
      { num: 1, tokens: [{ text: '$', cls: 'text-emerald-400' }, { text: ' auspicious audit --strict --perf', cls: 'text-slate-100' }] },
      { num: 2, tokens: [{ text: '  ✓', cls: 'text-emerald-400' }, { text: ' Spring Boot API cluster healthy', cls: 'text-slate-300' }] },
      { num: 3, tokens: [{ text: '  ✓', cls: 'text-emerald-400' }, { text: ' React bundle split (gzipped 64KB)', cls: 'text-slate-300' }] },
      { num: 4, tokens: [{ text: '  ✓', cls: 'text-emerald-400' }, { text: ' Flutter iOS/Android parity verified', cls: 'text-slate-300' }] },
      { num: 5, tokens: [{ text: '  ✓', cls: 'text-emerald-400' }, { text: ' PostgreSQL indexes & migrations synced', cls: 'text-slate-300' }] },
      { num: 6, tokens: [{ text: '', cls: '' }] },
      { num: 7, tokens: [{ text: '→', cls: 'text-cyan-400' }, { text: ' Status:', cls: 'text-slate-400' }, { text: ' PRODUCTION READY', cls: 'text-cyan-300 font-semibold' }] },
      { num: 8, tokens: [{ text: '→', cls: 'text-cyan-400' }, { text: ' Zero outsourcing • Direct engineer channel', cls: 'text-violet-300' }] },
    ],
    status: 'Deployment pipeline green • All checks passed',
  },
];

const Hero = () => {
  const { prefersReducedMotion, isTouchDevice, isLowPower } = useDeviceCapabilities();
  const sectionRef = useRef(null);
  const resetTimerRef = useRef(null);

  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 38, active: false });

  // Cursor parallax motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const parallaxRotateY = useTransform(smoothX, [-1, 1], [-5, 5]);
  const parallaxRotateX = useTransform(smoothY, [-1, 1], [4, -4]);
  const parallaxShiftX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const parallaxShiftY = useTransform(smoothY, [-1, 1], [-8, 8]);

  const enablePointerFX = !prefersReducedMotion && !isTouchDevice;

  // GSAP ScrollTrigger subtle depth parallax on background grid & aurora
  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to('.hero-scroll-parallax', {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Cycle terminal code sequence gently
  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % TERMINAL_SEQUENCES.length);
    }, 5200);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  // Cleanup burst auto-reset timer
  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!enablePointerFX || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
    setCursorPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    if (!enablePointerFX) return;
    mouseX.set(0);
    mouseY.set(0);
    setCursorPos((prev) => ({ ...prev, active: false }));
  };

  const handleWorkspaceBurst = () => {
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    setIsExpanded((prev) => {
      const next = !prev;
      if (next) {
        resetTimerRef.current = setTimeout(() => {
          setIsExpanded(false);
        }, 1850);
      }
      return next;
    });
  };

  const currentSeq = TERMINAL_SEQUENCES[activeTab];

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-dvh-screen flex flex-col justify-center pt-24 pb-20 sm:pt-32 sm:pb-20 overflow-hidden bg-slate-50 dark:bg-[#030612] transition-colors duration-300"
    >
      {/* Background Layers: Aurora + Tech Grid + Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="hero-scroll-parallax absolute inset-0 bg-aurora-mesh pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hero-scroll-parallax absolute inset-0 bg-tech-grid [mask-image:radial-gradient(ellipse_85%_60%_at_50%_15%,#000_55%,transparent_100%)] pointer-events-none"
      />

      {/* Mouse-following Spotlight (desktop only) */}
      {enablePointerFX && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: cursorPos.active ? 1 : 0.45,
            background: `radial-gradient(560px circle at ${cursorPos.x}% ${cursorPos.y}%, rgba(56, 189, 248, 0.12), rgba(139, 92, 246, 0.06) 40%, transparent 72%)`,
          }}
        />
      )}

      {/* Subtle Ambient Particles (deterministic positions, reduced on low-power/touch) */}
      {!prefersReducedMotion && !isLowPower && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          {STABLE_PARTICLES.slice(0, isTouchDevice ? 5 : 12).map((p) => (
            <motion.span
              key={p.id}
              className="absolute rounded-full bg-blue-500/40 dark:bg-cyan-300/60"
              style={{
                top: p.top,
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size}px`,
              }}
              animate={{
                y: [0, -14, 0],
                opacity: [p.opacity * 0.6, p.opacity, p.opacity * 0.6],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      <div className="container-custom relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* ==================== LEFT COLUMN: MESSAGING & CTAS ==================== */}
          <div className="lg:col-span-6 xl:col-span-6 text-left min-w-0">
            {/* Tagline Badge */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.12, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-surface mb-6 shadow-sm origin-left"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
              <span className="text-xs font-mono font-semibold tracking-[0.16em] uppercase gradient-text">
                NEXT-GEN IT SOLUTIONS
              </span>
            </motion.div>

            {/* Simple Text Headline with Big-to-Small Scale Animation */}
            <h1
              aria-label="WE BUILD DIGITAL EMPIRES"
              className="hero-title-clamp font-bold tracking-tight text-slate-900 dark:text-white mb-5 sm:mb-6"
            >
              <motion.span
                className="block origin-left"
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: isTouchDevice ? 1.08 : 1.22, y: 14 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                WE BUILD
              </motion.span>{' '}
              <motion.span
                className="block mt-1 sm:mt-1.5 origin-left gradient-text animate-gradient-flow"
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: isTouchDevice ? 1.1 : 1.28, y: 20 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1, y: 0 }
                    : {
                        opacity: 1,
                        y: 0,
                        scale: [isTouchDevice ? 1.1 : 1.28, 1, isTouchDevice ? 1.015 : 1.028, 1],
                      }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.2 }
                    : {
                        opacity: { duration: 0.65, delay: 0.2 },
                        y: { duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] },
                        scale: {
                          times: [0, 0.24, 0.62, 1],
                          duration: 4.4,
                          delay: 0.2,
                          repeat: Infinity,
                          repeatDelay: 0.4,
                          ease: 'easeInOut',
                        },
                      }
                }
              >
                DIGITAL EMPIRES
              </motion.span>
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mb-6 sm:mb-7 origin-left"
            >
              A squad of{' '}
              <span className="font-semibold text-blue-700 dark:text-cyan-300">
                6 elite developers
              </span>{' '}
              crafting high-performance web &amp; mobile apps. Zero outsourcing. 100% code ownership.
            </motion.p>

            {/* Staggered Spring Tech Pills */}
            <div className="flex flex-wrap gap-2 mb-8">
              {HERO_BADGE_STACK.map((badge, idx) => {
                const BadgeIcon = badge.Icon;
                return (
                  <motion.span
                    key={badge.label}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.82 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      type: 'spring',
                      stiffness: 320,
                      damping: 20,
                      delay: prefersReducedMotion ? 0 : 0.76 + idx * 0.055,
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.05 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/80 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 shadow-sm hover:border-blue-500/40 dark:hover:border-cyan-400/40 transition-colors"
                  >
                    <BadgeIcon className={`w-3.5 h-3.5 ${badge.color}`} aria-hidden="true" />
                    <span>{badge.label}</span>
                  </motion.span>
                );
              })}
            </div>

            {/* Magnetic CTA Buttons */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <MagneticButton
                href="#contact"
                className="group relative inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 shadow-[0_12px_32px_rgba(37,99,235,0.32)] hover:shadow-[0_16px_40px_rgba(59,130,246,0.45)] overflow-hidden cursor-pointer transition-shadow duration-300"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-transparent to-violet-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <Rocket
                  className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                  aria-hidden="true"
                />
                <span className="relative z-10">Launch Your Project</span>
              </MagneticButton>

              <MagneticButton
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3.5 rounded-xl font-semibold glass-surface text-slate-800 dark:text-slate-100 hover:border-blue-500/40 dark:hover:border-cyan-400/40 cursor-pointer transition-colors"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight
                  className="w-4 h-4 text-blue-600 dark:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                  aria-hidden="true"
                />
              </MagneticButton>
            </motion.div>
          </div>

          {/* ==================== RIGHT COLUMN: INTERACTIVE 3D WORKSPACE ==================== */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6 relative mt-4 lg:mt-0 min-w-0"
          >
            <div className="relative mx-auto max-w-full sm:max-w-lg lg:max-w-none py-4 sm:py-10 px-0 sm:px-6">
              {/* Soft glow halo behind terminal */}
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full bg-gradient-to-tr from-blue-600/20 via-violet-500/15 to-cyan-400/20 blur-3xl pointer-events-none"
              />

              {/* Orbiting / Expandable Tech Stack Icons */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-0 pointer-events-none z-20"
              >
                {ORBIT_TECH_NODES.map((node, index) => {
                  const Icon = node.Icon;
                  return (
                    <motion.div
                      key={node.name}
                      className={`absolute ${node.posClass} flex items-center gap-1.5 px-2.5 py-2 rounded-xl glass-card shadow-lg`}
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : isExpanded
                          ? {
                              x: node.burstX,
                              y: node.burstY,
                              scale: 1.15,
                              rotate: index % 2 === 0 ? 8 : -8,
                            }
                          : {
                              x: node.restX * 0.25,
                              y: [node.restY * 0.25, node.restY * 0.25 - 6, node.restY * 0.25],
                              scale: 1,
                              rotate: 0,
                            }
                      }
                      transition={
                        isExpanded
                          ? { type: 'spring', stiffness: 260, damping: 16 }
                          : {
                              y: {
                                duration: 3.4 + index * 0.3,
                                repeat: Infinity,
                                ease: 'easeInOut',
                              },
                              x: { type: 'spring', stiffness: 180, damping: 20 },
                              scale: { type: 'spring', stiffness: 180, damping: 20 },
                            }
                      }
                    >
                      <Icon className="w-4 h-4 shrink-0" style={{ color: node.color }} />
                      {isExpanded && (
                        <span className="text-[11px] font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                          {node.name}
                        </span>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Interactive 3D Workspace Window */}
              <motion.div
                style={
                  enablePointerFX
                    ? {
                        rotateX: parallaxRotateX,
                        rotateY: parallaxRotateY,
                        x: parallaxShiftX,
                        y: parallaxShiftY,
                        transformPerspective: 1100,
                      }
                    : undefined
                }
                className="group relative z-10 rounded-2xl bg-[#090d1e]/95 border border-white/15 shadow-[0_24px_70px_rgba(2,6,23,0.65)] overflow-hidden"
              >
                {/* Top Animated Gradient Hairline */}
                <div className="h-[2.5px] w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 animate-gradient-flow" />

                {/* Window Titlebar (sibling controls, not nested inside workspace button) */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.03]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/85" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-mono text-slate-300">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                    <span>{currentSeq.file}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    {TERMINAL_SEQUENCES.map((seq, idx) => (
                      <button
                        key={seq.file}
                        type="button"
                        onClick={() => setActiveTab(idx)}
                        aria-label={`View ${seq.file}`}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors cursor-pointer ${
                          activeTab === idx
                            ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/30'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {idx === 0 ? 'TS' : 'SH'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clickable Workspace Body + Terminal Footer */}
                <button
                  type="button"
                  onClick={handleWorkspaceBurst}
                  aria-pressed={isExpanded}
                  aria-label="Interactive developer workspace — click or tap to expand technology stack icons"
                  className="w-full text-left block cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400 active:opacity-95 transition-opacity"
                >
                  {/* Code Body with Staggered Line Slide-In */}
                  <div className="p-4 sm:p-6 font-mono text-[11px] sm:text-[13px] leading-relaxed overflow-x-auto">
                    {currentSeq.lines.map((line, lIdx) => (
                      <motion.div
                        key={`${activeTab}-${line.num}`}
                        initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.32,
                          delay: prefersReducedMotion ? 0 : lIdx * 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`flex items-center whitespace-pre ${
                          line.num === 7 ? 'bg-blue-500/10 -mx-4 sm:-mx-6 px-4 sm:px-6 border-l-2 border-cyan-400' : ''
                        }`}
                      >
                        <span className="w-6 sm:w-7 text-slate-600 select-none shrink-0 text-right pr-3">
                          {line.num}
                        </span>
                        <span>
                          {line.tokens.map((tok, tIdx) => (
                            <span key={tIdx} className={tok.cls}>
                              {tok.text}
                            </span>
                          ))}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Terminal Footer Bar */}
                  <div className="px-4 sm:px-5 py-3 bg-black/40 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                    <div className="flex items-center gap-2 text-slate-300">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{currentSeq.status}</span>
                    </div>
                    <span className="text-cyan-300/80 text-[10px] uppercase tracking-wider">
                      {isExpanded ? 'Stack Expanded' : 'Click to Burst Stack'}
                    </span>
                  </div>
                </button>
              </motion.div>

              {/* Mobile Compact Tech Row (replaces outer floating nodes on < sm screens cleanly) */}
              <div className="sm:hidden mt-4 flex flex-wrap items-center justify-center gap-2">
                {ORBIT_TECH_NODES.slice(0, 6).map((node) => {
                  const Icon = node.Icon;
                  return (
                    <motion.div
                      key={node.name}
                      animate={
                        isExpanded && !prefersReducedMotion
                          ? { scale: 1.12, y: -4 }
                          : { scale: 1, y: 0 }
                      }
                      transition={{ type: 'spring', stiffness: 280, damping: 16 }}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg glass-card text-[11px] font-medium text-slate-700 dark:text-slate-200"
                    >
                      <Icon className="w-3.5 h-3.5" style={{ color: node.color }} aria-hidden="true" />
                      <span>{node.name}</span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Floating Glass Status Cards (desktop/tablet) */}
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, -8, 0] }
                }
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden md:flex items-center gap-3 absolute -top-2 -right-2 z-30 glass-card px-4 py-3 rounded-2xl pointer-events-none"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white shadow-md">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Delivery
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    100% Ownership
                  </div>
                </div>
              </motion.div>

              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, 8, 0] }
                }
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden md:flex items-center gap-3 absolute -bottom-2 -left-2 z-30 glass-card px-4 py-3 rounded-2xl pointer-events-none"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white shadow-md">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Architecture
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1">
                    <Cpu className="w-3 h-3 text-cyan-400" />
                    <span>Direct Senior Squad</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Smooth Scroll Indicator */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.6 }}
        className="mt-10 sm:mt-12 flex justify-center relative z-10"
      >
        <a
          href="#services"
          aria-label="Scroll down to Services"
          className="group inline-flex flex-col items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors cursor-pointer min-h-[44px] justify-center"
        >
          <span className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Scroll to explore</span>
          </span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-7 h-7 rounded-full border border-slate-300 dark:border-white/15 flex items-center justify-center group-hover:border-blue-500 dark:group-hover:border-cyan-400 transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
