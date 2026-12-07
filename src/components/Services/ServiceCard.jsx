import { motion } from 'motion/react';
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  Code2,
  Compass,
  Database,
  Palette,
  ServerCog,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { TiltSpotlightCard } from '../motion/MotionPrimitives';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

const SERVICE_ICONS = {
  1: Code2,
  2: Smartphone,
  3: ServerCog,
  4: Palette,
  5: Boxes,
  6: Compass,
};

const BENTO_SPANS = {
  1: 'lg:col-span-4',
  2: 'lg:col-span-2',
  3: 'lg:col-span-2',
  4: 'lg:col-span-4',
  5: 'lg:col-span-3',
  6: 'lg:col-span-3',
};

const ServiceMiniIllustration = ({ id }) => {
  switch (id) {
    case 1:
      return (
        <div
          aria-hidden="true"
          className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100/90 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 text-[11px] font-mono text-slate-600 dark:text-slate-300 mb-5"
        >
          <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-600 dark:text-cyan-300 font-semibold">
            React UI
          </span>
          <span className="text-slate-400">⇄</span>
          <span className="px-2 py-0.5 rounded bg-violet-500/15 text-violet-600 dark:text-violet-300 font-semibold">
            Spring / FastAPI
          </span>
          <span className="text-slate-400">⇄</span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 font-semibold">
            <Database className="w-3 h-3" /> PostgreSQL
          </span>
        </div>
      );
    case 2:
      return (
        <div
          aria-hidden="true"
          className="flex items-center gap-2 mb-5 px-3 py-2 rounded-xl bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10"
        >
          <div className="w-7 h-10 rounded-md border border-slate-300 dark:border-white/20 bg-white dark:bg-slate-900 p-1 flex flex-col gap-0.5">
            <span className="w-2.5 h-0.5 bg-slate-300 dark:bg-white/30 mx-auto rounded-full" />
            <span className="w-full h-2 bg-violet-500/30 rounded-sm mt-0.5" />
            <span className="w-full flex-1 bg-cyan-500/20 rounded-sm" />
          </div>
          <div className="text-[11px] font-mono text-slate-600 dark:text-slate-300 leading-tight">
            <div className="font-semibold text-slate-900 dark:text-white">iOS &amp; Android</div>
            <div className="text-slate-500 dark:text-slate-400">Single Dart / RN Core</div>
          </div>
        </div>
      );
    case 3:
      return (
        <div
          aria-hidden="true"
          className="mb-5 px-3 py-2 rounded-xl bg-slate-950/90 border border-white/10 font-mono text-[10px] text-slate-300 space-y-0.5"
        >
          <div className="text-emerald-400">POST /api/v1/auth • 200 OK</div>
          <div className="text-cyan-300">GET /api/v1/metrics • 14ms</div>
        </div>
      );
    case 4:
      return (
        <div
          aria-hidden="true"
          className="hidden sm:grid grid-cols-3 gap-2 mb-5 p-2.5 rounded-xl bg-slate-100/90 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10"
        >
          <div className="h-8 rounded-lg bg-gradient-to-r from-blue-500/25 to-cyan-500/25 border border-blue-500/20 flex items-center justify-center text-[10px] font-mono text-blue-700 dark:text-cyan-300">
            Tokens
          </div>
          <div className="h-8 rounded-lg bg-gradient-to-r from-violet-500/25 to-indigo-500/25 border border-violet-500/20 flex items-center justify-center text-[10px] font-mono text-violet-700 dark:text-violet-300">
            Components
          </div>
          <div className="h-8 rounded-lg bg-gradient-to-r from-cyan-500/25 to-emerald-500/25 border border-cyan-500/20 flex items-center justify-center text-[10px] font-mono text-emerald-700 dark:text-emerald-300">
            60 FPS UI
          </div>
        </div>
      );
    case 5:
      return (
        <div
          aria-hidden="true"
          className="flex items-center justify-between mb-5 px-3 py-2 rounded-xl bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 text-[11px] font-mono text-slate-600 dark:text-slate-300"
        >
          <span>MVC • Eloquent ORM</span>
          <span className="text-rose-500 dark:text-rose-400 font-semibold">PHP + MySQL</span>
        </div>
      );
    default:
      return (
        <div
          aria-hidden="true"
          className="flex items-center justify-between mb-5 px-3 py-2 rounded-xl bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 text-[11px] font-mono text-slate-600 dark:text-slate-300"
        >
          <span>System Audit • Roadmap</span>
          <span className="text-blue-600 dark:text-cyan-300 font-semibold">Architecture</span>
        </div>
      );
  }
};

const ServiceCard = ({ service }) => {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const Icon = SERVICE_ICONS[service.id] || Code2;
  const bentoSpan = BENTO_SPANS[service.id] || 'lg:col-span-2';
  const isWide = bentoSpan === 'lg:col-span-4' || bentoSpan === 'lg:col-span-3';

  return (
    <div className="h-full">
      <TiltSpotlightCard
        spotlightColor="rgba(56, 189, 248, 0.14)"
        maxTilt={4}
        className="group h-full rounded-3xl p-[1px] bg-gradient-to-br from-slate-200 via-slate-200/70 to-slate-200 dark:from-white/15 dark:via-white/[0.05] dark:to-white/10 hover:from-blue-500/60 hover:via-violet-500/50 hover:to-cyan-400/60 transition-all duration-500 shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-none hover:shadow-[0_20px_50px_rgba(37,99,235,0.14)]"
      >
        <div className="relative z-20 h-full flex flex-col rounded-[calc(1.5rem-1px)] bg-white/95 dark:bg-[#080d1d]/95 backdrop-blur-xl p-6 sm:p-7 transition-transform duration-300 group-hover:-translate-y-0.5 active:scale-[0.99]">
          {/* Subtle Decorative Top-Right Pattern */}
          <div
            aria-hidden="true"
            className={`absolute top-0 right-0 w-36 h-36 bg-gradient-to-br ${service.color} opacity-[0.06] dark:opacity-[0.09] rounded-bl-full rounded-tr-3xl pointer-events-none transition-opacity duration-500 group-hover:opacity-15`}
          />

          {/* Top Row: Animated Icon + Expert Badge */}
          <div className="flex items-start justify-between gap-3 mb-5 relative">
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { scale: 1.08, rotate: 4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${service.color} p-[1px] shadow-md shrink-0`}
            >
              <div className="w-full h-full rounded-[15px] bg-white dark:bg-[#080d1d] flex items-center justify-center text-slate-900 dark:text-white">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
            </motion.div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-white/10">
              <Sparkles className="w-3 h-3 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
              <span>{service.expert}</span>
            </span>
          </div>

          {/* Title & Description */}
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2.5 group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
            {service.title}
          </h3>
          <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
            {service.description}
          </p>

          {/* Distinct Bento Visual Composition */}
          <ServiceMiniIllustration id={service.id} />

          {/* Features */}
          <div
            className={`grid ${
              isWide ? 'sm:grid-cols-2' : 'grid-cols-1'
            } gap-2.5 mb-6 mt-auto`}
          >
            {service.features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300"
              >
                <CheckCircle2
                  className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0"
                  aria-hidden="true"
                />
                <span className="font-medium">{feature}</span>
              </div>
            ))}
          </div>

          {/* Footer Link */}
          <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.08]">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors cursor-pointer"
            >
              <span>Discuss this service</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </TiltSpotlightCard>
    </div>
  );
};

export default ServiceCard;
