import React from 'react';
import { motion } from 'framer-motion';

export const CoinTreeVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-3">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span>INDEPENDENT EVENT PROBABILITY TREE</span>
        <span className="text-red-300">2 SEQUENTIAL COIN TOSSES</span>
      </div>

      <div className="grid grid-cols-2 gap-3 text-center">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="p-3 rounded-lg bg-[#100000] border border-red-500/40 space-y-1"
        >
          <span className="text-[10px] text-slate-400 block font-bold">TOSS 01</span>
          <div className="font-code text-sm font-bold text-red-300">P(HEADS) = 1/2</div>
          <div className="text-[10px] text-slate-400">P(TAILS) = 1/2</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="p-3 rounded-lg bg-[#100000] border border-red-500/40 space-y-1"
        >
          <span className="text-[10px] text-slate-400 block font-bold">TOSS 02</span>
          <div className="font-code text-sm font-bold text-red-300">P(HEADS) = 1/2</div>
          <div className="text-[10px] text-slate-400">P(TAILS) = 1/2</div>
        </motion.div>
      </div>

      <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30 text-center text-[11px] text-red-200">
        PATH WAY: P(HEADS 1 ∩ HEADS 2) = P(H1) × P(H2) = (1/2) × (1/2) = 1/4
      </div>
    </div>
  );
};
