import React from 'react';
import { Lock, ShieldCheck, ArrowRight, ArrowLeft, Key } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';

interface IntermediateLock05PlaceholderProps {
  onStartLock05?: () => void;
}

export const IntermediateLock05Placeholder: React.FC<IntermediateLock05PlaceholderProps> = ({ onStartLock05 }) => {
  const { resetMission, playSound } = useGame();

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000] font-mono">
      {/* Background Glow FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(255,26,26,0.45)_0%,rgba(5,0,0,0.98)_85%)]" />
      </div>

      {/* Top Telemetry Header */}
      <header className="relative z-20 w-full max-w-5xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-ping" />
          <span className="font-tech text-xs font-bold tracking-widest text-slate-200 uppercase">
            INTERMEDIATE PROTOCOL // FINAL LOCK 05 STANDBY
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-red-300">
            <span>LEVELS CLEARED:</span>
            <strong className="text-white">3 / 4</strong>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-rose-400">
            <span>LOCKS SOLVED:</span>
            <strong>4 / 5</strong>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 my-auto max-w-2xl w-full">
        <GlassPanel
          title="FINAL SECURITY GATE // LOCK 05"
          subtitle="FACILITY MAIN INTERMEDIATE ESCAPE SECTOR"
          badge={<StatusBadge status="LOCK 05 READY" variant="red" />}
          glowColor="red"
          className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
        >
          <div className="mx-auto w-24 h-24 rounded-full bg-red-950 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.6)] animate-pulse">
            <Lock className="w-12 h-12 text-red-300" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-tech text-red-400 font-bold tracking-widest block uppercase">
              ALL LEVEL 04 ANALYSIS CHALLENGES COMPLETE
            </span>
            <h2 className="font-tech text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-red-400 uppercase tracking-widest">
              FINAL SECURITY GATE
            </h2>
            <p className="text-xs italic text-red-300 font-sans">
              "FINAL SECURITY PROTOCOL READY."
            </p>
          </div>

          {/* Assembled Code Display */}
          <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono text-xs space-y-3">
            <div className="flex justify-between items-center border-b border-red-950 pb-2 text-red-400 font-tech font-bold">
              <span>LEVEL 04 ASSEMBLED CODE MEMORY:</span>
              <span className="text-rose-400 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> LOCK 04 CLEARED (+200 XP)
              </span>
            </div>

            <div className="flex items-center justify-center gap-3 py-3 text-lg font-bold font-tech text-white">
              <span className="px-3 py-1.5 rounded bg-red-950 border border-red-500/40 text-red-300">85</span>
              <span className="text-slate-500">+</span>
              <span className="px-3 py-1.5 rounded bg-red-950 border border-red-500/40 text-red-300">25</span>
              <span className="text-slate-500">+</span>
              <span className="px-3 py-1.5 rounded bg-red-950 border border-red-500/40 text-red-300">64</span>
              <span className="text-slate-500">=</span>
              <span className="px-4 py-2 rounded bg-red-950 border border-red-400 text-red-200 font-black tracking-widest text-xl shadow-[0_0_20px_rgba(255,26,26,0.6)]">
                852564
              </span>
            </div>

            <div className="p-3 rounded bg-red-950/50 border border-red-500/40 text-center font-tech text-xs text-slate-200 flex items-center justify-center gap-2">
              <Key className="w-4 h-4 text-red-400" />
              <span>READY FOR PART 19 — FINAL INTERMEDIATE ESCAPE (LOCK 05)</span>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <FuturisticButton
              variant="primary"
              size="lg"
              onClick={() => {
                playSound('click');
                playSound('facility_scan');
                onStartLock05?.();
              }}
              icon={<ArrowRight className="w-5 h-5" />}
            >
              CONTINUE TO FINAL LOCK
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
      <footer className="relative z-20 w-full max-w-5xl flex items-center justify-between text-[11px] text-slate-400 border-t border-red-500/10 pt-3">
        <div>FINAL SECURITY GATE // LOCK 05</div>
        <div className="text-red-400 font-bold uppercase">"STATISTICAL ESCAPE PROTOCOL"</div>
        <div>STATUS // STANDBY</div>
      </footer>
    </div>
  );
};
