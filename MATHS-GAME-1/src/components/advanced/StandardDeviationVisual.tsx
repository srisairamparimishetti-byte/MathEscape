import React from 'react';
import { Activity } from 'lucide-react';

export const StandardDeviationVisual: React.FC = () => {
  const data = [2, 4, 4, 4, 5, 5, 7, 9];

  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span className="flex items-center gap-1.5"><Activity className="w-4 h-4 text-red-400" /> VARIABILITY DETECTION MATRIX</span>
        <span className="text-red-300">N = 8 OBSERVATIONS</span>
      </div>

      <div className="p-4 rounded-xl bg-[#0b0621] border border-red-500/30 space-y-3">
        <div className="flex justify-between items-center text-[11px]">
          <span className="text-slate-400">DATASET: [2, 4, 4, 4, 5, 5, 7, 9]</span>
          <span className="text-red-300 font-bold font-tech">MEAN (μ) = 5</span>
        </div>

        {/* Visual Dots along number axis */}
        <div className="relative w-full h-12 bg-[#050000] rounded-lg border border-red-500/30 flex items-center px-4">
          <div className="absolute left-[10%] right-[10%] h-0.5 bg-[#1a0000]" />
          <div className="absolute left-[50%] h-full w-0.5 bg-red-400/80 shadow-[0_0_8px_#a855f7]" />

          {data.map((val, idx) => {
            // map val 2..9 to percentage 10%..90%
            const pct = 10 + ((val - 2) / 7) * 80;
            return (
              <div
                key={idx}
                className="absolute w-3 h-3 rounded-full bg-red-400 border border-white shadow-[0_0_8px_#a855f7] -ml-1.5 animate-pulse"
                style={{ left: `${pct}%` }}
                title={`x = ${val}`}
              />
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-tech pt-1">
          <div className="p-2 rounded bg-red-950/40 border border-red-500/30">
            <div className="text-slate-400">Σ(x - μ)²</div>
            <div className="text-base font-bold text-white">32</div>
          </div>
          <div className="p-2 rounded bg-red-950/40 border border-red-500/30">
            <div className="text-slate-400">VARIANCE (σ²)</div>
            <div className="text-base font-bold text-red-300">4</div>
          </div>
          <div className="p-2 rounded bg-red-950/40 border border-red-500/30">
            <div className="text-slate-400">STD DEV (σ)</div>
            <div className="text-base font-bold text-fuchsia-300">2</div>
          </div>
        </div>
      </div>
    </div>
  );
};
