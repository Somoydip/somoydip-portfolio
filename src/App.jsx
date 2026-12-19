import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import { About, Achievements, Experience, Projects, Skills } from './components/Sections.jsx';
import Contact, { Footer } from './components/Contact.jsx';

/**
 * Somoydip Chakraborty — personal portfolio.
 * All content lives in src/data/portfolio.js — edit that file, not these components.
 */
export default function App() {
  return (
    <div className="min-h-screen bg-[#050507] text-[#f4f4f0]">
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
