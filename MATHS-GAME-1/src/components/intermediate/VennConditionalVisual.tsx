import React from 'react';

export const VennConditionalVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-3">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span>CONDITIONAL PROBABILITY VENN MATRIX</span>
        <span className="text-red-300">N = 20 STUDENTS</span>
      </div>

      {/* Interactive Venn Diagram Graphic */}
      <div className="h-32 w-full flex items-center justify-center bg-[#100000]/80 rounded-lg p-3 border border-red-950 relative overflow-hidden">
        <svg viewBox="0 0 300 120" className="w-full h-full">
          {/* Cricket Circle (Left) */}
          <circle
            cx="110"
            cy="60"
            r="45"
            fill="rgba(0, 229, 255, 0.25)"
            stroke="#FF1A1A"
            strokeWidth="2.5"
          />
          {/* Football Circle (Right) */}
          <circle
            cx="190"
            cy="60"
            r="45"
            fill="rgba(139, 92, 246, 0.2)"
            stroke="#DC2626"
            strokeWidth="2"
          />
          {/* Labels */}
          <text x="80" y="65" fill="#FF1A1A" fontSize="11" fontWeight="bold" fontFamily="monospace">
            CRICKET (12)
          </text>
          <text x="140" y="65" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="monospace">
            5
          </text>
          <text x="195" y="65" fill="#DC2626" fontSize="11" fontWeight="bold" fontFamily="monospace">
            FOOTBALL (8)
          </text>
        </svg>
      </div>

      <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30 text-center text-[11px] text-red-200">
        CONDITION: Known to play Cricket (Base N = 12) // Favorable outcomes in Cricket: Both = 5
      </div>
    </div>
  );
};
