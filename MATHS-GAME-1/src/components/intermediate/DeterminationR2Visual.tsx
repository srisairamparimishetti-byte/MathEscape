import React from 'react';
import { PieChart, Zap } from 'lucide-react';

export const DeterminationR2Visual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span className="flex items-center gap-1.5"><PieChart className="w-4 h-4 text-red-400" /> MODEL EXPLANATION CORE (R²)</span>
        <span className="text-red-300 font-black">r = 0.80</span>
      </div>

      <div className="p-4 rounded-xl bg-[#090622] border border-red-500/30 flex flex-col items-center justify-between space-y-4">
        <div className="flex items-center justify-center gap-4 text-sm font-tech">
          <div className="px-3 py-1.5 rounded bg-red-950 border border-red-500/40 text-slate-300">
            r = 0.80
          </div>
          <Zap className="w-4 h-4 text-red-400 animate-bounce" />
          <div className="px-3 py-1.5 rounded bg-red-950 border border-red-500/40 text-red-300 font-bold">
            R² = (0.80)² = 0.64
          </div>
          <Zap className="w-4 h-4 text-red-400 animate-bounce" />
          <div className="px-4 py-1.5 rounded bg-red-900 border border-red-400 text-white font-black text-lg shadow-[0_0_15px_rgba(255,26,26,0.6)]">
            64%
          </div>
        </div>

        {/* Progress Bar Visualizer */}
        <div className="w-full space-y-1.5">
          <div className="flex justify-between text-[11px] text-slate-400">
            <span>EXPLAINED VARIATION: 64%</span>
            <span className="text-red-300 font-bold">UNEXPLAINED VARIATION: 36%</span>
          </div>

          <div className="w-full h-4 bg-[#050000] rounded-full border border-red-500/40 overflow-hidden flex">
            <div
              className="h-full bg-gradient-to-r from-red-600 via-purple-400 to-red-400 transition-all duration-1000 shadow-[0_0_12px_rgba(168,85,247,0.8)]"
              style={{ width: '64%' }}
            />
            <div className="h-full bg-[#100000]" style={{ width: '36%' }} />
          </div>
        </div>

        <p className="text-[11px] text-slate-400 leading-relaxed text-center">
          R² = 0.64 indicates that 64% of the total variance in the dependent variable is explained by the regression model.
        </p>
      </div>
    </div>
  );
};
