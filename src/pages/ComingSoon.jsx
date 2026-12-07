import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Mail, Phone, Rocket } from 'lucide-react';
import Button from '../components/UI/Button';
import DarkModeToggle from '../components/UI/DarkModeToggle';
import Logo from '@/assets/logos/auspicious-coders-logo.png';
import { footerData } from '../data/footerData';
import { Reveal } from '../components/motion/MotionPrimitives';

const MILESTONES = [
  { label: 'Core Architecture', value: '100%' },
  { label: 'UI Engineering', value: '95%' },
  { label: 'QA & Polish', value: '90%' },
  { label: 'Release Readiness', value: '85%' },
];

const ComingSoon = () => {
  const [email, setEmail] = useState('');
  const [notified, setNotified] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setNotified(true);
    setEmail('');
  };

  return (
    <div className="min-h-dvh-screen bg-slate-50 dark:bg-[#030612] text-slate-700 dark:text-slate-300 relative overflow-hidden flex flex-col transition-colors duration-300">
      <div aria-hidden="true" className="absolute inset-0 bg-aurora-mesh pointer-events-none" />
      <div aria-hidden="true" className="absolute inset-0 bg-tech-grid opacity-45 pointer-events-none" />

      <header className="relative z-10 border-b border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-[#050814]/70 backdrop-blur-xl">
        <div className="container-custom py-4 flex items-center justify-between">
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

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-16">
        <Reveal className="w-full max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-surface text-xs font-mono uppercase tracking-[0.16em] text-blue-700 dark:text-cyan-300 mb-6">
            <Rocket className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Launching Soon</span>
          </div>

          <h1 className="section-title-clamp font-heading font-bold text-slate-900 dark:text-white mb-5">
            Something <span className="gradient-text">Extraordinary</span> is in Build
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto mb-10 leading-relaxed">
            Our engineering squad is putting the final touches on this module. Leave your email or
            reach out directly to our team.
          </p>

          {/* Build Progress Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mb-10">
            {MILESTONES.map((item) => (
              <div key={item.label} className="glass-card rounded-2xl p-4">
                <div className="font-heading text-2xl sm:text-3xl font-bold gradient-text">
                  {item.value}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.label}</div>
              </div>
            ))}
          </div>

          {/* Notify Box */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 max-w-md mx-auto mb-10 text-left">
            <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-3 text-center">
              Get Notified on Release
            </h2>

            {notified ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2.5 text-emerald-700 dark:text-emerald-300 text-sm">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>You&apos;re on the early-access list. We&apos;ll notify you at launch!</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <label htmlFor="notify-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="notify-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full min-h-[46px] px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:border-blue-500 dark:focus:border-cyan-400"
                />
                <Button type="submit" className="w-full">
                  Notify Me
                </Button>
              </form>
            )}
          </div>

          {/* Real Contact Info */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm mb-8">
            <a
              href={`mailto:${footerData.contact.email}`}
              className="inline-flex items-center gap-2 text-blue-600 dark:text-cyan-300 font-semibold hover:underline"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{footerData.contact.email}</span>
            </a>
            <a
              href={`tel:${footerData.contact.phone[0].replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 text-blue-600 dark:text-cyan-300 font-semibold hover:underline"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{footerData.contact.phone[0]}</span>
            </a>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl glass-surface text-sm font-semibold text-slate-800 dark:text-white hover:border-blue-500/40 dark:hover:border-cyan-400/40 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </Reveal>
      </main>
    </div>
  );
};

export default ComingSoon;
