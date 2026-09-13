import React from 'react';
import { X, Mail, Phone, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function MobileDrawer({ isOpen, onClose }) {
  if (!isOpen) return null;

  const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Certifications", href: "#certifications" },
    { label: "Achievements", href: "#achievements" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Dimmed backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer content */}
      <div className="relative w-full max-w-sm bg-cream-50 dark:bg-dark-800 h-full p-8 shadow-2xl flex flex-col justify-between z-10 border-l border-neutral-200 dark:border-neutral-800 animate-in slide-in-from-right duration-300">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-neutral-200 dark:border-neutral-800">
            <span className="text-xl font-display font-extrabold tracking-wider text-[#1a1c20] dark:text-white">
              NAVIGATION
            </span>
            <button 
              onClick={onClose}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-[#1a1c20] dark:text-white transition"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="mt-8 flex flex-col gap-5">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={onClose}
                className="text-2xl font-display font-bold text-neutral-800 dark:text-neutral-200 hover:text-brand dark:hover:text-brand transition flex items-center justify-between group"
              >
                <span>{link.label}</span>
                <span className="text-brand opacity-0 group-hover:opacity-100 transition-all transform -translate-x-2 group-hover:translate-x-0">
                  →
                </span>
              </a>
            ))}
          </nav>

          {/* Quick Download CV in Drawer */}
          <div className="pt-4">
            <a 
              href="/Repalle_Aashritha_Resume.pdf" 
              download="Repalle_Aashritha_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              onClick={onClose}
              className="inline-flex items-center justify-center w-full py-3 rounded-full text-xs font-extrabold uppercase tracking-wider text-white bg-brand hover:bg-brand/90 transition-all shadow-md cursor-pointer"
            >
              <span>Download CV</span>
            </a>
          </div>
        </div>

        {/* Contact info footer */}
        <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800 space-y-3 text-sm">
          <p className="text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400 font-semibold">
            Get In Touch
          </p>
          <a 
            href="mailto:aashritharepalle12@gmail.com" 
            className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300 hover:text-brand transition"
          >
            <Mail className="w-4 h-4 text-brand" />
            <span className="truncate">aashritharepalle12@gmail.com</span>
          </a>
          <a 
            href="tel:8096922018" 
            className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300 hover:text-brand transition"
          >
            <Phone className="w-4 h-4 text-brand" />
            <span>+91 8096922018</span>
          </a>

          <div className="flex gap-4 pt-3">
            <a 
              href="https://github.com/Aashritha2005" 
              target="_blank" 
              rel="noreferrer"
              className="p-2.5 rounded-full bg-cream-200 dark:bg-dark-700 hover:bg-brand hover:text-white dark:hover:bg-brand transition"
              title="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a 
              href="https://linkedin.com/in/aashritha-repalle" 
              target="_blank" 
              rel="noreferrer"
              className="p-2.5 rounded-full bg-cream-200 dark:bg-dark-700 hover:bg-brand hover:text-white dark:hover:bg-brand transition"
              title="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
