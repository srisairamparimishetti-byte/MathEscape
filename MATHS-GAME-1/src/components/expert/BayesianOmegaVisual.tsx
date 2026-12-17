import React from 'react';
import { Cpu, ShieldCheck } from 'lucide-react';

export const BayesianOmegaVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono space-y-3">
      <div className="flex items-center justify-between text-xs text-red-400 font-tech font-bold border-b border-red-900/40 pb-2">
        <span className="flex items-center gap-1.5 uppercase">
          <Cpu className="w-4 h-4 text-red-400 animate-pulse" /> SENSOR BAYESIAN PROBABILITY MATRIX
        </span>
        <span className="text-red-300">P(A | CORRECT)</span>
      </div>

      {/* Sensor Branches Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        {/* Sensor A */}
        <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/40 space-y-2">
          <div className="flex items-center justify-between border-b border-red-900/50 pb-1">
            <span className="text-xs font-tech font-bold text-red-300 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-red-400" /> SENSOR A
            </span>
            <span className="text-xs font-bold text-white">70% USAGE</span>
          </div>
          <div className="space-y-1 text-[11px] text-slate-300">
            <div className="flex justify-between">
              <span>P(Detect Correct):</span>
              <strong className="text-rose-400">90%</strong>
            </div>
            <div className="flex justify-between font-bold border-t border-red-950 pt-1">
              <span>P(Correct ∩ A):</span>
              <strong className="text-red-300 font-code">0.70 × 0.90 = 0.63</strong>
            </div>
          </div>
        </div>

        {/* Sensor B */}
        <div className="p-3 rounded-lg bg-[#100000]/60 border border-red-950 space-y-2">
          <div className="flex items-center justify-between border-b border-red-950 pb-1">
            <span className="text-xs font-tech font-bold text-slate-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-slate-500" /> SENSOR B
            </span>
            <span className="text-xs font-bold text-slate-300">30% USAGE</span>
          </div>
          <div className="space-y-1 text-[11px] text-slate-400">
            <div className="flex justify-between">
              <span>P(Detect Correct):</span>
              <strong className="text-amber-400">60%</strong>
            </div>
            <div className="flex justify-between font-bold border-t border-red-950 pt-1">
              <span>P(Correct ∩ B):</span>
              <strong className="text-slate-300 font-code">0.30 × 0.60 = 0.18</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Posterior Probability Summary */}
      <div className="p-2.5 rounded bg-red-900/30 border border-red-500/40 text-center text-xs font-tech text-red-300 font-bold flex justify-between items-center">
        <span>TOTAL P(CORRECT) = 0.63 + 0.18 = 0.81</span>
        <span className="text-red-300">P(A|Correct) = 0.63 / 0.81</span>
      </div>
    </div>
  );
};
