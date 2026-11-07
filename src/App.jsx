import { useRevealOnScroll } from './lib/motion.js';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Statement from './components/Statement.jsx';
import Platforms from './components/Platforms.jsx';
import Work from './components/Work.jsx';
import Capabilities from './components/Capabilities.jsx';
import Services from './components/Services.jsx';
import Packages from './components/Packages.jsx';
import Academy from './components/Academy.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import FloatingButtons from './components/FloatingButtons.jsx';

export default function App() {
  useRevealOnScroll();

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Statement />
        <Platforms />
        <Work />
        <Capabilities />
        <Services />
        <Packages />
        <Academy />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
