import React from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';

export const RiskDistributionVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span className="flex items-center gap-1.5">
          <BarChart3 className="w-4 h-4 text-red-400" /> RISK DISTRIBUTION CORE — E(X)
        </span>
        <span className="text-red-300">DISCRETE VARIABLE X</span>
      </div>

      <div className="p-4 rounded-xl bg-[#0b0621] border border-red-500/30 space-y-4">
        {/* Probability Bars */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/30 space-y-1">
            <div className="text-[10px] text-slate-400 font-tech uppercase">OUTCOME X = 0</div>
            <div className="text-base font-bold text-white font-tech">P = 0.2 (20%)</div>
            <div className="w-full bg-[#100000] rounded-full h-2 overflow-hidden">
              <div className="bg-red-500 h-full w-[20%]" />
            </div>
            <div className="text-[10px] text-red-300 mt-1 font-tech">0 × 0.2 = 0.0</div>
          </div>

          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/30 space-y-1">
            <div className="text-[10px] text-slate-400 font-tech uppercase">OUTCOME X = 1</div>
            <div className="text-base font-bold text-red-300 font-tech">P = 0.5 (50%)</div>
            <div className="w-full bg-[#100000] rounded-full h-2 overflow-hidden">
              <div className="bg-red-400 h-full w-[50%]" />
            </div>
            <div className="text-[10px] text-red-300 mt-1 font-tech">1 × 0.5 = 0.5</div>
          </div>

          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/30 space-y-1">
            <div className="text-[10px] text-slate-400 font-tech uppercase">OUTCOME X = 2</div>
            <div className="text-base font-bold text-rose-400 font-tech">P = 0.3 (30%)</div>
            <div className="w-full bg-[#100000] rounded-full h-2 overflow-hidden">
              <div className="bg-red-400 h-full w-[30%]" />
            </div>
            <div className="text-[10px] text-rose-400 mt-1 font-tech">2 × 0.3 = 0.6</div>
          </div>
        </div>

        {/* Expected Value Summation */}
        <div className="p-3 rounded-lg bg-[#050000] border border-red-500/50 space-y-2">
          <div className="flex justify-between items-center text-xs font-tech">
            <span className="text-slate-300">WEIGHTED CONTRIBUTION SUM:</span>
            <span className="text-red-300 font-bold">0.0 + 0.5 + 0.6</span>
          </div>

          <div className="p-2.5 rounded bg-red-900/50 border border-red-400/60 flex items-center justify-between text-xs">
            <span className="text-red-300 flex items-center gap-1 font-bold">
              <TrendingUp className="w-4 h-4 text-rose-400" /> EXPECTED VALUE E(X):
            </span>
            <span className="font-tech font-black text-base text-white shadow-sm">
              E(X) = <strong className="text-red-300 text-lg">1.1</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
