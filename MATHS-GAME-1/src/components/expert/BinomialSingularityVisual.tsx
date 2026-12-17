import React from 'react';
import { Cpu } from 'lucide-react';

export const BinomialSingularityVisual: React.FC = () => {
  const trials = [1, 2, 3, 4, 5, 6];

  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono space-y-3">
      <div className="flex items-center justify-between text-xs text-red-400 font-tech font-bold border-b border-red-900/40 pb-2">
        <span className="flex items-center gap-1.5 uppercase">
          <Cpu className="w-4 h-4 text-red-400 animate-pulse" /> BINOMIAL TRIAL SINGULARITY
        </span>
        <span className="text-red-300">P(X = 3) IN 6 TRIALS</span>
      </div>

      {/* 6 Trial Nodes Matrix */}
      <div className="grid grid-cols-6 gap-2 pt-1 text-center font-tech">
        {trials.map((t) => (
          <div
            key={t}
            className={`p-2 rounded-lg border space-y-1 transition-all ${
              t <= 3
                ? 'bg-red-950/60 border-red-400 text-white shadow-[0_0_10px_rgba(220,38,38,0.4)]'
                : 'bg-[#100000] border-red-950 text-slate-400'
            }`}
          >
            <div className="text-[9px] text-slate-400">TRIAL 0{t}</div>
            <div className="text-xs font-bold">{t <= 3 ? 'SUCCESS' : 'FAILURE'}</div>
            <div className="text-[9px] text-red-300 font-mono">{t <= 3 ? 'p = 0.4' : 'q = 0.6'}</div>
          </div>
        ))}
      </div>

      {/* Formula Telemetry Summary */}
      <div className="grid grid-cols-3 gap-2 text-center text-[11px] pt-1">
        <div className="p-2 rounded bg-[#100000] border border-red-950">
          <span className="text-slate-400 text-[10px] block">C(6, 3) COMBINATIONS</span>
          <strong className="text-white font-tech">20 WAYS</strong>
        </div>
        <div className="p-2 rounded bg-[#100000] border border-red-950">
          <span className="text-slate-400 text-[10px] block">(0.4)³ × (0.6)³</span>
          <strong className="text-red-300 font-tech">0.013824</strong>
        </div>
        <div className="p-2 rounded bg-[#100000] border border-red-950">
          <span className="text-slate-400 text-[10px] block">20 × 0.013824</span>
          <strong className="text-red-300 font-tech">27.648%</strong>
        </div>
      </div>
    </div>
  );
};
