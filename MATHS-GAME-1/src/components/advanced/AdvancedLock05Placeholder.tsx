import React from 'react';
import { Lock, ShieldCheck, ArrowRight, CheckCircle2, KeyRound } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';

interface AdvancedLock05PlaceholderProps {
  onContinue?: () => void;
}

export const AdvancedLock05Placeholder: React.FC<AdvancedLock05PlaceholderProps> = ({ onContinue }) => {
  const { playSound } = useGame();

  const handleContinueFinalLock = () => {
    playSound('click');
    playSound('facility_scan');
    onContinue?.();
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
            ADVANCED PROTOCOL // LOCK 05 PREPARATION
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-red-300">
            <span>LEVELS:</span>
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
          title="FINAL SECURITY GATE // LOCK 05 PREPARATION"
          subtitle="ADVANCED FACILITY ESCAPE SECTOR"
          badge={<StatusBadge status="LOCK 05 READY" variant="violet" />}
          glowColor="red"
          className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
        >
          {/* Lock Graphic */}
          <div className="mx-auto w-24 h-24 rounded-full bg-red-950/90 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.6)] relative">
            <Lock className="w-12 h-12 text-red-300 animate-pulse" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-tech text-rose-400 font-bold tracking-widest block uppercase">
              LEVEL 04 ANALYSIS COMPLETE // LOCK 04 CLEARED
            </span>
            <h2 className="font-tech text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-red-300 uppercase tracking-widest">
              FINAL SECURITY GATE
            </h2>
            <p className="text-xs text-red-300 font-mono">
              FINAL ADVANCED SECURITY PROTOCOL READY
            </p>
          </div>

          {/* Verification Checklist */}
          <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono text-xs space-y-3">
            <div className="text-red-400 font-tech font-bold border-b border-red-950 pb-2 flex justify-between items-center">
              <span>LEVEL 04 ANALYSIS VERIFICATION:</span>
              <span className="text-rose-400 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> LOCK 04 SOLVED (+275 XP)
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] font-tech">
              <div className="flex items-center gap-1.5 p-2 rounded bg-red-950/40 border border-red-500/30 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                <span>Descriptive Analysis [5050]</span>
              </div>
              <div className="flex items-center gap-1.5 p-2 rounded bg-red-950/40 border border-red-500/30 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                <span>Regression Prediction [28]</span>
              </div>
              <div className="flex items-center gap-1.5 p-2 rounded bg-red-950/40 border border-red-500/30 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                <span>Hypothesis Decision [12]</span>
              </div>
              <div className="flex items-center gap-1.5 p-2 rounded bg-red-950/40 border border-red-500/30 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                <span>LOCK 04 Solved</span>
              </div>
            </div>

            {/* Assembled Code HUD */}
            <div className="p-3 rounded bg-red-950/60 border border-red-500/40 text-center font-tech space-y-1.5">
              <div className="text-[10px] text-red-400 uppercase tracking-widest flex items-center justify-center gap-1">
                <KeyRound className="w-3.5 h-3.5 text-red-400" /> ASSEMBLED FINAL CODE (LOCK 05)
              </div>
              <div className="text-xl sm:text-2xl font-black text-white tracking-widest font-tech bg-[#100000]/90 py-1 rounded border border-red-500/40 shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                50502812
              </div>
            </div>
          </div>

          <div className="pt-2 flex justify-center">
            <FuturisticButton
              variant="violet"
              size="lg"
              onClick={handleContinueFinalLock}
              icon={<ArrowRight className="w-5 h-5" />}
            >
              CONTINUE TO FINAL LOCK
            </FuturisticButton>
          </div>
        </GlassPanel>
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-5xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
        <div>FINAL SECURITY GATE // LOCK 05 PLACEHOLDER</div>
        <div className="text-red-400 font-bold uppercase">"ADVANCED PROTOCOL"</div>
        <div>STATUS // LOCK 05 STANDBY</div>
      </footer>
    </div>
  );
};
