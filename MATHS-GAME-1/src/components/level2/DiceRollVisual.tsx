import React from 'react';
import { motion } from 'framer-motion';

export const DiceRollVisual: React.FC = () => {
  return (
    <div className="w-full max-w-md mx-auto p-5 rounded-2xl bg-[#050000]/80 border-2 border-red-500/30 backdrop-blur-md shadow-[0_0_30px_rgba(0,0,0,0.8)] font-mono text-center space-y-4 select-none">
      <div className="flex items-center justify-between text-xs border-b border-red-950 pb-2">
        <span className="text-red-400 font-tech font-bold uppercase tracking-widest">DOUBLE ROLL TELEMETRY</span>
        <span className="text-slate-400">INDEPENDENT EVENTS: <strong className="text-white">2 ROLLS</strong></span>
      </div>

      {/* Holographic Rolling Pair of Dice */}
      <div className="flex items-center justify-center gap-6 py-4">
        {/* Die 1 */}
        <motion.div
          animate={{ rotate: [0, 90, 180, 270, 360] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-red-950 via-slate-900 to-red-950 border-2 border-red-400 shadow-[0_0_20px_rgba(255,26,26,0.4)] flex items-center justify-center p-3 relative"
        >
          <div className="text-center">
            <span className="text-[10px] text-red-300 block font-tech">ROLL 1</span>
            <span className="font-code text-2xl font-black text-white">4</span>
            <span className="text-[9px] text-rose-400 block font-bold">EVEN</span>
          </div>
        </motion.div>

        <span className="text-xl font-bold text-red-400">×</span>

        {/* Die 2 */}
        <motion.div
          animate={{ rotate: [360, 270, 180, 90, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-red-950 via-slate-900 to-red-950 border-2 border-red-400 shadow-[0_0_20px_rgba(255,26,26,0.4)] flex items-center justify-center p-3 relative"
        >
          <div className="text-center">
            <span className="text-[10px] text-red-300 block font-tech">ROLL 2</span>
            <span className="font-code text-2xl font-black text-white">6</span>
            <span className="text-[9px] text-rose-400 block font-bold">EVEN</span>
          </div>
        </motion.div>
      </div>

      {/* Mathematical Breakdown Legend */}
      <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/40 text-xs text-red-200 text-center space-y-1">
        <div>EVEN FACES PER DIE = <strong className="text-white">{`{ 2, 4, 6 }`}</strong> (3 out of 6)</div>
        <div className="text-red-300 font-bold">P(EVEN ROLL 1) × P(EVEN ROLL 2) = 1/2 × 1/2 = 1/4</div>
      </div>
    </div>
  );
};
