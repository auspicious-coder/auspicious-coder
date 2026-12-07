import ServiceCard from './ServiceCard';
import servicesData from '../../data/services.json';
import SectionTitle from '../common/SectionTitle';
import { StaggerContainer, StaggerItem, Reveal } from '../motion/MotionPrimitives';
import { ArrowRight } from 'lucide-react';

const Services = () => {
  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 bg-white dark:bg-[#050918] overflow-hidden transition-colors duration-300"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] bg-blue-500/[0.06] dark:bg-blue-600/[0.08] rounded-full blur-[140px] pointer-events-none"
      />

      <div className="container-custom relative z-10">
        <SectionTitle
          subtitle="What We Engineer"
          title="Our Premium"
          highlight="Services"
          description="Comprehensive digital solutions built directly by senior specialists — no outsourcing, no junior hand-offs."
        />

        {/* Interactive Bento Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6">
          {servicesData.map((service) => {
            const spanMap = {
              1: 'lg:col-span-4',
              2: 'lg:col-span-2',
              3: 'lg:col-span-2',
              4: 'lg:col-span-4',
              5: 'lg:col-span-3',
              6: 'lg:col-span-3',
            };
            return (
              <StaggerItem
                key={service.id}
                className={`${spanMap[service.id] || 'lg:col-span-2'} h-full`}
              >
                <ServiceCard service={service} />
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <Reveal delay={0.15} className="text-center mt-12 sm:mt-16">
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Need a custom architecture tailored to your product?{' '}
            <a
              href="#contact"
              className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-cyan-300 hover:underline cursor-pointer"
            >
              <span>Let&apos;s discuss your project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default Services;
