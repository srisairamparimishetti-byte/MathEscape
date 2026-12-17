import React from 'react';
import { Coins, GitBranch, Check } from 'lucide-react';

export const BinomialTreeVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span className="flex items-center gap-1.5">
          <Coins className="w-4 h-4 text-red-400 animate-spin" /> BINOMIAL PROBABILITY MACHINE
        </span>
        <span className="text-red-300">5 TRIALS // N = 5</span>
      </div>

      <div className="p-4 rounded-xl bg-[#0b0621] border border-red-500/30 space-y-4">
        {/* 5 Trial Nodes */}
        <div className="flex justify-between items-center px-2">
          {[1, 2, 3, 4, 5].map((trial) => (
            <div key={trial} className="flex flex-col items-center gap-1">
              <span className="text-[10px] text-slate-400 font-tech">TRIAL 0{trial}</span>
              <div className="w-8 h-8 rounded-full bg-red-950 border border-red-400 flex items-center justify-center text-red-300 font-bold font-tech shadow-[0_0_10px_rgba(255,26,26,0.4)]">
                1/2
              </div>
            </div>
          ))}
        </div>

        {/* Combinatorics Breakdown */}
        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/30">
            <div className="text-[10px] text-slate-400 uppercase font-tech">TOTAL OUTCOMES (2⁵)</div>
            <div className="text-lg font-black text-slate-200 font-tech">32 SEQUENCES</div>
            <div className="text-[10px] text-red-300 mt-1">Each P = (1/2)⁵ = 1/32</div>
          </div>

          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/50 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <div className="text-[10px] text-red-300 uppercase font-tech">EXACTLY 3 HEADS C(5,3)</div>
            <div className="text-lg font-black text-red-200 font-tech">10 COMBINATIONS</div>
            <div className="text-[10px] text-rose-400 mt-1 flex items-center justify-center gap-1">
              <Check className="w-3 h-3" /> Favorable = 10
            </div>
          </div>
        </div>

        {/* Sample Paths Highlight */}
        <div className="p-3 rounded-lg bg-[#050000] border border-red-500/40 space-y-2">
          <div className="text-[11px] text-slate-400 flex items-center gap-1">
            <GitBranch className="w-3.5 h-3.5 text-red-400" /> SAMPLE SUCCESSFUL SEQUENCES:
          </div>
          <div className="flex flex-wrap gap-1.5 text-[10px] font-tech">
            {['H-H-H-T-T', 'H-H-T-H-T', 'H-T-H-H-T', 'T-H-H-H-T', 'H-H-T-T-H'].map((seq, i) => (
              <span key={i} className="px-2 py-0.5 rounded bg-red-900/60 border border-red-500/50 text-red-300 font-bold">
                {seq}
              </span>
            ))}
            <span className="px-2 py-0.5 rounded bg-[#100000] text-slate-500">+5 MORE</span>
          </div>

          <div className="pt-2 border-t border-red-950 flex justify-between items-center text-xs font-tech">
            <span className="text-slate-300">CALCULATED PROBABILITY:</span>
            <span className="text-red-300 font-black text-sm">
              10 / 32 = <strong className="text-white text-base">5 / 16</strong> (31.25%)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
