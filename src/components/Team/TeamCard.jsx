import { Linkedin, Github } from 'lucide-react';
import { FaXTwitter } from "react-icons/fa6";

const TeamCard = ({ member }) => {
  // Generate a random gradient based on name for fallback avatar
  const gradients = [
    'from-purple-500 to-pink-500',
    'from-cyan-400 to-blue-500',
    'from-green-400 to-emerald-600',
    'from-yellow-400 to-orange-500',
    'from-red-400 to-rose-600'
  ];
  const gradientIndex = member.name.length % gradients.length;
  const fallbackGradient = gradients[gradientIndex];

  return (
    <div className="group relative h-full">
      {/* Card Container - Uses theme colors */}
      <div className="relative h-full flex flex-col bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl dark:shadow-none transition-all duration-500 hover:-translate-y-2 hover:border-primary-500/50 dark:hover:border-primary-500/50">
        
        {/* Hover Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 dark:from-primary-900/20 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500 pointer-events-none" />

        {/* Profile Image Area */}
        <div className="relative z-10 w-28 h-28 mx-auto mb-5 rounded-full p-1 bg-slate-100 dark:bg-slate-800 group-hover:bg-gradient-to-br group-hover:from-primary-500 group-hover:to-accent transition-all duration-500">
          <div className="w-full h-full rounded-full overflow-hidden bg-white dark:bg-slate-900 flex items-center justify-center">
            {member.image ? (
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
            ) : null}
            
            {/* Fallback Initials */}
            <div 
              className={`w-full h-full bg-gradient-to-br ${fallbackGradient} flex items-center justify-center text-2xl font-black text-white`}
              style={{ display: member.image ? 'none' : 'flex' }}
            >
              {member.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="relative z-10 flex flex-col flex-grow text-center">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
            {member.name}
          </h3>
          
          <p className="text-sm font-semibold text-primary-600 dark:text-primary-400 mb-3">
            {member.role}
          </p>

          <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed mb-4 flex-grow">
            {member.bio.length > 70 ? member.bio.substring(0, 70) + '...' : member.bio}
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-1.5 justify-center mb-4">
            {member.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="text-[10px] font-medium px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
              >
                {skill}
              </span>
            ))}
            {member.skills.length > 3 && (
              <span className="text-[10px] font-medium px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                +{member.skills.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Social Icons - Bottom */}
        <div className="relative z-10 flex justify-center space-x-3 mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
          {member.social?.linkedin && (
            <a
              href={member.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all duration-300 hover:scale-110"
            >
              <Linkedin size={14} />
            </a>
          )}
          {member.social?.twitter && (
            <a
              href={member.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 hover:scale-110"
            >
              <FaXTwitter size={14} />
            </a>
          )}
          {member.social?.github && (
            <a
              href={member.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 hover:scale-110"
            >
              <Github size={14} />
            </a>
          )}
          {/* If no socials, show a placeholder or nothing */}
          {(!member.social || Object.keys(member.social).length === 0) && (
            <span className="text-xs text-slate-400 dark:text-slate-600">No socials</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeamCard;