import React from 'react';
import { motion } from 'framer-motion';

export const PValueThresholdVisual: React.FC = () => {
  return (
    <div className="w-full max-w-md mx-auto p-5 rounded-2xl bg-[#050000]/80 border-2 border-red-500/30 backdrop-blur-md shadow-[0_0_30px_rgba(0,0,0,0.8)] font-mono text-center space-y-4 select-none">
      <div className="flex items-center justify-between text-xs border-b border-red-950 pb-2">
        <span className="text-red-400 font-tech font-bold uppercase tracking-widest">P-VALUE VS ALPHA THRESHOLD</span>
        <span className="text-rose-400 font-bold">p = 0.03 &lt; α = 0.05</span>
      </div>

      {/* Horizontal Threshold Comparison Bars */}
      <div className="space-y-4 py-2">
        {/* Alpha Significance Level Threshold */}
        <div className="space-y-1 text-left">
          <div className="flex justify-between text-xs text-slate-300">
            <span>SIGNIFICANCE LEVEL (α)</span>
            <span className="text-red-400 font-bold">0.05</span>
          </div>
          <div className="w-full h-4 rounded-full bg-[#100000] border border-red-500/40 overflow-hidden relative">
            <div className="w-[50%] h-full bg-red-500/60 rounded-full" />
          </div>
        </div>

        {/* Calculated P-Value */}
        <div className="space-y-1 text-left">
          <div className="flex justify-between text-xs text-slate-300">
            <span>CALCULATED P-VALUE (p)</span>
            <span className="text-rose-400 font-bold">0.03</span>
          </div>
          <div className="w-full h-4 rounded-full bg-[#100000] border border-red-500/40 overflow-hidden relative">
            <motion.div
              animate={{ width: ['0%', '30%'] }}
              transition={{ duration: 1 }}
              className="h-full bg-gradient-to-r from-red-500 to-red-400 rounded-full"
            />
          </div>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/40 text-xs text-rose-300 text-center space-y-1">
        <div>p-VALUE (0.03) EXCEEDS THRESHOLD α (0.05)</div>
        <div className="font-tech font-extrabold text-white uppercase">CONCLUSION: REJECT H₀ (OPTION B)</div>
      </div>
    </div>
  );
};
