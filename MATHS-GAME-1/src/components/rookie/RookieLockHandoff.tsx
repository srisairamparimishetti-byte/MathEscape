import React from 'react';
import { Lock, ShieldCheck, Key, ArrowLeft, AlertCircle, Zap } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';
import { OFFICIAL_LEVEL_TOPICS } from '../../data/levelConfig';

export const RookieLockHandoff: React.FC = () => {
  const { state, resetMission, setPhase, playSound } = useGame();

  const handleReturnLobby = () => {
    playSound('click');
    resetMission();
  };

  const handleProceedLock = () => {
    playSound('click');
    playSound('lock_tick');
    setPhase('LOCK');
  };

  return (
    <div className="relative z-10 min-h-screen w-full flex items-center justify-center p-4 select-none bg-[#050000]/90">
      <GlassPanel
        title={`${OFFICIAL_LEVEL_TOPICS[1].levelLabel} COMPLETE // ${OFFICIAL_LEVEL_TOPICS[1].name}`}
        subtitle="COMBINED OVERRIDE CODE GENERATED"
        badge={<StatusBadge status="READY FOR LOCK 01" variant="red" />}
        glowColor="red"
        className="w-full max-w-2xl text-center space-y-6"
      >
        <div className="mx-auto w-16 h-16 rounded-full bg-red-950/80 border-2 border-red-500 flex items-center justify-center shadow-[0_0_30px_rgba(255,26,26,0.6)] animate-pulse">
          <Lock className="w-8 h-8 text-red-400" />
        </div>

        <div className="space-y-1">
          <h2 className="font-tech text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-rose-400 uppercase tracking-widest">
            LEVEL 01 PUZZLES COMPLETE!
          </h2>
          <p className="font-mono text-xs text-red-300 font-bold uppercase tracking-widest">
            ALL STATISTICAL CODE FRAGMENTS GENERATED
          </p>
        </div>

        {/* Collected Code Fragments Grid */}
        <div className="p-4 rounded-xl bg-black/90 border border-red-600/40 text-xs font-mono text-red-200 space-y-3 text-left">
          <div className="flex items-center justify-between text-red-400 font-bold font-tech border-b border-red-900/40 pb-2">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-red-400" /> COLLECTED CODE FRAGMENTS:
            </span>
            <span className="text-rose-400 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> TOTAL XP: {state.player.totalXP}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {state.codeFragments.length > 0 ? (
              state.codeFragments.map((cf, i) => (
                <div key={i} className="p-3 rounded-lg bg-[#120000] border border-red-500/40 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-red-400/60 block font-tech">CODE 0{i + 1} ({cf.concept}):</span>
                    <span className="font-code font-bold text-amber-300 text-sm">🔒 SECURED IN MEMORY</span>
                  </div>
                  <Key className="w-5 h-5 text-red-500" />
                </div>
              ))
            ) : (
              <>
                <div className="p-3 rounded-lg bg-[#120000] border border-red-500/40 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-red-400/60 block font-tech">CODE 01 (MEAN):</span>
                    <span className="font-code font-bold text-amber-300 text-sm">🔒 SECURED IN MEMORY</span>
                  </div>
                  <Key className="w-5 h-5 text-red-500" />
                </div>
                <div className="p-3 rounded-lg bg-[#120000] border border-red-500/40 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-red-400/60 block font-tech">CODE 02 (MEDIAN):</span>
                    <span className="font-code font-bold text-amber-300 text-sm">🔒 SECURED IN MEMORY</span>
                  </div>
                  <Key className="w-5 h-5 text-red-500" />
                </div>
              </>
            )}
          </div>

          <div className="p-3 rounded bg-red-950/60 border border-red-500/40 text-red-300 text-center flex items-center justify-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>
              COMBINED OVERRIDE KEYCODE: <strong className="font-code text-amber-300 text-xs bg-black px-2 py-0.5 rounded border border-red-500/60">🔒 [RECALL YOUR SOLVED CODES FROM QUESTIONS]</strong>. TYPE INTO LOCK 01 KEYPAD TO OVERRIDE!
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <FuturisticButton
            variant="primary"
            size="lg"
            onClick={handleProceedLock}
            icon={<Lock className="w-5 h-5" />}
          >
            PROCEED TO LOCK 01
          </FuturisticButton>

          <FuturisticButton
            variant="outline"
            size="md"
            onClick={handleReturnLobby}
            icon={<ArrowLeft className="w-4 h-4" />}
          >
            RETURN TO COMMAND LOBBY
          </FuturisticButton>
        </div>
      </GlassPanel>
    </div>
  );
};
