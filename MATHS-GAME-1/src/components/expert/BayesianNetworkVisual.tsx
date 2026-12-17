import React from 'react';
import { Network, AlertTriangle } from 'lucide-react';

export const BayesianNetworkVisual: React.FC = () => {
  const machines = [
    { name: 'MACHINE A', share: '50%', defect: '2.0%', joint: '0.010' },
    { name: 'MACHINE B', share: '30%', defect: '4.0%', joint: '0.012', active: true },
    { name: 'MACHINE C', share: '20%', defect: '5.0%', joint: '0.010' },
  ];

  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono space-y-3">
      <div className="flex items-center justify-between text-xs text-red-400 font-tech font-bold border-b border-red-900/40 pb-2">
        <span className="flex items-center gap-1.5 uppercase">
          <Network className="w-4 h-4 text-red-400 animate-pulse" /> BAYESIAN PRODUCTION NETWORK
        </span>
        <span className="text-red-300">P(MACHINE B | DEFECTIVE)</span>
      </div>

      {/* Machine Network Nodes Grid */}
      <div className="grid grid-cols-3 gap-2.5 pt-1">
        {machines.map((m, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-lg border text-center space-y-1 transition-all ${
              m.active
                ? 'bg-red-950/60 border-red-400 text-white shadow-[0_0_15px_rgba(220,38,38,0.5)]'
                : 'bg-[#100000]/60 border-red-950 text-slate-300'
            }`}
          >
            <div className="text-[10px] font-tech text-slate-400">{m.name}</div>
            <div className="text-sm font-bold font-tech text-red-300">{m.share} PRODUCTION</div>
            <div className="text-[11px] text-red-300 flex items-center justify-center gap-1">
              <AlertTriangle className="w-3 h-3 text-red-400" /> {m.defect} DEFECT
            </div>
            <div className="text-[10px] font-code border-t border-red-950 pt-1 text-slate-400">
              JOINT: {m.joint}
            </div>
          </div>
        ))}
      </div>

      {/* Bayes Theorem Summary Bar */}
      <div className="p-2.5 rounded bg-red-900/30 border border-red-500/40 text-center text-xs font-tech text-red-300 font-bold flex justify-between items-center">
        <span>TOTAL DEFECT P(D) = 0.010 + 0.012 + 0.010 = 0.032</span>
        <span className="text-white font-code text-sm">P(B|D) = 0.012 / 0.032 = 37.5%</span>
      </div>
    </div>
  );
};
