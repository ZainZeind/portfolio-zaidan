import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Brands, Testimonials, Blog } from './components/ExtraSections';

function App() {
  // Initialize standard behavior or let main.js handle it
  useEffect(() => {
    // Initialize standard behavior by calling our exposed init function
    // This requires main.js to have been modified to expose window.initTemplate
    const init = () => {
      if (window.initTemplate && window.jQuery) {
        window.initTemplate(window.jQuery);
      }
      if (window.initImageReveal) {
        window.initImageReveal();
      }

      if (!window.initTemplate || !window.initImageReveal) {
        // Retry if scripts haven't loaded yet
        setTimeout(init, 100);
      }
    };
    init();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />

      {/* Scroll Top Button */}
      <div className="btn-scroll-top">
        <svg className="progress-square svg-content" width="100%" height="100%" viewBox="0 0 40 40">
          <path d="M8 1H32C35.866 1 39 4.13401 39 8V32C39 35.866 35.866 39 32 39H8C4.13401 39 1 35.866 1 32V8C1 4.13401 4.13401 1 8 1Z" />
        </svg>
      </div>
    </>
  );
}

export default App;
