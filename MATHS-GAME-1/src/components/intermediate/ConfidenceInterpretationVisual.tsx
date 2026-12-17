import React from 'react';
import { Target, HelpCircle } from 'lucide-react';

export const ConfidenceInterpretationVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span>ESTIMATION INTERPRETATION CORE</span>
        <span className="text-red-300">95% CONFIDENCE PROCEDURE</span>
      </div>

      <div className="p-4 rounded-xl bg-[#0f0000] border border-red-500/30 flex flex-col items-center justify-center space-y-3 text-center relative overflow-hidden">
        <div className="flex items-center gap-2 text-slate-300 font-bold">
          <Target className="w-4 h-4 text-red-400" />
          <span>ESTIMATED PARAMETER RANGE: [ 42 , 48 ]</span>
        </div>

        {/* Visual Line */}
        <div className="w-full max-w-md h-10 bg-[#050000] rounded-lg border border-red-500/40 flex items-center justify-between px-6 relative">
          <span className="text-red-300 font-tech font-bold text-sm">42</span>
          
          <div className="flex items-center gap-2 px-4 py-1 rounded bg-red-950/80 border border-red-400/50 text-white font-tech">
            <HelpCircle className="w-4 h-4 text-red-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span>POPULATION MEAN (μ)</span>
          </div>

          <span className="text-red-300 font-tech font-bold text-sm">48</span>
        </div>

        <p className="text-[11px] text-slate-400 leading-relaxed max-w-md">
          A 95% confidence interval specifies a procedure that captures the unknown population parameter μ in 95% of repeated samples.
        </p>
      </div>
    </div>
  );
};
