import React from 'react';
import { Sliders } from 'lucide-react';

export const ConfidenceIntervalVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span>CONFIDENCE INTERVAL MATRIX (95%)</span>
        <span className="text-red-300">z = 1.96</span>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
        <div className="p-2.5 rounded bg-red-950/50 border border-red-500/30">
          <div className="text-slate-400">SAMPLE MEAN (x̄)</div>
          <div className="text-lg font-bold text-white font-tech">50</div>
        </div>

        <div className="p-2.5 rounded bg-red-950/50 border border-red-500/30">
          <div className="text-slate-400">STANDARD ERROR (SE)</div>
          <div className="text-lg font-bold text-red-300 font-tech">2</div>
        </div>

        <div className="p-2.5 rounded bg-red-950/50 border border-red-500/30">
          <div className="text-slate-400">MARGIN OF ERROR (E)</div>
          <div className="text-lg font-bold text-red-300 font-tech">1.96 × SE</div>
        </div>
      </div>

      {/* Interactive Confidence Range Graph */}
      <div className="p-4 rounded-xl bg-[#100000]/80 border border-red-500/30 relative flex flex-col items-center gap-3 overflow-hidden">
        <div className="flex justify-between w-full text-[11px] text-slate-400 font-tech">
          <span>LOWER BOUND: x̄ - (z · SE)</span>
          <span className="text-red-300 flex items-center gap-1"><Sliders className="w-3 h-3" /> CENTER: 50</span>
          <span>UPPER BOUND: x̄ + (z · SE)</span>
        </div>

        {/* Graphical Bar */}
        <div className="relative w-full h-8 bg-[#050000] rounded-full border border-red-500/40 flex items-center px-4">
          <div className="absolute left-[15%] right-[15%] h-3 bg-gradient-to-r from-red-500/40 via-red-400 to-red-500/40 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.5)] border border-red-300/50" />
          <div className="absolute left-[15%] w-3 h-3 rounded-full bg-red-300 shadow-[0_0_8px_#22d3ee] -ml-1.5" />
          <div className="absolute left-[50%] w-4 h-4 rounded-full bg-white shadow-[0_0_12px_#ffffff] -ml-2" />
          <div className="absolute right-[15%] w-3 h-3 rounded-full bg-red-300 shadow-[0_0_8px_#22d3ee] -mr-1.5" />
        </div>

        <div className="flex justify-between w-full text-xs font-tech font-bold">
          <span className="text-red-300">46.08</span>
          <span className="text-white">x̄ = 50</span>
          <span className="text-red-300">53.92</span>
        </div>
      </div>
    </div>
  );
};
