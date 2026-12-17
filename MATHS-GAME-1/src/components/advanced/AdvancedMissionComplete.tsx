import React, { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Award, Zap, CheckCircle2, ArrowRight } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';

export const AdvancedMissionComplete: React.FC = () => {
  const { state, completeMission, addXP, resetMission, playSound } = useGame();
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    if (!hasTriggeredRef.current) {
      hasTriggeredRef.current = true;
      playSound('access_granted');
      playSound('xp_gain');

      // Add Advanced Mission completion bonus (+500 XP) and set mission complete (increments escapes by 1)
      addXP(500, 'ADVANCED MISSION COMPLETE BONUS');
      completeMission();

      confetti({
        particleCount: 350,
        spread: 160,
        origin: { y: 0.4 },
        colors: ['#DC2626', '#FF1A1A', '#D946EF', '#FF3333', '#F59E0B'],
      });
    }
  }, [completeMission, addXP, playSound]);

  const handleReturnToLobby = () => {
    playSound('click');
    resetMission();
  };

  return (
    <div className="relative z-20 min-h-screen w-full flex items-center justify-center p-4 select-none bg-[#050000]/95 font-mono">
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(255,26,26,0.35)_0%,rgba(3,6,23,0.98)_75%)]" />
      </div>

      <GlassPanel
        title="ADVANCED MISSION COMPLETE // FACILITY ESCAPED"
        subtitle="ALL 4 SECTORS AND 5 SECURITY LOCKS MASTERED"
        badge={<StatusBadge status="ESCAPED" variant="violet" />}
        glowColor="red"
        className="w-full max-w-xl text-center space-y-6 relative z-10 animate-[fadeIn_0.5s_ease-out]"
      >
        <div className="mx-auto w-24 h-24 rounded-full bg-red-950/80 border-4 border-red-400 flex items-center justify-center shadow-[0_0_50px_rgba(255,26,26,0.8)] animate-bounce">
          <Award className="w-12 h-12 text-red-300" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-tech font-bold text-red-400 block tracking-[0.3em] uppercase">
            ADVANCED STATISTICAL INTELLIGENCE DIVISION // MISSION COMPLETE
          </span>
          <h2 className="font-tech text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-red-300 uppercase tracking-widest">
            YOU ESCAPED
          </h2>
          <p className="text-xs italic text-slate-300 font-sans">
            "CONGRATULATIONS ANALYST. STATISTICAL INTELLIGENCE OVERRIDE SUCCESSFUL."
          </p>
          <div className="text-[10px] font-tech font-bold text-red-300 uppercase tracking-[0.4em]">
            THINK. CALCULATE. UNLOCK. ESCAPE.
          </div>
        </div>

        {/* Mission Stats Breakdown Table */}
        <div className="p-5 rounded-2xl bg-[#050000]/90 border border-red-500/40 text-left space-y-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-red-950 pb-3">
            <span className="text-xs font-tech font-bold text-slate-300 uppercase">OPERATIVE NAME:</span>
            <span className="text-sm font-tech font-bold text-red-300">{state.player.name}</span>
          </div>

          <div className="grid grid-cols-2 gap-3 font-mono text-xs">
            <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/30">
              <span className="text-slate-400 text-[10px] block">LEVELS CLEARED</span>
              <strong className="text-red-300 text-lg font-tech">4 / 4</strong>
            </div>

            <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/30">
              <span className="text-slate-400 text-[10px] block">LOCKS UNLOCKED</span>
              <strong className="text-red-300 text-lg font-tech">5 / 5</strong>
            </div>

            <div className="p-3 rounded-xl bg-[#100000] border border-red-900/50">
              <span className="text-slate-400 text-[10px] block">FINAL ACCESS CODE</span>
              <strong className="text-white text-base sm:text-lg font-code">50502812</strong>
            </div>

            <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/30">
              <span className="text-slate-400 text-[10px] block">TOTAL XP EARNED</span>
              <strong className="text-rose-400 text-lg font-tech flex items-center gap-1">
                <Zap className="w-4 h-4" /> {state.player.totalXP}
              </strong>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/40 text-red-300 text-xs space-y-1">
            <div className="font-tech font-bold text-red-400 uppercase flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-red-400" /> ANALYTICAL SYSTEMS MASTERED:
            </div>
            <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-300 pl-5 font-tech">
              <div>✓ Statistical Intelligence</div>
              <div>✓ Probability Matrix</div>
              <div>✓ Inference Core</div>
              <div>✓ Intelligence Override</div>
            </div>
          </div>
        </div>

        <div className="pt-2 flex justify-center">
          <FuturisticButton
            variant="violet"
            size="lg"
            onClick={handleReturnToLobby}
            icon={<ArrowRight className="w-5 h-5" />}
          >
            RETURN TO MISSION CORE
          </FuturisticButton>
        </div>
      </GlassPanel>
    </div>
  );
};
