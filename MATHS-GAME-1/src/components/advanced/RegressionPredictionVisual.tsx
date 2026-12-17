import React from 'react';
import { TrendingUp, CheckCircle2 } from 'lucide-react';

export const RegressionPredictionVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span className="flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4 text-red-400" /> LINEAR REGRESSION PREDICTION MODEL
        </span>
        <span className="text-red-300">y = 3x + 4</span>
      </div>

      <div className="p-4 rounded-xl bg-[#0b0621] border border-red-500/30 space-y-4">
        {/* Regression Equation Box */}
        <div className="p-3 rounded-lg bg-red-950/50 border border-red-500/40 text-center font-tech space-y-1">
          <div className="text-[10px] text-slate-400 uppercase">MODEL EQUATION</div>
          <div className="text-lg font-black text-red-300 tracking-wider">
            y = <span className="text-red-300">3</span>(x) + <span className="text-red-300">4</span>
          </div>
        </div>

        {/* Step-by-Step Substitution */}
        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/30">
            <div className="text-[10px] text-slate-400 uppercase font-tech">INPUT PREDICTOR (x)</div>
            <div className="text-xl font-black text-white font-tech">x = 8</div>
          </div>

          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/40 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <div className="text-[10px] text-red-300 uppercase font-tech">EVALUATION STEPS</div>
            <div className="text-xs font-bold text-slate-200 font-tech mt-1">3 × 8 = 24</div>
            <div className="text-xs font-bold text-red-300 font-tech">24 + 4 = 28</div>
          </div>
        </div>

        {/* Result Highlight */}
        <div className="p-3 rounded-lg bg-[#050000] border border-red-500/50 flex items-center justify-between text-xs font-tech">
          <span className="text-slate-300 flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4 text-rose-400" /> PREDICTED VALUE y:
          </span>
          <span className="text-white font-black text-base shadow-sm">
            y = <strong className="text-red-300 text-lg">28</strong>
          </span>
        </div>
      </div>
    </div>
  );
};
