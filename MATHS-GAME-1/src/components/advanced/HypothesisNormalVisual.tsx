import React from 'react';
import { Activity, ShieldCheck, ArrowRightLeft } from 'lucide-react';

export const HypothesisNormalVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span className="flex items-center gap-1.5">
          <Activity className="w-4 h-4 text-red-400" /> TWO-TAILED Z-TEST CRITICAL REGIONS
        </span>
        <span className="text-red-300">α = 0.05 // Z_CRIT = ±1.96</span>
      </div>

      <div className="p-4 rounded-xl bg-[#0b0621] border border-red-500/30 space-y-4">
        {/* Normal Distribution Curve Graph */}
        <div className="relative h-28 w-full flex items-end justify-between px-4 pb-2 bg-[#050000]/80 rounded-lg border border-red-500/20 overflow-hidden">
          {/* Left Rejection Tail */}
          <div className="w-[15%] h-12 bg-red-950/60 border-r border-red-500/50 flex items-center justify-center text-[10px] text-red-400 font-tech font-bold">
            REJECT (-1.96)
          </div>

          {/* Center Non-Rejection Zone */}
          <div className="w-[70%] h-24 bg-red-950/30 border-x border-red-500/40 relative flex flex-col items-center justify-center">
            <span className="text-[10px] text-slate-400 font-tech uppercase mb-1">
              NON-REJECTION REGION (-1.96 to +1.96)
            </span>
            <div className="px-3 py-1 rounded bg-red-900/60 border border-red-400 text-red-300 font-bold font-tech text-xs shadow-[0_0_15px_rgba(6,182,212,0.4)] animate-pulse">
              CALCULATED Z = -1.50
            </div>
            <div className="text-[10px] text-rose-400 font-tech mt-1 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> INSIDE NON-REJECTION ZONE
            </div>
          </div>

          {/* Right Rejection Tail */}
          <div className="w-[15%] h-12 bg-red-950/60 border-l border-red-500/50 flex items-center justify-center text-[10px] text-red-400 font-tech font-bold">
            REJECT (+1.96)
          </div>
        </div>

        {/* Calculation Summary Bar */}
        <div className="grid grid-cols-2 gap-3 text-center text-xs">
          <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30">
            <div className="text-[10px] text-slate-400 font-tech uppercase">STANDARD ERROR (SE)</div>
            <div className="text-sm font-bold text-white font-tech">120 / √36 = 20</div>
          </div>

          <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30">
            <div className="text-[10px] text-slate-400 font-tech uppercase">Z-SCORE FORMULA</div>
            <div className="text-sm font-bold text-red-300 font-tech">(970 - 1000) / 20 = -1.50</div>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-[#050000] border border-red-500/50 flex items-center justify-between text-xs font-tech">
          <span className="text-slate-300 flex items-center gap-1">
            <ArrowRightLeft className="w-4 h-4 text-red-400" /> DECISION THRESHOLD:
          </span>
          <span className="text-rose-400 font-bold text-sm">
            |-1.50| = 1.50 &lt; 1.96 $\implies$ <strong className="text-white">FAIL TO REJECT H₀</strong>
          </span>
        </div>
      </div>
    </div>
  );
};
