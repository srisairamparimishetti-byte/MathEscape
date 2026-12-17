import React from 'react';
import { TrendingUp } from 'lucide-react';

export const OmegaRegressionCoreVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/40 text-center font-mono space-y-4 shadow-[0_0_30px_rgba(220,38,38,0.2)]">
      <div className="flex items-center justify-between border-b border-red-500/30 pb-2 text-xs">
        <span className="text-red-400 font-tech font-bold flex items-center gap-1.5 uppercase">
          <TrendingUp className="w-4 h-4 text-red-400 animate-pulse" />
          HOLOGRAPHIC REGRESSION MODEL INTERFACE
        </span>
        <span className="text-red-300 text-[10px] font-mono">MODEL: y = 3x + 4</span>
      </div>

      {/* SVG Coordinate Plane */}
      <div className="relative mx-auto max-w-sm h-36 bg-[#100000]/80 rounded-lg border border-red-500/30 overflow-hidden flex items-center justify-center p-2">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 240 100">
          {/* Grid lines */}
          <line x1="0" y1="20" x2="240" y2="20" stroke="rgba(239, 68, 68, 0.15)" strokeWidth="1" />
          <line x1="0" y1="50" x2="240" y2="50" stroke="rgba(239, 68, 68, 0.15)" strokeWidth="1" />
          <line x1="0" y1="80" x2="240" y2="80" stroke="rgba(239, 68, 68, 0.15)" strokeWidth="1" />
          <line x1="60" y1="0" x2="60" y2="100" stroke="rgba(239, 68, 68, 0.15)" strokeWidth="1" />
          <line x1="120" y1="0" x2="120" y2="100" stroke="rgba(239, 68, 68, 0.15)" strokeWidth="1" />
          <line x1="180" y1="0" x2="180" y2="100" stroke="rgba(239, 68, 68, 0.15)" strokeWidth="1" />

          {/* Linear Regression Line */}
          <line x1="20" y1="85" x2="210" y2="15" stroke="#06b6d4" strokeWidth="3" strokeDasharray="4 2" />

          {/* Highlighted Point (x=8, y=28) */}
          <circle cx="160" cy="30" r="7" fill="#ef4444" className="animate-pulse" />
          <circle cx="160" cy="30" r="12" fill="none" stroke="#ef4444" strokeWidth="1.5" className="animate-ping" />

          {/* Point Label */}
          <text x="160" y="15" fill="#ffffff" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
            (x=8, y=28)
          </text>
        </svg>
      </div>

      {/* Regression Evaluation Card */}
      <div className="grid grid-cols-2 gap-2 text-xs font-tech">
        <div className="p-2.5 rounded bg-[#100000] border border-red-950">
          <span className="text-[10px] text-slate-400 block uppercase">PREDICTOR (x)</span>
          <span className="text-red-300 font-bold text-sm">8</span>
        </div>
        <div className="p-2.5 rounded bg-red-950/80 border border-red-500/50">
          <span className="text-[10px] text-red-300 block uppercase">PREDICTED VALUE (y)</span>
          <span className="text-rose-400 font-bold text-sm">3(8) + 4 = 28</span>
        </div>
      </div>
    </div>
  );
};
