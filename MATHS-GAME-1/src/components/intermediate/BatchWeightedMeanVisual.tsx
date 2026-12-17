import React from 'react';
import { motion } from 'framer-motion';

export const BatchWeightedMeanVisual: React.FC = () => {
  const batches = [
    { label: 'BATCH A', weight: '10g', count: 'n = 2', total: '20g', color: 'border-red-400 text-red-300' },
    { label: 'BATCH B', weight: '20g', count: 'n = 3', total: '60g', color: 'border-red-400 text-red-300' },
    { label: 'BATCH C', weight: '30g', count: 'n = 5', total: '150g', color: 'border-red-400 text-red-300' },
  ];

  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-3">
      <span className="text-[11px] font-tech font-bold text-red-400 block tracking-widest uppercase">
        HOLOGRAPHIC PRODUCTION BATCH ANALYZER
      </span>

      <div className="grid grid-cols-3 gap-3">
        {batches.map((b, idx) => (
          <motion.div
            key={b.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`p-3 rounded-lg bg-[#100000] border ${b.color} text-center space-y-1 shadow-[0_0_15px_rgba(255,26,26,0.15)]`}
          >
            <span className="text-[10px] text-slate-400 block font-bold">{b.label}</span>
            <div className="font-code text-sm font-bold">{b.weight}</div>
            <div className="text-[10px] text-slate-400">{b.count}</div>
            <div className="text-[10px] font-bold text-red-300 border-t border-red-950 pt-1 mt-1">
              {b.total}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-2 rounded bg-red-950/40 border border-red-500/30 text-center text-[11px] text-red-300">
        TOTAL WEIGHT: (20 + 60 + 150) = 230g // TOTAL COMPONENTS: (2 + 3 + 5) = 10
      </div>
    </div>
  );
};
