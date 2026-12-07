import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import ProjectCard from './ProjectCard';
import projectsData from '../../data/projects.json';
import SectionTitle from '../common/SectionTitle';
import { MagneticButton } from '../motion/MotionPrimitives';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

const CATEGORIES = ['All', 'Full-Stack Demo', 'Mobile Demo', 'Backend Demo', 'Frontend Demo', 'AI Demo'];

const Projects = () => {
  const INITIAL_COUNT = 4;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const { prefersReducedMotion } = useDeviceCapabilities();

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  const visibleProjects =
    selectedCategory === 'All' && !showAll
      ? filteredProjects.slice(0, INITIAL_COUNT)
      : filteredProjects;

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 bg-white dark:bg-[#050918] overflow-hidden transition-colors duration-300"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[520px] h-[520px] bg-violet-500/[0.06] dark:bg-violet-600/[0.09] rounded-full blur-[130px] pointer-events-none"
      />

      <div className="container-custom relative z-10">
        <SectionTitle
          subtitle="Our Portfolio"
          title="Featured"
          highlight="Projects"
          description="Explore our showcase builds across full-stack web, Flutter mobile, FastAPI backends, and AI interfaces."
        />

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-center gap-2 mb-10 sm:mb-12"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const label = category === 'All' ? 'All Demos' : category.replace(' Demo', '');
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`relative min-h-[44px] px-4 sm:px-5 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-600 dark:text-slate-300 glass-surface hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projects-active-category"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 shadow-md shadow-blue-600/25 -z-10"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {selectedCategory === 'All' && filteredProjects.length > INITIAL_COUNT && (
          <div className="text-center mt-12 sm:mt-14">
            <MagneticButton
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center justify-center min-h-[48px] px-8 py-3.5 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 rounded-xl shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 transition-shadow cursor-pointer"
            >
              {showAll ? 'Show Fewer Projects' : `View All Projects (${filteredProjects.length})`}
            </MagneticButton>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
