import React from 'react';
import { Zap, TrendingUp } from 'lucide-react';

export const ExpectedValueVisual: React.FC = () => {
  const outcomes = [
    { label: 'OUTCOME 1', gain: '+120', prob: '0.25', val: 30, color: 'border-red-500/50 text-rose-400 bg-red-950/30' },
    { label: 'OUTCOME 2', gain: '+60', prob: '0.50', val: 30, color: 'border-red-500/50 text-red-400 bg-red-950/30' },
    { label: 'OUTCOME 3', gain: '-40', prob: '0.25', val: -10, color: 'border-red-500/50 text-red-400 bg-red-950/30' },
  ];

  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono space-y-3">
      <div className="flex items-center justify-between text-xs text-red-400 font-tech font-bold border-b border-red-900/40 pb-2">
        <span className="flex items-center gap-1.5 uppercase">
          <Zap className="w-4 h-4 text-red-400 animate-pulse" /> EXPECTED VALUE REACTOR NODES
        </span>
        <span className="text-red-300">E(X) = Σ [x · P(x)]</span>
      </div>

      {/* Outcome Nodes Matrix */}
      <div className="grid grid-cols-3 gap-2.5 pt-1">
        {outcomes.map((item, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-lg border text-center space-y-1.5 transition-all hover:scale-105 ${item.color}`}
          >
            <div className="text-[10px] font-tech text-slate-400">{item.label}</div>
            <div className="text-lg font-black font-tech">{item.gain}</div>
            <div className="text-[10px] text-slate-300">P = {item.prob}</div>
            <div className="text-[10px] font-bold font-code border-t border-red-950 pt-1 text-white">
              {item.val >= 0 ? `+${item.val}` : item.val}
            </div>
          </div>
        ))}
      </div>

      {/* Expectation Calculation Telemetry */}
      <div className="p-2.5 rounded bg-red-900/30 border border-red-500/40 text-center text-xs font-tech text-red-300 font-bold flex justify-between items-center">
        <span className="flex items-center gap-1">
          <TrendingUp className="w-4 h-4 text-red-400" /> SUM: 30 + 30 - 10
        </span>
        <span className="text-white text-sm font-code">E(X) = 50</span>
      </div>
    </div>
  );
};
