import React from 'react';
import { GitFork, ArrowDown, CheckCircle2 } from 'lucide-react';

export const BayesReverseVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span className="flex items-center gap-1.5">
          <GitFork className="w-4 h-4 text-red-400" /> REVERSE BAYESIAN CONDITIONING TREE
        </span>
        <span className="text-red-300">POPULATION = 100</span>
      </div>

      <div className="p-4 rounded-xl bg-[#0b0621] border border-red-500/30 space-y-4">
        {/* Step 1: Population Split */}
        <div className="text-center font-tech text-xs text-slate-400 uppercase tracking-widest">
          POPULATION (100 PEOPLE)
        </div>

        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/40 relative">
            <div className="text-[10px] text-red-300 font-bold uppercase">METHOD A (60%)</div>
            <div className="text-lg font-black text-white font-tech">60 PEOPLE</div>
            <div className="mt-2 text-[10px] text-slate-300 border-t border-red-500/20 pt-1 flex justify-between">
              <span className="text-rose-400 font-bold">Success (30%): 18</span>
              <span className="text-slate-500">Fail: 42</span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/40 relative shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <div className="text-[10px] text-red-300 font-bold uppercase">METHOD B (40%)</div>
            <div className="text-lg font-black text-red-200 font-tech">40 PEOPLE</div>
            <div className="mt-2 text-[10px] text-slate-300 border-t border-red-500/20 pt-1 flex justify-between">
              <span className="text-red-400 font-bold">Success (50%): 20</span>
              <span className="text-slate-500">Fail: 20</span>
            </div>
          </div>
        </div>

        {/* Step 2: Total Success Synthesis */}
        <div className="flex justify-center">
          <ArrowDown className="w-4 h-4 text-red-400 animate-bounce" />
        </div>

        <div className="p-3 rounded-lg bg-[#050000] border border-red-500/50 space-y-2">
          <div className="flex justify-between items-center text-xs font-tech">
            <span className="text-slate-300">TOTAL SUCCESSFUL OUTCOMES:</span>
            <span className="text-white font-bold">18 (A) + 20 (B) = <strong className="text-rose-400 text-sm">38 PEOPLE</strong></span>
          </div>

          <div className="p-2.5 rounded bg-red-900/40 border border-red-400/60 flex items-center justify-between text-xs">
            <span className="text-red-300 flex items-center gap-1 font-bold">
              <CheckCircle2 className="w-4 h-4 text-red-400" /> P(METHOD B | SUCCESS):
            </span>
            <span className="font-tech font-black text-sm text-red-300">
              20 / 38 ≈ 0.5263 = <strong className="text-white text-base">52.6%</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
