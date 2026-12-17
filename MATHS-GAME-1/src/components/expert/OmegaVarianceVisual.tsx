import React from 'react';
import { Activity } from 'lucide-react';

export const OmegaVarianceVisual: React.FC = () => {
  const dataset = [4, 8, 10, 14, 14];
  const mean = 10;

  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono space-y-3">
      <div className="flex items-center justify-between text-xs text-red-400 font-tech font-bold border-b border-red-900/40 pb-2">
        <span className="flex items-center gap-1.5 uppercase">
          <Activity className="w-4 h-4 text-red-400 animate-pulse" /> POPULATION DATASET ARRAY
        </span>
        <span className="text-slate-400">N = 5</span>
      </div>

      {/* Dataset Nodes Bar Visualization */}
      <div className="grid grid-cols-5 gap-2 pt-1">
        {dataset.map((val, idx) => {
          const deviation = val - mean;
          const squaredDev = Math.pow(deviation, 2);
          return (
            <div
              key={idx}
              className="p-2.5 rounded-lg bg-red-950/40 border border-red-500/40 text-center space-y-1 hover:border-red-400 transition-all"
            >
              <div className="text-[10px] text-slate-400 font-tech">x_{idx + 1}</div>
              <div className="text-lg font-black text-white font-tech">{val}</div>
              <div className="text-[9px] text-red-300 font-mono">
                {deviation >= 0 ? `+${deviation}` : deviation}
              </div>
              <div className="text-[9px] text-red-300 font-code font-bold border-t border-red-950 pt-0.5">
                {squaredDev}
              </div>
            </div>
          );
        })}
      </div>

      {/* Equations Summary Telemetry */}
      <div className="grid grid-cols-3 gap-2 text-center text-[11px] pt-1">
        <div className="p-2 rounded bg-[#100000] border border-red-950">
          <span className="text-slate-400 text-[10px] block">MEAN (μ)</span>
          <strong className="text-white font-tech">10.0</strong>
        </div>
        <div className="p-2 rounded bg-[#100000] border border-red-950">
          <span className="text-slate-400 text-[10px] block">Σ(x - μ)²</span>
          <strong className="text-red-300 font-tech">72.0</strong>
        </div>
        <div className="p-2 rounded bg-[#100000] border border-red-950">
          <span className="text-slate-400 text-[10px] block">VARIANCE FORMULA</span>
          <strong className="text-red-300 font-tech">72 / 5</strong>
        </div>
      </div>
    </div>
  );
};
