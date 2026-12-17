import React from 'react';
import { Layers, Activity } from 'lucide-react';

export const ConfidenceIntervalCoreVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono space-y-3">
      <div className="flex items-center justify-between text-xs text-red-400 font-tech font-bold border-b border-red-900/40 pb-2">
        <span className="flex items-center gap-1.5 uppercase">
          <Layers className="w-4 h-4 text-red-400 animate-pulse" /> 95% CONFIDENCE INTERVAL CORE
        </span>
        <span className="text-red-300">z* = 1.96, SE = 3</span>
      </div>

      {/* Interval Bar Visualizer */}
      <div className="p-3 rounded-lg bg-[#100000]/90 border border-red-950 space-y-3">
        <div className="flex justify-between items-center text-xs font-tech">
          <span className="text-slate-400">SAMPLE MEAN (x̄): <strong className="text-white">72</strong></span>
          <span className="text-red-400">MARGIN OF ERROR: <strong className="text-white">±5.88</strong></span>
        </div>

        {/* Visual Expanding Interval Bar */}
        <div className="relative w-full h-8 bg-[#050000] rounded-lg border border-red-500/40 p-1 flex items-center justify-center">
          <div className="absolute left-[15%] right-[15%] h-full bg-red-950/80 border-y-2 border-red-400/80 rounded flex items-center justify-center shadow-[0_0_15px_rgba(255,26,26,0.4)]">
            <span className="text-red-300 font-bold font-code text-xs">95% CONFIDENCE BOUNDS</span>
          </div>
        </div>

        <div className="flex justify-between text-xs font-code font-bold">
          <span className="text-red-300">LOWER: 66.12</span>
          <span className="text-white">μ = 72</span>
          <span className="text-red-300">UPPER: 77.88</span>
        </div>
      </div>

      {/* Summary Telemetry */}
      <div className="p-2.5 rounded bg-red-900/30 border border-red-500/40 text-center text-xs font-tech text-red-300 font-bold flex justify-between items-center">
        <span className="flex items-center gap-1">
          <Activity className="w-4 h-4 text-red-400" /> FORMULA: 72 ± 1.96(3)
        </span>
        <span className="text-white font-code text-sm">66.12 ≤ μ ≤ 77.88</span>
      </div>
    </div>
  );
};
