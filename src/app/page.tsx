import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Projects from '@/components/Projects';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import MouseParticleField from '@/components/MouseParticleField';

export default function Home() {
  return (
    <main>
      <Navbar />
      <MouseParticleField />
      <Hero />
      <About />
      <Services />
      <Process />
      <Projects />
      <Pricing />
      <Contact />
      <Footer />
    </main>
  );
}
