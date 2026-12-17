import React from 'react';
import { motion } from 'framer-motion';

export const IntersectionVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-3">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span>EVENT INTERSECTION ANALYSIS (P(A ∩ B))</span>
        <span className="text-rose-400">INDEPENDENT EVENTS</span>
      </div>

      <div className="grid grid-cols-2 gap-3 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-3 rounded-lg bg-[#100000] border border-red-500/40 space-y-1"
        >
          <span className="text-[10px] text-slate-400 block font-bold">EVENT A</span>
          <div className="font-code text-base font-bold text-red-300">P(A) = 0.60</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="p-3 rounded-lg bg-[#100000] border border-red-500/40 space-y-1"
        >
          <span className="text-[10px] text-slate-400 block font-bold">EVENT B</span>
          <div className="font-code text-base font-bold text-red-300">P(B) = 0.50</div>
        </motion.div>
      </div>

      <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30 text-center text-[11px] text-red-200 font-code font-bold">
        P(A ∩ B) = P(A) × P(B) = 0.60 × 0.50
      </div>
    </div>
  );
};
