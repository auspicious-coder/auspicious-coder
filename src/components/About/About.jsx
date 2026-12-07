import {
  CheckCircle2,
  Code,
  MessageSquare,
  Shield,
  Sparkles,
  Users,
  Zap,
  Compass,
  Cpu,
  Rocket,
} from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import {
  CountUp,
  Reveal,
  StaggerContainer,
  StaggerItem,
  TiltSpotlightCard,
} from '../motion/MotionPrimitives';

const VALUES = [
  {
    icon: Users,
    title: 'Senior Developers Only',
    description: 'Work directly with experienced engineers. No trainees, no outsourcing.',
  },
  {
    icon: Code,
    title: 'Full-Stack Expertise',
    description: 'From React and Java to Python and Flutter, we cover the entire stack.',
  },
  {
    icon: MessageSquare,
    title: 'Direct Communication',
    description: 'Skip the middlemen. Communicate directly with the developers writing your code.',
  },
  {
    icon: Zap,
    title: 'Agile & Fast',
    description: 'Our lean team structure allows for quick decisions and rapid execution.',
  },
  {
    icon: Shield,
    title: '100% Code Ownership',
    description: 'You own the code from day one. No vendor lock-in, full transparency.',
  },
  {
    icon: CheckCircle2,
    title: 'Quality Guaranteed',
    description: 'We follow industry best practices to deliver clean, scalable, and secure code.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    icon: Compass,
    title: 'Direct Discovery',
    desc: 'Speak directly with senior architects to align on scope, stack, and timeline.',
  },
  {
    step: '02',
    icon: Cpu,
    title: 'Specialist Engineering',
    desc: 'Your Java, React, Python, or Flutter features are built by each domain’s expert.',
  },
  {
    step: '03',
    icon: Rocket,
    title: 'Client-Owned Launch',
    desc: 'Clean repositories, documentation, and full intellectual property handed to you.',
  },
];

const VERIFIED_STATS = [
  { label: 'Combined Experience', target: 15, suffix: '+ Years', prefix: '' },
  { label: 'Core Tech Stacks', target: 5, suffix: '+', prefix: '' },
  { label: 'Senior Experts', target: 6, suffix: '', prefix: '' },
  { label: 'Response Time', target: 4, suffix: ' Hrs', prefix: '< ' },
];

const TECH_ARSENAL = ['Java/Spring', 'React.js', 'Python', 'Flutter', 'PostgreSQL', 'Laravel'];

const About = () => {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-slate-50 dark:bg-[#030612] overflow-hidden transition-colors duration-300"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-0 w-[520px] h-[520px] bg-blue-500/[0.06] dark:bg-blue-600/[0.08] rounded-full blur-[140px] pointer-events-none"
      />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* ==================== LEFT COLUMN: BRAND STORY ==================== */}
          <div className="lg:col-span-7">
            <SectionTitle
              align="left"
              subtitle="Our Story & Approach"
              title="Why Work With A"
              highlight="Small Expert Team"
              description=""
            />

            <Reveal className="space-y-5 -mt-6">
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Many agencies claim to have senior teams but end up assigning junior developers to
                your project.{' '}
                <strong className="text-slate-900 dark:text-white font-semibold">
                  We do things differently.
                </strong>
              </p>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                At{' '}
                <strong className="text-slate-900 dark:text-white font-semibold">
                  Auspicious Coder
                </strong>
                , our team consists of experienced industry professionals who have joined forces to
                build a lean, high-impact agency. By eliminating corporate bureaucracy, we work
                directly with you to deliver results faster.
              </p>
            </Reveal>

            {/* Our Advantage Highlight */}
            <Reveal delay={0.1} className="my-8">
              <div className="relative p-6 rounded-2xl glass-card border-l-4 border-l-blue-600 dark:border-l-cyan-400 overflow-hidden">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 dark:bg-cyan-400/10 border border-blue-500/20 dark:border-cyan-400/25 flex items-center justify-center text-blue-600 dark:text-cyan-300 shrink-0 mt-0.5">
                    <Sparkles className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-slate-900 dark:text-white text-lg mb-1">
                      Our Advantage
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      Need a Java backend? Our Java expert codes it. Need a React frontend? Our
                      React specialist builds it.{' '}
                      <strong className="text-slate-900 dark:text-white font-semibold">
                        Each project is handled by the right expert from day one.
                      </strong>
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Interactive Values Grid */}
            <StaggerContainer className="grid sm:grid-cols-2 gap-4 mt-8">
              {VALUES.map((val) => {
                const Icon = val.icon;
                return (
                  <StaggerItem key={val.title}>
                    <TiltSpotlightCard
                      maxTilt={4}
                      spotlightColor="rgba(59, 130, 246, 0.12)"
                      className="h-full rounded-2xl"
                    >
                      <div className="group h-full flex gap-3.5 p-4 sm:p-5 rounded-2xl glass-card hover:border-blue-500/40 dark:hover:border-cyan-400/40 transition-colors">
                        <div className="shrink-0 w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 flex items-center justify-center text-blue-600 dark:text-cyan-300 group-hover:scale-110 transition-transform duration-300">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h4 className="font-heading font-bold text-slate-900 dark:text-white text-sm mb-1">
                            {val.title}
                          </h4>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                            {val.description}
                          </p>
                        </div>
                      </div>
                    </TiltSpotlightCard>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>

          {/* ==================== RIGHT COLUMN: NUMBERS & PROCESS TIMELINE ==================== */}
          <div className="lg:col-span-5 space-y-6 lg:mt-4">
            {/* Verified Numbers Card */}
            <Reveal delay={0.12}>
              <div className="relative rounded-3xl p-6 sm:p-8 bg-[#080d1e] text-white border border-white/10 shadow-[0_24px_64px_rgba(2,6,23,0.45)] overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute -top-16 -right-16 w-56 h-56 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-16 -left-16 w-56 h-56 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"
                />

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="w-1.5 h-7 rounded-full bg-gradient-to-b from-cyan-400 to-blue-500" />
                    <h3 className="font-heading text-xl sm:text-2xl font-bold">By The Numbers</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-3.5 mb-7">
                    {VERIFIED_STATS.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl bg-white/[0.05] border border-white/10 p-4 sm:p-5 hover:bg-white/[0.08] transition-colors"
                      >
                        <div className="font-heading text-2xl sm:text-3xl font-bold text-white mb-1">
                          <CountUp
                            target={stat.target}
                            prefix={stat.prefix}
                            suffix={stat.suffix}
                          />
                        </div>
                        <div className="text-xs text-slate-300 font-medium">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mb-7">
                    <h4 className="text-xs font-mono uppercase tracking-[0.16em] text-cyan-300 mb-3 flex items-center gap-2">
                      <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Our Tech Arsenal</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {TECH_ARSENAL.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.06] border border-white/10 text-slate-200 hover:border-cyan-400/50 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-white/10">
                    <h4 className="font-heading text-base font-bold text-white mb-1.5 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                      <span>Our Promise</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      To deliver <strong className="text-white">expert-level code</strong> without
                      the agency markup. You pay for top-tier developers, not for fancy offices or
                      middle management.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Agency Delivery Timeline */}
            <Reveal delay={0.2}>
              <div className="rounded-3xl p-6 sm:p-7 glass-card">
                <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-5">
                  How We Ship With You
                </h3>
                <div className="relative space-y-5 pl-4 before:content-[''] before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-blue-500 before:via-violet-500 before:to-cyan-400">
                  {WORKFLOW_STEPS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.step} className="relative pl-6">
                        <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white dark:bg-[#080d1d] border-2 border-blue-500 dark:border-cyan-400" />
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[11px] font-mono font-bold text-blue-600 dark:text-cyan-300">
                            {item.step}
                          </span>
                          <Icon className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                          <h4 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                            {item.title}
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
