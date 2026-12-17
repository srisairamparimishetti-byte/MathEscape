import React from 'react';
import { GitBranch, ShieldAlert } from 'lucide-react';

export const PValueDecisionVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span className="flex items-center gap-1.5">
          <GitBranch className="w-4 h-4 text-red-400" /> P-VALUE SIGNIFICANCE COMPARATOR
        </span>
        <span className="text-red-300">THRESHOLD α = 0.05</span>
      </div>

      <div className="p-4 rounded-xl bg-[#0b0621] border border-red-500/30 space-y-4">
        {/* Comparison Boxes */}
        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/40 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <div className="text-[10px] text-red-300 uppercase font-tech">OBSERVED P-VALUE</div>
            <div className="text-xl font-black text-red-300 font-tech">0.012</div>
          </div>

          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/30">
            <div className="text-[10px] text-slate-400 uppercase font-tech">SIGNIFICANCE LEVEL (α)</div>
            <div className="text-xl font-black text-white font-tech">0.050</div>
          </div>
        </div>

        {/* Inequality Test & Decision Line */}
        <div className="p-3 rounded-lg bg-[#050000] border border-red-500/50 space-y-2">
          <div className="flex justify-between items-center text-xs font-tech">
            <span className="text-slate-300">SIGNIFICANCE THRESHOLD COMPARISON:</span>
            <span className="text-red-300 font-bold">0.012 &lt; 0.050</span>
          </div>

          <div className="p-2.5 rounded bg-red-900/50 border border-red-400 flex items-center justify-between text-xs font-tech">
            <span className="text-red-300 flex items-center gap-1 font-bold">
              <ShieldAlert className="w-4 h-4 text-rose-400" /> HYPOTHESIS DECISION:
            </span>
            <span className="text-rose-400 font-black text-sm">
              REJECT H₀ <span className="text-slate-300 text-xs font-normal">(p &lt; α)</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
