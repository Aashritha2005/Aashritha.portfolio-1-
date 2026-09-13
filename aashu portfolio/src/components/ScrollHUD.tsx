import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

const sections = [
  { id: 'home', label: 'HOME', num: '01' },
  { id: 'about', label: 'ABOUT', num: '02' },
  { id: 'services', label: 'SERVICES', num: '03' },
  { id: 'skills', label: 'SKILLS', num: '04' },
  { id: 'projects', label: 'WORK', num: '05' },
  { id: 'certifications', label: 'CERTS', num: '06' },
  { id: 'contact', label: 'CONTACT', num: '07' },
];

export default function ScrollHUD() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(sections[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden 2xl:flex flex-col items-end gap-3.5 select-none pointer-events-auto">
      {sections.map((sec) => {
        const isActive = activeSection === sec.id;
        return (
          <button
            key={sec.id}
            onClick={() => scrollToSection(sec.id)}
            aria-label={`Scroll to ${sec.label}`}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            {/* Hover Tooltip Pill */}
            <span 
              className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider transition-all duration-200 ${
                isActive 
                  ? 'opacity-100 bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm translate-x-0' 
                  : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 bg-white/90 dark:bg-dark-800/90 text-neutral-700 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-700'
              }`}
            >
              {sec.num} • {sec.label}
            </span>

            {/* Indicator Dot */}
            <div className="relative flex items-center justify-center">
              {isActive && (
                <motion.span
                  layoutId="activeHudGlow"
                  className="absolute w-5 h-5 rounded-full bg-brand/30 dark:bg-brand/40 animate-ping opacity-75"
                />
              )}
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-3 h-3 bg-brand border-2 border-neutral-900 dark:border-white ring-2 ring-brand/40'
                    : 'w-2 h-2 bg-neutral-400/80 dark:bg-neutral-600/80 group-hover:bg-neutral-700 dark:group-hover:bg-neutral-300 group-hover:scale-125'
                }`}
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}
