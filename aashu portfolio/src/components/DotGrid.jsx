import React from 'react';

export default function DotGrid({ rows = 4, cols = 5, className = "", gap = "gap-3.5", dotSize = "w-1.5 h-1.5" }) {
  return (
    <div 
      className={`grid ${gap} select-none pointer-events-none ${className}`}
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
      }}
      aria-hidden="true"
    >
      {Array.from({ length: rows * cols }).map((_, i) => (
        <span 
          key={i} 
          className={`${dotSize} rounded-full bg-neutral-800/40 dark:bg-neutral-400/30`}
        />
      ))}
    </div>
  );
}
