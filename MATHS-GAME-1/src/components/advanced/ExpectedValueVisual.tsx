import React from 'react';
import { Target } from 'lucide-react';

export const ExpectedValueVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span className="flex items-center gap-1.5"><Target className="w-4 h-4 text-fuchsia-400" /> DECISION MODEL EXPECTED VALUE</span>
        <span className="text-red-300">E(X) = Σ [ x_i · P(x_i) ]</span>
      </div>

      <div className="p-4 rounded-xl bg-[#0b0621] border border-red-500/30 space-y-3">
        <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
          <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30">
            <div className="text-rose-400 font-bold">OUTCOME A</div>
            <div className="text-white font-tech font-bold">+₹100 (20%)</div>
            <div className="text-[10px] text-slate-400 mt-1">= +₹20</div>
          </div>

          <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30">
            <div className="text-red-400 font-bold">OUTCOME B</div>
            <div className="text-white font-tech font-bold">+₹40 (50%)</div>
            <div className="text-[10px] text-slate-400 mt-1">= +₹20</div>
          </div>

          <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30">
            <div className="text-red-400 font-bold">OUTCOME C</div>
            <div className="text-white font-tech font-bold">-₹20 (30%)</div>
            <div className="text-[10px] text-slate-400 mt-1">= -₹6</div>
          </div>
        </div>

        {/* Calculation Result */}
        <div className="p-3 rounded-lg bg-[#050000] border border-red-500/40 flex items-center justify-between font-tech text-xs">
          <span className="text-slate-300">CALCULATION: 20 + 20 - 6</span>
          <span className="text-fuchsia-300 font-bold text-base px-3 py-1 bg-red-950 rounded border border-fuchsia-400">
            EXPECTED VALUE = ₹34
          </span>
        </div>
      </div>
    </div>
  );
};
