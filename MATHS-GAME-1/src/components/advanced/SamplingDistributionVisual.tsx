import React from 'react';
import { GitCommit, ArrowDown, Cpu } from 'lucide-react';

export const SamplingDistributionVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span className="flex items-center gap-1.5">
          <GitCommit className="w-4 h-4 text-red-400" /> CENTRAL LIMIT THEOREM (CLT) TRANSFORMER
        </span>
        <span className="text-red-300">SAMPLE SIZE n = 36</span>
      </div>

      <div className="p-4 rounded-xl bg-[#0b0621] border border-red-500/30 space-y-4">
        {/* Step 1: Population Parameters */}
        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/30">
            <div className="text-[10px] text-slate-400 uppercase font-tech">POPULATION MEAN (μ)</div>
            <div className="text-lg font-black text-white font-tech">50</div>
          </div>

          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/30">
            <div className="text-[10px] text-slate-400 uppercase font-tech">POPULATION STD DEV (σ)</div>
            <div className="text-lg font-black text-slate-200 font-tech">12</div>
          </div>
        </div>

        {/* Transformation Down Arrow */}
        <div className="flex justify-center">
          <ArrowDown className="w-4 h-4 text-red-400 animate-bounce" />
        </div>

        {/* Step 2: Sampling Distribution Parameters */}
        <div className="p-4 rounded-lg bg-[#050000] border border-red-500/50 space-y-3">
          <div className="text-center text-[11px] text-red-300 font-tech font-bold uppercase tracking-widest flex items-center justify-center gap-1.5">
            <Cpu className="w-4 h-4 text-red-400" /> SAMPLING DISTRIBUTION OF SAMPLE MEAN (x̄)
          </div>

          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="p-2.5 rounded bg-red-900/50 border border-red-400">
              <div className="text-[10px] text-red-300 font-tech">MEAN (μ_x̄)</div>
              <div className="text-base font-black text-white font-tech">μ_x̄ = μ = 50</div>
            </div>

            <div className="p-2.5 rounded bg-red-950/60 border border-red-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
              <div className="text-[10px] text-red-300 font-tech">STANDARD ERROR (SE)</div>
              <div className="text-base font-black text-red-300 font-tech">12 / √36 = 2</div>
            </div>
          </div>

          <div className="p-2.5 rounded bg-red-950/60 border border-red-500/30 text-center text-xs font-tech text-slate-200">
            CLT TRANSFORMATION COMPLETE: <strong className="text-red-300">Mean = 50, SE = 2</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
