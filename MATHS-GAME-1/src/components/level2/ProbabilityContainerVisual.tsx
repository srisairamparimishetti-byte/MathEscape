import React from 'react';
import { motion } from 'framer-motion';

export const ProbabilityContainerVisual: React.FC = () => {
  return (
    <div className="w-full max-w-md mx-auto p-5 rounded-2xl bg-[#050000]/80 border-2 border-red-500/30 backdrop-blur-md shadow-[0_0_30px_rgba(0,0,0,0.8)] font-mono text-center space-y-4 select-none">
      <div className="flex items-center justify-between text-xs border-b border-red-950 pb-2">
        <span className="text-red-400 font-tech font-bold uppercase tracking-widest">CONTAINER TELEMETRY MATRIX</span>
        <span className="text-slate-400">TOTAL OBJECTS: <strong className="text-white">10</strong></span>
      </div>

      {/* Holographic Transparent Cylinder Container */}
      <div className="relative w-48 h-48 mx-auto rounded-full border-4 border-red-400/40 bg-gradient-to-b from-red-950/20 via-slate-900/60 to-red-950/40 flex items-center justify-center shadow-[inset_0_0_30px_rgba(255,26,26,0.2)] overflow-hidden">
        <div className="absolute inset-0 border border-red-500/20 rounded-full animate-pulse pointer-events-none" />

        {/* 5 RED BALLS */}
        <div className="absolute top-6 left-8 flex gap-1.5">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={`r-${i}`}
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }}
              className="w-7 h-7 rounded-full bg-gradient-to-tr from-red-700 to-red-400 border border-red-300 shadow-[0_0_10px_rgba(239,68,68,0.6)] flex items-center justify-center text-[9px] font-bold text-white"
            >
              R
            </motion.div>
          ))}
        </div>
        <div className="absolute top-14 left-14 flex gap-1.5">
          {[4, 5].map((i) => (
            <motion.div
              key={`r-${i}`}
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
              className="w-7 h-7 rounded-full bg-gradient-to-tr from-red-700 to-red-400 border border-red-300 shadow-[0_0_10px_rgba(239,68,68,0.6)] flex items-center justify-center text-[9px] font-bold text-white"
            >
              R
            </motion.div>
          ))}
        </div>

        {/* 3 BLUE BALLS (HIGHLIGHTED FOR P(BLUE)) */}
        <div className="absolute bottom-10 left-10 flex gap-2">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={`b-${i}`}
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
              className="w-8 h-8 rounded-full bg-gradient-to-tr from-red-600 via-red-400 to-white border-2 border-red-200 shadow-[0_0_15px_rgba(255,26,26,0.9)] flex items-center justify-center text-[10px] font-extrabold text-black font-code"
            >
              B
            </motion.div>
          ))}
        </div>

        {/* 2 GREEN BALLS */}
        <div className="absolute bottom-8 right-8 flex gap-1.5">
          {[1, 2].map((i) => (
            <motion.div
              key={`g-${i}`}
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, delay: i * 0.4 }}
              className="w-7 h-7 rounded-full bg-gradient-to-tr from-red-700 to-rose-400 border border-red-300 shadow-[0_0_10px_rgba(255,26,26,0.6)] flex items-center justify-center text-[9px] font-bold text-white"
            >
              G
            </motion.div>
          ))}
        </div>
      </div>

      {/* Breakdown Legend */}
      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-red-950 text-[11px]">
        <div className="p-1.5 rounded bg-red-950/40 border border-red-500/30 text-red-300 font-bold">
          5 RED (5/10)
        </div>
        <div className="p-1.5 rounded bg-red-950/60 border-2 border-red-400 text-red-300 font-extrabold shadow-[0_0_10px_rgba(255,26,26,0.4)]">
          3 BLUE (3/10)
        </div>
        <div className="p-1.5 rounded bg-red-950/40 border border-red-500/30 text-rose-300 font-bold">
          2 GREEN (2/10)
        </div>
      </div>
    </div>
  );
};
