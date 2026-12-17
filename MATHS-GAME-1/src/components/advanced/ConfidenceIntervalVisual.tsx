import React from 'react';
import { Target, CheckCircle2 } from 'lucide-react';

export const ConfidenceIntervalVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span className="flex items-center gap-1.5">
          <Target className="w-4 h-4 text-red-400" /> HOLOGRAPHIC CONFIDENCE INTERVAL ESTIMATOR
        </span>
        <span className="text-red-300">95% CONFIDENCE // z* = 1.96</span>
      </div>

      <div className="p-4 rounded-xl bg-[#0b0621] border border-red-500/30 space-y-4">
        {/* Point Estimate & Margin of Error Cards */}
        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/30">
            <div className="text-[10px] text-slate-400 uppercase font-tech">POINT ESTIMATE (x̄)</div>
            <div className="text-xl font-black text-white font-tech">72.00</div>
          </div>

          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/40 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <div className="text-[10px] text-red-300 uppercase font-tech">MARGIN OF ERROR (z* · SE)</div>
            <div className="text-xl font-black text-red-300 font-tech">± 5.88</div>
            <div className="text-[10px] text-slate-400 mt-0.5">1.96 × 3 = 5.88</div>
          </div>
        </div>

        {/* Interval Graphic Line */}
        <div className="p-4 rounded-lg bg-[#050000] border border-red-500/40 space-y-3">
          <div className="text-center text-[11px] text-slate-400 font-tech uppercase tracking-widest">
            95% CONFIDENCE INTERVAL BOUNDARIES
          </div>

          <div className="relative flex items-center justify-between px-6 py-3 bg-red-950/40 rounded border border-red-500/30 font-tech font-bold">
            {/* Lower Limit */}
            <div className="flex flex-col items-center">
              <span className="text-xs text-red-400">LOWER LIMIT</span>
              <span className="text-base text-white font-black">66.12</span>
            </div>

            {/* Connecting Bar */}
            <div className="flex-1 mx-4 h-1.5 bg-gradient-to-r from-red-400 via-red-400 to-red-400 rounded-full relative shadow-[0_0_10px_rgba(6,182,212,0.6)]">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-red-400 shadow-[0_0_12px_rgba(255,255,255,0.9)] animate-pulse" />
            </div>

            {/* Upper Limit */}
            <div className="flex flex-col items-center">
              <span className="text-xs text-red-400">UPPER LIMIT</span>
              <span className="text-base text-white font-black">77.88</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-tech pt-1">
            <span className="text-slate-300 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-rose-400" /> INTERVAL ESTIMATE RESULT:
            </span>
            <span className="text-red-300 font-bold text-sm">
              (72 - 5.88, 72 + 5.88) = <strong className="text-white text-base">(66.12, 77.88)</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
