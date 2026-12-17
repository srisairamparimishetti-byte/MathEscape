import React from 'react';
import { motion } from 'framer-motion';

export const PopulationVarianceVisual: React.FC = () => {
  const points = [
    { x: 2, dev: '-3', sq: 9 },
    { x: 4, dev: '-1', sq: 1 },
    { x: 6, dev: '+1', sq: 1 },
    { x: 8, dev: '+3', sq: 9 },
  ];

  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-3">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span>VARIANCE DEVIATION ANALYSIS</span>
        <span className="text-red-300">MEAN (μ): 5.0</span>
      </div>

      <div className="grid grid-cols-4 gap-2 text-center">
        {points.map((pt, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="p-2.5 rounded-lg bg-[#100000] border border-red-500/30 space-y-1"
          >
            <span className="text-slate-400 text-[10px] block">x_{idx + 1}</span>
            <div className="font-code text-base font-bold text-white">{pt.x}</div>
            <div className="text-[10px] text-red-300">diff: {pt.dev}</div>
            <div className="text-[10px] font-bold text-red-300 border-t border-red-950 pt-1">
              sq: {pt.sq}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30 text-center text-[11px] text-red-200">
        SUM OF SQUARED DEVIATIONS: 9 + 1 + 1 + 9 = 20 // POPULATION N = 4
      </div>
    </div>
  );
};
