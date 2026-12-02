import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

const ServiceCard = ({ service }) => {
  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary-500/10 flex flex-col h-full">
      
      {/* Hover Background Glow */}
      <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 blur-xl -z-10`} />

      {/* Top Row: Icon & Expert Badge */}
      <div className="flex items-start justify-between mb-6">
        {/* Gradient Icon Box */}
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} p-[1px] shadow-lg group-hover:scale-110 transition-transform duration-500`}>
          <div className="w-full h-full bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center">
            <span className="text-2xl">{service.icon}</span>
          </div>
        </div>
        
        {/* Expert Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <Sparkles className="w-3 h-3 text-primary-500" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            {service.expert}
          </span>
        </div>
      </div>
      
      {/* Title & Description */}
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
        {service.title}
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 flex-grow">
        {service.description}
      </p>
      
      {/* Features List */}
      <div className="space-y-3 mb-8">
        {service.features.map((feature, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${service.color} p-[1px] flex items-center justify-center shrink-0`}>
              <div className="w-full h-full bg-white dark:bg-slate-900 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" />
              </div>
            </div>
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {feature}
            </span>
          </div>
        ))}
      </div>
      
      {/* Bottom Action Link */}
      <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800">
        <a 
          href="#contact" 
          className="inline-flex items-center text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors"
        >
          Discuss this service 
          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
        </a>
      </div>
    </div>
  );
};

export default ServiceCard;