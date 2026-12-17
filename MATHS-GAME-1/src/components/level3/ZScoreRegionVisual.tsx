import React from 'react';
import { motion } from 'framer-motion';

export const ZScoreRegionVisual: React.FC = () => {
  return (
    <div className="w-full max-w-md mx-auto p-5 rounded-2xl bg-[#050000]/80 border-2 border-red-500/30 backdrop-blur-md shadow-[0_0_30px_rgba(0,0,0,0.8)] font-mono text-center space-y-4 select-none">
      <div className="flex items-center justify-between text-xs border-b border-red-950 pb-2">
        <span className="text-red-400 font-tech font-bold uppercase tracking-widest">CRITICAL VALUE Z-REGION</span>
        <span className="text-rose-400 font-bold">Z = 1.50 &lt; 1.96</span>
      </div>

      {/* Normal Curve Boundary Container */}
      <div className="relative w-full h-32 flex items-end justify-between px-4 pt-4">
        {/* Left Critical Boundary (-1.96) */}
        <div className="w-12 h-8 rounded-t border-t border-l border-red-500 bg-red-950/40 text-[9px] text-red-400 flex items-center justify-center font-bold">
          -1.96
        </div>

        {/* Center Safe Region with Z = 1.50 Marker */}
        <div className="flex-1 h-28 mx-2 rounded-t-full border-t-2 border-red-400 bg-red-950/20 relative flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute top-10 right-8 px-2.5 py-1 rounded bg-red-950 border-2 border-red-400 text-rose-300 font-code font-bold text-xs shadow-[0_0_15px_rgba(255,26,26,0.6)]"
          >
            Z = 1.50
          </motion.div>
          <span className="text-[10px] text-slate-400 mt-12 block">SAFE NON-REJECTION REGION</span>
        </div>

        {/* Right Critical Boundary (+1.96) */}
        <div className="w-12 h-8 rounded-t border-t border-r border-red-500 bg-red-950/40 text-[9px] text-red-400 flex items-center justify-center font-bold">
          +1.96
        </div>
      </div>

      <div className="p-3 rounded-xl bg-[#100000] border border-red-500/40 text-xs text-rose-300 text-center space-y-1">
        <div>1.50 DOES NOT EXCEED CRITICAL BOUNDARY +1.96</div>
        <div className="font-tech font-extrabold text-white uppercase">CONCLUSION: NO (FAIL TO REJECT H₀)</div>
      </div>
    </div>
  );
};
