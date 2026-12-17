import React from 'react';
import { Key, ShieldCheck, HelpCircle } from 'lucide-react';
import { CodeFragmentRecord } from '../../types/game';

interface LockCodeMemoryHUDProps {
  fragments: CodeFragmentRecord[];
  expectedCode?: string;
}

export const LockCodeMemoryHUD: React.FC<LockCodeMemoryHUDProps> = ({
  fragments,
}) => {
  return (
    <div className="w-full max-w-xl mx-auto p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 backdrop-blur-md shadow-[0_0_25px_rgba(0,0,0,0.8)] font-mono select-none">
      <div className="flex items-center justify-between border-b border-red-950 pb-2 mb-3">
        <div className="flex items-center gap-2 text-red-300 font-tech text-xs font-bold tracking-widest uppercase">
          <Key className="w-4 h-4 text-red-400" />
          <span>STATISTICAL CODE MEMORY RECALL</span>
        </div>
        <span className="text-[10px] text-rose-400 font-bold bg-red-950/50 px-2 py-0.5 rounded border border-red-500/30">
          2 FRAGMENTS STORED
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        {fragments.length > 0 ? (
          fragments.map((cf, index) => (
            <div
              key={cf.puzzleId || index}
              className="p-2.5 rounded-lg bg-[#100000] border border-red-500/30 flex items-center justify-between"
            >
              <div>
                <span className="text-[10px] text-slate-400 block font-tech">
                  FRAGMENT 0{index + 1} ({cf.concept}):
                </span>
                <span className="font-code text-sm font-bold text-amber-300 tracking-wider">
                  🔒 SECURED IN MEMORY
                </span>
              </div>
              <ShieldCheck className="w-5 h-5 text-red-400" />
            </div>
          ))
        ) : (
          <>
            <div className="p-2.5 rounded-lg bg-[#100000] border border-red-500/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 block font-tech">FRAGMENT 01 (MEAN):</span>
                <span className="font-code text-sm font-bold text-amber-300 tracking-wider">🔒 SECURED IN MEMORY</span>
              </div>
              <ShieldCheck className="w-5 h-5 text-red-400" />
            </div>
            <div className="p-2.5 rounded-lg bg-[#100000] border border-red-500/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 block font-tech">FRAGMENT 02 (MEDIAN):</span>
                <span className="font-code text-sm font-bold text-amber-300 tracking-wider">🔒 SECURED IN MEMORY</span>
              </div>
              <ShieldCheck className="w-5 h-5 text-red-400" />
            </div>
          </>
        )}
      </div>

      {/* Assembly Instruction Prompt */}
      <div className="p-2.5 rounded bg-red-950/40 border border-red-500/40 text-center flex items-center justify-center gap-2 text-xs text-red-200">
        <HelpCircle className="w-4 h-4 text-red-400 shrink-0" />
        <span>
          RECALL SOLVED QUESTION ANSWERS ➔ TYPE COMBINED CODE INTO KEYPAD
        </span>
      </div>
    </div>
  );
};
