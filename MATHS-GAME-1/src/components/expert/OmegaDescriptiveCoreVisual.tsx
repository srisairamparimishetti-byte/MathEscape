import React from 'react';
import { Table, CheckCircle2 } from 'lucide-react';

export const OmegaDescriptiveCoreVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/40 text-center font-mono space-y-4 shadow-[0_0_30px_rgba(220,38,38,0.2)]">
      <div className="flex items-center justify-between border-b border-red-500/30 pb-2 text-xs">
        <span className="text-red-400 font-tech font-bold flex items-center gap-1.5 uppercase">
          <Table className="w-4 h-4 text-red-400 animate-pulse" />
          HOLOGRAPHIC STATISTICAL ANALYSIS TABLE
        </span>
        <span className="text-rose-400 text-[10px] font-mono">QUALITY CONTROL TELEMETRY</span>
      </div>

      {/* Dataset Grid */}
      <div className="space-y-1.5">
        <div className="text-[10px] text-slate-400 uppercase tracking-widest">MEASUREMENT DATASET (N = 6)</div>
        <div className="grid grid-cols-6 gap-1.5 max-w-sm mx-auto">
          {[40, 45, 50, 50, 55, 60].map((val, idx) => (
            <div
              key={idx}
              className={`p-2 rounded border text-xs font-bold font-code ${
                val === 50
                  ? 'border-red-400 bg-red-950/60 text-red-200 shadow-[0_0_10px_rgba(220,38,38,0.5)]'
                  : 'border-red-950 bg-[#100000]/60 text-slate-300'
              }`}
            >
              {val}
            </div>
          ))}
        </div>
      </div>

      {/* Calculated Telemetry Metrics */}
      <div className="grid grid-cols-3 gap-2 font-tech text-xs">
        <div className="p-2.5 rounded bg-[#100000]/90 border border-red-500/30">
          <span className="text-[10px] text-slate-400 block uppercase">MEAN (x̄)</span>
          <span className="text-white font-bold text-sm">300 / 6 = 50</span>
        </div>
        <div className="p-2.5 rounded bg-[#100000]/90 border border-red-500/30">
          <span className="text-[10px] text-slate-400 block uppercase">MEDIAN</span>
          <span className="text-white font-bold text-sm">(50 + 50)/2 = 50</span>
        </div>
        <div className="p-2.5 rounded bg-red-950/80 border border-red-500/50">
          <span className="text-[10px] text-red-300 block uppercase">HYPOTHESIS TEST</span>
          <span className="text-rose-400 font-bold text-xs">p=0.012 &lt; α=0.05</span>
        </div>
      </div>

      <div className="p-2 rounded bg-red-950/40 border border-red-500/30 flex items-center justify-center gap-2 text-xs text-red-300 font-tech uppercase">
        <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
        <span>DECISION ENGINE: REJECT H₀ (STATISTICALLY SIGNIFICANT)</span>
      </div>
    </div>
  );
};
