import SectionTitle from '../common/SectionTitle';
import { CheckCircle2, Users, Code, Zap, MessageSquare, Shield, Sparkles } from 'lucide-react';

const About = () => {
  // Features updated with professional tone
  const features = [
    { 
      icon: <Users className="w-5 h-5" />,
      title: "Senior Developers Only", 
      description: "Work directly with experienced engineers. No trainees, no outsourcing."
    },
    { 
      icon: <Code className="w-5 h-5" />,
      title: "Full-Stack Expertise", 
      description: "From React and Java to Python and Flutter, we cover the entire stack."
    },
    { 
      icon: <MessageSquare className="w-5 h-5" />,
      title: "Direct Communication", 
      description: "Skip the middlemen. Communicate directly with the developers writing your code."
    },
    { 
      icon: <Zap className="w-5 h-5" />,
      title: "Agile & Fast", 
      description: "Our lean team structure allows for quick decisions and rapid execution."
    },
    { 
      icon: <Shield className="w-5 h-5" />,
      title: "100% Code Ownership", 
      description: "You own the code from day one. No vendor lock-in, full transparency."
    },
    { 
      icon: <CheckCircle2 className="w-5 h-5" />,
      title: "Quality Guaranteed", 
      description: "We follow industry best practices to deliver clean, scalable, and secure code."
    },
  ];

  const realStats = [
    { label: "Combined Experience", value: "15+ Years" },
    { label: "Core Tech Stacks", value: "5+" },
    { label: "Senior Experts", value: "6" },
    { label: "Response Time", value: "< 4 Hrs" },
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-[#0B1120] relative overflow-hidden transition-colors duration-300">
      {/* Background Element */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary-400/5 dark:bg-primary-600/5 rounded-full blur-[100px] -z-10" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* ================= LEFT COLUMN - CONTENT ================= */}
          <div>
            <SectionTitle
              subtitle="Our Approach"
              title="Why Work With A"
              highlight="Small Expert Team"
              description=""
            />
            
            <div className="space-y-6 mt-6">
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                Many agencies claim to have senior teams but end up assigning junior developers to your project. <strong className="text-slate-900 dark:text-white">We do things differently.</strong>
              </p>
              
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                At <strong className="text-slate-900 dark:text-white">Auspicious Coder</strong>, our team consists of experienced industry professionals who have joined forces to build a lean, high-impact agency. By eliminating corporate bureaucracy, we work directly with you to deliver results faster.
              </p>
              
              {/* Modern Highlight Box */}
              <div className="relative p-6 rounded-2xl bg-gradient-to-r from-primary-50 to-transparent dark:from-primary-900/20 dark:to-transparent border border-primary-100 dark:border-primary-900/30 my-8 overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary-500" />
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary-100 dark:bg-primary-900/50 rounded-lg text-primary-600 dark:text-primary-400 shrink-0 mt-1">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1 text-lg">Our Advantage</h4>
                    <p className="text-slate-600 dark:text-slate-400">
                      Need a Java backend? Our Java expert codes it. Need a React frontend? Our React specialist builds it. <strong className="text-slate-900 dark:text-white">Each project is handled by the right expert from day one.</strong>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Feature Grid - Modern Style */}
            <div className="grid sm:grid-cols-2 gap-4 mt-10">
              {features.map((feature, index) => (
                <div key={index} className="group flex gap-4 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform shadow-sm">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1 text-sm">{feature.title}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* ================= RIGHT COLUMN - DARK STATS CARD ================= */}
          <div className="relative lg:mt-16">
            {/* Main Card */}
            <div className="relative bg-slate-900 dark:bg-slate-900/80 rounded-3xl p-8 md:p-10 border border-slate-800 dark:border-slate-700 shadow-2xl overflow-hidden">
              
              {/* Decorative Glows */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/20 rounded-full blur-[80px] -z-0" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -z-0" />

              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                  <span className="w-2 h-8 bg-primary-500 rounded-full inline-block"></span>
                  By The Numbers
                </h3>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mb-10">
                  {realStats.map((stat, index) => (
                    <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-colors">
                      <div className="text-2xl md:text-3xl font-black text-white mb-1">{stat.value}</div>
                      <div className="text-xs font-medium text-slate-400">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Arsenal */}
                <div className="mb-10">
                  <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-accent" /> Our Tech Arsenal
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {['Java/Spring', 'React.js', 'Python', 'Flutter', 'PostgreSQL', 'Laravel'].map((tech) => (
                      <span key={tech} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-slate-300 hover:bg-primary-500/20 hover:border-primary-500/50 transition-colors cursor-default">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Promise Footer */}
                <div className="pt-6 border-t border-white/10">
                  <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary-400" /> Our Promise
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    To deliver <strong className="text-white">expert-level code</strong> without the agency markup. You pay for top-tier developers, not for fancy offices or middle management.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;