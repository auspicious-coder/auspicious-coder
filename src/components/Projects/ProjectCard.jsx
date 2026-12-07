import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Github,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react';
import { TiltSpotlightCard } from '../motion/MotionPrimitives';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

const getMockupTheme = (category = '') => {
  const cat = category.toLowerCase();
  if (cat.includes('full')) {
    return {
      gradient: 'from-blue-600/90 via-indigo-600/85 to-cyan-500/85',
      type: 'ecommerce',
      domain: 'store.auspiciouscoders.com',
    };
  }
  if (cat.includes('mobile')) {
    return {
      gradient: 'from-violet-600/90 via-purple-600/85 to-indigo-600/85',
      type: 'mobile',
      domain: 'mobile.auspiciouscoders.com',
    };
  }
  if (cat.includes('back') || cat.includes('api')) {
    return {
      gradient: 'from-emerald-600/90 via-teal-600/85 to-cyan-600/85',
      type: 'api',
      domain: 'api.auspiciouscoders.com/docs',
    };
  }
  if (cat.includes('ai')) {
    return {
      gradient: 'from-indigo-600/90 via-blue-600/85 to-violet-600/85',
      type: 'ai',
      domain: 'ai.auspiciouscoders.com',
    };
  }
  return {
    gradient: 'from-sky-600/90 via-blue-600/85 to-indigo-600/85',
    type: 'dashboard',
    domain: 'admin.auspiciouscoders.com',
  };
};

const MockupPreviewBody = ({ type }) => {
  switch (type) {
    case 'ecommerce':
      return (
        <div className="flex flex-col h-full gap-2.5">
          <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white/15 text-[10px] font-mono text-white/90">
            <span>Catalog • Storefront</span>
            <span>Cart (3)</span>
          </div>
          <div className="grid grid-cols-3 gap-2 flex-1">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="rounded-lg bg-white/15 border border-white/15 p-2 flex flex-col justify-between"
              >
                <div className="w-full h-12 rounded-md bg-white/20" />
                <div className="space-y-1 mt-1.5">
                  <div className="h-1.5 w-3/4 rounded bg-white/40" />
                  <div className="h-1.5 w-1/2 rounded bg-cyan-300/60" />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case 'mobile':
      return (
        <div className="flex justify-center items-center h-full gap-4">
          <div className="w-28 h-full rounded-2xl bg-slate-950/75 border-2 border-white/25 p-2 flex flex-col gap-1.5 shadow-xl">
            <div className="w-8 h-1 bg-white/30 rounded-full mx-auto mb-1" />
            <div className="px-2 py-1.5 rounded-lg bg-violet-500/30 border border-violet-300/30 text-[9px] font-mono text-white">
              Today • 4 Tasks
            </div>
            <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-md bg-white/10 text-[8px] text-white/85">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>UI Sprint</span>
            </div>
            <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-md bg-white/10 text-[8px] text-white/85">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>Offline Sync</span>
            </div>
            <div className="mt-auto h-5 rounded-md bg-gradient-to-r from-violet-500 to-cyan-500 opacity-80" />
          </div>
          <div className="hidden sm:flex flex-col gap-2 text-[10px] font-mono text-white/90">
            <span className="px-2.5 py-1 rounded-lg bg-white/15 border border-white/15">
              Flutter + Dart
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/15 border border-white/15">
              Firebase Sync
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/15 border border-white/15">
              Push Alerts
            </span>
          </div>
        </div>
      );
    case 'api':
      return (
        <div className="font-mono text-[10px] sm:text-[11px] text-white/90 leading-relaxed space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-emerald-400/25 text-emerald-200 font-bold">
              GET
            </span>
            <span className="text-cyan-200">/api/v1/health</span>
            <span className="ml-auto text-emerald-300">200 OK</span>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-950/60 border border-white/15 text-[10px]">
            <div className="text-slate-300">{'{'}</div>
            <div className="pl-3">
              &quot;service&quot;: <span className="text-amber-200">&quot;fastapi-core&quot;</span>,
            </div>
            <div className="pl-3">
              &quot;auth&quot;: <span className="text-emerald-300">&quot;JWT-Bearer&quot;</span>,
            </div>
            <div className="pl-3">
              &quot;docs&quot;: <span className="text-cyan-300">&quot;/swagger-ui&quot;</span>
            </div>
            <div className="text-slate-300">{'}'}</div>
          </div>
        </div>
      );
    case 'ai':
      return (
        <div className="flex flex-col h-full justify-between gap-2 text-[10px] font-mono">
          <div className="self-end max-w-[80%] px-3 py-1.5 rounded-xl rounded-br-sm bg-white/20 text-white">
            Track order status #AC-402
          </div>
          <div className="self-start max-w-[85%] px-3 py-2 rounded-xl rounded-bl-sm bg-slate-950/70 border border-cyan-300/30 text-cyan-100">
            <div className="flex items-center gap-1.5 text-cyan-300 text-[9px] mb-0.5">
              <Sparkles className="w-2.5 h-2.5" />
              <span>AI Assistant • WebSocket</span>
            </div>
            Order #AC-402 is verified and scheduled for dispatch today.
          </div>
          <div className="h-6 rounded-lg bg-white/10 border border-white/15 px-2.5 flex items-center justify-between text-white/60 text-[9px]">
            <span>Ask anything...</span>
            <span className="px-1.5 py-0.5 rounded bg-cyan-400/30 text-cyan-100">Send</span>
          </div>
        </div>
      );
    default:
      return (
        <div className="flex flex-col h-full gap-2">
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Users', w: 'w-2/3' },
              { label: 'Metrics', w: 'w-3/4' },
              { label: 'Role', w: 'w-1/2' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-lg bg-white/15 p-2">
                <div className="text-[9px] font-mono text-white/75">{stat.label}</div>
                <div className={`h-2 ${stat.w} rounded bg-white/40 mt-1`} />
              </div>
            ))}
          </div>
          <div className="flex-1 grid grid-cols-12 gap-2">
            <div className="col-span-8 rounded-lg bg-white/15 p-2 flex items-end gap-1.5">
              {[35, 62, 48, 82, 68, 92].map((h, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-t bg-cyan-300/60"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="col-span-4 rounded-lg bg-white/10 p-2 space-y-1.5">
              <div className="h-2 w-full rounded bg-white/30" />
              <div className="h-2 w-4/5 rounded bg-white/25" />
              <div className="h-2 w-3/4 rounded bg-white/20" />
            </div>
          </div>
        </div>
      );
  }
};

const ProjectCard = ({ project }) => {
  const [expanded, setExpanded] = useState(false);
  const { prefersReducedMotion } = useDeviceCapabilities();
  const { gradient, type, domain } = getMockupTheme(project.category);

  return (
    <TiltSpotlightCard
      maxTilt={4}
      spotlightColor="rgba(56, 189, 248, 0.14)"
      className="group h-full rounded-3xl p-[1px] bg-gradient-to-br from-slate-200 via-slate-200/70 to-slate-200 dark:from-white/15 dark:via-white/[0.05] dark:to-white/10 hover:from-blue-500/60 hover:via-violet-500/50 hover:to-cyan-400/60 transition-all duration-500"
    >
      <article className="relative z-20 h-full flex flex-col rounded-[calc(1.5rem-1px)] bg-white/95 dark:bg-[#080d1d]/95 backdrop-blur-xl overflow-hidden shadow-[0_12px_36px_rgba(15,23,42,0.06)] dark:shadow-none">
        {/* Top Browser Mockup Frame */}
        <div
          className={`relative h-56 sm:h-64 w-full bg-gradient-to-br ${gradient} p-4 sm:p-5 overflow-hidden flex items-center justify-center`}
        >
          <div className="w-full h-full bg-slate-950/35 backdrop-blur-md rounded-xl border border-white/25 shadow-2xl overflow-hidden flex flex-col transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            {/* Browser Bar */}
            <div className="h-7 bg-black/25 border-b border-white/15 flex items-center px-3 gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-300/90" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
              <span className="ml-2 px-2 py-0.5 rounded bg-white/10 text-[9px] font-mono text-white/80 truncate max-w-[170px]">
                {domain}
              </span>
            </div>

            {/* Preview Content */}
            <div className="flex-1 p-3 sm:p-4 overflow-hidden">
              <MockupPreviewBody type={type} />
            </div>
          </div>

          {/* Desktop Hover Quick Links (also accessible in footer below for touch/keyboard) */}
          <div className="hidden md:flex absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 items-center justify-center gap-3 pointer-events-none group-hover:pointer-events-auto">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-white text-slate-950 font-semibold text-sm shadow-xl hover:bg-cyan-300 transition-colors cursor-pointer"
                aria-label={`Open live demo for ${project.title}`}
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 text-white border border-white/20 font-semibold text-sm shadow-xl hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label={`View GitHub repository for ${project.title}`}
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </div>

        {/* Bottom Details */}
        <div className="p-6 sm:p-7 flex flex-col flex-grow">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-500/10 dark:bg-cyan-400/10 text-blue-700 dark:text-cyan-300 border border-blue-500/20 dark:border-cyan-400/25">
                {project.category}
              </span>
              {project.status && (
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10">
                  {project.status}
                </span>
              )}
            </div>

            {project.year && (
              <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
                {project.year}
              </span>
            )}
          </div>

          <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2.5 group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors flex items-center justify-between gap-2">
            <span>{project.title}</span>
            <ArrowUpRight
              className="w-5 h-5 text-slate-400 group-hover:text-blue-500 dark:group-hover:text-cyan-300 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </h3>

          <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Animated Technology Badges */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.technologies?.map((tech) => (
              <span
                key={tech}
                className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 hover:border-blue-500/40 dark:hover:border-cyan-400/40 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Expandable Features Drawer */}
          {project.features && project.features.length > 0 && (
            <div className="mb-4">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-blue-600 dark:text-cyan-300 hover:underline cursor-pointer"
              >
                <span>{expanded ? 'Hide Key Features' : 'View Key Features'}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    expanded ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 pb-1">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-emerald-500 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Footer Meta + Accessible Action Buttons */}
          <div className="mt-auto pt-4 border-t border-slate-200/80 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-500 dark:text-slate-400 space-y-0.5">
              <div className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                <Clock className="w-3.5 h-3.5 text-blue-500 dark:text-cyan-400" aria-hidden="true" />
                <span>Built in {project.duration || 'N/A'}</span>
              </div>
              {project.client && <div>Scope: {project.client}</div>}
            </div>

            <div className="flex items-center gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub repository for ${project.title}`}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-white/[0.06] text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-white/10 hover:border-blue-500/40 dark:hover:border-cyan-400/40 transition-colors cursor-pointer"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Code</span>
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Live demo for ${project.title}`}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-sm transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </TiltSpotlightCard>
  );
};

export default ProjectCard;
