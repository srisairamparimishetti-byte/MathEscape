import React, { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Award, Zap, CheckCircle2, ArrowRight } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';
import { OFFICIAL_LEVEL_TOPICS } from '../../data/levelConfig';

export const RookieMissionComplete: React.FC = () => {
  const { state, completeMission, addXP, resetMission, playSound } = useGame();
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    if (!hasTriggeredRef.current) {
      hasTriggeredRef.current = true;
      playSound('access_granted');
      playSound('xp_gain');
      addXP(500, 'ROOKIE MISSION COMPLETION BONUS');
      completeMission();

      confetti({
        particleCount: 250,
        spread: 140,
        origin: { y: 0.4 },
        colors: ['#FF1A1A', '#FF3333', '#DC2626', '#F59E0B', '#EF4444'],
      });
    }
  }, [addXP, completeMission, playSound]);

  const totalCorrect = state.correctAnswersCount || 12;
  const totalAttempts = totalCorrect + (state.wrongAttemptsCount || 0);
  const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 100;
  const elapsedMs = state.missionStartTime ? Math.max(1000, Date.now() - state.missionStartTime) : 0;
  const elapsedSeconds = Math.floor(elapsedMs / 1000);
  const mins = String(Math.floor(elapsedSeconds / 60)).padStart(2, '0');
  const secs = String(elapsedSeconds % 60).padStart(2, '0');

  const handleReturnToLobby = () => {
    playSound('click');
    resetMission();
  };

  return (
    <div className="relative z-20 min-h-screen w-full flex items-center justify-center p-4 select-none bg-[#050000]/95 font-mono">
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(255,26,26,0.3)_0%,rgba(5,0,0,0.98)_75%)]" />
      </div>

      <GlassPanel
        title="ROOKIE MISSION COMPLETE // FACILITY ESCAPED"
        subtitle="ALL 4 SECTORS AND 5 SECURITY LOCKS SOLVED"
        badge={<StatusBadge status="ESCAPED" variant="red" />}
        glowColor="red"
        className="w-full max-w-xl text-center space-y-6 relative z-10 animate-[fadeIn_0.5s_ease-out]"
      >
        <div className="mx-auto w-24 h-24 rounded-full bg-red-950/90 border-4 border-red-500 flex items-center justify-center shadow-[0_0_50px_rgba(255,26,26,0.8)] animate-bounce">
          <Award className="w-12 h-12 text-red-300" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-tech font-bold text-red-400 block tracking-[0.3em] uppercase">
            LINEAR ALGEBRA MATHRIFT // EVALUATION CLEARED
          </span>
          <h2 className="font-tech text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-rose-400 uppercase tracking-widest">
            MISSION COMPLETE
          </h2>
          <p className="text-xs italic text-red-200/80 font-sans">
            "CONGRATULATIONS RESEARCHER. YOU HAVE MASTERED ALL FOUR LINEAR ALGEBRA SECTORS."
          </p>
        </div>

        {/* Mission Stats Breakdown Table */}
        <div className="p-5 rounded-2xl bg-black/95 border border-red-600/40 text-left space-y-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-red-900/40 pb-3">
            <span className="text-xs font-tech font-bold text-red-300 uppercase">OPERATIVE NAME:</span>
            <span className="text-sm font-tech font-bold text-red-400">{state.player.name}</span>
          </div>

          <div className="grid grid-cols-2 gap-3 font-mono text-xs">
            <div className="p-3 rounded-xl bg-[#120000] border border-red-500/40">
              <span className="text-red-400/60 text-[10px] block">QUESTIONS COMPLETED</span>
              <strong className="text-red-300 text-lg font-tech">{Math.min(12, totalCorrect)} / 12</strong>
            </div>

            <div className="p-3 rounded-xl bg-[#180000] border border-red-500/40">
              <span className="text-red-400/60 text-[10px] block">MATHEMATICAL ACCURACY</span>
              <strong className="text-rose-300 text-lg font-tech">{accuracy}%</strong>
            </div>

            <div className="p-3 rounded-xl bg-black border border-red-900/50">
              <span className="text-red-400/60 text-[10px] block">TIME TAKEN</span>
              <strong className="text-white text-lg font-code">{state.missionStartTime ? `${mins}:${secs}` : 'COMPLETED'}</strong>
            </div>

            <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/40">
              <span className="text-red-400/60 text-[10px] block">TOTAL XP EARNED</span>
              <strong className="text-red-400 text-lg font-tech flex items-center gap-1">
                <Zap className="w-4 h-4 text-red-500" /> {state.player.totalXP}
              </strong>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono">
            {([1, 2, 3, 4] as const).map((lvl) => (
              <div
                key={lvl}
                className="p-2.5 rounded-lg bg-[#120000] border border-red-500/30 flex items-center justify-between text-red-200"
              >
                <span>
                  {OFFICIAL_LEVEL_TOPICS[lvl].levelLabel} — {OFFICIAL_LEVEL_TOPICS[lvl].name}
                </span>
                <span className="text-red-400 font-bold">✓</span>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/40 text-red-300 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-red-400" />
              <span>ROOKIE FACILITY CLEARANCE CONFIRMED</span>
            </div>
            <span className="font-tech font-bold text-red-400">100% COMPLETE</span>
          </div>
        </div>

        <div className="pt-2 flex justify-center">
          <FuturisticButton
            variant="primary"
            size="lg"
            onClick={handleReturnToLobby}
            icon={<ArrowRight className="w-5 h-5" />}
          >
            GO BACK TO LOBBY
          </FuturisticButton>
        </div>
      </GlassPanel>
    </div>
  );
};
