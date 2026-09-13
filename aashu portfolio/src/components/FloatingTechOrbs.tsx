import React from 'react';
import { motion } from 'motion/react';

const TECH_ORBS = [
  { icon: '⚡', label: 'React & Node.js', x: '-15%', y: '12%', delay: 0 },
  { icon: '🧠', label: 'FastAPI & RAG', x: '88%', y: '18%', delay: 0.4 },
  { icon: '🏆', label: 'LeetCode 200+', x: '-8%', y: '82%', delay: 0.8 },
  { icon: '🐳', label: 'Docker & AWS', x: '82%', y: '78%', delay: 1.2 },
];

export default function FloatingTechOrbs() {
  return (
    <div className="hidden lg:block absolute inset-0 pointer-events-none z-20">
      {TECH_ORBS.map((orb, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -10, 0, 8, 0],
            rotate: [0, 2, 0, -2, 0]
          }}
          transition={{
            opacity: { duration: 0.8, delay: orb.delay },
            scale: { duration: 0.8, delay: orb.delay },
            y: {
              duration: 5 + i,
              repeat: Infinity,
              ease: 'easeInOut',
            },
            rotate: {
              duration: 6 + i,
              repeat: Infinity,
              ease: 'easeInOut',
            }
          }}
          style={{
            left: orb.x,
            top: orb.y,
          }}
          className="absolute pointer-events-auto"
        >
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 dark:bg-dark-800/95 border border-neutral-300/80 dark:border-neutral-700/80 shadow-[0_4px_16px_rgba(0,0,0,0.08)] backdrop-blur-sm hover:scale-110 hover:border-brand transition-transform duration-200 cursor-default select-none">
            <span className="text-sm">{orb.icon}</span>
            <span className="text-[11px] font-mono font-bold tracking-tight text-neutral-800 dark:text-neutral-200 whitespace-nowrap">
              {orb.label}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
