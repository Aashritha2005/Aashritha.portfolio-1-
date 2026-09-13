import React from 'react';
import { motion } from 'motion/react';
import { Code2, Cloud, Sparkles, Terminal, Cpu, Database } from 'lucide-react';

export default function AboutIllustration() {
  return (
    <div className="relative w-full h-[290px] sm:h-[320px] rounded-2xl overflow-hidden bg-gradient-to-b from-[#f3faf6] via-[#e6f5ee] to-[#d8efe5] dark:from-[#15231e] dark:via-[#111e19] dark:to-[#0c1613] border border-neutral-200/90 dark:border-neutral-700/80 flex items-center justify-center p-4 select-none group">
      
      {/* Ambient background glow */}
      <motion.div 
        animate={{ 
          scale: [1, 1.15, 1],
          opacity: [0.35, 0.6, 0.35]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-56 h-56 rounded-full bg-brand/25 dark:bg-brand/20 blur-3xl pointer-events-none"
      />

      {/* Decorative Grid Lines Background */}
      <div 
        className="absolute inset-0 opacity-[0.07] dark:opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      {/* ================= FLOATING 2D BADGES ================= */}
      
      {/* Floating Badge Top-Left: Cloud / AI */}
      <motion.div
        animate={{ 
          y: [-5, 7, -5],
          rotate: [-3, 3, -3]
        }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 dark:bg-dark-900/95 backdrop-blur-md border border-neutral-800 dark:border-neutral-300 shadow-[2.5px_2.5px_0px_rgba(24,25,30,0.9)] dark:shadow-[2.5px_2.5px_0px_rgba(255,255,255,0.85)]"
      >
        <Cloud className="w-3.5 h-3.5 text-brand" />
        <span className="text-[10px] font-extrabold uppercase tracking-wide text-neutral-900 dark:text-white">
          Cloud & AI
        </span>
      </motion.div>

      {/* Floating Badge Top-Right: Full Stack */}
      <motion.div
        animate={{ 
          y: [6, -6, 6],
          rotate: [2, -2, 2]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 dark:bg-dark-900/95 backdrop-blur-md border border-neutral-800 dark:border-neutral-300 shadow-[2.5px_2.5px_0px_rgba(24,25,30,0.9)] dark:shadow-[2.5px_2.5px_0px_rgba(255,255,255,0.85)]"
      >
        <Code2 className="w-3.5 h-3.5 text-brand" />
        <span className="text-[10px] font-extrabold uppercase tracking-wide text-neutral-900 dark:text-white">
          Full-Stack
        </span>
      </motion.div>

      {/* Floating Badge Mid-Left: Database / Vector */}
      <motion.div
        animate={{ 
          y: [-6, 5, -6],
          x: [-2, 2, -2]
        }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="hidden sm:flex absolute bottom-14 left-3 z-20 items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 dark:bg-dark-900/90 backdrop-blur-md border border-neutral-800 dark:border-neutral-300 shadow-[2px_2px_0px_rgba(24,25,30,0.9)] dark:shadow-[2px_2px_0px_rgba(255,255,255,0.85)]"
      >
        <Database className="w-3 h-3 text-amber-500" />
        <span className="text-[9px] font-extrabold uppercase tracking-wider text-neutral-900 dark:text-white">
          ChromaDB
        </span>
      </motion.div>

      {/* Floating Badge Mid-Right: 200+ Solved */}
      <motion.div
        animate={{ 
          y: [5, -7, 5],
          x: [2, -2, 2]
        }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute bottom-12 right-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 dark:bg-dark-900/90 backdrop-blur-md border border-neutral-800 dark:border-neutral-300 shadow-[2px_2px_0px_rgba(24,25,30,0.9)] dark:shadow-[2px_2px_0px_rgba(255,255,255,0.85)]"
      >
        <Sparkles className="w-3.5 h-3.5 text-brand" />
        <span className="text-[9px] font-extrabold uppercase tracking-wider text-neutral-900 dark:text-white">
          200+ Solved
        </span>
      </motion.div>

      {/* ================= 2D VECTOR CODING SCENE ================= */}
      <div className="relative w-full max-w-[280px] sm:max-w-[310px] h-[230px] flex items-center justify-center">
        
        {/* Desk Base Surface */}
        <div className="absolute bottom-6 w-full h-3 rounded-full bg-neutral-300/80 dark:bg-dark-700/80 shadow-sm" />
        
        {/* Subtle desk shadow */}
        <div className="absolute bottom-4 w-4/5 h-2 rounded-full bg-neutral-900/10 dark:bg-black/40 blur-[2px]" />

        {/* --- DESK ACCESSORY: Potted Plant (Left) --- */}
        <motion.div 
          animate={{ rotate: [-2, 2.5, -2] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-9 left-2 sm:left-4 z-10 origin-bottom"
        >
          {/* Leaves */}
          <div className="relative w-7 h-10 flex items-center justify-center">
            <div className="absolute -top-1 w-3.5 h-6 rounded-full bg-emerald-500 origin-bottom -rotate-25" />
            <div className="absolute -top-2 w-3.5 h-7 rounded-full bg-emerald-400 origin-bottom" />
            <div className="absolute -top-1 w-3.5 h-6 rounded-full bg-emerald-600 origin-bottom rotate-25" />
          </div>
          {/* Pot */}
          <div className="w-7 h-6 bg-amber-200 dark:bg-amber-900/70 border-2 border-neutral-800 dark:border-neutral-300 rounded-b-lg flex items-center justify-center">
            <div className="w-4 h-1 bg-amber-400 dark:bg-amber-700 rounded-full" />
          </div>
        </motion.div>

        {/* --- DESK ACCESSORY: Coffee Mug with Animated Steam (Right) --- */}
        <div className="absolute bottom-9 right-4 sm:right-6 z-10 flex flex-col items-center">
          {/* Steam animation paths */}
          <div className="relative w-5 h-6 mb-0.5">
            <motion.div
              animate={{ 
                y: [0, -10],
                opacity: [0, 0.8, 0],
                scaleX: [1, 1.4]
              }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1 bottom-0 w-1 h-3 rounded-full bg-neutral-400 dark:bg-neutral-300/60 blur-[0.5px]"
            />
            <motion.div
              animate={{ 
                y: [0, -12],
                opacity: [0, 0.9, 0],
                scaleX: [1, 1.5]
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="absolute right-1 bottom-0 w-1 h-4 rounded-full bg-neutral-400 dark:bg-neutral-300/60 blur-[0.5px]"
            />
          </div>
          {/* Mug Cup */}
          <div className="relative w-6 h-6 rounded-b-md bg-white dark:bg-dark-800 border-2 border-neutral-800 dark:border-neutral-200 flex items-center justify-center">
            <span className="text-[7px] font-black text-brand">A</span>
            {/* Handle */}
            <div className="absolute -right-2 top-1 w-2.5 h-3.5 border-2 border-neutral-800 dark:border-neutral-200 rounded-r-md" />
          </div>
        </div>

        {/* --- CENTERPIECE: LAPTOP WORKSTATION --- */}
        <motion.div 
          animate={{ y: [-3, 3, -3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 flex flex-col items-center"
        >
          {/* Laptop Screen Body */}
          <div className="relative w-44 sm:w-48 h-30 sm:h-32 rounded-t-xl bg-neutral-900 border-2 border-neutral-800 dark:border-neutral-300 p-2 shadow-xl flex flex-col justify-between overflow-hidden">
            
            {/* Screen Glare & Lighting */}
            <div className="absolute -top-12 -left-12 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none" />

            {/* Screen Header Bar */}
            <div className="flex items-center justify-between border-b border-neutral-700/80 pb-1">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </div>
              <span className="text-[8px] font-mono font-bold text-neutral-400">code.tsx</span>
              <div className="w-2 h-1 rounded-full bg-brand animate-pulse" />
            </div>

            {/* Screen Content: Animated Code Syntax Lines */}
            <div className="space-y-1.5 py-1 px-0.5 font-mono">
              <div className="flex items-center gap-1.5">
                <motion.div 
                  animate={{ width: ['40%', '65%', '40%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="h-1.5 rounded bg-brand/90"
                />
                <div className="w-8 h-1.5 rounded bg-purple-400/80" />
              </div>

              <div className="flex items-center gap-1.5 pl-2">
                <div className="w-6 h-1.5 rounded bg-blue-400/80" />
                <motion.div 
                  animate={{ width: ['35%', '55%', '35%'] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                  className="h-1.5 rounded bg-emerald-400/80"
                />
              </div>

              <div className="flex items-center gap-1.5 pl-2">
                <div className="w-12 h-1.5 rounded bg-amber-400/80" />
                <div className="w-5 h-1.5 rounded bg-rose-400/80" />
              </div>

              <div className="flex items-center gap-1.5 pl-4">
                <motion.div 
                  animate={{ width: ['50%', '75%', '50%'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                  className="h-1.5 rounded bg-brand"
                />
              </div>

              {/* Blinking prompt */}
              <div className="flex items-center gap-1 pt-0.5">
                <span className="text-[9px] text-brand font-bold">&gt;</span>
                <motion.span 
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                  className="w-1.5 h-2.5 bg-brand"
                />
              </div>
            </div>

            {/* Camera dot */}
            <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-neutral-700" />
          </div>

          {/* Laptop Hinge & Base */}
          <div className="relative w-52 sm:w-56 h-3 bg-neutral-300 dark:bg-neutral-600 border-2 border-neutral-800 dark:border-neutral-300 rounded-b-lg shadow-md flex justify-center">
            {/* Trackpad notch */}
            <div className="w-12 h-1 bg-neutral-400 dark:bg-neutral-700 rounded-b" />
          </div>
        </motion.div>

      </div>

      {/* Floating Sparkle Particles */}
      <motion.div
        animate={{ 
          scale: [0.8, 1.2, 0.8],
          rotate: [0, 90, 0],
          opacity: [0.4, 0.9, 0.4]
        }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-12 left-1/3 text-brand"
      >
        <Sparkles className="w-3.5 h-3.5" />
      </motion.div>

    </div>
  );
}
