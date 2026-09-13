import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Phone, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import DotGrid from './DotGrid';
import portraitImg from '../assets/aashritha.png';
import Magnetic from './Magnetic';
import TiltCard from './TiltCard';
import FloatingTechOrbs from './FloatingTechOrbs';
import TextScramble from './TextScramble';

const FIRST_NAME = "AASHRITHA";
const LAST_NAME = "REPALLE";

export default function Hero() {
  const [displayedFirst, setDisplayedFirst] = useState("");
  const [displayedSecond, setDisplayedSecond] = useState("");
  const [isTypingSecond, setIsTypingSecond] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [typeCycle, setTypeCycle] = useState(0);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const watermarkX = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const watermarkOpacity = useTransform(scrollYProgress, [0, 0.7], [0.15, 0.02]);
  const leftColY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const rightColY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  useEffect(() => {
    let firstIdx = 0;
    let secondIdx = 0;
    setDisplayedFirst("");
    setDisplayedSecond("");
    setIsTypingSecond(false);
    setIsFinished(false);

    // Initial slight pause before typing starts
    const startDelay = setTimeout(() => {
      // Type first word: AASHRITHA
      const firstTimer = setInterval(() => {
        firstIdx++;
        setDisplayedFirst(FIRST_NAME.slice(0, firstIdx));
        if (firstIdx >= FIRST_NAME.length) {
          clearInterval(firstTimer);
          setIsTypingSecond(true);

          // Brief natural pause before typing second word
          setTimeout(() => {
            const secondTimer = setInterval(() => {
              secondIdx++;
              setDisplayedSecond(LAST_NAME.slice(0, secondIdx));
              if (secondIdx >= LAST_NAME.length) {
                clearInterval(secondTimer);
                setIsFinished(true);
              }
            }, 100);
          }, 120);
        }
      }, 90);
    }, 250);

    return () => clearTimeout(startDelay);
  }, [typeCycle]);

  return (
    <section 
      id="home" 
      ref={heroRef}
      className="relative w-full min-h-[calc(100vh-100px)] flex flex-col justify-center px-4 sm:px-8 md:px-14 lg:px-20 py-6 lg:py-10 overflow-hidden"
    >
      {/* ================= BACKGROUND WATERMARK TEXT ================= */}
      <motion.div 
        style={{ x: watermarkX, opacity: watermarkOpacity }}
        className="absolute bottom-4 right-1/4 translate-x-20 text-[100px] sm:text-[160px] md:text-[210px] lg:text-[260px] font-handwriting leading-none watermark-text select-none pointer-events-none z-0 tracking-tight"
        aria-hidden="true"
      >
        Software Developer
      </motion.div>

      {/* ================= LEFT TIMELINE & DECORATIVE RULER ================= */}
      <div className="hidden xl:flex flex-col items-center absolute left-8 top-12 bottom-12 z-10 select-none pointer-events-none">
        {/* Top hollow ring with subtle minimalist radar ping */}
        <div className="relative w-4 h-4 rounded-full border-2 border-neutral-800 dark:border-neutral-200 bg-cream-100 dark:bg-dark-900 flex items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-neutral-800 dark:border-neutral-200 animate-ping-node pointer-events-none opacity-50" />
          <div className="w-1.5 h-1.5 rounded-full bg-neutral-800 dark:bg-neutral-200" />
        </div>
        
        {/* Vertical line */}
        <div className="w-[1.5px] flex-1 bg-neutral-400/50 dark:bg-neutral-600/50 my-1" />

        {/* Bottom hollow ring */}
        <div className="w-4 h-4 rounded-full border-2 border-neutral-800 dark:border-neutral-200 bg-cream-100 dark:bg-dark-900 flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-neutral-800 dark:bg-neutral-200" />
        </div>
      </div>

      {/* Decorative dot matrix on bottom-left near vertical timeline */}
      <DotGrid 
        rows={5} 
        cols={3} 
        className="hidden xl:grid absolute left-6 bottom-8 z-0 opacity-70" 
      />

      {/* ================= MAIN 2-COLUMN HERO CONTENT ================= */}
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        
        {/* ----------- LEFT COLUMN: DETAILS & TYPOGRAPHY ----------- */}
        <motion.div style={{ y: leftColY }} className="lg:col-span-7 flex flex-col items-start space-y-5 sm:space-y-6 pl-3 sm:pl-6 md:pl-8 lg:pl-10 xl:pl-12">
          
          {/* Subtitle: "HELLO, MY NAME IS" */}
          <div className="inline-flex items-center gap-2">
            <span className="text-xs sm:text-sm font-extrabold tracking-[0.2em] uppercase text-neutral-800 dark:text-neutral-300">
              <TextScramble text="HELLO, MY NAME IS" />
            </span>
          </div>

          {/* Big Editorial Name: AASHRITHA REPALLE with Interactive Letter-by-Letter Typing Animation */}
          <div 
            onClick={() => setTypeCycle(prev => prev + 1)}
            title="Click to replay typing animation"
            className="cursor-pointer group flex flex-wrap items-baseline gap-x-3.5 sm:gap-x-4 gap-y-1 min-h-[44px] sm:min-h-[60px] md:min-h-[72px] lg:min-h-[82px] select-none"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-hero font-black tracking-tight uppercase leading-none inline-flex items-baseline">
              <span className="text-teal-fill inline-block transition-transform duration-200 group-hover:scale-[1.01]">
                {displayedFirst || <span className="opacity-0">A</span>}
              </span>
            </h1>

            {(displayedSecond || isTypingSecond) && (
              <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-hero font-black tracking-tight uppercase leading-none inline-flex items-baseline">
                <span className="text-hatched inline-block transition-transform duration-200 group-hover:scale-[1.01]">
                  {displayedSecond}
                </span>
              </h1>
            )}

            {/* Modern Typewriter Cursor */}
            <span 
              className={`text-brand dark:text-brand-accent text-3xl sm:text-5xl md:text-6xl font-light leading-none animate-cursor self-center ml-1 ${
                isFinished ? 'opacity-80' : 'opacity-100'
              }`}
            >
              |
            </span>
          </div>

          {/* Sub-role: "I AM Software Engineer" */}
          <div className="flex items-baseline gap-2.5">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-neutral-800 dark:text-neutral-300">
              I AM
            </span>
            <span className="font-handwriting font-bold text-3xl sm:text-4xl lg:text-5xl text-neutral-900 dark:text-white -rotate-1 inline-block">
              Software Engineer
            </span>
          </div>

          {/* Bio text from CV */}
          <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-base leading-relaxed max-w-lg font-normal">
            Computer Science undergraduate at CMR Group of Institutions with strong foundations in Full-Stack development, AI/RAG architectures, Cloud & DevOps, and Networking. Passionate about building robust, scalable applications and solving real-world problems.
          </p>

          {/* Contact & Social Links with Smooth Expanding Hover Animations + Magnetic Pull */}
          <div className="flex flex-wrap items-center gap-3 pt-0.5 text-neutral-800 dark:text-neutral-300">
            {/* Phone Icon with Smooth Expand Animation */}
            <Magnetic strength={0.3}>
              <a 
                href="tel:8096922018" 
                className="group flex items-center h-9 px-2.5 rounded-full bg-cream-200/80 dark:bg-dark-700/80 hover:bg-white dark:hover:bg-dark-800 border border-neutral-300/60 dark:border-neutral-700/60 shadow-none hover:shadow-md transition-all duration-300 ease-out cursor-pointer"
                title="Click to Call: 8096922018"
              >
                <Phone className="w-4 h-4 text-neutral-800 dark:text-neutral-200 group-hover:text-brand transition-colors shrink-0" />
                <span className="max-w-0 group-hover:max-w-[130px] opacity-0 group-hover:opacity-100 group-hover:ml-2 whitespace-nowrap text-xs font-bold text-neutral-800 dark:text-neutral-200 transition-all duration-300 ease-out overflow-hidden tracking-wider">
                  8096922018
                </span>
              </a>
            </Magnetic>

            {/* Email Icon with Smooth Expand Animation */}
            <Magnetic strength={0.3}>
              <a 
                href="mailto:aashritharepalle12@gmail.com" 
                className="group flex items-center h-9 px-2.5 rounded-full bg-cream-200/80 dark:bg-dark-700/80 hover:bg-white dark:hover:bg-dark-800 border border-neutral-300/60 dark:border-neutral-700/60 shadow-none hover:shadow-md transition-all duration-300 ease-out cursor-pointer"
                title="Click to Email: aashritharepalle12@gmail.com"
              >
                <Mail className="w-4 h-4 text-neutral-800 dark:text-neutral-200 group-hover:text-brand transition-colors shrink-0" />
                <span className="max-w-0 group-hover:max-w-[240px] opacity-0 group-hover:opacity-100 group-hover:ml-2 whitespace-nowrap text-xs font-bold text-neutral-800 dark:text-neutral-200 transition-all duration-300 ease-out overflow-hidden tracking-normal">
                  aashritharepalle12@gmail.com
                </span>
              </a>
            </Magnetic>

            {/* GitHub with Smooth Expand Animation */}
            <Magnetic strength={0.3}>
              <a 
                href="https://github.com/Aashritha2005" 
                target="_blank" 
                rel="noreferrer"
                className="group flex items-center h-9 px-2.5 rounded-full bg-cream-200/80 dark:bg-dark-700/80 hover:bg-white dark:hover:bg-dark-800 border border-neutral-300/60 dark:border-neutral-700/60 shadow-none hover:shadow-md transition-all duration-300 ease-out cursor-pointer"
                aria-label="GitHub"
                title="GitHub: Aashritha2005"
              >
                <GithubIcon className="w-4 h-4 text-neutral-800 dark:text-neutral-200 group-hover:text-brand transition-colors shrink-0" />
                <span className="max-w-0 group-hover:max-w-[140px] opacity-0 group-hover:opacity-100 group-hover:ml-2 whitespace-nowrap text-xs font-bold text-neutral-800 dark:text-neutral-200 transition-all duration-300 ease-out overflow-hidden tracking-normal">
                  Aashritha2005
                </span>
              </a>
            </Magnetic>

            {/* LinkedIn with Smooth Expand Animation */}
            <Magnetic strength={0.3}>
              <a 
                href="https://linkedin.com/in/aashritha-repalle" 
                target="_blank" 
                rel="noreferrer"
                className="group flex items-center h-9 px-2.5 rounded-full bg-cream-200/80 dark:bg-dark-700/80 hover:bg-white dark:hover:bg-dark-800 border border-neutral-300/60 dark:border-neutral-700/60 shadow-none hover:shadow-md transition-all duration-300 ease-out cursor-pointer"
                aria-label="LinkedIn"
                title="LinkedIn: aashritha-repalle"
              >
                <LinkedinIcon className="w-4 h-4 text-neutral-800 dark:text-neutral-200 group-hover:text-brand transition-colors shrink-0" />
                <span className="max-w-0 group-hover:max-w-[150px] opacity-0 group-hover:opacity-100 group-hover:ml-2 whitespace-nowrap text-xs font-bold text-neutral-800 dark:text-neutral-200 transition-all duration-300 ease-out overflow-hidden tracking-normal">
                  aashritha-repalle
                </span>
              </a>
            </Magnetic>
          </div>

          {/* CTA Row: Sketched Button + Squiggle Line + MY SKILLS */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2">
            {/* DOWNLOAD CV Button with Sketched Pill Border */}
            <Magnetic strength={0.25}>
              <a
                href="/Repalle_Aashritha_Resume.pdf"
                download="Repalle_Aashritha_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="group relative inline-flex items-center justify-center px-7 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-neutral-900 dark:text-white bg-white dark:bg-dark-800 border-sketch transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0.5 shadow-[4px_4px_0px_rgba(24,25,30,0.9)] dark:shadow-[4px_4px_0px_rgba(255,255,255,0.85)] cursor-pointer"
              >
                <span>DOWNLOAD CV</span>
              </a>
            </Magnetic>

            {/* Sketched Squiggly Doodle Connector Line with animated wave motion */}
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

            {/* MY SKILLS link */}
            <Magnetic strength={0.3}>
              <a
                href="#skills"
                className="text-xs sm:text-sm font-extrabold tracking-widest uppercase text-neutral-800 dark:text-neutral-300 hover:text-brand dark:hover:text-brand-accent transition-colors hover:translate-x-0.5 transform duration-150 inline-block px-2 py-1"
              >
                MY SKILLS
              </a>
            </Magnetic>
          </div>

        </motion.div>

        {/* ----------- RIGHT COLUMN: CIRCULAR BACKDROP & PORTRAIT ----------- */}
        <motion.div style={{ y: rightColY }} className="lg:col-span-5 flex justify-center items-center relative mt-8 lg:mt-0">
          
          {/* Interactive Floating Tech Orbs */}
          <FloatingTechOrbs />

          {/* Top-Right Decorative Dot Matrix */}
          <DotGrid 
            rows={5} 
            cols={4} 
            className="absolute -top-6 -right-2 sm:-right-6 z-0 opacity-60" 
          />

          {/* Bottom-Left Decorative Dot Matrix */}
          <DotGrid 
            rows={4} 
            cols={4} 
            className="absolute -bottom-6 -left-2 sm:-left-6 z-0 opacity-60" 
          />

          {/* Main Visual Frame */}
          <div className="relative w-[270px] h-[270px] xs:w-[300px] xs:h-[300px] sm:w-[380px] sm:h-[380px] md:w-[440px] md:h-[440px] flex items-center justify-center">
            
            {/* The Signature Emerald/Teal Circular Backdrop with Gentle Breathing Animation */}
            <div className="absolute inset-0 rounded-full bg-[#3bb18c] dark:bg-[#32a880] shadow-md transition-colors duration-300 animate-pulse-circle" />

            {/* Portrait Image Container: Rounded bottom to curve with the circle naturally */}
            <div className="absolute inset-0 rounded-b-full overflow-hidden flex items-end justify-center z-10 pointer-events-none">
              <img
                src={portraitImg}
                alt="Repalle Aashritha"
                className="w-[96%] h-[96%] object-contain object-bottom select-none filter drop-shadow-sm pointer-events-auto transition-transform duration-500 hover:scale-[1.04]"
              />
            </div>

            {/* Floating Stat Badge 1 (Left Side): 200+ LEETCODE PROBLEMS with 3D Tilt Physics */}
            <div className="absolute -left-3 sm:-left-8 top-1/2 -translate-y-6 z-20 animate-float-1">
              <TiltCard maxTilt={10} scaleOnHover={1.08}>
                <div className="bg-white dark:bg-dark-800 border-sketch px-3 sm:px-5 py-1.5 sm:py-2.5 flex items-center gap-2 sm:gap-2.5 shadow-[4px_4px_0px_rgba(24,25,30,0.9)] dark:shadow-[4px_4px_0px_rgba(255,255,255,0.85)]">
                  <div className="flex items-baseline">
                    <span className="text-xl sm:text-3xl font-hero font-extrabold text-neutral-900 dark:text-white leading-none tracking-tight">
                      200
                    </span>
                    <span className="text-brand font-hero font-extrabold text-lg sm:text-2xl ml-0.5">
                      +
                    </span>
                  </div>
                  <div className="flex flex-col text-[8px] sm:text-[10px] font-extrabold tracking-wider uppercase text-neutral-600 dark:text-neutral-400 leading-tight">
                    <span>PROBLEMS</span>
                    <span>ON LEETCODE</span>
                  </div>
                </div>
              </TiltCard>
            </div>

            {/* Floating Stat Badge 2 (Bottom Right Side): 100+ DAYS STREAK with 3D Tilt Physics */}
            <div className="absolute -right-2 sm:-right-6 bottom-3 sm:bottom-6 z-20 animate-float-2">
              <TiltCard maxTilt={10} scaleOnHover={1.08}>
                <div className="bg-white dark:bg-dark-800 border-sketch px-3 sm:px-5 py-1.5 sm:py-2.5 flex items-center gap-2 sm:gap-2.5 shadow-[4px_4px_0px_rgba(24,25,30,0.9)] dark:shadow-[4px_4px_0px_rgba(255,255,255,0.85)]">
                  <div className="flex items-baseline">
                    <span className="text-xl sm:text-3xl font-hero font-extrabold text-neutral-900 dark:text-white leading-none tracking-tight">
                      100
                    </span>
                    <span className="text-brand font-hero font-extrabold text-lg sm:text-2xl ml-0.5">
                      +
                    </span>
                  </div>
                  <div className="flex flex-col text-[8px] sm:text-[10px] font-extrabold tracking-wider uppercase text-neutral-600 dark:text-neutral-400 leading-tight">
                    <span>DAYS CODING</span>
                    <span>BADGE STREAK</span>
                  </div>
                </div>
              </TiltCard>
            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}
