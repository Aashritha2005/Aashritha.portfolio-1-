import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import DotGrid from './DotGrid';
import TiltCard from './TiltCard';
import Magnetic from './Magnetic';
import TextScramble from './TextScramble';

const servicesData = [
  {
    id: 1,
    category: "CORE CS & PROBLEM SOLVING",
    title: "Data Structures & Algorithms",
    description: "200+ LeetCode problems solved with 100 Days Streak badge. Solid computer science fundamentals in OOP, DBMS (PostgreSQL/MySQL), Operating Systems, and System Architecture.",
    action: "View LeetCode",
    link: "https://github.com/Aashritha2005"
  },
  {
    id: 2,
    category: "WEB DEVELOPMENT",
    title: "Full-Stack Web Applications",
    description: "Developing robust, responsive end-to-end web applications using React.js, Node.js, Express.js, and MongoDB with secure JWT authentication and role-based access control.",
    action: "Explore Projects",
    link: "#projects"
  },
  {
    id: 3,
    category: "AI & MACHINE LEARNING",
    title: "AI Knowledge Platforms (RAG)",
    description: "Building intelligent knowledge systems using FastAPI, Retrieval-Augmented Generation (RAG), ChromaDB vector embeddings, and LLMs for semantic document search and answering.",
    action: "Explore Projects",
    link: "#projects"
  },
  {
    id: 4,
    category: "NETWORKING & CCNA",
    title: "Routing & Switching Architecture",
    description: "Configuring VLANs, wireless LANs (IEEE 802.11), and enterprise routing. Certified in CCNA Switching, Routing & Wireless Essentials with deep TCP/IP and DNS troubleshooting.",
    action: "View Credentials",
    link: "#skills"
  },
  {
    id: 5,
    category: "SOFTWARE TESTING & QA",
    title: "API Validation & Quality Assurance",
    description: "Rigorous testing methodologies across functional, regression, integration, and unit testing. Extensive hands-on API endpoint validation and automated testing using Postman.",
    action: "View Experience",
    link: "#skills"
  },
  {
    id: 6,
    category: "CLOUD & DEVOPS",
    title: "AWS & Docker Deployment",
    description: "Architecting cloud deployments on AWS (EC2, S3) and Microsoft Azure. Containerizing microservices with Docker and automating CI/CD pipelines via GitHub Actions.",
    action: "View Cloud Stack",
    link: "#skills"
  }
];

export default function Services() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const servicesRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: servicesRef,
    offset: ["start end", "end start"]
  });

  const watermarkX = useTransform(scrollYProgress, [0, 1], [-90, 90]);

  // Maximum starting index for 3-card desktop display
  const maxDesktopIndex = servicesData.length - 3; // 6 - 3 = 3 (0, 1, 2, 3)

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxDesktopIndex));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < maxDesktopIndex ? prev + 1 : 0));
  };

  return (
    <section 
      id="services" 
      ref={servicesRef}
      className="relative w-full py-16 sm:py-24 px-4 sm:px-8 md:px-14 lg:px-20 overflow-hidden select-none"
    >
      {/* ================= BACKGROUND WATERMARK TEXT ================= */}
      <motion.div 
        style={{ x: watermarkX }}
        className="absolute bottom-2 sm:bottom-6 left-1/2 -translate-x-1/2 text-[90px] sm:text-[160px] md:text-[220px] lg:text-[270px] font-handwriting leading-none watermark-text select-none pointer-events-none z-0 tracking-tight text-center whitespace-nowrap opacity-15 dark:opacity-[0.035]"
        aria-hidden="true"
      >
        Services
      </motion.div>

      {/* ================= RIGHT TIMELINE & DECORATIVE RULER (Mirroring Hero) ================= */}
      <div className="hidden xl:flex flex-col items-center absolute right-8 top-12 bottom-12 z-10 select-none pointer-events-none">
        {/* Top hollow ring */}
        <div className="relative w-4 h-4 rounded-full border-2 border-neutral-800 dark:border-neutral-200 bg-cream-100 dark:bg-dark-900 flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-neutral-800 dark:bg-neutral-200" />
        </div>
        
        {/* Vertical line */}
        <div className="w-[1.5px] flex-1 bg-neutral-400/50 dark:bg-neutral-600/50 my-1" />

        {/* Bottom hollow ring with radar ping */}
        <div className="relative w-4 h-4 rounded-full border-2 border-neutral-800 dark:border-neutral-200 bg-cream-100 dark:bg-dark-900 flex items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-neutral-800 dark:border-neutral-200 animate-ping-node pointer-events-none opacity-50" />
          <div className="w-1.5 h-1.5 rounded-full bg-neutral-800 dark:bg-neutral-200" />
        </div>
      </div>

      {/* Decorative dot matrix on bottom-right near vertical timeline */}
      <DotGrid 
        rows={5} 
        cols={3} 
        className="hidden xl:grid absolute right-6 bottom-8 z-0 opacity-70" 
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
          WHAT I DO
        </h2>
        <div className="flex items-center justify-center gap-1.5 mt-2.5">
          <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.25em] text-brand dark:text-brand-accent">
            MY
          </span>
          <span className="font-handwriting text-2xl sm:text-3xl font-bold text-neutral-800 dark:text-neutral-100 -rotate-2">
            Services
          </span>
        </div>
      </motion.div>

      {/* ================= CAROUSEL / SLIDER CONTAINER ================= */}
      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Slider Navigation Buttons (Floating left & right for quick access with Magnetic Cursor pull) */}
        <div className="hidden md:block absolute -left-5 top-1/2 -translate-y-1/2 z-30">
          <Magnetic strength={0.35}>
            <button
              onClick={handlePrev}
              aria-label="Previous service"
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
              aria-label="Next service"
              className="w-10 h-10 rounded-full bg-white dark:bg-dark-800 border-sketch flex items-center justify-center text-neutral-800 dark:text-white shadow-md hover:scale-110 active:scale-95 transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </Magnetic>
        </div>

        {/* The Viewport */}
        <div className="overflow-hidden px-1 py-4">
          <div 
            className="flex transition-transform duration-500 ease-out gap-6 sm:gap-7"
            style={{
              transform: `translateX(-${currentIndex * (100 / 3 + 2.5)}%)`
            }}
          >
            {servicesData.map((service) => (
              <div
                key={service.id}
                className="w-full sm:w-[calc(50%-14px)] lg:w-[calc(33.333%-19px)] shrink-0"
              >
                <TiltCard maxTilt={5} scaleOnHover={1.02}>
                  <div className="group relative bg-white dark:bg-dark-800 rounded-[28px] p-8 sm:p-9 flex flex-col justify-between h-full border border-neutral-200/90 dark:border-neutral-800/90 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] dark:hover:border-brand/50 transition-all duration-300 overflow-hidden">
                    {/* Card Top Category */}
                    <div>
                      <p className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400 mb-5">
                        <TextScramble text={service.category} />
                      </p>

                      {/* Main Card Title */}
                      <h3 className="text-xl sm:text-2xl font-hero font-black text-neutral-900 dark:text-white tracking-tight leading-snug group-hover:text-brand dark:group-hover:text-brand-accent transition-colors">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="mt-4 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                        {service.description}
                      </p>
                    </div>

                    {/* Bottom Row: Action Link + Corner Dot Grid */}
                    <div className="mt-8 pt-4 flex items-center justify-between">
                      {/* Action Link with Emerald Arrow */}
                      <a
                        href={service.link}
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold tracking-wide text-neutral-900 dark:text-white group-hover:text-brand dark:group-hover:text-brand-accent transition-colors"
                      >
                        <span>{service.action}</span>
                        <ArrowRight className="w-4 h-4 text-brand group-hover:translate-x-1.5 transition-transform" />
                      </a>

                      {/* Decorative 4x3 dot grid on bottom-right inside each card */}
                      <DotGrid 
                        rows={3} 
                        cols={4} 
                        className="opacity-40 group-hover:opacity-80 transition-opacity" 
                      />
                    </div>
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>

        {/* ================= BOTTOM PAGINATION CONTROLLER (Exact Reference Match) ================= */}
        <div className="flex items-center justify-center mt-12 sm:mt-14">
          <div className="relative flex items-center justify-center p-2">
            {/* Connecting horizontal line */}
            <div className="flex items-center gap-6 relative z-10">
              {Array.from({ length: maxDesktopIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className="relative flex items-center justify-center w-6 h-6 group"
                >
                  {/* Connecting track line between dots */}
                  {idx > 0 && (
                    <span 
                      className={`absolute -left-6 w-6 h-[1.5px] transition-colors duration-300 ${
                        idx <= currentIndex 
                          ? "bg-brand dark:bg-brand-accent" 
                          : "bg-neutral-800/40 dark:bg-neutral-400/30"
                      }`}
                    />
                  )}

                  {/* Node dot */}
                  <span 
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      currentIndex === idx
                        ? "bg-brand scale-125 ring-2 ring-brand ring-offset-2 ring-offset-cream-100 dark:ring-offset-dark-900"
                        : "bg-neutral-800/50 dark:bg-neutral-400/40 hover:scale-125"
                    }`}
                  />

                  {/* Outer active circle frame matching image 3 */}
                  {currentIndex === idx && (
                    <span className="absolute -inset-2.5 rounded-full border border-neutral-800/60 dark:border-neutral-300/60 pointer-events-none animate-pulse-soft" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}
