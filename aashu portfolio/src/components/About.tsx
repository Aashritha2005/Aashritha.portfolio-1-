import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { GraduationCap, Award, Code2, Cpu, ArrowUpRight } from 'lucide-react';
import DotGrid from './DotGrid';
import AboutIllustration from './AboutIllustration';
import TiltCard from './TiltCard';
import Magnetic from './Magnetic';

export default function About() {
  const aboutRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"]
  });

  const watermarkX = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  const highlights = [
    {
      icon: <GraduationCap className="w-5 h-5 text-brand dark:text-brand-accent" />,
      title: "Academic Excellence",
      subtitle: "B.Tech in CSE @ CMRGI",
      detail: "8.27 CGPA • Intermediate: 94.3% • SSC: 10/10 CGPA"
    },
    {
      icon: <Code2 className="w-5 h-5 text-brand dark:text-brand-accent" />,
      title: "Full-Stack Development",
      subtitle: "React.js, Node.js, Express",
      detail: "MongoDB, Prisma ORM, JWT auth, and Postman API validation"
    },
    {
      icon: <Cpu className="w-5 h-5 text-brand dark:text-brand-accent" />,
      title: "AI & Cloud Architecture",
      subtitle: "FastAPI, RAG & Vector DBs",
      detail: "ChromaDB semantic search, AWS (EC2/S3), Docker, and CI/CD"
    },
    {
      icon: <Award className="w-5 h-5 text-brand dark:text-brand-accent" />,
      title: "Algorithms & Networking",
      subtitle: "LeetCode 200+ & Cisco CCNA",
      detail: "100-Day streak badge, enterprise routing, switching & VLANs"
    }
  ];

  return (
    <section 
      id="about" 
      ref={aboutRef}
      className="relative w-full py-20 sm:py-28 px-4 sm:px-8 md:px-14 lg:px-20 select-none overflow-x-clip"
    >
      {/* ================= BACKGROUND WATERMARK TEXT ================= */}
      <motion.div 
        style={{ x: watermarkX }}
        aria-hidden="true" 
        className="absolute -top-6 sm:-top-10 right-4 sm:right-16 text-[80px] sm:text-[140px] md:text-[170px] lg:text-[200px] font-hero font-black text-neutral-900/[0.035] dark:text-white/[0.03] select-none pointer-events-none tracking-tighter leading-none"
      >
        ABOUT
      </motion.div>

      {/* ================= SECTION HEADER ================= */}
      <motion.div 
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 max-w-7xl mx-auto mb-10 sm:mb-14"
      >
        <div className="flex items-center gap-4">
          {/* Left indicator line with radar ping */}
          <div className="relative flex items-center justify-center">
            <span className="w-3.5 h-3.5 rounded-full bg-brand animate-ping opacity-75" />
            <span className="absolute w-2.5 h-2.5 rounded-full bg-brand" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-hero font-black tracking-wider uppercase text-neutral-900 dark:text-white leading-none">
            ABOUT ME
          </h2>

          {/* Decorative Dot Matrix on Header Right */}
          <div className="hidden md:block ml-auto opacity-60 dark:opacity-40">
            <DotGrid rows={2} cols={8} />
          </div>
        </div>
      </motion.div>

      {/* ================= MAIN TWO-COLUMN GRID ================= */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        
        {/* ----------- LEFT COLUMN: 2D ANIMATION & METRICS ----------- */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex flex-col items-center"
        >
          <div className="w-full max-w-md bg-white dark:bg-dark-800 rounded-[32px] p-6 sm:p-7 border-2 border-neutral-900/85 dark:border-neutral-700/90 shadow-[8px_8px_0px_rgba(24,25,30,0.95)] dark:shadow-[8px_8px_0px_rgba(255,255,255,0.85)] transition-colors duration-300 hover:shadow-[10px_10px_0px_rgba(59,177,140,0.9)] transition-shadow">
            
            {/* 2D Vector Animation */}
            <AboutIllustration />

            {/* Quick Metrics Bar under 2D Animation */}
            <div className="grid grid-cols-3 gap-2 pt-5 mt-2 border-t border-neutral-200 dark:border-neutral-700/60 text-center">
              <div className="p-2 rounded-xl bg-cream-100 dark:bg-dark-700/60">
                <p className="text-xl sm:text-2xl font-hero font-black text-neutral-900 dark:text-white">
                  200<span className="text-brand">+</span>
                </p>
                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mt-0.5">
                  LeetCode
                </p>
              </div>

              <div className="p-2 rounded-xl bg-cream-100 dark:bg-dark-700/60">
                <p className="text-xl sm:text-2xl font-hero font-black text-neutral-900 dark:text-white">
                  100<span className="text-brand">+</span>
                </p>
                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mt-0.5">
                  Day Streak
                </p>
              </div>

              <div className="p-2 rounded-xl bg-cream-100 dark:bg-dark-700/60">
                <p className="text-xl sm:text-2xl font-hero font-black text-neutral-900 dark:text-white">
                  4<span className="text-brand">+</span>
                </p>
                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mt-0.5">
                  Credentials
                </p>
              </div>
            </div>

          </div>
        </motion.div>

        {/* ----------- RIGHT COLUMN: NARRATIVE & CORE PILLARS ----------- */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col justify-between"
        >
          <div>
            {/* Tagline */}
            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-brand dark:text-brand-accent mb-3 inline-block">
              ENGINEER • BUILDER • PROBLEM SOLVER
            </span>

            {/* Impact Headline */}
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-hero font-black text-neutral-900 dark:text-white tracking-tight leading-snug mb-5">
              Passionate about architecting resilient full-stack systems and intelligent AI solutions.
            </h3>

            {/* Biography Paragraphs */}
            <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal mb-4">
              I am a Computer Science undergraduate at <strong className="font-bold text-neutral-900 dark:text-white">CMR Group of Institutions (CGPA: 8.27)</strong> with a deep passion for building robust, scalable applications. My engineering philosophy blends solid computer science foundations—Object-Oriented Programming, Operating Systems, and Networking—with modern, production-grade tools.
            </p>

            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal mb-8">
              Whether building full-stack platforms with <strong className="text-neutral-800 dark:text-neutral-200">React.js, Node.js, and MongoDB</strong>, architecting enterprise <strong className="text-neutral-800 dark:text-neutral-200">RAG AI assistants with FastAPI and ChromaDB</strong>, or deploying microservices with Docker and AWS, I strive for clean architecture, high reliability, and exceptional performance.
            </p>

            {/* 4 Core Pillars 2x2 Grid with Staggered Scroll Reveal & 3D Tilt Physics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {highlights.map((item, idx) => (
                <TiltCard key={idx} maxTilt={6} scaleOnHover={1.03}>
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
                    className="h-full p-4 rounded-2xl bg-white dark:bg-dark-800 border border-neutral-200/90 dark:border-neutral-700/80 shadow-[3px_3px_0px_rgba(24,25,30,0.85)] dark:shadow-[3px_3px_0px_rgba(255,255,255,0.7)] hover:border-brand/60 transition-colors duration-200 cursor-default"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      {item.icon}
                      <h4 className="text-sm font-hero font-bold text-neutral-900 dark:text-white">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-xs font-semibold text-brand dark:text-brand-accent mb-1">
                      {item.subtitle}
                    </p>
                    <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-tight">
                      {item.detail}
                    </p>
                  </motion.div>
                </TiltCard>
              ))}
            </div>

          </div>

          {/* CTA Row: DOWNLOAD CV + EXPLORE PROJECTS with Magnetic Cursor Attraction */}
          <div className="flex flex-wrap items-center gap-5 pt-2">
            <Magnetic strength={0.3}>
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                href="/Repalle_Aashritha_Resume.pdf"
                download="Repalle_Aashritha_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="group relative inline-flex items-center justify-center px-7 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-neutral-900 dark:text-white bg-white dark:bg-dark-800 border-sketch transition-all duration-200 shadow-[4px_4px_0px_rgba(24,25,30,0.9)] dark:shadow-[4px_4px_0px_rgba(255,255,255,0.85)] cursor-pointer"
              >
                <span>DOWNLOAD CV</span>
              </motion.a>
            </Magnetic>

            {/* Squiggly doodle connector */}
            <div className="hidden sm:flex items-center text-neutral-800 dark:text-neutral-300">
              <svg 
                width="48" 
                height="14" 
                viewBox="0 0 48 14" 
                fill="none" 
                className="stroke-current opacity-85"
              >
                <path 
                  d="M1 7 Q 6 1, 12 7 T 24 7 T 36 7 T 47 7" 
                  strokeWidth="2.2" 
                  strokeLinecap="round" 
                  className="animate-wave-line"
                />
              </svg>
            </div>

            <Magnetic strength={0.3}>
              <motion.a
                whileHover={{ x: 4 }}
                href="#projects"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-extrabold tracking-widest uppercase text-neutral-800 dark:text-neutral-300 hover:text-brand dark:hover:text-brand-accent transition-colors duration-150"
              >
                <span>EXPLORE PROJECTS</span>
                <ArrowUpRight className="w-4 h-4 text-brand" />
              </motion.a>
            </Magnetic>
          </div>

        </motion.div>

      </div>

    </section>
  );
}
