import React from 'react';
import { Cpu, ArrowRight, ShieldCheck, ArrowLeft, BarChart2, Network, Activity } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';

export const AdvancedLevel04Teaser: React.FC = () => {
  const { startLevel, resetMission, playSound } = useGame();

  const handleEnterLevel4 = () => {
    playSound('click');
    playSound('facility_scan');
    // Set level index to 4 (placeholder for Level 04)
    startLevel(4);
  };

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000] font-mono">
      {/* Background Glow FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.45)_0%,rgba(5,0,0,0.98)_85%)]" />
      </div>

      {/* Top Telemetry Header */}
      <header className="relative z-20 w-full max-w-5xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-ping" />
          <span className="font-tech text-xs font-bold tracking-widest text-slate-200 uppercase">
            ADVANCED PROTOCOL // LEVEL 04 TEASER
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-red-300">
            <span>LEVELS CLEARED:</span>
            <strong className="text-white">3 / 4</strong>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-rose-400">
            <span>LOCKS SOLVED:</span>
            <strong>3 / 5</strong>
          </div>
        </div>
      </header>

      {/* Main Teaser Container */}
      <main className="relative z-10 my-auto max-w-2xl w-full">
        <GlassPanel
          title="LEVEL 04 // INTELLIGENCE OVERRIDE"
          subtitle="INTEGRATED STATISTICAL ANALYSIS"
          badge={<StatusBadge status="CORE READY" variant="violet" />}
          glowColor="red"
          className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
        >
          <div className="mx-auto w-20 h-20 rounded-full bg-red-950 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.6)] animate-pulse">
            <Cpu className="w-10 h-10 text-red-300" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-tech text-red-400 font-bold tracking-widest block uppercase">
              LEVEL 03 COMPLETE // INFERENCE SYSTEM VERIFIED
            </span>
            <h2 className="font-tech text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-red-300 uppercase tracking-widest">
              INTELLIGENCE OVERRIDE
            </h2>
            <p className="text-xs text-red-300 font-mono">
              FINAL ANALYTICAL DIVISION DETECTED // INTEGRATED STATISTICAL CORE INITIALIZING...
            </p>
          </div>

          {/* Visual Chamber Environment Mockup */}
          <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono text-xs space-y-3">
            <div className="flex justify-between items-center border-b border-red-950 pb-2 text-red-400 font-tech font-bold">
              <span className="flex items-center gap-1.5">
                <Network className="w-4 h-4 text-red-400" /> FINAL ADVANCED ANALYSIS SYSTEM:
              </span>
              <span className="text-rose-400 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> LOCK 03 CLEARED (+250 XP)
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30 text-slate-300">
                <div className="text-red-400 font-bold font-tech flex items-center gap-1">
                  <BarChart2 className="w-3.5 h-3.5" /> REGRESSION MATRIX
                </div>
                <div className="text-[10px] text-slate-400">Integrated Models</div>
              </div>
              <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30 text-slate-300">
                <div className="text-red-400 font-bold font-tech flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5" /> ESCAPE CORE
                </div>
                <div className="text-[10px] text-slate-400">Lock 04 & Lock 05</div>
              </div>
            </div>

            <div className="p-3 rounded bg-red-950/50 border border-red-500/40 text-center font-tech text-xs text-slate-200">
              LEVEL 04 SYSTEM READY // ACCESS RESTRICTED
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <FuturisticButton
              variant="violet"
              size="lg"
              onClick={handleEnterLevel4}
              icon={<ArrowRight className="w-5 h-5" />}
            >
              ENTER LEVEL 04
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
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-5xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
        <div>SECTOR 04 // INTELLIGENCE OVERRIDE TEASER</div>
        <div className="text-red-400 font-bold uppercase">"ADVANCED PROTOCOL"</div>
        <div>STATUS // READY</div>
      </footer>
    </div>
  );
};
