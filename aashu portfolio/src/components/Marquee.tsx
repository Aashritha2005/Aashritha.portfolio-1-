import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Code, Cpu, Award, Rocket, Cloud, Terminal } from 'lucide-react';

const items = [
  { text: "FULL-STACK ARCHITECTURE", icon: <Code className="w-4 h-4 text-brand" /> },
  { text: "AI & RAG ASSISTANTS", icon: <Cpu className="w-4 h-4 text-amber-500" /> },
  { text: "LEETCODE 200+ (100D STREAK)", icon: <Terminal className="w-4 h-4 text-brand" /> },
  { text: "REACT.JS & NODE.JS", icon: <Sparkles className="w-4 h-4 text-emerald-400" /> },
  { text: "AWS & DOCKER DEPLOYMENTS", icon: <Cloud className="w-4 h-4 text-blue-400" /> },
  { text: "CISCO CCNA CERTIFIED", icon: <Award className="w-4 h-4 text-brand" /> },
  { text: "SMART INDIA HACKATHON '25", icon: <Rocket className="w-4 h-4 text-amber-400" /> },
  { text: "B.TECH CSE (8.27 CGPA)", icon: <Sparkles className="w-4 h-4 text-brand" /> },
];

export default function Marquee() {
  return (
    <div className="relative w-full py-5 bg-cream-100 dark:bg-dark-800/90 border-y-2 border-neutral-900/85 dark:border-neutral-700/80 overflow-hidden select-none my-6 sm:my-10 shadow-sm">
      
      {/* Subtle edge vignette fades */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#f7f3eb] dark:from-[#121316] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#f7f3eb] dark:from-[#121316] to-transparent z-10 pointer-events-none" />

      {/* Infinite scrolling track */}
      <div className="flex w-max">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 28,
            ease: "linear",
            repeat: Infinity,
          }}
          className="flex items-center gap-8 sm:gap-12 shrink-0"
        >
          {/* Loop twice for seamless infinite wrapping */}
          {[...items, ...items].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 shrink-0 group">
              <span className="p-1.5 rounded-full bg-white dark:bg-dark-900 border border-neutral-800 dark:border-neutral-300 shadow-[1.5px_1.5px_0px_rgba(24,25,30,0.85)] dark:shadow-[1.5px_1.5px_0px_rgba(255,255,255,0.7)] group-hover:rotate-12 transition-transform">
                {item.icon}
              </span>
              <span className="text-xs sm:text-sm font-hero font-black tracking-[0.22em] uppercase text-neutral-800 dark:text-neutral-200 group-hover:text-brand dark:group-hover:text-brand-accent transition-colors">
                {item.text}
              </span>
              <span className="text-neutral-400 dark:text-neutral-600 font-bold ml-4 select-none">
                ✦
              </span>
            </div>
          ))}
        </motion.div>
      </div>

    </div>
  );
}
