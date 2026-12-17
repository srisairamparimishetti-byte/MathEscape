import React from 'react';
import { TrendingDown, Activity } from 'lucide-react';

export const ScatterCorrelationVisual: React.FC = () => {
  // Simulated scatter points with negative trend
  const points = [
    { x: 15, y: 85 }, { x: 25, y: 78 }, { x: 35, y: 68 },
    { x: 45, y: 55 }, { x: 55, y: 48 }, { x: 65, y: 35 },
    { x: 75, y: 28 }, { x: 85, y: 15 }
  ];

  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span className="flex items-center gap-1.5"><Activity className="w-4 h-4 text-red-400" /> CORRELATION MATRIX SCATTER PLOT</span>
        <span className="text-red-300 font-black">r = -0.85</span>
      </div>

      <div className="p-4 rounded-xl bg-[#060000] border border-red-500/30 relative flex flex-col items-center justify-between h-48 overflow-hidden">
        {/* SVG Scatter Plot */}
        <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
          {/* Grid lines */}
          <line x1="10" y1="10" x2="10" y2="90" stroke="#330000" strokeWidth="1" />
          <line x1="10" y1="90" x2="90" y2="90" stroke="#330000" strokeWidth="1" />
          <line x1="10" y1="50" x2="90" y2="50" stroke="#200000" strokeDasharray="2,2" strokeWidth="0.8" />

          {/* Negative Regression Trend Line */}
          <line
            x1="12"
            y1="18"
            x2="88"
            y2="82"
            stroke="#FF1A1A"
            strokeWidth="2"
            strokeDasharray="200"
            className="animate-[dash_3s_linear_infinite]"
            style={{ filter: 'drop-shadow(0 0 6px rgba(255, 26, 26, 0.8))' }}
          />

          {/* Data Points */}
          {points.map((pt, idx) => (
            <g key={idx}>
              <circle
                cx={pt.x}
                cy={100 - pt.y}
                r="2.5"
                className="fill-red-400 stroke-red-600 stroke-[0.8] animate-pulse"
                style={{ animationDelay: `${idx * 150}ms` }}
              />
            </g>
          ))}
        </svg>

        {/* Dynamic Telemetry HUD overlay */}
        <div className="absolute bottom-2 right-3 flex items-center gap-2 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-[11px]">
          <TrendingDown className="w-3.5 h-3.5 text-red-400" />
          <span className="text-red-200/80">NEGATIVE SLOPE // STRONG LINEAR CORRELATION</span>
        </div>
      </div>
    </div>
  );
};
