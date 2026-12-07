import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Users } from 'lucide-react';
import TeamCard from './TeamCard';
import teamData from '../../data/team.json';
import SectionTitle from '../common/SectionTitle';
import { Reveal, StaggerContainer, StaggerItem } from '../motion/MotionPrimitives';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

const PHOTOGRAPHED_IDS = new Set([1, 3, 4, 5, 8, 10, 13]);

const Team = () => {
  const [showExtended, setShowExtended] = useState(false);
  const carouselRef = useRef(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  const coreMembers = teamData.filter((m) => PHOTOGRAPHED_IDS.has(m.id));
  const extendedMembers = teamData.filter((m) => !PHOTOGRAPHED_IDS.has(m.id));

  const scrollCarousel = (dir) => {
    if (!carouselRef.current) return;
    const step = Math.min(carouselRef.current.clientWidth * 0.85, 340);
    carouselRef.current.scrollBy({
      left: dir * step,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="team"
      className="relative py-20 sm:py-28 bg-white dark:bg-[#050918] overflow-hidden transition-colors duration-300"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] bg-cyan-500/[0.06] dark:bg-cyan-500/[0.08] rounded-full blur-[150px] pointer-events-none"
      />

      <div className="container-custom relative z-10">
        <SectionTitle
          subtitle="Meet Our Experts"
          title="The Brilliant Minds Behind"
          highlight="Auspicious Coder"
          description="Our core engineering leaders and specialists — direct collaboration from architecture to deployment."
        />

        {/* Mobile Swipe Controls (< sm) */}
        <div className="flex sm:hidden items-center justify-between mb-4 px-1">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Swipe squad ({coreMembers.length})
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel(-1)}
              aria-label="Previous team member"
              className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl glass-surface flex items-center justify-center text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel(1)}
              aria-label="Next team member"
              className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl glass-surface flex items-center justify-center text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile Snap Carousel (< sm) */}
        <div
          ref={carouselRef}
          className="flex sm:hidden gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {coreMembers.map((member) => (
            <div
              key={member.id}
              className="w-[80vw] max-w-[310px] shrink-0 snap-center"
            >
              <TeamCard member={member} />
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Portrait Grid (>= sm) */}
        <StaggerContainer className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:[&>*:last-child:nth-child(3n+1)]:col-start-2">
          {coreMembers.map((member) => (
            <StaggerItem key={member.id} className="h-full">
              <TeamCard member={member} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Extended Specialist Roster Toggle */}
        {extendedMembers.length > 0 && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowExtended((prev) => !prev)}
              aria-expanded={showExtended}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold glass-surface text-slate-800 dark:text-slate-100 hover:border-blue-500/40 dark:hover:border-cyan-400/40 transition-colors cursor-pointer"
            >
              <Users className="w-4 h-4 text-blue-600 dark:text-cyan-300" aria-hidden="true" />
              <span>
                {showExtended
                  ? 'Hide Extended Specialist Roster'
                  : `View Extended Specialist Squad (${extendedMembers.length})`}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {showExtended && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8 text-left">
                    {extendedMembers.map((member) => (
                      <TeamCard key={member.id} member={member} compact />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Hiring Banner */}
        <Reveal delay={0.12} className="text-center mt-14">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 px-6 py-3.5 rounded-2xl glass-card">
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              We&apos;re hiring senior builders!
            </span>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 dark:text-cyan-300 hover:underline cursor-pointer"
            >
              <span>Join our team</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Team;
