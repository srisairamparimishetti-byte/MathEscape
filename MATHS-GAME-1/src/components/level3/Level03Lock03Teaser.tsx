import React from 'react';
import { Lock, ShieldCheck, Zap, Key, ArrowLeft } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';
import { CodeFragmentRecord } from '../../types/game';
import { OFFICIAL_LEVEL_TOPICS } from '../../data/levelConfig';

interface Level03Lock03TeaserProps {
  level3Fragments?: CodeFragmentRecord[];
  onProceed?: () => void;
}

export const Level03Lock03Teaser: React.FC<Level03Lock03TeaserProps> = ({ onProceed }) => {
  const { state, setPhase, playSound, resetMission } = useGame();

  const handleProceedLock03 = () => {
    playSound('click');
    playSound('lock_tick');
    if (onProceed) {
      onProceed();
    } else {
      setPhase('LOCK');
    }
  };

  return (
    <div className="relative z-10 min-h-screen w-full flex items-center justify-center p-4 select-none bg-[#050000]/95 font-mono">
      {/* Red Horror Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(153,27,27,0.35)_0%,rgba(5,0,0,0.98)_85%)] pointer-events-none" />

      <GlassPanel
        title={`${OFFICIAL_LEVEL_TOPICS[3].name} CLEARED // ${OFFICIAL_LEVEL_TOPICS[3].levelLabel} COMPLETE`}
        subtitle="COMBINED OVERRIDE CODE GENERATED FOR LOCK 03"
        badge={<StatusBadge status="LEVEL 03 COMPLETE" variant="red" />}
        glowColor="red"
        className="w-full max-w-2xl text-center space-y-6 animate-[fadeIn_0.5s_ease-out] relative z-10"
      >
        <div className="mx-auto w-20 h-20 rounded-full bg-red-950/70 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.6)] animate-pulse">
          <ShieldCheck className="w-10 h-10 text-rose-300" />
        </div>

        <div className="space-y-1">
          <h2 className="font-tech text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-red-300 uppercase tracking-widest">
            LEVEL 03 PUZZLES COMPLETE!
          </h2>
          <p className="text-xs text-red-300 font-bold uppercase tracking-widest">
            ALL HYPOTHESIS CODE FRAGMENTS ACQUIRED
          </p>
        </div>

        {/* Level 3 Fragments Memory Box (Codes Masked so Player Must Recall from Memory) */}
        <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-xs font-mono text-slate-200 space-y-3 text-left">
          <div className="flex items-center justify-between text-rose-400 font-bold font-tech border-b border-red-950 pb-2">
            <span className="flex items-center gap-1.5">
              <Key className="w-4 h-4 text-rose-400" /> LEVEL 03 CODE FRAGMENTS:
            </span>
            <span className="text-red-400 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> TOTAL XP: {state.player.totalXP}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div className="p-3 rounded-lg bg-[#100000] border border-red-500/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 block font-tech">FRAGMENT 01 (TEST TYPE):</span>
                <span className="font-code font-bold text-amber-300 text-sm">🔒 SECURED IN MEMORY</span>
              </div>
              <Key className="w-4 h-4 text-red-400" />
            </div>

            <div className="p-3 rounded-lg bg-[#100000] border border-red-500/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 block font-tech">FRAGMENT 02 (P-VALUE):</span>
                <span className="font-code font-bold text-amber-300 text-sm">🔒 SECURED IN MEMORY</span>
              </div>
              <Key className="w-4 h-4 text-red-400" />
            </div>

            <div className="p-3 rounded-lg bg-[#100000] border border-red-500/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 block font-tech">FRAGMENT 03 (Z-SCORE):</span>
                <span className="font-code font-bold text-amber-300 text-sm">🔒 SECURED IN MEMORY</span>
              </div>
              <Key className="w-4 h-4 text-red-400" />
            </div>
          </div>

          <div className="p-3 rounded bg-red-950/40 border border-red-500/40 text-rose-300 text-center flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-rose-400 shrink-0" />
            <span>
              ASSEMBLED LOCK 03 ACCESS CODE: <strong className="font-code text-amber-300 text-xs bg-[#100000] px-2.5 py-0.5 rounded border border-red-400/50">🔒 [RECALL YOUR SOLVED CODES FROM QUESTIONS]</strong>
            </span>
          </div>
        </div>

        {/* Lock 03 Ready Status */}
        <div className="p-4 rounded-xl bg-[#050000] border border-red-500/40 text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-red-300 font-tech font-bold text-xs uppercase tracking-widest">
            <Lock className="w-4 h-4 text-red-400 animate-pulse" />
            <span>LOCK 03 DETECTED // AWAITS DECRYPTION</span>
          </div>
          <p className="text-xs text-slate-400">
            You have stabilized the Hypothesis Engine. Enter the combined alphanumeric code at Lock 03 to proceed!
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <FuturisticButton
            variant="primary"
            size="lg"
            onClick={handleProceedLock03}
            icon={<Lock className="w-5 h-5" />}
          >
            PROCEED TO LOCK 03
          </FuturisticButton>

          <FuturisticButton
            variant="outline"
            size="md"
            onClick={() => { playSound('click'); resetMission(); }}
            icon={<ArrowLeft className="w-4 h-4" />}
          >
            RETURN TO COMMAND LOBBY
          </FuturisticButton>
        </div>
      </GlassPanel>
    </div>
  );
};
