import TeamCard from './TeamCard';
import teamData from '../../data/team.json';
import SectionTitle from '../common/SectionTitle';
import { ArrowRight } from 'lucide-react';

const Team = () => {
  return (
    <section id="team" className="py-24 bg-white dark:bg-[#0B1120] relative overflow-hidden transition-colors duration-300">
      {/* Background Glow - Changes color based on mode */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-400/10 dark:bg-primary-600/10 rounded-full blur-[150px] -z-10" />

      <div className="container-custom relative z-10">
        <SectionTitle
          subtitle="Meet Our Experts"
          title="The Brilliant Minds Behind"
          highlight="Auspicious Coder"
        />
        
        {/* Grid: 2 cols mobile, 3 tablet, 5 large screen for perfect 2 rows of 5 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mt-16">
          {teamData.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="inline-flex items-center justify-center p-1 bg-gradient-to-r from-primary-600 to-accent rounded-full hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-primary-500/30">
            <div className="bg-white dark:bg-[#0B1120] px-8 py-3 rounded-full flex items-center gap-2">
              <span className="font-semibold text-slate-900 dark:text-white">We're hiring!</span>
              <a href="#contact" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 flex items-center gap-1 transition-colors font-bold">
                Join our team <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;