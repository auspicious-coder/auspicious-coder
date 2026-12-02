import ServiceCard from './ServiceCard';
import servicesData from '../../data/services.json';
import SectionTitle from '../common/SectionTitle';

const Services = () => {
  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-[#0B1120] relative overflow-hidden transition-colors duration-300">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-400/5 dark:bg-primary-600/5 rounded-full blur-[150px] -z-10" />

      <div className="container-custom relative z-10">
        <SectionTitle 
          subtitle="What We Offer"
          title="Our Premium Services"
          description="Comprehensive digital solutions tailored to your business needs"
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-16">
          {servicesData.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
        
        <div className="text-center mt-16">
          <p className="text-slate-600 dark:text-slate-400">
            Need a custom solution?{' '}
            <a href="#contact" className="text-primary-600 dark:text-primary-400 font-bold hover:underline">
              Let's discuss your project →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;