import React from 'react';
import { Target } from 'lucide-react';

export const RegressionLineVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span>LINEAR REGRESSION PREDICTION CORE</span>
        <span className="text-red-300">y = 2x + 5</span>
      </div>

      <div className="p-4 rounded-xl bg-[#080000] border border-red-500/30 relative flex flex-col items-center justify-between space-y-3 overflow-hidden">
        <div className="flex justify-between w-full text-[11px] text-slate-400 font-tech">
          <span>INPUT PARAMETER: <strong className="text-white">x = 10</strong></span>
          <span className="text-red-300 flex items-center gap-1"><Target className="w-3.5 h-3.5" /> PREDICTED OUTCOME: y = ?</span>
        </div>

        {/* Graphical Line Visualizer */}
        <div className="w-full h-32 bg-[#050000] rounded-xl border border-red-500/30 relative p-4 flex items-center justify-between">
          <div className="text-center">
            <div className="text-[10px] text-slate-400">SLOPE (m)</div>
            <div className="text-base font-bold text-red-300 font-tech">2</div>
          </div>
          <div className="text-slate-600 font-tech text-lg">×</div>
          <div className="text-center">
            <div className="text-[10px] text-slate-400">VALUE (x)</div>
            <div className="text-base font-bold text-white font-tech">10</div>
          </div>
          <div className="text-slate-600 font-tech text-lg">+</div>
          <div className="text-center">
            <div className="text-[10px] text-slate-400">INTERCEPT (c)</div>
            <div className="text-base font-bold text-red-300 font-tech">5</div>
          </div>
          <div className="text-slate-600 font-tech text-lg">=</div>
          <div className="text-center px-4 py-2 rounded-lg bg-red-950 border border-red-400 text-red-200 font-tech font-black text-xl shadow-[0_0_15px_rgba(255,26,26,0.4)] animate-pulse">
            25
          </div>
        </div>

        <p className="text-[11px] text-slate-400 leading-relaxed text-center">
          Evaluating model equation: y = 2(10) + 5 = 20 + 5 = 25
        </p>
      </div>
    </div>
  );
};
