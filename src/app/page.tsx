import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import ProblemSolution from '@/components/ProblemSolution';
import Services from '@/components/Services';
import About from '@/components/About';
import TechStack from '@/components/TechStack';
import Process from '@/components/Process';
import Projects from '@/components/Projects';
import Testimonials from '@/components/Testimonials';
import DiscoveryCTA from '@/components/DiscoveryCTA';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <ProblemSolution />
      <Services />
      <About />
      <TechStack />
      <Process />
      <Projects />
      <Testimonials />
      <DiscoveryCTA />
      <FAQ />
      <Contact />
      <Footer />
      <BackToTop />
    </main>
  );
}
