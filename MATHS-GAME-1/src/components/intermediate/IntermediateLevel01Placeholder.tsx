import React, { useState } from 'react';
import { Cpu, ShieldAlert, Zap, ArrowRight, Activity, ArrowLeft } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';

export const IntermediateLevel01Placeholder: React.FC = () => {
  const { state, playSound, resetMission } = useGame();
  const [showStoryHook, setShowStoryHook] = useState(false);

  const handleBeginAnalysis = () => {
    playSound('click');
    playSound('facility_scan');
    setShowStoryHook(true);
  };

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000] font-mono">
      {/* Industrial Lighting Background FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(153,27,27,0.4)_0%,rgba(5,0,0,0.98)_80%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(255,26,26,0.06)_50%,transparent_100%)] bg-[length:100%_20px]" />
      </div>

      {/* Top Intermediate Telemetry HUD */}
      <header className="relative z-20 w-full max-w-5xl flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#050000]/85 border border-red-500/30 backdrop-blur-md shadow-xl text-xs">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-red-400 animate-ping" />
          <span className="font-tech text-xs md:text-sm font-bold tracking-widest text-slate-200 uppercase">
            STATISTICAL ESCAPE ROOM // INTERMEDIATE MODE
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 text-red-300 font-tech">
            <ShieldAlert className="w-4 h-4 text-red-400" />
            <span>PLAYER: <strong className="text-white">{state.player.name}</strong></span>
          </div>

          <div className="flex items-center gap-1.5 text-red-400 font-bold bg-red-950/60 px-3 py-1 rounded border border-red-500/30">
            <Zap className="w-3.5 h-3.5 text-red-300" /> XP: {state.player.totalXP}
          </div>

          <div className="flex items-center gap-2 px-3 py-1 rounded bg-[#050000]/90 border border-red-950 text-slate-300">
            <span>LEVEL 01 / 04</span>
            <span className="text-slate-600">|</span>
            <span className="text-red-400 font-bold">LOCK 01 / 05</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 my-auto max-w-2xl w-full">
        {showStoryHook ? (
          <GlassPanel
            title="SYSTEM ANOMALY DETECTED // PART 15 SETUP"
            subtitle="INDUSTRIAL OPERATIONS ANALYZER ACTIVATED"
            badge={<StatusBadge status="ANOMALY DETECTED" variant="red" />}
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
          >
            <div className="mx-auto w-20 h-20 rounded-full bg-red-950 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.6)] animate-pulse">
              <Activity className="w-10 h-10 text-red-300" />
            </div>

            <div className="space-y-3 p-4 rounded-xl bg-[#050000]/90 border border-red-500/40 text-left font-mono text-xs text-red-200">
              <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
                <span>CENTRAL OPERATIONS MACHINE: ONLINE</span>
                <span className="text-amber-400">ANOMALY DETECTED</span>
              </div>
              <p>STATISTICAL PATTERN DETECTED IN SECTOR 01 PRESSURE DISPERSION SENSORS.</p>
              <div className="p-3 rounded bg-red-950/50 border border-red-400/40 text-center font-tech text-sm font-bold text-white">
                ANALYST INPUT REQUIRED FOR PART 15
              </div>
            </div>

            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <FuturisticButton
                variant="primary"
                size="lg"
                onClick={() => { playSound('click'); resetMission(); }}
              >
                RETURN TO LOBBY
              </FuturisticButton>
            </div>
          </GlassPanel>
        ) : (
          <GlassPanel
            title="INTERMEDIATE LEVEL 01 // STATISTICAL OPERATIONS"
            subtitle="INDUSTRIAL OPERATIONS CONTROL SECTOR"
            badge={<StatusBadge status="ANALYSIS ENGINE READY" variant="red" />}
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
          >
            <div className="mx-auto w-20 h-20 rounded-full bg-red-950/80 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.6)] animate-pulse">
              <Cpu className="w-10 h-10 text-red-300" />
            </div>

            <div className="space-y-2">
              <h2 className="font-tech text-3xl font-black text-white uppercase tracking-widest">
                STATISTICAL OPERATIONS
              </h2>
              <p className="text-xs text-red-300 font-bold uppercase tracking-wider">
                SYSTEM STATUS: ONLINE // SECURITY: ACTIVE
              </p>
            </div>

            {/* Industrial Data Stream Panel */}
            <div className="p-5 rounded-2xl bg-[#050000]/90 border border-red-500/30 text-left space-y-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-red-950 pb-3 text-xs font-mono">
                <span className="text-slate-400">DATA STREAM STATUS:</span>
                <span className="text-rose-400 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-400 animate-ping" /> STREAM DETECTED
                </span>
              </div>

              <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/30 text-center space-y-2">
                <span className="text-xs font-tech font-bold text-red-300 block tracking-widest uppercase">
                  WAITING FOR ANALYST INPUT...
                </span>
                <p className="text-xs text-slate-300 font-sans">
                  The Industrial Statistical Operations facility monitors dispersion, standard deviation, and standardized z-score variance.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <FuturisticButton
                variant="primary"
                size="lg"
                onClick={handleBeginAnalysis}
                icon={<ArrowRight className="w-5 h-5" />}
              >
                BEGIN ANALYSIS
              </FuturisticButton>

              <FuturisticButton
                variant="outline"
                size="md"
                onClick={() => { playSound('click'); resetMission(); }}
                icon={<ArrowLeft className="w-4 h-4" />}
              >
                RETURN TO LOBBY
              </FuturisticButton>
            </div>
          </GlassPanel>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-5xl flex items-center justify-between text-[11px] text-slate-400 border-t border-red-500/10 pt-3">
        <div>INTERMEDIATE PROTOCOL // SECTOR 01</div>
        <div className="text-red-400 font-bold uppercase">"STATISTICAL OPERATIONS FACILITY"</div>
        <div>STATUS // ACTIVE</div>
      </footer>
    </div>
  );
};
