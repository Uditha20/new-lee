import { useEffect } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Approach from "./components/Approach.jsx";
import Platforms from "./components/Platforms.jsx";
import Work from "./components/Work.jsx";
import Capabilities from "./components/Capabilities.jsx";
import Services from "./components/Services.jsx";
import Packages from "./components/Packages.jsx";
import Academy from "./components/Academy.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import FloatingActions from "./components/FloatingActions.jsx";
import { initReveal } from "./lib/reveal.js";

/* Section order matches the live site. */
export default function App() {
  useEffect(() => initReveal(document), []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Approach />
        <Platforms />
        <Work />
        <Capabilities />
        <Services />
        <Packages />
        <Academy />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
