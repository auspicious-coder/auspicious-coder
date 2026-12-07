import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import Services from '../components/Services/Services';
import Projects from '../components/Projects/Projects';
import About from '../components/About/About';
import Team from '../components/Team/Team';
import Contact from '../components/Contact/Contact';
import Footer from '../components/Footer/Footer';
import WhatsAppButton from '../components/WhatsAppButton/WhatsAppButton';
import TechStack from '../components/TechStack/TechStack';
import { ScrollProgressBar } from '../components/motion/MotionPrimitives';

const Home = () => {
  return (
    <div className="min-h-dvh-screen flex flex-col">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <TechStack />
        <Projects />
        <About />
        <Team />
        {/* Testimonials disabled: src/data/testimonials.json currently contains unapproved placeholder entries */}
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Home;
