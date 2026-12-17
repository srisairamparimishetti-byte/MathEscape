import React from 'react';
import { BarChart2, CheckCircle2, Calculator } from 'lucide-react';

export const DescriptiveDatasetVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span className="flex items-center gap-1.5">
          <BarChart2 className="w-4 h-4 text-red-400" /> DESCRIPTIVE SYSTEM SYNTHESIS
        </span>
        <span className="text-red-300">DATASET N = 6</span>
      </div>

      <div className="p-4 rounded-xl bg-[#0b0621] border border-red-500/30 space-y-4">
        {/* Holographic Dataset Display */}
        <div className="text-center text-[10px] text-slate-400 font-tech uppercase tracking-widest">
          DATASET READINGS
        </div>

        <div className="flex justify-center items-center gap-2">
          {[40, 45, 50, 50, 55, 60].map((val, idx) => {
            const isMiddle = idx === 2 || idx === 3;
            return (
              <div
                key={idx}
                className={`w-11 h-12 rounded-lg border-2 flex items-center justify-center font-tech font-black text-sm transition-all ${
                  isMiddle
                    ? 'border-red-400 bg-red-500/20 text-red-300 shadow-[0_0_15px_rgba(6,182,212,0.4)] scale-105'
                    : 'border-red-500/30 bg-red-950/50 text-white'
                }`}
              >
                {val}
              </div>
            );
          })}
        </div>

        {/* Calculation Synthesis */}
        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/30 space-y-1">
            <div className="text-[10px] text-slate-400 uppercase font-tech">ARITHMETIC MEAN (x̄)</div>
            <div className="text-base font-bold text-white font-tech">300 / 6 = 50</div>
            <div className="text-[10px] text-red-300 font-tech">Sum = 300</div>
          </div>

          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/40 space-y-1 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <div className="text-[10px] text-red-300 uppercase font-tech">MEDIAN (MIDDLE 2)</div>
            <div className="text-base font-bold text-red-300 font-tech">(50 + 50) / 2 = 50</div>
            <div className="text-[10px] text-rose-400 font-tech">Middle Values: 50, 50</div>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-[#050000] border border-red-500/50 flex items-center justify-between text-xs font-tech">
          <span className="text-slate-300 flex items-center gap-1">
            <Calculator className="w-4 h-4 text-red-400" /> SYNTHESIS RESULT:
          </span>
          <span className="text-rose-400 font-bold text-sm flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4 text-red-400" /> Mean = 50, Median = 50
          </span>
        </div>
      </div>
    </div>
  );
};
