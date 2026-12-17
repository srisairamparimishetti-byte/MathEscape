import React, { useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { Level04IntroCinematic } from './Level04IntroCinematic';
import { Level04Challenge01Visual } from './Level04Challenge01Visual';
import { Lock04Chamber } from '../lock/Lock04Chamber';
import { Level04Challenge02Visual } from './Level04Challenge02Visual';
import { Level04FinalEscapeLock } from './Level04FinalEscapeLock';
import { RookieMissionComplete } from '../rookie/RookieMissionComplete';
import { SingleVideoCutsceneScreen } from '../ui/SingleVideoCutsceneScreen';
import { DealConfirmationModal } from './DealConfirmationModal';
import { EnemyKillingArenaModal } from './EnemyKillingArenaModal';
import { FinalCodeConfirmationModal } from './FinalCodeConfirmationModal';

export const Level04Screen: React.FC = () => {
  const { state, addCodeFragment } = useGame();

  // Internal Level 4 progression phase
  const [phase, setPhase] = useState<'VIDEO_20' | 'VIDEO_21' | 'VIDEO_22' | 'VIDEO_23' | 'VIDEO_24' | 'VIDEO_25' | 'DEAL_CONFIRMATION' | 'ENEMY_ARENA' | 'VIDEO_26' | 'VIDEO_27' | 'FINAL_CODE_CONFIRMATION' | 'LOCK_05' | 'VIDEO_28' | 'VIDEO_29' | 'INTRO' | 'CHALLENGE_01' | 'LOCK_04' | 'CHALLENGE_02' | 'MISSION_COMPLETE'>('VIDEO_20');

  if (phase === 'VIDEO_20') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-20.mp4"
        trimEndSeconds={4}
        onComplete={() => setPhase('VIDEO_21')}
      />
    );
  }

  if (phase === 'VIDEO_21') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-21.mp4"
        trimEndSeconds={3}
        onComplete={() => setPhase('VIDEO_22')}
      />
    );
  }

  if (phase === 'VIDEO_22') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-22.mp4"
        playbackRate={1.5}
        onComplete={() => setPhase('CHALLENGE_01')}
      />
    );
  }

  if (phase === 'VIDEO_23') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-23.mp4"
        trimStartSeconds={3}
        onComplete={() => setPhase('VIDEO_24')}
      />
    );
  }

  if (phase === 'VIDEO_24') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-24.mp4"
        onComplete={() => setPhase('VIDEO_25')}
      />
    );
  }

  if (phase === 'VIDEO_25') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-25.mp4"
        trimEndSeconds={3.5}
        onComplete={() => setPhase('DEAL_CONFIRMATION')}
      />
    );
  }

  if (phase === 'DEAL_CONFIRMATION') {
    return <DealConfirmationModal onAccept={() => setPhase('ENEMY_ARENA')} />;
  }

  if (phase === 'ENEMY_ARENA') {
    return <EnemyKillingArenaModal onArenaComplete={() => setPhase('VIDEO_26')} />;
  }

  if (phase === 'VIDEO_26') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-26.mp4"
        trimStartSeconds={4.5}
        onComplete={() => setPhase('VIDEO_27')}
      />
    );
  }

  if (phase === 'VIDEO_27') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-27.mp4"
        onComplete={() => setPhase('FINAL_CODE_CONFIRMATION')}
      />
    );
  }

  if (phase === 'FINAL_CODE_CONFIRMATION') {
    return <FinalCodeConfirmationModal onAccept={() => setPhase('LOCK_05')} />;
  }

  if (phase === 'LOCK_05') {
    return (
      <Level04FinalEscapeLock
        onEscapeComplete={() => {
          setPhase('VIDEO_28');
        }}
      />
    );
  }

  if (phase === 'VIDEO_28') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-28.mp4"
        trimEndSeconds={5}
        onComplete={() => setPhase('VIDEO_29')}
      />
    );
  }

  if (phase === 'VIDEO_29') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-29.mp4"
        trimStartSeconds={4}
        trimEndSeconds={4}
        onComplete={() => setPhase('MISSION_COMPLETE')}
      />
    );
  }

  if (phase === 'INTRO') {
    return <Level04IntroCinematic onComplete={() => setPhase('CHALLENGE_01')} />;
  }

  if (phase === 'MISSION_COMPLETE') {
    return <RookieMissionComplete />;
  }

  if (phase === 'LOCK_04') {
    return (
      <Lock04Chamber
        onUnlocked={() => {
          setPhase('CHALLENGE_02');
        }}
      />
    );
  }

  const activeLockNumber = phase === 'CHALLENGE_02' ? 5 : 4;
  const activePuzzleIndex = phase === 'CHALLENGE_02' ? 2 : 1;

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000]/85 font-mono">
      {/* Level 04 Header HUD */}
      <header className="w-full max-w-4xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-ping" />
          <span className="font-tech text-xs font-bold tracking-widest text-slate-200 uppercase">
            {state.selectedDifficulty} PROTOCOL // LEVEL 04 OF 04 — STATISTICAL LAB
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono">
            <span className="text-slate-400">CHALLENGE:</span>
            <span className="text-red-300 font-bold">0{activePuzzleIndex} / 02</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-red-300">
            <span>SECURITY:</span>
            <span className="font-bold text-red-400">LOCK 0{activeLockNumber} / 05</span>
          </div>

          <div className="hidden sm:flex items-center gap-1 text-slate-400">
            <ShieldAlert className="w-4 h-4 text-red-400 animate-pulse" />
            <span>PLAYER: <strong className="text-white">{state.player.name}</strong></span>
          </div>
        </div>
      </header>

      {/* Main Challenge Visualizers */}
      <main className="my-auto max-w-4xl w-full py-4">
        {phase === 'CHALLENGE_01' && (
          <Level04Challenge01Visual
            onSuccess={(code) => {
              addCodeFragment('l4-p1', code, 'MANUFACTURER CLAIM', 1);
              setPhase('VIDEO_23');
            }}
          />
        )}

        {phase === 'CHALLENGE_02' && (
          <Level04Challenge02Visual
            onSuccess={(code) => {
              addCodeFragment('l4-p2', code, 'COMBINED STATISTICS', 2);
              setPhase('LOCK_05');
            }}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-400 border-t border-red-500/10 pt-3">
        <div>ZONE 04 // STATISTICAL LAB</div>
        <div className="text-red-400/80 font-bold uppercase">"WHERE EVERY NUMBER MATTERS."</div>
        <div>FINAL {state.selectedDifficulty} EVALUATION</div>
      </footer>
    </div>
  );
};
