import React from 'react';
import { Activity, CheckCircle2 } from 'lucide-react';

export const NullHypothesisVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono space-y-3">
      <div className="flex items-center justify-between text-xs text-red-400 font-tech font-bold border-b border-red-900/40 pb-2">
        <span className="flex items-center gap-1.5 uppercase">
          <Activity className="w-4 h-4 text-red-400 animate-pulse" /> TWO-TAILED Z-TEST DISTRIBUTION MATRIX
        </span>
        <span className="text-red-300">α = 0.05 (Z_crit = ±1.96)</span>
      </div>

      {/* SVG Normal Distribution Curve with Rejection Regions */}
      <div className="relative w-full h-32 bg-[#100000]/90 rounded-lg border border-red-950 p-2 overflow-hidden flex flex-col items-center justify-center">
        <svg viewBox="0 0 400 100" className="w-full h-full text-red-500">
          {/* Rejection Tails */}
          <path d="M 0 90 Q 50 90 70 80 L 70 90 Z" fill="rgba(239,68,68,0.3)" />
          <path d="M 400 90 Q 350 90 330 80 L 330 90 Z" fill="rgba(239,68,68,0.3)" />
          
          {/* Main Bell Curve */}
          <path
            d="M 10 90 Q 100 90 150 50 Q 200 10 250 50 Q 300 90 390 90"
            fill="none"
            stroke="rgba(239,68,68,0.8)"
            strokeWidth="2.5"
          />

          {/* Center Mean Indicator */}
          <line x1="200" y1="10" x2="200" y2="90" stroke="rgba(255,255,255,0.4)" strokeDasharray="3 3" />
          <text x="200" y="98" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">
            μ = 1000
          </text>

          {/* Critical Value Lines */}
          <line x1="120" y1="40" x2="120" y2="90" stroke="#EF4444" strokeWidth="1.5" />
          <text x="120" y="35" textAnchor="middle" fill="#EF4444" fontSize="8" fontFamily="monospace">
            -1.96
          </text>

          <line x1="280" y1="40" x2="280" y2="90" stroke="#EF4444" strokeWidth="1.5" />
          <text x="280" y="35" textAnchor="middle" fill="#EF4444" fontSize="8" fontFamily="monospace">
            +1.96
          </text>

          {/* Calculated Z Point Marker (-1.50) */}
          <circle cx="150" cy="50" r="5" fill="#FF1A1A" className="animate-pulse" />
          <text x="150" y="25" textAnchor="middle" fill="#FF1A1A" fontSize="9" fontWeight="bold" fontFamily="monospace">
            z = -1.50
          </text>
        </svg>
      </div>

      {/* Decision Summary */}
      <div className="p-2.5 rounded bg-red-900/30 border border-red-500/40 text-center text-xs font-tech text-red-300 font-bold flex justify-between items-center">
        <span>STATISTIC: z = -1.50</span>
        <span className="text-rose-400 flex items-center gap-1 font-mono">
          <CheckCircle2 className="w-4 h-4 text-rose-400" /> FAIL TO REJECT H₀
        </span>
      </div>
    </div>
  );
};
