import React, { useState } from 'react';
import { ShieldAlert, ArrowRight, Cpu, ArrowLeft, Activity } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';

export const AdvancedLevel01Screen: React.FC = () => {
  const { state, resetMission, playSound } = useGame();

  const [hasStarted, setHasStarted] = useState(false);

  const handleBeginAnalysis = () => {
    playSound('click');
    playSound('facility_scan');
    setHasStarted(true);
  };

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000] font-mono">
      {/* Background Glow FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.45)_0%,rgba(5,0,0,0.98)_85%)]" />
      </div>

      {/* Top Telemetry Header */}
      <header className="relative z-20 w-full max-w-4xl flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#050000]/85 border border-red-500/30 backdrop-blur-md shadow-xl text-xs">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-red-400 animate-ping" />
          <span className="font-tech text-xs md:text-sm font-bold tracking-widest text-slate-200 uppercase">
            ADVANCED MODE // LEVEL 01 — STATISTICAL INTELLIGENCE
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs text-red-300">
            <span>LEVELS:</span>
            <strong className="text-white">0 / 4</strong>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs text-red-300">
            <span>LOCKS:</span>
            <strong className="text-red-400 font-bold">0 / 5</strong>
          </div>

          <div className="flex items-center gap-1 text-slate-400">
            <ShieldAlert className="w-4 h-4 text-red-400" />
            <span>PLAYER: <strong className="text-white">{state.player.name}</strong></span>
          </div>
        </div>
      </header>

      {/* Main Chamber Container */}
      <main className="relative z-10 max-w-2xl w-full my-auto py-6">
        <GlassPanel
          title="LEVEL 01 // STATISTICAL INTELLIGENCE"
          subtitle="ADVANCED STATISTICAL REASONING"
          badge={<StatusBadge status="SYSTEM STANDBY" variant="violet" />}
          glowColor="red"
          className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
        >
          <div className="mx-auto w-20 h-20 rounded-full bg-red-950 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.6)] animate-pulse">
            <Activity className="w-10 h-10 text-red-300" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-tech text-red-400 font-bold tracking-widest uppercase block">
              STATISTICAL INTELLIGENCE CORE
            </span>
            <h2 className="font-tech text-3xl font-black text-white uppercase tracking-wider">
              ADVANCED ANALYSIS REQUIRED
            </h2>
            <p className="text-xs text-slate-300">
              Chambers are online. Awaiting analyst initiation for Level 01 intelligence tasks.
            </p>
          </div>

          {hasStarted ? (
            <div className="p-4 rounded-xl bg-red-950/90 border border-red-500/40 text-center space-y-3 animate-[fadeIn_0.4s_ease-out]">
              <div className="flex items-center justify-center gap-2 text-red-300 font-tech font-bold text-sm">
                <Cpu className="w-5 h-5 text-red-400 animate-spin" />
                <span>ADVANCED LEVEL 01 PUZZLE SYSTEM READY</span>
              </div>
              <p className="text-xs text-slate-300">
                ADVANCED LEVEL 01 QUESTIONS AND LOCK 01 CHALLENGES WILL BE INITIALIZED IN PART 21.
              </p>
            </div>
          ) : (
            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="violet"
                size="lg"
                onClick={handleBeginAnalysis}
                icon={<ArrowRight className="w-5 h-5" />}
              >
                BEGIN ANALYSIS
              </FuturisticButton>
            </div>
          )}

          <div className="pt-2 border-t border-red-950 flex justify-between items-center text-xs text-slate-400">
            <button onClick={() => { playSound('click'); resetMission(); }} className="flex items-center gap-1 hover:text-red-300 transition-colors">
              <ArrowLeft className="w-4 h-4" /> RETURN TO LOBBY
            </button>
            <span>ADVANCED MODE // STAGE 20</span>
          </div>
        </GlassPanel>
      </main>

      {/* Atmospheric Footer */}
      <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
        <div>STATISTICAL INTELLIGENCE CORE // ACTIVE</div>
        <div className="text-red-400 font-bold uppercase">"ADVANCED FACILITY"</div>
        <div>STATUS // STANDBY</div>
      </footer>
    </div>
  );
};
