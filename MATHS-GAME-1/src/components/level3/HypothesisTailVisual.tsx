import React from 'react';
import { motion } from 'framer-motion';

export const HypothesisTailVisual: React.FC = () => {
  return (
    <div className="w-full max-w-md mx-auto p-5 rounded-2xl bg-[#050000]/80 border-2 border-red-500/30 backdrop-blur-md shadow-[0_0_30px_rgba(0,0,0,0.8)] font-mono text-center space-y-4 select-none">
      <div className="flex items-center justify-between text-xs border-b border-red-950 pb-2">
        <span className="text-red-400 font-tech font-bold uppercase tracking-widest">HYPOTHESIS TEST DIRECTION MATRIX</span>
        <span className="text-red-300 font-bold">H₁: μ ≠ 50</span>
      </div>

      {/* Bell Curve Visual with Two Highlighted Tails */}
      <div className="relative w-full h-32 flex items-end justify-between px-6 pt-4">
        {/* Left Rejection Tail */}
        <motion.div
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-14 h-10 rounded-t-lg bg-red-950/80 border-t-2 border-l-2 border-red-500 flex items-center justify-center text-[10px] text-red-300 font-bold"
        >
          LEFT TAIL
        </motion.div>

        {/* Center Main Normal Curve Peak */}
        <div className="flex-1 h-28 mx-2 rounded-t-full border-t-4 border-l border-r border-red-400 bg-gradient-to-t from-red-950/30 via-red-900/10 to-transparent flex flex-col items-center justify-center relative">
          <span className="text-xs font-bold text-red-300">μ = 50</span>
          <span className="text-[10px] text-slate-400">NON-REJECTION ZONE</span>
        </div>

        {/* Right Rejection Tail */}
        <motion.div
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
          className="w-14 h-10 rounded-t-lg bg-red-950/80 border-t-2 border-r-2 border-red-500 flex items-center justify-center text-[10px] text-red-300 font-bold"
        >
          RIGHT TAIL
        </motion.div>
      </div>

      <div className="p-3 rounded-xl bg-[#100000] border border-red-500/40 text-xs text-slate-300 text-center space-y-1">
        <div>"≠" DIRECTIONLESS ALTERNATIVE TEST ➔ REJECTION IN BOTH TAILS</div>
        <div className="text-red-400 font-bold">TWO-TAILED HYPOTHESIS TEST</div>
      </div>
    </div>
  );
};
