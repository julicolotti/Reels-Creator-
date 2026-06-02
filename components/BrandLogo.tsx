/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { motion } from 'framer-motion';
import { Clapperboard, Sparkles, Play } from 'lucide-react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', className = '' }) => {
  if (size === 'lg') {
    return (
      <div className={`flex flex-col items-center select-none ${className}`}>
        {/* Futuristic glowing custom icon container */}
        <div className="relative mb-6">
          {/* Animated glow rings in the background */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.15, 0.35, 0.15],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-4 rounded-full border border-dashed border-indigo-500/20 pointer-events-none"
          />
          <motion.div
            animate={{
              rotate: -360,
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-8 rounded-full border border-dashed border-violet-500/10 pointer-events-none"
          />

          {/* Main Visual Core Card */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="relative bg-gradient-to-b from-[#1c1c24] to-[#121217] border border-white/10 p-7 rounded-[2.5rem] shadow-[0_0_50px_rgba(99,102,241,0.15)] flex items-center justify-center overflow-hidden group cursor-pointer"
          >
            {/* Ambient overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Shimmer line */}
            <div className="absolute -inset-y-0 -left-[100%] w-[50%] bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 group-hover:animate-shimmer" />

            <div className="relative flex flex-col items-center">
              {/* Overlapping premium layout: film frame + play symbol + sparkles */}
              <div className="relative flex items-center justify-center w-24 h-24 mb-3">
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-2xl opacity-10 blur-xl"
                />
                
                {/* Clapperboard Icon with customized micro-interactions */}
                <motion.div
                  animate={{
                    y: [0, -3, 0],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Clapperboard className="w-16 h-16 text-indigo-400 stroke-[1.25] drop-shadow-[0_2px_12px_rgba(129,140,248,0.3)]" />
                </motion.div>

                {/* Overlaid sparkle accent */}
                <motion.div 
                  animate={{ 
                    scale: [0.8, 1.2, 0.8],
                    opacity: [0.6, 1, 0.6],
                    rotate: [0, 45, 0]
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-2 right-2 p-1.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl shadow-lg border border-white/20"
                >
                  <Sparkles className="w-4 h-4 text-white" />
                </motion.div>

                <div className="absolute -bottom-1 p-1 bg-neutral-900 border border-white/10 rounded-full shadow-md">
                  <Play className="w-4 h-4 text-indigo-400 fill-indigo-400/20 translate-x-[1px]" />
                </div>
              </div>

              {/* Status Indicator Bar */}
              <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] uppercase tracking-[0.25em] font-mono text-indigo-300 font-semibold shadow-inner">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                v3.1 Engine Online
              </div>
            </div>
          </motion.div>
        </div>

        {/* Text Wordmark & Taglines */}
        <div className="text-center relative">
          <h1 className="text-4xl md:text-5xl font-extrabold uppercase font-bogle tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-neutral-400 drop-shadow-sm leading-tight">
            Motion <span className="text-indigo-400 font-semibold">AI Studio</span>
          </h1>
          <p className="text-xs text-neutral-400 font-semibold tracking-[0.43em] uppercase mt-2 max-w-sm mx-auto leading-relaxed">
            Ultimate Reels & Video Suite
          </p>
          <div className="w-14 h-[2px] bg-indigo-500/40 mx-auto mt-4 rounded-full" />
        </div>
      </div>
    );
  }

  // Smaller version for headers/dialog title bars
  const isSm = size === 'sm';
  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Mini logo icon */}
      <div className="relative flex items-center justify-center">
        {/* Glow */}
        <div className="absolute inset-0 bg-indigo-500/20 rounded-xl blur-md" />
        
        <div className="relative bg-gradient-to-b from-neutral-900 to-black border border-white/10 p-1.5 rounded-xl shadow-inner flex items-center justify-center">
          <Clapperboard className={`${isSm ? 'w-4 h-4' : 'w-5 h-5'} text-indigo-400`} />
          <div className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_6px_rgba(34,211,238,0.6)]" />
        </div>
      </div>

      <div className="flex flex-col text-left">
        <h2 className={`${isSm ? 'text-base' : 'text-lg'} font-bold font-bogle text-white tracking-wide uppercase leading-none`}>
          Motion <span className="text-indigo-400 font-semibold">AI Studio</span>
        </h2>
        <span className="text-[9px] text-white/30 tracking-[0.18em] font-semibold uppercase leading-none mt-1">
          {isSm ? 'PRO v3.1' : 'AI CONTENT SUITE'}
        </span>
      </div>
    </div>
  );
};
