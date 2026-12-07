import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Pause, Play, ArrowRight, Layers, Server, Smartphone, Database } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import { getTechMeta } from '../../data/techIcons';
import Logo from '@/assets/logos/auspicious-coders-logo.png';
import { Reveal, TiltSpotlightCard } from '../motion/MotionPrimitives';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

const STACK_CATEGORIES = [
  {
    id: 'Frontend',
    label: 'Frontend',
    icon: Layers,
    accent: 'from-blue-500 to-cyan-400',
    items: [
      { name: 'React.js', level: 'Expert', dev: 'Frontend Specialist', note: 'Component architecture & high-FPS UI' },
      { name: 'TypeScript', level: 'Advanced', dev: 'Frontend Team', note: 'End-to-end type safety across apps' },
      { name: 'Tailwind CSS', level: 'Expert', dev: 'All Developers', note: 'Design systems & responsive layouts' },
      { name: 'Next.js', level: 'Intermediate', dev: 'React Expert', note: 'SSR, SEO routing & web performance' },
    ],
  },
  {
    id: 'Backend',
    label: 'Backend',
    icon: Server,
    accent: 'from-violet-500 to-indigo-500',
    items: [
      { name: 'Java Spring Boot', level: 'Expert', dev: 'Java Specialist', note: 'Enterprise REST APIs & microservices' },
      { name: 'Python FastAPI', level: 'Advanced', dev: 'Python Dev', note: 'High-speed async APIs & AI backends' },
      { name: 'Laravel PHP', level: 'Advanced', dev: 'Laravel Dev', note: 'Full-featured web portals & admin suites' },
      { name: 'Node.js', level: 'Intermediate', dev: 'Full-Stack', note: 'Real-time services & WebSockets' },
    ],
  },
  {
    id: 'Mobile',
    label: 'Mobile',
    icon: Smartphone,
    accent: 'from-cyan-400 to-emerald-400',
    items: [
      { name: 'Flutter', level: 'Expert', dev: 'Mobile Specialist', note: 'Cross-platform iOS & Android apps' },
      { name: 'React Native', level: 'Advanced', dev: 'Cross-Platform', note: 'Native mobile experiences with React' },
      { name: 'Dart', level: 'Expert', dev: 'Flutter Dev', note: 'Clean state management & smooth UI' },
    ],
  },
  {
    id: 'Database',
    label: 'Database',
    icon: Database,
    accent: 'from-indigo-500 to-blue-500',
    items: [
      { name: 'PostgreSQL', level: 'Expert', dev: 'Backend Team', note: 'Relational modeling & query tuning' },
      { name: 'MySQL', level: 'Advanced', dev: 'Laravel Dev', note: 'Reliable transactional web schemas' },
      { name: 'MongoDB', level: 'Intermediate', dev: 'Full-Stack', note: 'Flexible document storage' },
      { name: 'Firebase', level: 'Advanced', dev: 'Mobile Team', note: 'Realtime sync, auth & cloud messaging' },
    ],
  },
];

const MARQUEE_TECHS = STACK_CATEGORIES.flatMap((c) =>
  c.items.map((item) => ({ ...item, category: c.id }))
);

const LEVEL_STYLES = {
  Expert: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  Advanced: 'bg-blue-500/10 text-blue-700 dark:text-cyan-300 border-blue-500/25',
  Intermediate: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/25',
};

const TechStack = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedTech, setSelectedTech] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isInViewport, setIsInViewport] = useState(true);
  const sectionRef = useRef(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInViewport(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visibleCategories =
    activeCategory === 'All'
      ? STACK_CATEGORIES
      : STACK_CATEGORIES.filter((c) => c.id === activeCategory);

  const visibleItems = visibleCategories.flatMap((cat) =>
    cat.items.map((item) => ({ ...item, category: cat.id, accent: cat.accent }))
  );

  const shouldPauseMarquee = isPaused || !isInViewport || prefersReducedMotion;

  return (
    <section
      id="tech-stack"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-slate-50 dark:bg-[#030612] overflow-hidden transition-colors duration-300"
    >
      {/* Subtle Background Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-tech-grid opacity-60 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_50%,#000_45%,transparent_100%)] pointer-events-none"
      />

      <div className="container-custom relative z-10">
        <SectionTitle
          subtitle="Our Technology"
          title="Expertise"
          highlight="Matrix"
          description="Every technology in our ecosystem is backed by a dedicated specialist on our core engineering squad."
        />

        {/* Infinite Logo Marquee with Pause Control */}
        <Reveal className="mb-12 sm:mb-16">
          <div className="flex items-center justify-between gap-4 mb-3 px-1">
            <span className="text-xs font-mono uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              Verified Production Stack
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
              aria-label={isPaused ? 'Resume technology marquee' : 'Pause technology marquee'}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full text-xs font-medium glass-surface text-slate-700 dark:text-slate-200 hover:border-blue-500/40 dark:hover:border-cyan-400/40 transition-colors cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 text-blue-500 dark:text-cyan-400" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>

          <div
            className={`marquee-wrapper relative overflow-hidden rounded-2xl glass-card py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${
              shouldPauseMarquee ? 'marquee-paused' : ''
            }`}
          >
            <div className="flex w-max animate-marquee-track gap-4 px-2">
              {[...MARQUEE_TECHS, ...MARQUEE_TECHS].map((tech, idx) => {
                const { Icon, color } = getTechMeta(tech.name);
                return (
                  <button
                    key={`${tech.name}-${idx}`}
                    type="button"
                    onClick={() => {
                      setActiveCategory(tech.category);
                      setSelectedTech(tech.name);
                    }}
                    className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 hover:border-blue-500/50 dark:hover:border-cyan-400/50 transition-all cursor-pointer shrink-0"
                  >
                    <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" style={{ color }} aria-hidden="true" />
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap">
                      {tech.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="flex flex-wrap items-center justify-center gap-2 mb-10 sm:mb-12"
        >
          {['All', ...STACK_CATEGORIES.map((c) => c.id)].map((catId) => {
            const isActive = activeCategory === catId;
            return (
              <button
                key={catId}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(catId);
                  setSelectedTech(null);
                }}
                className={`relative min-h-[44px] px-5 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-600 dark:text-slate-300 glass-surface hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="techstack-active-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 shadow-md shadow-blue-600/25 -z-10"
                  />
                )}
                <span className="relative z-10">{catId === 'All' ? 'All Ecosystem' : catId}</span>
              </button>
            );
          })}
        </div>

        {/* Ecosystem Layout: Orbital Core Hub + Interactive Cards Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Central Brand Orbital Core */}
          <Reveal className="lg:col-span-4">
            <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col items-center text-center relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute -top-12 -right-12 w-40 h-40 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"
              />
              <div className="relative w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center my-2">
                {/* Outer Ring */}
                <div
                  className={`absolute inset-0 rounded-full border border-dashed border-blue-500/30 dark:border-cyan-400/30 ${
                    !prefersReducedMotion && !isPaused ? 'animate-spin-slow' : ''
                  }`}
                >
                  {['React.js', 'Java Spring Boot', 'Flutter', 'PostgreSQL'].map((name, i) => {
                    const { Icon, color } = getTechMeta(name);
                    const positions = [
                      'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2',
                      'right-0 top-1/2 translate-x-1/2 -translate-y-1/2',
                      'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2',
                      'left-0 top-1/2 -translate-x-1/2 -translate-y-1/2',
                    ];
                    return (
                      <div
                        key={name}
                        className={`absolute ${positions[i]} w-9 h-9 rounded-xl glass-surface flex items-center justify-center shadow-md`}
                        title={name}
                      >
                        <Icon className="w-4 h-4" style={{ color }} aria-hidden="true" />
                      </div>
                    );
                  })}
                </div>

                {/* Inner Ring */}
                <div className="absolute inset-8 rounded-full border border-slate-200/80 dark:border-white/10" />

                {/* Brand Core */}
                <div className="relative z-10 w-20 h-20 rounded-full bg-white p-1 ring-4 ring-blue-500/20 dark:ring-cyan-400/25 shadow-xl overflow-hidden">
                  <img
                    src={Logo}
                    alt="Auspicious Coder Core"
                    width="80"
                    height="80"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
              </div>

              <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white mt-3">
                Unified Engineering Core
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                {selectedTech
                  ? `Inspecting ${selectedTech} — tap any card to view its specialist ownership.`
                  : 'Full-stack interoperability across web, mobile, APIs, and relational/NoSQL databases.'}
              </p>

              <div className="grid grid-cols-2 gap-2.5 w-full mt-5 pt-5 border-t border-slate-200/80 dark:border-white/10">
                <div className="rounded-xl bg-slate-100/80 dark:bg-white/[0.04] p-3">
                  <div className="text-lg font-bold text-blue-600 dark:text-cyan-300">4</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Core Domains</div>
                </div>
                <div className="rounded-xl bg-slate-100/80 dark:bg-white/[0.04] p-3">
                  <div className="text-lg font-bold text-violet-600 dark:text-violet-300">15</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Stack Tools</div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Interactive Tech Cards Grid */}
          <div className="lg:col-span-8">
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
            >
              <AnimatePresence mode="popLayout">
                {visibleItems.map((item) => {
                  const { Icon, color } = getTechMeta(item.name);
                  const isSelected = selectedTech === item.name;
                  return (
                    <motion.div
                      key={item.name}
                      layout
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <TiltSpotlightCard
                        maxTilt={5}
                        spotlightColor="rgba(59, 130, 246, 0.14)"
                        className="h-full rounded-2xl"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedTech((prev) => (prev === item.name ? null : item.name))
                          }
                          aria-expanded={isSelected}
                          className={`group w-full h-full text-left p-5 rounded-2xl glass-card transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? 'ring-2 ring-blue-500 dark:ring-cyan-400'
                              : 'hover:border-blue-500/40 dark:hover:border-cyan-400/40'
                          }`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2 mb-3.5">
                              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                <Icon className="w-5 h-5" style={{ color }} aria-hidden="true" />
                              </div>

                              <span
                                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                                  LEVEL_STYLES[item.level] || LEVEL_STYLES.Advanced
                                }`}
                              >
                                {item.level}
                              </span>
                            </div>

                            <h4 className="font-heading text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                              {item.name}
                            </h4>
                            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                              {item.dev}
                            </p>
                          </div>

                          <div className="mt-3 pt-3 border-t border-slate-200/70 dark:border-white/[0.06]">
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                              {item.note}
                            </p>
                          </div>
                        </button>
                      </TiltSpotlightCard>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        <Reveal delay={0.15} className="mt-12 text-center">
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Need a specific stack combination?{' '}
            <a
              href="#contact"
              className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-cyan-300 hover:underline cursor-pointer"
            >
              <span>Tell us your stack requirements</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default TechStack;
