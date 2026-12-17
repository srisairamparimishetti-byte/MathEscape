import React, { useEffect, useRef } from 'react';
import { Award, ShieldCheck, ArrowRight } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';

export const ExpertMissionCompleteScreen: React.FC = () => {
  const { state, addXP, setPhase, completeMission } = useGame();
  const hasRewardedRef = useRef<boolean>(false);

  useEffect(() => {
    if (!hasRewardedRef.current) {
      hasRewardedRef.current = true;
      // Award final mission completion XP (+500 XP)
      addXP(500, 'EXPERT MISSION ESCAPE COMPLETION');
      if (completeMission) {
        completeMission();
      }
    }
  }, [addXP, completeMission]);

  const handleReturnToLobby = () => {
    setPhase('LOBBY');
  };

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#020005] font-mono">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.35)_0%,rgba(2,0,5,0.99)_85%)]" />
      </div>

      {/* Top Header */}
      <header className="relative z-20 w-full max-w-4xl flex items-center justify-between text-xs text-rose-400 border-b border-red-500/20 pb-3">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-rose-400 animate-pulse" />
          <span className="font-tech text-xs font-bold tracking-widest text-slate-100 uppercase">
            EXPERT MISSION DEBRIEFING // FINAL ESCAPE
          </span>
        </div>
        <StatusBadge status="MISSION COMPLETE" variant="red" />
      </header>

      {/* Main Results Container */}
      <main className="relative z-10 my-auto max-w-2xl w-full py-4">
        <GlassPanel
          title="MISSION COMPLETE // OMEGA FACILITY ESCAPED"
          subtitle="ALL 4 LEVELS & 5 LOCKS BREACHED"
          glowColor="red"
          className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
        >
          {/* Trophy Crest */}
          <div className="mx-auto w-24 h-24 rounded-full bg-red-950/90 border-2 border-red-400 flex items-center justify-center shadow-[0_0_60px_rgba(255,26,26,0.7)] animate-bounce">
            <ShieldCheck className="w-12 h-12 text-rose-300" />
          </div>

          <div className="space-y-1">
            <span className="text-xs font-tech text-rose-400 font-bold tracking-widest block uppercase">
              EXPERT MODE MASTERED // MASTER ANALYST
            </span>
            <h2 className="font-tech text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-red-400 uppercase tracking-widest">
              MISSION COMPLETE
            </h2>
            <p className="text-xs text-slate-300">
              YOU SURVIVED AND ESCAPED THE STATISTICAL OMEGA FACILITY
            </p>
          </div>

          {/* Telemetry Breakdown Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-tech">
            <div className="p-3 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left">
              <span className="text-[10px] text-slate-400 block uppercase">PLAYER</span>
              <strong className="text-white text-sm truncate block">{state.player.name}</strong>
            </div>
            <div className="p-3 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left">
              <span className="text-[10px] text-slate-400 block uppercase">DIFFICULTY</span>
              <strong className="text-red-400 text-sm block">EXPERT</strong>
            </div>
            <div className="p-3 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left">
              <span className="text-[10px] text-slate-400 block uppercase">LEVELS</span>
              <strong className="text-rose-400 text-sm block">4 / 4 COMPLETE</strong>
            </div>
            <div className="p-3 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left">
              <span className="text-[10px] text-slate-400 block uppercase">TOTAL XP</span>
              <strong className="text-red-300 text-sm block">{state.player.totalXP} XP</strong>
            </div>
          </div>

          {/* Completed Levels List */}
          <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left space-y-3 font-mono text-xs">
            <div className="text-rose-400 font-tech font-bold border-b border-red-950 pb-2 uppercase text-center">
              EXPERT SECTOR COMPLETION RECORD
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] font-tech">
              <div className="p-2 rounded bg-red-950/30 border border-red-500/30 flex items-center justify-between text-slate-200">
                <span>✓ LEVEL 01: OMEGA STATISTICS</span>
                <span className="text-rose-400 font-bold">LOCK 01 ✓</span>
              </div>
              <div className="p-2 rounded bg-red-950/30 border border-red-500/30 flex items-center justify-between text-slate-200">
                <span>✓ LEVEL 02: PROBABILITY SINGULARITY</span>
                <span className="text-rose-400 font-bold">LOCK 02 ✓</span>
              </div>
              <div className="p-2 rounded bg-red-950/30 border border-red-500/30 flex items-center justify-between text-slate-200">
                <span>✓ LEVEL 03: INFERENCE JUDGMENT</span>
                <span className="text-rose-400 font-bold">LOCK 03 ✓</span>
              </div>
              <div className="p-2 rounded bg-red-950/30 border border-red-500/30 flex items-center justify-between text-slate-200">
                <span>✓ LEVEL 04: OMEGA OVERRIDE</span>
                <span className="text-rose-400 font-bold">LOCK 04 & 05 ✓</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex justify-center gap-4">
            <FuturisticButton
              variant="success"
              size="lg"
              onClick={handleReturnToLobby}
              icon={<ArrowRight className="w-5 h-5" />}
            >
              RETURN TO MISSION CORE ➔
            </FuturisticButton>
          </div>
        </GlassPanel>
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
        <div>STATISTICAL ESCAPE ROOM // FINAL DEBRIEFING</div>
        <div className="text-rose-400 font-bold uppercase">STATUS: ESCAPED</div>
        <div>ALL SECTORS COMPLETE</div>
      </footer>
    </div>
  );
};
