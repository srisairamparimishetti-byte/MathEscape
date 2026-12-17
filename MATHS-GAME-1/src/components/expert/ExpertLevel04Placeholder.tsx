import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { StatusBadge } from '../ui/StatusBadge';

export const ExpertLevel04Placeholder: React.FC = () => {
  const { state } = useGame();

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#030005] font-mono">
      {/* Background Lighting FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.4)_0%,rgba(3,0,5,0.98)_80%)]" />
      </div>

      {/* Top Telemetry Header */}
      <header className="relative z-20 w-full max-w-4xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          <span className="font-tech text-xs font-bold tracking-widest text-slate-100 uppercase">
            STATISTICAL OMEGA FACILITY // SECTOR 04
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-red-300">
            <span>LEVELS:</span>
            <strong className="text-white">3 / 4</strong>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-rose-400">
            <span>LOCKS SOLVED:</span>
            <strong>3 / 5</strong>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 my-auto max-w-xl w-full">
        <GlassPanel
          title="LEVEL 04 // OMEGA OVERRIDE"
          subtitle="FINAL STATISTICAL INTELLIGENCE"
          badge={<StatusBadge status="LEVEL 04 STANDBY" variant="red" />}
          glowColor="red"
          className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
        >
          {/* Core Graphic */}
          <div className="mx-auto w-24 h-24 rounded-full bg-red-950/90 border-2 border-red-500 flex items-center justify-center shadow-[0_0_40px_rgba(220,38,38,0.8)]">
            <ShieldAlert className="w-12 h-12 text-red-400 animate-pulse" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-tech text-rose-400 font-bold tracking-widest block uppercase">
              LEVEL 03 COMPLETE // LOCK 03 BREACHED
            </span>
            <h2 className="font-tech text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-rose-400 uppercase tracking-wider">
              OMEGA OVERRIDE
            </h2>
            <p className="text-xs text-slate-300">
              FINAL ANALYTICAL CHAMBER DETECTED // LOCK 04 & LOCK 05 STANDBY
            </p>
          </div>

          {/* Telemetry Checklist */}
          <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono text-xs space-y-3">
            <div className="text-red-400 font-tech font-bold border-b border-red-950 pb-2 flex justify-between items-center">
              <span>PLAYER TELEMETRY:</span>
              <span className="text-red-300 font-bold">{state.player.name}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] font-tech">
              <div className="p-2 rounded bg-red-950/40 border border-red-500/30 text-slate-200">
                <span className="text-slate-400 block text-[10px]">TOTAL XP</span>
                <strong className="text-red-300">{state.player.totalXP} XP</strong>
              </div>
              <div className="p-2 rounded bg-red-950/40 border border-red-500/30 text-slate-200">
                <span className="text-slate-400 block text-[10px]">MISSION STATUS</span>
                <strong className="text-rose-400 uppercase">ACTIVE (3/4 LEVELS)</strong>
              </div>
            </div>

            <div className="p-2.5 rounded bg-red-950/80 border border-red-500/40 text-center font-tech text-xs text-red-300">
              "THE OMEGA FACILITY IS NOW FULLY AWAKE. THE FINAL TRIAL AWAITS."
            </div>
          </div>
        </GlassPanel>
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
        <div>STATISTICAL OMEGA FACILITY // LEVEL 04 STANDBY</div>
        <div className="text-red-400 font-bold uppercase">"OMEGA OVERRIDE"</div>
        <div>STATUS // STANDBY</div>
      </footer>
    </div>
  );
};
