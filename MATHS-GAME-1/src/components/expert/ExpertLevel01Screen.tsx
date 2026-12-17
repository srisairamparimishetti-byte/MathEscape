import React, { useState, useEffect } from 'react';
import { ShieldAlert, Cpu, ArrowRight, Zap, CheckCircle2, Lock, Terminal } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';

export const ExpertLevel01Screen: React.FC = () => {
  const { state, playSound } = useGame();

  const [hasStartedChamber, setHasStartedChamber] = useState<boolean>(false);
  const [isPlaceholderReady, setIsPlaceholderReady] = useState<boolean>(false);

  useEffect(() => {
    playSound('facility_scan');
  }, [playSound]);

  const handleBeginAnalysis = () => {
    playSound('click');
    playSound('facility_scan');
    setIsPlaceholderReady(true);
  };

  // Chamber Entry Sequence / Introductory Teaser Banner
  if (!hasStartedChamber) {
    return (
      <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#030005] font-mono">
        {/* Dark Crimson Particle Grid Background */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.35)_0%,rgba(3,0,5,0.98)_85%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100%_6px] opacity-40 pointer-events-none" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-600/10 rounded-full blur-3xl animate-pulse" />
        </div>

        {/* Top Telemetry Header */}
        <header className="relative z-20 w-full max-w-4xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
            <span className="font-tech text-xs font-bold tracking-widest text-slate-100 uppercase">
              STATISTICAL OMEGA FACILITY // LEVEL 01
            </span>
          </div>
          <div className="text-red-400 font-bold font-tech">LEVEL 01 INITIALIZING...</div>
        </header>

        {/* Level Intro Container */}
        <main className="relative z-10 my-auto max-w-xl w-full">
          <GlassPanel
            title="EXPERT LEVEL 01 // OMEGA STATISTICS"
            subtitle="ADVANCED STATISTICAL REASONING"
            badge={<StatusBadge status="EXPERT" variant="red" />}
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
          >
            {/* Central Node Icon */}
            <div className="relative mx-auto w-28 h-28 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-red-500/60 animate-[spin_12s_linear_infinite]" />
              <div className="w-20 h-20 rounded-full bg-red-950 border-2 border-red-500 flex items-center justify-center shadow-[0_0_40px_rgba(220,38,38,0.7)] animate-pulse">
                <Cpu className="w-10 h-10 text-red-400" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech text-red-400 font-bold tracking-widest block uppercase">
                MASTER ANALYSIS SYSTEM ONLINE
              </span>
              <h2 className="font-tech text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-red-500 uppercase tracking-wider">
                OMEGA STATISTICS
              </h2>
              <p className="text-xs text-slate-300">
                ADVANCED STATISTICAL REASONING // LEVEL 01 INITIALIZATION COMPLETE
              </p>
            </div>

            {/* Chamber Telemetry Box */}
            <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono text-xs space-y-3">
              <div className="text-center text-red-400 font-tech font-bold border-b border-red-950 pb-2 uppercase">
                CHAMBER ENVIRONMENT SPECIFICATIONS
              </div>

              <div className="grid grid-cols-2 gap-2 font-tech text-[11px]">
                <div className="p-2 rounded bg-red-950/40 border border-red-500/30 text-slate-200">
                  <span className="text-slate-400 block text-[10px]">FACILITY</span>
                  <strong>STATISTICAL OMEGA</strong>
                </div>
                <div className="p-2 rounded bg-red-950/40 border border-red-500/30 text-slate-200">
                  <span className="text-slate-400 block text-[10px]">ROLE</span>
                  <strong className="text-red-400">MASTER ANALYST</strong>
                </div>
                <div className="p-2 rounded bg-red-950/40 border border-red-500/30 text-slate-200">
                  <span className="text-slate-400 block text-[10px]">LEVEL PROGRESS</span>
                  <strong className="text-white">0 / 4</strong>
                </div>
                <div className="p-2 rounded bg-red-950/40 border border-red-500/30 text-slate-200">
                  <span className="text-slate-400 block text-[10px]">LOCK PROGRESS</span>
                  <strong className="text-white">0 / 5</strong>
                </div>
              </div>

              <div className="p-2.5 rounded bg-red-900/30 border border-red-500/40 text-center text-red-300 font-tech text-xs uppercase tracking-widest">
                "OMEGA CORE READY. ENTER THE MASTER CHAMBER."
              </div>
            </div>

            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="danger"
                size="lg"
                onClick={() => {
                  playSound('click');
                  playSound('facility_scan');
                  setHasStartedChamber(true);
                }}
                icon={<ArrowRight className="w-5 h-5" />}
              >
                ENTER LEVEL 01 CHAMBER
              </FuturisticButton>
            </div>
          </GlassPanel>
        </main>

        {/* Footer */}
        <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
          <div>STATISTICAL OMEGA FACILITY // SECTOR 01</div>
          <div className="text-red-400 font-bold uppercase">LEVEL 01 INITIALIZING</div>
          <div>STATUS // READY</div>
        </footer>
      </div>
    );
  }

  // Active Omega Statistics Chamber (Level 01 Placeholder)
  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#030005] font-mono">
      {/* Background Lighting FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.4)_0%,rgba(3,0,5,0.98)_80%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100%_6px] opacity-40 pointer-events-none" />
      </div>

      {/* EXPERT TOP HUD */}
      <header className="relative z-20 w-full max-w-4xl flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#050000]/85 border border-red-500/30 backdrop-blur-md shadow-xl font-mono text-xs">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
          <span className="font-tech text-xs md:text-sm font-bold tracking-widest text-slate-100 uppercase">
            STATISTICAL OMEGA FACILITY
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-red-950/80 border border-red-500/30 text-xs font-mono text-red-300">
            <span>LEVEL:</span>
            <strong className="text-white font-tech">01 / 04</strong>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-slate-300">
            <span>LOCKS:</span>
            <strong className="text-red-400 font-bold">0 / 5</strong>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-red-400">
            <ShieldAlert className="w-4 h-4 text-red-400" />
            <span>ROLE:</span>
            <strong className="text-white font-tech">MASTER ANALYST</strong>
          </div>

          <div className="flex items-center gap-1 text-slate-400">
            <span>PLAYER: <strong className="text-white">{state.player.name}</strong></span>
          </div>

          <div className="flex items-center gap-1 text-red-300 font-bold">
            <Zap className="w-4 h-4 text-red-400" />
            <span>{state.player.totalXP} XP</span>
          </div>
        </div>
      </header>

      {/* Main Omega Statistics Chamber */}
      <main className="relative z-10 max-w-xl w-full my-auto py-4">
        <GlassPanel
          title="LEVEL 01 // OMEGA STATISTICS"
          subtitle="ADVANCED STATISTICAL REASONING"
          badge={<StatusBadge status="EXPERT" variant="red" />}
          glowColor="red"
          className="text-center space-y-6"
        >
          {/* Analysis Terminal Icon */}
          <div className="mx-auto w-20 h-20 rounded-full bg-red-950/90 border-2 border-red-500 flex items-center justify-center shadow-[0_0_35px_rgba(220,38,38,0.7)]">
            <Terminal className="w-10 h-10 text-red-400 animate-pulse" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-tech text-red-400 font-bold tracking-widest block uppercase">
              MASTER ANALYSIS REQUIRED
            </span>
            <h2 className="font-tech text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">
              OMEGA ANALYSIS CORE
            </h2>
            <p className="text-xs text-slate-300 font-mono">
              STATUS: WAITING FOR INPUT // CHALLENGE SYSTEM INITIALIZED
            </p>
          </div>

          {/* Chamber HUD Panel */}
          <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono text-xs space-y-3">
            <div className="text-red-400 font-tech font-bold border-b border-red-950 pb-2 flex justify-between items-center">
              <span>EXPERT SYSTEM TELEMETRY:</span>
              <span className="text-red-400 flex items-center gap-1">
                <Lock className="w-3.5 h-3.5" /> LOCK 01 STANDBY
              </span>
            </div>

            <div className="space-y-2 text-slate-300 text-[11px]">
              <div className="flex items-center justify-between p-2 rounded bg-red-950/30 border border-red-500/20">
                <span>FACILITY SECTOR:</span>
                <span className="text-white font-bold">OMEGA CHAMBER 01</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-red-950/30 border border-red-500/20">
                <span>PRIMARY TOPIC:</span>
                <span className="text-red-300 font-bold">ADVANCED STATISTICAL REASONING</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-red-950/30 border border-red-500/20">
                <span>SYSTEM STATUS:</span>
                <span className="text-rose-400 font-bold">READY FOR PART 27</span>
              </div>
            </div>

            {isPlaceholderReady && (
              <div className="p-3 rounded bg-red-950/60 border border-red-500/50 text-center font-tech space-y-1 animate-[fadeIn_0.3s_ease-out]">
                <div className="text-xs text-red-400 font-bold uppercase tracking-widest flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-rose-400" /> EXPERT LEVEL 01 SYSTEM READY
                </div>
                <div className="text-xs text-white">
                  STATISTICAL ANALYSIS MODULE ONLINE // READY FOR CHALLENGE 01
                </div>
              </div>
            )}
          </div>

          {!isPlaceholderReady && (
            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="danger"
                size="lg"
                onClick={handleBeginAnalysis}
                icon={<ArrowRight className="w-5 h-5" />}
              >
                BEGIN OMEGA ANALYSIS
              </FuturisticButton>
            </div>
          )}
        </GlassPanel>
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
        <div>STATISTICAL OMEGA FACILITY // EXPERT MODE</div>
        <div className="text-red-400 font-bold uppercase">LEVEL 01 // OMEGA STATISTICS</div>
        <div>STATUS // ACTIVE</div>
      </footer>
    </div>
  );
};
