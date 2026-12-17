import React from 'react';
import { motion } from 'framer-motion';
import { Key, Sparkles, ChevronRight, Award, HelpCircle } from 'lucide-react';
import { FuturisticButton } from '../ui/FuturisticButton';
import { audioManager } from '../../utils/audioManager';

interface CodeMemoryProps {
  codeFragment: string;
  puzzleOrder: number;
  explanation?: string;
  xpReward?: number;
  onContinue: () => void;
}

export const CodeMemory: React.FC<CodeMemoryProps> = ({
  codeFragment,
  puzzleOrder,
  explanation,
  xpReward = 50,
  onContinue,
}) => {
  const handleContinue = () => {
    audioManager.playSound('click');
    onContinue();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-xl mx-auto w-full p-6 sm:p-8 rounded-2xl bg-[#0d0000]/95 border-2 border-red-500 text-center space-y-6 shadow-[0_0_60px_rgba(255,26,26,0.55)] select-none relative overflow-hidden"
    >
      {/* Laser Light Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-red-400 to-red-600 animate-pulse" />

      {/* Header Tag */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/60 border border-red-500/40 text-rose-300 text-xs font-mono tracking-widest uppercase">
        <Sparkles className="w-4 h-4 text-rose-400 animate-bounce" /> ✓ VERIFIED // CODE FRAGMENT GENERATED
      </div>

      <div className="space-y-1.5">
        <h2 className="font-tech text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-red-300 uppercase tracking-widest">
          CODE 0{puzzleOrder} ACQUIRED
        </h2>
        <div className="py-1 px-3 rounded-lg bg-red-950/80 border border-red-500/50 inline-block">
          <p className="font-mono text-xs sm:text-sm text-amber-300 font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 animate-pulse">
            <span>⚠️ REMEMBER THIS CODE FOR FACILITY LOCK OVERRIDE</span>
          </p>
        </div>
      </div>

      {/* Large Glowing Code Digit Display */}
      <div className="relative py-6 px-4 rounded-xl bg-[#050000] border-2 border-red-400/80 shadow-[0_0_40px_rgba(255,26,26,0.4)] max-w-xs mx-auto">
        <div className="absolute top-2 left-2 text-[10px] font-mono text-slate-400 flex items-center gap-1">
          <Key className="w-3 h-3 text-red-400" /> CODE FRAGMENT 0{puzzleOrder}
        </div>
        <span className="font-code font-black text-5xl sm:text-6xl text-rose-300 tracking-widest drop-shadow-[0_0_20px_rgba(255,26,26,0.9)] animate-pulse">
          {codeFragment}
        </span>
      </div>

      {/* Reward & Explanation Box */}
      <div className="p-4 rounded-xl bg-[#140000] border border-red-600/30 text-xs font-mono text-slate-200 space-y-2 text-left">
        <div className="flex flex-wrap items-center justify-between gap-2 text-red-300 font-bold border-b border-red-950 pb-1.5">
          <span className="flex items-center gap-1.5 text-emerald-400 font-bold text-sm bg-emerald-950/40 px-2.5 py-1 rounded border border-emerald-500/40">
            <Award className="w-4 h-4 text-emerald-400" /> REWARD: +{xpReward} XP GAINED!
          </span>
          <span className="text-rose-400 font-code font-bold text-xs bg-red-950/60 px-2.5 py-1 rounded border border-red-500/30">
            SAVED TO CODE MEMORY
          </span>
        </div>

        {explanation && (
          <div className="text-slate-300 text-[11px] pt-1 leading-relaxed">
            <span className="text-red-400 font-bold block mb-0.5 flex items-center gap-1 font-tech">
              <HelpCircle className="w-3.5 h-3.5" /> WHY IT'S CORRECT:
            </span>
            {explanation}
          </div>
        )}
      </div>

      {/* Continue Action */}
      <div className="flex justify-center pt-2">
        <FuturisticButton variant="primary" size="lg" onClick={handleContinue} icon={<ChevronRight className="w-5 h-5" />}>
          CONTINUE MISSION ➔
        </FuturisticButton>
      </div>
    </motion.div>
  );
};
