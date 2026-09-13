import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import DotGrid from './DotGrid';
import TiltCard from './TiltCard';
import Magnetic from './Magnetic';

interface CertificationItem {
  id: number;
  title: string;
  issuer: string;
  category: string;
  issueDate: string;
  credentialUrl?: string;
  description: string;
  logoType: 'google-cloud' | 'cisco' | 'infosys' | 'microsoft';
  skills: string[];
}

const certificationsData: CertificationItem[] = [
  {
    id: 1,
    title: "Google Cloud Career Launch Program",
    issuer: "Google Cloud",
    category: "CLOUD INFRASTRUCTURE",
    issueDate: "2024",
    credentialUrl: "https://cloud.google.com/",
    description: "Specialized cloud engineering internship certification covering Google Cloud Platform (GCP) architecture, compute engines, cloud storage, containerized deployments, and distributed systems reliability.",
    logoType: "google-cloud",
    skills: ["GCP", "Compute Engine", "Cloud Storage", "Docker", "DevOps", "Distributed Systems"]
  },
  {
    id: 2,
    title: "CCNA: Switching, Routing & Wireless",
    issuer: "Cisco Networking Academy",
    category: "NETWORK ARCHITECTURE",
    issueDate: "2025",
    credentialUrl: "https://www.netacad.com/",
    description: "Comprehensive industry credential certifying expertise in enterprise Ethernet switching, IP routing protocols, VLAN network segmentation, wireless LAN architectures (IEEE 802.11), and hands-on network troubleshooting.",
    logoType: "cisco",
    skills: ["Switching", "Routing", "VLANs", "TCP/IP", "Wireless LAN", "Troubleshooting"]
  },
  {
    id: 3,
    title: "Infosys Springboard – Full Stack Development",
    issuer: "Infosys Springboard",
    category: "SOFTWARE ENGINEERING",
    issueDate: "2025",
    credentialUrl: "https://infyspringboard.onwingspan.com/",
    description: "Rigorous full-stack software development certification validating end-to-end web architecture, modern React.js UI systems, Node.js & Express RESTful services, relational and NoSQL databases, and automated testing.",
    logoType: "infosys",
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Clean Code"]
  },
  {
    id: 4,
    title: "Microsoft Azure AI Fundamentals (AI-900)",
    issuer: "Microsoft Azure",
    category: "ARTIFICIAL INTELLIGENCE",
    issueDate: "2025",
    credentialUrl: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/",
    description: "Certified foundational mastery in core Artificial Intelligence concepts, machine learning workloads, computer vision capabilities, natural language processing (NLP), and ethical enterprise AI solutions on Microsoft Azure.",
    logoType: "microsoft",
    skills: ["Machine Learning", "NLP", "Computer Vision", "Azure AI Services", "Ethics in AI"]
  }
];

function CertLogoBanner({ type }: { type: CertificationItem['logoType'] }) {
  if (type === 'google-cloud') {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#eef4fd] via-[#f8fafd] to-[#e4eefa] dark:from-[#111e2e] dark:via-[#0c1622] dark:to-[#08101a] group-hover:scale-105 transition-transform duration-500 relative">
        <div className="absolute w-32 h-32 rounded-full bg-[#4285F4]/15 dark:bg-[#4285F4]/20 blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex items-center gap-3">
          {/* Google Multi-Color G Icon */}
          <svg className="w-12 h-12 shrink-0 drop-shadow-sm" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
          <div className="flex flex-col">
            <span className="text-xl font-hero font-extrabold text-neutral-900 dark:text-white tracking-tight leading-tight">
              Google Cloud
            </span>
            <span className="text-[10px] font-mono font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
              Launch Program
            </span>
          </div>
        </div>

        <div className="relative z-10 mt-3 px-3 py-1 rounded-full bg-white/80 dark:bg-dark-800/80 border border-neutral-200 dark:border-neutral-700/80 text-[10px] font-bold text-neutral-700 dark:text-neutral-300 shadow-sm">
          Cloud Infrastructure & GCP
        </div>
      </div>
    );
  }

  if (type === 'cisco') {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#e8f5fb] via-[#f5fafc] to-[#d9eef8] dark:from-[#0d1d26] dark:via-[#09151c] dark:to-[#050e13] group-hover:scale-105 transition-transform duration-500 relative">
        <div className="absolute w-32 h-32 rounded-full bg-[#049fd9]/15 dark:bg-[#049fd9]/20 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center">
          {/* Iconic Cisco 9 vertical bridge bars */}
          <div className="flex items-end gap-1 mb-2">
            <span className="w-1.5 h-3 rounded-full bg-[#049fd9]" />
            <span className="w-1.5 h-5 rounded-full bg-[#049fd9]" />
            <span className="w-1.5 h-3 rounded-full bg-[#049fd9]" />
            <span className="w-1.5 h-7 rounded-full bg-[#049fd9]" />
            <span className="w-1.5 h-9 rounded-full bg-[#049fd9]" />
            <span className="w-1.5 h-7 rounded-full bg-[#049fd9]" />
            <span className="w-1.5 h-3 rounded-full bg-[#049fd9]" />
            <span className="w-1.5 h-5 rounded-full bg-[#049fd9]" />
            <span className="w-1.5 h-3 rounded-full bg-[#049fd9]" />
          </div>
          
          <span className="text-2xl font-hero font-black tracking-[0.25em] text-[#049fd9] leading-none">
            CISCO
          </span>
          <span className="text-[10px] font-sans font-extrabold uppercase tracking-widest text-neutral-800 dark:text-neutral-200 mt-1">
            Networking Academy
          </span>
        </div>

        <div className="relative z-10 mt-3 px-3 py-1 rounded-full bg-white/80 dark:bg-dark-800/80 border border-neutral-200 dark:border-neutral-700/80 text-[10px] font-bold text-neutral-700 dark:text-neutral-300 shadow-sm">
          CCNA Routing & Switching
        </div>
      </div>
    );
  }

  if (type === 'infosys') {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#eaf2f9] via-[#f5f9fc] to-[#dceaf5] dark:from-[#0e1a26] dark:via-[#09131d] dark:to-[#050d14] group-hover:scale-105 transition-transform duration-500 relative">
        <div className="absolute w-32 h-32 rounded-full bg-[#007cc3]/15 dark:bg-[#007cc3]/20 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-serif font-black tracking-tight text-[#007cc3]">
              Infosys
            </span>
            <span className="text-[10px] font-sans font-bold text-neutral-500 dark:text-neutral-400">
              ®
            </span>
          </div>

          <div className="mt-1 px-3 py-0.5 rounded-full bg-[#007cc3] text-white text-[10px] font-hero font-black uppercase tracking-widest shadow-sm">
            SPRINGBOARD
          </div>
        </div>

        <div className="relative z-10 mt-3.5 px-3 py-1 rounded-full bg-white/80 dark:bg-dark-800/80 border border-neutral-200 dark:border-neutral-700/80 text-[10px] font-bold text-neutral-700 dark:text-neutral-300 shadow-sm">
          Full Stack Software Engineering
        </div>
      </div>
    );
  }

  // Microsoft Azure
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#e9f3fa] via-[#f5f9fc] to-[#dbebf7] dark:from-[#0c1a27] dark:via-[#08131d] dark:to-[#050c13] group-hover:scale-105 transition-transform duration-500 relative">
      <div className="absolute w-32 h-32 rounded-full bg-[#00A4EF]/15 dark:bg-[#00A4EF]/20 blur-2xl pointer-events-none" />

      <div className="relative z-10 flex items-center gap-3">
        {/* Microsoft 4 colored squares */}
        <div className="grid grid-cols-2 gap-1 w-9 h-9 shrink-0 shadow-sm">
          <span className="bg-[#F25022] rounded-[2px]" />
          <span className="bg-[#7FBA00] rounded-[2px]" />
          <span className="bg-[#00A4EF] rounded-[2px]" />
          <span className="bg-[#FFB900] rounded-[2px]" />
        </div>

        <div className="flex flex-col">
          <span className="text-base font-hero font-extrabold text-neutral-900 dark:text-white tracking-tight leading-tight">
            Microsoft
          </span>
          <span className="text-base font-hero font-black text-[#0078D4] tracking-wide leading-none">
            Azure
          </span>
        </div>
      </div>

      <div className="relative z-10 mt-3 px-3 py-1 rounded-full bg-white/80 dark:bg-dark-800/80 border border-neutral-200 dark:border-neutral-700/80 text-[10px] font-bold text-neutral-700 dark:text-neutral-300 shadow-sm">
        Azure AI Fundamentals (AI-900)
      </div>
    </div>
  );
}

export default function Certifications() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const certRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: certRef,
    offset: ["start end", "end start"]
  });

  const watermarkX = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const [itemsPerPage, setItemsPerPage] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, certificationsData.length - itemsPerPage);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  };

  return (
    <section 
      id="certifications" 
      ref={certRef}
      className="relative w-full py-20 sm:py-28 px-4 sm:px-8 md:px-14 lg:px-20 select-none overflow-x-clip"
    >
      {/* ================= BACKGROUND WATERMARK TEXT ================= */}
      <motion.div 
        style={{ x: watermarkX }}
        className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 text-[90px] sm:text-[160px] md:text-[220px] lg:text-[270px] font-handwriting leading-none watermark-text select-none pointer-events-none z-0 tracking-tight text-center whitespace-nowrap opacity-15 dark:opacity-[0.035]"
        aria-hidden="true"
      >
        Certificates
      </motion.div>

      {/* ================= RIGHT TIMELINE & DECORATIVE RULER ================= */}
      <div className="hidden xl:flex flex-col items-center absolute right-8 top-12 bottom-12 z-10 select-none pointer-events-none">
        <div className="relative w-4 h-4 rounded-full border-2 border-neutral-800 dark:border-neutral-200 bg-cream-100 dark:bg-dark-900 flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-neutral-800 dark:bg-neutral-200" />
        </div>
        
        <div className="w-[1.5px] flex-1 bg-neutral-400/50 dark:bg-neutral-600/50 my-1" />

        <div className="relative w-4 h-4 rounded-full border-2 border-neutral-800 dark:border-neutral-200 bg-cream-100 dark:bg-dark-900 flex items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-neutral-800 dark:border-neutral-200 animate-ping-node pointer-events-none opacity-50" />
          <div className="w-1.5 h-1.5 rounded-full bg-neutral-800 dark:bg-neutral-200" />
        </div>
      </div>

      {/* Left decorative dot matrix cluster */}
      <DotGrid 
        rows={5} 
        cols={3} 
        className="hidden xl:grid absolute left-8 top-12 z-0 opacity-70" 
      />

      {/* ================= SECTION HEADER ================= */}
      <motion.div 
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 max-w-7xl mx-auto text-center mb-12 sm:mb-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-hero font-black tracking-wider uppercase text-neutral-900 dark:text-white leading-none">
          CERTIFICATIONS
        </h2>
        <div className="flex items-center justify-center gap-1.5 mt-2.5">
          <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.25em] text-brand dark:text-brand-accent">
            MY
          </span>
          <span className="font-handwriting text-2xl sm:text-3xl font-bold text-neutral-800 dark:text-neutral-100 -rotate-2">
            Credentials
          </span>
        </div>
      </motion.div>

      {/* ================= CAROUSEL / SLIDER CONTAINER ================= */}
      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Slider Navigation Buttons with Magnetic Cursor pull */}
        <div className="hidden md:block absolute -left-5 top-1/2 -translate-y-1/2 z-30">
          <Magnetic strength={0.35}>
            <button
              onClick={handlePrev}
              aria-label="Previous certification"
              className="w-10 h-10 rounded-full bg-white dark:bg-dark-800 border-sketch flex items-center justify-center text-neutral-800 dark:text-white shadow-md hover:scale-110 active:scale-95 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </Magnetic>
        </div>

        <div className="hidden md:block absolute -right-5 top-1/2 -translate-y-1/2 z-30">
          <Magnetic strength={0.35}>
            <button
              onClick={handleNext}
              aria-label="Next certification"
              className="w-10 h-10 rounded-full bg-white dark:bg-dark-800 border-sketch flex items-center justify-center text-neutral-800 dark:text-white shadow-md hover:scale-110 active:scale-95 transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </Magnetic>
        </div>

        {/* Viewport for Cards */}
        <div className="overflow-hidden px-1 py-4">
          <div 
            className="flex transition-transform duration-500 ease-out gap-6 sm:gap-7"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerPage + (itemsPerPage === 1 ? 0 : 2))}%)`
            }}
          >
            {certificationsData.map((cert) => (
              <div
                key={cert.id}
                className="w-full sm:w-[calc(50%-14px)] lg:w-[calc(33.333%-19px)] shrink-0"
              >
                <TiltCard maxTilt={5} scaleOnHover={1.02}>
                  <div className="group relative bg-white dark:bg-dark-800 rounded-[30px] p-6 sm:p-7 flex flex-col justify-between h-full border-2 border-neutral-900/85 dark:border-neutral-700/90 shadow-[6px_6px_0px_rgba(24,25,30,0.95)] dark:shadow-[6px_6px_0px_rgba(255,255,255,0.85)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
                <div>
                  {/* Top Image Preview with Issuer Logo Banner & Cutout Scoop Badge */}
                  <div className="relative w-full h-[180px] sm:h-[195px] rounded-2xl overflow-hidden mb-5 bg-neutral-100 dark:bg-dark-900 border border-neutral-200/80 dark:border-neutral-700/80">
                    
                    {/* The Issuer Logo Banner Component */}
                    <CertLogoBanner type={cert.logoType} />

                    {/* Top-Left Scooped Notch with Iconic Teal Quotes & Badge Accent */}
                    <div className="absolute top-0 left-0 bg-white dark:bg-dark-800 pt-2.5 pl-3 pr-3.5 pb-2.5 rounded-br-2xl border-b-2 border-r-2 border-neutral-900/85 dark:border-neutral-700/85 z-10 flex items-center gap-1 shadow-sm">
                      <svg 
                        width="20" 
                        height="16" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        xmlns="http://www.w3.org/2000/svg"
                        className="text-brand dark:text-brand-accent"
                      >
                        <path 
                          d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" 
                          fill="currentColor"
                        />
                      </svg>
                    </div>

                    {/* Subtle bottom vignette overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Middle Description */}
                  <p className="text-xs sm:text-[13px] text-neutral-600 dark:text-neutral-400 font-normal leading-relaxed mb-5 line-clamp-4">
                    {cert.description}
                  </p>

                  {/* Skills badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {cert.skills.slice(0, 3).map((skill, idx) => (
                      <span 
                        key={idx}
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase bg-cream-200/90 dark:bg-dark-700 text-neutral-800 dark:text-neutral-300 border border-neutral-300/70 dark:border-neutral-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Bottom Footer: Title, Issuer, and 3x4 Dot Grid (Exact Reference Match) */}
                <div className="flex items-end justify-between pt-4 border-t border-neutral-200 dark:border-neutral-700/60 mt-auto">
                  <div className="pr-2">
                    <h4 className="text-sm sm:text-base font-hero font-black text-neutral-900 dark:text-white leading-snug line-clamp-1 group-hover:text-brand dark:group-hover:text-brand-accent transition-colors">
                      {cert.title}
                    </h4>
                    <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mt-0.5 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                      <span>{cert.issuer}</span>
                    </p>
                  </div>

                  {/* Decorative 3x4 dot matrix */}
                  <div className="shrink-0 opacity-40 group-hover:opacity-80 transition-opacity">
                    <DotGrid rows={3} cols={4} />
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        ))}
          </div>
        </div>

        {/* ================= BOTTOM PAGINATION CONTROLLER ================= */}
        <div className="flex items-center justify-center mt-12 sm:mt-14">
          <div className="relative flex items-center justify-center p-2">
            <div className="flex items-center gap-6 relative z-10">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className="group/dot relative flex items-center justify-center p-1 focus:outline-none"
                >
                  <span 
                    className={`block rounded-full transition-all duration-300 ${
                      currentIndex === idx 
                        ? 'w-3 h-3 bg-brand border-2 border-brand ring-4 ring-brand/20 dark:ring-brand/30' 
                        : 'w-2 h-2 bg-neutral-400 dark:bg-neutral-600 hover:bg-neutral-600 dark:hover:bg-neutral-400'
                    }`} 
                  />
                </button>
              ))}
            </div>

            {/* Background connecting track */}
            <div 
              aria-hidden="true" 
              className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-[1.5px] bg-neutral-300 dark:bg-neutral-700 z-0 pointer-events-none" 
            />
          </div>
        </div>

      </div>

    </section>
  );
}
