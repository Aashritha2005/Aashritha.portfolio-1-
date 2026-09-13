import React from 'react';
import { Moon, Sun } from 'lucide-react';

export default function Navbar({ darkMode, setDarkMode, setIsMenuOpen, isMenuOpen }) {
  return (
    <header className="w-full px-6 sm:px-12 md:px-16 pt-8 pb-4 flex items-center justify-between relative z-40">
      {/* Brand Logo */}
      <a 
        href="#home" 
        className="group flex items-center gap-1 text-2xl font-display font-extrabold tracking-widest text-[#1a1c20] dark:text-white transition-transform hover:scale-105"
      >
        <span>AASHRITHA</span>
        <span className="text-brand font-black text-2xl inline-block transition-transform duration-300 group-hover:rotate-90">
          +
        </span>
      </a>

      {/* Right Controls */}
      <div className="flex items-center gap-5 sm:gap-7">
        {/* Dark / Light Mode Switcher */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle theme"
          className="p-2.5 rounded-full text-[#1a1c20] dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10 transition-all duration-200 active:scale-95"
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-amber-400 hover:rotate-45 transition-transform duration-300" />
          ) : (
            <Moon className="w-5 h-5 text-[#2c2d33] hover:-rotate-12 transition-transform duration-300 fill-current" />
          )}
        </button>

        {/* Hamburger Menu Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
          className="group flex flex-col justify-center items-end gap-1.5 p-2 rounded-lg hover:opacity-80 transition-opacity"
        >
          <span 
            className={`h-[2px] bg-[#1a1c20] dark:bg-white transition-all duration-300 ${
              isMenuOpen ? "w-6 rotate-45 translate-y-2" : "w-6"
            }`}
          />
          <span 
            className={`h-[2px] bg-[#1a1c20] dark:bg-white transition-all duration-300 ${
              isMenuOpen ? "opacity-0" : "w-4 group-hover:w-6"
            }`}
          />
          <span 
            className={`h-[2px] bg-[#1a1c20] dark:bg-white transition-all duration-300 ${
              isMenuOpen ? "w-6 -rotate-45 -translate-y-2" : "w-5 group-hover:w-6"
            }`}
          />
        </button>
      </div>
    </header>
  );
}
