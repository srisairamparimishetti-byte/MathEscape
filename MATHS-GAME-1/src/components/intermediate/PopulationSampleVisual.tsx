import React from 'react';
import { Users, UserCheck } from 'lucide-react';

export const PopulationSampleVisual: React.FC = () => {
  return (
    <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-4">
      <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
        <span>SAMPLING EXTRACTION MATRIX</span>
        <span className="text-red-300">UNIVERSITY DATASET</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Population Cloud Panel */}
        <div className="p-3.5 rounded-xl bg-red-950/30 border border-red-500/30 flex flex-col items-center justify-center text-center space-y-2 relative overflow-hidden">
          <div className="flex items-center gap-2 text-slate-300 font-bold">
            <Users className="w-4 h-4 text-red-400" />
            <span>POPULATION (N)</span>
          </div>
          <div className="text-2xl font-black font-tech text-white">5,000 STUDENTS</div>
          <p className="text-[11px] text-slate-400">Entire group under potential observation</p>

          {/* Simulated node grid cloud */}
          <div className="grid grid-cols-8 gap-1.5 opacity-60 my-1">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="w-2.5 h-2.5 rounded-full bg-red-500/40 border border-red-400/50" />
            ))}
          </div>
        </div>

        {/* Sample Sub-Group Panel */}
        <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-400/50 flex flex-col items-center justify-center text-center space-y-2 relative overflow-hidden shadow-[0_0_20px_rgba(6,182,212,0.2)]">
          <div className="flex items-center gap-2 text-red-300 font-bold">
            <UserCheck className="w-4 h-4 text-red-400 animate-pulse" />
            <span>SAMPLE SUBSET (n)</span>
          </div>
          <div className="text-2xl font-black font-tech text-red-200">200 STUDENTS</div>
          <p className="text-[11px] text-red-300/80">Selected subset for study time measurement</p>

          {/* Highlighted extracted node grid */}
          <div className="grid grid-cols-8 gap-1.5 my-1">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="w-2.5 h-2.5 rounded-full bg-red-400 border border-red-200 animate-ping shadow-[0_0_8px_rgba(34,211,238,0.8)]" style={{ animationDelay: `${i * 100}ms`, animationDuration: '2s' }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
