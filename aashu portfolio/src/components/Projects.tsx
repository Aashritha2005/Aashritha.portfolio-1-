import React, { useRef } from 'react';
import { useTransform, motion, useScroll } from 'motion/react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import DotGrid from './DotGrid';

interface ProjectItem {
  id: number;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  github: string;
  live: string;
  colorLight: string;
  colorDark: string;
  accent: string;
}

const projects: ProjectItem[] = [
  {
    id: 1,
    category: "FULL-STACK WEB APP • 2025",
    title: "Campus Clubs Hub",
    description: "A comprehensive full-stack web application designed for campus club management, event registration, memberships, and official announcements. Features secure JWT authentication, role-based authorization, and verified REST APIs.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Prisma ORM", "JWT"],
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    github: "https://github.com/Aashritha2005",
    live: "https://github.com/Aashritha2005",
    colorLight: "#ffffff",
    colorDark: "#181f1c",
    accent: "#3bb18c",
  },
  {
    id: 2,
    category: "AI & RAG ARCHITECTURE • 2025",
    title: "Enterprise AI Knowledge Assistant Platform",
    description: "An AI-powered knowledge assistant platform built using FastAPI and Retrieval-Augmented Generation (RAG) for semantic document search and question answering. Integrated ChromaDB vector embeddings, PostgreSQL, AWS S3/EC2, and Docker CI/CD.",
    technologies: ["FastAPI", "RAG", "React.js", "TypeScript", "ChromaDB", "Docker", "AWS"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    github: "https://github.com/Aashritha2005",
    live: "https://github.com/Aashritha2005",
    colorLight: "#f4faf7",
    colorDark: "#152126",
    accent: "#35c497",
  },
  {
    id: 3,
    category: "ALGORITHMS & DATA STRUCTURES",
    title: "Algorithmic Problem Solving Suite",
    description: "Over 200+ Data Structures and Algorithms problems solved on LeetCode with the prestigious 100 Days Badge streak. Deep focus on trees, dynamic programming, graphs, OOP design, and computational efficiency.",
    technologies: ["Java", "Python", "C++", "DSA", "Algorithms", "LeetCode 200+"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    github: "https://github.com/Aashritha2005",
    live: "https://github.com/Aashritha2005",
    colorLight: "#ffffff",
    colorDark: "#1c1b26",
    accent: "#3bb18c",
  },
  {
    id: 4,
    category: "HACKATHON INNOVATION • 2025",
    title: "Smart India Hackathon (SIH '25) Level 1",
    description: "Collaborated in an agile multidisciplinary team to architect an innovative real-world software solution for SIH 2025 Level 1. Focused on scalable API design, high-performance UI components, and reliable data modeling.",
    technologies: ["React.js", "Python", "REST APIs", "Cloud Architecture", "Agile"],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    github: "https://github.com/Aashritha2005",
    live: "https://github.com/Aashritha2005",
    colorLight: "#f5f9f6",
    colorDark: "#19221c",
    accent: "#38c899",
  }
];

function StackingProjectCard({
  project,
  i,
  progress,
  range,
  targetScale,
}: {
  project: ProjectItem;
  i: number;
  progress: any;
  range: [number, number];
  targetScale: number;
}) {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className="h-screen flex items-center justify-center sticky top-0"
    >
      <motion.div
        style={{
          scale,
          top: `calc(0vh + ${i * 25}px)`,
        }}
        className="flex flex-col relative h-[500px] sm:h-[460px] w-[94%] sm:w-[85%] lg:w-[74%] max-w-5xl rounded-3xl p-6 sm:p-8 origin-top bg-white dark:bg-dark-800 border-2 border-neutral-900/85 dark:border-neutral-700/90 shadow-[8px_8px_0px_rgba(24,25,30,0.95)] dark:shadow-[8px_8px_0px_rgba(255,255,255,0.85)] overflow-hidden transition-colors duration-300"
      >
        {/* Card Header: Category + Title */}
        <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-700/70 pb-3 mb-4">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-brand animate-pulse" />
            <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-brand dark:text-brand-accent">
              {project.category}
            </span>
          </div>
          <span className="text-xs font-mono font-bold text-neutral-400 dark:text-neutral-500">
            0{project.id} / 04
          </span>
        </div>

        {/* Content Layout: 2 Columns */}
        <div className="flex flex-col lg:flex-row h-full gap-5 sm:gap-8 justify-between">
          {/* Left Column: Title, Description, Tech Stack, Buttons */}
          <div className="w-full lg:w-[46%] flex flex-col justify-between">
            <div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-hero font-black text-neutral-900 dark:text-white tracking-tight leading-snug mb-2.5">
                {project.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-3 sm:line-clamp-4 mb-4 font-normal">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wide uppercase bg-cream-200/90 dark:bg-dark-700 text-neutral-800 dark:text-neutral-300 border border-neutral-300/70 dark:border-neutral-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-4 pt-2">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-extrabold tracking-wider uppercase hover:bg-brand dark:hover:bg-brand dark:hover:text-white transition-all shadow-sm hover:scale-105 active:scale-95"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>Source</span>
              </a>

              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider uppercase text-neutral-900 dark:text-white hover:text-brand dark:hover:text-brand-accent transition-colors group/link"
              >
                <span>See more</span>
                <svg
                  width="18"
                  height="10"
                  viewBox="0 0 22 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="transition-transform group-hover/link:translate-x-1"
                >
                  <path
                    d="M21.5303 6.53033C21.8232 6.23744 21.8232 5.76256 21.5303 5.46967L16.7574 0.696699C16.4645 0.403806 15.9896 0.403806 15.6967 0.696699C15.4038 0.989592 15.4038 1.46447 15.6967 1.75736L19.9393 6L15.6967 10.2426C15.4038 10.5355 15.4038 11.0104 15.6967 11.3033C15.9896 11.5962 16.4645 11.5962 16.7574 11.3033L21.5303 6.53033ZM0 6.75L21 6.75V5.25L0 5.25L0 6.75Z"
                    fill="currentColor"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Visual Frame */}
          <div className="w-full lg:w-[50%] h-[200px] sm:h-[220px] lg:h-full rounded-2xl overflow-hidden relative border border-neutral-300/80 dark:border-neutral-700/80 group">
            <motion.div
              style={{ scale: imageScale }}
              className="w-full h-full"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section 
      id="projects" 
      ref={containerRef}
      className="relative w-full pt-12 sm:pt-16 pb-16 sm:pb-24 px-4 sm:px-8 md:px-14 lg:px-20 select-none"
    >
      {/* ================= BACKGROUND WATERMARK TEXT ================= */}
      <div 
        className="absolute top-12 left-1/2 -translate-x-1/2 text-[90px] sm:text-[160px] md:text-[220px] lg:text-[270px] font-handwriting leading-none watermark-text select-none pointer-events-none z-0 tracking-tight text-center whitespace-nowrap opacity-15 dark:opacity-[0.035]"
        aria-hidden="true"
      >
        Projects
      </div>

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

      {/* Decorative dot matrix cluster */}
      <DotGrid 
        rows={5} 
        cols={3} 
        className="hidden xl:grid absolute right-6 bottom-8 z-0 opacity-70" 
      />

      {/* ================= SECTION HEADER ================= */}
      <div className="relative z-10 max-w-7xl mx-auto text-center mb-8 sm:mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-hero font-black tracking-wider uppercase text-neutral-900 dark:text-white leading-none">
          FEATURED PROJECTS
        </h2>
        <div className="flex items-center justify-center gap-1.5 mt-2.5">
          <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.25em] text-brand dark:text-brand-accent">
            MY
          </span>
          <span className="font-handwriting text-2xl sm:text-3xl font-bold text-neutral-800 dark:text-neutral-100 -rotate-2">
            Works
          </span>
        </div>
      </div>

      {/* ================= STACKING MOTION CARDS CONTAINER ================= */}
      <div className="relative z-10 w-full">
        {projects.map((project, i) => {
          const targetScale = 1 - (projects.length - i) * 0.05;
          return (
            <StackingProjectCard
              key={project.id}
              i={i}
              project={project}
              progress={scrollYProgress}
              range={[i * 0.25, 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>

    </section>
  );
}
