import React from 'react';
import { Cpu, TrendingUp } from 'lucide-react';

export const SamplingDistributionVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono space-y-3">
      <div className="flex items-center justify-between text-xs text-red-400 font-tech font-bold border-b border-red-900/40 pb-2">
        <span className="flex items-center gap-1.5 uppercase">
          <Cpu className="w-4 h-4 text-red-400 animate-pulse" /> CENTRAL LIMIT THEOREM DISTRIBUTION
        </span>
        <span className="text-red-300">n = 36 SAMPLES</span>
      </div>

      {/* Population vs Sampling Parameters Table */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <div className="p-3 rounded-lg bg-[#100000]/90 border border-red-950 space-y-1">
          <div className="text-[10px] font-tech text-slate-400">POPULATION PARAMETERS</div>
          <div className="text-sm font-bold text-white font-tech">MEAN μ = 50</div>
          <div className="text-xs text-red-300 font-mono">STD DEV σ = 12</div>
        </div>

        <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/40 space-y-1 shadow-[0_0_15px_rgba(220,38,38,0.4)]">
          <div className="text-[10px] font-tech text-red-300">SAMPLING DISTRIBUTION (x̄)</div>
          <div className="text-sm font-bold text-white font-tech">MEAN μ_x̄ = 50</div>
          <div className="text-xs text-red-300 font-mono font-bold">SE = 12 / √36 = 2</div>
        </div>
      </div>

      {/* Formula Telemetry Summary */}
      <div className="p-2.5 rounded bg-red-900/30 border border-red-500/40 text-center text-xs font-tech text-red-300 font-bold flex justify-between items-center">
        <span className="flex items-center gap-1">
          <TrendingUp className="w-4 h-4 text-red-400" /> CLT: SE = σ / √n
        </span>
        <span className="text-white font-code text-sm">μ_x̄ = 50, SE = 2</span>
      </div>
    </div>
  );
};
