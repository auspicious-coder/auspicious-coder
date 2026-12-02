import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

const ProjectCard = ({ project }) => {
  // Determine gradient based on category or index
  const getGradient = (category) => {
    if (!category) return "from-primary-600 to-accent";
    const cat = category.toLowerCase();
    if (cat.includes('full') || cat.includes('front')) return "from-blue-600 to-cyan-500";
    if (cat.includes('mobile') || cat.includes('flutter')) return "from-purple-600 to-pink-500";
    if (cat.includes('back') || cat.includes('api')) return "from-green-600 to-emerald-500";
    return "from-orange-500 to-red-500";
  };

  // Determine mockup type based on category
  const getMockupType = (category) => {
    if (!category) return "dashboard";
    const cat = category.toLowerCase();
    if (cat.includes('mobile') || cat.includes('flutter')) return "mobile";
    if (cat.includes('back') || cat.includes('api')) return "code";
    return "dashboard";
  };

  const gradient = getGradient(project.category);
  const mockupType = getMockupType(project.category);

  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-2xl hover:shadow-primary-500/10 dark:hover:shadow-primary-500/5 transition-all duration-500 hover:-translate-y-2">
      
      {/* --- TOP: MOCKUP AREA --- */}
      <div className={`relative h-64 w-full bg-gradient-to-br ${gradient} p-4 overflow-hidden flex items-center justify-center`}>
        
        {/* Mockup Window */}
        <div className="w-[90%] h-[90%] bg-white/10 backdrop-blur-md rounded-xl border border-white/20 shadow-2xl overflow-hidden flex flex-col transform group-hover:scale-105 transition-transform duration-500">
          
          {/* Fake Browser Bar */}
          <div className="h-7 bg-white/10 border-b border-white/10 flex items-center px-3 gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
            <div className="ml-2 w-32 h-2 bg-white/20 rounded-full" />
          </div>
          
          {/* Fake App Content based on type */}
          <div className="flex-1 p-4 flex flex-col gap-3">
            
            {/* Dashboard Mockup */}
            {mockupType === 'dashboard' && (
              <div className="flex flex-col h-full gap-2">
                <div className="flex gap-2 h-1/3">
                  <div className="w-1/3 bg-white/20 rounded-lg" />
                  <div className="w-1/3 bg-white/20 rounded-lg" />
                  <div className="w-1/3 bg-white/20 rounded-lg" />
                </div>
                <div className="flex gap-2 flex-1">
                  <div className="w-2/3 bg-white/20 rounded-lg" />
                  <div className="w-1/3 bg-white/10 rounded-lg" />
                </div>
              </div>
            )}

            {/* Code/API Mockup */}
            {mockupType === 'code' && (
              <div className="font-mono text-[10px] md:text-xs text-white/80 leading-relaxed">
                <p className="text-green-300">GET /api/v1/users</p>
                <p>{`{`}</p>
                <p className="pl-4">"status": <span className="text-yellow-200">"success"</span>,</p>
                <p className="pl-4">"data": {`{`}</p>
                <p className="pl-8">"id": <span className="text-blue-300">1024</span>,</p>
                <p className="pl-8">"name": <span className="text-yellow-200">"John Doe"</span>,</p>
                <p className="pl-8">"role": <span className="text-yellow-200">"admin"</span></p>
                <p className="pl-4">{`}`}</p>
                <p>{`}`}</p>
              </div>
            )}

            {/* Mobile Mockup */}
            {mockupType === 'mobile' && (
              <div className="flex justify-center items-center h-full">
                <div className="w-24 h-full bg-black/40 rounded-t-2xl border-4 border-white/20 border-b-0 p-1 flex flex-col gap-1">
                  <div className="w-8 h-1 bg-white/30 rounded-full mx-auto mt-1" />
                  <div className="w-full h-8 bg-white/20 rounded-md mt-2" />
                  <div className="w-full h-8 bg-white/20 rounded-md" />
                  <div className="w-full h-8 bg-white/20 rounded-md" />
                  <div className="w-full h-8 bg-white/20 rounded-md mb-2" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Hover Overlay for Buttons */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          {project.demo && (
            <a 
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white text-slate-900 flex items-center justify-center hover:scale-110 hover:bg-primary-500 hover:text-white transition-all duration-300 shadow-lg"
              title="Live Demo"
            >
              <ExternalLink size={20} />
            </a>
          )}
          {project.github && (
            <a 
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white text-slate-900 flex items-center justify-center hover:scale-110 hover:bg-slate-800 hover:text-white transition-all duration-300 shadow-lg"
              title="Source Code"
            >
              <Github size={20} />
            </a>
          )}
        </div>
      </div>

      {/* --- BOTTOM: DETAILS AREA --- */}
      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-3 py-1 rounded-full">
              {project.category || "Project"}
            </span>
            {project.client === "Demo Project" && (
              <span className="text-[10px] font-medium px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                Showcase
              </span>
            )}
          </div>
          <ArrowUpRight className="text-slate-400 group-hover:text-primary-500 transition-colors" size={20} />
        </div>
        
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {project.title}
        </h3>
        
        <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-2 flex-grow">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies?.map((tech) => (
            <span 
              key={tech}
              className="text-xs font-medium px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-md border border-slate-200 dark:border-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 mt-auto">
          <div className="text-sm text-slate-500 dark:text-slate-400">
            <span className="block font-medium">Completed in {project.duration || "N/A"}</span>
            {project.client && (
              <span className="text-xs text-slate-400">For: {project.client}</span>
            )}
          </div>
          {project.year && (
            <span className="text-sm font-bold text-slate-400 dark:text-slate-600">{project.year}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;