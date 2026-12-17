import React from 'react';

export const DistributionSymmetryVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-3">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span>DISTRIBUTION SHAPE ANALYSIS</span>
        <span className="text-rose-400">CENTER (50, 50, 50)</span>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
        <div className="p-2 rounded bg-[#100000] border border-red-500/30 text-red-300 font-bold">
          MEAN = 50
        </div>
        <div className="p-2 rounded bg-[#100000] border border-red-500/30 text-red-300 font-bold">
          MEDIAN = 50
        </div>
        <div className="p-2 rounded bg-[#100000] border border-red-500/30 text-red-300 font-bold">
          MODE = 50
        </div>
      </div>

      {/* SVG Symmetric Bell Curve SVG Graphic */}
      <div className="h-24 w-full flex items-center justify-center bg-[#100000]/80 rounded-lg p-2 border border-red-950 relative">
        <svg viewBox="0 0 200 60" className="w-full h-full overflow-visible">
          {/* Curve */}
          <path
            d="M 10 55 C 60 55, 70 10, 100 10 C 130 10, 140 55, 190 55"
            fill="none"
            stroke="#FF1A1A"
            strokeWidth="3"
          />
          {/* Center line */}
          <line x1="100" y1="10" x2="100" y2="55" stroke="#FF1A1A" strokeWidth="2" strokeDasharray="3 3" />
        </svg>
      </div>

      <div className="text-[10px] text-slate-400 text-center italic">
        Symmetric curve visual representation. Determine mathematical implication.
      </div>
    </div>
  );
};
