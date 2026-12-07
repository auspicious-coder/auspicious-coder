import { useEffect } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import DarkModeToggle from '../components/UI/DarkModeToggle';
import Logo from '@/assets/logos/auspicious-coders-logo.png';
import { Reveal } from '../components/motion/MotionPrimitives';

const LegalPage = ({ title, lastUpdated, content }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [title]);

  return (
    <div className="min-h-dvh-screen bg-slate-50 dark:bg-[#030612] text-slate-700 dark:text-slate-300 relative overflow-hidden transition-colors duration-300">
      <div aria-hidden="true" className="absolute inset-0 bg-aurora-mesh pointer-events-none" />
      <div aria-hidden="true" className="absolute inset-0 bg-tech-grid opacity-40 pointer-events-none" />

      {/* Top Bar */}
      <header className="relative z-10 border-b border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-[#050814]/70 backdrop-blur-xl">
        <div className="container-custom py-4 flex items-center justify-between gap-4">
          <Link to="/" className="inline-flex items-center gap-2.5 min-h-[44px]">
            <div className="w-9 h-9 rounded-full bg-white p-0.5 ring-2 ring-blue-500/30 dark:ring-cyan-400/35 overflow-hidden">
              <img
                src={Logo}
                alt="Auspicious Coder"
                width="36"
                height="36"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <span className="font-heading font-bold text-slate-900 dark:text-white">
              Auspicious Coder
            </span>
          </Link>

          <DarkModeToggle />
        </div>
      </header>

      <main className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl glass-surface text-sm font-semibold text-blue-600 dark:text-cyan-300 hover:border-blue-500/40 dark:hover:border-cyan-400/40 mb-8 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <Reveal>
          <article className="glass-card rounded-3xl p-6 sm:p-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 dark:bg-cyan-400/10 text-blue-700 dark:text-cyan-300 text-xs font-mono uppercase tracking-wider mb-4">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Legal Document</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-2">
              {title}
            </h1>
            <p className="text-xs sm:text-sm font-mono text-slate-500 dark:text-slate-400 pb-6 mb-8 border-b border-slate-200 dark:border-white/10">
              Last Updated: {lastUpdated}
            </p>

            <div className="space-y-5 text-sm sm:text-base leading-relaxed [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 dark:[&_h2]:text-white [&_h2]:pt-4 [&_h2]:pb-1 [&_p]:text-slate-600 dark:[&_p]:text-slate-300">
              {content}
            </div>
          </article>
        </Reveal>
      </main>
    </div>
  );
};

export default LegalPage;
