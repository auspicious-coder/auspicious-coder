import { Reveal } from '../motion/MotionPrimitives';

const SectionTitle = ({ subtitle, title, highlight, description, align = 'center' }) => {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center';

  return (
    <Reveal className={`flex flex-col ${alignment} mb-12 md:mb-16`}>
      {subtitle && (
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.16em] bg-blue-500/10 dark:bg-cyan-400/10 text-blue-700 dark:text-cyan-300 border border-blue-500/20 dark:border-cyan-400/25 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-cyan-400 animate-pulse" />
          {subtitle}
        </span>
      )}

      <h2 className="section-title-clamp font-bold text-slate-900 dark:text-white tracking-tight">
        {title}{' '}
        {highlight && (
          <span className="gradient-text animate-gradient-flow">{highlight}</span>
        )}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed ${
            align === 'left' ? 'max-w-xl' : 'max-w-2xl mx-auto'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
};

export default SectionTitle;
