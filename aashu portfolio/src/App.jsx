import React, { useState, useEffect } from 'react';
import { ReactLenis } from 'lenis/react';
import { motion, useScroll, useSpring } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Marquee from './components/Marquee';
import CursorSpotlight from './components/CursorSpotlight';
import CustomCursor from './components/CustomCursor';
import ScrollHUD from './components/ScrollHUD';
import MobileDrawer from './components/MobileDrawer';

function App() {
  // Theme state persisted in localStorage
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <ReactLenis root>
      <div className="min-h-screen bg-[#f7f3eb] dark:bg-[#121316] text-[#1a1c20] dark:text-[#f1f2f6] transition-colors duration-300 relative selection:bg-brand selection:text-white">
        {/* Global Smooth Scroll Progress Bar */}
        <motion.div 
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[3.5px] bg-brand origin-left z-50 pointer-events-none shadow-[0_1px_10px_rgba(59,177,140,0.8)]"
        />

        {/* Interactive Mouse Ambient Spotlight & Custom Cursor */}
        <CursorSpotlight />
        <CustomCursor />

        {/* Floating Quick Navigation Scroll HUD */}
        <ScrollHUD />

        {/* Navbar Component */}
        <Navbar 
          darkMode={darkMode} 
          setDarkMode={setDarkMode}
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
        />

        {/* Main Content */}
        <main>
          <Hero />
          <About />
          <Marquee />
          <Services />
          <Skills />
          <Projects />
          <Certifications />
          <Contact />
        </main>

        {/* Responsive Slide-in Navigation Drawer */}
        <MobileDrawer 
          isOpen={isMenuOpen} 
          onClose={() => setIsMenuOpen(false)} 
        />
      </div>
    </ReactLenis>
  );
}

export default App;
