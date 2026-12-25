import React from 'react';
import { Lock, ShieldCheck, Zap, Key } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';
import { CodeFragmentRecord } from '../../types/game';
import { OFFICIAL_LEVEL_TOPICS } from '../../data/levelConfig';

interface Level02Lock02TeaserProps {
  level2Fragments: CodeFragmentRecord[];
  onProceedLock2?: () => void;
}

export const Level02Lock02Teaser: React.FC<Level02Lock02TeaserProps> = ({
  onProceedLock2,
}) => {
  const { state, setPhase, playSound, resetMission } = useGame();
  const handleProceedLock = () => {
    playSound('click');
    playSound('lock_tick');
    if (onProceedLock2) {
      onProceedLock2();
    } else {
      setPhase('LOCK');
    }
  };

  return (
    <div className="relative z-10 min-h-screen w-full flex items-center justify-center p-4 select-none bg-[#050000]/90 font-mono">
      {/* Background Ominous Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full bg-red-950/20" />
      </div>

      <GlassPanel
        title={`${OFFICIAL_LEVEL_TOPICS[2].name} CLEARED // ${OFFICIAL_LEVEL_TOPICS[2].levelLabel} COMPLETE`}
        subtitle="COMBINED OVERRIDE CODE GENERATED FOR LOCK 02"
        badge={<StatusBadge status="LEVEL 02 COMPLETE" variant="red" />}
        glowColor="green"
        className="w-full max-w-2xl text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
      >
        <div className="mx-auto w-16 h-16 rounded-full bg-red-950/70 border-2 border-red-400 flex items-center justify-center shadow-[0_0_35px_rgba(255,26,26,0.6)] animate-pulse">
          <ShieldCheck className="w-8 h-8 text-rose-300" />
        </div>

        <div className="space-y-1">
          <h2 className="font-tech text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-red-300 uppercase tracking-widest">
            LEVEL 02 PUZZLES COMPLETE!
          </h2>
          <p className="text-xs text-red-300 font-bold uppercase tracking-widest">
            ALL PROBABILITY CODE FRAGMENTS ACQUIRED
          </p>
        </div>

        {/* Collected Level 2 Fragments Box (Codes Masked so Player Must Recall from Memory) */}
        <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-xs font-mono text-slate-200 space-y-3 text-left">
          <div className="flex items-center justify-between text-rose-400 font-bold font-tech border-b border-red-950 pb-2">
            <span className="flex items-center gap-1.5">
              <Key className="w-4 h-4 text-rose-400" /> LEVEL 02 CODE FRAGMENTS:
            </span>
            <span className="text-red-400 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> TOTAL XP: {state.player.totalXP}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="p-3 rounded-lg bg-[#100000] border border-red-500/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 block font-tech">FRAGMENT 01 (PROBABILITY P1):</span>
                <span className="font-code font-bold text-amber-300 text-sm">🔒 SECURED IN MEMORY</span>
              </div>
              <Key className="w-5 h-5 text-red-400" />
            </div>

            <div className="p-3 rounded-lg bg-[#100000] border border-red-500/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 block font-tech">FRAGMENT 02 (PROBABILITY P2):</span>
                <span className="font-code font-bold text-amber-300 text-sm">🔒 SECURED IN MEMORY</span>
              </div>
              <Key className="w-5 h-5 text-red-400" />
            </div>
          </div>

          <div className="p-3 rounded bg-red-950/40 border border-red-500/40 text-rose-300 text-center flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-rose-400 shrink-0" />
            <span>
              ASSEMBLED LOCK 02 ACCESS CODE: <strong className="font-code text-amber-300 text-xs bg-[#100000] px-2.5 py-0.5 rounded border border-red-400/50">🔒 [RECALL YOUR SOLVED CODES FROM QUESTIONS]</strong>
            </span>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <FuturisticButton
            variant="primary"
            size="lg"
            onClick={handleProceedLock}
            icon={<Lock className="w-5 h-5" />}
          >
            PROCEED TO LOCK 02
          </FuturisticButton>

          <FuturisticButton
            variant="outline"
            size="md"
            onClick={() => { playSound('click'); resetMission(); }}
          >
            RETURN TO LOBBY
          </FuturisticButton>
        </div>
      </GlassPanel>
    </div>
  );
};

