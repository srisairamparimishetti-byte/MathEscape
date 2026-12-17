import React from 'react';
import { Zap, CheckCircle2 } from 'lucide-react';

export const FinalHypothesisEngineVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/40 text-center font-mono space-y-4 shadow-[0_0_30px_rgba(220,38,38,0.25)]">
      <div className="flex items-center justify-between border-b border-red-500/30 pb-2 text-xs">
        <span className="text-red-400 font-tech font-bold flex items-center gap-1.5 uppercase">
          <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
          FINAL HYPOTHESIS DECISION ENGINE
        </span>
        <span className="text-amber-300 text-[10px] font-mono">SIGNIFICANCE THRESHOLD: α = 0.05</span>
      </div>

      {/* Threshold Comparison Bar */}
      <div className="space-y-2 max-w-sm mx-auto">
        <div className="flex justify-between text-[11px] font-tech font-bold">
          <span className="text-rose-400">p-value = 0.012</span>
          <span className="text-red-400">α = 0.050</span>
        </div>

        <div className="relative w-full h-5 rounded-full bg-[#100000] border border-red-500/40 overflow-hidden">
          {/* Significance Threshold marker */}
          <div className="absolute left-[50%] top-0 bottom-0 w-0.5 bg-red-500 z-10 animate-pulse" />

          {/* p-value fill bar */}
          <div className="h-full bg-gradient-to-r from-red-500 to-rose-400 w-[24%] transition-all duration-1000 shadow-[0_0_15px_rgba(16,185,129,0.8)]" />
        </div>

        <div className="text-[10px] text-slate-400 font-tech uppercase flex justify-between">
          <span>STATISTICALLY SIGNIFICANT REGION</span>
          <span>CRITICAL THRESHOLD</span>
        </div>
      </div>

      {/* Decision Output Card */}
      <div className="p-3 rounded-xl bg-red-950/70 border border-red-500/50 flex flex-col items-center justify-center space-y-1">
        <span className="text-[10px] text-red-300 font-tech uppercase tracking-widest">
          STATISTICAL INFERENCE VERDICT
        </span>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-rose-400 shrink-0" />
          <strong className="text-white font-tech text-base md:text-lg tracking-wider">
            p (0.012) &lt; α (0.05) ➔ REJECT H₀
          </strong>
        </div>
      </div>
    </div>
  );
};
