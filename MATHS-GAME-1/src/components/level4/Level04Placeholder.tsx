import React from 'react';
import { Cpu, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';

export const Level04Placeholder: React.FC = () => {
  const { state, setPhase, playSound, resetMission } = useGame();

  const handleBeginChallenge = () => {
    playSound('click');
    setPhase('PUZZLE');
  };

  return (
    <div className="relative z-10 min-h-screen w-full flex items-center justify-center p-4 select-none bg-[#050000]/90 font-mono">
      <GlassPanel
        title="STATISTICAL LAB // LEVEL 04 ACTIVE"
        subtitle="FINAL ROOKIE STATISTICAL EVALUATION"
        badge={<StatusBadge status="READY FOR PART 13" variant="red" />}
        glowColor="red"
        className="w-full max-w-2xl text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
      >
        <div className="mx-auto w-20 h-20 rounded-full bg-red-950/70 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.6)] animate-pulse">
          <Cpu className="w-10 h-10 text-red-300" />
        </div>

        <div className="space-y-2">
          <h2 className="font-tech text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-rose-300 uppercase tracking-widest">
            STATISTICAL LAB INITIALIZED
          </h2>
          <p className="text-xs text-red-300 font-bold tracking-widest uppercase">
            FINAL ROOKIE PROTOCOL // STATISTICAL SYSTEMS ONLINE
          </p>
        </div>

        {/* Level 4 Telemetry Status Card */}
        <div className="p-5 rounded-2xl bg-[#050000]/90 border border-red-500/30 text-left space-y-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-red-950 pb-3">
            <span className="text-xs font-tech font-bold text-slate-400 block uppercase">FACILITY CLEARANCE:</span>
            <span className="text-xs font-tech font-bold text-red-400 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> TOTAL XP: {state.player.totalXP}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-center space-y-2">
            <span className="text-xs font-tech font-bold text-red-300 block tracking-wider uppercase">
              STATUS: WAITING FOR TEST DATA...
            </span>
            <p className="text-xs text-slate-300">
              The Statistical Lab combines Central Tendency, Empirical Probability, and Hypothesis Significance into the final Rookie master escape cipher.
            </p>
          </div>

          <div className="p-3 rounded bg-red-950/40 border border-red-500/40 text-rose-300 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-rose-400" />
              <span>READY FOR PART 13 CHALLENGES</span>
            </div>
            <span className="font-tech font-bold text-rose-400">OPERATIONAL</span>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <FuturisticButton
            variant="primary"
            size="lg"
            onClick={handleBeginChallenge}
            icon={<ArrowRight className="w-5 h-5" />}
          >
            BEGIN FINAL CHALLENGE (PART 13)
          </FuturisticButton>

          <FuturisticButton
            variant="outline"
            size="md"
            onClick={() => { playSound('click'); resetMission(); }}
          >
            RETURN TO COMMAND LOBBY
          </FuturisticButton>
        </div>
      </GlassPanel>
    </div>
  );
};
