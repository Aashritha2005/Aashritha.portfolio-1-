import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import DotGrid from './DotGrid';
import TextScramble from './TextScramble';

const skillsData = [
  {
    name: "Java, Python & C++",
    percentage: 90,
    description: "Core OOP, Data Structures & Algorithms, and robust algorithmic problem solving with 200+ LeetCode challenges solved."
  },
  {
    name: "JavaScript & React.js",
    percentage: 85,
    description: "Building responsive, modern frontend interfaces, component architecture, state management, and seamless REST API integrations."
  },
  {
    name: "FastAPI, Node.js & RAG",
    percentage: 80,
    description: "Architecting backend microservices, RESTful APIs, JWT role-based security, and AI retrieval-augmented generation with ChromaDB."
  },
  {
    name: "Networking & CCNA",
    percentage: 90,
    description: "Enterprise routing, switching, VLANs, wireless LAN (802.11), TCP/IP protocols, DNS, DHCP, and systematic network troubleshooting."
  },
  {
    name: "AWS, Docker & DevOps",
    percentage: 75,
    description: "Deploying applications with Docker, AWS (EC2, S3), Microsoft Azure, and automating continuous delivery with GitHub Actions."
  },
  {
    name: "Software QA & Postman",
    percentage: 85,
    description: "Comprehensive testing across manual, regression, integration, unit, and automated API validation and contract verification."
  }
];

// Smooth Animated Count-up Component for Percentages
function CountUpPercentage({ target, isVisible, delay = 0 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) {
      setCount(0);
      return;
    }

    let animationFrameId;
    let startTime = null;
    const duration = 1400; // ms

    const timer = setTimeout(() => {
      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Cubic ease-out formula
        const easeOut = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(easeOut * target));

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(step);
        }
      };

      animationFrameId = requestAnimationFrame(step);
    }, delay);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible, target, delay]);

  return <span>{count}%</span>;
}

export default function Skills() {
  const sectionRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const watermarkX = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      {
        threshold: 0.15, // Triggers as soon as 15% of section enters viewport
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      className="relative w-full py-16 sm:py-24 px-4 sm:px-8 md:px-14 lg:px-20 overflow-hidden select-none"
    >
      {/* ================= BACKGROUND WATERMARK TEXT ================= */}
      <motion.div 
        style={{ x: watermarkX }}
        className="absolute bottom-2 sm:bottom-6 left-1/2 -translate-x-1/2 text-[100px] sm:text-[180px] md:text-[230px] lg:text-[280px] font-handwriting leading-none watermark-text select-none pointer-events-none z-0 tracking-tight text-center whitespace-nowrap opacity-15 dark:opacity-[0.035]"
        aria-hidden="true"
      >
        Skills
      </motion.div>

      {/* ================= LEFT TIMELINE & DECORATIVE RULER (Alternating from Services) ================= */}
      <div className="hidden xl:flex flex-col items-center absolute left-8 top-12 bottom-12 z-10 select-none pointer-events-none">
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

      {/* Decorative dot matrix cluster on bottom-left near vertical timeline */}
      <DotGrid 
        rows={6} 
        cols={4} 
        className="hidden xl:grid absolute left-5 bottom-8 z-0 opacity-70" 
      />

      {/* Top right subtle dot grid */}
      <DotGrid 
        rows={3} 
        cols={5} 
        className="hidden md:grid absolute right-8 top-8 z-0 opacity-50" 
      />

      {/* ================= SECTION HEADER ================= */}
      <div className="relative z-10 max-w-7xl mx-auto text-center mb-16 sm:mb-20">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-hero font-black tracking-wider uppercase text-neutral-900 dark:text-white leading-none">
          PROFESSIONAL SKILLS
        </h2>
        <div className="flex items-center justify-center gap-1.5 mt-2.5">
          <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.25em] text-brand dark:text-brand-accent">
            <TextScramble text="CORE EXPERTISE &" />
          </span>
          <span className="font-handwriting text-2xl sm:text-3xl font-bold text-neutral-800 dark:text-neutral-100 -rotate-2">
            Talent
          </span>
        </div>
      </div>

      {/* ================= 3-COLUMN SKILLS GRID ================= */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 sm:gap-x-14 gap-y-12 sm:gap-y-16">
        {skillsData.map((skill, index) => (
          <div 
            key={index} 
            className="flex flex-col justify-between space-y-3.5 group"
          >
            {/* Top row: Name + Percentage with Live Animated Count-up */}
            <div className="flex items-baseline justify-between">
              <h3 className="text-base sm:text-lg font-hero font-bold text-neutral-900 dark:text-white tracking-tight group-hover:text-brand dark:group-hover:text-brand-accent transition-colors">
                {skill.name}
              </h3>
              <span className="text-sm sm:text-base font-hero font-extrabold text-brand dark:text-brand-accent tracking-tight">
                <CountUpPercentage 
                  target={skill.percentage} 
                  isVisible={isInView}
                  delay={index * 100}
                />
              </span>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal min-h-[40px]">
              {skill.description}
            </p>

            {/* Vintage Audio Slider Track with Animated Emerald Knob */}
            <div className="relative pt-4 pb-2">
              {/* Background thin track line */}
              <div className="w-full h-[2px] bg-neutral-300/80 dark:bg-neutral-700/80 rounded-full" />

              {/* Active filled line with smooth entrance transition */}
              <div 
                className="absolute top-4 left-0 h-[2px] bg-neutral-900 dark:bg-white rounded-full transition-all ease-out"
                style={{ 
                  width: isInView ? `${skill.percentage}%` : '0%',
                  transitionDuration: '1400ms',
                  transitionDelay: `${index * 100}ms`
                }}
              >
                {/* Emerald Knob with dark outline matching reference */}
                <span 
                  className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-4 rounded-full bg-[#3bb18c] dark:bg-[#32a880] border-2 border-neutral-900 dark:border-white shadow-[0_2px_4px_rgba(0,0,0,0.25)] group-hover:scale-125 transition-all duration-300 cursor-pointer ${
                    isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                  }`}
                  style={{
                    transitionDelay: `${index * 100 + 200}ms`
                  }}
                  title={`${skill.name}: ${skill.percentage}%`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
