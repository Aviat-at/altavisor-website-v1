import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import ProblemSolution from '@/components/ProblemSolution';
import About from '@/components/About';
import Services from '@/components/Services';
import TechStack from '@/components/TechStack';
import Process from '@/components/Process';
import Projects from '@/components/Projects';
import DiscoveryCTA from '@/components/DiscoveryCTA';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import MouseParticleField from '@/components/MouseParticleField';

export default function Home() {
  return (
    <main>
      <Navbar />
      <MouseParticleField />
      <Hero />
      <Stats />
      <ProblemSolution />
      <About />
      <Services />
      <TechStack />
      <Process />
      <Projects />
      <DiscoveryCTA />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
