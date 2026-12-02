import { useState } from 'react';
import ProjectCard from './ProjectCard';
import projectsData from '../../data/projects.json';
import SectionTitle from '../common/SectionTitle';

const Projects = () => {
  const INITIAL_COUNT = 4;
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll
    ? projectsData
    : projectsData.slice(0, INITIAL_COUNT);

  return (
    <section id="projects" className="py-24 bg-slate-50 dark:bg-[#0B1120] relative overflow-hidden transition-colors duration-300">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-400/5 dark:bg-primary-600/5 rounded-full blur-[100px] -z-10" />

      <div className="container-custom relative z-10">
        <SectionTitle
          subtitle="Our Portfolio"
          title="Featured"
          highlight="Projects"
          description="Explore our recent work that showcases our expertise and innovation"
        />

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10 mt-16">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Show button only if projects > 4 */}
        {projectsData.length > INITIAL_COUNT && !showAll && (
          <div className="text-center mt-16">
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-slate-900 dark:bg-primary-600 rounded-xl hover:bg-slate-800 dark:hover:bg-primary-500 transition-all duration-300 shadow-lg shadow-slate-900/20 hover:shadow-primary-500/30 hover:-translate-y-1"
            >
              View All Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;