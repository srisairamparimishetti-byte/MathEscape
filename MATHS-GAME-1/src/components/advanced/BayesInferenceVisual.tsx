import React from 'react';
import { Network } from 'lucide-react';

export const BayesInferenceVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span className="flex items-center gap-1.5"><Network className="w-4 h-4 text-red-400" /> BAYES INFERENCE PROBABILITY TREE</span>
        <span className="text-red-300">N = 1,000 PEOPLE</span>
      </div>

      <div className="p-4 rounded-xl bg-[#0b0621] border border-red-500/30 space-y-3">
        <div className="grid grid-cols-2 gap-3 text-center text-[11px]">
          <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30">
            <div className="text-slate-400">DISEASE (1%)</div>
            <div className="text-base font-bold text-white font-tech">10 PEOPLE</div>
            <div className="text-[10px] text-rose-400 mt-1">True (+) : 9</div>
          </div>

          <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30">
            <div className="text-slate-400">NO DISEASE (99%)</div>
            <div className="text-base font-bold text-slate-300 font-tech">990 PEOPLE</div>
            <div className="text-[10px] text-red-400 mt-1">False (+) : 49.5</div>
          </div>
        </div>

        {/* Calculation Summary Bar */}
        <div className="p-3 rounded-lg bg-[#050000] border border-red-500/40 flex items-center justify-between font-tech text-xs">
          <span className="text-slate-300">TOTAL POSITIVE TESTS: ~58.5</span>
          <span className="text-red-300 font-bold">P(D|+) = 9 / 58.5 ≈ 15.4%</span>
        </div>
      </div>
    </div>
  );
};
